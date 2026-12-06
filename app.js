const DEV_PIN = '1234';
const STORAGE_UNLOCKED_KEY = 'flashcard_unlocked_decks_v1';
const STORAGE_LOCAL_DECKS_KEY = 'flashcard_local_decks_v1';

// Dữ liệu dự phòng nếu chạy tĩnh trên GitHub Pages (không qua máy chủ Node.js)
const FALLBACK_DECKS = [
  {
    id: 'vehicles',
    nameVi: 'Phương tiện giao thông',
    nameEn: 'Vehicles',
    icon: '🚒',
    color: '#0284c7',
    isDefault: true,
    cards: [
      { id: 'car', en: 'Car', vi: 'Ô tô', ipa: '/kɑːr/', soundText: 'Bíp bíp!', emoji: '🚗', image: '', audio: '' },
      { id: 'bus', en: 'Bus', vi: 'Xe buýt', ipa: '/bʌs/', soundText: 'Píp píp!', emoji: '🚌', image: '', audio: '' },
      { id: 'fire-truck', en: 'Fire truck', vi: 'Xe cứu hỏa', ipa: '/ˈfaɪər trʌk/', soundText: 'O e o e!', emoji: '🚒', image: '', audio: '' },
      { id: 'police-car', en: 'Police car', vi: 'Xe cảnh sát', ipa: '/pəˈliːs kɑːr/', soundText: 'Tít tít!', emoji: '🚓', image: '', audio: '' },
      { id: 'ambulance', en: 'Ambulance', vi: 'Xe cứu thương', ipa: '/ˈæmbjələns/', soundText: 'Weee ooo!', emoji: '🚑', image: '', audio: '' },
      { id: 'airplane', en: 'Airplane', vi: 'Máy bay', ipa: '/ˈerpleɪn/', soundText: 'Vù vù!', emoji: '✈️', image: '', audio: '' },
      { id: 'train', en: 'Train', vi: 'Tàu hỏa', ipa: '/treɪn/', soundText: 'Xình xịch!', emoji: '🚆', image: '', audio: '' },
      { id: 'cruise-ship', en: 'Cruise ship', vi: 'Tàu thủy', ipa: '/kruːz ʃɪp/', soundText: 'Tu tu!', emoji: '🚢', image: '', audio: '' },
      { id: 'helicopter', en: 'Helicopter', vi: 'Máy bay trực thăng', ipa: '/ˈhelɪˌkɑːptər/', soundText: 'Phạch phạch!', emoji: '🚁', image: '', audio: '' },
      { id: 'submarine', en: 'Submarine', vi: 'Tàu ngầm', ipa: '/ˌsʌbməˈriːn/', soundText: 'Bong bóng!', emoji: '🚤', image: '', audio: '' }
    ]
  },
  {
    id: 'animals',
    nameVi: 'Thế giới Động vật',
    nameEn: 'Animals',
    icon: '🦁',
    color: '#16a34a',
    isDefault: true,
    cards: [
      { id: 'crab', en: 'Crab', vi: 'Con cua', ipa: '/kræb/', soundText: 'Cắp cắp!', emoji: '🦀', image: '', audio: '' },
      { id: 'hippo', en: 'Hippo', vi: 'Hà mã', ipa: '/ˈhɪpoʊ/', soundText: 'Ùm ùm!', emoji: '🦛', image: '', audio: '' },
      { id: 'koala', en: 'Koala', vi: 'Gấu túi', ipa: '/koʊˈɑːlə/', soundText: 'Khò khò!', emoji: '🐨', image: '', audio: '' },
      { id: 'frog', en: 'Frog', vi: 'Con ếch', ipa: '/frɒɡ/', soundText: 'Ộp ộp!', emoji: '🐸', image: '', audio: '' },
      { id: 'owl', en: 'Owl', vi: 'Chim cú', ipa: '/aʊl/', soundText: 'Hù hù!', emoji: '🦉', image: '', audio: '' },
      { id: 'parrot', en: 'Parrot', vi: 'Con vẹt', ipa: '/ˈpærət/', soundText: 'Chíp chíp!', emoji: '🦜', image: '', audio: '' },
      { id: 'monkey', en: 'Monkey', vi: 'Con khỉ', ipa: '/ˈmʌŋki/', soundText: 'Khẹc khẹc!', emoji: '🐒', image: '', audio: '' },
      { id: 'cheetah', en: 'Cheetah', vi: 'Báo săn', ipa: '/ˈtʃiːtə/', soundText: 'Gừ gừ!', emoji: '🐆', image: '', audio: '' },
      { id: 'penguin', en: 'Penguin', vi: 'Chim cánh cụt', ipa: '/ˈpeŋɡwɪn/', soundText: 'Quạc quạc!', emoji: '🐧', image: '', audio: '' },
      { id: 'sea-turtle', en: 'Sea turtle', vi: 'Rùa biển', ipa: '/ˈsiː ˌtɜːrtl/', soundText: 'Bơi bơi!', emoji: '🐢', image: '', audio: '' },
      { id: 'crocodile', en: 'Crocodile', vi: 'Cá sấu', ipa: '/ˈkrɒkədaɪl/', soundText: 'Đớp đớp!', emoji: '🐊', image: '', audio: '' },
      { id: 'bear', en: 'Bear', vi: 'Con gấu', ipa: '/ber/', soundText: 'Gầm gừ!', emoji: '🐻', image: '', audio: '' }
    ]
  },
  {
    id: 'more-vehicles',
    nameVi: 'Phương tiện mở rộng',
    nameEn: 'More Vehicles',
    icon: '🚜',
    color: '#ea580c',
    isDefault: true,
    cards: [
      { id: 'bicycle', en: 'Bicycle', vi: 'Xe đạp', ipa: '/ˈbaɪsɪkəl/', soundText: 'Kính coong!', emoji: '🚲', image: '', audio: '' },
      { id: 'motorbike', en: 'Motorbike', vi: 'Xe máy', ipa: '/ˈmoʊtərbaɪk/', soundText: 'Brừm brừm!', emoji: '🏍️', image: '', audio: '' },
      { id: 'excavator', en: 'Excavator', vi: 'Máy xúc', ipa: '/ˈekskəveɪtər/', soundText: 'Rầm rầm!', emoji: '🚜', image: '', audio: '' },
      { id: 'cement-mixer', en: 'Cement mixer', vi: 'Xe trộn bê tông', ipa: '/sɪˈment ˈmɪksər/', soundText: 'Xoay xoay!', emoji: '🚛', image: '', audio: '' }
    ]
  }
];

const state = {
  decks: [],
  serverOnline: false,
  currentDeckId: null,
  currentCardIndex: 0,
  isFlipped: false,
  devUnlocked: false,
  scanStream: null,
  activeAudio: null
};

// DOM Elements
const viewHome = document.getElementById('view-home');
const viewCard = document.getElementById('view-card');
const deckGrid = document.getElementById('deck-grid');
const serverBadge = document.getElementById('server-badge');
const flashcardEl = document.getElementById('flashcard');
const currentDeckNameEl = document.getElementById('current-deck-name');
const cardCounterEl = document.getElementById('card-counter');
const cardVisualEl = document.getElementById('card-visual');
const cardSoundCueEl = document.getElementById('card-sound-cue');
const cardEnEl = document.getElementById('card-en');
const cardIpaEl = document.getElementById('card-ipa');
const cardViEl = document.getElementById('card-vi');
const btnPlaySfx = document.getElementById('btn-play-sfx');
const toastEl = document.getElementById('toast');

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toastEl.classList.add('hidden');
  }, 2800);
}

function getUnlockedDeckIds() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_UNLOCKED_KEY) || '[]');
  } catch {
    return [];
  }
}

function unlockDeckInAccount(deckId) {
  const unlocked = getUnlockedDeckIds();
  if (!unlocked.includes(deckId)) {
    unlocked.push(deckId);
    localStorage.setItem(STORAGE_UNLOCKED_KEY, JSON.stringify(unlocked));
  }
}

function isDeckVisible(deck) {
  if (deck.isDefault !== false) return true;
  return getUnlockedDeckIds().includes(deck.id);
}

async function loadDecks() {
  try {
    const res = await fetch('/api/decks', { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      state.decks = data.decks || [];
      state.serverOnline = true;
      serverBadge.textContent = 'Máy chủ nhà';
      serverBadge.className = 'badge badge-online';
      return;
    }
  } catch {
    // Fallback to localStorage / static mode
  }

  state.serverOnline = false;
  serverBadge.textContent = 'Chế độ tĩnh';
  serverBadge.className = 'badge badge-offline';

  try {
    const saved = localStorage.getItem(STORAGE_LOCAL_DECKS_KEY);
    if (saved) {
      state.decks = JSON.parse(saved);
      return;
    }
  } catch {
    // ignore
  }
  state.decks = JSON.parse(JSON.stringify(FALLBACK_DECKS));
}

function saveLocalDecksIfOffline() {
  if (!state.serverOnline) {
    localStorage.setItem(STORAGE_LOCAL_DECKS_KEY, JSON.stringify(state.decks));
  }
}

function renderHome() {
  deckGrid.innerHTML = '';
  const visibleDecks = state.decks.filter(isDeckVisible);

  if (visibleDecks.length === 0) {
    deckGrid.innerHTML = '<p class="help-text">Chưa có bộ thẻ nào. Nhấn nút "Dev" để tạo bộ mới.</p>';
    return;
  }

  visibleDecks.forEach((deck) => {
    const cardCount = (deck.cards || []).length;
    const el = document.createElement('div');
    el.className = 'deck-card';
    el.style.setProperty('--deck-color', deck.color || '#2563eb');
    el.innerHTML = `
      <div class="deck-icon">${deck.icon || '📚'}</div>
      <div>
        <div class="deck-title-vi">${escapeHtml(deck.nameVi)}</div>
        <div class="deck-title-en">${escapeHtml(deck.nameEn)}</div>
      </div>
      <div class="deck-meta">${cardCount} thẻ từ vựng →</div>
    `;
    el.addEventListener('click', () => openDeck(deck.id, 0));
    deckGrid.appendChild(el);
  });
}

function goHome() {
  stopActiveAudio();
  viewCard.classList.remove('active');
  viewHome.classList.add('active');
  state.currentDeckId = null;
  const url = new URL(window.location.href);
  url.searchParams.delete('card');
  url.searchParams.delete('deck');
  url.searchParams.delete('add_deck');
  window.history.replaceState({}, '', url.pathname + url.search);
  renderHome();
}

function openDeck(deckId, cardIndex = 0) {
  const deck = state.decks.find((d) => d.id === deckId);
  if (!deck) {
    showToast('Không tìm thấy bộ thẻ này!');
    return;
  }
  if (!deck.cards || deck.cards.length === 0) {
    showToast('Bộ thẻ này chưa có thẻ nào. Hãy thêm thẻ trong mục Dev!');
    return;
  }
  state.currentDeckId = deckId;
  state.currentCardIndex = Math.max(0, Math.min(cardIndex, deck.cards.length - 1));
  state.isFlipped = false;

  viewHome.classList.remove('active');
  viewCard.classList.add('active');
  renderCurrentCard();
}

function openCardById(cardId) {
  for (const deck of state.decks) {
    const idx = (deck.cards || []).findIndex((c) => c.id === cardId);
    if (idx !== -1) {
      unlockDeckInAccount(deck.id);
      openDeck(deck.id, idx);
      return true;
    }
  }
  return false;
}

function renderCurrentCard() {
  stopActiveAudio();
  const deck = state.decks.find((d) => d.id === state.currentDeckId);
  if (!deck) return;
  const card = deck.cards[state.currentCardIndex];
  if (!card) return;

  flashcardEl.classList.toggle('is-flipped', state.isFlipped);
  currentDeckNameEl.textContent = `${deck.icon || ''} ${deck.nameVi}`;
  cardCounterEl.textContent = `${state.currentCardIndex + 1} / ${deck.cards.length}`;

  // Mặt trước: Hình ảnh hoặc Emoji
  if (card.image) {
    cardVisualEl.innerHTML = `<img src="${escapeHtml(card.image)}" alt="${escapeHtml(card.en)}" />`;
  } else {
    cardVisualEl.innerHTML = `<span class="card-emoji">${escapeHtml(card.emoji || '🖼️')}</span>`;
  }
  cardSoundCueEl.textContent = card.soundText || '';

  // Mặt sau: Song ngữ Anh - Việt + IPA
  cardEnEl.textContent = card.en;
  cardIpaEl.textContent = card.ipa || '';
  cardViEl.textContent = card.vi;

  if (card.audio) {
    btnPlaySfx.classList.remove('hidden');
  } else {
    btnPlaySfx.classList.add('hidden');
  }

  // Cập nhật URL để dễ chia sẻ / kiểm tra
  const url = new URL(window.location.href);
  url.searchParams.set('card', card.id);
  window.history.replaceState({}, '', url.pathname + url.search);
}

function toggleFlip() {
  state.isFlipped = !state.isFlipped;
  flashcardEl.classList.toggle('is-flipped', state.isFlipped);
}

// CHỈ PHÁT ÂM TIẾNG ANH
function speakEnglish(text) {
  if (!('speechSynthesis' in window)) {
    showToast('Trình duyệt không hỗ trợ đọc giọng nói.');
    return;
  }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'en-US';
  utter.rate = 0.88; // Đọc chậm rõ cho bé 1-5 tuổi
  utter.pitch = 1.05;

  const voices = window.speechSynthesis.getVoices();
  const enVoice =
    voices.find((v) => v.lang === 'en-US') ||
    voices.find((v) => v.lang && v.lang.startsWith('en'));
  if (enVoice) {
    utter.voice = enVoice;
  }
  window.speechSynthesis.speak(utter);
}

function stopActiveAudio() {
  if (state.activeAudio) {
    state.activeAudio.pause();
    state.activeAudio.currentTime = 0;
    state.activeAudio = null;
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function playCardSfx() {
  const deck = state.decks.find((d) => d.id === state.currentDeckId);
  const card = deck?.cards?.[state.currentCardIndex];
  if (!card || !card.audio) return;
  stopActiveAudio();
  state.activeAudio = new Audio(card.audio);
  state.activeAudio.play().catch(() => {
    showToast('Không thể phát tệp âm thanh.');
  });
}

// XỬ LÝ URL KHI QUÉT QR (?card=... hoặc ?add_deck=...)
function handleUrlParams() {
  const params = new URLSearchParams(window.location.search);
  const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ''));

  const addDeckId = params.get('add_deck') || hashParams.get('add_deck');
  const cardId = params.get('card') || hashParams.get('card');
  const deckId = params.get('deck') || hashParams.get('deck');

  if (addDeckId) {
    const target = state.decks.find((d) => d.id === addDeckId);
    if (target) {
      unlockDeckInAccount(target.id);
      renderHome();
      showToast(`Đã thêm bộ "${target.nameVi}" vào tài khoản!`);
      openDeck(target.id, 0);
      return;
    } else {
      showToast(`Không tìm thấy bộ thẻ có mã "${addDeckId}".`);
    }
  }

  if (cardId) {
    const found = openCardById(cardId);
    if (!found) {
      showToast(`Không tìm thấy thẻ "${cardId}". Đang về trang chủ.`);
      renderHome();
    }
    return;
  }

  if (deckId) {
    unlockDeckInAccount(deckId);
    openDeck(deckId, 0);
    return;
  }

  renderHome();
}

// MODAL & SCANNER MỞ KHÓA BỘ MỚI
function openModal(id) {
  document.getElementById(id).classList.remove('hidden');
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
  if (id === 'modal-unlock') {
    stopScanner();
  }
}

function processUnlockInput(raw) {
  const val = raw.trim();
  if (!val) return;
  let targetId = val;
  try {
    if (val.startsWith('http://') || val.startsWith('https://')) {
      const u = new URL(val);
      const addDeck = u.searchParams.get('add_deck');
      const card = u.searchParams.get('card');
      if (card) {
        closeModal('modal-unlock');
        if (!openCardById(card)) showToast('Không tìm thấy thẻ này.');
        return;
      }
      if (addDeck) targetId = addDeck;
    }
  } catch {
    // ignore URL parse error
  }

  const deck = state.decks.find((d) => d.id === targetId);
  if (!deck) {
    showToast(`Không tìm thấy bộ thẻ "${targetId}".`);
    return;
  }
  unlockDeckInAccount(deck.id);
  renderHome();
  closeModal('modal-unlock');
  showToast(`Đã thêm bộ "${deck.nameVi}" thành công!`);
  openDeck(deck.id, 0);
}

async function startScanner() {
  const video = document.getElementById('qr-video');
  const statusEl = document.getElementById('scan-status');

  if (!('BarcodeDetector' in window)) {
    statusEl.textContent = 'Trình duyệt này chưa hỗ trợ quét trực tiếp trong web. Bạn hãy dùng Camera mặc định của điện thoại để quét mã QR, hoặc nhập mã bộ thẻ ở ô trên.';
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
    state.scanStream = stream;
    video.srcObject = stream;
    video.classList.remove('hidden');
    await video.play();
    statusEl.textContent = 'Đang quét... Hướng camera vào mã QR.';

    const detector = new BarcodeDetector({ formats: ['qr_code'] });
    const scanLoop = async () => {
      if (!state.scanStream) return;
      try {
        const codes = await detector.detect(video);
        if (codes.length > 0) {
          stopScanner();
          processUnlockInput(codes[0].rawValue);
          return;
        }
      } catch {
        // ignore frame error
      }
      requestAnimationFrame(scanLoop);
    };
    requestAnimationFrame(scanLoop);
  } catch (err) {
    statusEl.textContent = 'Không thể mở camera (cần HTTPS hoặc localhost). Hãy dùng Camera điện thoại để quét trực tiếp.';
  }
}

function stopScanner() {
  if (state.scanStream) {
    state.scanStream.getTracks().forEach((t) => t.stop());
    state.scanStream = null;
  }
  const video = document.getElementById('qr-video');
  video.classList.add('hidden');
}

// CHẾ ĐỘ NHÀ PHÁT TRIỂN (DEVELOPER)
function populateDevSelectors() {
  const deckSelect = document.getElementById('card-deck-select');
  deckSelect.innerHTML = '';
  state.decks.forEach((d) => {
    const opt = document.createElement('option');
    opt.value = d.id;
    opt.textContent = `${d.icon || ''} ${d.nameVi} (${d.nameEn})`;
    deckSelect.appendChild(opt);
  });

  populateQrTargetSelector();
}

function populateQrTargetSelector() {
  const type = document.getElementById('qr-type-select').value;
  const targetSelect = document.getElementById('qr-target-select');
  targetSelect.innerHTML = '';

  if (type === 'card') {
    state.decks.forEach((d) => {
      const group = document.createElement('optgroup');
      group.label = d.nameVi;
      (d.cards || []).forEach((c) => {
        const opt = document.createElement('option');
        opt.value = c.id;
        opt.textContent = `${c.en} – ${c.vi} (${c.id})`;
        group.appendChild(opt);
      });
      targetSelect.appendChild(group);
    });
  } else {
    state.decks.forEach((d) => {
      const opt = document.createElement('option');
      opt.value = d.id;
      opt.textContent = `${d.nameVi} (${d.id})`;
      targetSelect.appendChild(opt);
    });
  }
  renderQrPreview();
}

function renderQrPreview() {
  const type = document.getElementById('qr-type-select').value;
  const targetId = document.getElementById('qr-target-select').value;
  const baseInput = document.getElementById('qr-base-url');
  if (!baseInput.value) {
    baseInput.value = window.location.origin + window.location.pathname.replace(/\/index\.html$/, '');
  }
  const base = baseInput.value.replace(/\/+$/, '');
  const qrUrl = type === 'card' ? `${base}/?card=${encodeURIComponent(targetId)}` : `${base}/?add_deck=${encodeURIComponent(targetId)}`;

  document.getElementById('qr-url-display').textContent = qrUrl;
  const canvas = document.getElementById('qr-canvas');
  if (window.QRCode && targetId) {
    window.QRCode.toCanvas(canvas, qrUrl, { width: 200, margin: 2 }, (err) => {
      if (err) console.error(err);
    });
  }
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function uploadMediaIfPresent(fileInput) {
  const file = fileInput.files && fileInput.files[0];
  if (!file) return '';
  const dataUrl = await readFileAsDataUrl(file);

  if (state.serverOnline) {
    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ filename: file.name, dataUrl })
    });
    if (!res.ok) throw new Error('Upload tệp thất bại');
    const data = await res.json();
    return data.url;
  }
  // Nếu chạy tĩnh không có server thì lưu tạm dataUrl
  return dataUrl;
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// EVENT LISTENERS
document.getElementById('btn-home').addEventListener('click', goHome);
document.getElementById('btn-back-home').addEventListener('click', goHome);

flashcardEl.addEventListener('click', toggleFlip);
document.getElementById('btn-flip').addEventListener('click', toggleFlip);

document.getElementById('btn-prev').addEventListener('click', () => {
  const deck = state.decks.find((d) => d.id === state.currentDeckId);
  if (!deck) return;
  state.currentCardIndex = (state.currentCardIndex - 1 + deck.cards.length) % deck.cards.length;
  state.isFlipped = false;
  renderCurrentCard();
});

document.getElementById('btn-next').addEventListener('click', () => {
  const deck = state.decks.find((d) => d.id === state.currentDeckId);
  if (!deck) return;
  state.currentCardIndex = (state.currentCardIndex + 1) % deck.cards.length;
  state.isFlipped = false;
  renderCurrentCard();
});

document.getElementById('btn-speak-en').addEventListener('click', () => {
  const deck = state.decks.find((d) => d.id === state.currentDeckId);
  const card = deck?.cards?.[state.currentCardIndex];
  if (card) speakEnglish(card.en);
});

document.getElementById('btn-quick-speak').addEventListener('click', () => {
  const deck = state.decks.find((d) => d.id === state.currentDeckId);
  const card = deck?.cards?.[state.currentCardIndex];
  if (card) speakEnglish(card.en);
});

btnPlaySfx.addEventListener('click', playCardSfx);

// Modals close
document.querySelectorAll('[data-close]').forEach((btn) => {
  btn.addEventListener('click', () => closeModal(btn.dataset.close));
});

// Unlock Modal
document.getElementById('btn-open-unlock').addEventListener('click', () => openModal('modal-unlock'));
document.getElementById('btn-unlock-submit').addEventListener('click', () => {
  processUnlockInput(document.getElementById('input-unlock-code').value);
});
document.getElementById('btn-start-scan').addEventListener('click', startScanner);

// Developer Modal
document.getElementById('btn-open-dev').addEventListener('click', () => {
  openModal('modal-dev');
  if (state.devUnlocked) {
    populateDevSelectors();
  }
});

document.getElementById('btn-dev-login').addEventListener('click', () => {
  const pin = document.getElementById('input-dev-pin').value.trim();
  if (pin === DEV_PIN) {
    state.devUnlocked = true;
    document.getElementById('dev-auth').classList.add('hidden');
    document.getElementById('dev-panel').classList.remove('hidden');
    populateDevSelectors();
  } else {
    showToast('Sai mã PIN! (Mặc định: 1234)');
  }
});

// Dev Tabs
document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach((c) => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
    if (btn.dataset.tab === 'tab-qr-gen') {
      renderQrPreview();
    }
  });
});

// Add Card Form
document.getElementById('form-add-card').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const deckId = document.getElementById('card-deck-select').value;
    const en = document.getElementById('input-card-en').value.trim();
    const vi = document.getElementById('input-card-vi').value.trim();
    const ipa = document.getElementById('input-card-ipa').value.trim();
    const soundText = document.getElementById('input-card-soundtext').value.trim();
    const emoji = document.getElementById('input-card-emoji').value.trim() || '🖼️';
    const image = await uploadMediaIfPresent(document.getElementById('input-card-image'));
    const audio = await uploadMediaIfPresent(document.getElementById('input-card-audio'));

    if (state.serverOnline) {
      const res = await fetch('/api/cards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ deckId, en, vi, ipa, soundText, emoji, image, audio })
      });
      if (!res.ok) throw new Error('Không thể lưu thẻ lên máy chủ.');
      const data = await res.json();
      const deck = state.decks.find((d) => d.id === deckId);
      if (deck) deck.cards.push(data.card);
    } else {
      const deck = state.decks.find((d) => d.id === deckId);
      if (deck) {
        deck.cards.push({
          id: `${en.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`,
          en,
          vi,
          ipa,
          soundText,
          emoji,
          image,
          audio
        });
        saveLocalDecksIfOffline();
      }
    }

    e.target.reset();
    populateDevSelectors();
    renderHome();
    showToast(`Đã thêm thẻ "${en}" thành công!`);
  } catch (err) {
    showToast(err.message || 'Có lỗi khi thêm thẻ.');
  }
});

// Add Deck Form
document.getElementById('form-add-deck').addEventListener('submit', async (e) => {
  e.preventDefault();
  try {
    const nameVi = document.getElementById('input-deck-vi').value.trim();
    const nameEn = document.getElementById('input-deck-en').value.trim();
    const icon = document.getElementById('input-deck-icon').value.trim() || '📚';
    const color = document.getElementById('input-deck-color').value;
    const isDefault = !document.getElementById('input-deck-locked').checked;

    if (state.serverOnline) {
      const res = await fetch('/api/decks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nameVi, nameEn, icon, color, isDefault })
      });
      if (!res.ok) throw new Error('Không thể tạo bộ mới.');
      const data = await res.json();
      state.decks.push(data.deck);
    } else {
      state.decks.push({
        id: `${nameEn.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`,
        nameVi,
        nameEn,
        icon,
        color,
        isDefault,
        cards: []
      });
      saveLocalDecksIfOffline();
    }

    e.target.reset();
    populateDevSelectors();
    renderHome();
    showToast(`Đã tạo bộ "${nameVi}" thành công!`);
  } catch (err) {
    showToast(err.message || 'Có lỗi khi tạo bộ mới.');
  }
});

// QR Generator Controls
document.getElementById('qr-type-select').addEventListener('change', populateQrTargetSelector);
document.getElementById('qr-target-select').addEventListener('change', renderQrPreview);
document.getElementById('qr-base-url').addEventListener('input', renderQrPreview);

document.getElementById('btn-copy-qr-url').addEventListener('click', async () => {
  const url = document.getElementById('qr-url-display').textContent;
  try {
    await navigator.clipboard.writeText(url);
    showToast('Đã copy đường dẫn QR!');
  } catch {
    showToast('Không thể tự copy, hãy chọn và copy thủ công.');
  }
});

document.getElementById('btn-download-qr').addEventListener('click', () => {
  const canvas = document.getElementById('qr-canvas');
  const targetId = document.getElementById('qr-target-select').value || 'qr-code';
  const link = document.createElement('a');
  link.download = `qr-${targetId}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
});

// Khởi động ứng dụng
(async function init() {
  await loadDecks();
  handleUrlParams();
})();
