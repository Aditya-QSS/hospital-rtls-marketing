(function () {
  let activeCategory = "All";
  let searchTerm = "";

  function getResources() {
    return window.IntraTraceData.resources || [];
  }

  function getCategories(resources) {
    const categories = resources.map((resource) => resource.category);
    return ["All", ...new Set(categories)];
  }

  function matchesCategory(resource) {
    return activeCategory === "All" || resource.category === activeCategory;
  }

  function matchesSearch(resource) {
    const value = `${resource.title} ${resource.excerpt} ${resource.category}`.toLowerCase();
    return value.includes(searchTerm);
  }

  function createCard(resource) {
    const article = document.createElement("article");
    article.className = "blog-card reveal is-visible";
    article.innerHTML = `
      <span class="blog-card__tag">${resource.category}</span>
      <h2>${resource.title}</h2>
      <p>${resource.excerpt}</p>
      <span class="blog-card__meta">${resource.date}</span>
    `;
    return article;
  }

  function renderResources() {
    const grid = document.querySelector("[data-blog-grid]");
    const resources = getResources().filter((resource) => matchesCategory(resource) && matchesSearch(resource));

    if (!grid) {
      return;
    }

    grid.innerHTML = "";

    if (!resources.length) {
      grid.innerHTML = '<p class="large-copy">No resources match your search yet.</p>';
      return;
    }

    resources.forEach((resource) => grid.appendChild(createCard(resource)));
  }

  function createFilterButton(category) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = category;
    button.classList.toggle("is-active", category === activeCategory);
    button.addEventListener("click", () => {
      activeCategory = category;
      renderFilters();
      renderResources();
    });
    return button;
  }

  function renderFilters() {
    const filterHost = document.querySelector("[data-category-filters]");

    if (!filterHost) {
      return;
    }

    filterHost.innerHTML = "";
    getCategories(getResources()).forEach((category) => {
      filterHost.appendChild(createFilterButton(category));
    });
  }

  function bindSearch() {
    const input = document.querySelector("#resource-search");

    if (!input) {
      return;
    }

    input.addEventListener("input", () => {
      searchTerm = input.value.trim().toLowerCase();
      renderResources();
    });
  }

  function bindNewsletter() {
    const form = document.querySelector(".newsletter-form");
    const status = document.querySelector("[data-newsletter-status]");

    if (!form) {
      return;
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      form.reset();
      if (status) {
        status.textContent = "Thank you. You are on the RTLS resource list.";
      }
    });
  }

  function initBlog() {
    if (!document.querySelector("[data-blog-grid]")) {
      return;
    }

    renderFilters();
    bindSearch();
    bindNewsletter();
    renderResources();
  }

  window.IntraTraceBlog = {
    init: initBlog
  };
})();
