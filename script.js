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

const FALLBACK_BOOKS = [
  { id: 'fb-1',  category: 'fiction', title: '파친코 1', authors: '이민진', price: 16000, rating: 4.6, ratingsCount: 520, publisher: '인플루엔셜', publishedDate: '2022-07-19', pageCount: 528, description: '일제강점기 조선에서 일본으로, 그리고 미국으로 떠나온 4대에 걸친 이민 가족의 이야기. 사랑과 역사, 생존의 파노라마.' },
  { id: 'fb-2',  category: 'fiction', title: '아몬드', authors: '손원평', price: 14000, rating: 4.5, ratingsCount: 480, publisher: '창비', publishedDate: '2017-03-31', pageCount: 256, description: '감정을 느끼지 못하는 소년 윤재가 세상과 마주하며 성장하는 이야기.' },
  { id: 'fb-3',  category: 'fiction', title: '82년생 김지영', authors: '조남주', price: 13000, rating: 4.3, ratingsCount: 900, publisher: '민음사', publishedDate: '2016-10-14', pageCount: 192, description: '1982년생 평범한 여성 김지영의 삶을 통해 우리 사회의 성차별을 돌아보게 하는 소설.' },
  { id: 'fb-4',  category: 'fiction', title: '불편한 편의점', authors: '김호연', price: 14000, rating: 4.5, ratingsCount: 700, publisher: '나무옆의자', publishedDate: '2021-04-20', pageCount: 272, description: '서울역 노숙인 독고가 편의점 야간 알바로 시작한 특별한 인연들. 따뜻한 웃음과 눈물의 이야기.' },
  { id: 'fb-5',  category: 'fiction', title: '소년이 온다', authors: '한강', price: 15000, rating: 4.7, ratingsCount: 610, publisher: '창비', publishedDate: '2014-05-19', pageCount: 216, description: '1980년 5월 광주. 죽음과 상처 속에서도 인간의 존엄을 지키려는 이들의 이야기.' },
  { id: 'fb-6',  category: 'fiction', title: '채식주의자', authors: '한강', price: 13000, rating: 4.4, ratingsCount: 550, publisher: '창비', publishedDate: '2007-10-30', pageCount: 248, description: '고기를 거부하며 시작된 영혜의 변화. 인간 내면의 폭력과 욕망을 그린 인터내셔널 부커상 수상작.' },
  { id: 'fb-7',  category: 'fiction', title: '미드나잇 라이브러리', authors: '매트 헤이그', price: 16000, rating: 4.4, ratingsCount: 380, publisher: '인플루엔셜', publishedDate: '2021-04-20', pageCount: 436, description: '삶을 후회하는 노라가 죽음과 삶 사이의 도서관에서 다른 선택을 한 삶들을 살아보는 판타지 소설.' },
  { id: 'fb-8',  category: 'fiction', title: '데미안', authors: '헤르만 헤세', price: 9000, rating: 4.3, ratingsCount: 1200, publisher: '민음사', publishedDate: '2016-01-27', pageCount: 208, description: '소년 싱클레어가 자아를 찾아가는 성장 과정을 그린 고전.' },
  { id: 'fb-9',  category: 'fiction', title: '인간 실격', authors: '다자이 오사무', price: 10000, rating: 4.2, ratingsCount: 800, publisher: '민음사', publishedDate: '2016-06-15', pageCount: 208, description: '인간의 조건을 견디지 못하는 한 남자의 자화상. 다자이 오사무의 대표작.' },
  { id: 'fb-10', category: 'fiction', title: '노인과 바다', authors: '어니스트 헤밍웨이', price: 9000, rating: 4.3, ratingsCount: 950, publisher: '민음사', publishedDate: '2012-02-21', pageCount: 160, description: '노인 산티아고와 거대한 청새치의 사투. 인간의 존엄과 인내를 그린 노벨문학상 수상작.' },
  { id: 'fb-11', category: 'self', title: '세이노의 가르침', authors: '세이노', price: 7200, rating: 4.8, ratingsCount: 1500, publisher: '데이원', publishedDate: '2023-03-02', pageCount: 256, description: '돈과 자산, 일과 삶에 대한 날카롭고 현실적인 조언을 담은 에세이.' },
  { id: 'fb-12', category: 'self', title: '아주 작은 습관의 힘', authors: '제임스 클리어', price: 16000, rating: 4.6, ratingsCount: 880, publisher: '비즈니스북스', publishedDate: '2019-02-26', pageCount: 328, description: '1%의 작은 변화가 인생을 바꾼다. 습관 설계의 과학적 원리를 담은 자기계발 베스트셀러.' },
  { id: 'fb-13', category: 'self', title: '미움받을 용기', authors: '기시미 이치로', price: 14000, rating: 4.5, ratingsCount: 1300, publisher: '인플루엔셜', publishedDate: '2014-11-17', pageCount: 288, description: '아들러 심리학을 바탕으로 한 청년과 철학자의 대화. 관계의 자유를 얻는 법.' },
  { id: 'fb-14', category: 'self', title: '생각하라 그리고 부자가 되어라', authors: '나폴레온 힐', price: 15000, rating: 4.4, ratingsCount: 1100, publisher: '반니', publishedDate: '2018-08-20', pageCount: 400, description: '성공의 13가지 원칙을 담은 고전. 자기계발서의 원조로 불리는 책.' },
  { id: 'fb-15', category: 'self', title: '그릿', authors: '앤절라 더크워스', price: 16000, rating: 4.3, ratingsCount: 600, publisher: '비즈니스북스', publishedDate: '2016-10-21', pageCount: 320, description: '재능보다 중요한 것은 열정과 끈기. 성공을 결정짓는 그릿의 힘을 파헤친 책.' },
  { id: 'fb-16', category: 'self', title: '성공하는 사람들의 7가지 습관', authors: '스티븐 코비', price: 17000, rating: 4.4, ratingsCount: 980, publisher: '김영사', publishedDate: '2018-04-05', pageCount: 528, description: '개인의 효과성을 높이는 7가지 습관. 전 세계가 사랑한 자기계발의 고전.' },
  { id: 'fb-17', category: 'self', title: '1cm 다이빙', authors: '태수, 은나', price: 15000, rating: 4.6, ratingsCount: 700, publisher: '아르테', publishedDate: '2020-05-04', pageCount: 296, description: '현재 삶에서 1cm만 더 다이빙해보라. 위로와 용기를 주는 에세이.' },
  { id: 'fb-18', category: 'business', title: '부자 아빠 가난한 아빠', authors: '로버트 기요사키', price: 14000, rating: 4.3, ratingsCount: 1500, publisher: '민음인', publishedDate: '2018-12-20', pageCount: 336, description: '부자들의 돈과 투자에 대한 사고방식을 배우는 재테크 고전.' },
  { id: 'fb-19', category: 'business', title: '트렌드 코리아 2024', authors: '김난도 외', price: 18000, rating: 4.2, ratingsCount: 500, publisher: '미래의창', publishedDate: '2023-10-05', pageCount: 384, description: '내년을 전망하는 10대 트렌드 키워드. 시장과 소비자를 이해하는 안내서.' },
  { id: 'fb-20', category: 'business', title: '넛지', authors: '리처드 탈러, 캐스 선스타인', price: 17000, rating: 4.3, ratingsCount: 600, publisher: '리더스북', publishedDate: '2018-03-05', pageCount: 400, description: '선택 설계를 통해 더 나은 결정을 유도하는 넛지의 힘. 노벨경제학상 수상작.' },
  { id: 'fb-21', category: 'business', title: '부의 추월차선', authors: '엠제이 드마코', price: 16000, rating: 4.5, ratingsCount: 550, publisher: '토네이도', publishedDate: '2018-05-10', pageCount: 368, description: '시간과 맞바꾸지 않는 부의 방정식. 경제적 자유를 위한 로드맵.' },
  { id: 'fb-22', category: 'business', title: '경제학 콘서트', authors: '팀 하포드', price: 15000, rating: 4.2, ratingsCount: 400, publisher: '웅진지식하우스', publishedDate: '2018-11-05', pageCount: 328, description: '일상 속에서 만나는 경제 원리. 재미있는 이야기로 배우는 경제학.' },
  { id: 'fb-23', category: 'business', title: '좋은 기업을 넘어 위대한 기업으로', authors: '짐 콜린스', price: 17000, rating: 4.3, ratingsCount: 450, publisher: '김영사', publishedDate: '2001-07-05', pageCount: 384, description: '우수 기업을 뛰어넘은 위대한 기업들의 공통점을 분석한 경영 고전.' },
  { id: 'fb-24', category: 'business', title: '처음부터 다시 읽는 주식투자 무작정 따라하기', authors: '윤재수', price: 18000, rating: 4.3, ratingsCount: 300, publisher: '길벗', publishedDate: '2022-06-01', pageCount: 496, description: '주식 투자 기초부터 실전까지. 초보 투자자를 위한 실전 가이드.' },
  { id: 'fb-25', category: 'science', title: '사피엔스', authors: '유발 하라리', price: 22000, rating: 4.7, ratingsCount: 1400, publisher: '김영사', publishedDate: '2015-11-24', pageCount: 636, description: '호모 사피엔스의 역사를 통해 인간과 문명의 본질을 통찰한 세계적 베스트셀러.' },
  { id: 'fb-26', category: 'science', title: '코스모스', authors: '칼 세이건', price: 25000, rating: 4.8, ratingsCount: 1100, publisher: '사이언스북스', publishedDate: '2004-11-03', pageCount: 468, description: '우주의 기원과 인류의 운명을 아름답게 풀어낸 과학 고전.' },
  { id: 'fb-27', category: 'science', title: '이기적 유전자', authors: '리처드 도킨스', price: 20000, rating: 4.5, ratingsCount: 900, publisher: '을유문화사', publishedDate: '2010-11-25', pageCount: 536, description: '유전자의 눈으로 본 진화와 생명의 기원. 현대 진화생물학의 고전.' },
  { id: 'fb-28', category: 'science', title: '총, 균, 쇠', authors: '재레드 다이아몬드', price: 22000, rating: 4.6, ratingsCount: 1000, publisher: '문학사상', publishedDate: '2005-04-05', pageCount: 624, description: '문명의 차이는 환경과 지리에서 비롯됐다. 인류사의 큰 그림을 그리는 퓰리처상 수상작.' },
  { id: 'fb-29', category: 'science', title: '혼자 공부하는 파이썬', authors: '윤인성', price: 24000, rating: 4.6, ratingsCount: 800, publisher: '한빛미디어', publishedDate: '2022-06-01', pageCount: 648, description: '혼자서도 완벽하게 배울 수 있는 파이썬 입문서. 문법부터 실전 프로젝트까지.' },
  { id: 'fb-30', category: 'science', title: 'Do it! HTML+CSS+자바스크립트 웹 표준의 정석', authors: '고경희', price: 27000, rating: 4.5, ratingsCount: 750, publisher: '이지스퍼블리싱', publishedDate: '2021-01-04', pageCount: 640, description: '웹 개발의 기본기부터 반응형 웹까지. 초보자를 위한 입문서.' },
  { id: 'fb-31', category: 'history', title: '설민석의 조선왕조실록', authors: '설민석', price: 17000, rating: 4.6, ratingsCount: 900, publisher: '세계사', publishedDate: '2016-01-25', pageCount: 416, description: '재미있고 쉽게 풀어낸 조선 500년 역사 이야기.' },
  { id: 'fb-32', category: 'history', title: '역사의 쓸모', authors: '최태성', price: 16000, rating: 4.6, ratingsCount: 850, publisher: '다산초당', publishedDate: '2019-06-10', pageCount: 332, description: '역사에서 배우는 삶의 지혜. 무려 100만 유튜버 최태성 선생님의 역사 에세이.' },
  { id: 'fb-33', category: 'history', title: '나의 문화유산답사기', authors: '유홍준', price: 15000, rating: 4.5, ratingsCount: 700, publisher: '창비', publishedDate: '2011-04-25', pageCount: 368, description: '우리 문화유산을 찾아가는 답사 여행. 국민 문화 답사기로 사랑받는 책.' },
  { id: 'fb-34', category: 'history', title: '삼국지 1', authors: '나관중', price: 13000, rating: 4.5, ratingsCount: 800, publisher: '민음사', publishedDate: '2003-03-25', pageCount: 368, description: '중국 삼국 시대의 영웅들이 펼치는 치열한 경쟁과 지략의 고전.' },
  { id: 'fb-35', category: 'history', title: '만화로 보는 세계사', authors: '이원복', price: 18000, rating: 4.4, ratingsCount: 600, publisher: '김영사', publishedDate: '2005-11-01', pageCount: 400, description: '만화로 재미있게 풀어낸 세계사 입문서.' },
  { id: 'fb-36', category: 'history', title: '역사란 무엇인가', authors: '에드워드 카', price: 13000, rating: 4.3, ratingsCount: 400, publisher: '까치', publishedDate: '2015-01-15', pageCount: 272, description: '역사의 의미와 역사학의 본질을 탐구한 서양 사학의 고전.' },
  { id: 'fb-37', category: 'travel', title: '여행의 이유', authors: '김영하', price: 15000, rating: 4.6, ratingsCount: 850, publisher: '문학동네', publishedDate: '2019-04-22', pageCount: 216, description: '소설가 김영하가 전하는 여행과 삶에 대한 통찰. 여행지보다 우리 마음을 담은 에세이.' },
  { id: 'fb-38', category: 'travel', title: '유럽 도시 기행 1', authors: '유시민', price: 18000, rating: 4.6, ratingsCount: 750, publisher: '생각의길', publishedDate: '2019-03-11', pageCount: 336, description: '유럽의 도시와 역사와 예술을 함께 읽는 지식 여행 에세이.' },
  { id: 'fb-39', category: 'travel', title: '바람의 딸, 걸어서 지구 세 바퀴', authors: '한비야', price: 16000, rating: 4.5, ratingsCount: 650, publisher: '중앙books', publishedDate: '2010-04-20', pageCount: 320, description: '어디에도 답이 없어도 길을 나선다. 세계를 걸어서 횡단한 한비야의 여행기.' },
  { id: 'fb-40', category: 'travel', title: '스페인, 너는 자유다', authors: '장강명', price: 16000, rating: 4.4, ratingsCount: 500, publisher: '새움', publishedDate: '2018-05-15', pageCount: 308, description: '길 위에서 되찾은 자유와 삶의 의미. 스페인을 걷는 동안의 기록.' },
  { id: 'fb-41', category: 'travel', title: '여행의 기술', authors: '알랭 드 보통', price: 14000, rating: 4.3, ratingsCount: 450, publisher: '이레', publishedDate: '2005-07-10', pageCount: 288, description: '여행이 주는 진정한 의미와 행복에 대해 생각하게 하는 에세이.' },
  { id: 'fb-42', category: 'essay', title: '나는 나로 살기로 했다', authors: '김수현', price: 14000, rating: 4.5, ratingsCount: 1000, publisher: '마음의숲', publishedDate: '2016-11-30', pageCount: 288, description: '타인에게 휘둘리지 않고 나답게 사는 법에 대한 따뜻한 위로와 조언.' },
  { id: 'fb-43', category: 'essay', title: '죽고 싶지만 떡볶이는 먹고 싶어', authors: '백세희', price: 14000, rating: 4.4, ratingsCount: 900, publisher: '흔', publishedDate: '2018-06-20', pageCount: 224, description: '우울증과 불안을 겪는 한 여성이 정신과 의사와 나눈 대화를 담은 에세이.' },
  { id: 'fb-44', category: 'essay', title: '지적 대화를 위한 넓고 얕은 지식', authors: '채사장', price: 17000, rating: 4.4, ratingsCount: 950, publisher: '웨일북', publishedDate: '2015-09-15', pageCount: 320, description: '역사, 경제, 정치, 사회, 윤리. 인문학의 핵심 개념을 쉽게 훑는 책.' },
  { id: 'fb-45', category: 'essay', title: '물고기는 존재하지 않는다', authors: '룰루 밀러', price: 17000, rating: 4.5, ratingsCount: 600, publisher: '곰출판', publishedDate: '2021-07-05', pageCount: 368, description: '한 과학자의 집착을 따라가며 만난 이 세상 질서와 아름다움에 관한 이야기.' },
  { id: 'fb-46', category: 'essay', title: '사랑의 기술', authors: '에리히 프롬', price: 14000, rating: 4.4, ratingsCount: 700, publisher: '문예출판사', publishedDate: '2001-06-20', pageCount: 224, description: '사랑은 느낌이 아니라 기술이다. 성숙한 사랑의 본질을 탐구한 고전.' }
];

const state = {
  books: [],
  cart: new Map(),
  currentId: 'all',
  currentQuery: '',
  searchTerm: ''
};

const els = {
  bookGrid: document.getElementById('bookGrid'),
  loading: document.getElementById('loading'),
  emptyState: document.getElementById('emptyState'),
  resultTitle: document.getElementById('resultTitle'),
  resultCount: document.getElementById('resultCount'),
  notice: document.getElementById('notice'),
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
      state.searchTerm = '';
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
    state.searchTerm = '';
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
    if (!state.books.length) throw new Error('empty result');
    els.notice.classList.add('hidden');
    renderBooks();
  } catch (err) {
    useFallback(label);
  } finally {
    els.loading.classList.add('hidden');
  }
}

function useFallback(label) {
  const toBook = fb => {
    const q = encodeURIComponent(`${fb.title} ${fb.authors} 책`);
    return {
      id: fb.id,
      title: fb.title,
      authors: fb.authors,
      description: fb.description,
      thumbnail: null,
      category: CATEGORIES[fb.category].label,
      rating: fb.rating,
      ratingsCount: fb.ratingsCount,
      pageCount: fb.pageCount,
      publisher: fb.publisher,
      publishedDate: fb.publishedDate,
      infoLink: `https://www.google.com/search?q=${q}`,
      buyLink: `https://www.google.com/search?q=${q}`,
      saleability: 'FOR_SALE',
      price: { amount: fb.price, currencyCode: 'KRW' },
      currency: 'KRW'
    };
  };

  let list = FALLBACK_BOOKS;
  if (state.searchTerm) {
    const term = state.searchTerm.toLowerCase();
    list = list.filter(fb =>
      fb.title.toLowerCase().includes(term) ||
      fb.authors.toLowerCase().includes(term) ||
      CATEGORIES[fb.category].label.toLowerCase().includes(term)
    );
  }
  if (state.currentId !== 'all') {
    list = list.filter(fb => fb.category === state.currentId);
  }

  state.books = list.map(toBook);
  if (!state.books.length) state.books = FALLBACK_BOOKS.map(toBook);

  els.notice.textContent = 'Google Books 연결에 실패하여 기본 도서 목록을 표시합니다.';
  els.notice.classList.remove('hidden');
  renderBooks();
}

function search(q) {
  state.searchTerm = q;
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
    : `<div class="cover-placeholder"><span class="cover-title">${escapeHtml(book.title)}</span></div>`;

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
    : `<div class="placeholder"><span class="cover-title">${escapeHtml(book.title)}</span></div>`;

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
