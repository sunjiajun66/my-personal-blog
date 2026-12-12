
const themeToggle = document.getElementById("themeToggle");

// Dark mode
if (themeToggle) {
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀";
  }

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const dark = document.body.classList.contains("dark");

    themeToggle.textContent = dark ? "☀" : "☾";
    localStorage.setItem("theme", dark ? "dark" : "light");
  });
}

// Load articles
const articleGrid = document.getElementById("articleGrid");
const searchInput = document.getElementById("searchInput");
const noResults = document.getElementById("noResults");

function renderArticles(keyword = "") {
  if (!articleGrid || typeof ARTICLES === "undefined") {
    console.error("Article database not loaded!");
    return;
  }

  onst filtered = ARTICLES.filter(article => {
    if (article.status !== "published") return false;
    const text = [
      article.title,
      article.category,
      article.summary,
      ...(article.content || [])
    ].join(" ").toLowerCase();

    return text.includes(keyword.toLowerCase().trim());
  });

  articleGrid.replaceChildren();

  filtered.forEach(article => {
    const card = document.createElement("article");
    card.className = "article-card";

    const image = document.createElement("img");
    image.className = "article-image";
    image.src = article.image;
    image.alt = article.title;
    image.loading = "lazy";

    const category = document.createElement("p");
    category.className = "category";
    category.textContent = article.category;

    const title = document.createElement("h3");
    title.textContent = article.title;

    const summary = document.createElement("p");
    summary.textContent = article.summary;

    const link = document.createElement("a");
    link.href = "article.html?id=" + encodeURIComponent(article.id);
    link.textContent = "Read more →";

    card.append(image, category, title, summary, link);
    articleGrid.appendChild(card);
  });

  if (noResults) {
    noResults.hidden = filtered.length > 0;
  }
}

// Search
if (searchInput) {
  searchInput.addEventListener("input", () => {
    renderArticles(searchInput.value);
  });
}

// Initial render
renderArticles();

console.log("My Journal is ready!");

