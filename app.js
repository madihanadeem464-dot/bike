/**
 * HONDA CG 125 & CD 70 BIKE LIGHTS STORE - APPLICATION LOGIC
 * Owner: Muhammad Nadeem
 * Contact / Helpline: 0300-812562 (0300812562)
 * Order WhatsApp / Desk: 0328-8480365 (03288480365)
 */

// Comprehensive Product Database featuring authentic user inventory & accessories
const products = [
  {
    id: 1,
    name: "Yadgar CG-125 Back Light Assy High Reflector (Ruby Red)",
    category: "cg125",
    type: "backlight",
    price: 1450,
    oldPrice: 1850,
    rating: 4.9,
    reviews: 218,
    badge: "Best Seller 🔥",
    badgeType: "red",
    image: "assets/yadgar_cg125_red_assy.jpg",
    bikeFit: "Honda CG-125 (All Models)",
    desc: "Original Yadgar heavy duty ruby red crystal back light assembly. Features diamond-cut high reflector facet finish, heavy gauge base, and original Minar-e-Pakistan brand box packaging.",
    specs: [
      "100% Guaranteed Direct Fit for Honda CG 125",
      "High Reflector Ruby Red Faceted Lens",
      "Heavy Duty Weatherproof Base & Wiring",
      "Includes Base Plate, Red Lens, Wire & Bulb"
    ]
  },
  {
    id: 2,
    name: "Yadgar Back Light Cover High Reflector (Ruby Red Lens)",
    category: "covers",
    type: "cover",
    price: 650,
    oldPrice: 850,
    rating: 4.9,
    reviews: 164,
    badge: "Original Cover 🛡️",
    badgeType: "gold",
    image: "assets/yadgar_backlight_cover_red.jpg",
    bikeFit: "Honda CG-125 / CD-70",
    desc: "Authentic Yadgar replacement back light cover lens. Made from high impact heat-resistant optical acrylic with diamond high-reflection pattern.",
    specs: [
      "Fits Yadgar & Standard CG 125 / CD 70 Assemblies",
      "High Penetration Ruby Red Optics",
      "Scratch Resistant & Anti-Fading Material",
      "Quick 2-Screw Easy DIY Replacement"
    ]
  },
  {
    id: 3,
    name: "Yadgar CD-70 / CG-125 Back Light Assy (Royal Sapphire Blue)",
    category: "cd70",
    type: "backlight",
    price: 1350,
    oldPrice: 1750,
    rating: 5.0,
    reviews: 189,
    badge: "Special Edition 💎",
    badgeType: "blue",
    image: "assets/yadgar_cd70_blue_assy.jpg",
    bikeFit: "Honda CD-70 & CG-125 Custom",
    desc: "Stunning Royal Sapphire Blue Yadgar back light assembly. Gives your motorcycle a custom look with diamond reflection and heavy duty base.",
    specs: [
      "Special Edition Royal Sapphire Blue Lens",
      "Original Yadgar High Reflector Grid",
      "Standard Fit for Honda CD-70 & CG-125",
      "Complete Assembly with Base, Wire & Bulb"
    ]
  },
  {
    id: 4,
    name: "Yadgar CD-70 / CG-125 Back Light Assy (Diamond Clear / Smoke)",
    category: "cd70",
    type: "backlight",
    price: 1350,
    oldPrice: 1750,
    rating: 4.9,
    reviews: 147,
    badge: "Crystal Clear ❄️",
    badgeType: "gold",
    image: "assets/yadgar_cd70_clear_assy.jpg",
    bikeFit: "Honda CD-70 & CG-125 Custom",
    desc: "Diamond Clear / Smoke White Yadgar back light assembly. Pure optical clarity for maximum light transmission and modern custom styling.",
    specs: [
      "Crystal Clear High-Gloss Optical Lens",
      "Diamond Cut Facet Internal Reflector",
      "Direct Bolt-on for CD-70 & CG-125",
      "Best Paired with Red/Blue Strobe LED Bulbs"
    ]
  },
  {
    id: 5,
    name: "HWN Auto Parts Heavy Duty CG-125 Back Light Assembly",
    category: "cg125",
    type: "backlight",
    price: 1250,
    oldPrice: 1600,
    rating: 4.8,
    reviews: 132,
    badge: "HWN Genuine 🏍️",
    badgeType: "red",
    image: "assets/hwn_cg125_red_backlight.jpg",
    bikeFit: "Honda CG-125",
    desc: "HWN Auto Parts certified premium rear brake light assembly for Honda CG-125. Robust weather sealing with intense red lens illumination.",
    specs: [
      "HWN Auto Parts Quality Certified",
      "Reinforced Anti-Vibration Base",
      "High Glow Ruby Red Reflector Lens",
      "Plug & Play Standard 3-Wire Connector"
    ]
  },
  {
    id: 6,
    name: "Honda CG-125 Ribbed Crystal Headlight Assembly / Lens",
    category: "headlight",
    type: "headlight",
    price: 1250,
    oldPrice: 1600,
    rating: 4.9,
    reviews: 176,
    badge: "Crystal Clarity 🌟",
    badgeType: "gold",
    image: "assets/headlight_lens.jpg",
    bikeFit: "Honda CG-125",
    desc: "Heavy duty ribbed smoked crystal front headlight lens & assembly. Wide road projection beam with anti-scratch high heat resistant glass.",
    specs: [
      "Direct Fit on CG 125 Headlight Ring",
      "Ribbed Glass for Long-Distance Beam Focus",
      "Heavy Gauge Chrome Outer Casing",
      "Supports Halogen & LED Bulbs"
    ]
  },
  {
    id: 7,
    name: "CG-125 Night-Rider Lighting Combo Set (Head + Tail + 2x LEDs)",
    category: "combos",
    type: "combo",
    price: 2499,
    oldPrice: 3400,
    rating: 5.0,
    reviews: 260,
    badge: "Mega Value Pack 🔥",
    badgeType: "red",
    image: "assets/combo_set.jpg",
    bikeFit: "Honda CG-125 Complete Set",
    desc: "Complete lighting upgrade kit: 1x Yadgar High Reflector Backlight + 1x Crystal Headlight Assembly + 2x Free Super Bright LED Bulbs (Headlight + Brake Flasher) with Free Delivery.",
    specs: [
      "Full Front & Rear Lighting Upgrade",
      "Includes 1x Headlight + 1x Yadgar Backlight",
      "2x Free LED Bulbs (High Beam + Strobe)",
      "Free Nationwide Cash on Delivery"
    ]
  },
  {
    id: 8,
    name: "Super Bright 6000K White LED Headlight Projector Bulb",
    category: "bulbs",
    type: "bulb",
    price: 850,
    oldPrice: 1100,
    rating: 4.8,
    reviews: 115,
    badge: "Super Bright ⚡",
    badgeType: "gold",
    image: "assets/led_headlight_bulb.jpg",
    bikeFit: "Honda CG-125 & CD-70 (AC/DC)",
    desc: "Aviation aluminum turbo-cooled 6000K pure white LED projector bulb. 300% brighter than standard halogen with razor-sharp cutoff beam.",
    specs: [
      "Plug & Play for Honda 125/70 AC/DC",
      "6000K Pure White High/Low Beam",
      "High Speed Mini Cooling Fan",
      "Low Battery Power Consumption"
    ]
  },
  {
    id: 9,
    name: "Dual Mode 5-Pulse Strobe Flasher LED Brake Bulb",
    category: "bulbs",
    type: "bulb",
    price: 650,
    oldPrice: 850,
    rating: 4.9,
    reviews: 142,
    badge: "Flasher Strobe 🚨",
    badgeType: "red",
    image: "assets/led_flasher_bulb.jpg",
    bikeFit: "Yadgar & Standard Backlights",
    desc: "Multi-point flashing LED bulb for Yadgar back light. Normal red running glow with dynamic 5-strobe brake flasher for rider safety.",
    specs: [
      "Fits Yadgar & Standard CG 125 Tail Light",
      "Constant Running + 5-Pulse Brake Flash",
      "Vibrant Ruby Red High Lumens",
      "Instant Plug & Play Bayonet Pin Base"
    ]
  }
];

// Verified Contact Numbers
const OWNER_PHONE_RAW = "0300812562";
const OWNER_PHONE_FORMATTED = "0300-812562";
const ORDER_WHATSAPP_RAW = "923288480365";
const ORDER_WHATSAPP_FORMATTED = "0328-8480365";

// App State
let cart = [];
let pendingWhatsAppPayload = null;
let currentSingleOrderProduct = null;

// Simulator State
let simMode = 'night'; // 'night' or 'day'
let isHeadlightOn = true;
let isBacklightOn = true;
let currentBacklightColor = 'red'; // 'red', 'blue', 'clear'
let isStrobeActive = false;

// Initialize on Load
document.addEventListener("DOMContentLoaded", () => {
  loadCartFromStorage();
  renderProductGrid(products);
  updateCartUI();
  updateSimulatorVisuals();
  if (window.lucide) {
    lucide.createIcons();
  }
});

// Render Product Grid
function renderProductGrid(items) {
  const container = document.getElementById("productsGridContainer");
  if (!container) return;

  if (items.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; background: var(--bg-card); border-radius: var(--radius-md); border: 1px dashed var(--border-subtle);">
        <i data-lucide="package-x" style="width: 48px; height: 48px; color: var(--text-muted); margin-bottom: 0.8rem;"></i>
        <h3 style="color: #fff; margin-bottom: 0.4rem;">No matching lights found</h3>
        <p style="color: var(--text-muted); font-size: 0.9rem;">Please select another category or contact Muhammad Nadeem on ${OWNER_PHONE_FORMATTED}.</p>
        <button onclick="filterCatalog('all', document.querySelector('.filter-btn'))" class="btn-primary-red" style="margin-top: 1rem;">View All Products</button>
      </div>
    `;
    if (window.lucide) lucide.createIcons();
    return;
  }

  container.innerHTML = items.map(p => `
    <div class="product-card" data-category="${p.category}">
      <div class="product-img-wrapper">
        <span class="product-badge ${p.badgeType === 'gold' ? 'gold' : p.badgeType === 'blue' ? 'blue' : ''}">${p.badge}</span>
        <button class="btn-zoom-img" onclick="openLightbox('${p.image}', '${p.name.replace(/'/g, "\\'")}')" title="Zoom Real Photo">
          <i data-lucide="maximize-2" style="width: 16px; height: 16px;"></i>
        </button>
        <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='assets/yadgar_cg125_red_assy.jpg'">
      </div>

      <div class="product-info">
        <div class="product-compatibility-tag">
          <i data-lucide="check-circle" style="width: 13px; height: 13px; color: #25d366;"></i>
          <span>${p.bikeFit}</span>
        </div>

        <div class="product-rating">
          <span class="stars">★★★★★</span>
          <strong>${p.rating}</strong>
          <span class="review-count">(${p.reviews} reviews)</span>
        </div>

        <h3 class="product-title">${p.name}</h3>
        <p class="product-desc">${p.desc}</p>

        <div class="product-specs-list">
          ${p.specs.map(spec => `
            <div class="spec-item">
              <i data-lucide="check" style="width: 13px; height: 13px;"></i>
              <span>${spec}</span>
            </div>
          `).join('')}
        </div>

        <div class="product-bottom-row">
          <div class="price-box">
            <span class="current-price">Rs. ${p.price.toLocaleString()}</span>
            <span class="old-price">Rs. ${p.oldPrice.toLocaleString()}</span>
            <span class="discount-tag">${Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100)}% OFF</span>
          </div>

          <div class="product-actions-grid">
            <button class="btn-card-whatsapp" onclick="openWhatsAppOrder(${p.id})">
              <i data-lucide="message-circle" style="width: 16px; height: 16px;"></i>
              <span>WhatsApp</span>
            </button>
            <button class="btn-card-cart" onclick="addToCart(${p.id})">
              <i data-lucide="shopping-cart" style="width: 16px; height: 16px;"></i>
              <span>Add to Cart</span>
            </button>
            <button class="btn-card-buy-now" onclick="quickOrderProduct(${p.id})">
              <i data-lucide="truck" style="width: 15px; height: 15px; color: #ffaa00;"></i>
              <span>Quick Order (COD)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  if (window.lucide) lucide.createIcons();
}

// Filter Catalog
function filterCatalog(filterKey, buttonEl) {
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  if (buttonEl) buttonEl.classList.add('active');

  if (filterKey === 'all') {
    renderProductGrid(products);
  } else if (filterKey === 'cg125') {
    renderProductGrid(products.filter(p => p.category === 'cg125' || p.category === 'combos' || p.category === 'headlight'));
  } else if (filterKey === 'cd70') {
    renderProductGrid(products.filter(p => p.category === 'cd70'));
  } else if (filterKey === 'backlight') {
    renderProductGrid(products.filter(p => p.type === 'backlight'));
  } else if (filterKey === 'covers') {
    renderProductGrid(products.filter(p => p.category === 'covers'));
  } else if (filterKey === 'headlight') {
    renderProductGrid(products.filter(p => p.category === 'headlight'));
  } else if (filterKey === 'combos') {
    renderProductGrid(products.filter(p => p.category === 'combos'));
  } else if (filterKey === 'bulbs') {
    renderProductGrid(products.filter(p => p.category === 'bulbs'));
  }
}

// Shopping Cart Functions
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      qty: 1
    });
  }

  saveCartToStorage();
  updateCartUI();
  showToast(`Added "${product.name}" to cart! 🛒`);
}

function updateCartQty(productId, change) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.qty += change;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== productId);
  }

  saveCartToStorage();
  updateCartUI();
}

function removeFromCart(productId) {
  cart = cart.filter(i => i.id !== productId);
  saveCartToStorage();
  updateCartUI();
  showToast("Item removed from cart");
}

function updateCartUI() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const shipping = subtotal >= 2000 || subtotal === 0 ? 0 : 200;
  const total = subtotal + shipping;

  // Update Counters
  const navCount = document.getElementById("navCartCount");
  const mobCount = document.getElementById("mobCartCount");
  if (navCount) navCount.innerText = totalCount;
  if (mobCount) mobCount.innerText = totalCount;

  // Update Drawer Items
  const container = document.getElementById("cartItemsList");
  if (container) {
    if (cart.length === 0) {
      container.innerHTML = `
        <div class="cart-empty-state">
          <i data-lucide="shopping-bag" style="width: 48px; height: 48px; color: var(--text-dim); margin-bottom: 0.6rem;"></i>
          <h4>Your cart is empty</h4>
          <p style="font-size: 0.85rem; margin-top: 0.4rem; color: var(--text-muted);">Add Honda 125 / CD-70 lights and accessories to place your order.</p>
        </div>
      `;
    } else {
      container.innerHTML = cart.map(item => `
        <div class="cart-item-row">
          <img src="${item.image}" alt="${item.name}" class="cart-item-img">
          <div class="cart-item-details">
            <div class="cart-item-title">${item.name}</div>
            <div class="cart-item-price">Rs. ${(item.price * item.qty).toLocaleString()}</div>
            <div class="cart-qty-ctrls">
              <button class="qty-btn" onclick="updateCartQty(${item.id}, -1)">-</button>
              <span class="qty-display">${item.qty}</span>
              <button class="qty-btn" onclick="updateCartQty(${item.id}, 1)">+</button>
            </div>
          </div>
          <button class="btn-remove-item" onclick="removeFromCart(${item.id})" title="Remove item">
            <i data-lucide="trash-2" style="width: 18px; height: 18px;"></i>
          </button>
        </div>
      `).join('');
    }
  }

  // Update Subtotals
  const subtotalEl = document.getElementById("cartSubtotalText");
  const shippingEl = document.getElementById("cartShippingText");
  const totalEl = document.getElementById("cartTotalText");

  if (subtotalEl) subtotalEl.innerText = `Rs. ${subtotal.toLocaleString()}`;
  if (shippingEl) {
    if (subtotal === 0) {
      shippingEl.innerText = "Rs. 0";
    } else if (subtotal >= 2000) {
      shippingEl.innerText = "FREE (Orders Rs. 2,000+) 🎉";
      shippingEl.style.color = "#25d366";
    } else {
      shippingEl.innerText = "Rs. 200 (Add Rs. " + (2000 - subtotal).toLocaleString() + " for Free Delivery)";
      shippingEl.style.color = "#ffaa00";
    }
  }
  if (totalEl) totalEl.innerText = `Rs. ${total.toLocaleString()}`;

  if (window.lucide) lucide.createIcons();
}

function saveCartToStorage() {
  localStorage.setItem("honda125_cart_v2", JSON.stringify(cart));
}

function loadCartFromStorage() {
  try {
    const saved = localStorage.getItem("honda125_cart_v2");
    if (saved) {
      cart = JSON.parse(saved);
    }
  } catch (e) {
    cart = [];
  }
}

// Cart Drawer Toggling
function toggleCartDrawer() {
  const overlay = document.getElementById("cartOverlay");
  if (overlay) {
    overlay.classList.toggle("open");
  }
}

function closeCartOnOverlay(event) {
  if (event.target.id === "cartOverlay") {
    toggleCartDrawer();
  }
}

// Interactive Light Simulator Logic
function setSimEnvironment(mode) {
  simMode = mode;
  const stage = document.getElementById("simStage");
  const btnNight = document.getElementById("btnSimNight");
  const btnDay = document.getElementById("btnSimDay");

  if (mode === 'day') {
    stage.classList.remove("night-mode");
    stage.classList.add("day-mode");
    if (btnDay) btnDay.classList.add("active");
    if (btnNight) btnNight.classList.remove("active");
  } else {
    stage.classList.remove("day-mode");
    stage.classList.add("night-mode");
    if (btnNight) btnNight.classList.add("active");
    if (btnDay) btnDay.classList.remove("active");
  }
}

function toggleHeadlightBeam() {
  isHeadlightOn = !isHeadlightOn;
  const lamp = document.getElementById("simHeadlightElement");
  const status = document.getElementById("simHeadlightStatus");
  const btn = document.getElementById("btnSimHeadlight");

  if (isHeadlightOn) {
    if (lamp) lamp.classList.add("beam-active");
    if (status) {
      status.classList.add("active-status");
      status.innerText = "High Beam ON (6000K Crystal)";
    }
    if (btn) btn.classList.add("active");
  } else {
    if (lamp) lamp.classList.remove("beam-active");
    if (status) {
      status.classList.remove("active-status");
      status.innerText = "Headlight OFF";
    }
    if (btn) btn.classList.remove("active");
  }
}

function toggleBacklightGlow() {
  isBacklightOn = !isBacklightOn;
  updateSimulatorVisuals();
  const btn = document.getElementById("btnSimBacklight");
  if (btn) {
    if (isBacklightOn) btn.classList.add("active");
    else btn.classList.remove("active");
  }
}

function setBacklightColor(color) {
  currentBacklightColor = color;
  document.querySelectorAll('.sim-color-pill').forEach(pill => pill.classList.remove('active'));
  const targetPill = document.getElementById(`colorPill_${color}`);
  if (targetPill) targetPill.classList.add('active');
  isBacklightOn = true;
  updateSimulatorVisuals();
}

function toggleBrakeStrobe() {
  isStrobeActive = !isStrobeActive;
  const btn = document.getElementById("btnSimStrobe");
  const lamp = document.getElementById("simBacklightElement");

  if (isStrobeActive) {
    if (btn) btn.classList.add("active");
    if (lamp) lamp.classList.add("strobe-active");
    showToast("5-Pulse Brake Flasher Activated! 🚨");
  } else {
    if (btn) btn.classList.remove("active");
    if (lamp) lamp.classList.remove("strobe-active");
  }
}

function updateSimulatorVisuals() {
  const lamp = document.getElementById("simBacklightElement");
  const status = document.getElementById("simBacklightStatus");

  if (!lamp || !status) return;

  lamp.classList.remove("glow-red", "glow-blue", "glow-clear");

  if (isBacklightOn) {
    lamp.classList.add(`glow-${currentBacklightColor}`);
    lamp.classList.add("glow-active");
    status.classList.add("active-status");
    
    if (currentBacklightColor === 'red') {
      status.innerText = "Yadgar Ruby Red Diamond Glow ON";
    } else if (currentBacklightColor === 'blue') {
      status.innerText = "Royal Sapphire Blue Crystal Glow ON";
    } else if (currentBacklightColor === 'clear') {
      status.innerText = "Diamond Clear High Reflector Glow ON";
    }
  } else {
    lamp.classList.remove("glow-active");
    status.classList.remove("active-status");
    status.innerText = "Back Light OFF";
  }
}

// Quick Order & Cash on Delivery (COD) Checkout
function quickOrderProduct(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  currentSingleOrderProduct = product;
  const summaryBox = document.getElementById("codItemsSummaryBox");
  const shippingCharge = product.price >= 2000 ? 0 : 200;
  const totalPayable = product.price + shippingCharge;

  if (summaryBox) {
    summaryBox.innerHTML = `
      <div style="display: flex; gap: 0.8rem; align-items: center; margin-bottom: 0.6rem;">
        <img src="${product.image}" style="width: 54px; height: 54px; object-fit: cover; border-radius: 6px; border: 1px solid var(--border-subtle);">
        <div style="flex: 1;">
          <strong style="color: #fff; display: block; font-size: 0.95rem;">${product.name}</strong>
          <span style="color: var(--amber-gold); font-size: 0.82rem; font-weight: 600;">Fitting: ${product.bikeFit}</span>
        </div>
      </div>
      <div style="border-top: 1px dashed rgba(255,255,255,0.15); padding-top: 0.5rem; display: flex; justify-content: space-between; font-size: 0.88rem;">
        <span>Item Price (Qty: 1):</span>
        <span>Rs. ${product.price.toLocaleString()}</span>
      </div>
      <div style="display: flex; justify-content: space-between; font-size: 0.88rem; margin-top: 0.2rem;">
        <span>Courier Shipping (COD):</span>
        <span style="color: ${shippingCharge === 0 ? '#25d366' : '#ffaa00'}; font-weight: 700;">
          ${shippingCharge === 0 ? 'FREE DELIVERY' : 'Rs. 200'}
        </span>
      </div>
      <div style="border-top: 1px solid rgba(255,255,255,0.2); padding-top: 0.5rem; margin-top: 0.5rem; display: flex; justify-content: space-between; font-weight: 800; color: #25d366; font-size: 1.05rem;">
        <span>Total Payable on Delivery:</span>
        <span>Rs. ${totalPayable.toLocaleString()}</span>
      </div>
    `;
  }

  openModal("codModalOverlay");
}

function proceedToCheckoutCOD() {
  if (cart.length === 0) {
    showToast("Please add items to cart first!");
    return;
  }

  currentSingleOrderProduct = null;
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const shipping = subtotal >= 2000 ? 0 : 200;
  const total = subtotal + shipping;

  const summaryBox = document.getElementById("codItemsSummaryBox");
  if (summaryBox) {
    summaryBox.innerHTML = `
      <div>
        <div style="max-height: 140px; overflow-y: auto; margin-bottom: 0.5rem;">
          ${cart.map(i => `
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.35rem; font-size: 0.85rem;">
              <span>${i.name} (x${i.qty})</span>
              <span>Rs. ${(i.price * i.qty).toLocaleString()}</span>
            </div>
          `).join('')}
        </div>
        <div style="display: flex; justify-content: space-between; font-size: 0.85rem; border-top: 1px dashed rgba(255,255,255,0.15); padding-top: 0.4rem;">
          <span>Subtotal:</span>
          <span>Rs. ${subtotal.toLocaleString()}</span>
        </div>
        <div style="display: flex; justify-content: space-between; font-size: 0.85rem; margin-top: 0.2rem;">
          <span>Shipping:</span>
          <span style="color: ${shipping === 0 ? '#25d366' : '#ffaa00'}; font-weight: 700;">
            ${shipping === 0 ? 'FREE DELIVERY' : 'Rs. 200'}
          </span>
        </div>
        <div style="border-top: 1px solid rgba(255,255,255,0.2); padding-top: 0.4rem; margin-top: 0.4rem; display: flex; justify-content: space-between; font-weight: 800; color: #25d366; font-size: 1.05rem;">
          <span>Grand Total (Payable to Courier):</span>
          <span>Rs. ${total.toLocaleString()}</span>
        </div>
      </div>
    `;
  }

  const cartOverlay = document.getElementById("cartOverlay");
  if (cartOverlay) cartOverlay.classList.remove("open");

  openModal("codModalOverlay");
}

function handleCODSubmit(e) {
  e.preventDefault();

  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const city = document.getElementById("custCity").value;
  const address = document.getElementById("custAddress").value.trim();

  if (!name || !phone || !city || !address) {
    showToast("Please complete all required fields.");
    return;
  }

  let orderItems = [];
  let orderTotal = 0;

  if (currentSingleOrderProduct) {
    orderItems = [{ name: currentSingleOrderProduct.name, qty: 1, price: currentSingleOrderProduct.price }];
    orderTotal = currentSingleOrderProduct.price + (currentSingleOrderProduct.price >= 2000 ? 0 : 200);
  } else {
    orderItems = cart.map(i => ({ name: i.name, qty: i.qty, price: i.price * i.qty }));
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    orderTotal = subtotal + (subtotal >= 2000 ? 0 : 200);
  }

  const orderId = "CG125-" + Math.floor(1000 + Math.random() * 9000);

  // Success details rendering
  const successDetailsEl = document.getElementById("successOrderDetails");
  if (successDetailsEl) {
    successDetailsEl.innerHTML = `
      <p style="margin-bottom: 0.3rem;"><strong>Order ID:</strong> <span style="color: var(--amber-gold);">${orderId}</span></p>
      <p style="margin-bottom: 0.3rem;"><strong>Store Owner:</strong> Muhammad Nadeem (0300-812562)</p>
      <p style="margin-bottom: 0.3rem;"><strong>Customer:</strong> ${name} (${phone})</p>
      <p style="margin-bottom: 0.3rem;"><strong>Delivery City:</strong> ${city}</p>
      <p style="margin-bottom: 0.3rem;"><strong>Delivery Address:</strong> ${address}</p>
      <p style="margin-bottom: 0.3rem;"><strong>Payment Method:</strong> Cash on Delivery (COD)</p>
      <div style="border-top: 1px solid rgba(255,255,255,0.1); padding-top: 0.5rem; margin-top: 0.5rem;">
        <strong>Items Ordered:</strong>
        <ul style="margin-left: 1.2rem; margin-top: 0.3rem; color: #cbd5e1;">
          ${orderItems.map(i => `<li>${i.name} (Qty: ${i.qty}) - Rs. ${i.price.toLocaleString()}</li>`).join('')}
        </ul>
        <div style="margin-top: 0.6rem; font-weight: 800; color: #25d366; font-size: 1.05rem;">
          Total Cash Payable on Delivery: Rs. ${orderTotal.toLocaleString()}
        </div>
      </div>
    `;
  }

  // Pre-formatted WhatsApp order dispatch message
  const waMsg = encodeURIComponent(
    `*ASSALAM-O-ALAIKUM NADEEM BHAI! NAYA HONDA 125/70 LIGHTS COD ORDER*\n\n` +
    `*Order ID:* ${orderId}\n` +
    `*Customer Name:* ${name}\n` +
    `*Contact Phone:* ${phone}\n` +
    `*Delivery City:* ${city}\n` +
    `*Full Address:* ${address}\n\n` +
    `*ITEMS ORDERED:*\n` +
    orderItems.map(i => `• ${i.name} (Qty: ${i.qty}) - Rs. ${i.price.toLocaleString()}`).join('\n') +
    `\n\n*Total Payable to Courier Rider: Rs. ${orderTotal.toLocaleString()}*\n\n` +
    `Barahe karam mera parcel safe packing me dispatch kar dain. Shukriya!`
  );

  const btnWA1 = document.getElementById("btnSuccessWhatsApp1");
  if (btnWA1) {
    btnWA1.onclick = () => {
      window.open(`https://wa.me/${ORDER_WHATSAPP_RAW}?text=${waMsg}`, '_blank');
    };
  }

  // Clear Cart if cart checkout
  if (!currentSingleOrderProduct) {
    cart = [];
    saveCartToStorage();
    updateCartUI();
  }

  // Reset form & Switch modals
  document.getElementById("codOrderForm").reset();
  closeModal("codModalOverlay");
  openModal("successModalOverlay");
  showToast("Order placed successfully! 🎉");
}

// WhatsApp Direct Order Logic
function openWhatsAppOrder(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const msg = encodeURIComponent(
    `*Assalam-o-Alaikum Muhammad Nadeem Bhai! Mujhe Honda 125/70 light order karni hai:*\n\n` +
    `*Product:* ${product.name}\n` +
    `*Price:* Rs. ${product.price.toLocaleString()}\n` +
    `*Fitting:* ${product.bikeFit}\n\n` +
    `Barahe karam Cash on Delivery details aur delivery time share kar dain.`
  );

  pendingWhatsAppPayload = msg;
  openModal("whatsappModalOverlay");
}

function checkoutViaWhatsApp() {
  if (cart.length === 0) {
    showToast("Please add items to cart first!");
    return;
  }

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const shipping = subtotal >= 2000 ? 0 : 200;
  const total = subtotal + shipping;

  const msg = encodeURIComponent(
    `*Assalam-o-Alaikum Nadeem Bhai! Mujhe yeh Honda lights order karni hain:*\n\n` +
    cart.map(i => `• ${i.name} (Qty: ${i.qty}) - Rs. ${(i.price * i.qty).toLocaleString()}`).join('\n') +
    `\n\n*Total Amount:* Rs. ${total.toLocaleString()}` +
    `\n*Delivery Method:* Cash on Delivery (All Pakistan)\n\n` +
    `Barahe karam mera order process karein.`
  );

  pendingWhatsAppPayload = msg;
  openModal("whatsappModalOverlay");
}

function openWhatsAppModal(customMsg = null) {
  if (customMsg) {
    pendingWhatsAppPayload = encodeURIComponent(customMsg);
  } else if (!pendingWhatsAppPayload) {
    pendingWhatsAppPayload = encodeURIComponent(
      `*Assalam-o-Alaikum Nadeem Bhai!* Mujhe Honda CG 125 aur CD 70 Yadgar Back Lights & Headlights ke bare me details aur order confirm karna hai.`
    );
  }
  openModal("whatsappModalOverlay");
}

function sendToWhatsAppNumber(number) {
  const msg = pendingWhatsAppPayload || encodeURIComponent("Assalam-o-Alaikum Nadeem Bhai! Mujhe Honda 125 lights order karni hain.");
  window.open(`https://wa.me/${number}?text=${msg}`, '_blank');
  closeModal("whatsappModalOverlay");
  pendingWhatsAppPayload = null;
}

// Lightbox modal for zooming product photos
function openLightbox(imgSrc, title = "Product Photo") {
  const overlay = document.getElementById("lightboxOverlay");
  const img = document.getElementById("lightboxImg");
  const caption = document.getElementById("lightboxCaption");
  if (overlay && img) {
    img.src = imgSrc;
    if (caption) caption.innerText = title;
    overlay.classList.add("open");
  }
}

function closeLightbox(event) {
  if (event.target.id === "lightboxOverlay" || event.target.id === "btnCloseLightbox") {
    const overlay = document.getElementById("lightboxOverlay");
    if (overlay) overlay.classList.remove("open");
  }
}

// FAQ Accordion
function toggleFaq(btn) {
  const item = btn.parentElement;
  item.classList.toggle("active");
}

// Generic Modal Helpers
function openModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add("open");
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove("open");
}

function closeModalOnOverlay(event, id) {
  if (event.target.id === id) {
    closeModal(id);
  }
}

// Toast Notifications
function showToast(message) {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `
    <i data-lucide="info" style="width: 18px; height: 18px; color: var(--primary-red);"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);
  if (window.lucide) lucide.createIcons();

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(50px)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
