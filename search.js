const searchQuery = new URLSearchParams(window.location.search).get("q")?.trim() || "";
const searchField = document.getElementById("search-query");
const results = document.getElementById("search-results");
const status = document.getElementById("search-status");
searchField.value = searchQuery;
if (searchQuery) {
  const words = searchQuery.toLowerCase().split(/\s+/);
  const matches = searchIndex.filter((item) => words.every((word) => item.title.toLowerCase().includes(word)));
  status.textContent = matches.length ? `${matches.length} result${matches.length === 1 ? "" : "s"} for ?${searchQuery}?.` : `No results for ?${searchQuery}?. Try a different search.`;
  for (const item of matches) {
    const li = document.createElement("li");
    const link = document.createElement("a");
    link.href = item.url;
    link.textContent = item.title;
    li.appendChild(link);
    results.appendChild(li);
  }
} else status.textContent = "Enter a page or topic to search.";
