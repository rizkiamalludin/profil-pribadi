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



  const toolbar = document.querySelector(".recognition-toolbar");
  const cards = Array.from(document.querySelectorAll(".recognition-gallery .achievement-card"));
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

  const lightbox = document.createElement("div");
  lightbox.className = "recognition-lightbox";
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.setAttribute("aria-label", "Pratinjau sertifikat");
  lightbox.innerHTML = '<button class="recognition-lightbox-close" type="button" aria-label="Tutup pratinjau">×</button><img alt=""><p class="recognition-lightbox-caption"></p>';
  document.body.appendChild(lightbox);
  const previewImage = lightbox.querySelector("img");
  const closePreview = () => {
    lightbox.classList.remove("is-open");
    previewImage.removeAttribute("src");
    document.body.style.removeProperty("overflow");
  };
  document.addEventListener("click", event => {
    const link = event.target.closest(".certificate-image-link");
    if (!link) return;
    const image = link.querySelector("img");
    if (!image) return;
    event.preventDefault();
    previewImage.src = image.currentSrc || image.src;
    previewImage.alt = image.alt;
    lightbox.querySelector("p").textContent = image.alt;
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
    lightbox.querySelector("button").focus();
  });
  lightbox.addEventListener("click", event => {
    if (event.target === lightbox || event.target.closest(".recognition-lightbox-close")) closePreview();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && lightbox.classList.contains("is-open")) closePreview();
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