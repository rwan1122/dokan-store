import { renderOrderSummary } from '../../scripts/checkout/orderSummary.js';
import { cart } from '../../data/cart-class.js';
import { loadProducts, loadProductsFetch } from '../../data/products.js';

describe('Test suite: renderOrderSummary', () => {
  const productId1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
  const productId2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d';
  const dOptionId1 = '1';
  const dOptionId2 = '2';
  const dOptionId3 = '3';

  // to call loadProducts before all tests once instead of call it many times before each test.
  // done is a function provided by jasmine, when we add this done parameter 
  // beforeAll will not automatically go to the next step
  // and it will only go to the next step when we call this done function
  /*
  beforeAll((done) => {
    loadProducts(() => {
      done();
    });
  });
  */
  
  beforeAll(async() => {
    await loadProductsFetch();
  });

  // beforeAll((done) => {
  //   loadProductsFetch().then(() => {
  //     done();
  //   });
  // });


  // we can use done inside beforeEach as well 
  beforeEach(() => {
    spyOn(localStorage, 'setItem');

    document.querySelector('.test-container').innerHTML = `
      <div class="order-summary">
        <div class="delivery-options"></div>
      </div>
      <div class="payment-summary"></div>
      <div class="checkout-header"></div>
    `;

    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([
      {
        productId: productId1,
        quantity: 2,
        deliveryOptionId: dOptionId1
      },
      {
        productId: productId2,
        quantity: 1,
        deliveryOptionId: dOptionId2
      }
    ]);
    });
    
    cart.runLoadFromStorage();

    renderOrderSummary();
  });

  afterEach(() => {
    document.querySelector('.test-container').innerHTML = '';
  });

  it('Displays the cart', () => {
  expect(
    document.querySelectorAll('.cart-item-container').length
  ).toEqual(2);
  expect(
    document.querySelector(`.product-quantity-${productId1}`).innerText
  ).toContain('Quantity: 2');
  expect(
    document.querySelector(`.product-quantity-${productId2}`).innerText
  ).toContain('Quantity: 1');
  });

  it('Removes a product', () => {
    document.querySelector(`.delete-link-${productId1}`).click();

    expect(
      document.querySelectorAll('.cart-item-container').length
    ).toEqual(1);
    expect(
      document.querySelector(`.product-quantity-${productId2}`).innerText
    ).toContain('Quantity: 1');
    expect(
      document.querySelector(`.cart-item-container-${productId1}`)
    ).toEqual(null);
    expect(
      document.querySelector(`.cart-item-container-${productId2}`)
    ).not.toEqual(null);
    expect(cart.cartItems.length).toEqual(1);
    expect(cart.cartItems[0].productId).toEqual(productId2);
  });

  it('Update delivery option by the DOM', () => {
    document.querySelector(`.delivery-option-${productId1}-${dOptionId3}`).click();
    expect(document.querySelector(`.delivery-option-input-${productId1}-${dOptionId3}`).checked).toEqual(true);
    expect(cart.cartItems.length).toEqual(2);
    expect(cart.cartItems[0].productId).toEqual(productId1);
    expect(cart.cartItems[0].deliveryOptionId).toEqual(dOptionId3);
    expect(document.querySelector('.shipping-cost').innerText).toEqual('$14.98');
    expect(document.querySelector('.total-price').innerText).toEqual('$63.50');
  });
});
