import { getMatchingItem } from '../scripts/utils/common.js';
import { renderOrderSummary } from '../scripts/checkout/orderSummary.js'
import { renderPaymentSummary } from '../scripts/checkout/paymentSummary.js';
import { deliveryOptions } from './deliveryOptions.js';

class Cart {
  cartItems; //public propery, it's can be accessed anywhere
  #localStorageKey; //private property, it's only be used inside this class

  constructor (localStorageKey) {
    this.#localStorageKey = localStorageKey;
    this.#loadFromStorage();
  }

  #loadFromStorage () {
      this.cartItems = JSON.parse(localStorage.getItem(this.#localStorageKey));
  
      if (!this.cartItems) {
        this.cartItems = []
      };
    };

    runLoadFromStorage () {
      this.#loadFromStorage()
    };

    getLocalStorageKey() {
      return this.#localStorageKey
    };

    saveToStorage () {
      localStorage.setItem(this.#localStorageKey, JSON.stringify(this.cartItems));
    };
  
    addToCart (productId, productQuantity) {
      if (!productQuantity) {
        productQuantity = 1
      };
      
      let matchingItem;
      this.cartItems.forEach((cartItem) => {
        if (productId === cartItem.productId) {
          matchingItem = cartItem;
        }
      })

      if (matchingItem) {
        matchingItem.quantity += productQuantity;
      }else {
        this.cartItems.push({
          productId, // shorthand property
          quantity: productQuantity,
          deliveryOptionId: '1',
        });
      }

      this.saveToStorage();
    };
  
    removeFromCart (productId) {
      const newCart = [];
  
      this.cartItems.forEach((cartItem) => {
        if (cartItem.productId !== productId) {
          newCart.push(cartItem);
        } 
      })
      this.cartItems = newCart;
      this.saveToStorage();
    };
  
    calculateCartQuantity () {
      let cartQuantity = 0;
      this.cartItems.forEach((cartItem) => {
        cartQuantity += cartItem.quantity;
      })
      return cartQuantity;
    };
  
    updateItemQuantity (productId, newQuantity) {
      let matchingProduct = getMatchingItem(productId, this.cartItems);
      let oldQuantity = matchingProduct.quantity;
      if (newQuantity > 0 && newQuantity < 1000) {
        matchingProduct.quantity = newQuantity;
      }else {
        matchingProduct.quantity = oldQuantity;
        alert(`The item quantity shouldn't be less than 0 or more than 1000`)
      }
      this.saveToStorage();
    };

    updateDeleiveryOption (productId, newDeliveryOptionId) {
      let matchingItem = getMatchingItem(productId, this.cartItems);
      let matchingdOption = getMatchingItem(newDeliveryOptionId, deliveryOptions);
      if (!matchingItem || !matchingdOption) {
        return;
      };
      matchingItem.deliveryOptionId = newDeliveryOptionId;
      this.saveToStorage();
      renderOrderSummary();
      renderPaymentSummary();
    };

    loadCart (fun) {
      const xhr = new XMLHttpRequest();
      xhr.addEventListener('load', () => {
        console.log(xhr.response)
        fun();
      })
      xhr.open('GET', 'https://supersimplebackend.dev/cart');
      xhr.send();
    };

    async loadCartFetch () {
      const response = await fetch('https://supersimplebackend.dev/cart')
      const text = await response.text();
      // console.log(`from loadCartFetch: ${text}`)
    };

};

export let cart = new Cart('cart-class');

// const cart = new Cart('cart-oop');
// const businessCart = new Cart('cart-business');


// console.log(cart);
// console.log(businessCart);
// console.log(businessCart instanceof Cart)