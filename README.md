# Dokan

A storefront built with plain JavaScript: browse products, add them to a cart, pick a delivery option and place an order.

**Live demo:** https://rwan1122.github.io/dokan-store/

## About this project

This follows the Amazon-style storefront built in SuperSimpleDev's "JavaScript Tutorial Full Course - Beginner to Pro". I worked through the course and typed the code myself, but the page layout, the data model and the overall shape of the project come from the course, so the design credit goes there.

Where my code differs from the course's published version:

- The scripts are split up the way I found clearest: one shared helper file (`scripts/utils/common.js`) for the product-matching and date logic, and separate modules for the orders page, the tracking logic and the checkout header, instead of one script per page.
- The cart starts empty. The course's version starts with two sample items.
- `addToCart` takes a quantity, so the same product can be added more than once in one call.
- The search filter on the home page (`?search=`, matching product names and keywords) is not in the course's published project code.
- The OOP and backend practice files (`data/car.js`, `data/cart-oop.js`, `data/cart-class.js`, `data/backend-practice.js`) are the course's exercises, written out by me.

Two things are not mine: the styling follows the course's CSS, and the products are loaded from the course's own test server at `supersimplebackend.dev`.

## What it does

- Product grid on the home page, with a search filter by name or keyword
- Add to cart, change quantities, remove items
- Delivery options with an estimated date for each
- Checkout with an order summary and a payment summary (shipping, 10% tax, total)
- Placing an order saves it in `localStorage`, and the orders page lists past orders with their products and totals

## Tech

- HTML, CSS, vanilla JavaScript with ES modules
- `localStorage` for the cart and orders
- dayjs for delivery dates, loaded from unpkg
- Jasmine for the unit tests in `tests/`

## Run it locally

The pages use ES modules, so they need to be served over HTTP rather than opened from disk. From the project folder:

```
python3 -m http.server 8000
```

Then open `http://localhost:8000/index.html`. An internet connection is needed, because the products are fetched from `https://supersimplebackend.dev/products`.

## Tests

Serve the folder the same way and open `tests/SpecRunner.html` to run the Jasmine specs for the cart, products, delivery options and order summary.

## What I practised

`fetch` and `async`/`await`, promises and callbacks, classes and inheritance, ES modules and imports, `localStorage`, rendering the page from data, reading URL search parameters, and writing unit tests.
