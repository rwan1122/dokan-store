import {cart} from '../../data/cart-class.js';
import { products } from '../../data/products.js';
import { getMatchingItem } from '../utils/common.js';
import { formatCurrency } from '../utils/money.js';
import { deliveryOptions } from '../../data/deliveryOptions.js';
import { addOrder } from '../../data/ordersData.js';



export function renderPaymentSummary () {
  let productPriceCents = 0;
  let shippingPriceCents = 0;

  cart.cartItems.forEach((cartItem) => {
    const matchingProduct = getMatchingItem(cartItem.productId, products);
    productPriceCents += matchingProduct.priceCents * cartItem.quantity;

    const matchingDeliveryOption = getMatchingItem(cartItem.deliveryOptionId, deliveryOptions);
    shippingPriceCents += matchingDeliveryOption.priceCents;
  });

  const totalBeforeTaxCents = productPriceCents + shippingPriceCents;
  const taxCents = totalBeforeTaxCents * 0.1;
  const totalCents = totalBeforeTaxCents + taxCents;
  
  let paymentSummaryHTML = '';
  paymentSummaryHTML += `
    <div class="payment-summary-title">
      Order Summary
    </div>

    <div class="payment-summary-row">
      <div>Items (${cart.calculateCartQuantity()}):</div>
      <div class="payment-summary-money">$${formatCurrency(productPriceCents)}</div>
    </div>

    <div class="payment-summary-row">
      <div>Shipping &amp; handling:</div>
      <div class="payment-summary-money shipping-cost">$${formatCurrency(shippingPriceCents)}</div>
    </div>

    <div class="payment-summary-row subtotal-row">
      <div>Total before tax:</div>
      <div class="payment-summary-money">$${formatCurrency(totalBeforeTaxCents)}</div>
    </div>

    <div class="payment-summary-row">
      <div>Estimated tax (10%):</div>
      <div class="payment-summary-money">$${formatCurrency(taxCents)}</div>
    </div>

    <div class="payment-summary-row total-row">
      <div>Order total:</div>
      <div class="payment-summary-money total-price">$${formatCurrency(totalCents)}</div>
    </div>

    <button class="place-order-button button-primary place-order">
      Place your order
    </button>
  `;

  document.querySelector('.payment-summary').innerHTML = paymentSummaryHTML;

  document.querySelector('.place-order').addEventListener('click', async () => {
    try{
      const response = await fetch('https://supersimplebackend.dev/orders', {
        method: 'POST',
        headers: { // gives the backend more information about our request
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({//this is the actual data we're going to send to the backend
          cart: cart
        })
      })

      //this will give us the data that attached to the response which should be
      //the order that was created by the backend
      const order = await response.json();
      console.log(order)
      addOrder(order);

    } catch (error) {
      console.log('Unexpected error. Try again later.');
    }

    window.location.href = 'orders.html';
  });
}