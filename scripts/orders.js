import { cart } from '../data/cart-class.js';
import { orders } from '../data/ordersData.js';
import { formatCurrency } from './utils/money.js';
import { products } from '../data/products.js';
import { getMatchingItem, calcTime } from './utils/common.js';

export function displayOrders () {
  let ordersHTML = '';

  orders.forEach((order) => {
    let orderProducts = order.products
    // console.log(orderProducts)
    ordersHTML +=`
      <div class="order-container order-container-${order.id}">
        <div class="order-header">
          <div class="order-header-left-section">
            <div class="order-date">
              <div class="order-header-label">Order Placed:</div>
              <div>${calcTime(order.orderTime)}</div>
            </div>
            <div class="order-total">
              <div class="order-header-label">Total:</div>
              <div>$${formatCurrency(order.totalCostCents)}</div>
            </div>
          </div>

          <div class="order-header-right-section">
            <div class="order-header-label">Order ID:</div>
            <div>${order.id}</div>
          </div>
        </div>

        <div class="order-details-grid">
          ${dispalyProduct(orderProducts,order.id)}
        </div>
      </div>
  `
  })

  document.querySelector('.orders-grid').innerHTML = ordersHTML;
}
displayOrders();


function dispalyProduct (orderProducts,orderId) {
  let productsHTML = '';

  orderProducts.forEach((item) => {
    let matchingProduct = getMatchingItem(item.productId, products)
    productsHTML += `
      <div class="product-image-container">
        <img src= "${matchingProduct.image}">
      </div>

      <div class="product-details">
        <div class="product-name">
          ${matchingProduct.name}
        </div>
        <div class="product-delivery-date">
          Arriving on: ${calcTime(item.estimatedDeliveryTime)}
        </div>
        <div class="product-quantity">
          Quantity: ${item.quantity}
        </div>
        <button class="buy-again-button button-primary" data-product-id = ${item.productId}>
          <img class="buy-again-icon" src="images/icons/buy-again.png">
          <span class="buy-again-message">Buy it again</span>
        </button>
      </div>

      <div class="product-actions">
        <a class="tracking-page-link" href="tracking.html?orderId=${orderId}&productId=${item.productId}">
          <button class="track-package-button button-secondary">
            Track package
          </button>
        </a>
      </div>
    `
  })

  return productsHTML;
};

document.querySelectorAll('.buy-again-button').forEach((btn) => {
  btn.addEventListener('click',() => {
    const {productId} = btn.dataset;
    cart.addToCart(productId);
  });
});

document.querySelector('.order-cart-quantity').innerHTML = cart.calculateCartQuantity();






