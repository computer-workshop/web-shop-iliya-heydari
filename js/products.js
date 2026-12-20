// Add products to the cart when "Add to Cart" is clicked
const cards = document.querySelectorAll(".product-card");

// Read the product info from a card
function getCardProduct(card) {
  return {
    id: Number(card.dataset.id),
    name: card.dataset.name,
    price: Number(card.dataset.price),
    image: card.querySelector("img").getAttribute("src")
  };
}

for (const card of cards) {
  card.querySelector("button").addEventListener("click", function () {
    addProductToCart(getCardProduct(card), 1);
  });
}
// When a card link (image or name) is clicked, remember the product
for (const card of cards) {
  for (const link of card.querySelectorAll("a")) {
    link.addEventListener("click", function () {
      const product = getCardProduct(card);
      product.description = card.querySelector(".description").textContent;

      const oldPrice = card.querySelector("del");
      product.oldPrice = oldPrice ? oldPrice.textContent : "";

      localStorage.setItem("selectedProduct", JSON.stringify(product));
    });
  }
}