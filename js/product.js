// Details page: fill the page with the product the user clicked
const product = JSON.parse(localStorage.getItem("selectedProduct"));

if (product) {
  document.title = product.name + " | JESIX Store";
  document.getElementById("breadcrumb-name").textContent = product.name;
  document.getElementById("product-name").textContent = product.name;
  document.getElementById("product-image").src = product.image;
  document.getElementById("product-image").alt = product.name;
  document.getElementById("product-description").textContent = product.description;
  document.getElementById("product-price").textContent =
    product.price.toLocaleString("en-US") + " Toman";
  document.getElementById("product-old-price").textContent = product.oldPrice;
}

// "Add to Cart" button on the details page
document.getElementById("add-to-cart").addEventListener("click", function () {
  if (product) {
    const qty = Number(document.getElementById("quantity").value) || 1;
    addProductToCart(product, qty);
  }
});