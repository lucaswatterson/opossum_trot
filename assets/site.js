(() => {
  'use strict';
  const themeButton = document.querySelector('.theme-toggle');
  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const next = theme === 'dark' ? 'light' : 'dark';
    themeButton.setAttribute('aria-label', `Switch to ${next} mode`);
    themeButton.title = `Switch to ${next} mode`;
    themeButton.querySelector('[data-theme-label]').textContent = next === 'dark' ? 'Dark' : 'Light';
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#17251c' : '#263c2c';
  }
  applyTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
  themeButton.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(theme);
    try { localStorage.setItem('opossum-trot-theme', theme); } catch { /* Switching still works on this page. */ }
  });
  window.addEventListener('storage', event => {
    if (event.key === 'opossum-trot-theme') applyTheme(event.newValue === 'dark' ? 'dark' : 'light');
  });
  const products = {
    chestnut: {name: 'Chestnut', latin: 'Castanea spp.', price: 28},
    persimmon: {name: 'Persimmon', latin: 'Diospyros spp.', price: 32},
    pawpaw: {name: 'Pawpaw', latin: 'Asimina triloba', price: 35},
    mimosa: {name: 'Mimosa', latin: 'Albizia julibrissin', price: 24},
    'american-black-elderberry': {name: 'American Black Elderberry', latin: 'Sambucus canadensis', price: 22}
  };
  const base = new URL('../', document.currentScript.src);
  const key = 'opossum-trot-preview-bag-v1';
  const money = value => new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD'}).format(value);
  let cart = {};
  try {
    const saved = JSON.parse(localStorage.getItem(key) || '{}');
    for (const id of Object.keys(products)) {
      if (saved && Number.isInteger(saved[id]) && saved[id] > 0) cart[id] = Math.min(saved[id], 20);
    }
  } catch { /* A fresh bag also works when browser storage is unavailable. */ }
  function save() {
    try { localStorage.setItem(key, JSON.stringify(cart)); } catch { /* Keep the current page functional. */ }
    updateCount();
  }
  function updateCount() {
    const count = Object.values(cart).reduce((total, n) => total + n, 0);
    document.querySelectorAll('[data-cart-count]').forEach(el => {el.textContent = count;});
    document.querySelectorAll('.bag-link').forEach(el => {
      el.setAttribute('aria-label', `Shopping bag, ${count} ${count === 1 ? 'item' : 'items'}`);
    });
  }
  let toastTimer;
  function announce(text) {
    const toast = document.querySelector('.toast');
    toast.textContent = text;
    toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('visible'), 4000);
  }
  const menu = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#navigation');
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.title = open ? 'Close menu' : 'Open menu';
    navigation.classList.toggle('open', open);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      menu.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-label', 'Open menu');
      menu.title = 'Open menu';
      navigation.classList.remove('open');
      menu.focus();
    }
  });
  document.querySelectorAll('.add-form').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const id = form.dataset.product;
      const quantity = Number(new FormData(form).get('quantity'));
      if (!products[id] || !Number.isInteger(quantity) || quantity < 1 || quantity > 20) return;
      const old = cart[id] || 0;
      cart[id] = Math.min(20, old + quantity);
      save();
      announce(cart[id] === old ? 'Your preview bag already has the maximum of 20 for this plant.' : `${products[id].name} added to your preview bag.`);
    });
  });
  const cartItems = document.querySelector('#cart-items');
  function renderCart() {
    if (!cartItems) return;
    const entries = Object.entries(cart);
    if (!entries.length) {
      cartItems.innerHTML = `<div class="empty-bag"><h2>Find your planting.</h2><p>Your bag is empty. Explore the plants, or reach out for help finding the right selection for your needs.</p><a class="button" href="${new URL('./#collections', base).href}">Explore the collections</a></div>`;
    } else {
      cartItems.innerHTML = entries.map(([id, quantity]) => {
        const p = products[id];
        return `<article class="cart-item"><a href="${new URL(`plants/${id}/`, base).href}" tabindex="-1" aria-hidden="true"><img src="${new URL(`assets/images/${id}.svg`, base).href}" alt=""></a><div><h2><a href="${new URL(`plants/${id}/`, base).href}">${p.name}</a></h2><p class="botanical-name">${p.latin}</p><p>${money(p.price)} each · Sample price</p><button class="remove" data-remove="${id}" aria-label="Remove ${p.name}">Remove</button></div><div><label for="cart-${id}">Quantity</label><input id="cart-${id}" data-quantity="${id}" type="number" min="1" max="20" value="${quantity}"></div></article>`;
      }).join('');
    }
    document.querySelector('[data-cart-total]').textContent = money(entries.reduce((sum, [id, qty]) => sum + products[id].price * qty, 0));
  }
  if (cartItems) {
    cartItems.addEventListener('click', event => {
      const button = event.target.closest('[data-remove]');
      if (!button) return;
      const id = button.dataset.remove;
      delete cart[id]; save(); renderCart();
      const next = cartItems.querySelector('button, a:not([tabindex="-1"])');
      if (next) next.focus();
      announce(`${products[id].name} removed from your bag.`);
    });
    const updateQuantity = event => {
      const input = event.target.closest('[data-quantity]');
      if (!input) return;
      const id = input.dataset.quantity;
      const quantity = Number(input.value);
      if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
        if (event.type === 'change') { input.value = cart[id]; announce('Choose a quantity from 1 to 20.'); }
        return;
      }
      cart[id] = quantity; save();
      document.querySelector('[data-cart-total]').textContent = money(Object.entries(cart).reduce((sum, [item, qty]) => sum + products[item].price * qty, 0));
      if (event.type === 'change') announce('Bag updated.');
    };
    cartItems.addEventListener('input', updateQuantity);
    cartItems.addEventListener('change', updateQuantity);
  }
  updateCount(); renderCart();
})();
