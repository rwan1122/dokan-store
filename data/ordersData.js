//as the local storage saves the data as strings we need to convert it back
// into array when we need to use it in our project using JSON.parse()
export const orders = JSON.parse(localStorage.getItem('orders')) || [];

export function addOrder (order) {
  orders.unshift(order); //to add this order to the front of the array 
  saveToStorage();
};

function saveToStorage () {
  //localStorage saves strings only so we need to convert the orders array into string using JSON.stringify()
  localStorage.setItem('orders', JSON.stringify(orders)) 
}