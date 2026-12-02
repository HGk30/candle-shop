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