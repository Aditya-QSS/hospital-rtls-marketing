(function () {
  function revealImmediately(elements) {
    elements.forEach((element) => element.classList.add("is-visible"));
  }

  function createObserver(elements) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    elements.forEach((element) => observer.observe(element));
  }

  function initReveals() {
    const elements = Array.from(document.querySelectorAll(".reveal"));

    if (!elements.length) {
      return;
    }

    if (!("IntersectionObserver" in window)) {
      revealImmediately(elements);
      return;
    }

    createObserver(elements);
  }

  window.IntraTraceAnimations = {
    init: initReveals
  };
})();
