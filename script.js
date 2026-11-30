(() => {
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const toggle = document.getElementById("theme-toggle");
  const root = document.documentElement;
  if (!toggle) return;

  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem("profile-theme");
  } catch {
    // Tema tetap dapat diganti jika penyimpanan lokal tidak tersedia.
  }

  const applyTheme = (theme) => {
    const light = theme === "light";
    root.dataset.theme = light ? "light" : "dark";
    toggle.setAttribute("aria-pressed", String(light));
    toggle.setAttribute("aria-label", light ? "Aktifkan tema gelap" : "Aktifkan tema terang");
    toggle.firstElementChild.textContent = light ? "☾" : "☼";
  };

  applyTheme(savedTheme === "light" ? "light" : "dark");

  toggle.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "light" ? "dark" : "light";
    applyTheme(nextTheme);
    try {
      localStorage.setItem("profile-theme", nextTheme);
    } catch {
      // Preferensi hanya berlaku selama halaman terbuka.
    }
  });

  // Tandai bagian yang sedang dibaca pada navigasi.
  const navLinks = [...document.querySelectorAll('.navigation a[href^="#"]')];
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const linkById = new Map(navLinks.map((link) => [link.hash.slice(1), link]));
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        for (const link of navLinks) link.removeAttribute("aria-current");
        linkById.get(entry.target.id)?.setAttribute("aria-current", "location");
      }
    }, { rootMargin: "-120px 0px -58% 0px", threshold: 0 });

    sections.forEach((section) => observer.observe(section));
  }
})();
