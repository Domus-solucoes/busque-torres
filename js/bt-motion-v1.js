/* Busque Torres — camada visual independente. Não consulta serviços nem altera dados. */
(() => {
  "use strict";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const $ = id => document.getElementById(id);
  const ease = "cubic-bezier(.22,.75,.24,1)";
  const animate = (el, frames, options) => {
    if (!el || reduced.matches || typeof el.animate !== "function") return null;
    return el.animate(frames, { easing: ease, ...options });
  };
  const visible = el => {
    if (!el) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight;
  };

  /* Navigation remains native, including back/forward and URL history. */
  function route(url) {
    if (!url) return "";
    try {
      const u = new URL(url, location.href);
      if (u.origin !== location.origin) return "";
      if (u.pathname === "/" || u.pathname === "/index.html" || u.pathname === "/index") return "home";
      if (/^\/empresa(?:\.html|\/[^/]+\/?|$)/.test(u.pathname)) return "profile";
    } catch {}
    return "";
  }
  function navigationType(from, to) {
    const a = route(from), b = route(to);
    return a === "profile" && b === "home" ? "bt-back" : "";
  }
  function safeType(vt, type) {
    if (!vt) return false;
    vt.ready?.catch(() => {});
    vt.finished?.catch(() => {});
    if (!type || reduced.matches || !vt.types || typeof vt.types.add !== "function") {
      vt.skipTransition?.(); return false;
    }
    vt.types.add(type); return true;
  }
  let shards = [];
  function cleanupShards() {
    shards.forEach(el => el.remove()); shards = [];
  }
  function buildShards() {
    // Clone only the visible, static surface, never scripts, forms or iframes.
    cleanupShards();
    const sections = [...document.body.children].filter(el =>
      el.matches("header, main, section.hero, footer") && el.getBoundingClientRect().height > 0
    );
    if (!sections.length) return false;
    const y = window.scrollY;
    const bg = getComputedStyle(document.body).backgroundColor;
    for (const side of ["left", "right"]) {
      const shard = document.createElement("div");
      shard.className = "bt-motion-crack";
      shard.style.backgroundColor = bg;
      shard.style.viewTransitionName = "bt-crack-" + side;
      shard.setAttribute("aria-hidden", "true"); shard.inert = true;
      const inner = document.createElement("div");
      inner.className = "bt-motion-crack-inner";
      inner.style.transform = "translateY(-" + y + "px)";
      for (const section of sections) {
        const copy = section.cloneNode(true);
        if (copy.id) copy.removeAttribute("id");
        copy.querySelectorAll("script,iframe,form,video,audio,object,embed,link").forEach(el => el.remove());
        copy.querySelectorAll("[hidden]").forEach(el => el.remove());
        copy.querySelectorAll("[id]").forEach(el => el.removeAttribute("id"));
        copy.querySelectorAll("img").forEach(img => { img.removeAttribute("srcset"); img.loading = "eager"; });
        inner.append(copy);
      }
      shard.append(inner); document.body.append(shard); shards.push(shard);
    }
    return true;
  }
  window.addEventListener("pageswap", event => {
    try {
      const vt = event.viewTransition;
      const type = navigationType(location.href, event.activation?.entry?.url);
      if (!safeType(vt, type)) return;
      if (type === "bt-back" && !buildShards()) vt.skipTransition?.();
      vt.finished?.catch(() => {}).finally(cleanupShards);
    } catch { cleanupShards(); event.viewTransition?.skipTransition?.(); }
  });
  window.addEventListener("pageshow", cleanupShards);

  // Home-only effects. Profile and SEO pages use only the native transitions above.
  let dock, dockLink, dockName, lastSponsor = "", overlay, scheduled = false, lastTop = 0, hasObserver = false;
  function clearOverlay() {
    if (overlay) { overlay.remove(); overlay = null; }
    const banner=$("bannerSection");
    if (banner?.classList.contains("bt-motion-wiping")) banner.classList.remove("bt-motion-wiping");
  }
  function syncDock() {
    if (!dock) return;
    const banner = $("bannerSection"), link = $("bannerLink"), name = $("masterVisibleName");
    const body = document.body;
    if (!banner || !link || !name || !body) return;
    const href = link.getAttribute("href") || "";
    const sponsor = name.textContent.trim();
    const eligible = route(href) === "profile" && !!sponsor;
    const modal = body.classList.contains("modal-open") || body.classList.contains("bt-offers-open") ||
      $("accessOverlay")?.classList.contains("open");
    // Never cover the original navigation. When the large Master is visible,
    // the strip is hidden, including if the card is just entering the screen.
    const nav = document.querySelector(".home-nav");
    const navBottom = nav ? nav.getBoundingClientRect().bottom : 0;
    const top = Math.max(0, Math.ceil(navBottom));
    const shown = eligible && !modal && !visible(banner) && top < innerHeight - 80;
    if (href !== lastSponsor) {
      lastSponsor = href;
      dockLink.href = link.href;
      dockName.textContent = sponsor;
      dockLink.setAttribute("aria-label", link.getAttribute("aria-label") || sponsor);
      if (shown) animate(dockName, [{ opacity: .2, transform: "translateX(12px)" }, { opacity: 1, transform: "none" }], { duration: 440 });
    } else if (dockName.textContent !== sponsor) dockName.textContent = sponsor;
    if(top!==lastTop){dock.style.top=top+"px";lastTop=top;}
    if (dock.hidden === shown) dock.hidden = !shown;
  }
  function scheduleDock() {
    if (scheduled) return;
    scheduled = true; requestAnimationFrame(() => { scheduled = false; syncDock(); });
  }
  function createDock() {
    if (dock || !$("bannerSection")) return;
    dock = document.createElement("aside"); dock.className = "bt-motion-master-dock"; dock.hidden = true;
    dock.setAttribute("aria-label", "Empresa Master");
    const badge = document.createElement("span"); badge.className = "bt-motion-master-label"; badge.textContent = "MASTER";
    dockLink = document.createElement("a"); dockLink.className = "bt-motion-master-link";
    dockName = document.createElement("strong"); dockName.className = "bt-motion-master-name";
    const small = document.createElement("small"); small.textContent = "Conhecer empresa";
    dockLink.append(dockName, small);
    const nav = document.createElement("div"); nav.className = "bt-motion-master-controls";
    for (const [id, text, label] of [["bannerPrev", "‹", "Master anterior"], ["bannerNext", "›", "Próximo Master"]]) {
      const button = document.createElement("button"); button.type = "button"; button.textContent = text; button.setAttribute("aria-label", label);
      button.addEventListener("click", () => $(id)?.click()); nav.append(button);
    }
    dock.append(badge, dockLink, nav); document.body.append(dock);
    addEventListener("scroll", () => { if (!hasObserver || lastTop > 0 || window.scrollY < 180) scheduleDock(); }, { passive: true });
    addEventListener("resize", scheduleDock, { passive: true });
    addEventListener("pageshow", scheduleDock);
    if ("IntersectionObserver" in window) {
      hasObserver=true;
      const io=new IntersectionObserver(scheduleDock, { threshold: [0, .005, 1] });
      io.observe($("bannerSection"));
      const nav=document.querySelector(".home-nav");if(nav)io.observe(nav);
    }
    if ("MutationObserver" in window) {
      new MutationObserver(scheduleDock).observe(document.body, { attributes: true, attributeFilter: ["class"] });
      const link = $("bannerLink"), access = $("accessOverlay");
      if (link) new MutationObserver(scheduleDock).observe(link, { attributes: true, childList: true, subtree: true, attributeFilter: ["href", "aria-label"] });
      if (access) new MutationObserver(scheduleDock).observe(access, { attributes: true, attributeFilter: ["class"] });
    }
    scheduleDock();
  }
  // Invoked by the original, already decoded Master renderer. No new timer.
  function beforeMaster(href, image) {
    try {
      const banner = $("bannerSection"), original = $("bannerImage");
      const previousHref = $("bannerLink")?.getAttribute("href") || "";
      clearOverlay();
      if (reduced.matches || !visible(banner) || !previousHref || previousHref === href || route(previousHref) !== "profile" ||
          !original || original.hidden || !original.complete || !original.naturalWidth ||
          !image || original.getAttribute("src") === image) return;
      const box=banner.getBoundingClientRect();if(Math.min(innerHeight,box.bottom)-Math.max(0,box.top)<Math.min(60,box.height*.25))return;
      const layer = document.createElement("div"); layer.className = "bt-motion-master-old";
      layer.setAttribute("aria-hidden", "true"); layer.inert = true;
      layer.style.background = getComputedStyle(banner).background;
      for (const el of [original]) {
        if (!el || el.hidden || !el.complete || !el.naturalWidth) continue;
        const copy = el.cloneNode(false); copy.removeAttribute("id"); copy.removeAttribute("fetchpriority"); copy.classList.remove("trocando"); copy.alt = "";
        layer.append(copy);
      }
      banner.append(layer); overlay = layer; banner.classList.add("bt-motion-wiping");
    } catch { clearOverlay(); }
  }
  function afterMaster() {
    try {
      createDock(); syncDock();
      const layer = overlay;
      if (!layer) return;
      const a = animate(layer, [
        { clipPath: "polygon(0 0,100% 0,100% 100%,0 100%)" },
        { clipPath: "polygon(0 0,57% 0,42% 100%,0 100%)", offset: .5 },
        { clipPath: "polygon(0 0,0 0,0 100%,0 100%)" }
      ], { duration: 620, fill: "forwards" });
      if (!a) { clearOverlay(); return; }
      const finish = () => { if (overlay === layer) clearOverlay(); else layer.remove(); };
      a.finished.catch(() => {}).finally(finish);
      setTimeout(finish, 850);
    } catch { clearOverlay(); }
  }
  window.BusqueMotion = Object.freeze({ beforeMaster, afterMaster });
  function homeInit() {
    if (!$("bannerSection")) return;
    createDock();
    const categories = $("categories");
    categories?.addEventListener("click", event => {
      if (!event.target.closest(".cat") || reduced.matches) return;
      requestAnimationFrame(() => {
        // Only category clicks. Ordinary search typing/remote refresh stays unchanged.
        const cards = $("cards");
        if (!cards || !document.body.classList.contains("search-mode")) return;
        [...cards.children].slice(0, 12).forEach((card, i) => {
          card.style.setProperty("--bt-deck-delay", Math.min(i, 5) * 45 + "ms");
          card.style.setProperty("--bt-deck-tilt", (i % 2 ? 5 : -5) + "deg");
          card.style.setProperty("--bt-deck-x", (i % 2 ? 18 : -18) + "px");
          card.classList.add("bt-motion-deck");
        });
      });
    }, { capture: true });

  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", homeInit, { once: true });
  else homeInit();
})();
