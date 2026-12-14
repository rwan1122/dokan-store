import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from './checkout/paymentSummary.js';
import { renderCheckoutHeader } from "./checkout/checkoutHeader.js";
import { loadProducts, loadProductsFetchV2 } from '../data/products.js';
import { cart } from '../data/cart-class.js'
// import '../data/backend-practice.js';

async function loadPage () {
	try {
		await Promise.all([
			loadProductsFetchV2(),
			cart.loadCartFetch()
		])
		// throw 'error1';
		// await loadProductsFetch();
	
		// const value = await new Promise((resolve, reject) => {
		// 	// throw 'error2'
		// 	cart.loadCartFetch(() => {
		// 		// reject('error3');
		// 		resolve('value3');
		// 	});
		// })
	} catch (error) {
		console.log('Unexpected error. Please try again later.')
	}


	renderOrderSummary();
	renderPaymentSummary();
	renderCheckoutHeader();
};
loadPage();


/*
Promise.all([
	loadProductsFetch(), //this will return a promise
	new Promise((resolve) => {
		cart.loadCart(() => {
			resolve();
		});
	})

]).then((values) => {
	console.log(values);
	renderOrderSummary();
	renderPaymentSummary();
	renderCheckoutHeader();
})
*/

/*
new Promise((resolve) => {
	loadProducts(() => {
		resolve('value1');
  })

}).then((value) => {
	console.log(value)
	return new Promise((resolve) => {
		cart.loadCart(() => {
			resolve();
		});
	})

}).then(() => {
	renderOrderSummary();
	renderPaymentSummary();
	renderCheckoutHeader();
})
*/



// loadProducts(() => {
//   cart.loadCart(() => {
//     renderOrderSummary();
//     renderPaymentSummary();
//     renderCheckoutHeader();
//   })
// })