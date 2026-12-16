(() => {
  const projects = window.TIYA_PROJECTS || [];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Logo Preloader ---------- */
  const preloader = document.getElementById("preloader");
  if (preloader) {
    const hidePreloader = () => {
      preloader.classList.add("is-done");
      document.body.classList.remove("is-loading");
    };
    if (reducedMotion) {
      hidePreloader();
    } else {
      const minDelay = new Promise((r) => setTimeout(r, 1500));
      const pageReady =
        document.readyState === "complete"
          ? Promise.resolve()
          : new Promise((r) => window.addEventListener("load", r, { once: true }));
      Promise.all([minDelay, pageReady]).then(hidePreloader);
      setTimeout(hidePreloader, 3200);
    }
  } else {
    document.body.classList.remove("is-loading");
  }

  const ICONS = {
    download: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
    music: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
    play: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 3 20 12 6 21 6 3"/></svg>`,
    photo: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>`,
    plus: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
    check: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    external: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
    github: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55v-1.94c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.34.95.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.15-1.18 3.15-1.18.63 1.58.24 2.75.12 3.04.74.81 1.18 1.84 1.18 3.1 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.18c0 .31.21.67.79.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>`
  };

  /* ---------- Sticky Nav & Scroll Progress ---------- */
  const nav = document.getElementById("nav");
  const scrollProgress = document.getElementById("scroll-progress");
  const onScroll = () => {
    nav.classList.toggle("is-scrolled", window.scrollY > 18);
    if (scrollProgress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      scrollProgress.style.transform = `scaleX(${pct})`;
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Render Filters & Projects ---------- */
  const filterBar = document.getElementById("filter-bar");
  const grid = document.getElementById("projects-grid");
  const statProjects = document.getElementById("stat-projects");
  const footerLinks = document.getElementById("footer-links");

  if (statProjects) statProjects.textContent = String(projects.length);

  const categories = ["All", ...new Set(projects.map((p) => p.category))];
  let activeCategory = "All";

  function renderFilters() {
    if (!filterBar) return;
    filterBar.innerHTML = "";
    categories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-btn" + (cat === activeCategory ? " is-active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(cat === activeCategory));
      btn.textContent = cat;
      btn.addEventListener("click", () => {
        activeCategory = cat;
        renderFilters();
        renderProjects();
      });
      filterBar.appendChild(btn);
    });
  }

  function createProjectCard(p, index) {
    const card = document.createElement("article");
    card.className = "project-card reveal";
    card.style.setProperty("--card-accent", p.accent || "#7a3cf5");
    card.style.setProperty("--card-accent-2", p.accent2 || "#ff0033");
    card.style.setProperty("--d", `${index * 80}ms`);

    const tags = [...(p.platforms || []), ...(p.stack || [])];

    const iconHtml = p.iconImg
      ? `<img src="${p.iconImg}" alt="${p.name} icon" width="40" height="40" loading="lazy">`
      : ICONS[p.icon] || ICONS.play;

    card.innerHTML = `
      <div class="project-card__top">
        <div class="project-card__icon ${p.iconImg ? "project-card__icon--img" : ""}" aria-hidden="true">
          ${iconHtml}
        </div>
        <div class="project-card__meta">
          <span class="badge badge--live">${p.status || "Active"}</span>
          <a class="badge badge--link" data-release="${p.repo || ""}" href="${p.github}/releases/latest" target="_blank" rel="noopener">Latest</a>
          <a class="badge badge--beta" data-beta="${p.repo || ""}" href="${p.github}/releases" target="_blank" rel="noopener" hidden></a>
          <span class="badge" data-stars="${p.repo || ""}">★ —</span>
        </div>
      </div>

      <h3 class="project-card__title">${p.name}</h3>
      <p class="project-card__tagline">${p.tagline}</p>
      <p class="project-card__desc">${p.description}</p>

      <ul class="project-card__highlights">
        ${(p.highlights || [])
          .map((h) => `<li>${ICONS.check}<span>${h}</span></li>`)
          .join("")}
      </ul>

      <div class="project-card__tags">
        ${tags.map((t) => `<span class="tag">${t}</span>`).join("")}
      </div>

      <div class="project-card__actions">
        <a class="card-btn card-btn--primary" href="${p.website}" target="_blank" rel="noopener">
          <span>Visit Website</span>
          ${ICONS.external}
        </a>
        <a class="card-btn card-btn--gh" href="${p.github}" target="_blank" rel="noopener" aria-label="${p.name} on GitHub">
          ${ICONS.github}
          <span>GitHub</span>
        </a>
      </div>
    `;

    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
      if (!reducedMotion) {
        const rx = ((y / rect.height) - 0.5) * -6;
        const ry = ((x / rect.width) - 0.5) * 6;
        card.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
        card.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
      }
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    });

    return card;
  }

  function createFutureCard(index) {
    const card = document.createElement("article");
    card.className = "project-card project-card--future reveal";
    card.style.setProperty("--d", `${index * 80}ms`);
    card.innerHTML = `
      <div class="project-card__icon" aria-hidden="true">${ICONS.plus}</div>
      <h3 class="project-card__title">More on the way</h3>
      <p class="project-card__desc" style="max-width: 320px; margin-bottom: 18px;">
        New native tools are actively being built. Follow on GitHub to catch the next Tiya release.
      </p>
      <a class="card-btn card-btn--gh" href="https://github.com/jcksprwx" target="_blank" rel="noopener">
        ${ICONS.github}
        <span>Follow @jcksprwx</span>
      </a>
    `;
    return card;
  }

  function renderProjects() {
    if (!grid) return;
    grid.innerHTML = "";
    const filtered =
      activeCategory === "All"
        ? projects
        : projects.filter((p) => p.category === activeCategory);

    filtered.forEach((p, idx) => grid.appendChild(createProjectCard(p, idx)));
    if (activeCategory === "All") {
      grid.appendChild(createFutureCard(filtered.length));
    }
    observeReveals();
    applyCachedGitHubStats();
  }

  function renderFooterLinks() {
    if (!footerLinks) return;
    footerLinks.innerHTML =
      projects
        .map(
          (p) =>
            `<a href="${p.website}" target="_blank" rel="noopener">${p.shortName || p.name}</a>`
        )
        .join("") +
      `<a href="about.html">About</a>` +
      `<a href="privacy.html">Privacy</a>` +
      `<a href="terms.html">Terms</a>` +
      `<a href="https://github.com/jcksprwx" target="_blank" rel="noopener">GitHub</a>`;
  }

  /* ---------- Scroll Reveal ---------- */
  let observer;
  function observeReveals() {
    const items = document.querySelectorAll(".reveal:not(.is-visible)");
    if (reducedMotion || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
      );
    }
    items.forEach((el) => observer.observe(el));
  }

  /* ---------- Live GitHub Stats (Cached in sessionStorage) ---------- */
  const ghCache = {};

  function formatCount(n) {
    if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "k";
    return String(n);
  }

  function animateValue(el, target) {
    if (!el || reducedMotion || target <= 0) {
      if (el) el.textContent = formatCount(target);
      return;
    }
    const start = performance.now();
    const duration = 700;
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = formatCount(Math.round(target * eased));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function applyCachedGitHubStats() {
    let totalStars = 0;
    let hasAny = false;

    projects.forEach((p) => {
      if (!p.repo) return;
      const data = ghCache[p.repo];
      if (!data) return;

      if (typeof data.stars === "number") {
        hasAny = true;
        totalStars += data.stars;
        document
          .querySelectorAll(`[data-stars="${p.repo}"]`)
          .forEach((el) => (el.textContent = `★ ${formatCount(data.stars)}`));
      }
      if (data.tag) {
        document.querySelectorAll(`[data-release="${p.repo}"]`).forEach((el) => {
          el.textContent = data.tag;
          if (data.tagUrl) el.href = data.tagUrl;
          el.hidden = false;
        });
      } else if (data.noRelease) {
        document.querySelectorAll(`[data-release="${p.repo}"]`).forEach((el) => {
          el.hidden = true;
        });
      }
      if (data.betaTag) {
        document.querySelectorAll(`[data-beta="${p.repo}"]`).forEach((el) => {
          el.textContent = data.betaTag;
          if (data.betaUrl) el.href = data.betaUrl;
          el.hidden = false;
        });
      }
    });

    if (hasAny) {
      const totalEl = document.getElementById("total-stars");
      const statStars = document.getElementById("stat-stars");
      if (totalEl) totalEl.textContent = `★ ${formatCount(totalStars)}`;
      if (statStars) animateValue(statStars, totalStars);
    }
  }

  async function fetchGitHubStats() {
    const cacheKey = "tiya_gh_stats_v6";
    try {
      const saved = sessionStorage.getItem(cacheKey);
      if (saved) {
        Object.assign(ghCache, JSON.parse(saved));
        applyCachedGitHubStats();
        return;
      }
    } catch (_) {}

    await Promise.all(
      projects.map(async (p) => {
        if (!p.repo) return;
        ghCache[p.repo] = ghCache[p.repo] || {};
        try {
          const [repoRes, relRes] = await Promise.all([
            fetch(`https://api.github.com/repos/${p.repo}`),
            fetch(`https://api.github.com/repos/${p.repo}/releases?per_page=10`)
          ]);
          if (repoRes.ok) {
            const repoJson = await repoRes.json();
            ghCache[p.repo].stars = repoJson.stargazers_count;
          }
          if (relRes.ok) {
            const releases = await relRes.json();
            if (Array.isArray(releases)) {
              const stable = releases.find((r) => !r.draft && !r.prerelease);
              const beta = releases.find((r) => !r.draft && r.prerelease);
              if (stable) {
                ghCache[p.repo].tag = stable.tag_name;
                ghCache[p.repo].tagUrl = stable.html_url;
              } else {
                ghCache[p.repo].noRelease = true;
              }
              if (beta) {
                ghCache[p.repo].betaTag = beta.tag_name;
                ghCache[p.repo].betaUrl = beta.html_url;
              }
            }
          }
        } catch (_) {}
      })
    );

    try {
      sessionStorage.setItem(cacheKey, JSON.stringify(ghCache));
    } catch (_) {}
    applyCachedGitHubStats();
  }

  /* ---------- Full-Viewport Interactive Constellation Canvas ---------- */
  function initBgParticles() {
    const canvas = document.getElementById("bg-particles");
    if (!canvas || reducedMotion) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const palette = [
      [255, 59, 99],   // crimson
      [168, 117, 255], // violet
      [56, 189, 248],  // cyan-blue
      [16, 185, 129],  // emerald
      [246, 246, 252]  // starlight
    ];

    let w = 0;
    let h = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let raf = 0;
    let mx = -9999;
    let my = -9999;
    let activePointer = false;
    let particles = [];

    function makeParticles() {
      const count = Math.min(95, Math.max(45, Math.round((w || 1200) / 16)));
      particles = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * (w || 1200),
        y: Math.random() * (h || 800),
        r: 1.4 + Math.random() * 1.6,
        vx: (Math.random() - 0.5) * 0.55,
        vy: (Math.random() - 0.5) * 0.55,
        alpha: 0.55 + Math.random() * 0.35,
        rgb: palette[i % palette.length]
      }));
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!particles.length) makeParticles();
    }

    const LINK_DIST = 145;
    const GRAB_DIST = 180;

    function draw() {
      if (document.hidden) {
        raf = 0;
        return;
      }
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        p.x = Math.max(0, Math.min(w, p.x));
        p.y = Math.max(0, Math.min(h, p.y));

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < LINK_DIST) {
            const lineAlpha = (1 - dist / LINK_DIST) * 0.24;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${p.rgb[0]}, ${p.rgb[1]}, ${p.rgb[2]}, ${lineAlpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        if (activePointer) {
          const dxP = mx - p.x;
          const dyP = my - p.y;
          const distP = Math.hypot(dxP, dyP);
          if (distP < GRAB_DIST) {
            const grabAlpha = (1 - distP / GRAB_DIST) * 0.42;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mx, my);
            ctx.strokeStyle = `rgba(168, 117, 255, ${grabAlpha})`;
            ctx.lineWidth = 1.1;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.rgb[0]}, ${p.rgb[1]}, ${p.rgb[2]}, ${p.alpha})`;
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener(
      "pointermove",
      (e) => {
        mx = e.clientX;
        my = e.clientY;
        activePointer = true;
      },
      { passive: true }
    );
    window.addEventListener(
      "pointerleave",
      () => {
        activePointer = false;
      },
      { passive: true }
    );
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && !raf) raf = requestAnimationFrame(draw);
    });

    raf = requestAnimationFrame(draw);
  }

  /* ---------- Custom Trailing Ring + Dot Cursor + Live Firework Sparks ---------- */
  function initCustomCursor() {
    if (reducedMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const sparkCanvas = document.createElement("canvas");
    sparkCanvas.className = "cursor-sparks";
    sparkCanvas.setAttribute("aria-hidden", "true");
    const sCtx = sparkCanvas.getContext("2d");

    const ringEl = document.createElement("div");
    ringEl.className = "cursor-ring";
    ringEl.setAttribute("aria-hidden", "true");

    const dot = document.createElement("div");
    dot.className = "cursor-dot";
    dot.setAttribute("aria-hidden", "true");

    document.body.appendChild(sparkCanvas);
    document.body.appendChild(ringEl);
    document.body.appendChild(dot);
    document.documentElement.classList.add("fx-cursor");

    const sparkColors = [
      [255, 59, 99],   // crimson
      [168, 117, 255], // violet
      [56, 189, 248],  // cyan
      [16, 185, 129],  // emerald
      [255, 179, 71],  // amber
      [255, 255, 255]  // white star
    ];
    const sparks = [];
    let sw = 0;
    let sh = 0;
    let sdpr = 1;

    function resizeSparks() {
      if (!sCtx) return;
      sdpr = Math.min(window.devicePixelRatio || 1, 2);
      sw = window.innerWidth;
      sh = window.innerHeight;
      sparkCanvas.width = Math.round(sw * sdpr);
      sparkCanvas.height = Math.round(sh * sdpr);
      sCtx.setTransform(sdpr, 0, 0, sdpr, 0, 0);
    }
    resizeSparks();
    window.addEventListener("resize", resizeSparks, { passive: true });

    function spawnSparks(x, y, count, speedMin, speedMax, radiusOffset) {
      if (!sCtx) return;
      for (let i = 0; i < count; i++) {
        if (sparks.length >= 160) sparks.shift();
        const angle = Math.random() * Math.PI * 2;
        const speed = speedMin + Math.random() * (speedMax - speedMin);
        const startX = x + Math.cos(angle) * radiusOffset;
        const startY = y + Math.sin(angle) * radiusOffset;
        sparks.push({
          x: startX,
          y: startY,
          px: startX,
          py: startY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: 0.022 + Math.random() * 0.025,
          size: 1.1 + Math.random() * 1.6,
          rgb: sparkColors[Math.floor(Math.random() * sparkColors.length)]
        });
      }
    }

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let lastSparkX = -100;
    let lastSparkY = -100;
    let scale = 1;
    let tScale = 1;
    let shown = false;
    let hovering = false;
    let pressed = false;

    document.addEventListener("pointermove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!shown) {
        shown = true;
        rx = mx;
        ry = my;
        lastSparkX = mx;
        lastSparkY = my;
        dot.style.opacity = "1";
        ringEl.style.opacity = "1";
      }
      dot.style.transform = `translate3d(${mx}px,${my}px,0)`;

      const moved = Math.hypot(mx - lastSparkX, my - lastSparkY);
      if (moved > 10) {
        spawnSparks(rx, ry, hovering ? 3 : 2, 0.6, 2.1, 18 * scale);
        lastSparkX = mx;
        lastSparkY = my;
      }
    });

    document.addEventListener("pointerover", (e) => {
      hovering = !!e.target.closest("a, button, summary");
      dot.classList.toggle("is-hover", hovering);
      ringEl.classList.toggle("is-hover", hovering);
      if (!pressed) tScale = hovering ? 1.75 : 1;
    });

    document.addEventListener("pointerdown", (e) => {
      pressed = true;
      tScale = 0.72;
      spawnSparks(e.clientX, e.clientY, 20, 1.8, 5.2, 6);
      const burst = document.createElement("div");
      burst.className = "cursor-burst";
      burst.style.setProperty("--bx", `${e.clientX}px`);
      burst.style.setProperty("--by", `${e.clientY}px`);
      document.body.appendChild(burst);
      burst.addEventListener("animationend", () => burst.remove(), { once: true });
    });

    document.addEventListener("pointerup", () => {
      pressed = false;
      tScale = hovering ? 1.75 : 1;
    });

    document.documentElement.addEventListener("pointerleave", () => {
      shown = false;
      dot.style.opacity = "0";
      ringEl.style.opacity = "0";
    });

    (function cursorLoop() {
      if (!document.hidden) {
        const dx = mx - rx;
        const dy = my - ry;
        rx += dx * 0.16;
        ry += dy * 0.16;
        scale += (tScale - scale) * 0.22;

        const speed = Math.min(Math.hypot(dx, dy) * 0.012, 0.35);
        const angle = Math.atan2(dy, dx) * (180 / Math.PI);
        const sx = (scale * (1 + speed)).toFixed(3);
        const sy = (scale * (1 - speed * 0.45)).toFixed(3);

        ringEl.style.transform = `translate3d(${rx}px,${ry}px,0) rotate(${angle.toFixed(1)}deg) scale(${sx},${sy})`;

        if (sCtx) {
          sCtx.clearRect(0, 0, sw, sh);
          for (let i = sparks.length - 1; i >= 0; i--) {
            const sp = sparks[i];
            sp.px = sp.x;
            sp.py = sp.y;
            sp.x += sp.vx;
            sp.y += sp.vy;
            sp.vx *= 0.96;
            sp.vy = sp.vy * 0.96 + 0.045;
            sp.life -= sp.decay;

            if (sp.life <= 0) {
              sparks.splice(i, 1);
              continue;
            }

            const a = sp.life * 0.95;
            sCtx.beginPath();
            sCtx.moveTo(sp.px, sp.py);
            sCtx.lineTo(sp.x, sp.y);
            sCtx.strokeStyle = `rgba(${sp.rgb[0]}, ${sp.rgb[1]}, ${sp.rgb[2]}, ${a * 0.7})`;
            sCtx.lineWidth = sp.size;
            sCtx.lineCap = "round";
            sCtx.stroke();

            sCtx.beginPath();
            sCtx.arc(sp.x, sp.y, sp.size * 0.85, 0, Math.PI * 2);
            sCtx.fillStyle = `rgba(${sp.rgb[0]}, ${sp.rgb[1]}, ${sp.rgb[2]}, ${a})`;
            sCtx.fill();
          }
        }
      }
      requestAnimationFrame(cursorLoop);
    })();
  }

  /* ---------- Init ---------- */
  renderFilters();
  renderProjects();
  renderFooterLinks();
  observeReveals();
  initBgParticles();
  initCustomCursor();
  fetchGitHubStats();
})();
