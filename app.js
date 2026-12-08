// ============================================================================
// LOGIC ĐIỀU PHỐI GIAO DIỆN — KHANG TIÊN PHONG (60FPS VANILLA JS)
// ============================================================================

(function () {
  "use strict";

  let activeCategory = "Tất cả";
  let searchQuery = "";
  let activePostId = null;
  let currentView = "home";
  let viewTransitionTimer = null;

  // Escape HTML cơ bản để bảo toàn dữ liệu khi render
  function escapeHtml(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // 1. Nạp ảnh chân dung & thông tin liên hệ động từ PROFILE_CONFIG
  function initProfileAndContacts() {
    if (typeof PROFILE_CONFIG === "undefined") return;

    const portraitBox = document.getElementById("hero-portrait-box");
    if (portraitBox && PROFILE_CONFIG.avatarSrc) {
      const img = document.createElement("img");
      img.src = PROFILE_CONFIG.avatarSrc;
      img.alt = "Chân dung Khang Tiên Phong";
      img.className = "portrait-img";
      img.loading = "eager";
      img.onload = function () {
        portraitBox.innerHTML = "";
        portraitBox.classList.add("has-photo");
        portraitBox.appendChild(img);
      };
      // Nếu chưa có file assets/avatar.webp, giữ nguyên khung chữ K mặc định
    }

    const fbFooterLink = document.getElementById("footer-facebook-link");
    if (fbFooterLink) {
      if (PROFILE_CONFIG.contacts.facebookHref) {
        fbFooterLink.href = PROFILE_CONFIG.contacts.facebookHref;
        fbFooterLink.target = "_blank";
        fbFooterLink.rel = "noopener noreferrer";
      } else {
        fbFooterLink.removeAttribute("href");
        fbFooterLink.classList.add("is-pending");
      }
    }

    const ytFooterRow = document.getElementById("footer-youtube-row");
    if (ytFooterRow && PROFILE_CONFIG.contacts.youtubeHref) {
      const link = document.createElement("a");
      link.href = PROFILE_CONFIG.contacts.youtubeHref;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.className = "contact-row";
      link.innerHTML = `
        <span class="contact-platform">YouTube</span>
        <span class="contact-value">Khang Tiên Phong ↗</span>
      `;
      ytFooterRow.replaceWith(link);
    }
  }

  // 2. Render Khối Chạm Crew (Kết quả trước -> Quy trình & Danh sách sự kiện sau)
  function renderChamCrewBlock(data) {
    const container = document.getElementById("cham-crew-block");
    if (!container || !data) return;

    const eventsHtml = data.executedEvents
      .map(function (ev) {
        return `<span class="pill-tag">${escapeHtml(ev)}</span>`;
      })
      .join("");

    const actionsHtml = data.actions
      .map(function (act) {
        const btnClass =
          act.variant === "primary" ? "btn-fire-primary" : "btn-paper-secondary";
        if (!act.href) {
          return `<span class="${btnClass} is-disabled" title="Đang cập nhật đường dẫn">${escapeHtml(act.label)} (Sắp cập nhật)</span>`;
        }
        return `<a href="${escapeHtml(act.href)}" target="_blank" rel="noopener noreferrer" class="${btnClass}">${escapeHtml(act.label)}</a>`;
      })
      .join("");

    container.innerHTML = `
      <article class="card-featured">
        <header class="card-featured-header">
          <span class="eyebrow-fire">${escapeHtml(data.eyebrow)}</span>
          <h3 class="card-headline">${escapeHtml(data.title)}</h3>
          ${data.rolePeriod ? `<p class="meta-subtitle">${escapeHtml(data.rolePeriod)}</p>` : ""}
        </header>

        <div class="result-highlight-box">
          <span class="eyebrow-fire">KẾT QUẢ &amp; TÁC ĐỘNG</span>
          <p class="result-metric-text">${escapeHtml(data.resultMetric)}</p>
        </div>

        <div class="featured-split-grid">
          <div class="featured-col-sop">
            <span class="eyebrow-muted">QUY TRÌNH CHUẨN HÓA</span>
            <p class="body-text">${escapeHtml(data.sopSummary)}</p>
          </div>
          <div class="featured-col-events">
            <span class="eyebrow-muted">SỰ KIỆN ĐÃ ĐIỀU PHỐI (${data.executedEvents.length})</span>
            <div class="pill-group">${eventsHtml}</div>
          </div>
        </div>

        <footer class="card-featured-footer">
          ${actionsHtml}
        </footer>
      </article>
    `;
  }

  // 3. Render Lưới Sự Kiện Ngoài & Khung Chứng Nhận (.webp)
  function renderExternalEvents(events) {
    const grid = document.getElementById("external-events-grid");
    if (!grid || !Array.isArray(events)) return;

    grid.innerHTML = events
      .map(function (item) {
        const teamBadge = item.isChamCrew
          ? `<span class="pill-tag is-cham-crew">Chạm Crew</span>`
          : "";
        return `
          <article class="card-standard event-card">
            <div>
              <div class="media-frame-16x9" data-media-id="${escapeHtml(item.id)}">
                ${
                  item.imageSrc
                    ? `<img src="${escapeHtml(item.imageSrc)}" alt="${escapeHtml(item.title)}" class="event-webp-img" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">`
                    : ""
                }
                <div class="media-placeholder" style="${item.imageSrc ? "display:none;" : "display:flex;"}">
                  <svg class="icon-svg" viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="4" width="18" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/>
                    <circle cx="8.5" cy="9.5" r="1.5" fill="currentColor"/>
                    <path d="M21 16l-5-5-4 4-3-3-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
                  <span class="media-label">${escapeHtml(item.mediaLabel)}</span>
                </div>
              </div>
              <div class="card-badge-row">
                ${teamBadge}
                <span class="pill-tag">${escapeHtml(item.role)}</span>
              </div>
              <h4 class="card-title">${escapeHtml(item.title)}</h4>
              <p class="body-text-muted">${escapeHtml(item.impact)}</p>
            </div>
          </article>
        `;
      })
      .join("");
  }

  // 4. Render Dự Án Cá Nhân & Lộ Trình Hệ Sinh Thái Số
  function renderPersonalRoadmap(items) {
    const grid = document.getElementById("personal-roadmap-grid");
    if (!grid || !Array.isArray(items)) return;

    grid.innerHTML = items
      .map(function (item) {
        const dotClass = item.isActive ? "status-dot is-active" : "status-dot is-idle";
        const actionLink = item.url
          ? `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="inline-action-link">Mở hệ thống ↗</a>`
          : "";

        return `
          <article class="card-standard roadmap-card">
            <div>
              <header class="roadmap-header">
                <h3 class="card-title">${escapeHtml(item.title)}</h3>
                <span class="status-pill" role="status">
                  <span class="${dotClass}" aria-hidden="true"></span>
                  <span>${escapeHtml(item.status)}</span>
                </span>
              </header>
              <div class="outcome-inset-box">
                <span class="eyebrow-fire">MỤC TIÊU ĐẦU RA</span>
                <p class="body-text">${escapeHtml(item.targetOutcome)}</p>
              </div>
            </div>
            <footer class="roadmap-footer">
              <p class="stage-note">${escapeHtml(item.stageNote)}</p>
              ${actionLink}
            </footer>
          </article>
        `;
      })
      .join("");
  }

  // 5. Render Khu Vực Cẩm Nang & Blog (Danh sách + Chế độ đọc toàn văn)
  function renderHandbookPosts() {
    const container = document.getElementById("handbook-articles-container");
    if (!container) return;

    const posts = typeof HANDBOOK_POSTS !== "undefined" ? HANDBOOK_POSTS : [];

    // Nếu đang mở đọc chi tiết 1 bài viết
    if (activePostId) {
      const post = posts.find(function (p) {
        return p.id === activePostId;
      });
      if (post) {
        const paragraphs = Array.isArray(post.content)
          ? post.content
              .map(function (para) {
                return `<p class="article-paragraph">${escapeHtml(para)}</p>`;
              })
              .join("")
          : `<p class="article-paragraph">${escapeHtml(post.summary)}</p>`;

        container.innerHTML = `
          <article class="article-reader-card">
            <button type="button" id="close-article-btn" class="btn-outline-sm">← Quay lại danh sách bài viết</button>
            <header class="article-reader-header">
              <span class="eyebrow-fire">${escapeHtml(post.category)} • ${escapeHtml(post.date || "")} ${post.readTime ? "• " + escapeHtml(post.readTime) : ""}</span>
              <h2 class="display-title">${escapeHtml(post.title)}</h2>
              <p class="article-lead">${escapeHtml(post.summary)}</p>
            </header>
            <div class="article-reader-body">
              ${paragraphs}
            </div>
          </article>
        `;

        const closeBtn = document.getElementById("close-article-btn");
        if (closeBtn) {
          closeBtn.addEventListener("click", function () {
            activePostId = null;
            renderHandbookPosts();
          });
        }
        return;
      }
      activePostId = null;
    }

    // Lọc danh sách bài viết theo danh mục và từ khóa
    const q = searchQuery.trim().toLowerCase();
    const filtered = posts.filter(function (post) {
      const matchesCat =
        activeCategory === "Tất cả" || post.category === activeCategory;
      const inTags =
        Array.isArray(post.tags) &&
        post.tags.some(function (t) {
          return t.toLowerCase().includes(q);
        });
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q) ||
        inTags;
      return matchesCat && matchesQuery;
    });

    if (filtered.length === 0) {
      const emptyMsg =
        posts.length === 0
          ? "Chuyên mục đang biên tập — Các bài viết cẩm nang làm việc và nhật ký xây dựng hệ thống sẽ sớm cập nhật tại đây."
          : "Không tìm thấy bài viết nào khớp với bộ lọc hiện tại.";

      container.innerHTML = `
        <article class="empty-state-card">
          <span class="eyebrow-fire">KHO LƯU TRỮ HỆ THỐNG</span>
          <p class="body-text-muted empty-state-text">${emptyMsg}</p>
        </article>
      `;
      return;
    }

    container.innerHTML = `
      <div class="handbook-list">
        ${filtered
          .map(function (post) {
            return `
              <article class="card-standard handbook-item-card" data-post-id="${escapeHtml(post.id)}" role="button" tabindex="0">
                <div class="handbook-item-meta">
                  <span class="eyebrow-fire">${escapeHtml(post.category)}</span>
                  <span class="meta-date">${escapeHtml(post.date || "")} ${post.readTime ? "• " + escapeHtml(post.readTime) : ""}</span>
                </div>
                <h2 class="card-title">${escapeHtml(post.title)}</h2>
                <p class="body-text-muted">${escapeHtml(post.summary)}</p>
                <span class="inline-action-link">Đọc chi tiết cẩm nang ↗</span>
              </article>
            `;
          })
          .join("")}
      </div>
    `;

    container.querySelectorAll(".handbook-item-card").forEach(function (card) {
      function openPost() {
        activePostId = card.getAttribute("data-post-id");
        renderHandbookPosts();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      card.addEventListener("click", openPost);
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openPost();
        }
      });
    });
  }

  // 6. Chuyển cảnh mượt 0.35s giữa Hồ sơ (#home) và Cẩm nang (#handbook)
  function switchView(targetView, scrollTargetId, updateHash) {
    const homeEl = document.getElementById("view-home");
    const handbookEl = document.getElementById("view-handbook");
    const handbookNavBtn = document.getElementById("nav-handbook-btn");
    if (!homeEl || !handbookEl) return;

    if (updateHash !== false) {
      const nextHash = targetView === "handbook" ? "#handbook" : "#home";
      if (window.location.hash !== nextHash) {
        history.pushState(null, "", nextHash);
      }
    }

    if (handbookNavBtn) {
      handbookNavBtn.classList.toggle("is-active-nav", targetView === "handbook");
    }

    if (targetView === currentView) {
      if (scrollTargetId) {
        const el = document.getElementById(scrollTargetId);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }

    const outgoing = currentView === "home" ? homeEl : handbookEl;
    const incoming = targetView === "home" ? homeEl : handbookEl;
    currentView = targetView;

    if (viewTransitionTimer) clearTimeout(viewTransitionTimer);
    outgoing.classList.remove("is-visible");
    outgoing.classList.add("is-fading");

    viewTransitionTimer = setTimeout(function () {
      outgoing.classList.add("is-hidden");
      incoming.classList.remove("is-hidden");
      requestAnimationFrame(function () {
        incoming.classList.remove("is-fading");
        incoming.classList.add("is-visible");
        if (scrollTargetId) {
          const el = document.getElementById(scrollTargetId);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    }, 350);
  }

  // 7. Khởi chạy khi DOM sẵn sàng
  document.addEventListener("DOMContentLoaded", function () {
    initProfileAndContacts();
    if (typeof CHAM_CREW_DATA !== "undefined") renderChamCrewBlock(CHAM_CREW_DATA);
    if (typeof EXTERNAL_EVENTS_DATA !== "undefined") renderExternalEvents(EXTERNAL_EVENTS_DATA);
    if (typeof PERSONAL_ROADMAP_DATA !== "undefined") renderPersonalRoadmap(PERSONAL_ROADMAP_DATA);
    renderHandbookPosts();

    // Điều hướng trên Header
    document.querySelectorAll(".nav-link").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const navTarget = btn.getAttribute("data-nav-target");
        const scrollTarget = btn.getAttribute("data-scroll-target");
        if (navTarget === "current") {
          const el = document.getElementById(scrollTarget);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        } else {
          activePostId = null;
          switchView(navTarget, scrollTarget, true);
        }
      });
    });

    // Logo thương hiệu -> Về đầu trang chủ
    const brandLink = document.getElementById("brand-home-link");
    if (brandLink) {
      brandLink.addEventListener("click", function (e) {
        e.preventDefault();
        activePostId = null;
        switchView("home", "top", true);
      });
    }

    // Thẻ cầu nối ở Mặt 2 -> Mở Cẩm nang & Blog
    const bridgeBanner = document.getElementById("bridge-banner-btn");
    if (bridgeBanner) {
      bridgeBanner.addEventListener("click", function () {
        switchView("handbook", null, true);
      });
      bridgeBanner.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          switchView("handbook", null, true);
        }
      });
    }

    // Nút quay lại Hồ sơ trong Cẩm nang
    const backBtn = document.getElementById("back-to-home-btn");
    if (backBtn) {
      backBtn.addEventListener("click", function () {
        activePostId = null;
        switchView("home", null, true);
      });
    }

    // Tìm kiếm & Lọc danh mục trong Cẩm nang
    const searchInput = document.getElementById("handbook-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", function (e) {
        searchQuery = e.target.value;
        activePostId = null;
        renderHandbookPosts();
      });
    }

    document.querySelectorAll(".filter-pill").forEach(function (pill) {
      pill.addEventListener("click", function () {
        activeCategory = pill.getAttribute("data-category");
        activePostId = null;
        document.querySelectorAll(".filter-pill").forEach(function (p) {
          p.classList.toggle("is-selected", p === pill);
        });
        renderHandbookPosts();
      });
    });

    // Hỗ trợ mở thẳng link #handbook hoặc bấm nút Back của trình duyệt
    if (window.location.hash === "#handbook") {
      switchView("handbook", null, false);
    }
    window.addEventListener("hashchange", function () {
      if (window.location.hash === "#handbook") {
        switchView("handbook", null, false);
      } else if (window.location.hash === "#home" || window.location.hash === "") {
        switchView("home", null, false);
      }
    });
  });
})();
