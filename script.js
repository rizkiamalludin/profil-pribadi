(() => {
  const root = document.documentElement;
  const body = document.body;
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Branded loading screen
  const loader = document.createElement("div");
  loader.className = "site-loader";
  loader.setAttribute("role", "status");
  loader.setAttribute("aria-label", "Memuat portofolio");
  loader.innerHTML = '<div class="loader-inner"><img class="loader-logo" src="logo.svg" alt="M. Rizki Amalludin"><span class="loader-line" aria-hidden="true"></span></div>';
  body.prepend(loader);
  const hideLoader = () => window.setTimeout(() => loader.classList.add("is-hidden"), 180);
  if (document.readyState === "complete") hideLoader();
  else window.addEventListener("load", hideLoader, { once: true });
  window.setTimeout(hideLoader, 1500);

  // Theme preference
  const toggle = document.getElementById("theme-toggle");
  let savedTheme = null;
  try { savedTheme = localStorage.getItem("profile-theme"); } catch {}
  const applyTheme = (theme) => {
    const light = theme === "light";
    root.dataset.theme = light ? "light" : "dark";
    if (!toggle) return;
    toggle.setAttribute("aria-pressed", String(light));
    toggle.setAttribute("aria-label", light ? "Aktifkan tema gelap" : "Aktifkan tema terang");
    if (toggle.firstElementChild) toggle.firstElementChild.textContent = light ? "☾" : "☼";
  };
  applyTheme(savedTheme === "light" ? "light" : "dark");
  if (toggle) toggle.addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    applyTheme(next);
    try { localStorage.setItem("profile-theme", next); } catch {}
  });

  // Scroll progress and compact header state
  const progress = document.createElement("div");
  progress.className = "page-progress";
  progress.innerHTML = "<span></span>";
  body.append(progress);
  const progressBar = progress.firstElementChild;
  const header = document.querySelector(".site-header");
  const updateScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.transform = "scaleX(" + (max > 0 ? window.scrollY / max : 0) + ")";
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();

  // Subtle reveal on scroll; content remains visible if motion is reduced.
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealTargets = document.querySelectorAll(".hero-copy,.profile-frame,.content-section,.contact-section,.site-footer");
  if (!reduceMotion && "IntersectionObserver" in window) {
    body.classList.add("reveal-ready");
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealTargets.forEach((element, index) => {
      element.classList.add("reveal");
      element.style.transitionDelay = (index === 0 || index === 1 ? 0 : Math.min(index * 45, 180)) + "ms";
      observer.observe(element);
    });
  }

  // Mark the current section in the navigation.
  const navLinks = Array.from(document.querySelectorAll('.navigation a[href^="#"]'));
  const sections = navLinks.map(link => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          if (link.getAttribute("href") === "#" + entry.target.id) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => navObserver.observe(section));
  }
})();