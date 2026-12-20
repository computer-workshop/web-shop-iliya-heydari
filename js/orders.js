// Orders page: show the saved orders (newest first)
const ordersList = document.getElementById("orders-list");
const ordersTable = document.getElementById("orders-table");
const ordersEmpty = document.getElementById("orders-empty");
const orders = getOrders();

// No orders: show the message and hide the table
if (orders.length === 0) {
  ordersEmpty.classList.add("active");
  ordersTable.classList.add("hidden");
}

for (const order of orders.slice().reverse()) {
  const names = order.items
    .map(function (item) {
      return item.name + " x" + item.qty;
    })
    .join(", ");

  ordersList.innerHTML += `
    <tr>
      <td>${order.id}</td>
      <td>${order.date}</td>
      <td>${names}</td>
      <td>${order.total.toLocaleString("en-US")} Toman</td>
    </tr>`;
}