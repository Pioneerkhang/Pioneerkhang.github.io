// ============================================================================
// LOGIC ĐIỀU PHỐI GIAO DIỆN — KHANG TIÊN PHONG (V1.1.2 STATIC-FIRST • 60FPS)
// ============================================================================

(function () {
  "use strict";

  let activeCategory = "Tất cả";
  let searchQuery = "";
  let activePostId = null;
  let currentView = "home";
  let viewTransitionTimer = null;

  function escapeHtml(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // 1. Tự động nạp ảnh chân dung assets/avatar.webp nếu tồn tại (giữ khung K nếu chưa có)
  function initPortraitPhoto() {
    const portraitBox = document.getElementById("hero-portrait-box");
    if (!portraitBox) return;

    const img = document.createElement("img");
    img.src = "assets/avatar.webp";
    img.alt = "Chân dung Khang Tiên Phong";
    img.className = "portrait-img";
    img.loading = "eager";
    img.onload = function () {
      portraitBox.innerHTML = "";
      portraitBox.classList.add("has-photo");
      portraitBox.appendChild(img);
    };
  }

  // 2. Render Khu Vực Cẩm Nang & Blog (Danh sách + Tìm kiếm + Chế độ đọc toàn văn)
  function renderHandbookPosts() {
    const container = document.getElementById("handbook-articles-container");
    if (!container) return;

    const posts = typeof HANDBOOK_POSTS !== "undefined" ? HANDBOOK_POSTS : [];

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

  // 3. Chuyển cảnh mượt 0.35s giữa Hồ sơ (#home) và Cẩm nang (#handbook)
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

const isTopTarget =
      !scrollTargetId || scrollTargetId === "top" || scrollTargetId === "hero-section";

    if (targetView === currentView) {
      if (isTopTarget) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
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
        if (isTopTarget) {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          const el = document.getElementById(scrollTargetId);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }
      });
    }, 350);
  }

  // 4. Khởi chạy khi DOM sẵn sàng
  document.addEventListener("DOMContentLoaded", function () {
initPortraitPhoto();
    initChamCrewFolder();
    renderHandbookPosts();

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

    const brandLink = document.getElementById("brand-home-link");
    if (brandLink) {
      brandLink.addEventListener("click", function (e) {
        e.preventDefault();
        activePostId = null;
        switchView("home", "top", true);
      });
    }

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

    const backBtn = document.getElementById("back-to-home-btn");
    if (backBtn) {
      backBtn.addEventListener("click", function () {
        activePostId = null;
        switchView("home", null, true);
      });
    }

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

/* ==========================================================================
     TỆP HỒ SƠ CHẠM CREW (001 - 005): Chuyển trang 2 nhịp 500ms (220ms / 280ms)
     ========================================================================== */
  function initChamCrewFolder() {
    const tabs = document.querySelectorAll("[data-folder-tab]");
    const panels = document.querySelectorAll("[data-folder-panel]");
    const folderWrapper =
      document.querySelector(".cham-folder-wrapper") ||
      document.querySelector("[data-active-folder]");
    if (!tabs.length || !panels.length) return;

    let folderSwitchTimer = null;

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        const targetCode = tab.getAttribute("data-folder-tab");
        if (!targetCode || tab.classList.contains("is-active")) return;

        // 0ms: Cập nhật trạng thái tai bìa & đồng bộ màu nền khung giấy
        if (folderWrapper) {
          folderWrapper.setAttribute("data-active-folder", targetCode);
        }

        tabs.forEach(function (t) {
          const isMatch = t === tab;
          t.classList.toggle("is-active", isMatch);
          t.setAttribute("aria-selected", isMatch ? "true" : "false");
        });

        const currentPanel = Array.from(panels).find(function (p) {
          return !p.classList.contains("is-hidden");
        });
        const nextPanel = Array.from(panels).find(function (p) {
          return p.getAttribute("data-folder-panel") === targetCode;
        });

        if (!nextPanel) return;
        if (folderSwitchTimer) clearTimeout(folderSwitchTimer);

        // Nhịp 1 (0ms -> 220ms): Mờ nhanh trang cũ (ease-out)
        if (currentPanel && currentPanel !== nextPanel) {
          currentPanel.classList.add("is-fading-out");
        }

        // Nhịp 2 (220ms -> 500ms): Tráo trang mới & hiện êm (0.28s ease-in-out)
        folderSwitchTimer = setTimeout(function () {
          panels.forEach(function (p) {
            p.classList.add("is-hidden");
            p.classList.remove("is-fading-out");
          });

          nextPanel.classList.add("is-fading-out");
          nextPanel.classList.remove("is-hidden");

          requestAnimationFrame(function () {
            requestAnimationFrame(function () {
              nextPanel.classList.remove("is-fading-out");
            });
          });
        }, 220);
      });
    });
  }

  /* ==========================================================================
     SCROLL SPY: Tự động sáng màu, gạch chân & phóng to 15% mục Menu khi cuộn
     ========================================================================== */
  (function initNavScrollSpy() {
    const homeView = document.getElementById("view-home");
    const sectionIds = ["hero-section", "projects-section", "contact-footer"];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const sectionNavLinks = Array.from(
      document.querySelectorAll(".main-nav .nav-link")
    ).filter((link) => {
      const target =
        link.dataset.scrollTarget ||
        (link.getAttribute("href") || "").replace("#", "");
      return sectionIds.includes(target);
    });

    if (!sections.length || !sectionNavLinks.length) return;

    let currentSectionId = "hero-section";

    function isHomeActive() {
      if (!homeView) return true;
      return (
        !homeView.classList.contains("is-hidden") &&
        homeView.classList.contains("is-visible")
      );
    }

    function setActiveSectionNav(targetId) {
      currentSectionId = targetId;
      sectionNavLinks.forEach((link) => {
        const linkTarget =
          link.dataset.scrollTarget ||
          (link.getAttribute("href") || "").replace("#", "");
        link.classList.toggle(
          "is-active-nav",
          isHomeActive() && linkTarget === targetId
        );
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!isHomeActive()) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSectionNav(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: 0
      }
    );

    sections.forEach((sec) => observer.observe(sec));

    window.addEventListener(
      "scroll",
      () => {
        if (!isHomeActive()) return;
        const nearBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 24;
        if (nearBottom && sections.some((s) => s.id === "contact-footer")) {
          setActiveSectionNav("contact-footer");
        }
      },
      { passive: true }
    );

    document.querySelectorAll(".main-nav .nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        const navTarget = link.dataset.navTarget;
        const scrollTarget =
          link.dataset.scrollTarget ||
          (link.getAttribute("href") || "").replace("#", "");

        if (navTarget === "handbook" || scrollTarget === "handbook") {
          sectionNavLinks.forEach((el) => el.classList.remove("is-active-nav"));
        } else if (sectionIds.includes(scrollTarget)) {
          requestAnimationFrame(() => setActiveSectionNav(scrollTarget));
        }
      });
    });

    setActiveSectionNav(currentSectionId);
  })();
})();
