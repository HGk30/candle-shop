window.dataLayer = window.dataLayer || [];

const CURRENCY = "UAH";

function toItem(product, quantity) {
  return {
    item_id: String(product.id),
    item_name: product.name,
    item_category: product.category,
    price: product.price,
    quantity: quantity || 1
  };
}

function trackViewItem(product) {
  window.dataLayer.push({ ecommerce: null });
  window.dataLayer.push({
    event: "view_item",
    ecommerce: {
      currency: CURRENCY,
      value: product.price,
      items: [toItem(product, 1)]
    }
  });
}
function trackAddToCart(product, quantity) {
  const qty = quantity || 1;

  window.dataLayer.push({ ecommerce: null });
  window.dataLayer.push({
    event: "add_to_cart",
    ecommerce: {
      currency: CURRENCY,
      value: product.price * qty,
      items: [toItem(product, qty)]
    }
  });
}
function trackBeginCheckout(details) {
  window.dataLayer.push({ ecommerce: null });
  window.dataLayer.push({
    event: "begin_checkout",
    ecommerce: {
      currency: CURRENCY,
      value: details.total,
      items: details.items.map(item => toItem(item, item.quantity))
    }
  });
}
const TRACKED_ORDER_KEY = "candle-shop-tracked-order";

function trackPurchase(order) {
  if (localStorage.getItem(TRACKED_ORDER_KEY) === order.id) return;

  window.dataLayer.push({ ecommerce: null });
  window.dataLayer.push({
    event: "purchase",
    ecommerce: {
      transaction_id: order.id,
      currency: CURRENCY,
      value: order.total,
      items: order.items.map(item => toItem(item, item.quantity))
    }
  });

  localStorage.setItem(TRACKED_ORDER_KEY, order.id);
}