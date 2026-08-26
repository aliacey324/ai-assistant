const API_URL = 'https://www.googleapis.com/books/v1/volumes';

const CATEGORIES = {
  all:      { label: '추천 도서',    query: '베스트셀러' },
  fiction:  { label: '소설',         query: 'subject:fiction' },
  self:     { label: '자기계발',     query: '자기계발' },
  business: { label: '경제/경영',    query: '경제 경영' },
  science:  { label: 'IT/과학',      query: 'subject:computer science' },
  history:  { label: '역사',         query: 'subject:history' },
  travel:   { label: '여행',         query: '여행 에세이' },
  essay:    { label: '에세이',       query: '에세이' }
};

const state = {
  books: [],
  cart: new Map(),
  currentId: 'all',
  currentQuery: ''
};

const els = {
  bookGrid: document.getElementById('bookGrid'),
  loading: document.getElementById('loading'),
  emptyState: document.getElementById('emptyState'),
  resultTitle: document.getElementById('resultTitle'),
  resultCount: document.getElementById('resultCount'),
  searchInput: document.getElementById('searchInput'),
  searchForm: document.getElementById('searchForm'),
  categoryNav: document.getElementById('categoryNav'),
  cartBtn: document.getElementById('cartBtn'),
  cartBadge: document.getElementById('cartBadge'),
  cartDrawer: document.getElementById('cartDrawer'),
  cartOverlay: document.getElementById('cartOverlay'),
  cartItems: document.getElementById('cartItems'),
  cartEmpty: document.getElementById('cartEmpty'),
  cartTotal: document.getElementById('cartTotal'),
  closeCartBtn: document.getElementById('closeCartBtn'),
  checkoutBtn: document.getElementById('checkoutBtn'),
  detailModal: document.getElementById('detailModal'),
  detailContent: document.getElementById('detailContent'),
  checkoutModal: document.getElementById('checkoutModal'),
  checkoutSummary: document.getElementById('checkoutSummary'),
  checkoutForm: document.getElementById('checkoutForm'),
  closeCheckoutBtn: document.getElementById('closeCheckoutBtn'),
  successModal: document.getElementById('successModal'),
  successOkBtn: document.getElementById('successOkBtn'),
  toast: document.getElementById('toast'),
  brandBtn: document.getElementById('brandBtn')
};

let toastTimer = null;

init();

function init() {
  loadCart();
  bindEvents();
  fetchBooks(CATEGORIES.all.query, CATEGORIES.all.label);
}

function bindEvents() {
  els.searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = els.searchInput.value.trim();
    if (q) search(q);
  });

  document.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      els.searchInput.value = chip.dataset.q;
      search(chip.dataset.q);
    });
  });

  els.categoryNav.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      els.categoryNav.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const id = btn.dataset.id;
      state.currentId = id;
      const cat = CATEGORIES[id];
      fetchBooks(cat.query, cat.label);
    });
  });

  els.cartBtn.addEventListener('click', openCart);
  els.closeCartBtn.addEventListener('click', closeCart);
  els.cartOverlay.addEventListener('click', closeCart);

  els.checkoutBtn.addEventListener('click', openCheckout);
  els.closeCheckoutBtn.addEventListener('click', () => els.checkoutModal.classList.add('hidden'));
  els.checkoutModal.addEventListener('click', (e) => {
    if (e.target === els.checkoutModal) els.checkoutModal.classList.add('hidden');
  });

  els.checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    completeOrder();
  });

  els.successOkBtn.addEventListener('click', () => {
    els.successModal.classList.add('hidden');
  });

  els.detailModal.addEventListener('click', (e) => {
    if (e.target === els.detailModal) els.detailModal.classList.add('hidden');
  });

  els.brandBtn.addEventListener('click', (e) => {
    e.preventDefault();
    els.searchInput.value = '';
    els.categoryNav.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    document.querySelector('.cat-btn[data-id="all"]').classList.add('active');
    state.currentId = 'all';
    fetchBooks(CATEGORIES.all.query, CATEGORIES.all.label);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

async function fetchBooks(query, label) {
  state.books = [];
  els.loading.classList.remove('hidden');
  els.emptyState.classList.add('hidden');
  els.bookGrid.innerHTML = '';
  els.resultTitle.textContent = label;
  els.resultCount.textContent = '';

  try {
    const url = `${API_URL}?q=${encodeURIComponent(query)}&maxResults=40&country=KR&orderBy=relevance`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('API error');
    const data = await res.json();
    state.books = (data.items || []).map(mapItem);
    renderBooks();
  } catch (err) {
    els.bookGrid.innerHTML = '';
    els.resultCount.textContent = '도서를 불러오는 데 실패했습니다.';
  } finally {
    els.loading.classList.add('hidden');
  }
}

function search(q) {
  fetchBooks(q, `'${q}' 검색 결과`);
  els.categoryNav.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  state.currentId = 'all';
}

function mapItem(item) {
  const v = item.volumeInfo || {};
  const s = item.saleInfo || {};
  let price = null;
  if (s.retailPrice && s.retailPrice.amount) price = s.retailPrice;
  else if (s.listPrice && s.listPrice.amount) price = s.listPrice;

  let thumb = null;
  if (v.imageLinks && (v.imageLinks.thumbnail || v.imageLinks.smallThumbnail)) {
    thumb = (v.imageLinks.thumbnail || v.imageLinks.smallThumbnail).replace(/^http:/, 'https:');
  }

  const desc = (v.description || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

  return {
    id: item.id,
    title: v.title || '제목 없음',
    authors: (v.authors || []).join(', ') || '저자 미상',
    description: desc,
    thumbnail: thumb,
    category: (v.categories && v.categories[0]) || '',
    rating: v.averageRating || 0,
    ratingsCount: v.ratingsCount || 0,
    pageCount: v.pageCount || 0,
    publisher: v.publisher || '',
    publishedDate: v.publishedDate || '',
    infoLink: v.infoLink || '',
    buyLink: s.buyLink || v.infoLink || '',
    saleability: s.saleability || 'NOT_FOR_SALE',
    price,
    currency: price ? price.currencyCode : 'KRW'
  };
}

function renderBooks() {
  els.loading.classList.add('hidden');
  els.resultCount.textContent = `${state.books.length}권`;

  if (!state.books.length) {
    els.emptyState.classList.remove('hidden');
    els.bookGrid.innerHTML = '';
    return;
  }

  els.emptyState.classList.add('hidden');
  els.bookGrid.innerHTML = state.books.map(bookCardHTML).join('');
  els.bookGrid.querySelectorAll('.add-btn').forEach(btn => {
    btn.addEventListener('click', () => addToCart(state.books[btn.dataset.index]));
  });
  els.bookGrid.querySelectorAll('.book-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.add-btn') || e.target.closest('.buy-link')) return;
      openDetail(state.books[card.dataset.index]);
    });
  });
}

function bookCardHTML(book, index) {
  const cover = book.thumbnail
    ? `<img src="${book.thumbnail}" alt="${escapeHtml(book.title)}" loading="lazy">`
    : `<div class="cover-placeholder"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg></div>`;

  const priceHTML = book.price
    ? `<div class="book-price">${formatPrice(book)}</div>`
    : book.saleability === 'FREE'
      ? '<div class="book-price free">무료</div>'
      : '<div class="book-price">가격 정보 없음</div>';

  const buyHref = book.buyLink ? book.buyLink : '#';

  return `
    <div class="book-card" data-index="${index}">
      <div class="cover-wrap">
        ${cover}
        ${book.category ? `<span class="badge">${escapeHtml(book.category)}</span>` : ''}
      </div>
      <div class="book-info">
        <div class="book-title">${escapeHtml(book.title)}</div>
        <div class="book-author">${escapeHtml(book.authors)}</div>
        ${book.rating ? `<div class="book-rating"><span class="stars">${starsHTML(book.rating)}</span>${book.rating}</div>` : ''}
        ${priceHTML}
        <div class="book-actions">
          <button class="add-btn" data-index="${index}">장바구니</button>
          <a class="buy-link" href="${buyHref}" target="_blank" rel="noopener" title="구매/상세">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M7 17 17 7M7 7h10v10"/>
            </svg>
          </a>
        </div>
      </div>
    </div>`;
}

function openDetail(book) {
  const cover = book.thumbnail
    ? `<img src="${book.thumbnail}" alt="${escapeHtml(book.title)}">`
    : `<div class="placeholder"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg></div>`;

  const priceHTML = book.price
    ? `<div class="detail-price">${formatPrice(book)}</div>`
    : book.saleability === 'FREE'
      ? '<div class="detail-price free">무료</div>'
      : '<div class="detail-price">가격 정보 없음</div>';

  const meta = [
    book.publisher && `출판사: ${escapeHtml(book.publisher)}`,
    book.publishedDate && `출간일: ${escapeHtml(book.publishedDate)}`,
    book.pageCount && `쪽수: ${book.pageCount}p`
  ].filter(Boolean).join(' ・ ');

  els.detailContent.innerHTML = `
    <div class="detail-layout">
      <div class="cover">${cover}</div>
      <div class="detail-info">
        ${book.category ? `<div class="cat">${escapeHtml(book.category)}</div>` : ''}
        <h3>${escapeHtml(book.title)}</h3>
        <div class="author">${escapeHtml(book.authors)}</div>
        ${book.rating ? `<div class="book-rating"><span class="stars">${starsHTML(book.rating)}</span>${book.rating} (${book.ratingsCount}명)</div>` : ''}
        ${meta ? `<div class="meta">${meta}</div>` : ''}
        ${book.description ? `<div class="desc">${escapeHtml(book.description)}</div>` : '<div class="desc">상세 설명이 없습니다.</div>'}
        ${priceHTML}
        <div class="detail-actions">
          <button class="add-btn" id="detailAddBtn">장바구니 담기</button>
          ${book.buyLink ? `<a class="buy-link-btn" href="${book.buyLink}" target="_blank" rel="noopener">구매하기</a>` : ''}
        </div>
      </div>
    </div>`;

  els.detailModal.classList.remove('hidden');
  document.getElementById('detailAddBtn').addEventListener('click', () => {
    addToCart(book);
    els.detailModal.classList.add('hidden');
  });
}

function starsHTML(rating) {
  const full = Math.round(rating);
  return '★'.repeat(full) + '☆'.repeat(5 - full);
}

function formatPrice(book) {
  const amount = book.price.amount;
  if (book.currency === 'KRW') return `${Math.round(amount).toLocaleString('ko-KR')}원`;
  return new Intl.NumberFormat('ko-KR', { style: 'currency', currency: book.currency }).format(amount);
}

/* ---------- Cart ---------- */

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem('chaekmoa_cart') || '[]');
    saved.forEach(({ book, qty }) => state.cart.set(book.id, { book, qty }));
  } catch (e) { /* ignore */ }
  updateCartUI();
}

function saveCart() {
  localStorage.setItem('chaekmoa_cart', JSON.stringify([...state.cart.values()]));
}

function addToCart(book) {
  const item = state.cart.get(book.id);
  if (item) item.qty += 1;
  else state.cart.set(book.id, { book, qty: 1 });
  saveCart();
  updateCartUI();
  showToast(`'${book.title}'를 장바구니에 담았습니다.`);
}

function changeQty(id, delta) {
  const item = state.cart.get(id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) state.cart.delete(id);
  saveCart();
  updateCartUI();
}

function removeFromCart(id) {
  state.cart.delete(id);
  saveCart();
  updateCartUI();
}

function cartTotal() {
  let total = 0;
  state.cart.forEach(({ book, qty }) => {
    if (book.price) total += book.price.amount * qty;
  });
  return total;
}

function cartCount() {
  let count = 0;
  state.cart.forEach(({ qty }) => { count += qty; });
  return count;
}

function updateCartUI() {
  const count = cartCount();
  els.cartBadge.textContent = count;
  els.cartBadge.classList.toggle('hidden', count === 0);

  els.cartItems.innerHTML = '';
  state.cart.forEach(({ book, qty }) => {
    const img = book.thumbnail
      ? `<img src="${book.thumbnail}" alt="">`
      : '<img src="" alt="" style="background:linear-gradient(135deg,#eef2ff,#f5f3ff)">';
    const price = book.price ? formatPrice(book) : '가격 정보 없음';
    els.cartItems.insertAdjacentHTML('beforeend', `
      <div class="cart-item" data-id="${book.id}">
        ${img}
        <div class="cart-item-info">
          <span class="t">${escapeHtml(book.title)}</span>
          <span class="p">${price}</span>
          <div class="qty-row">
            <button class="qty-btn" data-act="minus">-</button>
            <span class="q">${qty}</span>
            <button class="qty-btn" data-act="plus">+</button>
            <button class="remove-btn" data-act="remove">삭제</button>
          </div>
        </div>
      </div>`);
  });

  els.cartEmpty.classList.toggle('hidden', count > 0);

  els.cartItems.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.closest('.cart-item').dataset.id;
      changeQty(id, btn.dataset.act === 'plus' ? 1 : -1);
    });
  });
  els.cartItems.querySelectorAll('.remove-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      removeFromCart(btn.closest('.cart-item').dataset.id);
    });
  });

  els.cartTotal.textContent = cartTotal().toLocaleString('ko-KR') + '원';
}

function openCart() {
  els.cartDrawer.classList.remove('closed');
  els.cartOverlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  els.cartDrawer.classList.add('closed');
  els.cartOverlay.classList.add('hidden');
  document.body.style.overflow = '';
}

/* ---------- Checkout ---------- */

function openCheckout() {
  if (!cartCount()) {
    showToast('장바구니가 비어 있습니다.');
    return;
  }
  closeCart();
  els.checkoutSummary.innerHTML = '';
  state.cart.forEach(({ book, qty }) => {
    const price = book.price ? `${formatPrice(book)} × ${qty}` : '가격 정보 없음';
    els.checkoutSummary.insertAdjacentHTML('beforeend', `
      <div class="row"><span>${escapeHtml(book.title)}</span><span>${price}</span></div>`);
  });
  els.checkoutSummary.insertAdjacentHTML('beforeend', `
    <div class="row total"><span>총 결제 금액</span><span>${cartTotal().toLocaleString('ko-KR')}원</span></div>`);
  els.checkoutModal.classList.remove('hidden');
  els.coName.focus();
}

function completeOrder() {
  state.cart.clear();
  saveCart();
  updateCartUI();
  els.checkoutModal.classList.add('hidden');
  els.checkoutForm.reset();
  els.successModal.classList.remove('hidden');
}

/* ---------- UI helpers ---------- */

function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove('show'), 2400);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
