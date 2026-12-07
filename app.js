const DEV_PIN = '1234';
const STORAGE_UNLOCKED_KEY = 'flashcard_unlocked_decks_v1';
const STORAGE_LOCAL_DECKS_KEY = 'flashcard_local_decks_v2';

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
      { id: 'taxi', en: 'Taxi', vi: 'Xe taxi', ipa: '/ˈtæksi/', soundText: 'Bíp bíp đón!', emoji: '🚕', image: '', audio: '' },
      { id: 'race-car', en: 'Race car', vi: 'Xe đua', ipa: '/ˈreɪs kɑːr/', soundText: 'Vùuu siêu tốc!', emoji: '🏎️', image: '', audio: '' },
      { id: 'bus', en: 'Bus', vi: 'Xe buýt', ipa: '/bʌs/', soundText: 'Píp píp!', emoji: '🚌', image: '', audio: '' },
      { id: 'motorbike', en: 'Motorbike', vi: 'Xe máy', ipa: '/ˈmoʊtərbaɪk/', soundText: 'Brừm brừm!', emoji: '🏍️', image: '', audio: '' },
      { id: 'electric-scooter', en: 'Electric scooter', vi: 'Xe scooter điện', ipa: '/ɪˈlektrɪk ˈskuːtər/', soundText: 'Vù vù lướt!', emoji: '🛴', image: '', audio: '' },
      { id: 'bicycle', en: 'Bicycle', vi: 'Xe đạp', ipa: '/ˈbaɪsɪkəl/', soundText: 'Kính coong!', emoji: '🚲', image: '', audio: '' },
      { id: 'tricycle', en: 'Tricycle', vi: 'Xe ba bánh', ipa: '/ˈtraɪsɪkəl/', soundText: 'Píp píp vui!', emoji: '🛴', image: '', audio: '' },
      { id: 'tram', en: 'Tram', vi: 'Xe điện mặt đất', ipa: '/træm/', soundText: 'Leng keng phố!', emoji: '🚊', image: '', audio: '' },
      { id: 'cable-car', en: 'Cable car', vi: 'Xe cáp treo', ipa: '/ˈkeɪbəl kɑːr/', soundText: 'Vi vu cáp treo!', emoji: '🚡', image: '', audio: '' },
      { id: 'fire-truck', en: 'Fire truck', vi: 'Xe cứu hỏa', ipa: '/ˈfaɪər trʌk/', soundText: 'O e o e!', emoji: '🚒', image: '', audio: '' },
      { id: 'police-car', en: 'Police car', vi: 'Xe cảnh sát', ipa: '/pəˈliːs kɑːr/', soundText: 'Tít tít!', emoji: '🚓', image: '', audio: '' },
      { id: 'ambulance', en: 'Ambulance', vi: 'Xe cứu thương', ipa: '/ˈæmbjələns/', soundText: 'Weee ooo!', emoji: '🚑', image: '', audio: '' },
      { id: 'truck', en: 'Truck', vi: 'Xe tải', ipa: '/trʌk/', soundText: 'Bòoo chở hàng!', emoji: '🚚', image: '', audio: '' },
      { id: 'garbage-truck', en: 'Garbage truck', vi: 'Xe chở rác', ipa: '/ˈɡɑːrbɪdʒ trʌk/', soundText: 'Rầm rầm ép rác!', emoji: '🚛', image: '', audio: '' },
      { id: 'street-sweeper', en: 'Street sweeper', vi: 'Xe quét đường', ipa: '/ˈstriːt ˌswiːpər/', soundText: 'Xoẹt xoẹt sạch phố!', emoji: '🚛', image: '', audio: '' },
      { id: 'monster-truck', en: 'Monster truck', vi: 'Xe tải bánh khổng lồ', ipa: '/ˈmɑːnstər trʌk/', soundText: 'Gầm rú khổng lồ!', emoji: '🛻', image: '', audio: '' },
      { id: 'excavator', en: 'Excavator', vi: 'Máy xúc', ipa: '/ˈekskəveɪtər/', soundText: 'Rầm rầm!', emoji: '🚜', image: '', audio: '' },
      { id: 'bulldozer', en: 'Bulldozer', vi: 'Máy ủi', ipa: '/ˈbʊldoʊzər/', soundText: 'Ầm ầm ủi!', emoji: '🚜', image: '', audio: '' },
      { id: 'dump-truck', en: 'Dump truck', vi: 'Xe ben', ipa: '/ˈdʌmp trʌk/', soundText: 'Tít tít đổ!', emoji: '🚚', image: '', audio: '' },
      { id: 'cement-mixer', en: 'Cement mixer', vi: 'Xe trộn bê tông', ipa: '/sɪˈment ˈmɪksər/', soundText: 'Xoay xoay!', emoji: '🚛', image: '', audio: '' },
      { id: 'crane', en: 'Crane', vi: 'Cần cẩu', ipa: '/kreɪn/', soundText: 'Keng keng nâng!', emoji: '🏗️', image: '', audio: '' },
      { id: 'road-roller', en: 'Road roller', vi: 'Xe lu', ipa: '/ˈroʊd ˌroʊlər/', soundText: 'Ình ịch lăn!', emoji: '🚜', image: '', audio: '' },
      { id: 'tractor', en: 'Tractor', vi: 'Máy kéo', ipa: '/ˈtræktər/', soundText: 'Pành pạch kéo!', emoji: '🚜', image: '', audio: '' },
      { id: 'train', en: 'Train', vi: 'Tàu hỏa', ipa: '/treɪn/', soundText: 'Xình xịch!', emoji: '🚆', image: '', audio: '' },
      { id: 'high-speed-train', en: 'High-speed train', vi: 'Tàu cao tốc', ipa: '/ˌhaɪ ˈspiːd treɪn/', soundText: 'Vút nhanh ghê!', emoji: '🚄', image: '', audio: '' },
      { id: 'subway', en: 'Subway', vi: 'Tàu điện ngầm', ipa: '/ˈsʌbweɪ/', soundText: 'Đinh đong chạy!', emoji: '🚇', image: '', audio: '' },
      { id: 'cruise-ship', en: 'Cruise ship', vi: 'Tàu du lịch', ipa: '/ˈkruːz ʃɪp/', soundText: 'Tu tu!', emoji: '🚢', image: '', audio: '' },
      { id: 'ferry', en: 'Ferry', vi: 'Phà', ipa: '/ˈferi/', soundText: 'Tuuu qua sông!', emoji: '⛴️', image: '', audio: '' },
      { id: 'sailboat', en: 'Sailboat', vi: 'Thuyền buồm', ipa: '/ˈseɪlboʊt/', soundText: 'Vi vu gió!', emoji: '⛵', image: '', audio: '' },
      { id: 'speedboat', en: 'Speedboat', vi: 'Tàu cao tốc nhỏ', ipa: '/ˈspiːdboʊt/', soundText: 'Ào ào lướt!', emoji: '🚤', image: '', audio: '' },
      { id: 'rowboat', en: 'Rowboat', vi: 'Thuyền chèo tay', ipa: '/ˈroʊboʊt/', soundText: 'Õm rào chèo!', emoji: '🚣', image: '', audio: '' },
      { id: 'submarine', en: 'Submarine', vi: 'Tàu ngầm', ipa: '/ˌsʌbməˈriːn/', soundText: 'Bong bóng!', emoji: '🚤', image: '', audio: '' },
      { id: 'airplane', en: 'Airplane', vi: 'Máy bay', ipa: '/ˈerpleɪn/', soundText: 'Vù vù!', emoji: '✈️', image: '', audio: '' },
      { id: 'helicopter', en: 'Helicopter', vi: 'Máy bay trực thăng', ipa: '/ˈhelɪˌkɑːptər/', soundText: 'Phạch phạch!', emoji: '🚁', image: '', audio: '' },
      { id: 'fighter-jet', en: 'Fighter jet', vi: 'Máy bay chiến đấu', ipa: '/ˈfaɪtər dʒet/', soundText: 'Ầm vút bay!', emoji: '✈️', image: '', audio: '' },
      { id: 'hot-air-balloon', en: 'Hot-air balloon', vi: 'Khinh khí cầu', ipa: '/ˌhɑːt ˈer bəˌluːn/', soundText: 'Phùuu bay lên!', emoji: '🎈', image: '', audio: '' },
      { id: 'drone', en: 'Drone', vi: 'Máy bay không người lái', ipa: '/droʊn/', soundText: 'Vo ve bay!', emoji: '🛸', image: '', audio: '' },
      { id: 'rocket', en: 'Rocket', vi: 'Tên lửa', ipa: '/ˈrɑːkɪt/', soundText: 'Ùm vút lên trời!', emoji: '🚀', image: '', audio: '' },
      { id: 'spaceship', en: 'Spaceship', vi: 'Phi thuyền', ipa: '/ˈspeɪsʃɪp/', soundText: 'Chíu chíu bay!', emoji: '🛸', image: '', audio: '' }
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
      { id: 'penguin', en: 'Penguin', vi: 'Chim cánh cụt', ipa: '/ˈpeŋɡwɪn/', soundText: 'Quạc quạc!', emoji: '🐧', image: '', audio: '' },
      { id: 'sea-turtle', en: 'Sea turtle', vi: 'Rùa biển', ipa: '/ˈsiː ˌtɜːrtl/', soundText: 'Bơi bơi!', emoji: '🐢', image: '', audio: '' },
      { id: 'crocodile', en: 'Crocodile', vi: 'Cá sấu', ipa: '/ˈkrɒkədaɪl/', soundText: 'Đớp đớp!', emoji: '🐊', image: '', audio: '' },
      { id: 'bear', en: 'Bear', vi: 'Con gấu', ipa: '/ber/', soundText: 'Gầm gừ!', emoji: '🐻', image: '', audio: '' },
      { id: 'leopard', en: 'Leopard', vi: 'Con báo hoa mai', ipa: '/ˈlep.əd/', soundText: 'Grừ grừ!', emoji: '🐆', image: '', audio: '' },
      { id: 'tiger', en: 'Tiger', vi: 'Con hổ', ipa: '/ˈtaɪ.ɡɚ/', soundText: 'Gràoo!', emoji: '🐅', image: '', audio: '' },
      { id: 'elephant', en: 'Elephant', vi: 'Con voi', ipa: '/ˈel.ə.fənt/', soundText: 'Púuu púuu!', emoji: '🐘', image: '', audio: '' },
      { id: 'lion', en: 'Lion', vi: 'Sư tử', ipa: '/ˈlaɪ.ən/', soundText: 'Gàooo!', emoji: '🦁', image: '', audio: '' },
      { id: 'sheep', en: 'Sheep', vi: 'Con cừu', ipa: '/ʃiːp/', soundText: 'Be be!', emoji: '🐑', image: '', audio: '' },
      { id: 'squid', en: 'Squid', vi: 'Con mực', ipa: '/skwɪd/', soundText: 'Phụt phụt!', emoji: '🦑', image: '', audio: '' },
      { id: 'jellyfish', en: 'Jellyfish', vi: 'Con sứa', ipa: '/ˈdʒel.i.fɪʃ/', soundText: 'Bồng bềnh!', emoji: '🪼', image: '', audio: '' },
      { id: 'starfish', en: 'Starfish', vi: 'Sao biển', ipa: '/ˈstɑːr.fɪʃ/', soundText: 'Lấp lánh!', emoji: '⭐', image: '', audio: '' },
      { id: 'dolphin', en: 'Dolphin', vi: 'Cá heo', ipa: '/ˈdɑːl.fɪn/', soundText: 'Éc éc!', emoji: '🐬', image: '', audio: '' },
      { id: 'duck', en: 'Duck', vi: 'Con vịt', ipa: '/dʌk/', soundText: 'Cạp cạp!', emoji: '🦆', image: '', audio: '' },
      { id: 'butterfly', en: 'Butterfly', vi: 'Con bướm', ipa: '/ˈbʌt.ə.flaɪ/', soundText: 'Rập rờn!', emoji: '🦋', image: '', audio: '' },
      { id: 'bat', en: 'Bat', vi: 'Con dơi', ipa: '/bæt/', soundText: 'Chít chít!', emoji: '🦇', image: '', audio: '' },
      { id: 'pigeon', en: 'Pigeon', vi: 'Con chim bồ câu', ipa: '/ˈpɪdʒ.ən/', soundText: 'Gù gù!', emoji: '🕊️', image: '', audio: '' },
      { id: 'tortoise', en: 'Tortoise', vi: 'Con rùa', ipa: '/ˈtɔː.təs/', soundText: 'Chậm chậm!', emoji: '🐢', image: '', audio: '' },
      { id: 'goose', en: 'Goose', vi: 'Con ngỗng', ipa: '/ɡuːs/', soundText: 'Quác quác!', emoji: '🪿', image: '', audio: '' },
      { id: 'seal', en: 'Seal', vi: 'Con hải cẩu', ipa: '/siːl/', soundText: 'Âu âu!', emoji: '🦭', image: '', audio: '' },
      { id: 'otter', en: 'Otter', vi: 'Con rái cá', ipa: '/ˈɒt.ər/', soundText: 'Lách tách!', emoji: '🦦', image: '', audio: '' },
      { id: 'octopus', en: 'Octopus', vi: 'Bạch tuộc', ipa: '/ˈɒk.tə.pəs/', soundText: 'Ngọ nguậy!', emoji: '🐙', image: '', audio: '' },
      { id: 'whale', en: 'Whale', vi: 'Cá voi', ipa: '/weɪl/', soundText: 'Uuu uuu!', emoji: '🐋', image: '', audio: '' },
      { id: 'eagle', en: 'Eagle', vi: 'Đại bàng', ipa: '/ˈiː.ɡəl/', soundText: 'Kiéc kiéc!', emoji: '🦅', image: '', audio: '' },
      { id: 'snake', en: 'Snake', vi: 'Rắn', ipa: '/sneɪk/', soundText: 'Xì xì!', emoji: '🐍', image: '', audio: '' },
      { id: 'shark', en: 'Shark', vi: 'Cá mập', ipa: '/ʃɑːk/', soundText: 'Ngoạm ngoạm!', emoji: '🦈', image: '', audio: '' },
      { id: 'hedgehog', en: 'Hedgehog', vi: 'Nhím', ipa: '/ˈhedʒ.hɒɡ/', soundText: 'Khụt khịt!', emoji: '🦔', image: '', audio: '' },
      { id: 'fox', en: 'Fox', vi: 'Cáo', ipa: '/fɒks/', soundText: 'Ẳng ẳng!', emoji: '🦊', image: '', audio: '' },
      { id: 'rabbit', en: 'Rabbit', vi: 'Thỏ', ipa: '/ˈræb.ɪt/', soundText: 'Nhảy nhảy!', emoji: '🐇', image: '', audio: '' },
      { id: 'chicken', en: 'Chicken', vi: 'Gà', ipa: '/ˈtʃɪk.ɪn/', soundText: 'Cục ta cục tác!', emoji: '🐔', image: '', audio: '' },
      { id: 'cow', en: 'Cow', vi: 'Bò', ipa: '/kaʊ/', soundText: 'Ụm bò!', emoji: '🐄', image: '', audio: '' },
      { id: 'pig', en: 'Pig', vi: 'Heo', ipa: '/pɪɡ/', soundText: 'Ụt ịt!', emoji: '🐖', image: '', audio: '' },
      { id: 'deer', en: 'Deer', vi: 'Nai', ipa: '/dɪər/', soundText: 'Lộc cộc!', emoji: '🦌', image: '', audio: '' }
    ]
  },
  {
    id: 'more-vehicles',
    nameVi: 'Phương tiện mở rộng',
    nameEn: 'More Vehicles',
    icon: '🚜',
    color: '#ea580c',
    isDefault: true,
    cards: []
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
  activeAudio: null,
  playToken: 0, // Mỗi lần phát mới sẽ tăng token để hủy chuỗi phát cũ
  sfxTimer: null,
  speechTimer: null,
  currentUtterance: null
};

const PAUSE_AFTER_SPEECH_MS = 500; // Nghỉ 0.5 giây giữa giọng đọc và âm thanh minh họa

// =====================================================================
// BỘ TỔNG HỢP ÂM THANH BẰNG WEB AUDIO API
// Tự tạo tiếng còi xe, tiếng con vật... cho từng card.id (~2.5 - 3 giây)
// Không cần tải file ngoài => chạy được ngay trên GitHub Pages.
// =====================================================================
const SoundFX = (() => {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  const SFX_LENGTH = 3.0;
  let ctx = null;
  let masterIn = null;
  let noiseBuf = null;
  let current = null;
  const bufferCache = new Map();
  const curveCache = new Map();

  const rand = (a, b) => a + Math.random() * (b - a);
  const has = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);

  function getCtx() {
    if (!AudioCtx) return null;
    if (!ctx) {
      ctx = new AudioCtx();
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.knee.value = 10;
      comp.ratio.value = 4;
      comp.attack.value = 0.003;
      comp.release.value = 0.25;
      const master = ctx.createGain();
      master.gain.value = 0.9;
      comp.connect(master);
      master.connect(ctx.destination);
      masterIn = comp;
    }
    return ctx;
  }

  // Gọi trong sự kiện click để "mở khóa" âm thanh trên iOS/Android
  function unlock() {
    const c = getCtx();
    if (!c) return;
    if (c.state === 'suspended') c.resume().catch(() => {});
    try {
      const b = c.createBuffer(1, 1, 22050);
      const s = c.createBufferSource();
      s.buffer = b;
      s.connect(c.destination);
      s.start(0);
    } catch {
      // ignore
    }
  }

  function getNoiseBuffer(c) {
    if (!noiseBuf || noiseBuf.sampleRate !== c.sampleRate) {
      noiseBuf = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
      const data = noiseBuf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    }
    return noiseBuf;
  }

  function driveCurve(amount) {
    if (!curveCache.has(amount)) {
      const n = 1024;
      const curve = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const x = (i * 2) / n - 1;
        curve[i] = ((1 + amount) * x) / (1 + amount * Math.abs(x));
      }
      curveCache.set(amount, curve);
    }
    return curveCache.get(amount);
  }

  // ---- Các hàm tạo đường bao (envelope) ----
  function env(param, start, dur, peak, attack = 0.01, release = 0.05) {
    const a = Math.min(attack, dur * 0.5);
    const r = Math.min(release, dur - a);
    param.setValueAtTime(0.0001, start);
    param.linearRampToValueAtTime(peak, start + a);
    param.setValueAtTime(peak, start + dur - r);
    param.linearRampToValueAtTime(0.0001, start + dur);
  }

  function perc(param, start, peak, decay, attack = 0.003) {
    param.setValueAtTime(0.0001, start);
    param.linearRampToValueAtTime(peak, start + attack);
    param.exponentialRampToValueAtTime(0.0001, start + attack + decay);
  }

  // points: [[thời điểm tương đối, giá trị], ...]
  function ramp(param, start, points, exp = false) {
    if (typeof points === 'number') {
      param.setValueAtTime(points, start);
      return;
    }
    points.forEach(([dt, v], i) => {
      if (i === 0) param.setValueAtTime(v, start + dt);
      else if (exp) param.exponentialRampToValueAtTime(Math.max(v, 0.0001), start + dt);
      else param.linearRampToValueAtTime(v, start + dt);
    });
  }

  // Bộ công cụ dựng âm thanh cho từng lần phát
  function makeKit(c, out, sources) {
    const k = { ctx: c, out, env, perc, ramp };

    k.gain = (v = 1, dest = out) => {
      const g = c.createGain();
      g.gain.value = v;
      if (dest) g.connect(dest);
      return g;
    };

    k.filter = (type, freq, Q = 1, dest = out) => {
      const f = c.createBiquadFilter();
      f.type = type;
      f.frequency.value = freq;
      f.Q.value = Q;
      if (dest) f.connect(dest);
      return f;
    };

    k.shaper = (amount, dest = out) => {
      const s = c.createWaveShaper();
      s.curve = driveCurve(amount);
      s.oversample = '2x';
      s.connect(dest);
      return s;
    };

    k.osc = (type, freq, start, stop, dest) => {
      const o = c.createOscillator();
      o.type = type;
      o.frequency.value = freq;
      o.connect(dest);
      o.start(start);
      o.stop(stop + 0.05);
      sources.push(o);
      return o;
    };

    k.noise = (start, stop, dest) => {
      const s = c.createBufferSource();
      s.buffer = getNoiseBuffer(c);
      s.loop = true;
      s.connect(dest);
      s.start(start, Math.random() * 1.5);
      s.stop(stop + 0.05);
      sources.push(s);
      return s;
    };

    // LFO điều chế một hoặc nhiều tham số
    k.lfo = (type, rate, depth, start, stop, ...params) => {
      const g = k.gain(depth, null);
      params.forEach((p) => g.connect(p));
      k.osc(type, rate, start, stop, g);
      return g;
    };

    // Một nốt dao động có đường bao
    k.tone = (type, freq, start, dur, o = {}) => {
      const g = k.gain(0, o.dest || out);
      if (o.perc) perc(g.gain, start, o.gain ?? 0.3, dur);
      else env(g.gain, start, dur, o.gain ?? 0.3, o.attack ?? 0.01, o.release ?? 0.05);
      const osc = k.osc(type, freq, start, start + dur, g);
      if (o.to) {
        osc.frequency.setValueAtTime(freq, start);
        osc.frequency.exponentialRampToValueAtTime(o.to, start + dur);
      }
      if (o.detune) osc.detune.value = o.detune;
      return osc;
    };

    // Một đoạn tiếng ồn (gió, nước, hơi xì, tiếng click...)
    k.noiseNote = (start, dur, o = {}) => {
      const g = k.gain(0, o.dest || out);
      const f = k.filter(o.type || 'bandpass', o.freq || 1000, o.Q ?? 1, g);
      if (o.to) {
        f.frequency.setValueAtTime(o.freq || 1000, start);
        f.frequency.exponentialRampToValueAtTime(o.to, start + dur);
      }
      if (o.perc) perc(g.gain, start, o.gain ?? 0.3, dur);
      else env(g.gain, start, dur, o.gain ?? 0.3, o.attack ?? 0.01, o.release ?? 0.05);
      k.noise(start, start + dur, f);
      return { g, f };
    };

    // "Giọng" tổng hợp cho tiếng con vật: dao động + formant + độ rè + hơi thở
    k.voice = (start, dur, o = {}) => {
      const g = k.gain(0, o.dest || out);
      env(g.gain, start, dur, o.gain ?? 0.35, o.attack ?? 0.03, o.release ?? 0.08);
      const pre = k.gain(1, null);
      const formants = o.formants || [{ type: 'lowpass', f: o.lowpass || 1200, q: 0.7, g: 1 }];
      formants.forEach((fm) => {
        const fg = k.gain(fm.g ?? 1, g);
        const flt = k.filter(fm.type || 'bandpass', fm.f, fm.q ?? 4, fg);
        if (fm.to) {
          flt.frequency.setValueAtTime(fm.f, start);
          flt.frequency.linearRampToValueAtTime(fm.to, start + dur);
        }
        pre.connect(flt);
      });
      let input = pre;
      if (o.drive) input = k.shaper(o.drive, pre);
      if (o.rough) {
        const d = o.rough.depth ?? 0.6;
        const am = k.gain(1 - d / 2, input);
        k.lfo(o.rough.wave || 'square', o.rough.rate, d / 2, start, start + dur, am.gain);
        input = am;
      }
      const osc = k.osc(o.wave || 'sawtooth', 150, start, start + dur, input);
      ramp(osc.frequency, start, o.pitch ?? 150);
      if (o.vibrato) k.lfo('sine', o.vibrato.rate, o.vibrato.depth, start, start + dur, osc.frequency);
      if (o.noise) k.noise(start, start + dur, k.gain(o.noise, input));
      return osc;
    };

    return k;
  }

  // ---- Âm thanh dùng chung ----
  function bubble(k, s, gain = 0.12) {
    const f = rand(350, 800);
    k.tone('sine', f, s, rand(0.05, 0.1), { to: f * rand(2, 3), gain, attack: 0.005, release: 0.03 });
  }

  function bell(k, s, f, gain, decay) {
    const partials = [[1, 1, 1], [2.32, 0.5, 0.7], [3.95, 0.3, 0.5], [5.4, 0.18, 0.35]];
    partials.forEach(([ratio, amp, dk]) => {
      k.tone('sine', f * ratio, s, decay * dk, { gain: gain * amp, perc: true });
    });
  }

  // =================================================================
  // THƯ VIỆN ÂM THANH THEO card.id  (t = thời điểm bắt đầu)
  // =================================================================
  const SOUNDS = {
    // ---------- PHƯƠNG TIỆN ----------
    car(k, t) {
      // Động cơ nổ nhẹ + còi "bíp bíp"
      const eng = k.filter('lowpass', 260, 1);
      k.tone('sawtooth', 46, t, 2.85, { gain: 0.25, attack: 0.25, release: 0.4, dest: eng });
      const lp = k.filter('lowpass', 2600, 0.7);
      [[0.1, 0.2], [0.42, 0.2], [1.15, 0.2], [1.47, 0.8]].forEach(([s, d]) => {
        k.tone('square', 415, t + s, d, { gain: 0.13, attack: 0.01, release: 0.04, dest: lp });
        k.tone('square', 523, t + s, d, { gain: 0.11, attack: 0.01, release: 0.04, dest: lp });
      });
    },

    bus(k, t) {
      // Còi trầm "píp píp" + phanh hơi "xì..."
      const eng = k.filter('lowpass', 220, 1);
      k.tone('sawtooth', 38, t, 2.9, { gain: 0.3, attack: 0.2, release: 0.3, dest: eng });
      const lp = k.filter('lowpass', 1800, 0.8);
      [[0.1, 0.32], [0.55, 0.32]].forEach(([s, d]) => {
        k.tone('sawtooth', 311, t + s, d, { gain: 0.14, release: 0.05, dest: lp });
        k.tone('sawtooth', 370, t + s, d, { gain: 0.12, release: 0.05, dest: lp });
      });
      k.noiseNote(t + 1.25, 0.06, { type: 'bandpass', freq: 1200, Q: 2, gain: 0.4, perc: true });
      k.noiseNote(t + 1.35, 1.1, { type: 'highpass', freq: 3500, Q: 0.7, gain: 0.22, attack: 0.02, release: 0.7 });
    },

    'fire-truck'(k, t) {
      // Còi hú trầm bổng (wail) lên xuống chậm
      const D = 2.9;
      const lp = k.filter('lowpass', 2800, 0.8);
      const g = k.gain(0, lp);
      k.env(g.gain, t, D, 0.2, 0.15, 0.3);
      const pts = [[0, 420], [1.05, 1150], [1.25, 1150], [1.75, 560], [2.55, 1150], [D, 900]];
      ['sawtooth', 'triangle'].forEach((type, i) => {
        const o = k.osc(type, 420, t, t + D, g);
        o.detune.value = i ? 6 : 0;
        k.ramp(o.frequency, t, pts);
      });
      const eng = k.filter('lowpass', 200, 1);
      k.tone('sawtooth', 40, t, D, { gain: 0.2, attack: 0.2, release: 0.3, dest: eng });
    },

    'police-car'(k, t) {
      // Còi hú nhanh (yelp) liên tục
      const D = 2.85;
      const lp = k.filter('lowpass', 3200, 0.8);
      const g = k.gain(0, lp);
      k.env(g.gain, t, D, 0.18, 0.05, 0.25);
      const o1 = k.osc('sawtooth', 1050, t, t + D, g);
      const o2 = k.osc('triangle', 1050, t, t + D, g);
      [o1, o2].forEach((o) => k.ramp(o.frequency, t, [[0, 600], [0.4, 1050]]));
      const mod = k.lfo('triangle', 5, 380, t, t + D, o1.frequency, o2.frequency);
      mod.gain.setValueAtTime(0, t);
      mod.gain.linearRampToValueAtTime(380, t + 0.4);
    },

    ambulance(k, t) {
      // Còi hai tông "Weee - ooo" (hi-lo)
      const D = 2.8;
      const lp = k.filter('lowpass', 2600, 0.7);
      const g = k.gain(0, lp);
      k.env(g.gain, t, D, 0.2, 0.04, 0.2);
      const pts = [];
      for (let i = 0; i < 6; i++) {
        const f = i % 2 ? 740 : 960;
        pts.push([i * 0.46, f], [i * 0.46 + 0.42, f]);
      }
      ['triangle', 'sawtooth'].forEach((type, i) => {
        const o = k.osc(type, 960, t, t + D, k.gain(i ? 0.5 : 1, g));
        k.ramp(o.frequency, t, pts);
      });
    },

    airplane(k, t) {
      // Máy bay phản lực "vù vù" bay ngang qua
      const D = 2.95;
      const swell = (param, peak) => {
        param.setValueAtTime(0.0001, t);
        param.linearRampToValueAtTime(peak * 0.25, t + 0.5);
        param.linearRampToValueAtTime(peak, t + 1.5);
        param.linearRampToValueAtTime(peak * 0.3, t + 2.4);
        param.linearRampToValueAtTime(0.0001, t + D);
      };
      const bp = k.filter('bandpass', 400, 0.7);
      k.ramp(bp.frequency, t, [[0, 350], [1.5, 1800], [D, 450]], true);
      const ng = k.gain(0, bp);
      swell(ng.gain, 0.8);
      k.noise(t, t + D, ng);
      const lp = k.filter('lowpass', 1500, 0.7);
      const tg = k.gain(0, lp);
      swell(tg.gain, 0.1);
      const o = k.osc('sawtooth', 640, t, t + D, tg);
      k.ramp(o.frequency, t, [[0, 640], [1.4, 600], [1.8, 470], [D, 440]]);
      const rl = k.filter('lowpass', 180, 1);
      const rg = k.gain(0, rl);
      swell(rg.gain, 0.6);
      k.noise(t, t + D, rg);
    },

    train(k, t) {
      // "Xình xịch" nhanh dần + còi tàu hơi nước "tu tu"
      let x = 0;
      let gap = 0.3;
      let i = 0;
      while (x < 2.8) {
        const accent = i % 4 === 0;
        k.noiseNote(t + x, 0.13, { type: 'bandpass', freq: accent ? 900 : 1600, Q: 0.9, gain: accent ? 0.45 : 0.25, perc: true });
        x += gap;
        gap = Math.max(0.19, gap * 0.95);
        i++;
      }
      const wl = k.filter('lowpass', 2200, 0.7);
      const whistle = (s, d) => {
        [466, 587, 698].forEach((f) => {
          const o = k.tone('sawtooth', f, t + s, d, { gain: 0.08, attack: 0.07, release: 0.15, dest: wl });
          k.lfo('sine', 5.5, f * 0.006, t + s, t + s + d, o.frequency);
        });
        k.noiseNote(t + s, d, { type: 'bandpass', freq: 2500, Q: 1.5, gain: 0.1, attack: 0.05, release: 0.15 });
      };
      whistle(0.1, 0.45);
      whistle(0.75, 1.15);
    },

    'cruise-ship'(k, t) {
      // Còi tàu thủy trầm "tu... tu..." + sóng nước
      const lp = k.filter('lowpass', 520, 1.5);
      const horn = (s, d) => {
        k.tone('sawtooth', 98, t + s, d, { gain: 0.3, attack: 0.15, release: 0.35, dest: lp });
        k.tone('sawtooth', 147, t + s, d, { gain: 0.22, attack: 0.18, release: 0.35, dest: lp, detune: 4 });
      };
      horn(0.05, 1.1);
      horn(1.45, 1.4);
      const wl = k.filter('lowpass', 500, 0.5);
      const wg = k.gain(0, wl);
      k.ramp(wg.gain, t, [[0, 0.0001], [0.8, 0.15], [1.6, 0.05], [2.4, 0.15], [2.9, 0.0001]]);
      k.noise(t, t + 2.9, wg);
    },

    helicopter(k, t) {
      // Cánh quạt "phạch phạch" + tua-bin rít
      const D = 2.9;
      const rate = 11;
      const lp = k.filter('lowpass', 900, 0.8);
      const chop = k.gain(0.0001, lp);
      k.noise(t, t + D, chop);
      const body = k.filter('lowpass', 150, 1);
      const thump = k.gain(0.0001, body);
      k.osc('triangle', 55, t, t + D, thump);
      for (let x = 0; x < D - 0.08; x += 1 / rate) {
        const amp = Math.max(0.15, Math.min(1, (x + 0.1) / 0.5, (D - x) / 0.4));
        const s = t + x;
        chop.gain.setValueAtTime(0.0001, s);
        chop.gain.linearRampToValueAtTime(0.7 * amp, s + 0.006);
        chop.gain.exponentialRampToValueAtTime(0.02, s + 0.075);
        thump.gain.setValueAtTime(0.0001, s);
        thump.gain.linearRampToValueAtTime(0.8 * amp, s + 0.006);
        thump.gain.exponentialRampToValueAtTime(0.01, s + 0.07);
      }
      k.tone('sine', 1250, t, D, { gain: 0.03, attack: 0.5, release: 0.4 });
    },

    submarine(k, t) {
      // Sóng sonar "píng..." + bong bóng nước
      const ping = (s, g) => {
        k.tone('sine', 1180, t + s, 1.2, { gain: g, perc: true });
        k.tone('sine', 1180 * 2.01, t + s, 0.4, { gain: g * 0.15, perc: true });
      };
      ping(0.05, 0.35);
      ping(0.5, 0.08);
      ping(1.5, 0.35);
      ping(1.95, 0.08);
      for (let i = 0; i < 18; i++) bubble(k, t + rand(0.2, 2.75), rand(0.06, 0.14));
      k.noiseNote(t, 2.9, { type: 'lowpass', freq: 220, Q: 0.8, gain: 0.3, attack: 0.4, release: 0.5 });
    },

    // ---------- PHƯƠNG TIỆN MỞ RỘNG ----------
    bicycle(k, t) {
      // Chuông xe đạp "kính coong" + tiếng líp xe
      bell(k, t + 0.05, 2600, 0.3, 0.6);
      bell(k, t + 0.38, 2050, 0.32, 1.1);
      bell(k, t + 1.45, 2600, 0.28, 0.6);
      bell(k, t + 1.78, 2050, 0.3, 1.5);
      for (let x = 0.1; x < 1.3; x += 0.07) {
        k.noiseNote(t + x, 0.012, { type: 'highpass', freq: 4500, Q: 0.7, gain: 0.05, perc: true });
      }
    },

    motorbike(k, t) {
      // Rồ ga "brừm brừm"
      const D = 2.85;
      const pts = [[0, 30], [0.35, 32], [0.8, 105], [1.25, 45], [1.85, 125], [2.4, 48], [D, 34]];
      const lp = k.filter('lowpass', 500, 2);
      k.ramp(lp.frequency, t, [[0, 400], [0.8, 1500], [1.25, 600], [1.85, 1800], [2.4, 600], [D, 400]]);
      const g = k.gain(0, lp);
      k.env(g.gain, t, D, 0.35, 0.1, 0.3);
      const sh = k.shaper(4, g);
      const o1 = k.osc('sawtooth', 30, t, t + D, sh);
      k.ramp(o1.frequency, t, pts);
      const o2 = k.osc('square', 15, t, t + D, k.gain(0.6, sh));
      k.ramp(o2.frequency, t, pts.map(([x, f]) => [x, f / 2]));
      k.noiseNote(t, D, { type: 'lowpass', freq: 600, Q: 0.7, gain: 0.08, attack: 0.1, release: 0.3 });
    },

    excavator(k, t) {
      // Máy diesel rền + thủy lực rít + gàu đổ đất "rầm"
      const D = 2.9;
      const lp = k.filter('lowpass', 320, 1.2);
      const g = k.gain(0, lp);
      k.env(g.gain, t, D, 0.4, 0.15, 0.3);
      const am = k.gain(0.7, g);
      k.lfo('sine', 9, 0.3, t, t + D, am.gain);
      const sh = k.shaper(3, am);
      k.osc('sawtooth', 34, t, t + D, sh);
      k.osc('square', 68, t, t + D, k.gain(0.4, sh));
      k.tone('triangle', 280, t + 0.3, 1.1, { gain: 0.07, attack: 0.15, release: 0.2, to: 520 });
      k.tone('triangle', 520, t + 1.55, 0.8, { gain: 0.06, attack: 0.1, release: 0.2, to: 300 });
      bell(k, t + 1.42, 480, 0.18, 0.4);
      k.noiseNote(t + 1.45, 0.9, { type: 'lowpass', freq: 900, Q: 0.7, gain: 0.4, attack: 0.03, release: 0.6 });
      k.tone('sine', 95, t + 1.45, 0.3, { to: 38, gain: 0.6, perc: true });
      bell(k, t + 2.35, 520, 0.15, 0.35);
      k.tone('sine', 90, t + 2.35, 0.25, { to: 40, gain: 0.4, perc: true });
    },

    'cement-mixer'(k, t) {
      // Động cơ + bồn trộn quay "xoay xoay" lạo xạo sỏi đá
      const D = 2.9;
      const lp = k.filter('lowpass', 280, 1);
      const g = k.gain(0, lp);
      k.env(g.gain, t, D, 0.3, 0.2, 0.3);
      k.osc('sawtooth', 40, t, t + D, k.shaper(2.5, g));
      const sg = k.gain(0, k.out);
      k.env(sg.gain, t, D, 0.35, 0.3, 0.3);
      const bp = k.filter('bandpass', 450, 0.8, sg);
      const am = k.gain(0.55, bp);
      k.lfo('sine', 1.3, 0.45, t, t + D, am.gain);
      k.noise(t, t + D, am);
      for (let i = 0; i < 70; i++) {
        const x = rand(0.05, D - 0.1);
        const density = 0.5 + 0.5 * Math.sin(2 * Math.PI * 1.3 * x);
        if (Math.random() > density) continue;
        k.noiseNote(t + x, rand(0.015, 0.04), { type: 'bandpass', freq: rand(1500, 4000), Q: 2, gain: rand(0.08, 0.2), perc: true });
      }
    },

    'race-car'(k, t) {
      // Xe đua F1 sang số rú ga tốc độ cao + vút qua
      const D = 2.85;
      const pts = [[0, 85], [0.7, 240], [0.78, 150], [1.55, 330], [1.63, 210], [2.35, 420], [D, 175]];
      const lp = k.filter('lowpass', 900, 1.8);
      k.ramp(lp.frequency, t, [[0, 700], [0.7, 2400], [0.78, 1400], [1.55, 3000], [2.35, 3600], [D, 1100]]);
      const g = k.gain(0, lp);
      k.env(g.gain, t, D, 0.3, 0.08, 0.3);
      const sh = k.shaper(4, g);
      const o1 = k.osc('sawtooth', 85, t, t + D, sh);
      k.ramp(o1.frequency, t, pts);
      const o2 = k.osc('triangle', 170, t, t + D, k.gain(0.45, sh));
      k.ramp(o2.frequency, t, pts.map(([x, f]) => [x, f * 2]));
      k.noiseNote(t + 1.45, 1.3, { type: 'bandpass', freq: 700, to: 1900, Q: 0.8, gain: 0.22, attack: 0.35, release: 0.5 });
    },

    scooter(k, t) {
      // Động cơ xe tay ga / xe điện lướt êm + còi điện "bíp bíp"
      const o1 = k.tone('sine', 180, t + 0.05, 2.75, { gain: 0.22, attack: 0.2, release: 0.35 });
      k.ramp(o1.frequency, t + 0.05, [[0, 180], [1.1, 460], [2.1, 520], [2.75, 360]]);
      const o2 = k.tone('triangle', 360, t + 0.05, 2.75, { gain: 0.08, attack: 0.2, release: 0.35 });
      k.ramp(o2.frequency, t + 0.05, [[0, 360], [1.1, 920], [2.1, 1040], [2.75, 720]]);
      [0.32, 0.58].forEach((s) => {
        k.tone('triangle', 880, t + s, 0.14, { gain: 0.18, attack: 0.008, release: 0.04 });
        k.tone('sine', 1320, t + s, 0.14, { gain: 0.1, attack: 0.008, release: 0.04 });
      });
      k.noiseNote(t + 0.15, 2.6, { type: 'bandpass', freq: 1400, Q: 0.8, gain: 0.08, attack: 0.4, release: 0.5 });
    },

    tricycle(k, t) {
      // Kèn bóp cao su vui nhộn "píp píp!" + tiếng bánh lăn lách cách
      const fm = [{ f: 1100, q: 3, g: 2.5 }, { f: 2200, q: 4, g: 1.2 }];
      [[0.08, 0.22, 520], [0.38, 0.26, 560], [1.35, 0.22, 520], [1.65, 0.3, 580]].forEach(([s, d, f]) => {
        k.voice(t + s, d, { pitch: [[0, f], [d * 0.5, f * 1.08], [d, f * 0.94]], formants: fm, gain: 0.38, attack: 0.015, release: 0.06, drive: 1.5 });
      });
      for (let x = 0.05; x < 2.8; x += 0.11) {
        k.noiseNote(t + x, 0.014, { type: 'highpass', freq: 3800, Q: 0.8, gain: 0.07, perc: true });
      }
    },

    taxi(k, t) {
      // Xe phố lướt tới + còi taxi "bíp bíp" thân thiện + xi-nhan tích tắc
      const eng = k.filter('lowpass', 320, 1);
      const eo = k.tone('sawtooth', 52, t, 2.85, { gain: 0.24, attack: 0.2, release: 0.35, dest: eng });
      k.ramp(eo.frequency, t, [[0, 52], [0.9, 86], [1.8, 60], [2.85, 50]]);
      const lp = k.filter('lowpass', 2500, 0.7);
      [[0.15, 0.14], [0.35, 0.2]].forEach(([s, d]) => {
        k.tone('square', 466, t + s, d, { gain: 0.13, attack: 0.008, release: 0.03, dest: lp });
        k.tone('square', 587, t + s, d, { gain: 0.11, attack: 0.008, release: 0.03, dest: lp });
      });
      [0.85, 1.18, 1.51, 1.84, 2.17, 2.5].forEach((s, i) => {
        k.tone('sine', i % 2 ? 1450 : 2100, t + s, 0.03, { gain: 0.18, perc: true });
      });
    },

    'school-bus'(k, t) {
      // Còi xe buýt thân thiện + tiếng cửa xếp mở "xì..." + chuông báo
      const eng = k.filter('lowpass', 240, 1);
      k.tone('sawtooth', 42, t, 2.85, { gain: 0.26, attack: 0.2, release: 0.3, dest: eng });
      const lp = k.filter('lowpass', 1900, 0.8);
      [[0.08, 0.24], [0.42, 0.3]].forEach(([s, d]) => {
        k.tone('sawtooth', 330, t + s, d, { gain: 0.14, release: 0.05, dest: lp });
        k.tone('sawtooth', 415, t + s, d, { gain: 0.12, release: 0.05, dest: lp });
      });
      k.noiseNote(t + 1.05, 0.65, { type: 'bandpass', freq: 1800, to: 650, Q: 1.2, gain: 0.28, attack: 0.03, release: 0.35 });
      bell(k, t + 1.85, 1046.5, 0.22, 0.9);
    },

    tram(k, t) {
      // Chuông tàu điện "leng keng leng keng" + động cơ điện lướt ray
      [0.08, 0.28, 0.48, 1.35, 1.55, 1.75].forEach((s) => bell(k, t + s, 1480, 0.24, 0.55));
      const lp = k.filter('lowpass', 700, 1);
      const o = k.tone('sawtooth', 110, t + 0.05, 2.8, { gain: 0.14, attack: 0.3, release: 0.4, dest: lp });
      k.ramp(o.frequency, t + 0.05, [[0, 110], [1.4, 210], [2.8, 170]]);
      k.noiseNote(t + 0.1, 2.75, { type: 'bandpass', freq: 900, Q: 1.5, gain: 0.08, attack: 0.3, release: 0.4 });
    },

    subway(k, t) {
      // Chuông báo ga tàu điện ngầm 3 nốt + cửa đóng + mô-tơ điện tăng tốc
      [659.25, 880, 783.99].forEach((f, i) => bell(k, t + 0.05 + i * 0.22, f, 0.22, 0.65));
      k.noiseNote(t + 0.9, 0.35, { type: 'highpass', freq: 2600, Q: 0.7, gain: 0.2, attack: 0.02, release: 0.2 });
      const o1 = k.tone('sine', 140, t + 1.3, 1.55, { gain: 0.22, attack: 0.15, release: 0.3 });
      const o2 = k.tone('triangle', 280, t + 1.3, 1.55, { gain: 0.1, attack: 0.15, release: 0.3 });
      k.ramp(o1.frequency, t + 1.3, [[0, 140], [0.7, 290], [1.55, 460]]);
      k.ramp(o2.frequency, t + 1.3, [[0, 280], [0.7, 580], [1.55, 920]]);
    },

    'high-speed-train'(k, t) {
      // Còi tàu cao tốc hiện đại + tiếng gió lướt siêu tốc qua đường ray
      const D = 2.9;
      const lp = k.filter('lowpass', 2400, 0.8);
      [587.33, 880].forEach((f) => k.tone('sawtooth', f, t + 0.08, 0.55, { gain: 0.11, attack: 0.04, release: 0.15, dest: lp }));
      const bp = k.filter('bandpass', 400, 0.8);
      k.ramp(bp.frequency, t, [[0, 350], [1.35, 2400], [D, 480]], true);
      const ng = k.gain(0, bp);
      k.ramp(ng.gain, t, [[0, 0.0001], [0.6, 0.25], [1.35, 0.85], [2.2, 0.3], [D, 0.0001]]);
      k.noise(t, t + D, ng);
      for (let x = 0.7; x < 2.75; x += 0.14) {
        k.noiseNote(t + x, 0.03, { type: 'bandpass', freq: 1400, Q: 2, gain: 0.14, perc: true });
      }
    },

    'steam-train'(k, t) {
      // Đầu máy xe lửa hơi nước "xình xịch" + còi hơi trầm cổ điển + xả hơi
      for (let i = 0; i < 11; i++) {
        const s = 0.05 + i * 0.24;
        const acc = i % 2 === 0;
        k.noiseNote(t + s, 0.14, { type: 'bandpass', freq: acc ? 750 : 1300, Q: 1, gain: acc ? 0.42 : 0.24, perc: true });
      }
      const wl = k.filter('lowpass', 1800, 0.7);
      [[0.15, 0.5], [0.85, 1.1]].forEach(([s, d]) => {
        [293.66, 369.99, 440].forEach((f) => k.tone('sawtooth', f, t + s, d, { gain: 0.09, attack: 0.08, release: 0.18, dest: wl }));
      });
      k.noiseNote(t + 2.05, 0.8, { type: 'highpass', freq: 2800, Q: 0.7, gain: 0.22, attack: 0.05, release: 0.5 });
    },

    truck(k, t) {
      // Còi hơi xe tải hạng nặng "Bòoooo! Bòoooo!" + động cơ diesel trầm
      const eng = k.filter('lowpass', 230, 1);
      k.tone('sawtooth', 36, t, 2.9, { gain: 0.3, attack: 0.2, release: 0.35, dest: eng });
      const lp = k.filter('lowpass', 1400, 0.9);
      [[0.12, 0.65], [0.98, 1.2]].forEach(([s, d]) => {
        [185, 233.08, 277.18].forEach((f, i) => {
          k.tone('sawtooth', f, t + s, d, { gain: i === 0 ? 0.16 : 0.11, attack: 0.04, release: 0.15, dest: lp, detune: i * 3 });
        });
      });
    },

    'dump-truck'(k, t) {
      // Còi lùi công trường "tít... tít... tít..." + ben thủy lực nâng & đổ thùng
      [0.08, 0.66, 1.24, 1.82].forEach((s) => {
        k.tone('square', 1080, t + s, 0.24, { gain: 0.14, attack: 0.008, release: 0.03, dest: k.filter('lowpass', 2800, 0.7) });
      });
      k.tone('triangle', 230, t + 0.2, 1.75, { to: 510, gain: 0.09, attack: 0.15, release: 0.2 });
      bell(k, t + 2.05, 420, 0.2, 0.45);
      k.noiseNote(t + 2.08, 0.75, { type: 'lowpass', freq: 950, Q: 0.8, gain: 0.42, attack: 0.03, release: 0.5 });
      k.tone('sine', 95, t + 2.08, 0.28, { to: 38, gain: 0.5, perc: true });
    },

    bulldozer(k, t) {
      // Máy ủi / xe lu: động cơ rền + bánh xích sắt nghiến lạch cạch
      const D = 2.9;
      const lp = k.filter('lowpass', 300, 1.2);
      const g = k.gain(0, lp);
      k.env(g.gain, t, D, 0.38, 0.15, 0.3);
      const am = k.gain(0.7, g);
      k.lfo('sine', 11, 0.3, t, t + D, am.gain);
      k.osc('sawtooth', 35, t, t + D, k.shaper(3.5, am));
      for (let x = 0.1; x < 2.75; x += 0.19) {
        k.noiseNote(t + x, 0.045, { type: 'bandpass', freq: 1700, Q: 2.5, gain: 0.24, perc: true });
        k.tone('triangle', 140, t + x, 0.06, { to: 70, gain: 0.18, perc: true });
      }
      k.noiseNote(t + 0.3, 2.3, { type: 'lowpass', freq: 420, Q: 0.8, gain: 0.22, attack: 0.3, release: 0.4 });
    },

    crane(k, t) {
      // Cần cẩu: chuông cảnh báo "keng keng" + tời cáp cuốn lạch cạch + mô-tơ nâng
      [0.08, 0.58, 1.08].forEach((s) => bell(k, t + s, 1180, 0.22, 0.5));
      for (let x = 0.2; x < 2.65; x += 0.11) {
        k.noiseNote(t + x, 0.025, { type: 'bandpass', freq: 2400, Q: 3.5, gain: 0.22, perc: true });
      }
      const o = k.tone('sawtooth', 150, t + 0.25, 2.5, { to: 330, gain: 0.12, attack: 0.2, release: 0.35, dest: k.filter('lowpass', 900, 1) });
      k.lfo('sine', 6, 4, t + 0.25, t + 2.75, o.frequency);
    },

    'street-sweeper'(k, t) {
      // Xe quét đường: chổi xoay "xoẹt xoẹt" + phun tia nước + động cơ êm
      const eng = k.filter('lowpass', 260, 1);
      k.tone('sawtooth', 44, t, 2.9, { gain: 0.22, attack: 0.2, release: 0.3, dest: eng });
      for (let i = 0; i < 6; i++) {
        k.noiseNote(t + 0.08 + i * 0.45, 0.32, { type: 'bandpass', freq: 800, to: 2400, Q: 1.2, gain: 0.32, attack: 0.06, release: 0.16 });
      }
      k.noiseNote(t + 0.2, 2.5, { type: 'highpass', freq: 4200, Q: 0.7, gain: 0.08, attack: 0.3, release: 0.4 });
    },

    'cable-car'(k, t) {
      // Cáp treo: chuông báo rời ga + ròng rọc lướt cáp trên cao + gió núi
      bell(k, t + 0.08, 1318.5, 0.2, 0.8);
      bell(k, t + 0.38, 1567.98, 0.22, 1.0);
      const o = k.tone('sine', 165, t + 0.2, 2.6, { to: 205, gain: 0.16, attack: 0.35, release: 0.45 });
      k.lfo('sine', 4.5, 4, t + 0.2, t + 2.8, o.frequency);
      [0.95, 1.07, 2.05, 2.17].forEach((s) => {
        k.noiseNote(t + s, 0.04, { type: 'bandpass', freq: 1800, Q: 3, gain: 0.22, perc: true });
      });
      k.noiseNote(t + 0.15, 2.7, { type: 'bandpass', freq: 650, to: 1100, Q: 0.9, gain: 0.2, attack: 0.5, release: 0.6 });
    },

    'garbage-truck'(k, t) {
      // Xe chở rác: tiếng lật thùng kim loại + máy ép rác thủy lực + xì hơi
      [0.08, 0.24, 0.42].forEach((s, i) => {
        bell(k, t + s, 580 + i * 70, 0.18, 0.25);
        k.noiseNote(t + s, 0.06, { type: 'bandpass', freq: 2000, Q: 2, gain: 0.3, perc: true });
      });
      const lp = k.filter('lowpass', 650, 1.4);
      const g = k.gain(0, lp);
      k.env(g.gain, t + 0.6, 1.75, 0.32, 0.15, 0.25);
      const o = k.osc('sawtooth', 95, t + 0.6, t + 2.35, k.shaper(3, g));
      k.ramp(o.frequency, t + 0.6, [[0, 95], [0.9, 175], [1.75, 85]]);
      [1.05, 1.35, 1.68, 1.95].forEach((s) => {
        k.noiseNote(t + s, 0.12, { type: 'bandpass', freq: rand(900, 1900), Q: 1.5, gain: 0.32, perc: true });
      });
      k.noiseNote(t + 2.38, 0.45, { type: 'highpass', freq: 3200, Q: 0.7, gain: 0.22, attack: 0.02, release: 0.3 });
    },

    'road-roller'(k, t) {
      // Xe lu: nhịp trục sắt lăn chậm nặng nề "ình... ịch... ình... ịch..."
      for (let i = 0; i < 8; i++) {
        const s = 0.06 + i * 0.34;
        const heavy = i % 2 === 0;
        k.tone('sine', heavy ? 82 : 68, t + s, 0.22, { to: 34, gain: heavy ? 0.55 : 0.42, perc: true });
        k.noiseNote(t + s, 0.14, { type: 'lowpass', freq: 380, Q: 1, gain: 0.32, perc: true });
        if (!heavy) k.noiseNote(t + s + 0.08, 0.12, { type: 'highpass', freq: 2800, Q: 0.8, gain: 0.14, perc: true });
      }
      k.tone('sawtooth', 32, t, 2.85, { gain: 0.26, attack: 0.2, release: 0.35, dest: k.filter('lowpass', 180, 1) });
    },

    'police-motorcycle'(k, t) {
      // Mô tô cảnh sát: tiếng pô xe rồ ga + còi hú cảnh sát nhanh
      const D = 2.85;
      const engLp = k.filter('lowpass', 900, 1.5);
      const eg = k.gain(0, engLp);
      k.env(eg.gain, t, D, 0.26, 0.08, 0.3);
      const eo = k.osc('sawtooth', 42, t, t + D, k.shaper(3.5, eg));
      k.ramp(eo.frequency, t, [[0, 42], [0.7, 130], [1.2, 65], [2.1, 145], [D, 55]]);
      const sLp = k.filter('lowpass', 3200, 0.8);
      const sg = k.gain(0, sLp);
      k.env(sg.gain, t + 0.2, 2.5, 0.15, 0.05, 0.25);
      const so = k.osc('triangle', 1050, t + 0.2, t + 2.7, sg);
      k.lfo('triangle', 6, 360, t + 0.2, t + 2.7, so.frequency);
    },

    tractor(k, t) {
      // Máy kéo nông nghiệp nổ "pành pạch pành pạch" đặc trưng
      let s = 0.05;
      let step = 0.19;
      while (s < 2.75) {
        k.tone('sawtooth', 48, t + s, 0.11, { to: 36, gain: 0.45, perc: true, dest: k.filter('lowpass', 380, 1.2) });
        k.noiseNote(t + s, 0.06, { type: 'bandpass', freq: 650, Q: 1.5, gain: 0.28, perc: true });
        s += step;
        step = Math.max(0.125, step * 0.96);
      }
    },

    mower(k, t) {
      // Máy cắt cỏ / phun thuốc: mô-tơ quay vù vù + tiếng lá cỏ / phun sương
      const D = 2.85;
      const lp = k.filter('lowpass', 1100, 1.2);
      const g = k.gain(0, lp);
      k.env(g.gain, t, D, 0.24, 0.2, 0.3);
      const sh = k.shaper(2.5, g);
      const o1 = k.osc('sawtooth', 78, t, t + D, sh);
      k.ramp(o1.frequency, t, [[0, 62], [0.5, 96], [1.5, 88], [2.2, 98], [D, 75]]);
      k.osc('square', 190, t, t + D, k.gain(0.25, sh));
      k.noiseNote(t + 0.2, 2.5, { type: 'highpass', freq: 2800, Q: 0.7, gain: 0.14, attack: 0.3, release: 0.4 });
    },

    'monster-truck'(k, t) {
      // Động cơ địa hình V8 gầm rú mạnh mẽ + lốp nghiến đất đá
      const D = 2.85;
      const pts = [[0, 38], [0.45, 135], [0.95, 58], [1.7, 165], [2.3, 72], [D, 42]];
      const lp = k.filter('lowpass', 600, 2);
      k.ramp(lp.frequency, t, [[0, 450], [0.45, 1700], [0.95, 650], [1.7, 2100], [D, 480]]);
      const g = k.gain(0, lp);
      k.env(g.gain, t, D, 0.36, 0.08, 0.3);
      const sh = k.shaper(6, g);
      const o1 = k.osc('sawtooth', 38, t, t + D, sh);
      k.ramp(o1.frequency, t, pts);
      const o2 = k.osc('square', 19, t, t + D, k.gain(0.65, sh));
      k.ramp(o2.frequency, t, pts.map(([x, f]) => [x, f * 0.5]));
      k.noiseNote(t + 0.15, 2.5, { type: 'bandpass', freq: 900, Q: 0.8, gain: 0.16, attack: 0.2, release: 0.3 });
    },

    'tuk-tuk'(k, t) {
      // Xe tuk-tuk 3 bánh nổ "tạch tạch tạch" vui tai + còi "píp píp"
      for (let i = 0; i < 18; i++) {
        const s = 0.05 + i * 0.15;
        const f = i < 6 ? 62 : 84 + (i % 3) * 6;
        k.tone('sawtooth', f, t + s, 0.09, { gain: 0.32, perc: true, dest: k.filter('lowpass', 950, 1.4) });
      }
      [0.85, 1.08].forEach((s) => {
        k.tone('square', 680, t + s, 0.13, { gain: 0.13, attack: 0.008, release: 0.03, dest: k.filter('lowpass', 2400, 0.7) });
      });
    },

    sailboat(k, t) {
      // Sóng biển rì rào + gió thổi căng buồm + tiếng hải âu gọi xa xa
      const D = 2.9;
      const wl = k.filter('lowpass', 550, 0.6);
      const wg = k.gain(0, wl);
      k.ramp(wg.gain, t, [[0, 0.0001], [0.8, 0.28], [1.5, 0.1], [2.3, 0.28], [D, 0.0001]]);
      k.noise(t, t + D, wg);
      k.noiseNote(t + 0.3, 2.2, { type: 'bandpass', freq: 1100, to: 700, Q: 1, gain: 0.12, attack: 0.5, release: 0.6 });
      [0.55, 1.55].forEach((s, i) => {
        k.voice(t + s, 0.45, { pitch: [[0, 1350 - i * 80], [0.12, 1750 - i * 80], [0.45, 980]], formants: [{ f: 2200, q: 3, g: 2.5 }], noise: 0.1, gain: 0.22, attack: 0.03, release: 0.18 });
      });
    },

    rowboat(k, t) {
      // Tiếng mái chèo khua nước "õm... rào... õm... rào..." + giọt nước rơi
      [0.1, 1.05, 2.0].forEach((s) => {
        k.tone('sine', 190, t + s, 0.14, { to: 85, gain: 0.32, perc: true });
        k.noiseNote(t + s + 0.04, 0.55, { type: 'bandpass', freq: 650, to: 1800, Q: 1.1, gain: 0.32, attack: 0.06, release: 0.35 });
        for (let j = 0; j < 4; j++) bubble(k, t + s + 0.35 + rand(0, 0.35), 0.08);
      });
    },

    speedboat(k, t) {
      // Ca-nô / mô-tơ nước rồ máy rẽ sóng trắng xóa
      const D = 2.85;
      const lp = k.filter('lowpass', 1200, 1.2);
      const g = k.gain(0, lp);
      k.env(g.gain, t, D, 0.26, 0.15, 0.3);
      const o = k.osc('sawtooth', 65, t, t + D, k.shaper(3, g));
      k.ramp(o.frequency, t, [[0, 65], [0.8, 155], [2.2, 170], [D, 110]]);
      k.noiseNote(t + 0.1, 2.7, { type: 'bandpass', freq: 1300, Q: 0.7, gain: 0.3, attack: 0.25, release: 0.4 });
      for (let i = 0; i < 8; i++) bubble(k, t + rand(0.2, 2.7), 0.07);
    },

    ferry(k, t) {
      // Còi phà / tàu thủy ấm vang "Tuuu... Tuuu..." + chân vịt rẽ nước
      const lp = k.filter('lowpass', 680, 1.3);
      [[0.08, 0.85], [1.2, 1.25]].forEach(([s, d]) => {
        k.tone('sawtooth', 138.59, t + s, d, { gain: 0.26, attack: 0.1, release: 0.25, dest: lp });
        k.tone('sawtooth', 207.65, t + s, d, { gain: 0.18, attack: 0.12, release: 0.25, dest: lp, detune: 4 });
      });
      k.noiseNote(t, 2.9, { type: 'lowpass', freq: 480, Q: 0.7, gain: 0.2, attack: 0.3, release: 0.4 });
    },

    icebreaker(k, t) {
      // Tàu phá băng: động cơ trầm + tiếng băng nứt vỡ răng rắc
      const eng = k.filter('lowpass', 220, 1);
      k.tone('sawtooth', 42, t, 2.9, { gain: 0.28, attack: 0.2, release: 0.3, dest: eng });
      [0.2, 0.55, 1.05, 1.35, 1.9, 2.25].forEach((s) => {
        k.noiseNote(t + s, 0.08, { type: 'highpass', freq: 2200, Q: 1.2, gain: 0.45, perc: true });
        k.noiseNote(t + s + 0.03, 0.22, { type: 'bandpass', freq: 900, Q: 1.5, gain: 0.32, perc: true });
        k.tone('sine', 120, t + s, 0.2, { to: 45, gain: 0.38, perc: true });
      });
    },

    'fighter-jet'(k, t) {
      // Máy bay tiêm kích phản lực gầm vang xé gió bay vút qua
      const D = 2.9;
      const bp = k.filter('bandpass', 450, 0.65);
      k.ramp(bp.frequency, t, [[0, 320], [1.2, 2800], [1.5, 1600], [D, 380]], true);
      const ng = k.gain(0, bp);
      k.ramp(ng.gain, t, [[0, 0.0001], [0.7, 0.3], [1.2, 0.95], [2.0, 0.35], [D, 0.0001]]);
      k.noise(t, t + D, k.shaper(3, ng));
      const tg = k.gain(0, k.filter('lowpass', 2400, 0.8));
      k.ramp(tg.gain, t, [[0, 0.0001], [0.8, 0.08], [1.25, 0.18], [2.1, 0.05], [D, 0.0001]]);
      const o = k.osc('sawtooth', 880, t, t + D, tg);
      k.ramp(o.frequency, t, [[0, 880], [1.15, 820], [1.45, 510], [D, 430]]);
    },

    'prop-plane'(k, t) {
      // Máy bay cánh quạt lượn qua bầu trời
      const D = 2.9;
      const lp = k.filter('lowpass', 850, 1.2);
      const g = k.gain(0, lp);
      k.env(g.gain, t, D, 0.3, 0.35, 0.45);
      const am = k.gain(0.7, g);
      k.lfo('sine', 24, 0.3, t, t + D, am.gain);
      const o1 = k.osc('sawtooth', 88, t, t + D, am);
      const o2 = k.osc('triangle', 176, t, t + D, k.gain(0.45, am));
      k.ramp(o1.frequency, t, [[0, 92], [1.4, 88], [2.0, 74], [D, 70]]);
      k.ramp(o2.frequency, t, [[0, 184], [1.4, 176], [2.0, 148], [D, 140]]);
      k.noiseNote(t, D, { type: 'bandpass', freq: 900, Q: 0.7, gain: 0.1, attack: 0.4, release: 0.5 });
    },

    glider(k, t) {
      // Tàu lượn êm ả đón luồng gió trên cao
      const D = 2.9;
      const bp = k.filter('bandpass', 550, 1.2);
      k.ramp(bp.frequency, t, [[0, 480], [1.4, 1250], [D, 580]], true);
      const ng = k.gain(0, bp);
      k.env(ng.gain, t, D, 0.32, 0.5, 0.6);
      k.noise(t, t + D, ng);
      k.tone('sine', 523.25, t + 0.15, 2.5, { to: 659.25, gain: 0.08, attack: 0.6, release: 0.8 });
      k.tone('sine', 783.99, t + 0.35, 2.3, { to: 987.77, gain: 0.05, attack: 0.6, release: 0.8 });
    },

    'hot-air-balloon'(k, t) {
      // Khinh khí cầu khè lửa "Phùuuuu... Phùuuuu!" + gió nhẹ trên mây
      [[0.08, 1.05], [1.5, 1.15]].forEach(([s, d]) => {
        k.noiseNote(t + s, 0.03, { type: 'highpass', freq: 3000, Q: 1, gain: 0.25, perc: true });
        k.noiseNote(t + s + 0.02, d, { type: 'lowpass', freq: 480, Q: 0.9, gain: 0.55, attack: 0.08, release: 0.35 });
        k.noiseNote(t + s + 0.02, d, { type: 'bandpass', freq: 1100, to: 750, Q: 0.8, gain: 0.25, attack: 0.08, release: 0.35 });
      });
    },

    drone(k, t) {
      // Flycam / Drone 4 cánh quạt vo ve cất cánh và lượn
      const D = 2.85;
      const lp = k.filter('lowpass', 2200, 1);
      const g = k.gain(0, lp);
      k.env(g.gain, t, D, 0.22, 0.15, 0.3);
      [215, 223, 436].forEach((f, i) => {
        const o = k.osc(i === 2 ? 'triangle' : 'sawtooth', f, t, t + D, k.gain(i === 2 ? 0.35 : 0.6, g));
        const r = f / 215;
        k.ramp(o.frequency, t, [[0, 180 * r], [0.7, 290 * r], [1.5, 250 * r], [2.2, 320 * r], [D, 240 * r]]);
      });
    },

    rocket(k, t) {
      // Tên lửa kích hoạt đánh lửa và gầm vang phóng vút lên vũ trụ
      const D = 2.95;
      k.noiseNote(t + 0.05, 0.12, { type: 'highpass', freq: 2400, Q: 1, gain: 0.4, perc: true });
      const lp = k.filter('lowpass', 320, 0.9);
      k.ramp(lp.frequency, t, [[0, 260], [1.2, 1400], [D, 2800]], true);
      const rg = k.gain(0, lp);
      k.env(rg.gain, t + 0.08, D - 0.1, 0.65, 0.25, 0.55);
      k.noise(t + 0.08, t + D, k.shaper(3, rg));
      const sub = k.tone('sawtooth', 42, t + 0.08, D - 0.1, { to: 115, gain: 0.25, attack: 0.2, release: 0.5, dest: k.filter('lowpass', 220, 1) });
      k.lfo('sine', 16, 4, t + 0.08, t + D, sub.frequency);
    },

    spaceship(k, t) {
      // Phi thuyền vũ trụ ngân vang khoa học viễn tưởng + tín hiệu ánh sáng
      const D = 2.85;
      const g = k.gain(0);
      k.env(g.gain, t, D, 0.24, 0.2, 0.4);
      const o1 = k.osc('sine', 320, t, t + D, g);
      const o2 = k.osc('triangle', 480, t, t + D, k.gain(0.35, g));
      k.ramp(o1.frequency, t, [[0, 260], [1.4, 480], [D, 340]]);
      k.ramp(o2.frequency, t, [[0, 390], [1.4, 720], [D, 510]]);
      k.lfo('sine', 7, 28, t, t + D, o1.frequency, o2.frequency);
      [0.35, 0.75, 1.15, 1.75, 2.15].forEach((s, i) => {
        k.tone('sine', 1200 + (i % 3) * 320, t + s, 0.14, { to: 1800 + i * 150, gain: 0.12, perc: true });
      });
    },

    satellite(k, t) {
      // Vệ tinh / Xe tự hành phát tín hiệu radio "bíp... bíp..." vang trong không gian
      const wet = k.gain(0.28);
      const dl = k.ctx.createDelay(0.5);
      dl.delayTime.value = 0.24;
      dl.connect(wet);
      const mix = k.gain(1);
      mix.connect(dl);
      [0.08, 0.52, 0.96, 1.55, 1.99, 2.43].forEach((s, i) => {
        const f = i % 3 === 2 ? 1680 : 2100;
        k.tone('sine', f, t + s, 0.11, { gain: 0.22, attack: 0.006, release: 0.03, dest: mix });
      });
      k.tone('sawtooth', 190, t + 1.05, 0.5, { to: 280, gain: 0.07, attack: 0.05, release: 0.1, dest: k.filter('lowpass', 700, 1) });
      k.tone('sine', 110, t, 2.85, { gain: 0.08, attack: 0.4, release: 0.5 });
    },

    // ---------- ĐỘNG VẬT ----------
    crab(k, t) {
      // Càng cua "cắp cắp" + chân bò lạo xạo
      const click = (s, g = 0.6) => {
        k.noiseNote(s, 0.045, { type: 'bandpass', freq: 3000, Q: 3, gain: g, perc: true });
        k.tone('square', 1700, s, 0.03, { gain: 0.06, perc: true });
      };
      [0.1, 0.8, 1.45, 2.15].forEach((s) => {
        click(t + s);
        click(t + s + 0.14, 0.5);
      });
      for (let i = 0; i < 26; i++) {
        k.noiseNote(t + rand(0.05, 2.8), 0.015, { type: 'highpass', freq: 5000, Q: 0.7, gain: rand(0.05, 0.12), perc: true });
      }
      for (let i = 0; i < 5; i++) bubble(k, t + rand(0.3, 2.6), 0.06);
    },

    hippo(k, t) {
      // Tiếng rống trầm "ùm ùm" của hà mã
      const fm = [{ f: 350, q: 2, g: 3 }, { f: 800, q: 3, g: 1.2 }];
      const grunt = (s, d, p0, p1, g) =>
        k.voice(t + s, d, { pitch: [[0, p0], [d, p1]], formants: fm, rough: { rate: 22, depth: 0.7 }, noise: 0.25, gain: g, attack: 0.04, release: d * 0.4, drive: 3 });
      grunt(0.05, 0.75, 120, 70, 0.5);
      [1.0, 1.28, 1.56, 1.84].forEach((s, i) => grunt(s, 0.2, 105 - i * 4, 85, 0.4));
      grunt(2.15, 0.65, 100, 58, 0.5);
    },

    koala(k, t) {
      // Gấu túi ngáy/gầm "khò khò"
      const snore = (s) => {
        k.voice(t + s, 0.8, { pitch: [[0, 42], [0.8, 55]], formants: [{ f: 300, q: 2, g: 3 }, { f: 900, q: 3, g: 1 }], rough: { rate: 28, depth: 0.9 }, noise: 0.7, gain: 0.45, attack: 0.3, release: 0.2 });
        k.voice(t + s + 0.88, 0.45, { pitch: [[0, 75], [0.45, 50]], formants: [{ f: 450, q: 2.5, g: 3 }], rough: { rate: 18, depth: 0.8 }, noise: 0.3, gain: 0.45, attack: 0.04, release: 0.2, drive: 2 });
      };
      snore(0.05);
      snore(1.5);
    },

    frog(k, t) {
      // Ếch kêu "ộp ộp"
      const croak = (s, f, d = 0.24) =>
        k.voice(t + s, d, { pitch: [[0, f], [d, f * 0.82]], formants: [{ f: 650, q: 3, g: 3 }, { f: 1500, q: 4, g: 1.2 }], rough: { rate: 42, depth: 1 }, gain: 0.5, attack: 0.012, release: 0.06 });
      [[0.05, 0.4], [1.0, 1.35], [2.0, 2.38]].forEach(([a, b]) => {
        croak(a, 150);
        croak(b, 132, 0.3);
      });
    },

    owl(k, t) {
      // Cú mèo "hù... hù hù... hùuu"
      const hoot = (s, d, f, g = 0.45) =>
        k.voice(t + s, d, { wave: 'sine', pitch: [[0, f * 1.06], [d * 0.3, f], [d, f * 0.86]], lowpass: 1200, noise: 0.04, gain: g, attack: Math.min(0.08, d * 0.3), release: d * 0.45 });
      hoot(0.05, 0.5, 400);
      hoot(0.85, 0.2, 420);
      hoot(1.1, 0.2, 420);
      hoot(1.45, 0.75, 400);
      hoot(2.35, 0.45, 380, 0.3);
    },

    parrot(k, t) {
      // Vẹt "chíp chíp" + kêu "quác"
      const chirp = (s, f0, f1, d = 0.08, g = 0.2) => k.tone('sine', f0, t + s, d, { to: f1, gain: g, attack: 0.005, release: 0.03 });
      const squawk = (s, d, pts, g = 0.4) =>
        k.voice(t + s, d, { pitch: pts, formants: [{ f: 1800, q: 3, g: 3 }, { f: 3000, q: 4, g: 1.5 }], rough: { rate: 60, depth: 0.5 }, noise: 0.15, gain: g, attack: 0.015, release: 0.05, drive: 2 });
      chirp(0.05, 2200, 3600);
      chirp(0.17, 2200, 3600);
      chirp(0.29, 2400, 3900);
      squawk(0.55, 0.38, [[0, 700], [0.12, 1150], [0.38, 820]]);
      chirp(1.12, 3200, 2200, 0.12);
      chirp(1.32, 3200, 2200, 0.12);
      squawk(1.65, 0.2, [[0, 850], [0.2, 1200]]);
      squawk(1.9, 0.32, [[0, 1150], [0.32, 700]]);
      chirp(2.4, 2500, 3800, 0.07);
      chirp(2.5, 2500, 3800, 0.07);
      chirp(2.6, 2600, 4000, 0.09);
    },

    monkey(k, t) {
      // Khỉ "khẹc khẹc" - "ú ú á á" dồn dập rồi la lên
      let s = 0.05;
      let gap = 0.3;
      for (let i = 0; i < 10; i++) {
        const f0 = 330 + i * 30;
        const d = 0.16;
        const aah = i >= 5;
        k.voice(t + s, d, {
          pitch: [[0, f0], [d * 0.6, f0 * 1.6], [d, f0 * 1.25]],
          formants: [{ f: aah ? 1000 : 550, q: 3, g: 3 }, { f: aah ? 1600 : 950, q: 4, g: 1.5 }],
          noise: 0.15, gain: 0.4, attack: 0.02, release: 0.05
        });
        s += gap;
        gap = Math.max(0.18, gap * 0.9);
      }
      k.voice(t + s + 0.05, 0.5, { pitch: [[0, 900], [0.2, 1400], [0.5, 1000]], formants: [{ f: 1400, q: 3, g: 3 }, { f: 2500, q: 4, g: 1.2 }], rough: { rate: 35, depth: 0.4 }, noise: 0.2, gain: 0.4, attack: 0.03, release: 0.15 });
    },

    cheetah(k, t) {
      // Báo "gừ gừ" (rừ rừ) rồi gầm gừ
      const fm = [{ f: 260, q: 1.5, g: 3 }, { f: 700, q: 3, g: 1 }];
      const purr = (s, d, p) =>
        k.voice(t + s, d, { pitch: [[0, p], [d, p * 1.15]], formants: fm, rough: { rate: 24, depth: 0.9 }, noise: 0.6, gain: 0.5, attack: 0.2, release: 0.25 });
      purr(0.05, 0.8, 30);
      purr(0.95, 0.8, 34);
      k.voice(t + 1.9, 0.9, { pitch: [[0, 70], [0.35, 95], [0.9, 60]], formants: [{ f: 420, q: 2, g: 3 }, { f: 950, q: 3, g: 1.2 }], rough: { rate: 32, depth: 0.7 }, noise: 0.4, gain: 0.5, attack: 0.1, release: 0.3, drive: 3 });
    },

    penguin(k, t) {
      // Chim cánh cụt kêu "quạc quạc" như kèn
      const fm = [{ f: 950, q: 3, g: 3 }, { f: 1700, q: 4, g: 1.5 }];
      const honk = (s, d, f, g = 0.42) =>
        k.voice(t + s, d, { pitch: [[0, f], [d * 0.4, f * 1.15], [d, f * 0.9]], formants: fm, rough: { rate: 30, depth: 0.5 }, noise: 0.12, gain: g, attack: 0.015, release: 0.05 });
      [[0.05, 0.2, 420], [0.32, 0.2, 370], [0.62, 0.22, 440], [0.92, 0.2, 380], [1.25, 0.24, 460], [1.6, 0.22, 400]].forEach(([s, d, f]) => honk(s, d, f));
      k.voice(t + 1.95, 0.75, { pitch: [[0, 470], [0.3, 540], [0.75, 420]], formants: fm, rough: { rate: 30, depth: 0.5 }, vibrato: { rate: 7, depth: 25 }, noise: 0.12, gain: 0.42, attack: 0.03, release: 0.2 });
    },

    'sea-turtle'(k, t) {
      // Rùa biển bơi: sóng nước + quạt nước + bong bóng
      const D = 2.9;
      const lp = k.filter('lowpass', 500, 0.6);
      k.ramp(lp.frequency, t, [[0, 350], [0.7, 1100], [1.4, 450], [2.1, 1100], [D, 350]], true);
      const wg = k.gain(0, lp);
      k.ramp(wg.gain, t, [[0, 0.0001], [0.7, 0.35], [1.4, 0.1], [2.1, 0.35], [D, 0.0001]]);
      k.noise(t, t + D, wg);
      [0.25, 1.15, 2.0].forEach((s) => {
        k.noiseNote(t + s, 0.4, { type: 'bandpass', freq: 500, to: 2200, Q: 1.2, gain: 0.3, attack: 0.12, release: 0.25 });
      });
      for (let i = 0; i < 12; i++) bubble(k, t + rand(0.1, 2.75), rand(0.05, 0.12));
    },

    crocodile(k, t) {
      // Cá sấu gầm khè rồi đớp "đớp đớp"
      k.noiseNote(t + 0.05, 0.85, { type: 'bandpass', freq: 2600, Q: 0.6, gain: 0.22, attack: 0.25, release: 0.25 });
      k.voice(t + 0.05, 0.85, { pitch: [[0, 42], [0.85, 48]], formants: [{ f: 220, q: 1.5, g: 3 }], rough: { rate: 20, depth: 0.8 }, noise: 0.3, gain: 0.45, attack: 0.2, release: 0.2 });
      const snap = (s, g = 1) => {
        k.noiseNote(s, 0.05, { type: 'highpass', freq: 1500, Q: 0.7, gain: 0.7 * g, perc: true });
        k.tone('sine', 170, s, 0.2, { to: 45, gain: 0.7 * g, perc: true });
        k.noiseNote(s, 0.03, { type: 'bandpass', freq: 900, Q: 4, gain: 0.5 * g, perc: true });
      };
      snap(t + 1.05);
      snap(t + 1.7, 0.9);
      snap(t + 2.35);
    },

    bear(k, t) {
      // Gấu "gầm gừ" hai lần, lần sau to hơn
      const fm = [{ f: 480, q: 2, g: 3 }, { f: 1100, q: 3, g: 1.5 }, { f: 2400, q: 4, g: 0.6 }];
      k.voice(t + 0.05, 1.1, { pitch: [[0, 85], [0.4, 125], [1.1, 75]], formants: fm, rough: { rate: 33, depth: 0.8 }, noise: 0.45, gain: 0.45, attack: 0.15, release: 0.3, drive: 4 });
      k.voice(t + 1.35, 1.5, { pitch: [[0, 80], [0.5, 145], [1.0, 115], [1.5, 65]], formants: fm, rough: { rate: 36, depth: 0.8 }, noise: 0.5, gain: 0.55, attack: 0.2, release: 0.5, drive: 5 });
    },

    // ---------- ĐỘNG VẬT BỔ SUNG ----------
    leopard(k, t) {
      // Báo hoa mai gầm kiểu "cưa gỗ": thở ra - hít vào "grừ grừ"
      const fm = [{ f: 500, q: 2, g: 3 }, { f: 1200, q: 3, g: 1.2 }];
      for (let i = 0; i < 8; i++) {
        const s = 0.05 + i * 0.34;
        const out = i % 2 === 0;
        k.voice(t + s, out ? 0.24 : 0.18, {
          pitch: out ? [[0, 95], [0.24, 70]] : [[0, 70], [0.18, 85]],
          formants: fm, rough: { rate: 30, depth: 0.8 }, noise: out ? 0.45 : 0.9,
          gain: out ? 0.5 : 0.3, attack: 0.03, release: 0.08, drive: 3
        });
      }
    },

    tiger(k, t) {
      // Hổ gầm vang "Gràoo" rồi gừ gừ trầm
      k.voice(t + 0.05, 1.7, { pitch: [[0, 90], [0.35, 170], [0.9, 140], [1.7, 70]], formants: [{ f: 450, to: 380, q: 2, g: 3 }, { f: 1050, q: 3, g: 1.5 }, { f: 2500, q: 4, g: 0.5 }], rough: { rate: 28, depth: 0.85 }, noise: 0.5, gain: 0.55, attack: 0.12, release: 0.6, drive: 5 });
      k.voice(t + 2.0, 0.8, { pitch: [[0, 60], [0.8, 50]], formants: [{ f: 300, q: 1.5, g: 3 }, { f: 800, q: 3, g: 1 }], rough: { rate: 22, depth: 0.9 }, noise: 0.6, gain: 0.45, attack: 0.15, release: 0.3, drive: 3 });
    },

    elephant(k, t) {
      // Voi rống bằng vòi như kèn "Púuu púuu" + bước chân thình thịch
      const fm = [{ f: 900, to: 1300, q: 2, g: 3 }, { f: 2200, q: 3, g: 1.5 }, { f: 3500, q: 4, g: 0.6 }];
      k.voice(t + 0.05, 1.4, { pitch: [[0, 350], [0.25, 520], [0.9, 560], [1.4, 420]], formants: fm, rough: { rate: 45, depth: 0.5 }, vibrato: { rate: 9, depth: 20 }, noise: 0.25, gain: 0.45, attack: 0.08, release: 0.35, drive: 4 });
      k.voice(t + 1.7, 1.0, { pitch: [[0, 420], [0.2, 600], [1.0, 380]], formants: fm, rough: { rate: 50, depth: 0.5 }, vibrato: { rate: 10, depth: 25 }, noise: 0.25, gain: 0.42, attack: 0.06, release: 0.35, drive: 4 });
      [1.5, 2.75].forEach((s) => k.tone('sine', 70, t + s, 0.25, { to: 35, gain: 0.5, perc: true }));
    },

    sheep(k, t) {
      // Cừu kêu "Be be" rung rung
      const baa = (s, d, f) =>
        k.voice(t + s, d, { pitch: [[0, f], [0.1, f * 1.15], [d, f * 0.9]], formants: [{ f: 700, to: 900, q: 3, g: 3 }, { f: 1700, q: 4, g: 1.5 }], rough: { wave: 'sine', rate: 9, depth: 0.7 }, noise: 0.08, gain: 0.45, attack: 0.04, release: 0.2 });
      baa(0.05, 0.9, 320);
      baa(1.25, 1.3, 300);
    },

    squid(k, t) {
      // Mực phun nước "phụt phụt" + bong bóng
      [0.1, 0.9, 1.7].forEach((s) => {
        k.noiseNote(t + s, 0.35, { type: 'bandpass', freq: 1400, to: 300, Q: 1.5, gain: 0.5, attack: 0.01, release: 0.25 });
        k.tone('sine', 200, t + s, 0.15, { to: 70, gain: 0.4, perc: true });
        for (let j = 0; j < 4; j++) bubble(k, t + s + 0.1 + rand(0, 0.5), 0.1);
      });
      k.noiseNote(t, 2.9, { type: 'lowpass', freq: 300, Q: 0.7, gain: 0.15, attack: 0.4, release: 0.5 });
    },

    jellyfish(k, t) {
      // Sứa trôi "bồng bềnh": hợp âm mơ màng lượn sóng + bong bóng
      const D = 2.9;
      [523.25, 659.25, 783.99].forEach((f, i) => {
        const o = k.tone('sine', f, t, D, { gain: 0.12, attack: 0.6, release: 0.9 });
        k.lfo('sine', 0.7 + i * 0.2, f * 0.01, t, t + D, o.frequency);
      });
      [0.2, 1.1, 2.0].forEach((s) => k.noiseNote(t + s, 0.7, { type: 'lowpass', freq: 500, Q: 0.7, gain: 0.15, attack: 0.3, release: 0.4 }));
      for (let i = 0; i < 10; i++) bubble(k, t + rand(0.2, 2.7), 0.07);
    },

    starfish(k, t) {
      // Sao biển "lấp lánh": tiếng chuông nhỏ lung linh + sóng biển
      const notes = [1568, 1760, 2093, 2349, 2637, 3136];
      for (let i = 0; i < 14; i++) {
        const f = notes[Math.floor(rand(0, notes.length))];
        k.tone('sine', f, t + 0.05 + i * 0.18 + rand(0, 0.03), 0.5, { gain: 0.14, perc: true });
        k.tone('sine', f * 2.01, t + 0.05 + i * 0.18, 0.2, { gain: 0.03, perc: true });
      }
      const wl = k.filter('lowpass', 500, 0.5);
      const wg = k.gain(0, wl);
      k.ramp(wg.gain, t, [[0, 0.0001], [0.8, 0.12], [1.6, 0.04], [2.4, 0.12], [2.9, 0.0001]]);
      k.noise(t, t + 2.9, wg);
    },

    dolphin(k, t) {
      // Cá heo: tiếng lách cách + huýt sáo "éc éc"
      for (let x = 0.05; x < 0.8; x += Math.max(0.025, 0.07 - x * 0.06)) {
        k.noiseNote(t + x, 0.01, { type: 'highpass', freq: 3000, Q: 0.7, gain: 0.3, perc: true });
      }
      const whistle = (s, d, pts) => k.voice(t + s, d, { wave: 'sine', pitch: pts, lowpass: 8000, vibrato: { rate: 12, depth: 60 }, gain: 0.3, attack: 0.02, release: 0.06 });
      whistle(0.9, 0.45, [[0, 1800], [0.2, 3200], [0.45, 2400]]);
      whistle(1.45, 0.22, [[0, 2600], [0.22, 3800]]);
      whistle(1.75, 0.22, [[0, 2600], [0.22, 3800]]);
      whistle(2.15, 0.6, [[0, 2000], [0.3, 3500], [0.6, 1800]]);
    },

    butterfly(k, t) {
      // Bướm vỗ cánh "rập rờn" + giai điệu nhẹ nhàng
      [[0.05, 0.7], [1.0, 0.7], [1.95, 0.8]].forEach(([s, d]) => {
        for (let x = 0; x < d; x += 1 / 14) k.noiseNote(t + s + x, 0.05, { type: 'bandpass', freq: 1200, Q: 1, gain: 0.18, perc: true });
      });
      [784, 988, 1175, 1568, 1175, 988, 1319, 1568].forEach((f, i) => k.tone('sine', f, t + 0.1 + i * 0.33, 0.45, { gain: 0.12, perc: true }));
    },

    bat(k, t) {
      // Dơi kêu "chít chít" + đập cánh phành phạch
      [0.05, 0.75, 1.45, 2.15].forEach((g0) => {
        for (let i = 0; i < 3; i++) {
          k.tone('sine', 5200, t + g0 + i * 0.09, 0.05, { to: 3200, gain: 0.22, attack: 0.003, release: 0.02 });
          k.tone('triangle', 2600, t + g0 + i * 0.09, 0.05, { to: 1600, gain: 0.06, attack: 0.003, release: 0.02 });
        }
      });
      for (let x = 0.3; x < 2.8; x += 0.22) k.noiseNote(t + x, 0.08, { type: 'lowpass', freq: 600, Q: 0.8, gain: 0.25, perc: true });
    },

    pigeon(k, t) {
      // Bồ câu "gù gù"
      const fm = [{ f: 450, q: 2, g: 3 }, { f: 900, q: 3, g: 0.6 }];
      const coo = (s) => {
        k.voice(t + s, 0.35, { wave: 'triangle', pitch: [[0, 380], [0.15, 460], [0.35, 400]], formants: fm, rough: { wave: 'sine', rate: 28, depth: 0.6 }, gain: 0.45, attack: 0.05, release: 0.12 });
        k.voice(t + s + 0.42, 0.55, { wave: 'triangle', pitch: [[0, 470], [0.2, 500], [0.55, 360]], formants: fm, gain: 0.45, attack: 0.04, release: 0.25 });
      };
      coo(0.05);
      coo(1.15);
      k.voice(t + 2.3, 0.45, { wave: 'triangle', pitch: [[0, 420], [0.15, 480], [0.45, 370]], formants: fm, rough: { wave: 'sine', rate: 28, depth: 0.5 }, gain: 0.4, attack: 0.04, release: 0.2 });
    },

    tortoise(k, t) {
      // Rùa bò "chậm chậm": bước chân nặng nề + nhai rau nhóp nhép
      [0.1, 0.75, 1.4, 2.05].forEach((s, i) => {
        k.tone('sine', 110 - (i % 2) * 15, t + s, 0.25, { to: 50, gain: 0.55, perc: true });
        k.noiseNote(t + s, 0.12, { type: 'lowpass', freq: 700, Q: 1, gain: 0.25, perc: true });
        k.noiseNote(t + s + 0.12, 0.35, { type: 'bandpass', freq: 2200, Q: 1, gain: 0.08, attack: 0.1, release: 0.2 });
      });
      [2.4, 2.58].forEach((s) => k.noiseNote(t + s, 0.08, { type: 'bandpass', freq: 1500, Q: 2, gain: 0.3, perc: true }));
    },

    goose(k, t) {
      // Ngỗng kêu "quác quác" to, khàn
      const honk = (s, d, f) =>
        k.voice(t + s, d, { pitch: [[0, f], [d * 0.3, f * 1.2], [d, f * 0.95]], formants: [{ f: 800, q: 3, g: 3 }, { f: 1900, q: 4, g: 2 }, { f: 3000, q: 5, g: 0.7 }], rough: { rate: 55, depth: 0.4 }, noise: 0.15, gain: 0.45, attack: 0.015, release: 0.06, drive: 3 });
      [[0.05, 0.28, 330], [0.42, 0.3, 350], [1.0, 0.26, 320], [1.33, 0.26, 345], [1.66, 0.32, 360], [2.25, 0.4, 340]].forEach(([s, d, f]) => honk(s, d, f));
    },

    seal(k, t) {
      // Hải cẩu sủa "âu âu"
      const bark = (s, f) =>
        k.voice(t + s, 0.25, { pitch: [[0, f], [0.08, f * 1.25], [0.25, f * 0.8]], formants: [{ f: 900, to: 500, q: 2.5, g: 3 }, { f: 1500, to: 900, q: 3, g: 1.5 }], rough: { rate: 35, depth: 0.5 }, noise: 0.2, gain: 0.5, attack: 0.02, release: 0.08, drive: 2.5 });
      [0.05, 0.4, 0.75, 1.4, 1.75, 2.4].forEach((s, i) => bark(s, 260 + (i % 3) * 20));
    },

    otter(k, t) {
      // Rái cá: té nước, kêu "chít", đập vỏ sò "lách tách"
      [0.05, 1.5].forEach((s) => {
        k.noiseNote(t + s, 0.5, { type: 'bandpass', freq: 2500, to: 600, Q: 0.8, gain: 0.4, attack: 0.005, release: 0.35 });
        for (let j = 0; j < 5; j++) bubble(k, t + s + rand(0.1, 0.5), 0.08);
      });
      [0.6, 0.75, 0.9, 2.1, 2.25].forEach((s) =>
        k.voice(t + s, 0.1, { pitch: [[0, 1800], [0.05, 2400], [0.1, 1600]], formants: [{ f: 2500, q: 3, g: 3 }], gain: 0.3, attack: 0.005, release: 0.03 })
      );
      [1.1, 1.22, 1.34, 2.5, 2.62].forEach((s) => k.noiseNote(t + s, 0.03, { type: 'bandpass', freq: 3500, Q: 3, gain: 0.5, perc: true }));
    },

    octopus(k, t) {
      // Bạch tuộc "ngọ nguậy": tiếng lò xo lắc lư + bong bóng
      [0.05, 0.75, 1.45, 2.15].forEach((s, i) => {
        const o = k.tone('sine', 220 + i * 30, t + s, 0.55, { gain: 0.35, attack: 0.02, release: 0.2 });
        k.lfo('sine', 9, 60, t + s, t + s + 0.55, o.frequency);
        k.noiseNote(t + s, 0.15, { type: 'lowpass', freq: 900, Q: 4, gain: 0.2, perc: true });
      });
      for (let i = 0; i < 10; i++) bubble(k, t + rand(0.1, 2.75), 0.08);
    },

    whale(k, t) {
      // Cá voi hát "Uuu uuu" vang vọng dưới đại dương
      const wet = k.gain(0.3);
      const dl = k.ctx.createDelay(1);
      dl.delayTime.value = 0.3;
      dl.connect(wet);
      const fb = k.gain(0.25, dl);
      dl.connect(fb);
      const mix = k.gain(1);
      mix.connect(dl);
      const moan = (s, d, pts) =>
        k.voice(t + s, d, { wave: 'triangle', pitch: pts, formants: [{ f: 500, q: 1.5, g: 3 }, { f: 1000, q: 2, g: 0.8 }], vibrato: { rate: 4, depth: 6 }, gain: 0.5, attack: 0.25, release: 0.4, noise: 0.03, dest: mix });
      moan(0.05, 1.3, [[0, 220], [0.5, 420], [1.3, 300]]);
      moan(1.45, 1.15, [[0, 320], [0.4, 600], [0.8, 520], [1.15, 260]]);
      k.noiseNote(t, 2.9, { type: 'lowpass', freq: 250, Q: 0.7, gain: 0.15, attack: 0.5, release: 0.6 });
    },

    eagle(k, t) {
      // Đại bàng rít "kiéc kiéc" + vỗ cánh vù
      const scree = (s, d, f) =>
        k.voice(t + s, d, { pitch: [[0, f * 1.15], [d * 0.2, f * 1.25], [d, f * 0.75]], formants: [{ f: 2500, q: 3, g: 3 }, { f: 4000, q: 4, g: 1.2 }], rough: { rate: 70, depth: 0.5 }, noise: 0.25, gain: 0.4, attack: 0.01, release: d * 0.4, drive: 3 });
      scree(0.05, 0.7, 1800);
      [0.95, 1.15, 1.35].forEach((s) => scree(s, 0.15, 2000));
      scree(1.85, 0.9, 1700);
      k.noiseNote(t + 1.2, 0.6, { type: 'bandpass', freq: 400, to: 1200, Q: 0.8, gain: 0.2, attack: 0.25, release: 0.3 });
    },

    snake(k, t) {
      // Rắn "xì xì" + lắc đuôi rè rè
      k.noiseNote(t + 0.05, 0.9, { type: 'highpass', freq: 3500, Q: 0.7, gain: 0.35, attack: 0.08, release: 0.3 });
      k.noiseNote(t + 1.15, 1.0, { type: 'highpass', freq: 3800, Q: 0.7, gain: 0.35, attack: 0.08, release: 0.35 });
      for (let x = 2.25; x < 2.85; x += 1 / 30) k.noiseNote(t + x, 0.02, { type: 'bandpass', freq: 4500, Q: 1.5, gain: 0.25, perc: true });
    },

    shark(k, t) {
      // Cá mập: nhạc "tèn tén" dồn dập rồi "ngoạm ngoạm"
      const lp = k.filter('lowpass', 400, 1);
      let s = 0.05;
      let gap = 0.5;
      for (let i = 0; i < 7; i++) {
        k.tone('sawtooth', i % 2 ? 87.31 : 82.41, t + s, 0.22, { gain: 0.4, attack: 0.02, release: 0.12, dest: lp });
        s += gap;
        gap = Math.max(0.2, gap * 0.8);
      }
      const chomp = (x) => {
        k.noiseNote(t + x, 0.06, { type: 'bandpass', freq: 1200, Q: 1.5, gain: 0.6, perc: true });
        k.tone('sine', 150, t + x, 0.2, { to: 45, gain: 0.6, perc: true });
      };
      chomp(2.25);
      chomp(2.55);
      k.noiseNote(t, 2.9, { type: 'lowpass', freq: 250, Q: 0.7, gain: 0.15, attack: 0.3, release: 0.4 });
      for (let i = 0; i < 6; i++) bubble(k, t + rand(0.2, 2.7), 0.07);
    },

    hedgehog(k, t) {
      // Nhím đánh hơi "khụt khịt" + lá khô sột soạt
      [0.05, 0.9, 1.75].forEach((g0) => {
        for (let i = 0; i < 4; i++) k.noiseNote(t + g0 + i * 0.11, 0.07, { type: 'bandpass', freq: rand(1800, 2800), Q: 2, gain: 0.35, attack: 0.01, release: 0.05 });
        k.voice(t + g0 + 0.5, 0.12, { pitch: [[0, 700], [0.12, 900]], formants: [{ f: 1400, q: 3, g: 3 }], noise: 0.2, gain: 0.25, attack: 0.01, release: 0.04 });
      });
      for (let i = 0; i < 20; i++) k.noiseNote(t + rand(0.05, 2.8), rand(0.03, 0.08), { type: 'highpass', freq: 3000, Q: 0.7, gain: rand(0.04, 0.1), perc: true });
    },

    fox(k, t) {
      // Cáo sủa "ẳng ẳng" rồi tru lên
      const fm = [{ f: 1200, q: 2.5, g: 3 }, { f: 2400, q: 3, g: 1.3 }];
      const yip = (s, f) => k.voice(t + s, 0.14, { pitch: [[0, f], [0.04, f * 1.35], [0.14, f * 0.9]], formants: fm, rough: { rate: 40, depth: 0.3 }, noise: 0.25, gain: 0.45, attack: 0.01, release: 0.06, drive: 2 });
      [0.05, 0.3, 0.55, 1.2, 1.45].forEach((s, i) => yip(s, 650 + (i % 2) * 60));
      k.voice(t + 1.95, 0.75, { pitch: [[0, 700], [0.2, 1100], [0.75, 600]], formants: fm, rough: { rate: 45, depth: 0.5 }, noise: 0.3, gain: 0.42, attack: 0.03, release: 0.3, drive: 2 });
    },

    rabbit(k, t) {
      // Thỏ "nhảy nhảy" tưng tưng + gặm cà rốt rốp rốp
      [0.05, 0.6, 1.15, 1.7].forEach((s, i) => {
        k.tone('sine', 300 + i * 40, t + s, 0.25, { to: 900 + i * 80, gain: 0.25, attack: 0.01, release: 0.08 });
        k.tone('sine', 120, t + s + 0.28, 0.12, { to: 60, gain: 0.5, perc: true });
      });
      for (let i = 0; i < 5; i++) k.noiseNote(t + 2.2 + i * 0.12, 0.05, { type: 'bandpass', freq: rand(2000, 3200), Q: 2, gain: 0.35, perc: true });
    },

    chicken(k, t) {
      // Gà mái "cục ta cục tác"
      const fm = [{ f: 1000, q: 3, g: 3 }, { f: 2200, q: 4, g: 1.3 }];
      const cluck = (s, f = 420) => k.voice(t + s, 0.09, { pitch: [[0, f], [0.09, f * 0.85]], formants: fm, noise: 0.2, gain: 0.4, attack: 0.005, release: 0.04, drive: 2 });
      const tac = (s, d) => k.voice(t + s, d, { pitch: [[0, 600], [0.08, 900], [d, 750]], formants: [{ f: 1300, q: 3, g: 3 }, { f: 2600, q: 4, g: 1.3 }], rough: { rate: 50, depth: 0.4 }, noise: 0.2, gain: 0.45, attack: 0.02, release: 0.12, drive: 2.5 });
      [0.05, 1.3].forEach((s) => {
        cluck(s);
        cluck(s + 0.18, 380);
        cluck(s + 0.38);
        tac(s + 0.56, 0.45);
      });
      cluck(2.45);
      cluck(2.62, 400);
    },

    pig(k, t) {
      // Heo kêu "ụt ịt"
      const oink = (s, d, f) =>
        k.voice(t + s, d, { pitch: [[0, f], [d * 0.4, f * 1.2], [d, f * 0.9]], formants: [{ f: 600, q: 2, g: 3 }, { f: 1400, q: 3, g: 1.5 }, { f: 2500, q: 5, g: 0.6 }], rough: { rate: 38, depth: 0.7 }, noise: 0.45, gain: 0.5, attack: 0.02, release: 0.07, drive: 3 });
      [[0.05, 0.2, 170], [0.32, 0.24, 200], [1.0, 0.2, 165], [1.27, 0.26, 195], [1.95, 0.18, 180], [2.2, 0.18, 185], [2.45, 0.3, 210]].forEach(([s, d, f]) => oink(s, d, f));
    },

    deer(k, t) {
      // Nai chạy "lộc cộc" rồi kêu gọi bầy
      const clop = (s, f) => {
        k.noiseNote(s, 0.04, { type: 'bandpass', freq: f, Q: 6, gain: 0.6, perc: true });
        k.tone('triangle', f * 0.5, s, 0.06, { gain: 0.2, perc: true });
      };
      for (let i = 0; i < 4; i++) {
        const b = 0.05 + i * 0.42;
        clop(t + b, 1300);
        clop(t + b + 0.1, 1000);
        clop(t + b + 0.2, 1150);
      }
      k.voice(t + 1.85, 0.8, { pitch: [[0, 700], [0.15, 1000], [0.8, 650]], formants: [{ f: 1100, to: 900, q: 3, g: 3 }, { f: 2300, q: 4, g: 1.2 }], rough: { wave: 'sine', rate: 7, depth: 0.4 }, noise: 0.15, gain: 0.4, attack: 0.05, release: 0.3 });
    },

    // ---------- lion, cow, duck đã có sẵn bên dưới; dog, cat, bird dùng cho thẻ tự thêm ----------
    lion(k, t) {
      k.voice(t + 0.05, 2.7, { pitch: [[0, 70], [0.6, 150], [1.4, 120], [2.7, 55]], formants: [{ f: 420, to: 350, q: 2, g: 3 }, { f: 1000, q: 3, g: 1.5 }, { f: 2300, q: 4, g: 0.5 }], rough: { rate: 30, depth: 0.85 }, noise: 0.5, gain: 0.55, attack: 0.3, release: 0.9, drive: 5 });
    },

    cow(k, t) {
      const moo = (s, d, g) =>
        k.voice(t + s, d, { pitch: [[0, 105], [0.3, 130], [d * 0.7, 120], [d, 90]], formants: [{ f: 300, to: 650, q: 3, g: 3 }, { f: 800, to: 1100, q: 4, g: 1 }], noise: 0.1, gain: g, attack: 0.25, release: 0.4, drive: 1.5 });
      moo(0.05, 1.4, 0.5);
      moo(1.65, 1.15, 0.45);
    },

    dog(k, t) {
      const woof = (s) =>
        k.voice(t + s, 0.17, { pitch: [[0, 260], [0.05, 420], [0.17, 230]], formants: [{ f: 600, to: 450, q: 2.5, g: 3 }, { f: 1300, q: 3, g: 1.5 }], noise: 0.35, gain: 0.5, attack: 0.01, release: 0.08, drive: 3 });
      [0.05, 0.38, 1.15, 1.45, 2.2, 2.5].forEach(woof);
    },

    cat(k, t) {
      const meow = (s, d, g) =>
        k.voice(t + s, d, { pitch: [[0, 480], [d * 0.3, 760], [d, 520]], formants: [{ f: 600, to: 1000, q: 3, g: 3 }, { f: 1800, to: 1300, q: 4, g: 1.5 }], noise: 0.08, gain: g, attack: 0.06, release: d * 0.4, vibrato: { rate: 6, depth: 12 } });
      meow(0.05, 0.9, 0.42);
      meow(1.4, 1.2, 0.45);
    },

    duck(k, t) {
      const quack = (s, f) =>
        k.voice(t + s, 0.22, { pitch: [[0, f], [0.08, f * 1.1], [0.22, f * 0.85]], formants: [{ f: 1100, q: 4, g: 3 }, { f: 2400, q: 5, g: 1.5 }], rough: { rate: 40, depth: 0.4 }, noise: 0.15, gain: 0.42, attack: 0.01, release: 0.06, drive: 2 });
      [0.05, 0.35, 0.65, 1.3, 1.6, 2.2, 2.5].forEach((s, i) => quack(s, 300 - (i % 3) * 15));
    },

    bird(k, t) {
      [0.05, 0.9, 1.8].forEach((g0, gi) => {
        for (let i = 0; i < 4; i++) {
          const f = 2800 + gi * 300;
          k.tone('sine', f, t + g0 + i * 0.11, 0.07, { to: f * 1.4, gain: 0.2, attack: 0.005, release: 0.03 });
        }
        k.tone('sine', 4000, t + g0 + 0.5, 0.25, { to: 2600, gain: 0.18, attack: 0.01, release: 0.08 });
      });
    },

    // Âm thanh vui mặc định khi không nhận diện được thẻ
    default(k, t) {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        k.tone('triangle', f, t + i * 0.14, 0.9, { gain: 0.22, perc: true });
        k.tone('sine', f * 2, t + i * 0.14, 0.5, { gain: 0.06, perc: true });
      });
      for (let i = 0; i < 8; i++) k.tone('sine', rand(2500, 4500), t + 0.7 + i * 0.12, 0.25, { gain: 0.05, perc: true });
      [783.99, 1046.5].forEach((f, i) => k.tone('triangle', f, t + 1.8 + i * 0.15, 0.8, { gain: 0.2, perc: true }));
    }
  };

  // Ánh xạ trực tiếp card.id của các phương tiện biến thể sang bộ âm thanh phù hợp nhất
  const SOUND_ALIASES = {
    'sports-car': 'race-car', convertible: 'race-car', 'go-kart': 'race-car',
    'electric-bike': 'scooter', 'electric-scooter': 'scooter', segway: 'scooter',
    hoverboard: 'scooter', 'electric-wheelchair': 'scooter', 'golf-cart': 'scooter',
    unicycle: 'tricycle', pedicab: 'tricycle', rickshaw: 'tricycle', wheelchair: 'tricycle',
    van: 'taxi', minivan: 'taxi', suv: 'taxi', limousine: 'taxi', 'delivery-van': 'taxi',
    'double-decker-bus': 'school-bus', coach: 'school-bus', minibus: 'school-bus', 'shuttle-bus': 'school-bus',
    trolleybus: 'tram', 'light-rail': 'tram', 'cable-railway': 'cable-car',
    metro: 'subway', monorail: 'subway', 'electric-train': 'subway',
    locomotive: 'steam-train', 'freight-train': 'steam-train', 'passenger-train': 'steam-train', 'diesel-train': 'steam-train',
    'pickup-truck': 'truck', 'delivery-truck': 'truck', 'semi-truck': 'truck', 'tractor-trailer': 'truck',
    'container-truck': 'truck', 'tanker-truck': 'truck', 'fuel-truck': 'truck', 'refrigerated-truck': 'truck',
    'logging-truck': 'truck', 'flatbed-truck': 'truck', 'car-transporter': 'truck', 'airport-tug': 'truck',
    'recycling-truck': 'garbage-truck', 'tow-truck': 'dump-truck',
    forklift: 'dump-truck', 'backhoe-loader': 'dump-truck', 'wheel-loader': 'dump-truck',
    grader: 'bulldozer', paver: 'bulldozer', snowplow: 'bulldozer',
    'crane-truck': 'crane',
    'rescue-vehicle': 'police-motorcycle', 'fire-ladder-truck': 'fire-truck', 'coast-guard-vehicle': 'police-car',
    'combine-harvester': 'tractor', harvester: 'tractor', plow: 'tractor',
    seeder: 'tractor', 'hay-baler': 'tractor', 'farm-trailer': 'tractor',
    sprayer: 'mower',
    jeep: 'monster-truck', atv: 'monster-truck', utv: 'monster-truck', 'dune-buggy': 'monster-truck',
    buggy: 'monster-truck', 'dirt-bike': 'motorbike', snowmobile: 'monster-truck', 'amphibious-vehicle': 'monster-truck',
    yacht: 'sailboat', raft: 'sailboat', houseboat: 'sailboat',
    boat: 'rowboat', canoe: 'rowboat', kayak: 'rowboat', gondola: 'rowboat',
    motorboat: 'speedboat', 'jet-ski': 'speedboat', hovercraft: 'speedboat',
    'patrol-boat': 'speedboat', 'rescue-boat': 'speedboat', lifeboat: 'speedboat',
    ship: 'ferry', 'cargo-ship': 'ferry', 'container-ship': 'ferry', 'fishing-boat': 'ferry',
    tugboat: 'ferry', barge: 'ferry', 'research-vessel': 'ferry', 'hospital-ship': 'ferry',
    'private-jet': 'fighter-jet', 'passenger-plane': 'airplane', 'cargo-plane': 'airplane', seaplane: 'prop-plane',
    'ultralight-aircraft': 'prop-plane', gyrocopter: 'helicopter',
    airship: 'hot-air-balloon', blimp: 'hot-air-balloon',
    'space-shuttle': 'rocket',
    spacecraft: 'spaceship', 'space-capsule': 'spaceship', 'space-station': 'spaceship',
    'lunar-rover': 'satellite', 'mars-rover': 'satellite'
  };

  // Từ khóa để đoán âm thanh cho thẻ do người dùng tự thêm (id có hậu tố số)
  const KEYWORDS = [
    ['police motorcycle', 'police-motorcycle'], ['fire', 'fire-truck'], ['police', 'police-car'], ['coast guard', 'police-car'], ['ambulance', 'ambulance'], ['rescue', 'police-motorcycle'],
    ['helicopter', 'helicopter'], ['gyrocopter', 'helicopter'], ['drone', 'drone'],
    ['fighter', 'fighter-jet'], ['private jet', 'fighter-jet'], ['seaplane', 'prop-plane'], ['ultralight', 'prop-plane'], ['glider', 'glider'],
    ['balloon', 'hot-air-balloon'], ['airship', 'hot-air-balloon'], ['blimp', 'hot-air-balloon'],
    ['rocket', 'rocket'], ['shuttle', 'rocket'], ['spaceship', 'spaceship'], ['spacecraft', 'spaceship'], ['space', 'spaceship'], ['satellite', 'satellite'], ['rover', 'satellite'],
    ['airplane', 'airplane'], ['aeroplane', 'airplane'], ['plane', 'airplane'], ['aircraft', 'airplane'], ['jet', 'fighter-jet'],
    ['submarine', 'submarine'], ['icebreaker', 'icebreaker'],
    ['speedboat', 'speedboat'], ['motorboat', 'speedboat'], ['jet ski', 'speedboat'], ['hovercraft', 'speedboat'], ['patrol boat', 'speedboat'], ['lifeboat', 'speedboat'],
    ['sailboat', 'sailboat'], ['yacht', 'sailboat'], ['raft', 'sailboat'], ['houseboat', 'sailboat'],
    ['rowboat', 'rowboat'], ['canoe', 'rowboat'], ['kayak', 'rowboat'], ['gondola', 'rowboat'],
    ['cruise', 'cruise-ship'], ['ferry', 'ferry'], ['tugboat', 'ferry'], ['barge', 'ferry'], ['vessel', 'ferry'], ['ship', 'ferry'], ['boat', 'rowboat'],
    ['high speed train', 'high-speed-train'], ['bullet train', 'high-speed-train'],
    ['subway', 'subway'], ['metro', 'subway'], ['monorail', 'subway'], ['electric train', 'subway'],
    ['tram', 'tram'], ['streetcar', 'tram'], ['trolleybus', 'tram'], ['light rail', 'tram'], ['cable', 'cable-car'],
    ['steam', 'steam-train'], ['locomotive', 'steam-train'], ['freight train', 'steam-train'], ['train', 'train'],
    ['sweeper', 'street-sweeper'], ['mixer', 'cement-mixer'], ['crane', 'crane'], ['roller', 'road-roller'],
    ['excavator', 'excavator'], ['digger', 'excavator'], ['bulldozer', 'bulldozer'], ['grader', 'bulldozer'], ['paver', 'bulldozer'], ['snowplow', 'bulldozer'],
    ['garbage', 'garbage-truck'], ['recycling', 'garbage-truck'], ['dump', 'dump-truck'], ['forklift', 'dump-truck'], ['tow', 'dump-truck'], ['loader', 'dump-truck'],
    ['tractor', 'tractor'], ['harvester', 'tractor'], ['plow', 'tractor'], ['seeder', 'tractor'], ['baler', 'tractor'], ['mower', 'mower'], ['sprayer', 'mower'],
    ['monster', 'monster-truck'], ['jeep', 'monster-truck'], ['buggy', 'monster-truck'], ['atv', 'monster-truck'], ['utv', 'monster-truck'], ['quad', 'monster-truck'], ['snowmobile', 'monster-truck'], ['amphibious', 'monster-truck'],
    ['tuk', 'tuk-tuk'], ['scooter', 'scooter'], ['electric bike', 'scooter'], ['segway', 'scooter'], ['hoverboard', 'scooter'], ['golf cart', 'scooter'],
    ['tricycle', 'tricycle'], ['unicycle', 'tricycle'], ['pedicab', 'tricycle'], ['rickshaw', 'tricycle'], ['wheelchair', 'tricycle'],
    ['motorbike', 'motorbike'], ['motorcycle', 'motorbike'], ['dirt bike', 'motorbike'], ['bicycle', 'bicycle'], ['bike', 'bicycle'],
    ['race', 'race-car'], ['sports car', 'race-car'], ['convertible', 'race-car'], ['kart', 'race-car'],
    ['school bus', 'school-bus'], ['double decker', 'school-bus'], ['coach', 'school-bus'], ['minibus', 'school-bus'], ['shuttle', 'school-bus'], ['bus', 'bus'],
    ['truck', 'truck'], ['lorry', 'truck'], ['transporter', 'truck'], ['tug', 'truck'],
    ['taxi', 'taxi'], ['van', 'taxi'], ['minivan', 'taxi'], ['suv', 'taxi'], ['limousine', 'taxi'], ['car', 'car'],
    ['crab', 'crab'], ['hippo', 'hippo'], ['hippopotamus', 'hippo'], ['koala', 'koala'],
    ['frog', 'frog'], ['toad', 'frog'], ['owl', 'owl'], ['parrot', 'parrot'],
    ['monkey', 'monkey'], ['gorilla', 'monkey'], ['chimpanzee', 'monkey'],
    ['cheetah', 'cheetah'], ['leopard', 'leopard'], ['jaguar', 'leopard'], ['panther', 'leopard'], ['tiger', 'tiger'],
    ['penguin', 'penguin'], ['sea turtle', 'sea-turtle'], ['turtle', 'sea-turtle'], ['tortoise', 'tortoise'],
    ['crocodile', 'crocodile'], ['alligator', 'crocodile'],
    ['sea lion', 'seal'], ['seal', 'seal'], ['walrus', 'seal'],
    ['bear', 'bear'], ['panda', 'bear'], ['lion', 'lion'],
    ['elephant', 'elephant'], ['mammoth', 'elephant'],
    ['sheep', 'sheep'], ['lamb', 'sheep'], ['goat', 'sheep'],
    ['jellyfish', 'jellyfish'], ['starfish', 'starfish'], ['sea star', 'starfish'],
    ['squid', 'squid'], ['cuttlefish', 'squid'], ['octopus', 'octopus'], ['octopi', 'octopus'],
    ['dolphin', 'dolphin'], ['porpoise', 'dolphin'], ['whale', 'whale'], ['orca', 'whale'],
    ['shark', 'shark'], ['otter', 'otter'], ['beaver', 'otter'],
    ['butterfly', 'butterfly'], ['butterflies', 'butterfly'], ['moth', 'butterfly'],
    ['bat', 'bat'], ['pigeon', 'pigeon'], ['dove', 'pigeon'],
    ['eagle', 'eagle'], ['hawk', 'eagle'], ['falcon', 'eagle'],
    ['snake', 'snake'], ['cobra', 'snake'], ['python', 'snake'], ['viper', 'snake'],
    ['hedgehog', 'hedgehog'], ['porcupine', 'hedgehog'], ['fox', 'fox'], ['wolf', 'fox'],
    ['rabbit', 'rabbit'], ['bunny', 'rabbit'], ['hare', 'rabbit'],
    ['chicken', 'chicken'], ['hen', 'chicken'], ['rooster', 'chicken'],
    ['pig', 'pig'], ['piglet', 'pig'], ['deer', 'deer'], ['reindeer', 'deer'], ['moose', 'deer'],
    ['cow', 'cow'], ['ox', 'cow'], ['buffalo', 'cow'], ['bull', 'cow'],
    ['dog', 'dog'], ['puppy', 'dog'], ['cat', 'cat'], ['kitten', 'cat'],
    ['goose', 'goose'], ['geese', 'goose'], ['duck', 'duck'], ['bird', 'bird'], ['sparrow', 'bird']
  ];

  function resolveKey(card) {
    const id = String(card?.id || '').toLowerCase();
    if (id !== 'default' && has(SOUNDS, id)) return id;
    if (has(SOUND_ALIASES, id)) return SOUND_ALIASES[id];
    const baseId = id.replace(/-\d+$/, ''); // vd: "fire-truck-2", "dog-1712345678901"
    if (baseId !== 'default' && has(SOUNDS, baseId)) return baseId;
    if (has(SOUND_ALIASES, baseId)) return SOUND_ALIASES[baseId];
    const text = ` ${baseId} ${String(card?.en || '').toLowerCase()} `.replace(/[-_]+/g, ' ');
    for (const [kw, key] of KEYWORDS) {
      if (new RegExp(`\\b${kw}(e?s)?\\b`).test(text)) return key;
    }
    return 'default';
  }

  function stop() {
    if (!current) return;
    const { bus, sources, timer } = current;
    current = null;
    clearTimeout(timer);
    try {
      const now = ctx.currentTime;
      bus.gain.cancelScheduledValues(now);
      bus.gain.setValueAtTime(bus.gain.value, now);
      bus.gain.linearRampToValueAtTime(0, now + 0.06);
    } catch {
      // ignore
    }
    setTimeout(() => {
      sources.forEach((s) => {
        try {
          s.stop();
        } catch {
          // ignore
        }
      });
      try {
        bus.disconnect();
      } catch {
        // ignore
      }
    }, 90);
  }

  function begin(seconds) {
    const c = getCtx();
    if (!c) return null;
    if (c.state === 'suspended') c.resume().catch(() => {});
    stop();
    const bus = c.createGain();
    bus.connect(masterIn);
    const entry = { bus, sources: [], timer: 0 };
    entry.timer = setTimeout(() => {
      if (current === entry) current = null;
      try {
        bus.disconnect();
      } catch {
        // ignore
      }
    }, (seconds + 0.8) * 1000);
    current = entry;
    return { c, bus, sources: entry.sources };
  }

  // Cân bằng âm lượng giữa các âm thanh (đo bằng OfflineAudioContext)
  const LEVELS = {
    'police-car': 0.9, airplane: 1.2, train: 2.5, helicopter: 0.85, submarine: 1.8,
    bicycle: 1.6, motorbike: 0.7, excavator: 0.8, 'cement-mixer': 0.8,
    'race-car': 0.75, scooter: 1.1, tricycle: 1.35, taxi: 1.35, 'school-bus': 1.25,
    tram: 1.45, subway: 1.4, 'high-speed-train': 1.2, 'steam-train': 1.9,
    truck: 1.0, 'dump-truck': 1.5, 'garbage-truck': 1.0, bulldozer: 0.85, 'road-roller': 1.2, crane: 2.0, 'street-sweeper': 1.5, 'cable-car': 1.55,
    'police-motorcycle': 0.85, tractor: 2.8, mower: 1.0, 'monster-truck': 0.6, 'tuk-tuk': 2.1,
    sailboat: 2.8, rowboat: 2.8, speedboat: 0.9, ferry: 1.35, icebreaker: 1.0,
    'fighter-jet': 0.75, 'prop-plane': 1.75, glider: 2.4, 'hot-air-balloon': 2.15, drone: 1.7,
    rocket: 0.65, spaceship: 1.0, satellite: 1.9,
    crab: 3, hippo: 0.8, frog: 1.3, owl: 0.8, parrot: 1.1, monkey: 0.7, cheetah: 0.75,
    'sea-turtle': 2.5, crocodile: 0.8, bear: 0.7, lion: 0.65, cow: 0.9, dog: 0.7, cat: 0.6,
    duck: 1.4, bird: 1.8, default: 2.5,
    leopard: 0.8, tiger: 0.65, elephant: 0.55, sheep: 1.1, squid: 2, jellyfish: 1.3, starfish: 3.5,
    dolphin: 1.1, butterfly: 4, bat: 2.5, pigeon: 0.4, tortoise: 1.4, goose: 0.75, seal: 0.75,
    otter: 1.5, octopus: 0.9, whale: 0.35, eagle: 0.55, snake: 1.2, shark: 1.4, hedgehog: 2.2,
    fox: 0.7, rabbit: 1.6, chicken: 0.9, pig: 0.7, deer: 1.1
  };

  // Phát âm thanh tổng hợp theo key
  function play(key) {
    const h = begin(SFX_LENGTH);
    if (!h) return false;
    const name = has(SOUNDS, key) ? key : 'default';
    h.bus.gain.value = LEVELS[name] ?? 1;
    try {
      SOUNDS[name](makeKit(h.c, h.bus, h.sources), h.c.currentTime + 0.05);
    } catch (err) {
      console.warn('Lỗi tạo âm thanh:', key, err);
    }
    return true;
  }

  // Phát một AudioBuffer đã giải mã (từ file MP3)
  function playBuffer(buffer) {
    const h = begin(buffer.duration);
    if (!h) return false;
    const s = h.c.createBufferSource();
    s.buffer = buffer;
    s.connect(h.bus);
    s.start();
    h.sources.push(s);
    return true;
  }

  // Tải & giải mã trước file MP3 (chạy song song trong lúc đang đọc tiếng Anh)
  function preload(url) {
    const c = getCtx();
    if (!c || !url) return Promise.resolve(null);
    if (bufferCache.has(url)) return bufferCache.get(url);
    const p = fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.arrayBuffer();
      })
      .then((ab) => new Promise((resolve, reject) => c.decodeAudioData(ab, resolve, reject)))
      .catch(() => {
        bufferCache.delete(url);
        return null;
      });
    bufferCache.set(url, p);
    return p;
  }

  return { unlock, play, playBuffer, preload, stop, resolveKey, SOUNDS, makeKit };
})();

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

  const baseDecks = JSON.parse(JSON.stringify(FALLBACK_DECKS));
  try {
    const saved = localStorage.getItem(STORAGE_LOCAL_DECKS_KEY);
    if (saved) {
      const savedDecks = JSON.parse(saved);
      if (Array.isArray(savedDecks)) {
        savedDecks.forEach((sd) => {
          const bd = baseDecks.find((d) => d.id === sd.id);
          if (!bd) {
            baseDecks.push(sd);
          } else if (Array.isArray(sd.cards)) {
            sd.cards.forEach((sc) => {
              const bc = bd.cards.find((c) => c.id === sc.id);
              if (!bc) {
                bd.cards.push(sc);
              } else {
                if (sc.image && !bc.image) bc.image = sc.image;
                if (sc.audio && !bc.audio) bc.audio = sc.audio;
              }
            });
          }
        });
      }
    }
  } catch {
    // ignore
  }
  state.decks = baseDecks;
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

// =====================================================================
// BỘ HÌNH MINH HỌA SVG ĐẶC TRƯNG CHO TỪNG LOẠI XE & CON VẬT
// Giúp các thẻ không bị trùng emoji (xe tải, xe ben, xe lu, máy xúc, máy ủi...)
// Ưu tiên: card.image (ảnh upload) -> CARD_ART[card.id] -> card.emoji
// =====================================================================
const CARD_ART = (() => {
  const svg = (body) =>
    `<svg class="card-svg" viewBox="0 0 240 190" width="228" height="180" style="max-width:100%;height:auto;max-height:220px;display:block" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;

  return {
    // Xe tải thùng kín chở hàng
    truck: svg(`
      <ellipse cx="122" cy="164" rx="98" ry="7" fill="#e2e8f0"/>
      <rect x="84" y="38" width="136" height="88" rx="10" fill="#0284c7"/>
      <rect x="84" y="110" width="136" height="16" rx="4" fill="#0369a1"/>
      <line x1="118" y1="48" x2="118" y2="104" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
      <line x1="152" y1="48" x2="152" y2="104" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
      <line x1="186" y1="48" x2="186" y2="104" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
      <rect x="84" y="100" width="136" height="7" fill="#fbbf24"/>
      <path d="M22,126 L22,92 Q22,80 34,76 L46,56 Q51,48 60,48 L80,48 L80,126 Z" fill="#ef4444"/>
      <path d="M36,78 L48,57 L72,57 L72,78 Z" fill="#bae6fd"/>
      <rect x="18" y="104" width="8" height="10" rx="3" fill="#fde047"/>
      <rect x="18" y="124" width="204" height="11" rx="5" fill="#334155"/>
      <g fill="#1e293b"><circle cx="52" cy="140" r="21"/><circle cx="142" cy="140" r="21"/><circle cx="190" cy="140" r="21"/></g>
      <g fill="#cbd5e1"><circle cx="52" cy="140" r="10"/><circle cx="142" cy="140" r="10"/><circle cx="190" cy="140" r="10"/></g>
    `),

    // Xe ben nghiêng thùng đổ đất đá
    'dump-truck': svg(`
      <ellipse cx="122" cy="164" rx="100" ry="7" fill="#e2e8f0"/>
      <path d="M174,160 Q198,112 228,160 Z" fill="#92400e"/>
      <circle cx="196" cy="148" r="5" fill="#78350f"/><circle cx="210" cy="152" r="4" fill="#b45309"/><circle cx="186" cy="154" r="4" fill="#b45309"/>
      <line x1="98" y1="126" x2="122" y2="74" stroke="#94a3b8" stroke-width="8" stroke-linecap="round"/>
      <line x1="104" y1="113" x2="122" y2="74" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>
      <g transform="rotate(22 178 122)">
        <path d="M84,62 L192,62 L182,118 L92,118 Z" fill="#b45309"/>
        <path d="M78,66 L198,66 L188,122 L88,122 Z" fill="#f59e0b" stroke="#d97706" stroke-width="3" stroke-linejoin="round"/>
        <line x1="112" y1="72" x2="116" y2="116" stroke="#d97706" stroke-width="5" stroke-linecap="round"/>
        <line x1="142" y1="72" x2="142" y2="116" stroke="#d97706" stroke-width="5" stroke-linecap="round"/>
        <line x1="172" y1="72" x2="168" y2="116" stroke="#d97706" stroke-width="5" stroke-linecap="round"/>
      </g>
      <path d="M20,126 L20,90 Q20,78 32,74 L44,54 Q49,48 58,48 L76,48 L76,126 Z" fill="#fbbf24" stroke="#d97706" stroke-width="2"/>
      <path d="M34,76 L46,56 L68,56 L68,76 Z" fill="#bae6fd"/>
      <rect x="52" y="40" width="12" height="8" rx="4" fill="#ea580c"/>
      <rect x="18" y="124" width="174" height="12" rx="5" fill="#334155"/>
      <g fill="#1e293b"><circle cx="48" cy="141" r="21"/><circle cx="130" cy="141" r="21"/><circle cx="172" cy="141" r="21"/></g>
      <g fill="#fbbf24"><circle cx="48" cy="141" r="10"/><circle cx="130" cy="141" r="10"/><circle cx="172" cy="141" r="10"/></g>
    `),

    // Xe chở rác xanh lá có biểu tượng tái chế & thùng rác sau
    'garbage-truck': svg(`
      <ellipse cx="122" cy="164" rx="98" ry="7" fill="#e2e8f0"/>
      <path d="M76,44 L172,44 L192,68 L192,126 L76,126 Z" fill="#16a34a"/>
      <path d="M172,44 L192,68 L192,126 L172,126 Z" fill="#15803d"/>
      <circle cx="126" cy="85" r="22" fill="#dcfce7"/>
      <text x="126" y="96" text-anchor="middle" font-size="30" font-weight="700" fill="#15803d">♻</text>
      <path d="M20,126 L20,88 Q20,76 32,72 L42,54 Q47,48 56,48 L72,48 L72,126 Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="3"/>
      <path d="M32,74 L43,56 L65,56 L65,74 Z" fill="#bae6fd"/>
      <rect x="48" y="39" width="12" height="8" rx="4" fill="#f59e0b"/>
      <g transform="rotate(-18 206 102)">
        <rect x="196" y="78" width="24" height="36" rx="3" fill="#64748b"/>
        <rect x="193" y="73" width="30" height="6" rx="2" fill="#475569"/>
      </g>
      <line x1="188" y1="96" x2="202" y2="96" stroke="#334155" stroke-width="5" stroke-linecap="round"/>
      <rect x="18" y="124" width="178" height="11" rx="5" fill="#334155"/>
      <g fill="#1e293b"><circle cx="48" cy="140" r="20"/><circle cx="132" cy="140" r="20"/><circle cx="172" cy="140" r="20"/></g>
      <g fill="#cbd5e1"><circle cx="48" cy="140" r="9"/><circle cx="132" cy="140" r="9"/><circle cx="172" cy="140" r="9"/></g>
    `),

    // Xe quét đường có chổi tròn xoay & tia nước sạch phố
    'street-sweeper': svg(`
      <rect x="14" y="154" width="212" height="12" rx="6" fill="#94a3b8"/>
      <g stroke="#0ea5e9" stroke-width="3" stroke-linecap="round">
        <ellipse cx="34" cy="148" rx="18" ry="8" fill="#bae6fd"/>
        <line x1="18" y1="148" x2="50" y2="148"/><line x1="24" y1="143" x2="44" y2="153"/><line x1="24" y1="153" x2="44" y2="143"/>
        <ellipse cx="116" cy="148" rx="20" ry="8" fill="#bae6fd"/>
        <line x1="98" y1="148" x2="134" y2="148"/><line x1="104" y1="143" x2="128" y2="153"/><line x1="104" y1="153" x2="128" y2="143"/>
      </g>
      <line x1="48" y1="126" x2="34" y2="145" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
      <path d="M90,48 L198,48 Q208,48 208,58 L208,124 L90,124 Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="3"/>
      <rect x="92" y="96" width="115" height="14" fill="#0284c7"/>
      <rect x="92" y="110" width="115" height="8" fill="#f97316"/>
      <path d="M34,124 L34,76 Q34,54 54,54 L86,54 L86,124 Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="3"/>
      <path d="M40,94 L40,74 Q40,62 54,62 L78,62 L78,94 Z" fill="#7dd3fc"/>
      <rect x="58" y="43" width="14" height="9" rx="4" fill="#f97316"/>
      <circle cx="18" cy="138" r="3" fill="#38bdf8"/><circle cx="24" cy="130" r="2.5" fill="#38bdf8"/>
      <path d="M218,136 L221,143 L228,146 L221,149 L218,156 L215,149 L208,146 L215,143 Z" fill="#fbbf24"/>
      <g fill="#1e293b"><circle cx="68" cy="138" r="19"/><circle cx="174" cy="138" r="19"/></g>
      <g fill="#e2e8f0"><circle cx="68" cy="138" r="9"/><circle cx="174" cy="138" r="9"/></g>
    `),

    // Xe trộn bê tông bồn xoay sọc vàng xanh
    'cement-mixer': svg(`
      <ellipse cx="120" cy="164" rx="98" ry="7" fill="#e2e8f0"/>
      <path d="M188,74 L204,74 L204,126 L188,126 Z" fill="#475569"/>
      <line x1="198" y1="88" x2="220" y2="106" stroke="#64748b" stroke-width="7" stroke-linecap="round"/>
      <g transform="rotate(-15 138 82)">
        <ellipse cx="138" cy="82" rx="56" ry="37" fill="#fbbf24" stroke="#d97706" stroke-width="3"/>
        <path d="M108,49 Q124,82 108,115 L126,118 Q142,82 126,46 Z" fill="#2563eb"/>
        <path d="M148,47 Q164,82 148,117 L164,113 Q180,82 164,51 Z" fill="#2563eb"/>
      </g>
      <path d="M20,126 L20,90 Q20,78 32,74 L44,54 Q49,48 58,48 L74,48 L74,126 Z" fill="#f97316"/>
      <path d="M34,76 L45,56 L66,56 L66,76 Z" fill="#bae6fd"/>
      <rect x="18" y="124" width="190" height="11" rx="5" fill="#334155"/>
      <g fill="#1e293b"><circle cx="48" cy="140" r="20"/><circle cx="138" cy="140" r="20"/><circle cx="178" cy="140" r="20"/></g>
      <g fill="#cbd5e1"><circle cx="48" cy="140" r="9"/><circle cx="138" cy="140" r="9"/><circle cx="178" cy="140" r="9"/></g>
    `),

    // Xe tải bánh khổng lồ (Monster truck)
    'monster-truck': svg(`
      <ellipse cx="120" cy="168" rx="102" ry="8" fill="#e2e8f0"/>
      <line x1="68" y1="74" x2="68" y2="126" stroke="#facc15" stroke-width="9" stroke-dasharray="5 4"/>
      <line x1="172" y1="74" x2="172" y2="126" stroke="#facc15" stroke-width="9" stroke-dasharray="5 4"/>
      <line x1="68" y1="126" x2="120" y2="86" stroke="#475569" stroke-width="6"/>
      <line x1="172" y1="126" x2="120" y2="86" stroke="#475569" stroke-width="6"/>
      <path d="M34,76 L34,52 Q34,44 44,44 L82,44 L98,24 L152,24 L164,44 L206,44 Q212,44 212,52 L212,76 Z" fill="#dc2626"/>
      <path d="M102,30 L146,30 L155,46 L92,46 Z" fill="#7dd3fc"/>
      <path d="M44,60 L118,52 L110,64 L176,56 L124,72 L130,62 Z" fill="#facc15"/>
      <g fill="#1e293b" stroke="#0f172a" stroke-width="4" stroke-dasharray="12 6">
        <circle cx="68" cy="126" r="38"/><circle cx="172" cy="126" r="38"/>
      </g>
      <g fill="#334155"><circle cx="68" cy="126" r="26"/><circle cx="172" cy="126" r="26"/></g>
      <g fill="#ef4444"><circle cx="68" cy="126" r="14"/><circle cx="172" cy="126" r="14"/></g>
      <g fill="#fde047"><circle cx="68" cy="126" r="6"/><circle cx="172" cy="126" r="6"/></g>
    `),

    // Máy xúc có cần gàu khớp gập múc đất
    excavator: svg(`
      <ellipse cx="120" cy="166" rx="102" ry="7" fill="#e2e8f0"/>
      <path d="M174,162 Q202,130 228,162 Z" fill="#92400e"/>
      <rect x="24" y="128" width="104" height="30" rx="15" fill="#1e293b" stroke="#475569" stroke-width="4"/>
      <circle cx="44" cy="143" r="8" fill="#fbbf24"/><circle cx="76" cy="143" r="7" fill="#94a3b8"/><circle cx="108" cy="143" r="8" fill="#fbbf24"/>
      <rect x="64" y="120" width="24" height="10" fill="#475569"/>
      <path d="M28,120 L28,84 Q28,74 38,74 L70,74 L76,58 L118,58 Q124,58 124,66 L124,120 Z" fill="#f59e0b" stroke="#d97706" stroke-width="2"/>
      <rect x="80" y="65" width="36" height="32" rx="5" fill="#7dd3fc"/>
      <path d="M116,88 L160,32 L172,38 L128,98 Z" fill="#fbbf24" stroke="#d97706" stroke-width="3" stroke-linejoin="round"/>
      <path d="M158,34 L172,34 L204,104 L192,108 Z" fill="#fbbf24" stroke="#d97706" stroke-width="3" stroke-linejoin="round"/>
      <line x1="126" y1="68" x2="150" y2="42" stroke="#64748b" stroke-width="5" stroke-linecap="round"/>
      <path d="M192,102 L222,106 Q224,134 196,138 L188,144 L190,135 L182,139 L185,130 L178,132 L184,122 Z" fill="#334155"/>
      <circle cx="164" cy="36" r="5" fill="#475569"/><circle cx="198" cy="106" r="5" fill="#475569"/>
    `),

    // Máy ủi bánh xích có lưỡi ủi lớn phía trước
    bulldozer: svg(`
      <ellipse cx="122" cy="166" rx="102" ry="7" fill="#e2e8f0"/>
      <path d="M12,160 Q30,118 52,160 Z" fill="#92400e"/>
      <line x1="54" y1="134" x2="104" y2="134" stroke="#d97706" stroke-width="10" stroke-linecap="round"/>
      <line x1="56" y1="106" x2="88" y2="120" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/>
      <path d="M58,76 L44,76 Q32,116 44,156 L60,156 L54,116 Z" fill="#fbbf24" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/>
      <rect x="92" y="48" width="9" height="32" rx="3" fill="#334155"/>
      <path d="M78,122 L78,80 Q78,72 88,72 L134,72 L134,44 L192,44 Q198,44 198,52 L198,122 Z" fill="#f59e0b" stroke="#d97706" stroke-width="2"/>
      <rect x="142" y="52" width="46" height="40" rx="5" fill="#7dd3fc"/>
      <path d="M198,108 L216,118 L212,148" fill="none" stroke="#475569" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M84,158 L194,158 Q210,158 202,138 L182,114 Q174,106 162,114 L84,132 Q68,144 84,158 Z" fill="#1e293b" stroke="#475569" stroke-width="4"/>
      <circle cx="174" cy="126" r="10" fill="#fbbf24"/><circle cx="96" cy="144" r="9" fill="#fbbf24"/><circle cx="136" cy="144" r="8" fill="#94a3b8"/><circle cx="178" cy="146" r="9" fill="#fbbf24"/>
    `),

    // Xe lu với quả lu sắt tròn khổng lồ phía trước
    'road-roller': svg(`
      <rect x="14" y="156" width="212" height="12" rx="6" fill="#64748b"/>
      <rect x="102" y="50" width="8" height="34" rx="3" fill="#334155"/>
      <circle cx="106" cy="38" r="6" fill="#cbd5e1"/><circle cx="116" cy="28" r="8" fill="#e2e8f0"/>
      <rect x="126" y="34" width="66" height="9" rx="4" fill="#d97706"/>
      <line x1="134" y1="43" x2="134" y2="82" stroke="#475569" stroke-width="5"/>
      <line x1="184" y1="43" x2="184" y2="82" stroke="#475569" stroke-width="5"/>
      <line x1="145" y1="82" x2="155" y2="66" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
      <rect x="164" y="64" width="16" height="18" rx="4" fill="#334155"/>
      <path d="M90,130 L90,88 Q90,78 102,78 L202,78 Q210,78 210,88 L210,130 Z" fill="#f59e0b" stroke="#d97706" stroke-width="2"/>
      <circle cx="58" cy="122" r="36" fill="#94a3b8" stroke="#475569" stroke-width="5"/>
      <circle cx="58" cy="122" r="24" fill="none" stroke="#cbd5e1" stroke-width="3"/>
      <path d="M96,96 L58,96 L58,122" fill="none" stroke="#fbbf24" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="58" cy="122" r="9" fill="#334155"/>
      <circle cx="176" cy="128" r="29" fill="#1e293b" stroke="#0f172a" stroke-width="3"/>
      <circle cx="176" cy="128" r="14" fill="#fbbf24"/>
    `),

    // Cần cẩu vươn tay cần dài nâng dầm thép
    crane: svg(`
      <ellipse cx="116" cy="166" rx="98" ry="6" fill="#e2e8f0"/>
      <line x1="202" y1="26" x2="202" y2="96" stroke="#475569" stroke-width="3"/>
      <rect x="195" y="92" width="14" height="14" rx="3" fill="#f59e0b" stroke="#1e293b" stroke-width="2"/>
      <path d="M202,106 L202,113 Q202,120 196,120" fill="none" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
      <rect x="174" y="120" width="54" height="12" rx="2" fill="#ef4444" stroke="#b91c1c" stroke-width="2"/>
      <line x1="106" y1="104" x2="142" y2="66" stroke="#94a3b8" stroke-width="6" stroke-linecap="round"/>
      <path d="M78,104 L198,18 L206,26 L90,114 Z" fill="#fbbf24" stroke="#d97706" stroke-width="3" stroke-linejoin="round"/>
      <rect x="66" y="76" width="44" height="44" rx="6" fill="#f59e0b" stroke="#d97706" stroke-width="2"/>
      <rect x="74" y="83" width="26" height="20" rx="3" fill="#7dd3fc"/>
      <path d="M16,134 L16,102 Q16,92 26,92 L58,92 L58,134 Z" fill="#fbbf24" stroke="#d97706" stroke-width="2"/>
      <rect x="22" y="98" width="24" height="16" rx="3" fill="#bae6fd"/>
      <rect x="14" y="128" width="144" height="12" rx="5" fill="#334155"/>
      <g fill="#1e293b"><circle cx="40" cy="145" r="17"/><circle cx="94" cy="145" r="17"/><circle cx="134" cy="145" r="17"/></g>
      <g fill="#fbbf24"><circle cx="40" cy="145" r="8"/><circle cx="94" cy="145" r="8"/><circle cx="134" cy="145" r="8"/></g>
    `),

    // Xe ba bánh trẻ em (Tricycle) có bàn đạp & giỏ đồ chơi
    tricycle: svg(`
      <ellipse cx="118" cy="166" rx="90" ry="7" fill="#e2e8f0"/>
      <circle cx="68" cy="128" r="22" fill="#334155"/><circle cx="68" cy="128" r="11" fill="#7dd3fc"/>
      <rect x="26" y="84" width="38" height="26" rx="5" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
      <path d="M52,138 L98,94 L154,74" fill="none" stroke="#ef4444" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
      <line x1="144" y1="40" x2="174" y2="132" stroke="#94a3b8" stroke-width="8" stroke-linecap="round"/>
      <line x1="128" y1="40" x2="156" y2="40" stroke="#2563eb" stroke-width="9" stroke-linecap="round"/>
      <circle cx="156" cy="31" r="6" fill="#fbbf24"/>
      <rect x="78" y="78" width="36" height="13" rx="6" fill="#2563eb"/>
      <circle cx="50" cy="138" r="25" fill="#1e293b"/><circle cx="50" cy="138" r="13" fill="#38bdf8"/>
      <circle cx="174" cy="130" r="33" fill="#1e293b"/><circle cx="174" cy="130" r="19" fill="#fde047"/>
      <circle cx="174" cy="130" r="6" fill="#ef4444"/>
      <line x1="174" y1="130" x2="192" y2="144" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
      <rect x="184" y="141" width="16" height="7" rx="3" fill="#2563eb"/>
    `),

    // Xe scooter điện có đèn pha LED & ký hiệu tia sét pin
    'electric-scooter': svg(`
      <ellipse cx="120" cy="166" rx="88" ry="6" fill="#e2e8f0"/>
      <polygon points="164,50 226,34 226,70" fill="#fef08a" opacity="0.75"/>
      <circle cx="56" cy="140" r="23" fill="#1e293b"/><circle cx="56" cy="140" r="11" fill="#06b6d4"/>
      <circle cx="184" cy="140" r="23" fill="#1e293b"/><circle cx="184" cy="140" r="11" fill="#06b6d4"/>
      <path d="M36,124 Q56,108 76,132" fill="none" stroke="#0891b2" stroke-width="7" stroke-linecap="round"/>
      <rect x="56" y="130" width="114" height="16" rx="8" fill="#1e293b" stroke="#06b6d4" stroke-width="3"/>
      <line x1="164" y1="134" x2="148" y2="34" stroke="#334155" stroke-width="9" stroke-linecap="round"/>
      <line x1="132" y1="34" x2="162" y2="34" stroke="#06b6d4" stroke-width="8" stroke-linecap="round"/>
      <circle cx="160" cy="50" r="6" fill="#fde047" stroke="#475569" stroke-width="2"/>
      <circle cx="114" cy="102" r="17" fill="#22c55e"/>
      <polygon points="117,89 106,104 114,104 111,115 123,100 115,100" fill="#fef08a"/>
    `),

    // Tàu ngầm vàng có kính tiềm vọng, ô cửa tròn & bong bóng dưới biển
    submarine: svg(`
      <ellipse cx="120" cy="108" rx="104" ry="70" fill="#e0f2fe"/>
      <rect x="22" y="96" width="16" height="32" rx="4" fill="#ef4444"/>
      <ellipse cx="20" cy="96" rx="5" ry="13" fill="#f97316"/><ellipse cx="20" cy="128" rx="5" ry="13" fill="#f97316"/>
      <path d="M118,56 L118,26 L138,26" fill="none" stroke="#ca8a04" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="141" cy="26" r="6" fill="#38bdf8" stroke="#ca8a04" stroke-width="3"/>
      <rect x="94" y="54" width="50" height="30" rx="12" fill="#eab308" stroke="#ca8a04" stroke-width="3"/>
      <ellipse cx="122" cy="112" rx="80" ry="38" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
      <g fill="#7dd3fc" stroke="#ca8a04" stroke-width="4">
        <circle cx="82" cy="112" r="12"/><circle cx="122" cy="112" r="12"/><circle cx="162" cy="112" r="12"/>
      </g>
      <circle cx="36" cy="68" r="7" fill="#ffffff" opacity="0.8"/><circle cx="52" cy="52" r="5" fill="#ffffff" opacity="0.8"/><circle cx="194" cy="64" r="6" fill="#ffffff" opacity="0.8"/>
    `),

    // Máy bay chiến đấu phản lực cánh tam giác & lửa đuôi
    'fighter-jet': svg(`
      <g transform="rotate(-16 120 96)">
        <path d="M6,96 L38,86 L34,96 L38,106 Z" fill="#f97316"/>
        <path d="M18,96 L38,91 L38,101 Z" fill="#fef08a"/>
        <polygon points="82,96 58,42 84,42 136,96" fill="#64748b"/>
        <polygon points="82,96 58,150 84,150 136,96" fill="#475569"/>
        <polygon points="40,92 26,62 56,88" fill="#334155"/>
        <polygon points="40,100 26,130 56,104" fill="#334155"/>
        <path d="M36,86 L156,82 L226,96 L156,110 L36,106 Z" fill="#94a3b8" stroke="#475569" stroke-width="2"/>
        <polygon points="196,90 226,96 196,102" fill="#334155"/>
        <ellipse cx="152" cy="92" rx="24" ry="8" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>
        <circle cx="84" cy="62" r="8" fill="#ef4444"/><circle cx="84" cy="62" r="4" fill="#fef08a"/>
        <circle cx="84" cy="130" r="8" fill="#ef4444"/><circle cx="84" cy="130" r="4" fill="#fef08a"/>
      </g>
    `),

    // Khinh khí cầu nhiều màu có giỏ mây & ngọn lửa
    'hot-air-balloon': svg(`
      <g fill="#e0f2fe">
        <circle cx="42" cy="62" r="14"/><circle cx="56" cy="62" r="18"/><circle cx="70" cy="64" r="12"/>
        <circle cx="182" cy="112" r="13"/><circle cx="196" cy="110" r="16"/><circle cx="210" cy="114" r="11"/>
      </g>
      <line x1="104" y1="126" x2="108" y2="148" stroke="#64748b" stroke-width="3"/>
      <line x1="136" y1="126" x2="132" y2="148" stroke="#64748b" stroke-width="3"/>
      <path d="M120,130 Q127,140 120,146 Q113,140 120,130 Z" fill="#f97316"/>
      <path d="M120,14 C64,14 58,86 98,126 L142,126 C182,86 176,14 120,14 Z" fill="#ef4444"/>
      <path d="M120,14 C84,14 80,86 106,126 L134,126 C160,86 156,14 120,14 Z" fill="#facc15"/>
      <path d="M120,14 C104,14 102,86 113,126 L127,126 C138,86 136,14 120,14 Z" fill="#0ea5e9"/>
      <rect x="96" y="122" width="48" height="7" rx="3" fill="#b91c1c"/>
      <rect x="102" y="148" width="36" height="28" rx="6" fill="#b45309" stroke="#78350f" stroke-width="3"/>
      <line x1="102" y1="158" x2="138" y2="158" stroke="#fde68a" stroke-width="2"/>
      <line x1="102" y1="167" x2="138" y2="167" stroke="#fde68a" stroke-width="2"/>
    `),

    // Máy bay không người lái (Drone / Flycam 4 cánh quạt + camera)
    drone: svg(`
      <g fill="#bae6fd" stroke="#0284c7" stroke-width="2" opacity="0.85">
        <ellipse cx="46" cy="54" rx="34" ry="8"/><ellipse cx="194" cy="54" rx="34" ry="8"/>
        <ellipse cx="38" cy="100" rx="32" ry="8"/><ellipse cx="202" cy="100" rx="32" ry="8"/>
      </g>
      <g stroke="#475569" stroke-width="7" stroke-linecap="round">
        <line x1="120" y1="88" x2="46" y2="62"/><line x1="120" y1="88" x2="194" y2="62"/>
        <line x1="120" y1="92" x2="38" y2="108"/><line x1="120" y1="92" x2="202" y2="108"/>
      </g>
      <path d="M88,104 L76,148 M152,104 L164,148 M68,148 L88,148 M152,148 L172,148" stroke="#334155" stroke-width="5" stroke-linecap="round"/>
      <g fill="#1e293b">
        <rect x="38" y="54" width="16" height="14" rx="4"/><rect x="186" y="54" width="16" height="14" rx="4"/>
        <rect x="30" y="100" width="16" height="14" rx="4"/><rect x="194" y="100" width="16" height="14" rx="4"/>
      </g>
      <ellipse cx="120" cy="90" rx="38" ry="18" fill="#f8fafc" stroke="#0284c7" stroke-width="3"/>
      <circle cx="102" cy="88" r="4" fill="#22c55e"/><circle cx="138" cy="88" r="4" fill="#ef4444"/>
      <circle cx="120" cy="122" r="16" fill="#334155"/>
      <circle cx="120" cy="122" r="9" fill="#38bdf8"/><circle cx="117" cy="119" r="3" fill="#ffffff"/>
    `),

    // Rùa biển có chân chèo dài bơi dưới đại dương (khác hẳn rùa cạn Tortoise)
    'sea-turtle': svg(`
      <ellipse cx="120" cy="96" rx="104" ry="74" fill="#e0f2fe"/>
      <circle cx="44" cy="52" r="6" fill="#ffffff" opacity="0.8"/><circle cx="192" cy="136" r="7" fill="#ffffff" opacity="0.8"/><circle cx="180" cy="44" r="5" fill="#ffffff" opacity="0.8"/>
      <g transform="rotate(-14 118 98)">
        <path d="M114,66 C126,18 158,20 144,66 Z" fill="#22c55e" stroke="#15803d" stroke-width="3"/>
        <path d="M114,130 C126,178 158,176 144,130 Z" fill="#22c55e" stroke="#15803d" stroke-width="3"/>
        <ellipse cx="56" cy="76" rx="18" ry="9" transform="rotate(-25 56 76)" fill="#22c55e" stroke="#15803d" stroke-width="3"/>
        <ellipse cx="56" cy="120" rx="18" ry="9" transform="rotate(25 56 120)" fill="#22c55e" stroke="#15803d" stroke-width="3"/>
        <circle cx="178" cy="98" r="20" fill="#4ade80" stroke="#15803d" stroke-width="3"/>
        <circle cx="184" cy="91" r="4.5" fill="#0f172a"/><circle cx="185.5" cy="89.5" r="1.5" fill="#ffffff"/>
        <path d="M178,104 Q186,109 192,103" fill="none" stroke="#14532d" stroke-width="2.5" stroke-linecap="round"/>
        <ellipse cx="110" cy="98" rx="52" ry="38" fill="#16a34a" stroke="#14532d" stroke-width="4"/>
        <polygon points="94,82 126,82 136,98 126,114 94,114 84,98" fill="#15803d" stroke="#86efac" stroke-width="3"/>
        <line x1="94" y1="82" x2="82" y2="66" stroke="#86efac" stroke-width="3"/><line x1="126" y1="82" x2="138" y2="66" stroke="#86efac" stroke-width="3"/>
        <line x1="94" y1="114" x2="82" y2="130" stroke="#86efac" stroke-width="3"/><line x1="126" y1="114" x2="138" y2="130" stroke="#86efac" stroke-width="3"/>
      </g>
    `),

    // Sao biển cam hồng mũm mĩm dưới biển (khác ngôi sao vàng trên trời)
    starfish: svg(`
      <ellipse cx="120" cy="98" rx="98" ry="74" fill="#e0f2fe"/>
      <circle cx="48" cy="56" r="6" fill="#ffffff" opacity="0.85"/><circle cx="192" cy="64" r="5" fill="#ffffff" opacity="0.85"/>
      <path d="M120,22 L140,68 L190,74 L152,108 L163,158 L120,133 L77,158 L88,108 L50,74 L100,68 Z"
        fill="#fb7185" stroke="#f43f5e" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"/>
      <g fill="#fecdd3">
        <circle cx="120" cy="40" r="4"/><circle cx="120" cy="54" r="4"/>
        <circle cx="172" cy="79" r="4"/><circle cx="157" cy="83" r="4"/>
        <circle cx="152" cy="143" r="4"/><circle cx="143" cy="130" r="4"/>
        <circle cx="88" cy="143" r="4"/><circle cx="97" cy="130" r="4"/>
        <circle cx="68" cy="79" r="4"/><circle cx="83" cy="83" r="4"/>
      </g>
      <circle cx="107" cy="92" r="5.5" fill="#1e293b"/><circle cx="133" cy="92" r="5.5" fill="#1e293b"/>
      <circle cx="109" cy="90" r="2" fill="#ffffff"/><circle cx="135" cy="90" r="2" fill="#ffffff"/>
      <ellipse cx="98" cy="102" rx="5" ry="3" fill="#fda4af"/><ellipse cx="142" cy="102" rx="5" ry="3" fill="#fda4af"/>
      <path d="M111,105 Q120,114 129,105" fill="none" stroke="#881337" stroke-width="3" stroke-linecap="round"/>
    `)
  };
})();

function renderCurrentCard() {
  stopActiveAudio();
  const deck = state.decks.find((d) => d.id === state.currentDeckId);
  if (!deck) return;
  const card = deck.cards[state.currentCardIndex];
  if (!card) return;

  flashcardEl.classList.toggle('is-flipped', state.isFlipped);
  currentDeckNameEl.textContent = `${deck.icon || ''} ${deck.nameVi}`;
  cardCounterEl.textContent = `${state.currentCardIndex + 1} / ${deck.cards.length}`;

  // Mặt trước: Ảnh upload -> Hình minh họa SVG đặc trưng -> Emoji
  if (card.image) {
    cardVisualEl.innerHTML = `<img src="${escapeHtml(card.image)}" alt="${escapeHtml(card.en)}" />`;
  } else if (CARD_ART[card.id]) {
    cardVisualEl.innerHTML = CARD_ART[card.id];
  } else {
    cardVisualEl.innerHTML = `<span class="card-emoji">${escapeHtml(card.emoji || '🖼️')}</span>`;
  }
  cardSoundCueEl.textContent = card.soundText || '';

  // Mặt sau: Song ngữ Anh - Việt + IPA
  cardEnEl.textContent = card.en;
  cardIpaEl.textContent = card.ipa || '';
  cardViEl.textContent = card.vi;

  // Thẻ nào cũng có âm thanh (MP3 nếu có, không thì tự tổng hợp) => luôn hiện nút
  btnPlaySfx.classList.remove('hidden');

  // Cập nhật URL để dễ chia sẻ / kiểm tra
  const url = new URL(window.location.href);
  url.searchParams.set('card', card.id);
  window.history.replaceState({}, '', url.pathname + url.search);
}

function toggleFlip() {
  state.isFlipped = !state.isFlipped;
  flashcardEl.classList.toggle('is-flipped', state.isFlipped);
}

function getCurrentCard() {
  const deck = state.decks.find((d) => d.id === state.currentDeckId);
  return deck?.cards?.[state.currentCardIndex] || null;
}

// CHỈ PHÁT ÂM TIẾNG ANH – trả về Promise, resolve khi giọng đọc kết thúc
function speakEnglish(text) {
  return new Promise((resolve) => {
    if (!('speechSynthesis' in window) || !text) {
      if (text) showToast('Trình duyệt không hỗ trợ đọc giọng nói.');
      resolve();
      return;
    }
    window.speechSynthesis.cancel();
    clearTimeout(state.speechTimer);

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

    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      clearTimeout(state.speechTimer);
      resolve();
    };
    // Phòng hờ: một số trình duyệt không bắn sự kiện onend
    const armTimer = (ms) => {
      clearTimeout(state.speechTimer);
      state.speechTimer = setTimeout(finish, ms);
    };
    utter.onstart = () => armTimer(1000 + text.length * 160);
    utter.onend = finish;
    utter.onerror = finish;
    armTimer(4000); // nếu giọng đọc không khởi động được

    state.currentUtterance = utter; // giữ tham chiếu để Chrome không thu gom mất sự kiện
    window.speechSynthesis.speak(utter);
  });
}

function stopActiveAudio() {
  state.playToken++; // hủy mọi chuỗi phát đang chờ
  clearTimeout(state.sfxTimer);
  clearTimeout(state.speechTimer);
  if (state.activeAudio) {
    state.activeAudio.pause();
    state.activeAudio.currentTime = 0;
    state.activeAudio = null;
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  SoundFX.stop();
}

function waitMs(ms) {
  return new Promise((resolve) => {
    clearTimeout(state.sfxTimer);
    state.sfxTimer = setTimeout(resolve, ms);
  });
}

// Phát file MP3 của thẻ. Trả về true nếu phát được.
async function playCardMp3(card, token, bufferPromise) {
  const buffer = await bufferPromise;
  if (token !== state.playToken) return true;
  if (buffer && SoundFX.playBuffer(buffer)) return true;

  // Dự phòng: dùng thẻ <audio> (khi fetch bị chặn, vd. mở bằng file://)
  const audio = new Audio(card.audio);
  state.activeAudio = audio;
  try {
    await audio.play();
    return true;
  } catch {
    if (state.activeAudio === audio) state.activeAudio = null;
    return false;
  }
}

// Ưu tiên MP3 trong card.audio, nếu không có/lỗi thì tự tổng hợp bằng Web Audio
async function playCardSound(card, token, bufferPromise) {
  if (!card || token !== state.playToken) return;
  if (card.audio) {
    const ok = await playCardMp3(card, token, bufferPromise);
    if (ok || token !== state.playToken) return;
  }
  SoundFX.play(SoundFX.resolveKey(card));
}

// Đọc tiếng Anh -> nghỉ 0.5s -> phát âm thanh minh họa (2.5 - 3s)
async function playCardSequence(card) {
  if (!card) return;
  stopActiveAudio();
  const token = state.playToken;
  SoundFX.unlock(); // phải gọi ngay trong sự kiện bấm (iOS)
  const bufferPromise = card.audio ? SoundFX.preload(card.audio) : null;

  await speakEnglish(card.en);
  if (token !== state.playToken) return;

  await waitMs(PAUSE_AFTER_SPEECH_MS);
  if (token !== state.playToken) return;

  await playCardSound(card, token, bufferPromise);
}

function playCurrentCardSequence() {
  playCardSequence(getCurrentCard());
}

// Nút "Nghe âm thanh": chỉ phát âm thanh minh họa, không đọc
function playCardSfx() {
  const card = getCurrentCard();
  if (!card) return;
  stopActiveAudio();
  const token = state.playToken;
  SoundFX.unlock();
  playCardSound(card, token, card.audio ? SoundFX.preload(card.audio) : null);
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

// Bấm vào thẻ: lật thẻ + đọc tiếng Anh rồi phát âm thanh minh họa
flashcardEl.addEventListener('click', () => {
  toggleFlip();
  playCurrentCardSequence();
});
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

// Nút phát âm: đọc tiếng Anh -> nghỉ 0.5s -> âm thanh phương tiện / con vật
document.getElementById('btn-speak-en').addEventListener('click', playCurrentCardSequence);
document.getElementById('btn-quick-speak').addEventListener('click', playCurrentCardSequence);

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
