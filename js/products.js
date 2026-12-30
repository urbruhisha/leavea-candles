/* =========================
   PRODUCT DATA
========================= */

const products = [
  {
    id: 1,
    name: "Black Currant + Jasmine",
    price: 24,
    category: "scented",
    image: "",
    featured: true,
    available: true,
  },
  {
    id: 2,
    name: "Banana Nut Bread",
    price: 18,
    category: "scented",
    image: "",
    featured: true,
    available: true,
  },
  {
    id: 3,
    name: "Iced Coffee Candle",
    price: 25,
    category: "scented",
    image: "",
    featured: true,
    available: true,
  },
  {
    id: 4,
    name: "Mango + Coconut Milk",
    price: 24,
    category: "scented",
    image: "",
    featured: true,
    available: true,
  },
  {
    id: 5,
    name: "Amber Noir",
    price: 18,
    category: "scented",
    image: "",
    featured: false,
    available: false,
  },
  {
    id: 6,
    name: "Shell Candles",
    price: 6,
    category: "decorative",
    image: "",
    featured: false,
    available: true,
  },
  {
    id: 7,
    name: "Teddy Bear Candle",
    price: 6,
    category: "decorative",
    image: "",
    featured: false,
    available: true,
  },
  {
    id: 8,
    name: "Custom Candles",
    price: 24,
    category: "custom",
    image: "",
    featured: false,
    available: true,
  },
  // TEMPORARY SAMPLE PRODUCTS

  {
    id: 9,
    name: "Vanilla Cashmere",
    price: 24,
    category: "scented",
    image: "",
    featured: false,
    available: true,
  },
  {
    id: 10,
    name: "Sunday Morning",
    price: 22,
    category: "scented",
    image: "",
    featured: false,
    available: true,
  },
  {
    id: 11,
    name: "Matcha Latte",
    price: 25,
    category: "scented",
    image: "",
    featured: false,
    available: true,
  },
  {
    id: 12,
    name: "Warm Sandalwood",
    price: 26,
    category: "scented",
    image: "",
    featured: false,
    available: true,
  },
  {
    id: 13,
    name: "Bloom Candle",
    price: 12,
    category: "decorative",
    image: "",
    featured: false,
    available: true,
  },
  {
    id: 14,
    name: "Cloud Candle",
    price: 10,
    category: "decorative",
    image: "",
    featured: false,
    available: true,
  },
  {
    id: 15,
    name: "Personalized Message Candle",
    price: 28,
    category: "custom",
    image: "",
    featured: false,
    available: true,
  },
  {
    id: 16,
    name: "Celebration Candle Set",
    price: 35,
    category: "custom",
    image: "",
    featured: false,
    available: true,
  },
];

/* =========================
   CATEGORY LABELS
========================= */

const categoryLabels = {
  scented: "Scented Candle",
  decorative: "Decorative Candle",
  custom: "Custom Candle",
};

/* =========================
   PRODUCT CARD
========================= */

function createProductCard(product) {
  return `
    <article class="product-card"
         data-id="${product.id}"
         tabindex="0"
         role="button"
         aria-label="View details for ${product.name}"
         aria-haspopup="dialog">

      <div class="product-image">

        ${
          product.image
            ? `<img src="${product.image}"
                    alt="${product.name}"
                    loading="lazy">`
            : ""
        }

        ${
          !product.available
            ? `<span class="product-status">Sold out</span>`
            : ""
        }

      </div>

      <div class="product-info">

        <span class="product-type">
          ${categoryLabels[product.category]}
        </span>

        <h3 class="product-name">
          ${product.name}
        </h3>

        <span class="product-price">
          $${product.price.toFixed(2)}
        </span>

      </div>

    </article>
  `;
}

/* =========================
   HOMEPAGE FEATURED PRODUCTS
========================= */

const featuredContainer = document.getElementById("featured-products");

if (featuredContainer) {
  featuredContainer.innerHTML = products
    .filter((product) => product.featured)
    .map(createProductCard)
    .join("");
}

/* =========================
   COLLECTION PRODUCTS
========================= */

const collectionContainer = document.getElementById("collection-products");

const productCount = document.getElementById("product-count");

function renderCollection(items) {
  if (!collectionContainer) return;

  // Remove old collection scroll triggers
  if (typeof ScrollTrigger !== "undefined") {
    ScrollTrigger.getAll().forEach((trigger) => {
      if (collectionContainer.contains(trigger.trigger)) {
        trigger.kill();
      }
    });
  }

  collectionContainer.innerHTML = items.map(createProductCard).join("");

  if (productCount) {
    productCount.textContent = `${items.length} ${
      items.length === 1 ? "product" : "products"
    }`;
  }

  // Animate updated products
  if (
    typeof gsap !== "undefined" &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    gsap.from(collectionContainer.querySelectorAll(".product-card"), {
      y: 15,
      opacity: 0,
      duration: 0.45,
      stagger: {
        each: 0.04,
        amount: 0.3,
      },
      ease: "power2.out",
      clearProps: "transform,opacity",
    });
  }

  if (typeof ScrollTrigger !== "undefined") {
    ScrollTrigger.refresh();
  }
}

/* =========================
   FILTERING AND SORTING
========================= */

const filterButtons = document.querySelectorAll(".filter-btn");
const sortSelect = document.getElementById("sort-products");

let activeCategory = "all";

function updateCollection() {
  let filteredProducts = [...products];

  // Filter by category
  if (activeCategory !== "all") {
    filteredProducts = filteredProducts.filter(
      (product) => product.category === activeCategory,
    );
  }

  // Sort products
  switch (sortSelect?.value) {
    case "price-low":
      filteredProducts.sort((a, b) => a.price - b.price);
      break;

    case "price-high":
      filteredProducts.sort((a, b) => b.price - a.price);
      break;

    case "name-az":
      filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
      break;

    case "name-za":
      filteredProducts.sort((a, b) => b.name.localeCompare(a.name));
      break;
  }

  renderCollection(filteredProducts);
}

/* =========================
   FILTER BUTTONS
========================= */

function setCategory(category) {
  activeCategory = category;

  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === category;

    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", isActive);
  });

  updateCollection();
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setCategory(button.dataset.filter);
  });
});

/* =========================
   SORT DROPDOWN
========================= */

if (sortSelect) {
  sortSelect.addEventListener("change", updateCollection);
}

/* =========================
   INITIAL COLLECTION
========================= */

if (collectionContainer) {
  const category = window.location.hash.slice(1);

  const validCategories = ["scented", "decorative", "custom"];

  setCategory(validCategories.includes(category) ? category : "all");
}
