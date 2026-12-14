import {Product, Clothing, Appliance} from '../../data/products.js';

describe('Test suite: Product class', () => {
  const product1 = new Product({
    id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
    image: "images/products/athletic-cotton-socks-6-pairs.jpg",
    name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
    rating: {
      stars: 4.5,
      count: 87
    },
    priceCents: 1090,
    keywords: [
      "socks",
      "sports",
      "apparel"
    ]
  });

  it('Generate a new object of Product class', () => {
    expect(product1.id).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6')
    expect(product1.getPrice()).toEqual('$10.90')
  });
});


describe('Test suite: Clothing class', () => {
  const product2 = new Clothing({
    id: "83d4ca15-0f35-48f5-b7a3-1ea210004f2e",
    image: "images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg",
    name: "Adults Plain Cotton T-Shirt - 2 Pack",
    rating: {
      stars: 4.5,
      count: 56
    },
    priceCents: 799,
    keywords: [
      "tshirts",
      "apparel",
      "mens"
    ],
    type: "clothing",
    sizeChartLink: "images/clothing-size-chart.png"
  });

  it ('Generate a new object of Clothing class', () => {
    expect(product2.name).toEqual('Adults Plain Cotton T-Shirt - 2 Pack');
    expect(product2.extraInfoHTML()).toContain('Size chart')
    expect(product2.getStarsUrl()).toEqual('images/ratings/rating-45.png')
  });
});


describe('Test suite: Appliance class', () => {
  const product3 = new Appliance({
    id: "54e0eccd-8f36-462b-b68a-8182611d9add",
    image: "images/products/black-2-slot-toaster.jpg",
    name: "2 Slot Toaster - Black",
    rating: {
      stars: 5,
      count: 2197
    },
    priceCents: 1899,
    keywords: [
      "toaster",
      "kitchen",
      "appliances"
    ],
    type: 'appliance',
    instructionsLink: 'images/appliance-instructions.png',
    warrantyLink: 'images/appliance-warranty.png'
  });

  it ('Generate a new object of Appliance class', () => {
    expect(product3.id).toEqual("54e0eccd-8f36-462b-b68a-8182611d9add")
    expect(product3.extraInfoHTML()).toContain('Instructions')
  })
});