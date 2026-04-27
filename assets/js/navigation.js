(function () {
  function getCurrentPage() {
    return document.body.dataset.page || "index";
  }

  function setActiveNavigation() {
    const currentPage = getCurrentPage();
    const links = document.querySelectorAll("[data-nav-link]");

    links.forEach((link) => {
      const isActive = link.dataset.navLink === currentPage;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      }
    });
  }

  function closeNavigation(nav, toggle) {
    document.body.classList.remove("nav-open");
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }

  function toggleNavigation(nav, toggle) {
    const isOpen = nav.classList.toggle("is-open");
    document.body.classList.toggle("nav-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
  }

  function bindMobileNavigation() {
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.querySelector(".primary-nav");

    if (!toggle || !nav) {
      return;
    }

    toggle.addEventListener("click", () => toggleNavigation(nav, toggle));
    nav.addEventListener("click", (event) => {
      if (event.target.matches("a")) {
        closeNavigation(nav, toggle);
      }
    });
  }

  function initNavigation() {
    setActiveNavigation();
    bindMobileNavigation();
  }

  window.CareTrackNavigation = {
    init: initNavigation
  };
})();
