// Cart page: show the rows, change quantity, remove items, calculate total
const itemsBox = document.getElementById("cart-items");
const emptyBox = document.getElementById("cart-empty");
const summaryBox = document.getElementById("order-summary");

function formatPrice(number) {
  return number.toLocaleString("en-US") + " Toman";
}

function showCart() {
  const cart = getCart();
  let total = 0;
  let html = "";

  for (const item of cart) {
    const rowTotal = item.price * item.qty;
    total += rowTotal;

    html += `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">
        <h3>${item.name}</h3>
        <p class="unit-price">${formatPrice(item.price)}</p>
        <div class="quantity">
          <button type="button" data-action="minus" data-id="${item.id}">-</button>
          <span>${item.qty}</span>
          <button type="button" data-action="plus" data-id="${item.id}">+</button>
        </div>
        <p class="item-total">${formatPrice(rowTotal)}</p>
        <button type="button" class="remove" data-action="remove" data-id="${item.id}">Remove</button>
      </div>`;
  }

  itemsBox.innerHTML = html;
  document.getElementById("cart-subtotal").textContent = formatPrice(total);
  document.getElementById("cart-total").textContent = formatPrice(total);

  // Empty cart: show the message and hide the summary
  if (cart.length === 0) {
    emptyBox.classList.add("active");
    summaryBox.classList.add("hidden");
  } else {
    emptyBox.classList.remove("active");
    summaryBox.classList.remove("hidden");
  }
}

// One click listener for all the + / - / Remove buttons
itemsBox.addEventListener("click", function (event) {
  const action = event.target.dataset.action;
  if (!action) {
    return;
  }

  const id = Number(event.target.dataset.id);
  let cart = getCart();
  const item = cart.find(function (p) {
    return p.id === id;
  });

  if (action === "plus") {
    item.qty += 1;
  }
  if (action === "minus" && item.qty > 1) {
    item.qty -= 1;
  }
  if (action === "remove") {
    cart = cart.filter(function (p) {
      return p.id !== id;
    });
  }

  saveCart(cart);
  showCart();
});

showCart();