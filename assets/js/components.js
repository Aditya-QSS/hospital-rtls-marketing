(function () {
  const componentPaths = {
    header: "components/header.html",
    footer: "components/footer.html",
    cta: "components/cta.html"
  };

  const componentFallbacks = {
    header: `
      <header class="site-header" data-site-header>
        <a class="brand" href="index.html" aria-label="QSS CareTrack RTLS home">
          <span class="brand__mark" aria-hidden="true">Q</span>
          <span class="brand__text"><strong>QSS CareTrack</strong><span>RTLS</span></span>
        </a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-navigation">
          <span class="sr-only">Toggle navigation</span>
          <span aria-hidden="true"></span><span aria-hidden="true"></span><span aria-hidden="true"></span>
        </button>
        <nav class="primary-nav" id="primary-navigation" aria-label="Primary navigation">
          <a href="index.html" data-nav-link="index">Home</a>
          <a href="about.html" data-nav-link="about">About</a>
          <a href="services.html" data-nav-link="services">Services</a>
          <a href="blog.html" data-nav-link="blog">Resources</a>
          <a href="contact.html" data-nav-link="contact">Contact</a>
        </nav>
        <a class="button button--primary header-cta" href="contact.html">Book a Demo</a>
      </header>
    `,
    footer: `
      <footer class="site-footer">
        <div class="container footer-grid">
          <div class="footer-brand">
            <a class="brand brand--footer" href="index.html" aria-label="QSS CareTrack RTLS home">
              <span class="brand__mark" aria-hidden="true">Q</span>
              <span class="brand__text"><strong>QSS CareTrack</strong><span>RTLS</span></span>
            </a>
            <p>Enterprise indoor visibility software for hospitals, clinics, assisted living teams, and large healthcare campuses.</p>
          </div>
          <div><h2>Platform</h2><ul class="footer-links"><li><a href="services.html#patient-tracking">Patient Tracking</a></li><li><a href="services.html#asset-tracking">Asset Tracking</a></li><li><a href="services.html#device-health">Device Health</a></li><li><a href="services.html#access-control">Role-Based Access</a></li></ul></div>
          <div><h2>Company</h2><ul class="footer-links"><li><a href="about.html">About</a></li><li><a href="blog.html">Resources</a></li><li><a href="contact.html">Contact</a></li></ul></div>
          <div><h2>Contact</h2><ul class="footer-links"><li><a href="mailto:sales@qsscaretrack.com">sales@qsscaretrack.com</a></li><li><a href="tel:+18005550192">+1 800 555 0192</a></li><li>Healthcare RTLS consultations</li></ul></div>
        </div>
        <div class="container footer-bottom"><p>&copy; 2026 QSS CareTrack RTLS. All rights reserved.</p><a href="contact.html">Request consultation</a></div>
      </footer>
    `,
    cta: `
      <section class="cta-band section" aria-labelledby="shared-cta-title">
        <div class="container cta-band__inner">
          <div><p class="eyebrow">Deployment-ready visibility</p><h2 id="shared-cta-title">Plan an RTLS rollout with the right clinical and operational context.</h2><p>Talk with our team about locations, tags, anchors, alert workflows, user access, and the facility outcomes your stakeholders need to improve.</p></div>
          <div class="cta-band__actions"><a class="button button--primary" href="contact.html">Book a Demo</a><a class="button button--secondary" href="services.html">Explore Platform</a></div>
        </div>
      </section>
    `
  };

  function getComponentName(host) {
    return host.getAttribute("data-component");
  }

  function loadComponent(host) {
    const componentName = getComponentName(host);
    const path = componentPaths[componentName];

    if (!path) {
      return Promise.resolve();
    }

    return fetch(path)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Unable to load ${path}`);
        }
        return response.text();
      })
      .then((html) => {
        host.innerHTML = html;
      })
      .catch(() => {
        host.innerHTML = componentFallbacks[componentName] || "";
      });
  }

  function loadAllComponents() {
    const hosts = Array.from(document.querySelectorAll("[data-component]"));
    return Promise.all(hosts.map(loadComponent));
  }

  window.CareTrackComponents = {
    loadAll: loadAllComponents
  };
})();
