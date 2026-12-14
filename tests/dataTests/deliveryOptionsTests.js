import { cart } from '../../data/cart-class.js';
import { renderOrderSummary } from '../../scripts/checkout/orderSummary.js';

describe('Test suite: updateDeliveryOption function', () => {
  const productId1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
  const productId2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d';
  const productId3 = '83d4ca15-0f35-48f5-b7a3-1ea210004f2e';
  const dOptionId1 = '1';
  const dOptionId2 = '2';
  const dOptionId3 = '3';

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

  it('Update the delivery option of a product in the cart', () => {
    cart.updateDeleiveryOption(productId1, dOptionId2);
    
    expect(cart.cartItems.length).toEqual(2);
    expect(cart.cartItems[0].productId).toEqual(productId1);
    expect(cart.cartItems[1].productId).toEqual(productId2);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(localStorage.setItem).toHaveBeenCalledWith('cart-class',JSON.stringify([
      {
        productId: productId1,
        quantity: 2,
        deliveryOptionId: dOptionId2
      },
      {
        productId: productId2,
        quantity: 1,
        deliveryOptionId: dOptionId2
      }
    ]));

  });

  it('Update the delivery option of a product that is not in the cart', () => {
    cart.updateDeleiveryOption(productId3, dOptionId3);

    expect(cart.cartItems.length).toEqual(2);
    expect(localStorage.setItem).toHaveBeenCalledTimes(0);
  });

  it('Use a deliveryOptionId that does not exist', () => {
    cart.updateDeleiveryOption(productId1, '4');

    expect(cart.cartItems.length).toEqual(2);
    expect(cart.cartItems[0].deliveryOptionId).toEqual(dOptionId1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(0);
  })

});