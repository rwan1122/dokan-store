import { cart } from '../../data/cart-class.js';

export function renderCheckoutHeader () {
  let checkoutHeaderHTML = '';
  checkoutHeaderHTML += `
    <div class="header-content">
      <div class="checkout-header-left-section">
        <a href="index.html">
          <img class="site-logo" src="images/logo.png">
          <img class="site-mobile-logo" src="images/logo-mobile.png">
        </a>
      </div>

      <div class="checkout-header-middle-section">
        Checkout (<a class="return-to-home-link checkout-elements-quantity"
          href="index.html">${cart.calculateCartQuantity()} items</a>)
      </div>

      <div class="checkout-header-right-section">
        <img src="images/icons/checkout-lock-icon.png">
      </div>
    </div>
  `

  document.querySelector('.checkout-header').innerHTML = checkoutHeaderHTML;
}