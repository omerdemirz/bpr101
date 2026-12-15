const searchInput = document.querySelector("#event-search-input");
const clearButton = document.querySelector("#clear-event-search");
const eventCards = [...document.querySelectorAll("#event-list article")];
const resultCount = document.querySelector("#event-result-count");
const noResults = document.querySelector("#event-no-results");

function filterEvents() {
  const query = searchInput.value.trim().toLocaleLowerCase("tr-TR");
  let visibleCount = 0;

  for (const card of eventCards) {
    const title = card.querySelector("h2").textContent
      .trim()
      .toLocaleLowerCase("tr-TR");
    const matches = title.includes(query);
    card.hidden = !matches;
    if (matches) visibleCount += 1;
  }

  resultCount.textContent = `${visibleCount} etkinlik gösteriliyor.`;
  noResults.hidden = visibleCount !== 0;
}

searchInput.addEventListener("input", filterEvents);
clearButton.addEventListener("click", () => {
  searchInput.value = "";
  filterEvents();
  searchInput.focus();
});

filterEvents();
