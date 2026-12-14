import {products} from './products.js';
import { getMatchingItem } from '../scripts/utils/common.js';

export let cart;

loadFromStorage();

export function loadFromStorage () {
  cart = JSON.parse(localStorage.getItem('cart'));

  if (!cart) {
    cart = []
  };
}

export function saveToStorage () {
  localStorage.setItem('cart', JSON.stringify(cart));
}

export function addToCart (productId, productQuantity) {
  if (!productQuantity) {
    productQuantity = 1
  };
  
  let matchingItem;
    cart.forEach((cartItem) => {
      if (productId === cartItem.productId) {
        matchingItem = cartItem;
      }
    })

    if (matchingItem) {
      matchingItem.quantity += productQuantity;
    }else {
      cart.push({
        productId, // shorthand property
        quantity: productQuantity,
        deliveryOptionId: '1',
      });
    }

    saveToStorage();
};


export function removeFromCart (productId) {
  const newCart = [];

  cart.forEach((cartItem) => {
    if (cartItem.productId !== productId) {
      newCart.push(cartItem);
    } 
  })
  cart = newCart;
  saveToStorage();
};


export function calculateCartQuantity () {
  let cartQuantity = 0;
  cart.forEach((cartItem) => {
    cartQuantity += cartItem.quantity;
  })
  return cartQuantity;
}

export function updateItemQuantity (productId, newQuantity) {
  let matchingProduct = getMatchingItem(productId, cart);
  let oldQuantity = matchingProduct.quantity;
  if (newQuantity > 0 && newQuantity < 1000) {
    matchingProduct.quantity = newQuantity;
  }else {
    matchingProduct.quantity = oldQuantity;
    alert(`The item quantity shouldn't be less than 0 or more than 1000`)
  }
  saveToStorage();
};

