(() => {
  const header = document.querySelector(".site-header");
  const year = document.getElementById("year");
  const progress = document.querySelector(".page-progress span");
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".navigation");
  if (year) year.textContent = String(new Date().getFullYear());

  const updateScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.transform = "scaleX(" + (max > 0 ? window.scrollY / max : 0) + ")";
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", updateScroll, { passive: true });
  window.addEventListener("resize", updateScroll);
  updateScroll();

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") !== "true";
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Tutup navigasi" : "Buka navigasi");
      nav.classList.toggle("is-open", open);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Buka navigasi");
      nav.classList.remove("is-open");
    }));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Buka navigasi");
        nav.classList.remove("is-open");
      }
    });
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const targets = document.querySelectorAll(".section-index,.hero-copy,.intro-copy,.featured-project,.journey-content,.interest-list article,.achievement-card,.contact-layout");
  if (!reduceMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, current) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          current.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
    targets.forEach((element, index) => {
      element.classList.add("reveal");
      element.style.transitionDelay = Math.min((index % 4) * 65, 195) + "ms";
      observer.observe(element);
    });
  }


  const recognition = document.querySelector(".achievement-grid");
  if (recognition) {
    const intro = recognition.querySelector(":scope > div");
    const cards = Array.from(recognition.querySelectorAll(":scope article.achievement-card"));
    if (intro && cards.length) {
      const gallery = document.createElement("div");
      gallery.className = "recognition-gallery";
      gallery.setAttribute("aria-live", "polite");
      cards.forEach(card => {
        const text = card.textContent.toLowerCase();
        const category = card.classList.contains("certificate-course")
          ? (text.includes("data") || text.includes("strategis") || text.includes("bisnis") ? "business" : "technology")
          : "writing";
        card.dataset.category = category;
        gallery.appendChild(card);
      });
      const toolbar = recognition.querySelector(".recognition-toolbar");
      if (toolbar) toolbar.addEventListener("click", event => {
        const button = event.target.closest("[data-filter]");
        if (!button) return;
        const filter = button.dataset.filter;
        toolbar.querySelectorAll("[data-filter]").forEach(item => {
          const active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        cards.forEach(card => { card.hidden = filter !== "all" && card.dataset.category !== filter; });
      });
      recognition.appendChild(gallery);
    }
  }

  const lightbox = document.createElement("div");
  lightbox.className = "recognition-lightbox";
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.setAttribute("aria-label", "Pratinjau sertifikat");
  lightbox.innerHTML = '<button class="recognition-lightbox-close" type="button" aria-label="Tutup pratinjau">×</button><img alt=""><p class="recognition-lightbox-caption"></p>';
  document.body.appendChild(lightbox);
  const lightboxImage = lightbox.querySelector("img");
  const lightboxCaption = lightbox.querySelector(".recognition-lightbox-caption");
  const closeLightbox = () => {
    lightbox.classList.remove("is-open");
    lightboxImage.removeAttribute("src");
    document.body.style.removeProperty("overflow");
  };
  document.addEventListener("click", event => {
    const target = event.target.closest(".certificate-image-link, .achievement-card figure:not(.certificate-image) img");
    if (!target) return;
    const image = target.matches("img") ? target : target.querySelector("img");
    if (!image) return;
    event.preventDefault();
    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = image.alt;
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
    lightbox.querySelector("button").focus();
  });
  lightbox.addEventListener("click", event => {
    if (event.target === lightbox || event.target.closest(".recognition-lightbox-close")) closeLightbox();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && lightbox.classList.contains("is-open")) closeLightbox();
  });

  const links = Array.from(document.querySelectorAll('.navigation a[href^="#"]'));
  const sections = links.map(link => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(link => {
          if (link.getAttribute("href") === "#" + entry.target.id) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => navObserver.observe(section));
  }
})();