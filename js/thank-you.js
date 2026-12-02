const thankYouBox = document.getElementById("thank-you");

function getLastOrder() {
  try {
    return JSON.parse(localStorage.getItem("candle-shop-last-order"));
  } catch (error) {
    return null;
  }
}

function renderThankYou() {
  const order = getLastOrder();

  if (!order) {
    thankYouBox.innerHTML = `
      <h1>Замовлення не знайдено</h1>
      <p class="muted-note">Схоже, ви відкрили цю сторінку напряму.</p>
      <a class="button-link" href="index.html">Перейти до каталогу</a>
    `;
    return;
  }

  const rowsHtml = order.items.map(item => `
    <div class="summary-row">
      <span>${item.name} × ${item.quantity}</span>
      <span>${item.price * item.quantity} грн</span>
    </div>
  `).join("");

  thankYouBox.innerHTML = `
    <h1>Дякуємо за замовлення!</h1>
    <p>Номер вашого замовлення: <strong>${order.id}</strong></p>
    ${rowsHtml}
    <div class="summary-row summary-total">
      <span>Разом</span>
      <span>${order.total} грн</span>
    </div>
    <p class="muted-note">Це демо-магазин: замовлення нікуди не надсилається.</p>
    <a class="button-link" href="index.html">Повернутися до каталогу</a>
  `;
  
  if (typeof trackPurchase === "function") {
    trackPurchase(order);
  }
}

renderThankYou();