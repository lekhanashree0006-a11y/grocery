(() => {
  "use strict";

  const FREE_SHIPPING_THRESHOLD = 35;
  const BASE_DELIVERY_FEE = 4.99;
  const STORAGE_KEY = "freshcart_state_v1";

  const CATEGORIES = [
    { id: "all", label: "All Groceries" },
    { id: "produce", label: "Fruits & Veg" },
    { id: "dairy", label: "Dairy & Eggs" },
    { id: "bakery", label: "Bakery" },
    { id: "pantry", label: "Pantry" },
    { id: "beverages", label: "Beverages" },
    { id: "deals", label: "Weekly Deals" }
  ];

  const PRODUCTS = [
    {
      id: "avocado-hass",
      name: "Organic Hass Avocados",
      category: "produce",
      unit: "4 count · ~650 g",
      price: 4.99,
      oldPrice: 5.99,
      rating: 4.9,
      badge: { text: "Save 17%", type: "deal" },
      emoji: "🥑",
      bg: "linear-gradient(135deg, #e9f5db, #cfe1b9)",
      origin: "Ventura County Farms",
      storage: "Ripen at room temperature, then refrigerate up to 4 days.",
      description: "Creamy, nutty Hass avocados picked at peak oil content for toast, salads, and guacamole."
    },
    {
      id: "strawberries",
      name: "Sweet Organic Strawberries",
      category: "produce",
      unit: "1 lb punnet",
      price: 4.49,
      oldPrice: null,
      rating: 4.8,
      badge: { text: "Organic", type: "organic" },
      emoji: "🍓",
      bg: "linear-gradient(135deg, #ffe5ec, #ffc2d1)",
      origin: "Watsonville Berry Co-op",
      storage: "Keep unwashed in the crisper drawer; rinse just before eating.",
      description: "Bright ruby berries harvested at dawn for maximum sweetness and juicy aroma."
    },
    {
      id: "honeycrisp",
      name: "Honeycrisp Apples",
      category: "produce",
      unit: "2 lb bag",
      price: 5.29,
      oldPrice: 6.49,
      rating: 4.9,
      badge: { text: "Weekly Deal", type: "deal" },
      emoji: "🍎",
      bg: "linear-gradient(135deg, #fde2e4, #fad2e1)",
      origin: "Yakima Valley Orchards",
      storage: "Store chilled for crisp snap up to 3 weeks.",
      description: "Shatteringly crisp, honey-sweet apples balanced with bright orchard acidity."
    },
    {
      id: "baby-spinach",
      name: "Triple-Washed Baby Spinach",
      category: "produce",
      unit: "7 oz clamshell",
      price: 3.49,
      oldPrice: null,
      rating: 4.7,
      badge: { text: "Organic", type: "organic" },
      emoji: "🥬",
      bg: "linear-gradient(135deg, #d8f3dc, #b7e4c7)",
      origin: "Salinas Valley Greens",
      storage: "Keep refrigerated at 34–38°F.",
      description: "Tender, dark green baby spinach leaves ready for salads, smoothies, or quick sautés."
    },
    {
      id: "heirloom-tomatoes",
      name: "Heirloom Cherry Tomatoes",
      category: "produce",
      unit: "12 oz pint",
      price: 3.99,
      oldPrice: null,
      rating: 4.8,
      badge: { text: "Local", type: "local" },
      emoji: "🍅",
      bg: "linear-gradient(135deg, #ffedd8, #f9dcc4)",
      origin: "Sunridge Greenhouse",
      storage: "Keep on the counter away from direct sun for best flavor.",
      description: "Medley of sunburst yellow, ruby, and chocolate cherry tomatoes bursting with sweetness."
    },
    {
      id: "bananas",
      name: "Fair-Trade Bananas",
      category: "produce",
      unit: "Bunch (5–6 pcs)",
      price: 1.89,
      oldPrice: null,
      rating: 4.6,
      badge: { text: "Organic", type: "organic" },
      emoji: "🍌",
      bg: "linear-gradient(135deg, #fef9c3, #fde68a)",
      origin: "Highland Tropical Growers",
      storage: "Keep at room temperature.",
      description: "Naturally sweet bananas ideal for morning oats, smoothies, and quick snacks."
    },
    {
      id: "pasture-eggs",
      name: "Pasture-Raised Brown Eggs",
      category: "dairy",
      unit: "12 large eggs",
      price: 6.49,
      oldPrice: null,
      rating: 5.0,
      badge: { text: "Local", type: "local" },
      emoji: "🥚",
      bg: "linear-gradient(135deg, #f8edeb, #fcd5ce)",
      origin: "Meadowbrook Henhouse",
      storage: "Refrigerate in original carton.",
      description: "Deep golden yolks from hens foraging freely on clover and grass pastures."
    },
    {
      id: "greek-yogurt",
      name: "Whole Milk Greek Yogurt",
      category: "dairy",
      unit: "32 oz tub",
      price: 5.79,
      oldPrice: 6.99,
      rating: 4.8,
      badge: { text: "Save 17%", type: "deal" },
      emoji: "🥛",
      bg: "linear-gradient(135deg, #edf2fb, #d7e3fc)",
      origin: "Alpine Creamery",
      storage: "Keep refrigerated; enjoy within 7 days of opening.",
      description: "Thick, strained plain Greek yogurt with live active cultures and 18 g protein per serving."
    },
    {
      id: "aged-cheddar",
      name: "Sharp Farmhouse Cheddar",
      category: "dairy",
      unit: "8 oz block",
      price: 5.49,
      oldPrice: null,
      rating: 4.9,
      badge: { text: "Local", type: "local" },
      emoji: "🧀",
      bg: "linear-gradient(135deg, #fef3c7, #fcd34d)",
      origin: "Willow Creek Dairy",
      storage: "Wrap tightly in parchment inside fridge.",
      description: "Aged 12 months for savory depth and delicate crystalline crunch."
    },
    {
      id: "oat-barista",
      name: "Creamy Oat Milk",
      category: "dairy",
      unit: "64 fl oz carton",
      price: 4.29,
      oldPrice: null,
      rating: 4.7,
      badge: { text: "Organic", type: "organic" },
      emoji: "🌾",
      bg: "linear-gradient(135deg, #f3ede2, #e6dcc8)",
      origin: "Nordic Grain Mill",
      storage: "Shake well; refrigerate after opening.",
      description: "Silky, unsweetened oat milk that steams effortlessly for lattes and pours cleanly over cereal."
    },
    {
      id: "sourdough-loaf",
      name: "Country Sourdough Boule",
      category: "bakery",
      unit: "24 oz whole loaf",
      price: 5.50,
      oldPrice: null,
      rating: 4.9,
      badge: { text: "Local", type: "local" },
      emoji: "🍞",
      bg: "linear-gradient(135deg, #f5ebe0, #e3d5ca)",
      origin: "Hearth & Crumb Bakehouse",
      storage: "Keep in a bread box up to 3 days or slice and freeze.",
      description: "36-hour naturally leavened loaf with a blistered crust and tender, tangy crumb."
    },
    {
      id: "butter-croissants",
      name: "All-Butter Croissants",
      category: "bakery",
      unit: "4 pack",
      price: 6.29,
      oldPrice: 7.49,
      rating: 4.8,
      badge: { text: "Weekly Deal", type: "deal" },
      emoji: "🥐",
      bg: "linear-gradient(135deg, #fde68a, #fbbf24)",
      origin: "Hearth & Crumb Bakehouse",
      storage: "Warm at 350°F for 4 minutes before serving.",
      description: "Flaky, laminated French-style pastries made with cultured European-style butter."
    },
    {
      id: "olive-oil",
      name: "Cold-Pressed Extra Virgin Olive Oil",
      category: "pantry",
      unit: "500 ml glass bottle",
      price: 12.99,
      oldPrice: 15.49,
      rating: 4.9,
      badge: { text: "Save 16%", type: "deal" },
      emoji: "🫒",
      bg: "linear-gradient(135deg, #e9edc9, #ccd5ae)",
      origin: "Paso Robles Grove",
      storage: "Store in a cool, dark cupboard away from heat.",
      description: "Single-harvest, peppery green olive oil pressed within 4 hours of picking."
    },
    {
      id: "wildflower-honey",
      name: "Raw Wildflower Honey",
      category: "pantry",
      unit: "12 oz jar",
      price: 8.49,
      oldPrice: null,
      rating: 4.9,
      badge: { text: "Local", type: "local" },
      emoji: "🍯",
      bg: "linear-gradient(135deg, #fef3c7, #f59e0b)",
      origin: "Clover Ridge Apiary",
      storage: "Store sealed at room temperature.",
      description: "Unfiltered golden honey brimming with floral notes for tea, yogurt, and glazes."
    },
    {
      id: "bronze-pasta",
      name: "Bronze-Die Rigatoni Pasta",
      category: "pantry",
      unit: "16 oz bag",
      price: 3.29,
      oldPrice: null,
      rating: 4.7,
      badge: null,
      emoji: "🍝",
      bg: "linear-gradient(135deg, #fff3cd, #ffe69c)",
      origin: "Artisan Semolina Mill",
      storage: "Cool, dry pantry.",
      description: "Slow-dried durum wheat rigatoni with textured ridges that cling to rich sauces."
    },
    {
      id: "roasted-almonds",
      name: "Sea Salt Roasted Almonds",
      category: "pantry",
      unit: "10 oz pouch",
      price: 6.99,
      oldPrice: null,
      rating: 4.8,
      badge: { text: "Organic", type: "organic" },
      emoji: "🌰",
      bg: "linear-gradient(135deg, #ede0d4, #ddb892)",
      origin: "Central Valley Orchards",
      storage: "Reseal tightly after opening.",
      description: "Crunchy California almonds dry-roasted in small batches and dusted with flaky sea salt."
    },
    {
      id: "cold-brew",
      name: "Single-Origin Cold Brew Coffee",
      category: "beverages",
      unit: "32 fl oz bottle",
      price: 5.99,
      oldPrice: null,
      rating: 4.8,
      badge: { text: "Local", type: "local" },
      emoji: "☕",
      bg: "linear-gradient(135deg, #e6ccb2, #b08968)",
      origin: "Roastworks Collective",
      storage: "Keep refrigerated; serve over ice.",
      description: "Steeped 18 hours for smooth chocolate and caramel notes with zero bitterness."
    },
    {
      id: "valencia-oj",
      name: "Fresh-Pressed Valencia Orange Juice",
      category: "beverages",
      unit: "52 fl oz carafe",
      price: 5.49,
      oldPrice: 6.49,
      rating: 4.9,
      badge: { text: "Weekly Deal", type: "deal" },
      emoji: "🍊",
      bg: "linear-gradient(135deg, #ffedd5, #fdba74)",
      origin: "Citrus Grove Co.",
      storage: "Keep chilled; shake before pouring.",
      description: "Never from concentrate—100% pure cold-pressed Valencia oranges with light pulp."
    },
    {
      id: "matcha-sparkling",
      name: "Sparkling Yuzu Green Tea",
      category: "beverages",
      unit: "4 × 12 fl oz cans",
      price: 6.79,
      oldPrice: null,
      rating: 4.6,
      badge: { text: "Organic", type: "organic" },
      emoji: "🍵",
      bg: "linear-gradient(135deg, #dcfce7, #86efac)",
      origin: "Kyoto Leaf Craft",
      storage: "Serve chilled.",
      description: "Lightly effervescent brewed sencha green tea brightened with aromatic Japanese yuzu."
    },
    {
      id: "dark-chocolate",
      name: "72% Sea Salt Dark Chocolate",
      category: "pantry",
      unit: "3.5 oz bar",
      price: 3.79,
      oldPrice: null,
      rating: 4.9,
      badge: { text: "Organic", type: "organic" },
      emoji: "🍫",
      bg: "linear-gradient(135deg, #e7d8c9, #b2967d)",
      origin: "Cacao Guild",
      storage: "Keep cool and dry.",
      description: "Velvety single-estate dark chocolate finished with crystals of Pacific sea salt."
    }
  ];

  const PROMOS = {
    FRESH15: { type: "percent", value: 0.15, label: "15% off applied (FRESH15)" },
    FREESHIP: { type: "freeship", value: 0, label: "Free delivery unlocked (FREESHIP)" }
  };

  // State
  const state = {
    category: "all",
    search: "",
    sort: "featured",
    deliverySlot: "Today, 4:00 – 6:00 PM",
    promoCode: null,
    cart: {} // { [productId]: quantity }
  };

  // DOM References
  const els = {
    categoryPills: document.getElementById("categoryPills"),
    productGrid: document.getElementById("productGrid"),
    emptyState: document.getElementById("emptyState"),
    resultsCount: document.getElementById("resultsCount"),
    searchInput: document.getElementById("searchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    sortSelect: document.getElementById("sortSelect"),
    deliverySlotSelect: document.getElementById("deliverySlotSelect"),
    filterDealsBtn: document.getElementById("filterDealsBtn"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    openCartBtn: document.getElementById("openCartBtn"),
    closeCartBtn: document.getElementById("closeCartBtn"),
    cartDrawer: document.getElementById("cartDrawer"),
    cartBackdrop: document.getElementById("cartBackdrop"),
    cartCountBadge: document.getElementById("cartCountBadge"),
    drawerItemCount: document.getElementById("drawerItemCount"),
    cartItemsContainer: document.getElementById("cartItemsContainer"),
    cartFooter: document.getElementById("cartFooter"),
    shippingProgressText: document.getElementById("shippingProgressText"),
    shippingProgressFill: document.getElementById("shippingProgressFill"),
    promoForm: document.getElementById("promoForm"),
    promoInput: document.getElementById("promoInput"),
    promoFeedback: document.getElementById("promoFeedback"),
    subtotalValue: document.getElementById("subtotalValue"),
    discountRow: document.getElementById("discountRow"),
    discountValue: document.getElementById("discountValue"),
    deliveryFeeValue: document.getElementById("deliveryFeeValue"),
    totalValue: document.getElementById("totalValue"),
    checkoutBtn: document.getElementById("checkoutBtn"),
    productModalBackdrop: document.getElementById("productModalBackdrop"),
    closeProductModal: document.getElementById("closeProductModal"),
    productModalBody: document.getElementById("productModalBody"),
    checkoutBackdrop: document.getElementById("checkoutBackdrop"),
    closeCheckoutModal: document.getElementById("closeCheckoutModal"),
    checkoutFormView: document.getElementById("checkoutFormView"),
    checkoutSuccessView: document.getElementById("checkoutSuccessView"),
    checkoutForm: document.getElementById("checkoutForm"),
    checkoutSlotLabel: document.getElementById("checkoutSlotLabel"),
    checkoutTotalAmount: document.getElementById("checkoutTotalAmount"),
    confirmedOrderId: document.getElementById("confirmedOrderId"),
    confirmedSlot: document.getElementById("confirmedSlot"),
    continueShoppingBtn: document.getElementById("continueShoppingBtn"),
    toastContainer: document.getElementById("toastContainer")
  };

  function formatMoney(amount) {
    return `$${amount.toFixed(2)}`;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.cart === "object") {
        // Keep only valid product IDs with positive integer quantities
        for (const [id, qty] of Object.entries(parsed.cart)) {
          if (PRODUCTS.some((p) => p.id === id) && Number.isInteger(qty) && qty > 0) {
            state.cart[id] = qty;
          }
        }
      }
      if (parsed.deliverySlot) {
        state.deliverySlot = parsed.deliverySlot;
        els.deliverySlotSelect.value = parsed.deliverySlot;
      }
      if (parsed.promoCode && PROMOS[parsed.promoCode]) {
        state.promoCode = parsed.promoCode;
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          cart: state.cart,
          deliverySlot: state.deliverySlot,
          promoCode: state.promoCode
        })
      );
    } catch {
      // Ignore storage errors
    }
  }

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    els.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 2400);
  }

  function getFilteredProducts() {
    const query = state.search.trim().toLowerCase();

    const filtered = PRODUCTS.filter((item) => {
      const matchesCategory =
        state.category === "all" ||
        (state.category === "deals" ? item.oldPrice !== null : item.category === state.category);

      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.origin.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query)
      );
    });

    const sorted = [...filtered];
    if (state.sort === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (state.sort === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (state.sort === "rating") {
      sorted.sort((a, b) => b.rating - a.rating);
    }

    return sorted;
  }

  function renderCategories() {
    els.categoryPills.innerHTML = "";
    CATEGORIES.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `category-pill${state.category === cat.id ? " active" : ""}`;
      btn.textContent = cat.label;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(state.category === cat.id));
      btn.addEventListener("click", () => {
        state.category = cat.id;
        renderCategories();
        renderProducts();
      });
      els.categoryPills.appendChild(btn);
    });
  }

  function buildQtyControl(product, qty) {
    if (qty > 0) {
      const stepper = document.createElement("div");
      stepper.className = "qty-stepper";

      const decBtn = document.createElement("button");
      decBtn.type = "button";
      decBtn.textContent = "−";
      decBtn.setAttribute("aria-label", `Decrease quantity of ${product.name}`);
      decBtn.addEventListener("click", () => updateCartQty(product.id, qty - 1));

      const countSpan = document.createElement("span");
      countSpan.textContent = String(qty);

      const incBtn = document.createElement("button");
      incBtn.type = "button";
      incBtn.textContent = "+";
      incBtn.setAttribute("aria-label", `Increase quantity of ${product.name}`);
      incBtn.addEventListener("click", () => updateCartQty(product.id, qty + 1));

      stepper.append(decBtn, countSpan, incBtn);
      return stepper;
    }

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "add-btn";
    addBtn.textContent = "+ Add";
    addBtn.addEventListener("click", () => {
      updateCartQty(product.id, 1);
      showToast(`Added ${product.name} to basket`);
    });
    return addBtn;
  }

  function renderProducts() {
    const items = getFilteredProducts();
    els.productGrid.innerHTML = "";

    const totalLabel = items.length === 1 ? "1 grocery item" : `${items.length} grocery items`;
    els.resultsCount.textContent = `Showing ${totalLabel}`;

    if (items.length === 0) {
      els.emptyState.classList.remove("hidden");
      return;
    }
    els.emptyState.classList.add("hidden");

    items.forEach((product) => {
      const qty = state.cart[product.id] || 0;
      const card = document.createElement("article");
      card.className = "product-card";

      const visual = document.createElement("div");
      visual.className = "product-visual";
      visual.style.background = product.bg;
      visual.addEventListener("click", () => openProductModal(product));

      if (product.badge) {
        const badge = document.createElement("span");
        badge.className = `product-badge badge-${product.badge.type}`;
        badge.textContent = product.badge.text;
        visual.appendChild(badge);
      }

      const emoji = document.createElement("span");
      emoji.className = "product-emoji";
      emoji.textContent = product.emoji;
      visual.appendChild(emoji);

      const meta = document.createElement("div");
      meta.className = "product-meta";
      const catSpan = document.createElement("span");
      catSpan.textContent = product.origin;
      const ratingSpan = document.createElement("span");
      ratingSpan.className = "product-rating";
      ratingSpan.textContent = `★ ${product.rating.toFixed(1)}`;
      meta.append(catSpan, ratingSpan);

      const title = document.createElement("h3");
      title.className = "product-title";
      title.textContent = product.name;
      title.addEventListener("click", () => openProductModal(product));

      const unit = document.createElement("p");
      unit.className = "product-unit";
      unit.textContent = product.unit;

      const footer = document.createElement("div");
      footer.className = "product-footer";

      const priceBlock = document.createElement("div");
      priceBlock.className = "price-block";
      const currentPrice = document.createElement("span");
      currentPrice.className = "price-current";
      currentPrice.textContent = formatMoney(product.price);
      priceBlock.appendChild(currentPrice);

      if (product.oldPrice) {
        const oldPrice = document.createElement("span");
        oldPrice.className = "price-old";
        oldPrice.textContent = formatMoney(product.oldPrice);
        priceBlock.appendChild(oldPrice);
      }

      footer.append(priceBlock, buildQtyControl(product, qty));
      card.append(visual, meta, title, unit, footer);
      els.productGrid.appendChild(card);
    });
  }

  function computeCartTotals() {
    let itemCount = 0;
    let subtotal = 0;

    for (const [id, qty] of Object.entries(state.cart)) {
      const product = PRODUCTS.find((p) => p.id === id);
      if (product && qty > 0) {
        itemCount += qty;
        subtotal += product.price * qty;
      }
    }

    let discount = 0;
    const promo = state.promoCode ? PROMOS[state.promoCode] : null;
    if (promo && promo.type === "percent") {
      discount = subtotal * promo.value;
    }

    const discountedSubtotal = Math.max(0, subtotal - discount);
    const qualifiesFreeShip =
      itemCount === 0 ||
      subtotal >= FREE_SHIPPING_THRESHOLD ||
      (promo && promo.type === "freeship");

    const deliveryFee = qualifiesFreeShip ? 0 : BASE_DELIVERY_FEE;
    const total = discountedSubtotal + deliveryFee;

    return { itemCount, subtotal, discount, deliveryFee, total };
  }

  function renderCart() {
    const { itemCount, subtotal, discount, deliveryFee, total } = computeCartTotals();

    els.cartCountBadge.textContent = String(itemCount);
    els.drawerItemCount.textContent = `(${itemCount})`;

    // Shipping progress
    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
    const pct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
    els.shippingProgressFill.style.width = `${pct}%`;

    if (subtotal >= FREE_SHIPPING_THRESHOLD || (state.promoCode && PROMOS[state.promoCode].type === "freeship")) {
      els.shippingProgressText.innerHTML = "You unlocked <strong>FREE same-day delivery!</strong>";
    } else {
      els.shippingProgressText.innerHTML = `Add <strong>${formatMoney(remaining)}</strong> more for free delivery`;
    }

    // Cart items
    els.cartItemsContainer.innerHTML = "";
    const entries = Object.entries(state.cart).filter(([, qty]) => qty > 0);

    if (entries.length === 0) {
      const empty = document.createElement("div");
      empty.className = "cart-empty";
      empty.innerHTML = `
        <div class="cart-empty-emoji" aria-hidden="true">🛒</div>
        <p><strong>Your basket is empty</strong></p>
        <p>Add fresh produce, bakery loaves, or pantry staples to get started.</p>
      `;
      els.cartItemsContainer.appendChild(empty);
      els.cartFooter.classList.add("hidden");
      return;
    }

    els.cartFooter.classList.remove("hidden");

    entries.forEach(([id, qty]) => {
      const product = PRODUCTS.find((p) => p.id === id);
      if (!product) return;

      const row = document.createElement("div");
      row.className = "cart-item";

      const thumb = document.createElement("div");
      thumb.className = "cart-item-thumb";
      thumb.style.background = product.bg;
      thumb.textContent = product.emoji;

      const info = document.createElement("div");
      const title = document.createElement("div");
      title.className = "cart-item-title";
      title.textContent = product.name;
      const sub = document.createElement("div");
      sub.className = "cart-item-sub";
      sub.textContent = `${formatMoney(product.price)} · ${product.unit}`;
      info.append(title, sub);

      const actions = document.createElement("div");
      actions.className = "cart-item-actions";

      const linePrice = document.createElement("div");
      linePrice.className = "cart-item-price";
      linePrice.textContent = formatMoney(product.price * qty);

      const stepper = document.createElement("div");
      stepper.className = "cart-mini-stepper";

      const dec = document.createElement("button");
      dec.type = "button";
      dec.textContent = qty === 1 ? "×" : "−";
      dec.setAttribute("aria-label", `Decrease ${product.name}`);
      dec.addEventListener("click", () => updateCartQty(product.id, qty - 1));

      const count = document.createElement("span");
      count.textContent = String(qty);

      const inc = document.createElement("button");
      inc.type = "button";
      inc.textContent = "+";
      inc.setAttribute("aria-label", `Increase ${product.name}`);
      inc.addEventListener("click", () => updateCartQty(product.id, qty + 1));

      stepper.append(dec, count, inc);
      actions.append(linePrice, stepper);
      row.append(thumb, info, actions);
      els.cartItemsContainer.appendChild(row);
    });

    // Summary numbers
    els.subtotalValue.textContent = formatMoney(subtotal);
    if (discount > 0) {
      els.discountRow.classList.remove("hidden");
      els.discountValue.textContent = `-${formatMoney(discount)}`;
    } else {
      els.discountRow.classList.add("hidden");
    }

    els.deliveryFeeValue.textContent = deliveryFee === 0 ? "FREE" : formatMoney(deliveryFee);
    els.totalValue.textContent = formatMoney(total);

    if (state.promoCode && PROMOS[state.promoCode]) {
      els.promoFeedback.className = "promo-feedback ok";
      els.promoFeedback.textContent = PROMOS[state.promoCode].label;
      els.promoFeedback.classList.remove("hidden");
    }
  }

  function updateCartQty(productId, newQty) {
    if (newQty <= 0) {
      delete state.cart[productId];
    } else {
      state.cart[productId] = newQty;
    }
    saveState();
    renderProducts();
    renderCart();
  }

  function openCartDrawer() {
    els.cartBackdrop.classList.remove("hidden");
    els.cartDrawer.classList.add("open");
    els.cartDrawer.setAttribute("aria-hidden", "false");
  }

  function closeCartDrawer() {
    els.cartBackdrop.classList.add("hidden");
    els.cartDrawer.classList.remove("open");
    els.cartDrawer.setAttribute("aria-hidden", "true");
  }

  function openProductModal(product) {
    els.productModalBody.innerHTML = "";

    const visual = document.createElement("div");
    visual.className = "modal-visual";
    visual.style.background = product.bg;
    visual.textContent = product.emoji;

    const details = document.createElement("div");
    details.className = "modal-details";

    if (product.badge) {
      const badge = document.createElement("span");
      badge.className = `product-badge badge-${product.badge.type}`;
      badge.style.position = "static";
      badge.textContent = product.badge.text;
      details.appendChild(badge);
    }

    const title = document.createElement("h2");
    title.id = "modalProductTitle";
    title.textContent = product.name;

    const meta = document.createElement("div");
    meta.className = "product-unit";
    meta.style.margin = "0";
    meta.textContent = `${product.unit} · ★ ${product.rating.toFixed(1)}`;

    const desc = document.createElement("p");
    desc.className = "modal-desc";
    desc.textContent = product.description;

    const facts = document.createElement("div");
    facts.className = "modal-facts";
    facts.innerHTML = `
      <div><strong>Farm / Source:</strong> ${product.origin}</div>
      <div><strong>Storage Tip:</strong> ${product.storage}</div>
    `;

    const actionRow = document.createElement("div");
    actionRow.className = "product-footer";
    const price = document.createElement("span");
    price.className = "price-current";
    price.style.fontSize = "1.35rem";
    price.textContent = formatMoney(product.price);

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "btn btn-primary";
    addBtn.textContent = "Add to Basket";
    addBtn.addEventListener("click", () => {
      const current = state.cart[product.id] || 0;
      updateCartQty(product.id, current + 1);
      showToast(`Added ${product.name} to basket`);
      closeProductModal();
    });

    actionRow.append(price, addBtn);
    details.append(title, meta, desc, facts, actionRow);
    els.productModalBody.append(visual, details);

    els.productModalBackdrop.classList.remove("hidden");
  }

  function closeProductModal() {
    els.productModalBackdrop.classList.add("hidden");
  }

  function openCheckoutModal() {
    const { itemCount, total } = computeCartTotals();
    if (itemCount === 0) return;

    closeCartDrawer();
    els.checkoutSlotLabel.textContent = state.deliverySlot;
    els.checkoutTotalAmount.textContent = formatMoney(total);
    els.checkoutFormView.classList.remove("hidden");
    els.checkoutSuccessView.classList.add("hidden");
    els.checkoutBackdrop.classList.remove("hidden");
  }

  function closeCheckoutModal() {
    els.checkoutBackdrop.classList.add("hidden");
  }

  function bindEvents() {
    els.searchInput.addEventListener("input", (e) => {
      state.search = e.target.value;
      els.clearSearchBtn.classList.toggle("hidden", state.search.length === 0);
      renderProducts();
    });

    els.clearSearchBtn.addEventListener("click", () => {
      state.search = "";
      els.searchInput.value = "";
      els.clearSearchBtn.classList.add("hidden");
      renderProducts();
      els.searchInput.focus();
    });

    els.sortSelect.addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderProducts();
    });

    els.deliverySlotSelect.addEventListener("change", (e) => {
      state.deliverySlot = e.target.value;
      saveState();
      showToast(`Delivery set to ${state.deliverySlot}`);
    });

    els.filterDealsBtn.addEventListener("click", () => {
      state.category = "deals";
      renderCategories();
      renderProducts();
      document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
    });

    els.resetFiltersBtn.addEventListener("click", () => {
      state.category = "all";
      state.search = "";
      state.sort = "featured";
      els.searchInput.value = "";
      els.sortSelect.value = "featured";
      els.clearSearchBtn.classList.add("hidden");
      renderCategories();
      renderProducts();
    });

    els.openCartBtn.addEventListener("click", openCartDrawer);
    els.closeCartBtn.addEventListener("click", closeCartDrawer);
    els.cartBackdrop.addEventListener("click", closeCartDrawer);

    els.promoForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const code = els.promoInput.value.trim().toUpperCase();
      if (!code) return;

      if (PROMOS[code]) {
        state.promoCode = code;
        saveState();
        els.promoInput.value = "";
        renderCart();
      } else {
        els.promoFeedback.className = "promo-feedback err";
        els.promoFeedback.textContent = "Invalid code. Try FRESH15 or FREESHIP.";
        els.promoFeedback.classList.remove("hidden");
      }
    });

    els.checkoutBtn.addEventListener("click", openCheckoutModal);
    els.closeCheckoutModal.addEventListener("click", closeCheckoutModal);
    els.checkoutBackdrop.addEventListener("click", (e) => {
      if (e.target === els.checkoutBackdrop) closeCheckoutModal();
    });

    els.closeProductModal.addEventListener("click", closeProductModal);
    els.productModalBackdrop.addEventListener("click", (e) => {
      if (e.target === els.productModalBackdrop) closeProductModal();
    });

    els.checkoutForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const orderNum = Math.floor(1000 + Math.random() * 9000);
      els.confirmedOrderId.textContent = `#FC-${orderNum}`;
      els.confirmedSlot.textContent = state.deliverySlot;
      els.checkoutFormView.classList.add("hidden");
      els.checkoutSuccessView.classList.remove("hidden");

      // Reset cart after order placement
      state.cart = {};
      state.promoCode = null;
      els.promoFeedback.classList.add("hidden");
      saveState();
      renderProducts();
      renderCart();
    });

    els.continueShoppingBtn.addEventListener("click", () => {
      closeCheckoutModal();
      els.checkoutForm.reset();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeCartDrawer();
        closeProductModal();
        closeCheckoutModal();
      }
    });
  }

  // Initialize
  loadState();
  bindEvents();
  renderCategories();
  renderProducts();
  renderCart();
})();
