import { cart } from '../data/cart-class.js';
import { orders } from '../data/ordersData.js';
import { products } from '../data/products.js';
import { deliveryOptions } from '../data/deliveryOptions.js';
import { getMatchingItem } from './utils/common.js';
import { calculateDeliveryDate, prepareDeliveryDate } from '../data/deliveryOptions.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js'; 

const url = new URL(window.location.href);
// console.log('orderId=',url.searchParams.get('orderId'));
// console.log('productId=',url.searchParams.get('productId'));

let matchingOrder = getMatchingItem(url.searchParams.get('orderId'), orders);
let matchingProduct = getMatchingItem(url.searchParams.get('productId'), products);
let matchingCartItem = getMatchingItem(url.searchParams.get('productId'), cart.cartItems);
let matchingDeliveryOption = getMatchingItem(matchingCartItem.deliveryOptionId, deliveryOptions);
// console.log('matching order',matchingOrder);
// console.log('matching product', matchingProduct);
// console.log('matching dOption', matchingDeliveryOption)



document.querySelector('.tracking-cart-quantity').innerHTML = cart.calculateCartQuantity();

let trackingHTML = '';

trackingHTML += `
  <a class="back-to-orders-link link-primary" href="orders.html">
    View all orders
  </a>
  
  <div class="delivery-date">
    ${calculateDeliveryDate(matchingDeliveryOption.deliveryDays)}
  </div>

  <div class="product-info">
    ${matchingProduct.name}
  </div>

  <div class="product-info">
    Quantity: ${matchingCartItem.quantity}
  </div>

  <img class="product-image" src=${matchingProduct.image}>

  <div class="progress-labels-container">
    <div class="progress-label ${calcPercentProgress() < 50 ? 'current-status': ''}">
      Preparing (0% - 49%)
    </div>
    <div class="progress-label ${calcPercentProgress() >= 50 && calcPercentProgress() < 100 ? 'current-status': ''}">
      Shipped (50% - 99%)
    </div>
    <div class="progress-label ${calcPercentProgress() > 100 ? 'current-status': ''}">
      Delivered (100+%)
    </div>
  </div>

  <div class="progress-bar-container">
    <div class="progress-bar" style="width: ${calcPercentProgress()}%;"></div>
  </div>
`
document.querySelector('.order-tracking').innerHTML = trackingHTML;


function calcPercentProgress () {
  let currentTime = dayjs().add(8,'days');
  let orderTime = dayjs(matchingOrder.orderTime);
  let deliveryTime = prepareDeliveryDate(matchingDeliveryOption.deliveryDays);

  let diff1 = currentTime.diff(orderTime, 'days')
  let diff2 = deliveryTime.diff(orderTime, 'days')
  // console.log(diff1, diff2)

  let percentProgress = (diff1/diff2) * 100;
  // console.log(`${percentProgress}%`);
  return percentProgress;
}
calcPercentProgress();