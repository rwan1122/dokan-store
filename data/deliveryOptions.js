import { getMatchingItem } from "../scripts/utils/common.js";
import { cart } from './cart-class.js';
import { renderPaymentSummary } from "../scripts/checkout/paymentSummary.js";
import { renderOrderSummary } from "../scripts/checkout/orderSummary.js";
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js'; 


export const deliveryOptions = [
  {
    id: '1',
    deliveryDays: 7,
    priceCents: 0
  },
  {
    id: '2',
    deliveryDays: 3,
    priceCents: 499
  },
  {
    id: '3',
    deliveryDays: 1,
    priceCents: 999
  },
]

export function prepareDeliveryDate (deliveryDays) {
  let deliveryDate = dayjs();
  let initialDeliveryDays = deliveryDays;
  while ( initialDeliveryDays ) {
    if (isWeekend(deliveryDate.add(1, 'days'))) {
      deliveryDate = deliveryDate.add(1, 'days');
    }else {
      deliveryDate = deliveryDate.add(1, 'days')
      initialDeliveryDays -= 1;
    }
  }
  return deliveryDate
}

export function calculateDeliveryDate (deliveryDays) {
  const dateString = prepareDeliveryDate(deliveryDays).format('dddd, MMMM D');
  return dateString;
}

export function updateDeleiveryOption (productId, newDeliveryOptionId, cart) {
  let matchingItem = getMatchingItem(productId, cart.cartItems);
  let matchingdOption = getMatchingItem(newDeliveryOptionId, deliveryOptions);
  if (!matchingItem || !matchingdOption) {
    return;
  };
  matchingItem.deliveryOptionId = newDeliveryOptionId;
  cart.saveToStorage();
  renderPaymentSummary();
  renderOrderSummary();
}


export default function isWeekend (today) {
  const todayInDays = today.format('dddd');
  if ( todayInDays === 'Sunday' || todayInDays === 'Saturday') {
    return true;
  }
  return false;
}