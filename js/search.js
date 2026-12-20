// Products page: filter the cards by name while typing
const searchInput = document.getElementById("search");
const noResults = document.getElementById("no-results");
const productCards = document.querySelectorAll(".product-card");

searchInput.addEventListener("input", function () {
  // Ignore spaces at the start/end and ignore upper/lower case
  const text = searchInput.value.trim().toLowerCase();
  let found = 0;

  for (const card of productCards) {
    const name = card.dataset.name.toLowerCase();

    if (name.includes(text)) {
      card.classList.remove("hidden");
      found += 1;
    } else {
      card.classList.add("hidden");
    }
  }

  // Show the message only when nothing matches
  noResults.classList.toggle("hidden", found > 0);
});