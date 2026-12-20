// Payment page: save the order when the form is submitted
const paymentForm = document.getElementById("payment-form");

paymentForm.addEventListener("submit", function (event) {
  // Stop the normal form submit
  event.preventDefault();

  const cart = getCart();
  if (cart.length === 0) {
    alert("Your cart is empty. Please add a product first.");
    return;
  }

  // Calculate the final total and keep only name and qty of each item
  let total = 0;
  const items = [];
  for (const item of cart) {
    total += item.price * item.qty;
    items.push({ name: item.name, qty: item.qty });
  }

  const orders = getOrders();
  orders.push({
    id: Date.now(),
    date: new Date().toLocaleDateString("fa-IR-u-nu-latn", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }),
    items: items,
    total: total
  });

  saveOrders(orders);
  saveCart([]);
  window.location.href = "success.html";
});