// Add products to the cart when "Add to Cart" is clicked
const cards = document.querySelectorAll(".product-card");

for (const card of cards) {
  const button = card.querySelector("button");
  button.addEventListener("click", function () {
    addToCart(card);
  });
}

function addToCart(card) {
  const id = Number(card.dataset.id);
  const cart = getCart();

  // Is this product already in the cart?
  const item = cart.find(function (p) {
    return p.id === id;
  });

  if (item) {
    item.qty += 1;
  } else {
    cart.push({
      id: id,
      name: card.dataset.name,
      price: Number(card.dataset.price),
      image: card.querySelector("img").getAttribute("src"),
      qty: 1
    });
  }

  saveCart(cart);
}