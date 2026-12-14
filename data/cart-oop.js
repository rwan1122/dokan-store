import {products} from './products.js';
import { getMatchingItem } from '../scripts/utils/common.js';

function Cart (localStorageKey) {
  const cart = {
    cartItems: undefined,
  
    // loadFromStorage: function () {...} === loadFromStorage() {...}
    loadFromStorage () {
      this.cartItems = JSON.parse(localStorage.getItem(localStorageKey));
  
      if (!this.cartItems) {
        this.cartItems = []
      };
    },
  
    saveToStorage () {
      localStorage.setItem(localStorageKey, JSON.stringify(this.cartItems));
    },
  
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
    },
  
    removeFromCart (productId) {
      const newCart = [];
  
      this.cartItems.forEach((cartItem) => {
        if (cartItem.productId !== productId) {
          newCart.push(cartItem);
        } 
      })
      this.cartItems = newCart;
      this.saveToStorage();
    },
  
    calculateCartQuantity () {
      let cartQuantity = 0;
      this.cartItems.forEach((cartItem) => {
        cartQuantity += cartItem.quantity;
      })
      return cartQuantity;
    },
  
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
    },
  
  };

  return cart;
};

const cart = Cart('cart-oop');
const businessCart = Cart('cart-business');

cart.loadFromStorage();
businessCart.loadFromStorage();

console.log(cart);
console.log(businessCart);