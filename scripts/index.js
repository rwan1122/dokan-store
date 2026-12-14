import { cart } from '../data/cart-class.js';
import {products, loadProducts} from '../data/products.js';

loadProducts(renderProductsGrid);

function renderProductsGrid () {
  let productsHTML = '';
  let filteredProducts = [];
  
  products.forEach(() => {
    const url = new URL(window.location.href);
    const search = url.searchParams.get('search')
    filteredProducts = products;
    
    if(search) {
      filteredProducts = products.filter((product) => {
        return (
          product.name.toLowerCase().includes(search.toLowerCase()) ||
          product.keywords.some(keyword =>
          keyword.toLowerCase().includes(search.toLocaleLowerCase())
          )
        );
      })
    }
  });

  filteredProducts.forEach(product => {
    productsHTML += `
    <div class="product-container">
      <div class="product-image-container">
        <img class="product-image"
          src="${product.image}">
      </div>
  
      <div class="product-name limit-text-to-2-lines">
        ${product.name}
      </div>
  
      <div class="product-rating-container">
        <img class="product-rating-stars"
          src="${product.getStarsUrl()}">
        <div class="product-rating-count link-primary">
          ${product.rating.count}
        </div>
      </div>
  
      <div class="product-price">
        ${product.getPrice()}
      </div>
  
      <div class="product-quantity-container">
        <select class="product-quantity-${product.id}">
          <option selected value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
          <option value="6">6</option>
          <option value="7">7</option>
          <option value="8">8</option>
          <option value="9">9</option>
          <option value="10">10</option>
        </select>
      </div>
  
      <!--here we use polimorphism to which let us use the extraInfoHTML() method without knowing the class of it-->
      ${product.extraInfoHTML()}
  
      <div class="product-spacer"></div>
  
      <div class="added-to-cart added-to-cart-${product.id}">
        <img src="images/icons/checkmark.png">
        Added
      </div>
  
      <button class="add-to-cart-button button-primary" data-product-id="${product.id}">
        Add to Cart
      </button>
    </div>
    `;
  });
  document.querySelector('.products-grid').innerHTML = productsHTML;

  
  function updateCartQuantity () {
    document.querySelector('.cart-quantity').innerHTML = cart.calculateCartQuantity();
  };
  updateCartQuantity();
  
  
  function displayAddedToCartCheckmark (productId) {
    let addedToCartTimeout;
    document.querySelector(`.added-to-cart-${productId}`).classList.add('added-to-cart-visible');
    clearTimeout(addedToCartTimeout);
    addedToCartTimeout = setTimeout(() => {
      document.querySelector(`.added-to-cart-${productId}`).classList.remove('added-to-cart-visible');
    }, 2000);
  };
  
  document.querySelectorAll('.add-to-cart-button').forEach((button) => {
    button.addEventListener('click', () => {
      const {productId} = button.dataset; //destructuring shortcut
      let productQuantity = Number(document.querySelector(`.product-quantity-${productId}`).value);
  
      cart.addToCart(productId, productQuantity);
      updateCartQuantity();
  
      // reset the select quantity back to 1 after adding to cart
      document.querySelector(`.product-quantity-${productId}`).value = 1;
  
      // show the "Added" checkmark for 2 seconds
      displayAddedToCartCheckmark(productId);
    })
  });

  
  document.querySelector('.search-button').addEventListener('click', () => {
    addSearchInputParam();
  });

  document.querySelector('.search-bar').addEventListener('keydown',(event) => {
    if (event.key === 'Enter') {
      addSearchInputParam();
    }
  });

  function addSearchInputParam() {
    let searchInput = document.querySelector('.search-bar').value;
    window.location.href = `index.html?search=${searchInput}`;
  };

  document.querySelector('.show-all-btn').addEventListener('click', () => {
    window.location.href = `index.html`;
  })

}