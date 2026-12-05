
/* ===================================
   SAVORA RESTAURANT WEBSITE
   Main JavaScript
=================================== */

/* CHANGE THIS TO YOUR WHATSAPP NUMBER.
   Use your country code and number.
   Example: 2348012345678
   Do not include + or spaces.
*/

const WHATSAPP_NUMBER = "2349133818776";


/* MENU DATA */

const menuItems = [
  {
    id: 1,
    name: "Grilled Chicken",
    category: "Main",
    price: 8500,
    description: "Tender grilled chicken seasoned with rich herbs and spices.",
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 2,
    name: "Jollof Rice",
    category: "Rice",
    price: 4500,
    description: "A classic favourite, richly prepared with delicious flavours.",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 3,
    name: "Special Fried Rice",
    category: "Rice",
    price: 5500,
    description: "Flavourful fried rice with colourful vegetables and seasoning.",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 4,
    name: "Beef Burger",
    category: "Main",
    price: 6500,
    description: "A juicy burger layered with fresh vegetables and sauce.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 5,
    name: "Grilled Fish",
    category: "Main",
    price: 9500,
    description: "Deliciously seasoned fish prepared to perfection.",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 6,
    name: "Chicken Wings",
    category: "Main",
    price: 6000,
    description: "Crispy, flavourful wings with a delicious savoury finish.",
    image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 7,
    name: "French Fries",
    category: "Sides",
    price: 2500,
    description: "Golden, crispy fries made for sharing.",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 8,
    name: "Fresh Salad",
    category: "Sides",
    price: 3500,
    description: "A refreshing mix of fresh greens and vegetables.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 9,
    name: "Pasta Delight",
    category: "Main",
    price: 6000,
    description: "Delicious pasta tossed in a rich and creamy sauce.",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 10,
    name: "Fresh Orange Juice",
    category: "Drinks",
    price: 2000,
    description: "A refreshing fruit drink served chilled.",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 11,
    name: "Strawberry Smoothie",
    category: "Drinks",
    price: 3000,
    description: "A smooth and refreshing strawberry blend.",
    image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=800&q=85"
  },
  {
    id: 12,
    name: "Chocolate Milkshake",
    category: "Drinks",
    price: 3500,
    description: "A rich, creamy chocolate treat.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=85"
  }
];


/* ELEMENTS */

const menuGrid = document.getElementById("menuGrid");
const categoryList = document.getElementById("categoryList");
const menuSearch = document.getElementById("menuSearch");

const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartItemsContainer = document.getElementById("cartItems");

const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

const openCartButton = document.getElementById("openCart");
const closeCartButton = document.getElementById("closeCart");
const continueShoppingButton = document.getElementById("continueShopping");
const checkoutButton = document.getElementById("checkoutBtn");

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toastMessage");


/* STATE */

let cart = [];
let activeCategory = "All";
let toastTimeout;


/* HELPERS */

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0
  }).format(amount);
}

function refreshIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function showToast(message) {
  toastMessage.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimeout);

  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}


/* DISPLAY MENU */

function displayMenu(items) {
  if (items.length === 0) {
    menuGrid.innerHTML = `
      <div class="empty-menu">
        No meals found. Try another search.
      </div>
    `;
    return;
  }

  menuGrid.innerHTML = items.map(item => `
    <article class="food-card">
      <div class="food-image">
        <img
          src="${item.image}"
          alt="${item.name}"
          loading="lazy"
        >
        <span class="food-category">${item.category}</span>
      </div>

      <div class="food-info">
        <div class="food-title-row">
          <h3>${item.name}</h3>
          <span class="food-price">${formatCurrency(item.price)}</span>
        </div>

        <p class="food-description">${item.description}</p>

        <button class="add-button" data-add="${item.id}">
          Add to cart <i data-lucide="plus"></i>
        </button>
      </div>
    </article>
  `).join("");

  refreshIcons();
}


/* FILTER MENU */

function filterMenu() {
  const searchTerm = menuSearch.value.trim().toLowerCase();

  const filteredItems = menuItems.filter(item => {
    const matchesCategory =
      activeCategory === "All" ||
      item.category === activeCategory;

    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm) ||
      item.description.toLowerCase().includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  displayMenu(filteredItems);
}


/* CATEGORY BUTTONS */

categoryList.addEventListener("click", event => {
  const button = event.target.closest(".category-btn");

  if (!button) return;

  document.querySelectorAll(".category-btn").forEach(btn => {
    btn.classList.remove("active");
  });

  button.classList.add("active");
  activeCategory = button.dataset.category;

  filterMenu();
});


/* SEARCH */

menuSearch.addEventListener("input", filterMenu);


/* ADD TO CART */

menuGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");

  if (!button) return;

  const itemId = Number(button.dataset.add);
  addToCart(itemId);
});

function addToCart(itemId) {
  const item = menuItems.find(product => product.id === itemId);

  if (!item) return;

  const existingItem = cart.find(product => product.id === itemId);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      ...item,
      quantity: 1
    });
  }

  updateCart();
  showToast(`${item.name} added to your cart`);
}


/* CART QUANTITY */

function changeQuantity(itemId, change) {
  const item = cart.find(product => product.id === itemId);

  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== itemId);
  }

  updateCart();
}


/* REMOVE ITEM */

function removeItem(itemId) {
  cart = cart.filter(product => product.id !== itemId);
  updateCart();
  showToast("Item removed from cart");
}


/* CART TOTAL */

function calculateTotal() {
  return cart.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);
}


/* DISPLAY CART */

function updateCart() {
  const totalQuantity = cart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);

  cartCount.textContent = totalQuantity;
  cartTotal.textContent = formatCurrency(calculateTotal());

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="empty-cart">
        <p>Your cart is currently empty.</p>
        <p>Explore our menu and add something delicious.</p>
      </div>
    `;
  } else {
    cartItemsContainer.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">

        <div>
          <h4>${item.name}</h4>
          <span class="cart-item-price">
            ${formatCurrency(item.price * item.quantity)}
          </span>

          <div class="quantity-controls">
            <button data-decrease="${item.id}" aria-label="Decrease quantity">
              <i data-lucide="minus"></i>
            </button>

            <span>${item.quantity}</span>

            <button data-increase="${item.id}" aria-label="Increase quantity">
              <i data-lucide="plus"></i>
            </button>
          </div>
        </div>

        <button
          class="remove-item"
          data-remove="${item.id}"
          aria-label="Remove item"
        >
          <i data-lucide="trash-2"></i>
        </button>
      </div>
    `).join("");
  }

  checkoutButton.disabled = cart.length === 0;
  checkoutButton.style.opacity = cart.length === 0 ? "0.5" : "1";
  checkoutButton.style.cursor = cart.length === 0 ? "not-allowed" : "pointer";

  refreshIcons();
}


/* CART BUTTON EVENTS */

cartItemsContainer.addEventListener("click", event => {
  const increaseButton = event.target.closest("[data-increase]");
  const decreaseButton = event.target.closest("[data-decrease]");
  const removeButton = event.target.closest("[data-remove]");

  if (increaseButton) {
    changeQuantity(Number(increaseButton.dataset.increase), 1);
  }

  if (decreaseButton) {
    changeQuantity(Number(decreaseButton.dataset.decrease), -1);
  }

  if (removeButton) {
    removeItem(Number(removeButton.dataset.remove));
  }
});


/* OPEN AND CLOSE CART */

function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("show");
  document.body.classList.add("cart-open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("show");
  document.body.classList.remove("cart-open");
}

openCartButton.addEventListener("click", openCart);
closeCartButton.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);
continueShoppingButton.addEventListener("click", closeCart);


/* WHATSAPP CHECKOUT */

function checkoutOnWhatsApp() {
  if (cart.length === 0) {
    showToast("Your cart is empty");
    return;
  }

  if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER)) {
    showToast("Please configure the WhatsApp number in script.js");
    return;
  }

  let message = "Hello SAVORA! I would like to place an order.\n\n";
  message += "MY ORDER:\n";

  cart.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;

    message += `${index + 1}. ${item.name}\n`;
    message += `Quantity: ${item.quantity}\n`;
    message += `Price: ${formatCurrency(itemTotal)}\n\n`;
  });

  message += `TOTAL: ${formatCurrency(calculateTotal())}\n\n`;
  message += "Please confirm my order. Thank you!";

  const whatsappURL =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank", "noopener,noreferrer");
}

checkoutButton.addEventListener("click", checkoutOnWhatsApp);


/* CONTACT ORDER BUTTON */

document.getElementById("contactOrder").addEventListener("click", () => {
  if (cart.length > 0) {
    openCart();
  } else {
    document.getElementById("menu").scrollIntoView({
      behavior: "smooth"
    });

    showToast("Choose your favourite meals first");
  }
});


/* MOBILE NAVIGATION */

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");

  const icon = navLinks.classList.contains("show") ? "x" : "menu";

  menuToggle.innerHTML = `<i data-lucide="${icon}"></i>`;
  refreshIcons();
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
    menuToggle.innerHTML = '<i data-lucide="menu"></i>';
    refreshIcons();
  });
});


/* TYPING ANIMATION */

const typingElement = document.getElementById("typingText");

const typingWords = [
  "delicious dining.",
  "made with passion.",
  "served with excellence.",
  "a taste worth remembering."
];

let wordIndex = 0;
let characterIndex = typingWords[0].length;
let deleting = true;

function typeAnimation() {
  if (!typingElement) return;

  const currentWord = typingWords[wordIndex];

  if (deleting) {
    characterIndex--;

    typingElement.textContent =
      currentWord.substring(0, characterIndex);

  } else {
    characterIndex++;

    typingElement.textContent =
      currentWord.substring(0, characterIndex);
  }

  const typingSpeed = deleting ? 45 : 85;

  if (!deleting && characterIndex === currentWord.length) {
    deleting = true;

    setTimeout(typeAnimation, 1800);
    return;
  }

  if (deleting && characterIndex === 0) {
    deleting = false;

    wordIndex = (wordIndex + 1) % typingWords.length;

    setTimeout(typeAnimation, 400);
    return;
  }

  setTimeout(typeAnimation, typingSpeed);
}


/* FOOTER YEAR */

document.getElementById("year").textContent =
  new Date().getFullYear();


/* INITIALISE WEBSITE */

displayMenu(menuItems);
updateCart();
refreshIcons();

setTimeout(typeAnimation, 1800);
