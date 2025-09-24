// Get the html element
const dessertListElement = document.querySelector('#products-list');
if (!dessertListElement) throw new Error('Dessert element was not found');

const cartElement = document.querySelector('#cart');
if (!cartElement) throw new Error('Cart element was not found');

// a constant variable for dessert
const dessert = [
  {
    id: 1,
    category: 'waffle',
    title: 'waffle with Berries',
    thumbnail: 'assets/images/image-waffle-thumbnail.jpg',
    images: [
      "assets/images/image-waffle-mobile.jpg",
      "assets/images/image-waffle-tablet.jpg",
      "assets/images/image-waffle-desktop.jpg",
    ],
    price: 6.50,
  },

  {
    id: 2,
    category: 'Crème Brûlée',
    title: 'Vanilla Bean Crème Brûlée',
    thumbnail: 'assets/images/image-creme-brulee-thumbnail.jpg',
    images: [
      "assets/images/image-creme-brulee-mobile.jpg",
      "assets/images/image-creme-brulee-tablet.jpg",
      "assets/images/image-creme-brulee-desktop.jpg",
    ],
    price: 7.00,
  },

  {
    id: 3,
    category: 'Macaron',
    title: 'Macaron Mix of Five',
    thumbnail: 'assets/images/image-macaron-thumbnail.jpg',
    images: [
      "assets/images/image-macaron-mobile.jpg",
      "assets/images/image-macaron-tablet.jpg",
      "assets/images/image-macaron-desktop.jpg",
    ],
    price: 8.00,
  },

  {
    id: 4,
    category: 'Tiramisu',
    title: 'Classic Tiramisu',
    thumbnail: 'assets/images/image-tiramisu-thumbnail.jpg',
    images: [
      "assets/images/image-tiramisu-mobile.jpg",
      "assets/images/image-tiramisu-tablet.jpg",
      "assets/images/image-tiramisu-desktop.jpg",
    ],
    price: 5.50,
  },

  {
    id: 5,
    category: 'Baklava',
    title: 'Pistachio Baklava',
    thumbnail: 'assets/images/image-baklava-thumbnail.jpg',
    images: [
      "assets/images/image-baklava-mobile.jpg",
      "assets/images/image-baklava-tablet.jpg",
      "assets/images/image-baklava-desktop.jpg",
    ],
    price: 4.00,
  },

  {
    id: 6,
    category: 'Pie',
    title: 'Lemon Meringue Pie',
    thumbnail: 'assets/images/image-meringue-thumbnail.jpg',
    images: [
      "assets/images/image-meringue-mobile.jpg",
      "assets/images/image-meringue-tablet.jpg",
      "assets/images/image-meringue-desktop.jpg",
    ],
    price: 5.00,
  },

  {
    id: 7,
    category: 'Cake',
    title: 'Red Velvet Cake',
    thumbnail: 'assets/images/image-meringue-thumbnail.jpg',
    images: [
      "assets/images/image-cake-mobile.jpg",
      "assets/images/image-cake-tablet.jpg",
      "assets/images/image-cake-desktop.jpg",
    ],
    price: 4.50,
  },

  {
    id: 8,
    category: 'Brownie',
    title: 'Salted Caramel Brownie',
    thumbnail: 'assets/images/image-brownie-thumbnail.jpg',
    images: [
      "assets/images/image-brownie-mobile.jpg",
      "assets/images/image-brownie-tablet.jpg",
      "assets/images/image-brownie-desktop.jpg",
    ],
    price: 4.50,
  },

  {
    id: 9,
    category: 'Panna Cotta',
    title: 'Vanilla Panna Cotta',
    thumbnail: 'assets/images/image-panna-cotta-thumbnail.jpg',
    images: [
      "assets/images/image-panna-cotta-mobile.jpg",
      "assets/images/image-panna-cotta-tablet.jpg",
      "assets/images/image-panna-cotta-desktop.jpg",
    ],
    price: 5.00,
  },

];


// a function to get desserts
function getDesserts() {
  return dessert;
}

let cart = [
  {
    id: 1,
    dessertId: 2,
    quantity: 3,
  },
]

// a function to get the desserts by it's ID 
function getDessertById(dessertId) {
  const desserts = getDesserts();
  const foundDessert = dessert.find((currentDessert) => currentDessert.id === dessertId);
  if (!foundDessert)
    throw new Error(`dessert with the ID ${dessertId} was not found.`);
  return foundDessert;
}

//a function to get the cart
function getCart() {
  return cart;
}

// a function to check if an item is in the cart and return the cart data
function getDessertItemFromCart(dessertId) {
  const cart = getCart();
  const cartItem = cart.find((item) => item.dessertId === dessertId);
  return cartItem;
}

// a function to render the dessert to the page
function renderDesserts() {
  const desserts = getDesserts();


  const liElements = dessert.map((dessertItem) => {
    const DessertCartItem = getDessertItemFromCart(dessertItem.id);

    return `
    <li class="product-item" ${DessertCartItem ? 'selected' : ''}">
      <div class="product-image">
        ${dessertItem.images.map((image) => `<img src="${image}" alt="" />`).join('')}
      </div>

      ${DessertCartItem
        ? `
            <div class="product-add-to-cart">
                    <button>
                      <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" fill="none" viewBox="0 0 10 10">
                        <path fill="currentColor" d="M8.375 9.375 5 6 1.625 9.375l-1-1L4 5 .625 1.625l1-1L5 4 8.375.625l1 1L6 5l3.375 3.375-1 1Z" />
                      </svg>
                    </button>
                    <span class="product-quantity">${DessertCartItem.quantity}</span>
                    <button>
                      <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" fill="none" viewBox="0 0 10 10">
                        <path fill="currentColor" d="M10 4.375H5.625V0h-1.25v4.375H0v1.25h4.375V10h1.25V5.625H10v-1.25Z" />
                      </svg>
                    </button>
                  </div>`

        : `
                  <button class="product-cta">
                    <img src="assets/images/icon-add-to-cart.svg" alt="" />
                    Add to Cart
                  </button>`
      }

      <div class="product-info">
        <h6 class="product-category">${dessertItem.category}</h6>
        <h2 class="product-title">${dessertItem.title}</h2>
        <p class="product-price">$${dessertItem.price.toFixed(2)}</p>
      </div>
    </li>
      `;
  });

  dessertListElement.innerHTML = liElements.join('');
}
renderDesserts();

// a funtion to render the cart
function renderCart() {
  const cart = getCart();

  // get summary: get the total cart quantity nd total price
  const summary = cart.reduce(
    (acc, currentCartItem) => {
      const dessert = getDessertById(currentCartItem.dessertId);
      const newAccValue = {
        totalCartQuantity: acc.totalCartQuantity + currentCartItem.quantity,
        totalCartPrice: acc.totalCartPrice + currentCartItem.quantity * dessert.price,
      };
      return newAccValue;
    },
    { totalCartQuantity: 0, totalCartPrice: 0 }
  );

  // get the cart length  
  const cartLength = cart.length;

  // add the empty class to the cart element if there are no elements in the cart array
  if (cartLength < 1) cartElement.classList.add('empty');
  else cartElement.classList.remove('empty');

  const cartContent = `
    <h1 class="cart-title">Your Cart (${summary.totalCartQuantity})</h1>
    ${cartLength > 0
      ? `
      <!-- Cart Not Empty -->
      <div class="cart-order">
        <ul class="order-items">
          ${cart.map((cartItem) => {
        const dessert = getDessertById(cartItem.dessertId);

        return `
                  <li class="order-item">
                    <div class="order-item-container">
                      <h6 class="order-item-title">${dessert.title}</h6>
                      <div class="order-item-info">
                        <span class="quantity">${cartItem.quantity}x</span>
                        <span class="price">@ $${dessert.price}</span>
                        <span class="total-price">$${(cartItem.quantity * dessert.price).toFixed(2)}</span>
                      </div>
                    </div>
                    <button class="order-item-cta">
                      <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" fill="none" viewBox="0 0 10 10">
                        <path
                          fill="currentColor"
                          d="M8.375 9.375 5 6 1.625 9.375l-1-1L4 5 .625 1.625l1-1L5 4 8.375.625l1 1L6 5l3.375 3.375-1 1Z"
                        />
                      </svg>
                    </button>
                  </li>
            `
      })
        .join('')}
            </ul>
            <div class="order-total">
              <h5 class="order-total-title">Order Total</h5>
              <h1 class="order-total-value">$${summary.totalCartPrice.toFixed(2)}</h1>
            </div>

            <p class="carbon-neutral-delivery">
              <img src="assets/images/icon-carbon-neutral.svg" alt="" />
              <span>This is a <b>carbon-neutral</b> delivery</span>
            </p>

            <button class="order-cta">Confirm Order</button>
          </div>
        `
      : `
          <!-- Cart Empty -->
          <div class="cart-empty">
            <div class="cart-empty-image">
              <img src="assets/images/illustration-empty-cart.svg" alt="Cart Empty" />
            </div>
            <p class="cart-empty-text">Your added items will appear here</p>
          </div>
        `
    }
    `;

  cartElement.innerHTML = cartContent;
}
renderCart();

// a function to save the cart item 
function saveCart(newCart) {
  // save the cart to the storage 
  const storage = getStorage();
  const storageCart = JSON.stringify(newCart);
  storage.setitem(CART_KEY, storageCart);

  // Re-render the dessert 
}