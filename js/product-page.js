const productDetail = document.getElementById("product-detail");

function getProductId() {
  const params = new URLSearchParams(window.location.search);
  return Number(params.get("id"));
}

function renderProduct() {
  const product = products.find(item => item.id === getProductId());

  if (!product) {
    productDetail.innerHTML = `
      <h1>Товар не знайдено</h1>
      <p class="muted-note">Можливо, посилання застаріло.</p>
      <a class="button-link" href="index.html">Перейти до каталогу</a>
    `;
    return;
  }

  document.title = product.name + " — Свічки";

  productDetail.innerHTML = `
    <div class="product-detail-layout">
      <img src="${product.image}" alt="${product.name}" width="600" height="600">
      <div class="product-detail-info">
        <h1>${product.name}</h1>
        <p class="product-description">${product.description}</p>
        <p class="product-price">${product.price} грн</p>
        <button type="button" data-id="${product.id}">Додати в кошик</button>
      </div>
    </div>
  `;

  trackViewItem(product);
}

productDetail.addEventListener("click", function (event) {
  const button = event.target.closest("button[data-id]");
  if (!button) return;

  addToCart(Number(button.dataset.id));
});

renderProduct();