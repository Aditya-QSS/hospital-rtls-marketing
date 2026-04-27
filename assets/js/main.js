(function () {
  function initOptionalModule(moduleName) {
    const module = window[moduleName];

    if (module && typeof module.init === "function") {
      module.init();
    }
  }

  function initSite() {
    initOptionalModule("CareTrackNavigation");
    initOptionalModule("CareTrackAnimations");
    initOptionalModule("CareTrackBlog");
    initOptionalModule("CareTrackContact");
  }

  document.addEventListener("DOMContentLoaded", () => {
    window.CareTrackComponents
      .loadAll()
      .catch((error) => {
        console.error(error);
      })
      .finally(initSite);
  });
})();
