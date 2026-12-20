// Shared code: read and write the cart and orders in localStorage

function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function getOrders() {
  return JSON.parse(localStorage.getItem("orders")) || [];
}

function saveOrders(orders) {
  localStorage.setItem("orders", JSON.stringify(orders));
}

// Show the total number of items on the cart icon
function updateCartCount() {
  const countElement = document.getElementById("cart-count");
  let total = 0;
  for (const item of getCart()) {
    total += item.qty;
  }
  countElement.textContent = total;
}

// Run on every page load
updateCartCount();
// Add a product to the cart (or increase its quantity)
function addProductToCart(product, qty) {
  const cart = getCart();
  const item = cart.find(function (p) {
    return p.id === product.id;
  });

  if (item) {
    item.qty += qty;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      qty: qty
    });
  }

  saveCart(cart);
}