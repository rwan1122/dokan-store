import {cart} from '../../data/cart-class.js';
import {products} from '../../data/products.js';
import { getMatchingItem } from '../utils/common.js';
import { formatCurrency } from '../utils/money.js';
import { deliveryOptions, calculateDeliveryDate } from '../../data/deliveryOptions.js';
import { renderCheckoutHeader } from './checkoutHeader.js';
import { renderPaymentSummary } from './paymentSummary.js';
// import {hello} from 'https://unpkg.com/supersimpledev@1.0.1/hello.esm.js';
// import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';   // with default export we don't use {} during importing

// hello();

// const today = dayjs();
// const deliveryDate = today.add(7, 'days');
// console.log(deliveryDate.format('dddd, MMMM D'))


export function renderOrderSummary() {
  function displayCheckoutCartSummary () {
    let cartSummaryHTML = '';
    
    cart.cartItems.forEach((cartItem) => {
      const productId = cartItem.productId;
      let matchingProduct = getMatchingItem(productId, products);
  
      const {deliveryOptionId} = cartItem;
      let matchingOption = getMatchingItem(deliveryOptionId, deliveryOptions);
      const dateString = calculateDeliveryDate(matchingOption.deliveryDays)
    
      cartSummaryHTML += `
        <div class="cart-item-container cart-item-container-${matchingProduct.id}">
          <div class="delivery-date">
            Delivery date: ${dateString}
          </div>
    
          <div class="cart-item-details-grid">
            <img class="product-image"
              src="${matchingProduct.image}">
    
            <div class="cart-item-details">
              <div class="product-name">
                ${matchingProduct.name}
              </div>
              <div class="product-price">
                ${matchingProduct.getPrice()}
              </div>
              <div class="product-quantity product-quantity-${matchingProduct.id}">
                <span>
                  Quantity: <span class="quantity-label">${cartItem.quantity}</span>
                </span>
                <span class="update-quantity-link link-primary" data-product-id="${matchingProduct.id}">
                  Update
                </span>
                <input class="quantity-input quantity-input-${matchingProduct.id}" data-product-id="${matchingProduct.id}"/>
                <span class="save-quantity-link link-primary" data-product-id="${matchingProduct.id}">
                  Save
                </span>
                <span class="delete-quantity-link link-primary delete-link delete-link-${matchingProduct.id}" data-product-id="${matchingProduct.id}">
                  Delete
                </span>
              </div>
            </div>
    
            <div class="delivery-options">
              <div class="delivery-options-title">
                Choose a delivery option:
              </div>
              ${deliveryOptionsHTML(matchingProduct.id, deliveryOptionId)}
            </div>
          </div>
        </div>
      `
    });
    document.querySelector('.order-summary').innerHTML = cartSummaryHTML;
  }
  displayCheckoutCartSummary();

  function deliveryOptionsHTML (productId, cartDeliveryOptionId) {
    let optionsHTML = '';

    deliveryOptions.forEach((dOption) => {
      const dateString = calculateDeliveryDate(dOption.deliveryDays);
      const priceString = dOption.priceCents === 0? "FREE":`$${formatCurrency(dOption.priceCents)} - `;

      const isChecked = dOption.id === cartDeliveryOptionId;

      optionsHTML += `
        <div class="delivery-option delivery-option-${productId}-${dOption.id}" data-product-id="${productId}" data-delivery-option-id="${dOption.id}">
          <input type="radio" ${isChecked? 'checked': ''} class="delivery-option-input delivery-option-input-${productId}-${dOption.id}"
            name="delivery-option-${productId}">
          <div>
            <div class="delivery-option-date">
              ${dateString}
            </div>
            <div class="delivery-option-price">
              ${priceString} Shipping
            </div>
          </div>
        </div>
      `
    });
    return optionsHTML;
  }

  function saveQuantityAfterUpdate (productId) {
    document.querySelector(`.cart-item-container-${productId}`).classList.remove('is-editing-quantity')
    let newQuantiy = Number(document.querySelector(`.quantity-input-${productId}`).value);
    cart.updateItemQuantity(productId,newQuantiy);
    renderOrderSummary();
    renderPaymentSummary();
    renderCheckoutHeader();
  }

  document.querySelectorAll('.update-quantity-link').forEach((uLink) => {
    uLink.addEventListener('click', () => {
      const {productId} = uLink.dataset;
      document.querySelector(`.cart-item-container-${productId}`).classList.add('is-editing-quantity')
    })
  })

  document.querySelectorAll('.save-quantity-link').forEach((sLink) => {
    sLink.addEventListener('click', () => {
      const {productId} = sLink.dataset;
      saveQuantityAfterUpdate(productId);
    })
  })

  document.querySelectorAll('.quantity-input').forEach((inpt) => {
    inpt.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        const {productId} = inpt.dataset;
        saveQuantityAfterUpdate(productId);
      }
    })
  })

  document.querySelectorAll('.delete-link').forEach((dLink) => {
    dLink.addEventListener('click', () => {
      const {productId} = dLink.dataset;
      cart.removeFromCart(productId);
      document.querySelector(`.cart-item-container-${productId}`).remove();
      renderOrderSummary();
      renderPaymentSummary();
      renderCheckoutHeader();
    })
  })

  document.querySelectorAll('.delivery-option').forEach((option) => {
    option.addEventListener('click', () => {
      const {productId, deliveryOptionId} = option.dataset;
      cart.updateDeleiveryOption(productId, deliveryOptionId);
    })
  })
};
