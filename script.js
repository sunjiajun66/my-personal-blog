
// ============================
// MY JOURNAL - Main JavaScript
// ============================

// 1. Dark Mode

const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
  themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    themeToggle.textContent = isDark ? "☀" : "☾";

    localStorage.setItem("theme", isDark ? "dark" : "light");
  });

  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀";
  }
}

// 2. Load Articles

const articleGrid = document.getElementById("articleGrid");
const searchInput = document.getElementById("searchInput");
const noResults = document.getElementById("noResults");

function renderArticles(keyword = "") {

  if (!articleGrid || typeof ARTICLES === "undefined") {
    return;
  }

  const filteredArticles = ARTICLES.filter(article => {
    const text = [
      article.title,
      article.category,
      article.summary,
      ...(article.content || [])
    ].join(" ").toLowerCase();

    return text.includes(keyword.toLowerCase().trim());
  });

  articleGrid.innerHTML = filteredArticles.map(article => `
    <article class="article-card">

      <img
        class="article-image"
        src="${article.image}"
        alt="${article.title}"
        loading="lazy"
      >

      <p class="category">${article.category}</p>

      <h3>${article.title}</h3>

      <p>${article.summary}</p>

      <a href="article.html?id=${encodeURIComponent(article.id)}">
        Read more →
      </a>

    </article>
  `).join("");

  if (noResults) {
    noResults.hidden = filteredArticles.length !== 0;
  }
}

// 3. Search Articles

if (searchInput) {
  searchInput.addEventListener("input", function () {
    renderArticles(searchInput.value);
  });
}

// 4. Initial Loading

renderArticles();

console.log("My Journal is ready!");
