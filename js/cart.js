/* =========================
   SHOPPING BAG
========================= */

const cartDrawer = document.getElementById("cart-drawer");
const bagToggle = document.querySelector(".bag-toggle");
const cartClose = document.querySelector(".cart-close");

const cartItems = document.getElementById("cart-items");
const cartSubtotal = document.getElementById("cart-subtotal");
const cartTotalCount = document.getElementById("cart-total-count");
const cartOrderBtn = document.getElementById("cart-order-btn");

const CART_KEY = "leavea-cart";

let cart = [];

/* =========================
   LOAD SAVED CART
========================= */

try {
  const savedCart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");

  if (Array.isArray(savedCart)) {
    cart = savedCart.filter(
      (item) =>
        Number.isInteger(item.quantity) &&
        item.quantity > 0 &&
        products.some((product) => product.id === item.id && product.available),
    );
  }
} catch {
  cart = [];
}

/* =========================
   SAVE CART
========================= */

function saveCart() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch (error) {
    console.warn("Unable to save shopping bag.", error);
  }

  renderCart();
}

/* =========================
   ADD PRODUCT
========================= */

function addToCart(product, quantity = 1) {
  if (!product.available) return;

  const existingItem = cart.find((item) => item.id === product.id);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      quantity: quantity,
    });
  }

  saveCart();
}

/* =========================
   CHANGE QUANTITY
========================= */

function changeCartQuantity(id, amount) {
  const item = cart.find((item) => item.id === id);

  if (!item) return;

  item.quantity = Math.max(1, item.quantity + amount);

  saveCart();
}

/* =========================
   REMOVE PRODUCT
========================= */

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);

  saveCart();
}

/* =========================
   RENDER SHOPPING BAG
========================= */

function renderCart() {
  let total = 0;
  let count = 0;

  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML = `
            <div class="cart-empty">

                <i data-lucide="shopping-bag"></i>

                <h3>Your bag is empty.</h3>

                <p>
                    Find a little something to brighten your day.
                </p>

                <a href="collection.html" class="btn-primary">
                    Explore Collection <i data-lucide="arrow-up-right" aria-hidden="true"></i>
                </a>

            </div>
        `;
  } else {
    cart.forEach((item) => {
      const product = products.find((product) => product.id === item.id);

      if (!product) return;

      const itemTotal = product.price * item.quantity;

      total += itemTotal;
      count += item.quantity;

      cartItems.innerHTML += `
                <article class="cart-item" data-id="${product.id}">

                    <div class="cart-item-image">
                        ${
                          product.image
                            ? `
                            <img src="${product.image}"
                                 alt="${product.name}">
                        `
                            : ""
                        }
                    </div>

                    <div class="cart-item-details">

                        <span class="cart-item-category">
                            ${categoryLabels[product.category]}
                        </span>

                        <h3 class="cart-item-name">
                            ${product.name}
                        </h3>

                        <span class="cart-item-price">
                            $${itemTotal.toFixed(2)}
                        </span>

                        <div class="cart-item-actions">

                            <div class="cart-item-quantity">

                                <button
                                    type="button"
                                    data-action="minus"
                                    aria-label="Decrease quantity of ${product.name}"
                                    ${item.quantity <= 1 ? "disabled" : ""}>
                                    −
                                </button>

                                <span>${item.quantity}</span>

                                <button
                                    type="button"
                                    data-action="plus"
                                    aria-label="Increase quantity of ${product.name}">
                                    +
                                </button>

                            </div>

                            <button
                                type="button"
                                class="cart-remove"
                                data-action="remove"
                                aria-label="Remove ${product.name}">
                                Remove
                            </button>

                        </div>

                    </div>

                </article>
            `;
    });
  }

  // Update navigation count
  document.querySelectorAll(".bag-count").forEach((element) => {
    element.textContent = count;
  });

  bagToggle.setAttribute("aria-label", `Open shopping bag, ${count} items`);

  // Update drawer summary
  cartTotalCount.textContent = count;
  cartSubtotal.textContent = `$${total.toFixed(2)}`;

  cartOrderBtn.disabled = count === 0;

  // Refresh Lucide icons
  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }
}

/* =========================
   CART ITEM BUTTONS
========================= */

cartItems.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  const item = event.target.closest(".cart-item");

  if (!button || !item) return;

  const id = Number(item.dataset.id);

  switch (button.dataset.action) {
    case "plus":
      changeCartQuantity(id, 1);
      break;

    case "minus":
      changeCartQuantity(id, -1);
      break;

    case "remove":
      removeFromCart(id);
      break;
  }
});

/* =========================
   OPEN AND CLOSE DRAWER
========================= */

function openCart() {
  renderCart();

  if (!cartDrawer.open) {
    cartDrawer.showModal();
  }

  document.body.classList.add("cart-open");
}

function closeCart() {
  cartDrawer.close();
}

bagToggle.addEventListener("click", openCart);

cartClose.addEventListener("click", closeCart);

cartDrawer.addEventListener("click", (event) => {
  if (event.target === cartDrawer) {
    closeCart();
  }
});

cartDrawer.addEventListener("close", () => {
  document.body.classList.remove("cart-open");
});

document.querySelectorAll(".cart-continue").forEach((button) => {
  button.addEventListener("click", closeCart);
});

/* =========================
   INITIAL RENDER
========================= */

renderCart();
/* =========================
   SYNC SHOPPING BAG
========================= */

function syncCart() {
  try {
    const savedCart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");

    if (Array.isArray(savedCart)) {
      cart = savedCart.filter(
        (item) =>
          Number.isInteger(item.quantity) &&
          item.quantity > 0 &&
          products.some(
            (product) => product.id === item.id && product.available,
          ),
      );
    }
  } catch {
    cart = [];
  }

  renderCart();
}

window.addEventListener("pageshow", syncCart);
window.addEventListener("hashchange", syncCart);
window.addEventListener("storage", syncCart);
/* =========================
   INSTAGRAM ORDERING
========================= */

const orderSummary = document.getElementById("order-summary");
const orderMessage = document.getElementById("order-message");
const orderBack = document.getElementById("order-back");
const orderCopy = document.getElementById("order-copy");
const orderCopyText = document.getElementById("order-copy-text");

/* Generate Order Message */

function generateOrderMessage() {
  let total = 0;

  const orderLines = cart
    .map((item) => {
      const product = products.find((product) => product.id === item.id);

      if (!product) return "";

      const itemTotal = product.price * item.quantity;

      total += itemTotal;

      return `${item.quantity} × ${product.name} — $${itemTotal.toFixed(2)}`;
    })
    .filter(Boolean);

  return [
    "Hi LeaVea! I'd like to place an order for the following candles:",
    "",
    ...orderLines,
    "",
    `Estimated subtotal: $${total.toFixed(2)}`,
    "",
    "Please let me know the availability, payment, and delivery details.",
    "",
    "Thank you!",
  ].join("\n");
}

/* Show Order Summary */

function showOrderSummary() {
  if (cart.length === 0) return;

  orderMessage.value = generateOrderMessage();

  orderCopyText.textContent = "Copy Order Details";

  cartDrawer.classList.add("order-mode");

  orderSummary.hidden = false;

  orderBack.focus();
}

/* Return to Shopping Bag */

function showCartSummary() {
  cartDrawer.classList.remove("order-mode");

  orderSummary.hidden = true;
}

cartOrderBtn.addEventListener("click", showOrderSummary);

orderBack.addEventListener("click", () => {
  showCartSummary();

  cartOrderBtn.focus();
});

/* Copy Order Details */

orderCopy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(orderMessage.value);

    orderCopyText.textContent = "Copied!";
  } catch {
    orderMessage.focus();
    orderMessage.select();

    orderCopyText.textContent = "Copy selected text manually";
  }
});

/* Reset When Drawer Closes */

cartDrawer.addEventListener("close", showCartSummary);
