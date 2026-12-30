/* =========================
   PRODUCT MODAL
========================= */

const productModal = document.getElementById("product-modal");

const modalImage = document.getElementById("modal-image");
const modalCategory = document.getElementById("modal-category");
const modalName = document.getElementById("modal-name");
const modalPrice = document.getElementById("modal-price");
const modalDescription = document.getElementById("modal-description");

const modalQuantity = document.getElementById("modal-quantity");
const quantityMinus = document.getElementById("quantity-minus");
const quantityPlus = document.getElementById("quantity-plus");

const modalAddBtn = document.getElementById("modal-add-btn");
const modalAddText = document.getElementById("modal-add-text");
const modalClose = document.querySelector(".modal-close");

let selectedProduct = null;
let selectedQuantity = 1;

/* =========================
   OPEN PRODUCT MODAL
========================= */

function openProductModal(product) {
  selectedProduct = product;
  selectedQuantity = 1;

  modalName.textContent = product.name;
  modalCategory.textContent = categoryLabels[product.category];
  modalPrice.textContent = `$${product.price.toFixed(2)}`;

  modalDescription.textContent =
    product.description ||
    "A little warmth and comfort for your everyday moments.";

  // Product image
  modalImage.innerHTML = "";

  if (product.image) {
    const image = document.createElement("img");

    image.src = product.image;
    image.alt = product.name;

    modalImage.appendChild(image);
  }

  updateModalQuantity();

  productModal.showModal();
  document.body.classList.add("modal-open");
}

/* =========================
   UPDATE QUANTITY
========================= */

function updateModalQuantity() {
  if (!selectedProduct) return;

  modalQuantity.textContent = selectedQuantity;

  const total = selectedProduct.price * selectedQuantity;

  quantityMinus.disabled = selectedQuantity <= 1 || !selectedProduct.available;

  quantityPlus.disabled = !selectedProduct.available;

  modalAddBtn.disabled = !selectedProduct.available;

  if (selectedProduct.available) {
    modalAddText.textContent = `Add to Bag — $${total.toFixed(2)}`;
  } else {
    modalAddText.textContent = "Sold Out";
  }
}

/* =========================
   QUANTITY BUTTONS
========================= */

quantityPlus.addEventListener("click", () => {
  if (!selectedProduct?.available) return;

  selectedQuantity++;
  updateModalQuantity();
});

quantityMinus.addEventListener("click", () => {
  if (selectedQuantity > 1) {
    selectedQuantity--;
    updateModalQuantity();
  }
});

/* =========================
   PRODUCT CARD CLICK
========================= */

document.addEventListener("click", (event) => {
  const card = event.target.closest(".product-card");

  if (!card) return;

  const productId = Number(card.dataset.id);

  const product = products.find((item) => item.id === productId);

  if (product) {
    openProductModal(product);
  }
});

/* =========================
   KEYBOARD ACCESSIBILITY
========================= */

document.addEventListener("keydown", (event) => {
  if (!event.target.matches(".product-card")) return;

  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    event.target.click();
  }
});

/* =========================
   CLOSE MODAL
========================= */

modalClose.addEventListener("click", () => {
  productModal.close();
});

// Close when clicking outside
productModal.addEventListener("click", (event) => {
  if (event.target === productModal) {
    productModal.close();
  }
});

// Restore scrolling after closing
productModal.addEventListener("close", () => {
  document.body.classList.remove("modal-open");
});
/* =========================
   ADD TO SHOPPING BAG
========================= */

modalAddBtn.addEventListener("click", () => {
  if (!selectedProduct || !selectedProduct.available) {
    return;
  }

  addToCart(selectedProduct, selectedQuantity);

  productModal.close();

  openCart();
});
