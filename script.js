/* ================= 명리사주 - 사주 분석 ================= */

/* ---------- 기본 테이블 ---------- */
const GAN = ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계'];
const GAN_ELEM = ['목', '목', '화', '화', '토', '토', '금', '금', '수', '수'];
const GAN_POLAR = ['양', '음', '양', '음', '양', '음', '양', '음', '양', '음'];

const ZHI = ['자', '축', '인', '묘', '진', '사', '오', '미', '신', '유', '술', '해'];
const ZHI_ELEM = ['수', '토', '목', '목', '토', '화', '화', '토', '금', '금', '토', '수'];
const ZHI_POLAR = ['양', '음', '양', '음', '양', '음', '양', '음', '양', '음', '양', '음'];
const ZHI_ANIMAL = ['쥐', '소', '호랑이', '토끼', '용', '뱀', '말', '양', '원숭이', '닭', '개', '돼지'];
const ZHI_HIDDEN = ['계', '기', '갑', '을', '무', '병', '정', '기', '경', '신', '무', '임'];

const ELEMS = ['목', '화', '토', '금', '수'];
const ELEM_HAN = { 목: '木', 화: '火', 토: '土', 금: '金', 수: '水' };
const ELEM_COLOR = { 목: '#2e7d32', 화: '#d84315', 토: '#8d6e63', 금: '#455a64', 수: '#1565c0' };

const ELEM_INFO = {
  목: { keyword: '성장 · 계획 · 창의', direction: '동쪽', color: '초록', number: '3, 8', season: '봄', desc: '나무처럼 위로 뻗어가는 성장과 계획의 기운. 창의성과 진취심을 상징합니다.' },
  화: { keyword: '열정 · 명예 · 표현', direction: '남쪽', color: '빨강', number: '2, 7', season: '여름', desc: '불처럼 타오르는 열정과 표현의 기운. 명예와 활동성을 상징합니다.' },
  토: { keyword: '안정 · 신뢰 · 현실', direction: '중앙·남서', color: '노랑·갈색', number: '5, 0', season: '환절기', desc: '땅처럼 모든 것을 품는 안정과 신뢰의 기운. 현실 감각과 균형을 상징합니다.' },
  금: { keyword: '의리 · 결단 · 구조', direction: '서쪽·북서', color: '흰색·은색', number: '4, 9', season: '가을', desc: '쇠처럼 단단한 의리와 결단의 기운. 구조와 원칙을 상징합니다.' },
  수: { keyword: '지혜 · 유연 · 통찰', direction: '북쪽', color: '검정·파랑', number: '1, 6', season: '겨울', desc: '물처럼 흐르는 지혜와 유연함의 기운. 통찰과 적응력을 상징합니다.' }
};

const BODY_PART = {
  목: '간, 눈, 근육, 담',
  화: '심장, 혈액순환, 혈압',
  토: '위장, 소화기관, 비장',
  금: '폐, 호흡기, 피부, 대장',
  수: '신장, 방광, 귀, 생식기능'
};

/* ---------- 일간(일주) 프로필 ---------- */
const DAY_MASTER = {
  갑: {
    elem: '목',
    title: '큰 나무 · 교목',
    personality: '곧게 자라는 큰 나무처럼 강한 주관과 리더십, 정의감을 지녔습니다. 일이 커질수록 진가가 드러나며 새로운 길을 개척하는 데 타고난 재능이 있습니다. 사람을 이끄는 힘이 강하지만, 함께 성장하는 지혜도 함께 익히면 좋습니다.',
    strengths: ['강한 리더십과 추진력', '뚜렷한 주관과 정의감', '좌절에서 다시 일어나는 회복력', '큰 그림을 그리는 능력'],
    weaknesses: ['고집과 독단으로 주변을 피곤하게 함', '남의 말을 잘 듣지 않는 경향', '어려움을 혼자 감당하려 함']
  },
  을: {
    elem: '목',
    title: '덩굴 · 화초',
    personality: '부드러우면서도 끈기가 강한 성품입니다. 바람에 흔들려도 뿌리는 지키는 유연함으로 사람과 상황을 부드럽게 다스립니다. 세심한 배려와 공감 능력이 뛰어나며, 협상과 조율의 달인입니다.',
    strengths: ['높은 유연성과 적응력', '뛰어난 공감과 배려', '미적 감각과 협상력', '꾸준하고 은근한 끈기'],
    weaknesses: ['우유부단한 결정 장애', '남의 눈치를 지나치게 봄', '작은 일에 소심하게 반응']
  },
  병: {
    elem: '화',
    title: '태양',
    personality: '주변을 밝게 비추는 태양과 같은 존재입니다. 활력과 열정, 카리스마로 사람들을 이끌며, 어려운 순간에도 희망을 잃지 않는 낙천가입니다. 크고 당당한 마음으로 공공을 생각하는 성품입니다.',
    strengths: ['타고난 열정과 카리스마', '밝은 낙천성과 사교성', '어려움에도 굴하지 않는 정신력', '사람을 긍정적으로 이끄는 힘'],
    weaknesses: ['감정 기복이 심함', '충동적인 결정', '흥미가 자주 바뀌어 결과를 내지 못함']
  },
  정: {
    elem: '화',
    title: '촛불 · 등불',
    personality: '어둠 속에서도 차분히 밝혀주는 촛불 같은 성품입니다. 섬세하고 예리하며 집중력이 뛰어나고, 남의 마음을 알아채는 통찰력과 배려심을 지녔습니다. 조용하지만 강한 내적 에너지를 가졌습니다.',
    strengths: ['깊은 집중력과 섬세함', '예리한 통찰과 직감', '사려 깊은 배려심', '불같은 열정을 숨기고 참는 인내'],
    weaknesses: ['마음이 약하고 지나치게 걱정', '혼자 끙끙 앓는 스타일', '잔소리가 많을 수 있음']
  },
  무: {
    elem: '토',
    title: '큰 산',
    personality: '한번 자리 잡으면 쉽게 흔들리지 않는 큰 산과 같은 존재입니다. 믿음직하고 성실하며, 주변 사람들의 든든한 버팀목이 되어 줍니다. 큰 것을 포용하는 넓은 그릇을 가졌습니다.',
    strengths: ['높은 신뢰감과 책임감', '무게감 있는 성실함', '위기를 넘기는 안정감', '큰 덩어리를 다루는 넓은 포용력'],
    weaknesses: ['완고하고 고집스러움', '변화를 두려워함', '융통성이 부족함']
  },
  기: {
    elem: '토',
    title: '밭의 흙 · 옥토',
    personality: '무엇이든 잘 자라게 하는 옥토와 같은 성품입니다. 포용력과 배려가 깊고 현실 감각이 뛰어나며, 꼼꼼한 처리 능력으로 물 흐르듯 일을 해결합니다. 이로운 것을 골라내는 촉이 좋습니다.',
    strengths: ['깊은 포용력과 배려심', '꼼꼼하고 정확한 처리력', '현실 감각과 판단력', '성실함과 이로움을 고르는 촉'],
    weaknesses: ['소극적이고 결정을 미룸', '자신감이 부족해 주눅 듦', '지나치게 신중해 기회를 놓침']
  },
  경: {
    elem: '금',
    title: '강철 · 쇠',
    personality: '단단하고 강한 추진력의 소유자입니다. 의리와 결단력이 있고 규칙과 질서를 중시하며 공정한 판단을 잘 내립니다. 목표를 향해 거침없이 나아가는 강골입니다.',
    strengths: ['강한 추진력과 결단력', '지조 있는 의리', '공정하고 명확한 판단', '고난을 이겨내는 강인함'],
    weaknesses: ['직설적이고 거친 말투', '감정 표현이 서툼', '무뚝뚝해 오해를 사기도 함']
  },
  신: {
    elem: '금',
    title: '보석 · 귀금속',
    personality: '다듬을수록 빛나는 보석과 같은 존재입니다. 섬세한 감각과 품위, 예리한 판단력으로 세련된 매력을 발산합니다. 좋고 나쁨을 정확히 가리는 안목이 뛰어납니다.',
    strengths: ['섬세하고 세련된 감각', '예리한 판단과 안목', '품위와 격식 있는 처신', '한 가지를 완성하는 집중력'],
    weaknesses: ['까다롭고 완벽주의적', '지나치게 민감함', '사람을 선별하다 고립되기 쉬움']
  },
  임: {
    elem: '수',
    title: '큰 바다 · 강물',
    personality: '넓고 깊은 바다처럼 큰 기상과 지혜를 지닌 존재입니다. 어떤 형세에도 유연하게 적응하고, 물처럼 끊임없이 새로운 길을 찾습니다. 큰 규모의 일을 벌이기에 적합합니다.',
    strengths: ['큰 그릇의 지혜와 기상', '탁월한 적응력과 유연성', '거대한 흐름을 읽는 통찰', '개척과 도전을 두려워하지 않는 용기'],
    weaknesses: ['방임적이어서 마무리가 약함', '마음이 물처럼 자주 변함', '한곳에 집중하기 어려움']
  },
  계: {
    elem: '수',
    title: '이슬 · 빗물',
    personality: '맑은 이슬처럼 은은하고 섬세한 매력의 소유자입니다. 직관력이 뛰어나고 머리가 영리하며, 치밀한 계산력으로 조용히 승부를 내는 타입입니다. 보이지 않는 곳에서 세상을 이해합니다.',
    strengths: ['뛰어난 직관력과 영리함', '치밀하고 꼼꼼한 계산', '은은하고 차분한 매력', '혼자서도 기어코 해내는 집념'],
    weaknesses: ['남에게 의지하는 경향', '예민하고 감정적', '속마음을 잘 드러내지 않아 혼자 힘듦']
  }
};

/* ---------- 일지(배우자궁/내면) 프로필 ---------- */
const DAY_BRANCH = {
  자: { elem: '수', desc: '지혜롭고 영리한 내면을 가졌습니다. 총명하고 감각적인 배우자, 그리고 깊이 생각하는 성향이 강합니다.' },
  축: { elem: '토', desc: '성실하고 신중한 내면을 가졌습니다. 현실적이고 믿음직스러운 배우자를 두게 되며, 한 번 마음먹으면 끝까지 갑니다.' },
  인: { elem: '목', desc: '용기와 개척정신이 넘치는 내면을 가졌습니다. 주도적이고 적극적인 배우자를 만나게 되며, 변화를 즐깁니다.' },
  묘: { elem: '목', desc: '온화하고 감성적인 내면을 가졌습니다. 다정하고 세련된 배우자를 두게 되며, 조화와 평화를 중시합니다.' },
  진: { elem: '토', desc: '포용력과 리더십을 지닌 내면을 가졌습니다. 능력 있고 배포 큰 배우자를 만나게 되며, 큰 일을 벌일 기상이 있습니다.' },
  사: { elem: '화', desc: '열정과 영민함이 넘치는 내면을 가졌습니다. 활동적이고 유머 있는 배우자를 두게 되며, 빈틈이 없습니다.' },
  오: { elem: '화', desc: '명랑하고 충직한 내면을 가졌습니다. 따뜻하고 정이 많은 배우자를 만나게 되며, 마음이 뜨거운 사람입니다.' },
  미: { elem: '토', desc: '다정하고 이해심 많은 내면을 가졌습니다. 정이 많고 인내심 있는 배우자를 두게 되며, 배려의 힘이 큽니다.' },
  신: { elem: '금', desc: '명민하고 재치 있는 내면을 가졌습니다. 똑똑하고 변화무쌍한 배우자를 만나게 되며, 두뇌 회전이 빠릅니다.' },
  유: { elem: '금', desc: '예리하고 결단력 있는 내면을 가졌습니다. 완벽주의적이고 단정한 배우자를 두게 되며, 원칙을 중시합니다.' },
  술: { elem: '토', desc: '의리 있고 강인한 내면을 가졌습니다. 충실하고 믿음직한 배우자를 만나게 되며, 지킴이의 기질이 있습니다.' },
  해: { elem: '수', desc: '긍정적이고 낙천적인 내면을 가졌습니다. 부드럽고 재치 있는 배우자를 두게 되며, 생각이 깊고 넓습니다.' }
};

/* ---------- 십신 ---------- */
function shiShen(dmElem, dmPolar, elem, polar) {
  const rel = (ELEMS.indexOf(elem) - ELEMS.indexOf(dmElem) + 5) % 5;
  const same = dmPolar === polar;
  switch (rel) {
    case 0: return same ? '비견' : '겁재';
    case 1: return same ? '식신' : '상관';
    case 2: return same ? '편재' : '정재';
    case 3: return same ? '편관' : '정관';
    case 4: return same ? '편인' : '정인';
  }
}
function shiShenGroup(ss) {
  if (ss === '정관' || ss === '편관') return '관성';
  if (ss === '정재' || ss === '편재') return '재성';
  if (ss === '정인' || ss === '편인') return '인성';
  if (ss === '식신' || ss === '상관') return '식상';
  return '비겁';
}

/* ---------- 별자리 ---------- */
function zodiac(m, d) {
  const v = m * 100 + d;
  if (v >= 120 && v <= 218) return '물병자리';
  if (v >= 219 && v <= 320) return '물고기자리';
  if (v >= 321 && v <= 419) return '양자리';
  if (v >= 420 && v <= 520) return '황소자리';
  if (v >= 521 && v <= 621) return '쌍둥이자리';
  if (v >= 622 && v <= 722) return '게자리';
  if (v >= 723 && v <= 822) return '사자자리';
  if (v >= 823 && v <= 922) return '처녀자리';
  if (v >= 923 && v <= 1023) return '천칭자리';
  if (v >= 1024 && v <= 1122) return '전갈자리';
  if (v >= 1123 && v <= 1221) return '사수자리';
  return '염소자리';
}

/* ---------- 엘리먼트 참조 ---------- */
const $ = (id) => document.getElementById(id);

const els = {
  form: $('sajuForm'),
  name: $('name'),
  calToggle: $('calToggle'),
  year: $('year'),
  month: $('month'),
  day: $('day'),
  hour: $('hour'),
  minute: $('minute'),
  leap: $('leap'),
  leapRow: $('leapRow'),
  result: $('result'),
  subjectName: $('subjectName'),
  summarySub: $('summarySub'),
  chips: $('chips'),
  dmGan: $('dmGan'),
  dmZhi: $('dmZhi'),
  dmRing: $('dmRing'),
  sajuBoard: $('sajuBoard'),
  wuxingBars: $('wuxingBars'),
  wuxingNote: $('wuxingNote'),
  dayPillarName: $('dayPillarName'),
  dayMasterText: $('dayMasterText'),
  personalityText: $('personalityText'),
  weaknessText: $('weaknessText'),
  wealthText: $('wealthText'),
  healthText: $('healthText'),
  loveText: $('loveText'),
  strengthText: $('strengthText'),
  remedyGrid: $('remedyGrid'),
  remedyNote: $('remedyNote')
};

const YEAR_MIN = 1900;
const YEAR_MAX = 2100;

/* ---------- 폼 초기화 ---------- */
function fillSelect(sel, start, end, labelFn) {
  const opts = [];
  for (let i = start; i <= end; i++) opts.push(`<option value="${i}">${labelFn ? labelFn(i) : i}</option>`);
  sel.innerHTML = opts.join('');
}

function populateForm() {
  fillSelect(els.year, YEAR_MIN, YEAR_MAX);
  fillSelect(els.month, 1, 12, (i) => `${i}월`);
  fillSelect(els.hour, 0, 23, (i) => String(i).padStart(2, '0'));
  fillSelect(els.minute, 0, 59, (i) => String(i).padStart(2, '0'));

  const now = new Date();
  els.year.value = Math.min(now.getFullYear(), YEAR_MAX);
  els.month.value = now.getMonth() + 1;
  updateDaySelect(now.getDate());

  const saved = loadSaved();
  if (saved) {
    els.name.value = saved.name || '';
    setCal(saved.cal || 'solar');
    els.year.value = saved.year;
    els.month.value = saved.month;
    els.hour.value = saved.hour;
    els.minute.value = saved.minute;
    updateDaySelect(parseInt(saved.day, 10) || 1);
  }
}

function daysInMonth(y, m) {
  return new Date(y, m, 0).getDate();
}

function lunarMonthMaxDay(y, m, leap) {
  const lm = leap ? -m : m;
  for (let d = 30; d >= 28; d--) {
    try { Lunar.fromYmdHms(y, lm, d, 12, 0, 0); return d; } catch (e) {}
  }
  return 29;
}

function lunarHasLeap(y, m) {
  try { Lunar.fromYmdHms(y, -m, 1, 12, 0, 0); return true; } catch (e) { return false; }
}

function updateDaySelect(prefer) {
  const cal = currentCal();
  let max;
  if (cal === 'lunar') {
    max = lunarMonthMaxDay(+els.year.value, +els.month.value, els.leap.checked);
  } else {
    max = daysInMonth(+els.year.value, +els.month.value);
  }
  fillSelect(els.day, 1, max, (i) => `${i}일`);
  if (prefer && prefer <= max) els.day.value = prefer;
  else els.day.value = Math.min(1, max);
  updateLeapRow();
}

function updateLeapRow() {
  if (currentCal() !== 'lunar') { els.leapRow.classList.add('hidden'); els.leap.checked = false; return; }
  const m = +els.month.value;
  const has = lunarHasLeap(+els.year.value, m);
  els.leapRow.classList.toggle('hidden', !has);
  if (!has) els.leap.checked = false;
}

function currentCal() {
  return els.calToggle.querySelector('button.active').dataset.cal;
}

function setCal(cal) {
  els.calToggle.querySelectorAll('button').forEach(b => b.classList.toggle('active', b.dataset.cal === cal));
  updateDaySelect(els.day.value);
}

/* ---------- 저장 ---------- */
const STORE_KEY = 'myeongri_saju_form';
function saveInput() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({
      name: els.name.value, cal: currentCal(),
      year: els.year.value, month: els.month.value, day: els.day.value,
      hour: els.hour.value, minute: els.minute.value
    }));
  } catch (e) {}
}
function loadSaved() {
  try { return JSON.parse(localStorage.getItem(STORE_KEY)); } catch (e) { return null; }
}

/* ---------- 메인 분석 ---------- */
function buildSolar() {
  if (currentCal() === 'lunar') {
    const m = els.leap.checked ? -(+els.month.value) : +els.month.value;
    const lunar = Lunar.fromYmdHms(+els.year.value, m, +els.day.value, +els.hour.value, +els.minute.value, 0);
    return lunar.getSolar();
  }
  return Solar.fromYmdHms(+els.year.value, +els.month.value, +els.day.value, +els.hour.value, +els.minute.value, 0);
}

function analyze() {
  const solar = buildSolar();
  const lunar = solar.getLunar();

  const yearGanIdx = lunar.getYearGanIndexByLiChun();
  const yearZhiIdx = lunar.getYearZhiIndexByLiChun();
  const monthGanIdx = lunar.getMonthGanIndex();
  const monthZhiIdx = lunar.getMonthZhiIndex();
  const dayGanIdx = lunar.getDayGanIndexExact2();
  const dayZhiIdx = lunar.getDayZhiIndexExact2();
  const timeGanIdx = lunar.getTimeGanIndex();
  const timeZhiIdx = lunar.getTimeZhiIndex();

  const pillars = [
    { name: '시주', gan: timeGanIdx, zhi: timeZhiIdx },
    { name: '일주', gan: dayGanIdx, zhi: dayZhiIdx },
    { name: '월주', gan: monthGanIdx, zhi: monthZhiIdx },
    { name: '년주', gan: yearGanIdx, zhi: yearZhiIdx }
  ];

  const dmGanIdx = dayGanIdx;
  const dmElem = GAN_ELEM[dmGanIdx];
  const dmPolar = GAN_POLAR[dmGanIdx];
  const genElem = ELEMS[(ELEMS.indexOf(dmElem) + 4) % 5];
  const caiElem = ELEMS[(ELEMS.indexOf(dmElem) + 2) % 5];
  const guanElem = ELEMS[(ELEMS.indexOf(dmElem) + 3) % 5];

  const counts = { 목: 0, 화: 0, 토: 0, 금: 0, 수: 0 };
  const yinYang = { 양: 0, 음: 0 };
  pillars.forEach(p => {
    counts[GAN_ELEM[p.gan]]++;
    counts[ZHI_ELEM[p.zhi]]++;
    yinYang[GAN_POLAR[p.gan]]++;
    yinYang[ZHI_POLAR[p.zhi]]++;
  });

  const support = counts[dmElem] + counts[genElem];
  let strength;
  if (support >= 5) strength = '신강';
  else if (support <= 3) strength = '신약';
  else strength = '중화';

  const sorted = [...ELEMS].sort((a, b) => counts[b] - counts[a]);
  const strongest = sorted[0];
  const weakest = sorted.filter(e => counts[e] === counts[sorted[4]])[0];

  const age = new Date().getFullYear() - (+els.year.value) + 1;
  const animal = ZHI_ANIMAL[yearZhiIdx];
  const zc = zodiac(solar.getMonth(), solar.getDay());

  const lunarLabel = currentCal() === 'lunar'
    ? `${els.year.value}년 ${els.month.value}월 ${els.day.value}일${els.leap.checked ? '(윤달)' : ''}`
    : null;

  return {
    solar, lunar, pillars,
    dmGanIdx, dmElem, dmPolar, genElem, caiElem, guanElem,
    counts, yinYang, support, strength, strongest, weakest,
    animal, zc, age, lunarLabel,
    birthLabel: `${solar.getYear()}년 ${solar.getMonth()}월 ${solar.getDay()}일`
  };
}

/* ---------- 렌더링 ---------- */
function render(data) {
  const name = els.name.value.trim() || '당신';
  els.subjectName.textContent = name;
  els.result.hidden = false;

  renderRing(data);
  renderChips(data);
  renderBoard(data);
  renderWuxing(data);
  renderDayMaster(data);
  renderSections(data);
  renderRemedy(data);

  els.result.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderRing(data) {
  const dm = GAN[data.dmGanIdx] + ZHI[data.pillars[1].zhi];
  els.dmGan.textContent = GAN[data.dmGanIdx];
  els.dmZhi.textContent = ZHI[data.pillars[1].zhi];
  els.dmRing.style.boxShadow = `0 0 0 4px ${ELEM_COLOR[data.dmElem]}55, 0 8px 24px rgba(0,0,0,.25)`;
  const lunarNote = data.lunarLabel ? ` · 음력 ${data.lunarLabel}` : '';
  els.summarySub.textContent = `양력 ${data.birthLabel}${lunarNote} · 사주 ${dm} (${GAN[data.dmGanIdx]} ${data.dmElem})`;
}

function renderChips(data) {
  const chips = [
    `${data.animal}띠`,
    data.zc,
    `연 나이 ${data.age}세`,
    data.strength === '중화' ? '기운 중화' : `${data.strength} 사주`,
    `오행 ${data.strongest} 왕 · ${data.weakest} 약`
  ];
  els.chips.innerHTML = chips.map(c => `<span class="chip">${c}</span>`).join('');
}

function renderBoard(data) {
  const dm = data.dmElem;
  els.sajuBoard.innerHTML = data.pillars.map(p => {
    const gElem = GAN_ELEM[p.gan];
    const zElem = ZHI_ELEM[p.zhi];
    const ss = shiShen(dm, data.dmPolar, gElem, GAN_POLAR[p.gan]);
    const zss = shiShen(dm, data.dmPolar, ZHI_ELEM[p.zhi], ZHI_POLAR[p.zhi]);
    const highlight = p.name === '일주' ? ' highlight' : '';
    return `
      <div class="pillar${highlight}">
        <div class="p-name">${p.name}</div>
        <div class="p-zhi elem-${zElem}">${ZHI[p.zhi]}</div>
        <div class="p-gan elem-${gElem}">${GAN[p.gan]}</div>
        <span class="p-elem pill-${gElem}">${ELEM_HAN[gElem]} · ${GAN_POLAR[p.gan]}</span>
        <div class="p-shishen">${ss} · ${zss}</div>
        <div class="p-yinyang">지지 ${ELEM_HAN[zElem]} ${ZHI_POLAR[p.zhi]}</div>
      </div>`;
  }).join('');
}

function renderWuxing(data) {
  const max = Math.max(...ELEMS.map(e => data.counts[e]), 1);
  els.wuxingBars.innerHTML = ELEMS.map(e => {
    const c = data.counts[e];
    const pct = (c / 8) * 100;
    const note = c === 0 ? ' (부족)' : '';
    return `
      <div class="wuxing-row">
        <span class="w-label"><i class="w-dot" style="background:${ELEM_COLOR[e]}"></i>${e}</span>
        <div class="w-track"><div class="w-fill" style="width:${(c / max) * 100}%;background:${ELEM_COLOR[e]}"></div></div>
        <span class="w-count" style="color:${ELEM_COLOR[e]}">${c}${note}</span>
      </div>`;
  }).join('');

  const zero = ELEMS.filter(e => data.counts[e] === 0);
  let note;
  if (zero.length === 0) note = `오행이 골고루 갖춰진 균형 잡힌 사주입니다 (${data.strongest}가 가장 왕함)`;
  else note = `팔자에 ${zero.join(', ')} 기운이 없어 보완이 필요합니다`;
  els.wuxingNote.textContent = note;
}

function renderDayMaster(data) {
  const dm = DAY_MASTER[GAN[data.dmGanIdx]];
  const dayBranch = DAY_BRANCH[ZHI[data.pillars[1].zhi]];
  const ganName = GAN[data.dmGanIdx];
  const zhiName = ZHI[data.pillars[1].zhi];
  els.dayPillarName.textContent = `${ganName}${zhiName} 일주 · ${dm.title}`;
  els.dayMasterText.innerHTML = `
    <p class="lead"><strong>${ganName}${zhiName} 일주</strong>는 ${dm.title}에 속합니다. ${dm.personality}</p>
    <p><strong>일지(배우자궁) ${zhiName}:</strong> ${dayBranch.desc}</p>`;
}

function renderSections(data) {
  const dm = DAY_MASTER[GAN[data.dmGanIdx]];
  const dmElem = data.dmElem;
  const dayBranchElem = ZHI_ELEM[data.pillars[1].zhi];

  els.personalityText.innerHTML = `
    <p class="lead">${dm.personality}</p>
    <p>대표적인 <strong>강점</strong>은 다음과 같습니다.</p>
    <ul>${dm.strengths.map(s => `<li>${s}</li>`).join('')}</ul>
    <p>내면의 지향점은 <strong>${ELEM_INFO[dmElem].desc}</strong> 그리고 일지 ${ZHI[data.pillars[1].zhi]}의 기운으로 보완됩니다.</p>`;

  els.weaknessText.innerHTML = `
    <ul>${dm.weaknesses.map(s => `<li>${s}</li>`).join('')}</ul>
    <p>이런 성향을 알아두면 대인관계와 결정의 순간에 <strong>실수와 후회를 줄이는 데</strong> 큰 도움이 됩니다.</p>`;

  /* 재물운 & 직업운 */
  const caiCount = data.counts[data.caiElem];
  let caiTxt;
  if (caiCount >= 2) caiTxt = `재성(${data.caiElem}) 기운이 강해 <strong>돈을 끌어당기는 감각이 좋습니다.</strong> 다만 지나치면 돈과 일에 얽매일 수 있어 균형이 필요합니다.`;
  else if (caiCount === 1) caiTxt = `재성(${data.caiElem}) 기운이 적당히 자리해 <strong>돈을 벌고 모으는 감각이</strong> 꾸준하게 발달하는 편입니다.`;
  else caiTxt = `재성(${data.caiElem}) 기운이 많지 않아 <strong>큰돈보다는 꾸준히 쌓아가는 재물 관리</strong>가 잘 맞습니다. 절약과 계획이 재물운의 열쇠입니다.`;

  const sipsinCounts = {};
  data.pillars.forEach(p => {
    const g = shiShenGroup(shiShen(data.dmElem, data.dmPolar, GAN_ELEM[p.gan], GAN_POLAR[p.gan]));
    sipsinCounts[g] = (sipsinCounts[g] || 0) + 1;
  });
  let jobTxt;
  if (sipsinCounts['관성'] >= 2) jobTxt = '관성이 강해 <strong>조직과 직장, 책임 있는 역할</strong>에서 두각을 나타내는 타입입니다.';
  else if (sipsinCounts['식상'] >= 2) jobTxt = '식상이 강해 <strong>창의·기술·예술·전문직</strong> 등 능력이 결과로 드러나는 일에 잘 맞습니다.';
  else if (sipsinCounts['비겁'] >= 2) jobTxt = '비겁이 강해 <strong>창업·자영업·협업</strong>처럼 스스로 판을 짜는 일에 유리합니다.';
  else if (sipsinCounts['인성'] >= 2) jobTxt = '인성이 강해 <strong>교육·학문·연구·상담</strong>처럼 지식을 쌓고 나누는 일에 잘 맞습니다.';
  else jobTxt = '재성이 강해 <strong>금융·상업·무역</strong> 등 돈이 오가는 분야와 실용적인 일에 적합합니다.';

  if (data.strength === '신강') jobTxt += ' 신강한 기운이므로 <strong>적극적으로 영역을 넓히는 것</strong>이 좋습니다.';
  else if (data.strength === '신약') jobTxt += ' 신약한 기운이므로 <strong>전문성을 길러 내실을 다지는 방향</strong>이 유리합니다.';

  els.wealthText.innerHTML = `<p>${caiTxt}</p><p>직업운: ${jobTxt}</p>`;

  /* 건강운 */
  const guanCount = data.counts[data.guanElem];
  const weakBody = BODY_PART[data.weakest];
  let healthTxt;
  if (guanCount === 0) healthTxt = `관성(${data.guanElem}) 기운이 없어 그 과한 기운이 몸으로 새어나가기 쉽습니다. <strong>${weakBody}</strong> 쪽의 관리를 가볍게 해 두면 좋습니다.`;
  else healthTxt = `관성(${data.guanElem}) 기운이 ${guanCount}개 있어 <strong>${BODY_PART[data.guanElem]}</strong> 부근에 신경을 써야 합니다.`;
  healthTxt += ` 팔자에서 가장 약한 <strong>${data.weakest}(${ELEM_INFO[data.weakest].keyword})</strong> 기운은 <strong>${weakBody}</strong>와 연결되니 주기적인 관리와 충분한 휴식을 권합니다.`;
  els.healthText.innerHTML = `<p>${healthTxt}</p><p>운동과 규칙적인 생활은 모든 기운의 흐름을 원활하게 만드는 기본 중의 기본입니다.</p>`;

  /* 애정운 */
  const spouse = DAY_BRANCH[ZHI[data.pillars[1].zhi]];
  const rel = (ELEMS.indexOf(dayBranchElem) - ELEMS.indexOf(dmElem) + 5) % 5;
  let relTxt;
  if (rel === 0) relTxt = '일지가 일간과 같은 기운으로 <strong>생각이 잘 맞고 편안한 관계</strong>를 형성합니다.';
  else if (rel === 1) relTxt = '일지가 나를 돕는 기운이라 <strong>배우자가 나에게 힘이 되어 주는</strong> 관계입니다.';
  else if (rel === 2) relTxt = '일지가 내가 다스리는 기운이라 <strong>내가 주도권을 잡는 관계</strong>가 되기 쉽습니다.';
  else relTxt = '일지가 나를 다스리는 기운이라 <strong>배우자의 영향력이 큰 관계</strong>입니다. 서로 존중하는 자세가 중요합니다.';
  els.loveText.innerHTML = `<p>${spouse.desc}</p><p>${relTxt}</p><p>사주에서 일지는 <strong>배우자궁(결혼 자리)</strong>으로, 애정운의 핵심입니다.</p>`;

  /* 신강신약 */
  const bi = data.counts[dmElem] - 1;
  const inSeong = data.counts[data.genElem];
  const yang = data.yinYang['양'];
  const yin = data.yinYang['음'];
  let stTxt;
  if (data.strength === '신강') {
    stTxt = `<p class="lead"><strong>신강 사주</strong> — 일간(${GAN[data.dmGanIdx]} ${dmElem})의 힘이 주변 기운보다 강한 사주입니다.</p>
      <p>같은 기운(비겁) ${Math.max(bi, 0)}개, 나를 돕는 기운(인성 ${data.genElem}) ${inSeong}개로 <strong>자기 주장과 추진력이 뛰어나지만</strong>, 지나치면 고집과 독선이 생길 수 있습니다.</p>
      <p>조언: <strong>재성·관성·식상</strong>(내가 쓰고 다스리는 기운)을 적극 활용해 힘을 바깥으로 발산하는 것이 좋습니다.</p>`;
  } else if (data.strength === '신약') {
    stTxt = `<p class="lead"><strong>신약 사주</strong> — 일간(${GAN[data.dmGanIdx]} ${dmElem})의 힘이 주변 기운에 눌려 상대적으로 약한 사주입니다.</p>
      <p>나와 같은 기운(비겁) ${Math.max(bi, 0)}개, 나를 돕는 기운(인성 ${data.genElem}) ${inSeong}개에 그쳐 <strong>남의 도움과 협력이 중요</strong>합니다.</p>
      <p>조언: <strong>인성·비겁</strong>(나를 돕는 기운)을 기르고, 전문성을 쌓아 내실을 다지며 무리한 확장은 피하는 것이 좋습니다.</p>`;
  } else {
    stTxt = `<p class="lead"><strong>중화 사주</strong> — 일간(${GAN[data.dmGanIdx]} ${dmElem})의 기운이 고르게 배치된 균형 잡힌 사주입니다.</p>
      <p>나와 같은 기운(비겁) ${Math.max(bi, 0)}개, 나를 돕는 기운(인성 ${data.genElem}) ${inSeong}개로 <strong>상황에 따라 강약을 유연하게 조절</strong>할 수 있는 장점이 있습니다.</p>
      <p>조언: 어느 한쪽에 치우치지 않도록 균형을 유지하며, 때로는 과감한 결단도 필요한 시기가 있습니다.</p>`;
  }
  stTxt += `<p>음양 균형: 양 ${yang} : 음 ${yin}</p>`;
  els.strengthText.innerHTML = stTxt;
}

function renderRemedy(data) {
  const weak = ELEMS.filter(e => data.counts[e] <= 1).sort((a, b) => data.counts[a] - data.counts[b]).slice(0, 2);
  const cards = weak.map(e => {
    const info = ELEM_INFO[e];
    return `
      <div class="remedy">
        <div class="r-icon elem-${e}">${ELEM_HAN[e]}</div>
        <div class="r-title">${e} 기운 보완</div>
        <div class="r-desc">방위 ${info.direction}<br>색상 ${info.color} 계열<br>행운 숫자 ${info.number}<br>${e === '목' ? '나무·숲과 가까이' : e === '화' ? '조명·운동으로 활기' : e === '토' ? '등산·도자기 등 흙 기운' : e === '금' ? '금속·시계 등 청결한 소품' : '물가·수족관 등 물 기운'}</div>
      </div>`;
  }).join('');

  if (cards) {
    els.remedyGrid.innerHTML = cards;
    els.remedyNote.textContent = `부족한 오행 ${weak.join(', ')} 보완`;
  } else {
    els.remedyGrid.innerHTML = `<div class="remedy"><div class="r-icon">☯</div><div class="r-title">오행 균형</div><div class="r-desc">팔자가 고르게 갖춰져 특별한 보완 없이 스스로 균형을 이루는 사주입니다.</div></div>`;
    els.remedyNote.textContent = '특별 보완 불필요';
  }
}

/* ---------- 이벤트 ---------- */
function bindEvents() {
  els.form.addEventListener('submit', (e) => {
    e.preventDefault();
    try {
      const data = analyze();
      render(data);
      saveInput();
    } catch (err) {
      console.error('[사주분석 오류]', err);
      alert('입력하신 날짜를 처리할 수 없습니다. 날짜를 다시 확인해 주세요.');
    }
  });

  els.calToggle.querySelectorAll('button').forEach(b => {
    b.addEventListener('click', () => {
      els.calToggle.querySelectorAll('button').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      updateDaySelect(els.day.value);
    });
  });

  els.year.addEventListener('change', () => updateDaySelect(els.day.value));
  els.month.addEventListener('change', () => updateDaySelect(els.day.value));
  els.leap.addEventListener('change', () => updateDaySelect(els.day.value));
}

/* ---------- init ---------- */
populateForm();
bindEvents();
