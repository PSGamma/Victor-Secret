(() => {
  'use strict';

  const FREE_SHIPPING_HUF = 30000;
  const EUR_RATE = 400;

  const PRODUCTS = [
    {
      id: 'vs-modal-boxer-3pack',
      title: 'Victor Secret Boxer 3 pack',
      brand: 'Micro-Modal',
      category: 'boxers',
      tag: 'BESTSELLER',
      tagType: 'gold',
      image: 'assets/boxer pack 3.png',
      darkStage: false,
      featuredOrder: 1,
      releaseRank: 12,
      inStockFast: true,
      description:
        'Három darabos osztrák micro-modal férfi boxer szett (Obsidian, Slate, Midnight Navy) arany szövésű, nem pöndörödő VICTOR SECRET derékpánttal.',
      sizes: [
        { label: 'S', price: 16990, stock: 6, fast: true },
        { label: 'M', price: 16990, stock: 10, fast: true },
        { label: 'L', price: 16990, stock: 8, fast: true },
        { label: 'XL', price: 16990, stock: 5, fast: true },
        { label: 'XXL', price: 17990, stock: 3, fast: true }
      ]
    },
    {
      id: 'vs-pro-tech-boxer',
      title: 'Victor Secret Boxer',
      brand: 'Aero Sport',
      category: 'boxers',
      tag: 'ÚJ DROP',
      tagType: 'hot',
      image: 'assets/boxer1.png',
      darkStage: false,
      featuredOrder: 2,
      releaseRank: 11,
      inStockFast: true,
      description:
        'Légáteresztő oldalsó mesh panelek, izzadságelvezető technikai szál és crimson varrások edzéshez és aktív mindennapokra.',
      sizes: [
        { label: 'S', price: 7990, stock: 5, fast: true },
        { label: 'M', price: 7990, stock: 8, fast: true },
        { label: 'L', price: 7990, stock: 6, fast: true },
        { label: 'XL', price: 8490, stock: 4, fast: true }
      ]
    },
    {
      id: 'vs-classic-fecske-3pack',
      title: 'Victor Secret Classic Fecske 3-Pack',
      brand: 'Pima Cotton',
      category: 'briefs',
      tag: '3 DB-OS CSOMAG',
      tagType: 'gold',
      image: 'assets/fecskepack3.png',
      darkStage: false,
      featuredOrder: 3,
      releaseRank: 10,
      inStockFast: true,
      description:
        'Klasszikus szabású férfi fecske 3-as csomag (Fehér, Szürke, Fekete) fésült Pima pamutból, ergonómikus tartással és szőtt VICTOR SECRET gumírozással.',
      sizes: [
        { label: 'S', price: 13990, stock: 5, fast: true },
        { label: 'M', price: 13990, stock: 9, fast: true },
        { label: 'L', price: 13990, stock: 7, fast: true },
        { label: 'XL', price: 13990, stock: 4, fast: true },
        { label: 'XXL', price: 14990, stock: 2, fast: false }
      ]
    },
    {
      id: 'vs-noir-silk-fecske',
      title: 'Victor Secret Fecske',
      brand: 'Micro-Modal',
      category: 'briefs',
      tag: 'LIMITED',
      tagType: 'hot',
      image: 'assets/fecske.png',
      darkStage: false,
      featuredOrder: 4,
      releaseRank: 9,
      inStockFast: true,
      description:
        'Alacsony derekú, selymes tapintású fekete férfi fecske metál-arany VICTOR SECRET pánttal és varrásmentes hátrésszel.',
      sizes: [
        { label: 'S', price: 6990, stock: 4, fast: true },
        { label: 'M', price: 6990, stock: 7, fast: true },
        { label: 'L', price: 6990, stock: 6, fast: true },
        { label: 'XL', price: 7490, stock: 3, fast: true }
      ]
    },
    {
      id: 'vs-crew-socks-3pack',
      title: 'Victor Secret Zokni',
      brand: 'VS Archive',
      category: 'socks',
      tag: 'SNEAKER FIT',
      tagType: 'gold',
      image: 'assets/zokni.png',
      darkStage: false,
      featuredOrder: 5,
      releaseRank: 13,
      inStockFast: true,
      description:
        'Vastagabb talppárnázású, bordázott magasszárú crew zokni  (Fehér) hímzett VS logóval.',
      sizes: [
        { label: '35-38', price: 8990, stock: 12, fast: true },
        { label: '39–42', price: 8990, stock: 12, fast: true },
        { label: '43–46', price: 8990, stock: 14, fast: true }
      ]
    },
    {
      id: 'vs-pima-tank-2pack',
      title: 'Victor Secret Tank ',
      brand: 'Pima Cotton',
      category: 'apparel',
      tag: 'ALAPDARAB',
      tagType: 'default',
      image: 'assets/atleta.png',
      darkStage: false,
      featuredOrder: 6,
      releaseRank: 8,
      inStockFast: true,
      description:
        'Két darabos testhezálló férfi atléta csomag (Fekete + Fehér) 220 GSM bordázott Pima pamutból, tökéletes ing alá vagy edzéshez.',
      sizes: [
        { label: 'S', price: 14990, stock: 4, fast: true },
        { label: 'M', price: 14990, stock: 7, fast: true },
        { label: 'L', price: 14990, stock: 6, fast: true },
        { label: 'XL', price: 15990, stock: 3, fast: true }
      ]
    },
    {
      id: 'vs-waffle-robe',
      title: 'Victor Secret Póló',
      brand: 'VS Archive',
      category: 'apparel',
      tag: 'VIP LOUNGE',
      tagType: 'hot',
      image: 'assets/polo.png',
      darkStage: false,
      featuredOrder: 7,
      releaseRank: 7,
      inStockFast: false,
      description:
        'Nehéz szövésű fekete férfi waffle köntös arany szatén szegéllyel és hímzett VS mellkasi címerrel.',
      sizes: [
        { label: 'S / M', price: 28990, stock: 3, fast: true },
        { label: 'L / XL', price: 28990, stock: 2, fast: false }
      ]
    },

    {
      id: 'vs-öv',
      title: 'Victor Secret Öv',
      brand: 'Aero Sport',
      category: 'Öv',
      tag: 'ÚJ DROP',
      tagType: 'hot',
      image: 'assets/öv.png',
      darkStage: false,
      featuredOrder: 2,
      releaseRank: 11,
      inStockFast: true,
      description:
        'Elegáns fekete öv, exkluzív VS monogrammintával és aranyszínű logócsattal. A modern luxus és az időtlen férfias stílus találkozása, amely minden szettet magasabb szintre emel.',
      sizes: [
        { label: 'ONE SIZE 130cm', price: 9890, stock: 7, fast: true },
      ]
    },

    {
      id: 'vs-mens-signature-box',
      title: "Victor Secret Men's Signature Box",
      brand: 'Secret Box',
      category: 'giftbox',
      tag: '+25% ÉRTÉK',
      tagType: 'gold',
      image: 'assets/box.png',
      darkStage: true,
      featuredOrder: 8,
      releaseRank: 14,
      inStockFast: true,
      description:
        'Ikonikus csíkos, arany logós férfi díszdoboz válogatott micro-modal boxerekkel, fecskékkel és bordázott crew zoknikkal.',
      sizes: [
        { label: 'S / 39–42', price: 29990, stock: 4, fast: true },
        { label: 'M / 43–46', price: 29990, stock: 6, fast: true },
        { label: 'L / 43–46', price: 29990, stock: 5, fast: true },
        { label: 'XL / 43–46', price: 29990, stock: 3, fast: true }
      ]
    }
  ];

  const BOX_TIERS = {
    essential: { name: 'ESSENTIAL PACK', price: 19990 },
    archive: { name: 'ARCHIVE PRO BOX', price: 34990 },
    vip: { name: 'DIAMOND VIP BOX', price: 59990 }
  };

  const state = {
    currency: localStorage.getItem('vs_currency') || 'HUF',
    category: 'all',
    search: '',
    brand: 'all',
    size: 'all',
    sort: 'featured',
    inStockOnly: false,
    wishlist: JSON.parse(localStorage.getItem('vs_mens_wishlist') || '[]'),
    cart: JSON.parse(localStorage.getItem('vs_mens_cart') || '[]'),
    promoCode: localStorage.getItem('vs_promo') || '',
    selectedTier: 'essential',
    activeModalProductId: null,
    activeModalSizeIndex: 0
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function formatPrice(huf) {
    if (state.currency === 'EUR') {
      const eur = Math.round(huf / EUR_RATE);
      return `€${eur.toLocaleString('en-US')}`;
    }
    return `${Math.round(huf).toLocaleString('hu-HU')} Ft`;
  }

  function showToast(msg) {
    const container = $('#toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = msg;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'all 0.2s ease';
      setTimeout(() => toast.remove(), 220);
    }, 2800);
  }

  function saveState() {
    localStorage.setItem('vs_currency', state.currency);
    localStorage.setItem('vs_mens_wishlist', JSON.stringify(state.wishlist));
    localStorage.setItem('vs_mens_cart', JSON.stringify(state.cart));
    localStorage.setItem('vs_promo', state.promoCode);
  }

  function getMinPrice(product) {
    return Math.min(...product.sizes.map((s) => s.price));
  }

  function getFilteredProducts() {
    const query = state.search.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (state.category === 'wishlist') {
        if (!state.wishlist.includes(p.id)) return false;
      } else if (state.category !== 'all' && p.category !== state.category) {
        return false;
      }

      if (state.brand !== 'all' && p.brand !== state.brand) return false;

      if (state.size !== 'all') {
        const hasSize = p.sizes.some(
          (s) => s.label === state.size || s.label.split(/[\s/]+/).includes(state.size)
        );
        if (!hasSize) return false;
      }

      if (state.inStockOnly && !p.inStockFast) return false;

      if (query) {
        const hay = `${p.title} ${p.brand} ${p.category} ${p.description}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    if (state.sort === 'price-asc') {
      list.sort((a, b) => getMinPrice(a) - getMinPrice(b));
    } else if (state.sort === 'price-desc') {
      list.sort((a, b) => getMinPrice(b) - getMinPrice(a));
    } else if (state.sort === 'newest') {
      list.sort((a, b) => b.releaseRank - a.releaseRank);
    } else {
      list.sort((a, b) => a.featuredOrder - b.featuredOrder);
    }

    return list;
  }

  function renderCatalog() {
    const grid = $('#productGrid');
    const items = getFilteredProducts();
    $('#resultsCount').textContent = `${items.length} termék megjelenítve`;

    if (!items.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3>Nincs találat a megadott szűrőkre</h3>
          <p style="margin:8px 0 16px;">Próbáld meg törölni a keresést vagy válts másik kategóriára.</p>
          <button class="btn btn-gold" id="resetFiltersBtn">Szűrők visszaállítása</button>
        </div>
      `;
      const resetBtn = $('#resetFiltersBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          state.category = 'all';
          state.brand = 'all';
          state.size = 'all';
          state.search = '';
          state.inStockOnly = false;
          $('#searchInput').value = '';
          $('#brandFilter').value = 'all';
          $('#sizeFilter').value = 'all';
          $('#inStockOnly').checked = false;
          syncCategoryTabs();
          renderCatalog();
        });
      }
      return;
    }

    grid.innerHTML = items
      .map((p) => {
        const minPrice = getMinPrice(p);
        const isWished = state.wishlist.includes(p.id);
        const badgeCls = p.tagType === 'hot' ? 'hot' : p.tagType === 'gold' ? 'gold' : '';
        const previewSizes = p.sizes.slice(0, 4).map((s) => `<span>${s.label}</span>`).join('');
        const extraSizes = p.sizes.length > 4 ? `<span>+${p.sizes.length - 4}</span>` : '';

        return `
          <article class="product-card" data-id="${p.id}">
            <div class="pc-media ${p.darkStage ? 'dark-stage' : ''}" data-open="${p.id}">
              <img src="${p.image}" alt="${p.title}" loading="lazy" />
              <span class="pc-badge ${badgeCls}">${p.tag}</span>
              <button type="button" class="pc-wish ${isWished ? 'active' : ''}" data-wish="${p.id}" aria-label="Kedvenc">${isWished ? '♥' : '♡'}</button>
            </div>
            <div class="pc-body">
              <div class="pc-brand-row">
                <span>${p.brand}</span>
                <span class="pc-stock-dot">${p.inStockFast ? '● Azonnal raktáron' : '○ 3-5 nap'}</span>
              </div>
              <h3 class="pc-title" data-open="${p.id}">${p.title}</h3>
              <div class="pc-sizes-preview">${previewSizes}${extraSizes}</div>
              <div class="pc-footer">
                <div class="pc-price">
                  <small>Elérhető ártól</small>
                  <strong>${formatPrice(minPrice)}</strong>
                </div>
                <button type="button" class="pc-btn" data-open="${p.id}">Méretválasztás</button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function syncCategoryTabs() {
    $$('.cat-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.category === state.category);
    });
  }

  function toggleWishlist(productId) {
    const idx = state.wishlist.indexOf(productId);
    if (idx === -1) {
      state.wishlist.push(productId);
      showToast('Hozzáadva a kedvencekhez ♥');
    } else {
      state.wishlist.splice(idx, 1);
      showToast('Eltávolítva a kedvencekből');
    }
    saveState();
    updateCounters();
    renderCatalog();
    if (state.activeModalProductId === productId) {
      $('#pmWishlistBtn').classList.toggle('active', state.wishlist.includes(productId));
    }
  }

  function openProductModal(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    state.activeModalProductId = productId;
    state.activeModalSizeIndex = 0;

    $('#pmImg').src = product.image;
    $('#pmImg').alt = product.title;
    $('#pmBrand').textContent = product.brand;
    $('#pmTag').textContent = product.tag;
    $('#pmTitle').textContent = product.title;
    $('#pmDesc').textContent = product.description;
    $('#pmWishlistBtn').classList.toggle('active', state.wishlist.includes(product.id));

    renderModalSizes(product);
    $('#productModalBackdrop').classList.add('open');
    $('#productModalBackdrop').setAttribute('aria-hidden', 'false');
  }

  function renderModalSizes(product) {
    const grid = $('#pmSizesGrid');
    grid.innerHTML = product.sizes
      .map((s, idx) => `
        <button type="button" class="size-btn ${idx === state.activeModalSizeIndex ? 'active' : ''}" data-size-idx="${idx}">
          <strong>${s.label}</strong>
          <span>${formatPrice(s.price)}</span>
        </button>
      `)
      .join('');

    const activeSize = product.sizes[state.activeModalSizeIndex];
    $('#pmPrice').textContent = formatPrice(activeSize.price);
    $('#pmEta').textContent = activeSize.fast
      ? `● Raktáron (${activeSize.stock} db) • 24h futár`
      : `○ Partner raktár (${activeSize.stock} db) • 3–5 nap`;
  }

  function closeProductModal() {
    $('#productModalBackdrop').classList.remove('open');
    $('#productModalBackdrop').setAttribute('aria-hidden', 'true');
  }

  function addToCart(item) {
    const existing = state.cart.find((c) => c.key === item.key);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ ...item, qty: 1 });
    }
    saveState();
    updateCounters();
    renderCart();
    openCart();
    showToast(`${item.title} (${item.size}) kosárba került!`);
  }

  function getCartMetrics() {
    const subtotal = state.cart.reduce((sum, item) => sum + item.priceHuf * item.qty, 0);
    const discount = state.promoCode === 'VICTOR10' ? Math.round(subtotal * 0.1) : 0;
    const afterDiscount = Math.max(0, subtotal - discount);
    const shipping = afterDiscount === 0 || afterDiscount >= FREE_SHIPPING_HUF ? 0 : 1290;
    const total = afterDiscount + shipping;
    return { subtotal, discount, afterDiscount, shipping, total };
  }

  function renderCart() {
    const listEl = $('#cartItemsList');
    const totalQty = state.cart.reduce((sum, i) => sum + i.qty, 0);
    $('#cartHeaderCount').textContent = `${totalQty} termék`;

    if (!state.cart.length) {
      listEl.innerHTML = `
        <div class="empty-state" style="padding:36px 16px;">
          <h4>A kosarad még üres</h4>
          <p style="font-size:0.84rem; margin-top:6px;">Válogass a boxerek, fecskék, zoknik vagy Secret Men's Boxok közül!</p>
        </div>
      `;
    } else {
      listEl.innerHTML = state.cart
        .map((item) => `
          <div class="cart-item" data-key="${item.key}">
            <img src="${item.image}" alt="${item.title}" />
            <div class="ci-info">
              <h4>${item.title}</h4>
              <div class="ci-meta">Méret: ${item.size}</div>
              <div class="ci-bottom">
                <div class="qty-ctrl">
                  <button type="button" data-qty-delta="-1" data-key="${item.key}">−</button>
                  <span>${item.qty}</span>
                  <button type="button" data-qty-delta="1" data-key="${item.key}">+</button>
                </div>
                <strong>${formatPrice(item.priceHuf * item.qty)}</strong>
                <button type="button" class="ci-remove" data-remove="${item.key}">Törlés</button>
              </div>
            </div>
          </div>
        `)
        .join('');
    }

    const { subtotal, discount, afterDiscount, shipping, total } = getCartMetrics();
    const remaining = Math.max(0, FREE_SHIPPING_HUF - afterDiscount);
    const pct = Math.min(100, (afterDiscount / FREE_SHIPPING_HUF) * 100);

    $('#shippingProgressFill').style.width = `${pct}%`;
    $('#shippingProgressText').textContent =
      remaining === 0 && afterDiscount > 0
        ? '✓ Jogosult vagy az INGYENES szállításra!'
        : `Még ${formatPrice(remaining)} az ingyenes szállításhoz`;

    $('#cartSubtotal').textContent = formatPrice(subtotal);
    $('#cartDiscountRow').classList.toggle('hidden', discount === 0);
    $('#cartDiscount').textContent = `-${formatPrice(discount)}`;
    $('#cartShipping').textContent = shipping === 0 ? 'Ingyenes' : formatPrice(shipping);
    $('#cartTotal').textContent = formatPrice(total);
    $('#openCheckoutBtn').disabled = state.cart.length === 0;
  }

  function updateCounters() {
    const totalQty = state.cart.reduce((sum, i) => sum + i.qty, 0);
    $('#cartCount').textContent = totalQty;
    $('#wishlistCount').textContent = state.wishlist.length;
  }

  function openCart() {
    renderCart();
    $('#cartBackdrop').classList.add('open');
    $('#cartBackdrop').setAttribute('aria-hidden', 'false');
  }

  function closeCart() {
    $('#cartBackdrop').classList.remove('open');
    $('#cartBackdrop').setAttribute('aria-hidden', 'true');
  }

  function updateMysteryDisplay() {
    const tier = BOX_TIERS[state.selectedTier];
    $('#mbCtaPrice').textContent = formatPrice(tier.price);
    $$('.tier-price').forEach((el) => {
      el.textContent = formatPrice(Number(el.dataset.huf));
    });
  }

  function computeCheckoutTotal() {
    const { afterDiscount } = getCartMetrics();
    const delivery = $('#coDelivery').value;
    const payment = $('#coPayment').value;
    let deliveryFee = 0;
    if (afterDiscount < FREE_SHIPPING_HUF) {
      if (delivery === 'foxpost') deliveryFee = 1290;
      else if (delivery === 'gls') deliveryFee = 1890;
    }
    const codFee = payment === 'cod' ? 490 : 0;
    return afterDiscount + deliveryFee + codFee;
  }

  function startDropCountdown() {
    let totalSecs = 2 * 86400 + 14 * 3600 + 38 * 60 + 19;
    const tick = () => {
      if (totalSecs <= 0) totalSecs = 3 * 86400;
      const d = Math.floor(totalSecs / 86400);
      const h = Math.floor((totalSecs % 86400) / 3600);
      const m = Math.floor((totalSecs % 3600) / 60);
      const s = totalSecs % 60;
      $('#cdDays').textContent = String(d).padStart(2, '0');
      $('#cdHours').textContent = String(h).padStart(2, '0');
      $('#cdMins').textContent = String(m).padStart(2, '0');
      $('#cdSecs').textContent = String(s).padStart(2, '0');
      totalSecs -= 1;
    };
    tick();
    setInterval(tick, 1000);
  }

  function bindEvents() {
    $('#mobileMenuBtn').addEventListener('click', () => {
      const mobileNav = $('#mobileNav');
      const isOpen = mobileNav.classList.toggle('open');
      $('#mobileMenuBtn').setAttribute('aria-expanded', String(isOpen));
      $('#mobileMenuBtn').setAttribute('aria-label', isOpen ? 'Menü bezárása' : 'Menü megnyitása');
    });

    $$('[data-nav-cat]').forEach((link) => {
      link.addEventListener('click', () => {
        state.category = link.dataset.navCat;
        syncCategoryTabs();
        renderCatalog();
        $('#mobileNav').classList.remove('open');
        $('#mobileMenuBtn').setAttribute('aria-expanded', 'false');
        $('#mobileMenuBtn').setAttribute('aria-label', 'Menü megnyitása');
      });
    });

    $$('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        $('#mobileNav').classList.remove('open');
        $('#mobileMenuBtn').setAttribute('aria-expanded', 'false');
        $('#mobileMenuBtn').setAttribute('aria-label', 'Menü megnyitása');
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        $('#mobileNav').classList.remove('open');
        $('#mobileMenuBtn').setAttribute('aria-expanded', 'false');
        $('#mobileMenuBtn').setAttribute('aria-label', 'Menü megnyitása');
      }
    });

    $('#openSearchFocus').addEventListener('click', () => {
      $('#catalog').scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => $('#searchInput').focus(), 350);
    });

    $('#currencyToggle').addEventListener('click', () => {
      state.currency = state.currency === 'HUF' ? 'EUR' : 'HUF';
      $('#currencyLabel').textContent = state.currency;
      saveState();
      renderCatalog();
      renderCart();
      updateMysteryDisplay();
      if ($('#productModalBackdrop').classList.contains('open')) {
        const prod = PRODUCTS.find((p) => p.id === state.activeModalProductId);
        if (prod) renderModalSizes(prod);
      }
      showToast(`Pénznem átállítva: ${state.currency}`);
    });

    $('#wishlistFilterBtn').addEventListener('click', () => {
      state.category = state.category === 'wishlist' ? 'all' : 'wishlist';
      syncCategoryTabs();
      renderCatalog();
      $('#catalog').scrollIntoView({ behavior: 'smooth' });
    });

    $$('.cat-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.category = tab.dataset.category;
        syncCategoryTabs();
        renderCatalog();
      });
    });

    $('#searchInput').addEventListener('input', (e) => {
      state.search = e.target.value;
      renderCatalog();
    });
    $('#brandFilter').addEventListener('change', (e) => {
      state.brand = e.target.value;
      renderCatalog();
    });
    $('#sizeFilter').addEventListener('change', (e) => {
      state.size = e.target.value;
      renderCatalog();
    });
    $('#sortSelect').addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderCatalog();
    });
    $('#inStockOnly').addEventListener('change', (e) => {
      state.inStockOnly = e.target.checked;
      renderCatalog();
    });

    $('#productGrid').addEventListener('click', (e) => {
      const wishBtn = e.target.closest('[data-wish]');
      if (wishBtn) {
        e.stopPropagation();
        toggleWishlist(wishBtn.dataset.wish);
        return;
      }
      const openTarget = e.target.closest('[data-open]');
      if (openTarget) {
        openProductModal(openTarget.dataset.open);
      }
    });

    $('#closeProductModal').addEventListener('click', closeProductModal);
    $('#productModalBackdrop').addEventListener('click', (e) => {
      if (e.target === $('#productModalBackdrop')) closeProductModal();
    });

    $('#pmSizesGrid').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-size-idx]');
      if (!btn) return;
      state.activeModalSizeIndex = Number(btn.dataset.sizeIdx);
      const prod = PRODUCTS.find((p) => p.id === state.activeModalProductId);
      if (prod) renderModalSizes(prod);
    });

    $('#pmWishlistBtn').addEventListener('click', () => {
      if (state.activeModalProductId) toggleWishlist(state.activeModalProductId);
    });

    $('#pmAddCartBtn').addEventListener('click', () => {
      const prod = PRODUCTS.find((p) => p.id === state.activeModalProductId);
      if (!prod) return;
      const sizeObj = prod.sizes[state.activeModalSizeIndex];
      addToCart({
        key: `${prod.id}__${sizeObj.label}`,
        id: prod.id,
        title: prod.title,
        size: sizeObj.label,
        priceHuf: sizeObj.price,
        image: prod.image
      });
      closeProductModal();
    });

    $('#mysteryTiers').addEventListener('click', (e) => {
      const card = e.target.closest('[data-tier]');
      if (!card) return;
      state.selectedTier = card.dataset.tier;
      $$('.tier-card').forEach((c) => c.classList.toggle('active', c.dataset.tier === state.selectedTier));
      updateMysteryDisplay();
    });

    $('#addMysteryBoxBtn').addEventListener('click', () => {
      const tier = BOX_TIERS[state.selectedTier];
      const uwSize = $('#mbUnderwearSize').value;
      const sockSize = $('#mbSockSize').value;
      const stylePref = $('#mbStyle').value;
      const sizeLabel = `${uwSize} / Zokni: ${sockSize} (${stylePref})`;
      addToCart({
        key: `mb_${state.selectedTier}__${sizeLabel}`,
        id: `mb-${state.selectedTier}`,
        title: `Victor Secret — ${tier.name}`,
        size: sizeLabel,
        priceHuf: tier.price,
        image: 'assets/mens-secret-box.svg'
      });
    });

    $('#openCartBtn').addEventListener('click', openCart);
    $('#closeCartBtn').addEventListener('click', closeCart);
    $('#cartBackdrop').addEventListener('click', (e) => {
      if (e.target === $('#cartBackdrop')) closeCart();
    });

    $('#cartItemsList').addEventListener('click', (e) => {
      const qtyBtn = e.target.closest('[data-qty-delta]');
      if (qtyBtn) {
        const key = qtyBtn.dataset.key;
        const delta = Number(qtyBtn.dataset.qtyDelta);
        const item = state.cart.find((i) => i.key === key);
        if (!item) return;
        item.qty += delta;
        if (item.qty <= 0) {
          state.cart = state.cart.filter((i) => i.key !== key);
        }
        saveState();
        updateCounters();
        renderCart();
        return;
      }

      const rmBtn = e.target.closest('[data-remove]');
      if (rmBtn) {
        state.cart = state.cart.filter((i) => i.key !== rmBtn.dataset.remove);
        saveState();
        updateCounters();
        renderCart();
      }
    });

    if (state.promoCode) {
      $('#promoInput').value = state.promoCode;
      $('#promoStatus').textContent = '✓ VICTOR10 (-10%) aktív!';
    }
    $('#applyPromoBtn').addEventListener('click', () => {
      const code = $('#promoInput').value.trim().toUpperCase();
      if (code === 'VICTOR10') {
        state.promoCode = code;
        $('#promoStatus').textContent = '✓ VICTOR10 (-10%) sikeresen aktiválva!';
        showToast('10% kupon aktiválva!');
      } else {
        state.promoCode = '';
        $('#promoStatus').textContent = 'Érvénytelen kuponkód (próbáld: VICTOR10)';
      }
      saveState();
      renderCart();
    });

    $('#openCheckoutBtn').addEventListener('click', () => {
      if (!state.cart.length) return;
      closeCart();
      $('#checkoutFormView').classList.remove('hidden');
      $('#checkoutSuccessView').classList.add('hidden');
      $('#coTotalPreview').textContent = formatPrice(computeCheckoutTotal());
      $('#checkoutBackdrop').classList.add('open');
      $('#checkoutBackdrop').setAttribute('aria-hidden', 'false');
    });

    const closeCheckout = () => {
      $('#checkoutBackdrop').classList.remove('open');
      $('#checkoutBackdrop').setAttribute('aria-hidden', 'true');
    };

    $('#closeCheckoutModal').addEventListener('click', closeCheckout);
    $('#checkoutBackdrop').addEventListener('click', (e) => {
      if (e.target === $('#checkoutBackdrop')) closeCheckout();
    });
    $('#coDelivery').addEventListener('change', () => {
      $('#coTotalPreview').textContent = formatPrice(computeCheckoutTotal());
    });
    $('#coPayment').addEventListener('change', () => {
      $('#coTotalPreview').textContent = formatPrice(computeCheckoutTotal());
    });

    $('#checkoutForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const orderTotal = computeCheckoutTotal();
      const orderNum = `#VS-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      $('#receiptOrderId').textContent = orderNum;
      $('#receiptTotal').textContent = formatPrice(orderTotal);
      state.cart = [];
      state.promoCode = '';
      $('#promoInput').value = '';
      $('#promoStatus').textContent = '';
      saveState();
      updateCounters();
      renderCart();
      $('#checkoutFormView').classList.add('hidden');
      $('#checkoutSuccessView').classList.remove('hidden');
    });

    $('#finishOrderBtn').addEventListener('click', closeCheckout);

    $('#heroNotifyBtn').addEventListener('click', () => {
      showToast('Feliratkoztál a #VS-MEN-26 Obsidian Gold Pack drop értesítőre!');
    });

    $('#conciergeForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const pref = $('#conciergePref').value.trim();
      showToast(`Egyedi csomag kérés elküldve (${pref}) — hamarosan írunk!`);
      e.target.reset();
    });

    $('#vipForm').addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Üdv a Victor Listben! Kuponkódod: VICTOR10');
      e.target.reset();
    });
  }

  $('#currencyLabel').textContent = state.currency;
  updateCounters();
  updateMysteryDisplay();
  renderCatalog();
  renderCart();
  startDropCountdown();
  bindEvents();
})();
