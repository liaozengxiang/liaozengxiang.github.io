(() => {
  "use strict";

  const GITHUB_USER = "liaozengxiang";
  const THEME_KEY = "liaozengxiang-theme";

  const LANGUAGE_COLORS = {
    "C++": "#f34b7d",
    C: "#555555",
    HTML: "#e34c26",
    JavaScript: "#f1e05a",
    TypeScript: "#3178c6",
    Python: "#3572A5",
    Go: "#00ADD8",
    Shell: "#89e051"
  };

  // Verified static snapshot fallback so page renders immediately without external network dependency
  const FALLBACK_REPOS = [
    {
      name: "Tank",
      html_url: "https://github.com/liaozengxiang/Tank",
      description: "重现传统《坦克大战1999》，支持双人网络大战",
      language: "C++",
      stargazers_count: 10,
      forks_count: 3,
      fork: false,
      pushed_at: "2015-02-01T00:00:00Z"
    },
    {
      name: "TaiJie",
      html_url: "https://github.com/liaozengxiang/TaiJie",
      description: "台阶，一款四人纸牌游戏，在湖南临湘盛行。",
      language: "C++",
      stargazers_count: 1,
      forks_count: 0,
      fork: false,
      pushed_at: "2019-06-18T00:00:00Z"
    },
    {
      name: "LFC",
      html_url: "https://github.com/liaozengxiang/LFC",
      description: "Lory Foundation Class Library — 个人 C++ 基础类库探索与封装。",
      language: "C++",
      stargazers_count: 0,
      forks_count: 0,
      fork: false,
      pushed_at: "2018-11-02T00:00:00Z"
    },
    {
      name: "liaozengxiang.github.io",
      html_url: "https://github.com/liaozengxiang/liaozengxiang.github.io",
      description: "个人 GitHub Pages 展示主页与技术名片静态站点。",
      language: "HTML",
      stargazers_count: 0,
      forks_count: 0,
      fork: false,
      pushed_at: "2026-12-10T00:00:00Z"
    },
    {
      name: "media-server",
      html_url: "https://github.com/liaozengxiang/media-server",
      description: "RTSP/RTP/RTMP/FLV/HLS/MPEG-TS/MPEG-PS/MPEG-DASH/MP4/fMP4 流媒体协议栈研究。",
      language: "C",
      stargazers_count: 0,
      forks_count: 0,
      fork: true,
      pushed_at: "2018-04-10T00:00:00Z"
    },
    {
      name: "Tars",
      html_url: "https://github.com/liaozengxiang/Tars",
      description: "基于 Tars 协议的高性能 RPC 服务框架与一体化运维平台。",
      language: "C++",
      stargazers_count: 0,
      forks_count: 0,
      fork: true,
      pushed_at: "2018-05-22T00:00:00Z"
    },
    {
      name: "sdk",
      html_url: "https://github.com/liaozengxiang/sdk",
      description: "跨平台便携式系统调用库（aio / socket / thread / process / lock / event / pipe）。",
      language: "C",
      stargazers_count: 0,
      forks_count: 0,
      fork: true,
      pushed_at: "2018-04-07T00:00:00Z"
    },
    {
      name: "duilib",
      html_url: "https://github.com/liaozengxiang/duilib",
      description: "经典 Windows DirectUI 开源桌面界面库研究。",
      language: "C++",
      stargazers_count: 0,
      forks_count: 0,
      fork: true,
      pushed_at: "2018-05-31T00:00:00Z"
    },
    {
      name: "styleguide",
      html_url: "https://github.com/liaozengxiang/styleguide",
      description: "Google 开源项目多语言编码规范参考。",
      language: "Markdown",
      stargazers_count: 0,
      forks_count: 0,
      fork: true,
      pushed_at: "2021-05-11T00:00:00Z"
    },
    {
      name: "LibUIDK",
      html_url: "https://github.com/liaozengxiang/LibUIDK",
      description: "基于 MFC 的 Windows 换肤与所见即所得界面开发工具包。",
      language: "C++",
      stargazers_count: 0,
      forks_count: 0,
      fork: true,
      pushed_at: "2019-09-25T00:00:00Z"
    }
  ];

  let allRepos = [...FALLBACK_REPOS];
  let currentFilter = "original";

  /* --------------------------------------------------------------------------
     Theme Management
     -------------------------------------------------------------------------- */
  function getPreferredTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch (_) {
      // ignore storage errors
    }
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
      return "light";
    }
    return "dark";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "light" ? "#f5f5f7" : "#0b1120");
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (_) {
      // ignore storage errors
    }
  }

  function initTheme() {
    applyTheme(getPreferredTheme());
    const toggle = document.getElementById("theme-toggle");
    if (toggle) {
      toggle.addEventListener("click", () => {
        const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
      });
    }
  }

  /* --------------------------------------------------------------------------
     Mobile Drawer
     -------------------------------------------------------------------------- */
  function initMobileMenu() {
    const btn = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (!btn || !drawer) return;

    btn.addEventListener("click", () => {
      const isOpen = !drawer.hasAttribute("hidden");
      if (isOpen) {
        drawer.setAttribute("hidden", "");
        btn.setAttribute("aria-expanded", "false");
      } else {
        drawer.removeAttribute("hidden");
        btn.setAttribute("aria-expanded", "true");
      }
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        drawer.setAttribute("hidden", "");
        btn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* --------------------------------------------------------------------------
     Copy Profile Snippet
     -------------------------------------------------------------------------- */
  function initCopyButton() {
    const btn = document.getElementById("copy-profile-btn");
    const label = document.getElementById("copy-profile-label");
    const codeEl = document.getElementById("profile-snippet");
    if (!btn || !label || !codeEl) return;

    btn.addEventListener("click", async () => {
      const text = codeEl.textContent || "";
      try {
        await navigator.clipboard.writeText(text);
        label.textContent = "已复制";
        setTimeout(() => {
          label.textContent = "复制";
        }, 1800);
      } catch (_) {
        label.textContent = "请手动复制";
        setTimeout(() => {
          label.textContent = "复制";
        }, 1800);
      }
    });
  }

  /* --------------------------------------------------------------------------
     Repo Rendering & Filtering
     -------------------------------------------------------------------------- */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sortRepos(repos) {
    return [...repos].sort((a, b) => {
      if (a.fork !== b.fork) return a.fork ? 1 : -1;
      if (b.stargazers_count !== a.stargazers_count) return b.stargazers_count - a.stargazers_count;
      return new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime();
    });
  }

  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    const filtered = sortRepos(allRepos).filter((repo) => {
      if (repo.name === "test") return false;
      if (currentFilter === "original") return !repo.fork;
      if (currentFilter === "fork") return repo.fork;
      return true;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<p class="muted-text">当前分类暂无公开仓库。</p>`;
      return;
    }

    grid.innerHTML = filtered
      .map((repo) => {
        const lang = repo.language || "Code";
        const color = LANGUAGE_COLORS[lang] || "#38bdf8";
        const desc = repo.description
          ? repo.description
          : repo.fork
          ? "开源生态项目源码参考与学习镜像。"
          : "开源实验与工程代码仓库。";
        const badgeClass = repo.fork ? "repo-badge" : "repo-badge is-original";
        const badgeText = repo.fork ? "Fork" : "原创";
        const updatedYear = repo.pushed_at ? repo.pushed_at.slice(0, 4) : "";

        return `
          <a class="repo-card" href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener noreferrer">
            <div>
              <div class="repo-top">
                <h3 class="repo-name">${escapeHtml(repo.name)}</h3>
                <span class="${badgeClass}">${badgeText}</span>
              </div>
              <p class="repo-desc">${escapeHtml(desc)}</p>
            </div>
            <div class="repo-footer">
              <span class="lang-badge">
                <span class="lang-dot" style="--dot:${color}"></span>
                ${escapeHtml(lang)}
              </span>
              <span class="repo-metrics">
                <span class="metric-chip" title="Stars">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                  </svg>
                  ${repo.stargazers_count}
                </span>
                <span class="metric-chip" title="Forks">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <circle cx="12" cy="18" r="3"></circle>
                    <circle cx="6" cy="6" r="3"></circle>
                    <circle cx="18" cy="6" r="3"></circle>
                    <path d="M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9"></path>
                    <path d="M12 12v3"></path>
                  </svg>
                  ${repo.forks_count}
                </span>
                <span>${escapeHtml(updatedYear)}</span>
              </span>
            </div>
          </a>
        `;
      })
      .join("");
  }

  function initFilters() {
    const buttons = document.querySelectorAll(".filter-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        currentFilter = btn.getAttribute("data-filter") || "original";
        buttons.forEach((item) => {
          const active = item === btn;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-selected", active ? "true" : "false");
        });
        renderProjects();
      });
    });
  }

  /* --------------------------------------------------------------------------
     Live GitHub Sync (Non-blocking Enhancement)
     -------------------------------------------------------------------------- */
  async function syncGitHubData() {
    const syncLabel = document.getElementById("sync-status");
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${GITHUB_USER}`),
        fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=30`)
      ]);

      if (!userRes.ok || !reposRes.ok) {
        throw new Error("GitHub API unavailable");
      }

      const user = await userRes.json();
      const repos = await reposRes.json();

      if (user && typeof user.public_repos === "number") {
        const repoEl = document.getElementById("stat-repos");
        if (repoEl) repoEl.textContent = String(user.public_repos);
      }

      if (user && user.created_at) {
        const startYear = new Date(user.created_at).getFullYear();
        const nowYear = new Date().getFullYear();
        const yearsEl = document.getElementById("stat-years");
        if (yearsEl && nowYear >= startYear) {
          yearsEl.textContent = `${nowYear - startYear}+`;
        }
      }

      if (user && user.bio) {
        const bioEl = document.getElementById("profile-bio");
        if (bioEl) bioEl.textContent = user.bio;
      }

      if (user && user.avatar_url) {
        const avatarEl = document.getElementById("profile-avatar");
        if (avatarEl) avatarEl.src = user.avatar_url;
      }

      if (Array.isArray(repos) && repos.length > 0) {
        allRepos = repos;
        const totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
        const starsEl = document.getElementById("stat-stars");
        if (starsEl) starsEl.textContent = String(totalStars);
        renderProjects();
      }

      if (syncLabel) {
        syncLabel.innerHTML = `<span class="sync-dot" aria-hidden="true"></span>已同步 GitHub 实时数据`;
      }
    } catch (_) {
      if (syncLabel) {
        syncLabel.innerHTML = `<span class="sync-dot" aria-hidden="true"></span>展示本地快照数据`;
      }
    }
  }

  function initAvatarFallback() {
    const avatarEl = document.getElementById("profile-avatar");
    if (!avatarEl) return;
    avatarEl.addEventListener("error", () => {
      const svg = encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 84 84"><rect width="84" height="84" rx="22" fill="#0f172a"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#10b981" font-family="sans-serif" font-size="36" font-weight="700">L</text></svg>`
      );
      avatarEl.src = `data:image/svg+xml,${svg}`;
    }, { once: true });
  }

  /* --------------------------------------------------------------------------
     Bootstrap
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("year-now");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initAvatarFallback();
    initTheme();
    initMobileMenu();
    initCopyButton();
    initFilters();
    renderProjects();
    syncGitHubData();
  });
})();
