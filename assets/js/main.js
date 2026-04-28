(function () {
  function initOptionalModule(moduleName) {
    const module = window[moduleName];

    if (module && typeof module.init === "function") {
      module.init();
    }
  }

  function initSite() {
    initOptionalModule("IntraTraceNavigation");
    initOptionalModule("IntraTraceAnimations");
    initOptionalModule("IntraTraceBlog");
    initOptionalModule("IntraTraceContact");
  }

  document.addEventListener("DOMContentLoaded", () => {
    window.IntraTraceComponents
      .loadAll()
      .catch((error) => {
        console.error(error);
      })
      .finally(initSite);
  });
})();
