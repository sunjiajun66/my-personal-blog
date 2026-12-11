
// ============================
// MY JOURNAL - JavaScript
// ============================

// 1. Dark Mode

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeToggle.textContent = "☀";
    localStorage.setItem("theme", "dark");
  } else {
    themeToggle.textContent = "☾";
    localStorage.setItem("theme", "light");
  }
});

// Restore saved theme

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀";
}

// 2. Article Search

const searchInput = document.getElementById("searchInput");
const articleCards = document.querySelectorAll(".article-card");
const noResults = document.getElementById("noResults");

searchInput.addEventListener("input", function () {

  const keyword = searchInput.value.toLowerCase().trim();

  let visibleCount = 0;

  articleCards.forEach(function (card) {

    const content = card.textContent.toLowerCase();

    if (content.includes(keyword)) {
      card.style.display = "";
      visibleCount++;
    } else {
      card.style.display = "none";
    }

  });

  noResults.hidden = visibleCount !== 0;

});

console.log("My Journal website is ready!");
