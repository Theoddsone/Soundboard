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
      { id: 'cruise-ship', en: 'Cruise ship', vi: 'Tàu du lịch', ipa: '/ˈkruːz ʃɪp/', soundText: 'Tu tu!', emoji: '🚢', image: '', audio: '' },
      { id: 'helicopter', en: 'Helicopter', vi: 'Máy bay trực thăng', ipa: '/ˈhelɪˌkɑːptər/', soundText: 'Phạch phạch!', emoji: '🚁', image: '', audio: '' },
      { id: 'submarine', en: 'Submarine', vi: 'Tàu ngầm', ipa: '/ˌsʌbməˈriːn/', soundText: 'Bong bóng!', emoji: '🚤', image: '', audio: '' },
      { id: 'scooter', en: 'Scooter', vi: 'Xe tay ga', ipa: '/ˈskuːtər/', soundText: 'Vù êm ru!', emoji: '🛵', image: '', audio: '' },
      { id: 'electric-bike', en: 'Electric bike', vi: 'Xe đạp điện', ipa: '/ɪˈlektrɪk baɪk/', soundText: 'Vi vu êm!', emoji: '🚲', image: '', audio: '' },
      { id: 'tricycle', en: 'Tricycle', vi: 'Xe ba bánh', ipa: '/ˈtraɪsɪkəl/', soundText: 'Píp píp vui!', emoji: '🛴', image: '', audio: '' },
      { id: 'van', en: 'Van', vi: 'Xe tải nhỏ / xe van', ipa: '/væn/', soundText: 'Bíp bíp đi!', emoji: '🚐', image: '', audio: '' },
      { id: 'taxi', en: 'Taxi', vi: 'Xe taxi', ipa: '/ˈtæksi/', soundText: 'Bíp bíp đón!', emoji: '🚕', image: '', audio: '' },
      { id: 'pickup-truck', en: 'Pickup truck', vi: 'Xe bán tải', ipa: '/ˈpɪkʌp trʌk/', soundText: 'Brừm khỏe ghê!', emoji: '🛻', image: '', audio: '' },
      { id: 'suv', en: 'SUV', vi: 'Xe SUV', ipa: '/ˌes juː ˈviː/', soundText: 'Bon bon chạy!', emoji: '🚙', image: '', audio: '' },
      { id: 'sports-car', en: 'Sports car', vi: 'Xe thể thao', ipa: '/ˈspɔːrts kɑːr/', soundText: 'Vừm vừm nhanh!', emoji: '🏎️', image: '', audio: '' },
      { id: 'race-car', en: 'Race car', vi: 'Xe đua', ipa: '/ˈreɪs kɑːr/', soundText: 'Vùuu siêu tốc!', emoji: '🏎️', image: '', audio: '' },
      { id: 'coach', en: 'Coach', vi: 'Xe khách đường dài', ipa: '/koʊtʃ/', soundText: 'Píp píp xa!', emoji: '🚍', image: '', audio: '' },
      { id: 'double-decker-bus', en: 'Double-decker bus', vi: 'Xe buýt hai tầng', ipa: '/ˌdʌbəl ˈdekər bʌs/', soundText: 'Píp píp cao!', emoji: '🚌', image: '', audio: '' },
      { id: 'school-bus', en: 'School bus', vi: 'Xe buýt trường học', ipa: '/ˈskuːl bʌs/', soundText: 'Bíp bíp tới lớp!', emoji: '🚌', image: '', audio: '' },
      { id: 'cable-car', en: 'Cable car', vi: 'Xe cáp treo', ipa: '/ˈkeɪbəl kɑːr/', soundText: 'Leng keng bay!', emoji: '🚡', image: '', audio: '' },
      { id: 'bulldozer', en: 'Bulldozer', vi: 'Máy ủi', ipa: '/ˈbʊldoʊzər/', soundText: 'Ầm ầm ủi!', emoji: '🚜', image: '', audio: '' },
      { id: 'crane-truck', en: 'Crane truck', vi: 'Xe cần cẩu', ipa: '/ˈkreɪn trʌk/', soundText: 'Keng keng cẩu!', emoji: '🏗️', image: '', audio: '' },
      { id: 'dump-truck', en: 'Dump truck', vi: 'Xe ben', ipa: '/ˈdʌmp trʌk/', soundText: 'Tít tít đổ!', emoji: '🚚', image: '', audio: '' },
      { id: 'road-roller', en: 'Road roller', vi: 'Xe lu', ipa: '/ˈroʊd ˌroʊlər/', soundText: 'Ình ịch lăn!', emoji: '🚜', image: '', audio: '' },
      { id: 'police-motorcycle', en: 'Police motorcycle', vi: 'Xe mô tô cảnh sát', ipa: '/pəˈliːs ˈmoʊtərˌsaɪkəl/', soundText: 'Brừm hú o e!', emoji: '🏍️', image: '', audio: '' },
      { id: 'tow-truck', en: 'Tow truck', vi: 'Xe cứu hộ kéo xe', ipa: '/ˈtoʊ trʌk/', soundText: 'Tít tít kéo!', emoji: '🚚', image: '', audio: '' },
      { id: 'truck', en: 'Truck', vi: 'Xe tải', ipa: '/trʌk/', soundText: 'Bòoo chở hàng!', emoji: '🚚', image: '', audio: '' },
      { id: 'garbage-truck', en: 'Garbage truck', vi: 'Xe chở rác', ipa: '/ˈɡɑːrbɪdʒ trʌk/', soundText: 'Tít tít gom rác!', emoji: '🚛', image: '', audio: '' },
      { id: 'container-truck', en: 'Container truck', vi: 'Xe chở container', ipa: '/kənˈteɪnər trʌk/', soundText: 'Bòoo siêu to!', emoji: '🚛', image: '', audio: '' },
      { id: 'tractor', en: 'Tractor', vi: 'Máy kéo', ipa: '/ˈtræktər/', soundText: 'Pành pạch kéo!', emoji: '🚜', image: '', audio: '' },
      { id: 'jeep', en: 'Jeep', vi: 'Xe jeep', ipa: '/dʒiːp/', soundText: 'Gừm gừm leo!', emoji: '🚙', image: '', audio: '' },
      { id: 'high-speed-train', en: 'High-speed train', vi: 'Tàu cao tốc', ipa: '/ˌhaɪ ˈspiːd treɪn/', soundText: 'Vút nhanh ghê!', emoji: '🚄', image: '', audio: '' },
      { id: 'subway', en: 'Subway', vi: 'Tàu điện ngầm', ipa: '/ˈsʌbweɪ/', soundText: 'Đinh đong chạy!', emoji: '🚇', image: '', audio: '' },
      { id: 'boat', en: 'Boat', vi: 'Thuyền', ipa: '/boʊt/', soundText: 'Rào rào sóng!', emoji: '🛶', image: '', audio: '' },
      { id: 'ship', en: 'Ship', vi: 'Tàu thủy', ipa: '/ʃɪp/', soundText: 'Tuuu vượt sóng!', emoji: '🛳️', image: '', audio: '' },
      { id: 'sailboat', en: 'Sailboat', vi: 'Thuyền buồm', ipa: '/ˈseɪlboʊt/', soundText: 'Vi vu gió!', emoji: '⛵', image: '', audio: '' },
      { id: 'speedboat', en: 'Speedboat', vi: 'Tàu cao tốc nhỏ', ipa: '/ˈspiːdboʊt/', soundText: 'Ào ào lướt!', emoji: '🚤', image: '', audio: '' },
      { id: 'rowboat', en: 'Rowboat', vi: 'Thuyền chèo tay', ipa: '/ˈroʊboʊt/', soundText: 'Õm rào chèo!', emoji: '🚣', image: '', audio: '' },
      { id: 'yacht', en: 'Yacht', vi: 'Du thuyền', ipa: '/jɑːt/', soundText: 'Rì rào biển!', emoji: '🛥️', image: '', audio: '' },
      { id: 'fishing-boat', en: 'Fishing boat', vi: 'Thuyền đánh cá', ipa: '/ˈfɪʃɪŋ boʊt/', soundText: 'Tành tạch ra khơi!', emoji: '⛴️', image: '', audio: '' },
      { id: 'ferry', en: 'Ferry', vi: 'Phà', ipa: '/ˈferi/', soundText: 'Tuuu qua sông!', emoji: '⛴️', image: '', audio: '' },
      { id: 'fighter-jet', en: 'Fighter jet', vi: 'Máy bay chiến đấu', ipa: '/ˈfaɪtər dʒet/', soundText: 'Ầm vút bay!', emoji: '✈️', image: '', audio: '' },
      { id: 'hot-air-balloon', en: 'Hot-air balloon', vi: 'Khinh khí cầu', ipa: '/ˌhɑːt ˈer bəˌluːn/', soundText: 'Phùuu bay lên!', emoji: '🎈', image: '', audio: '' },
      { id: 'drone', en: 'Drone', vi: 'Máy bay không người lái', ipa: '/droʊn/', soundText: 'Vo ve bay!', emoji: '🛸', image: '', audio: '' },
      { id: 'rocket', en: 'Rocket', vi: 'Tên lửa', ipa: '/ˈrɑːkɪt/', soundText: 'Ùm vút lên trời!', emoji: '🚀', image: '', audio: '' },
      { id: 'spaceship', en: 'Spaceship', vi: 'Phi thuyền', ipa: '/ˈspeɪsʃɪp/', soundText: 'Chíu chíu bay!', emoji: '🛸', image: '', audio: '' },
      { id: 'wheelchair', en: 'Wheelchair', vi: 'Xe lăn', ipa: '/ˈwiːltʃer/', soundText: 'Lăn êm êm!', emoji: '🦽', image: '', audio: '' },
      { id: 'electric-scooter', en: 'Electric scooter', vi: 'Xe scooter điện', ipa: '/ɪˈlektrɪk ˈskuːtər/', soundText: 'Vù vù lướt!', emoji: '🛴', image: '', audio: '' }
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
    cards: [
      { id: 'bicycle', en: 'Bicycle', vi: 'Xe đạp', ipa: '/ˈbaɪsɪkəl/', soundText: 'Kính coong!', emoji: '🚲', image: '', audio: '' },
      { id: 'motorbike', en: 'Motorbike', vi: 'Xe máy', ipa: '/ˈmoʊtərbaɪk/', soundText: 'Brừm brừm!', emoji: '🏍️', image: '', audio: '' },
      { id: 'excavator', en: 'Excavator', vi: 'Máy xúc', ipa: '/ˈekskəveɪtər/', soundText: 'Rầm rầm!', emoji: '🚜', image: '', audio: '' },
      { id: 'cement-mixer', en: 'Cement mixer', vi: 'Xe trộn bê tông', ipa: '/sɪˈment ˈmɪksər/', soundText: 'Xoay xoay!', emoji: '🚛', image: '', audio: '' },
      { id: 'minibus', en: 'Minibus', vi: 'Xe buýt nhỏ', ipa: '/ˈmɪnɪˌbʌs/', soundText: 'Píp píp nhỏ!', emoji: '🚐', image: '', audio: '' },
      { id: 'minivan', en: 'Minivan', vi: 'Xe đa dụng cỡ nhỏ', ipa: '/ˈmɪnɪˌvæn/', soundText: 'Bon bon êm!', emoji: '🚐', image: '', audio: '' },
      { id: 'limousine', en: 'Limousine', vi: 'Xe limousine', ipa: '/ˌlɪməˈziːn/', soundText: 'Êm ru sang!', emoji: '🚘', image: '', audio: '' },
      { id: 'convertible', en: 'Convertible', vi: 'Xe mui trần', ipa: '/kənˈvɝːtəbəl/', soundText: 'Vừm đón gió!', emoji: '🚗', image: '', audio: '' },
      { id: 'go-kart', en: 'Go-kart', vi: 'Xe đua mini', ipa: '/ˈɡoʊ kɑːrt/', soundText: 'Én én đua!', emoji: '🏎️', image: '', audio: '' },
      { id: 'shuttle-bus', en: 'Shuttle bus', vi: 'Xe buýt đưa đón', ipa: '/ˈʃʌtəl bʌs/', soundText: 'Píp píp đón!', emoji: '🚌', image: '', audio: '' },
      { id: 'trolleybus', en: 'Trolleybus', vi: 'Xe buýt điện chạy dây', ipa: '/ˈtrɑːlibʌs/', soundText: 'Leng keng điện!', emoji: '🚎', image: '', audio: '' },
      { id: 'tram', en: 'Tram', vi: 'Xe điện mặt đất', ipa: '/træm/', soundText: 'Leng keng phố!', emoji: '🚊', image: '', audio: '' },
      { id: 'monorail', en: 'Monorail', vi: 'Tàu một ray', ipa: '/ˈmɑːnəreɪl/', soundText: 'Vút một ray!', emoji: '🚝', image: '', audio: '' },
      { id: 'rickshaw', en: 'Rickshaw', vi: 'Xe kéo', ipa: '/ˈrɪkʃɔː/', soundText: 'Lộc cộc kéo!', emoji: '🛺', image: '', audio: '' },
      { id: 'tuk-tuk', en: 'Tuk-tuk', vi: 'Xe tuk-tuk', ipa: '/ˈtʊk tʊk/', soundText: 'Tạch tạch vui!', emoji: '🛺', image: '', audio: '' },
      { id: 'pedicab', en: 'Pedicab', vi: 'Xe xích lô', ipa: '/ˈpedɪkæb/', soundText: 'Kính coong dạo!', emoji: '🚲', image: '', audio: '' },
      { id: 'crane', en: 'Crane', vi: 'Cần cẩu', ipa: '/kreɪn/', soundText: 'Keng keng nâng!', emoji: '🏗️', image: '', audio: '' },
      { id: 'forklift', en: 'Forklift', vi: 'Xe nâng', ipa: '/ˈfɔːrklɪft/', soundText: 'Tít tít nâng!', emoji: '🚜', image: '', audio: '' },
      { id: 'backhoe-loader', en: 'Backhoe loader', vi: 'Máy xúc đào liên hợp', ipa: '/ˈbækhoʊ ˌloʊdər/', soundText: 'Rầm rầm đào!', emoji: '🚜', image: '', audio: '' },
      { id: 'grader', en: 'Grader', vi: 'Máy san gạt', ipa: '/ˈɡreɪdər/', soundText: 'Rè rè san!', emoji: '🚜', image: '', audio: '' },
      { id: 'wheel-loader', en: 'Wheel loader', vi: 'Máy xúc lật', ipa: '/ˈwiːl ˌloʊdər/', soundText: 'Ầm ầm xúc!', emoji: '🚜', image: '', audio: '' },
      { id: 'paver', en: 'Paver', vi: 'Máy rải nhựa đường', ipa: '/ˈpeɪvər/', soundText: 'Rì rì rải!', emoji: '🚜', image: '', audio: '' },
      { id: 'rescue-vehicle', en: 'Rescue vehicle', vi: 'Xe cứu hộ', ipa: '/ˈreskjuː ˌviːɪkəl/', soundText: 'Hú o e cứu!', emoji: '🚑', image: '', audio: '' },
      { id: 'fire-ladder-truck', en: 'Fire ladder truck', vi: 'Xe thang chữa cháy', ipa: '/ˈfaɪər ˈlædər trʌk/', soundText: 'O e vươn thang!', emoji: '🚒', image: '', audio: '' },
      { id: 'coast-guard-vehicle', en: 'Coast guard vehicle', vi: 'Xe tuần tra bảo vệ bờ biển', ipa: '/ˈkoʊst ɡɑːrd ˌviːɪkəl/', soundText: 'Tít tít tuần tra!', emoji: '🚓', image: '', audio: '' },
      { id: 'delivery-truck', en: 'Delivery truck', vi: 'Xe tải giao hàng', ipa: '/dɪˈlɪvəri trʌk/', soundText: 'Bíp bíp giao quà!', emoji: '🚚', image: '', audio: '' },
      { id: 'delivery-van', en: 'Delivery van', vi: 'Xe van giao hàng', ipa: '/dɪˈlɪvəri væn/', soundText: 'Bíp bíp tới nhà!', emoji: '🚐', image: '', audio: '' },
      { id: 'semi-truck', en: 'Semi-truck', vi: 'Xe đầu kéo', ipa: '/ˈsemi trʌk/', soundText: 'Bòoo mạnh mẽ!', emoji: '🚛', image: '', audio: '' },
      { id: 'tractor-trailer', en: 'Tractor-trailer', vi: 'Xe đầu kéo kéo rơ-moóc', ipa: '/ˈtræktər ˌtreɪlər/', soundText: 'Bòoo kéo dài!', emoji: '🚛', image: '', audio: '' },
      { id: 'recycling-truck', en: 'Recycling truck', vi: 'Xe thu gom tái chế', ipa: '/riːˈsaɪklɪŋ trʌk/', soundText: 'Lạch cạch tái chế!', emoji: '🚛', image: '', audio: '' },
      { id: 'tanker-truck', en: 'Tanker truck', vi: 'Xe bồn', ipa: '/ˈtæŋkər trʌk/', soundText: 'Bòoo chở nước!', emoji: '🚛', image: '', audio: '' },
      { id: 'fuel-truck', en: 'Fuel truck', vi: 'Xe chở nhiên liệu', ipa: '/ˈfjuːəl trʌk/', soundText: 'Bòoo chở xăng!', emoji: '🚛', image: '', audio: '' },
      { id: 'refrigerated-truck', en: 'Refrigerated truck', vi: 'Xe tải đông lạnh', ipa: '/rɪˈfrɪdʒəreɪtɪd trʌk/', soundText: 'Vù vù mát lạnh!', emoji: '🚚', image: '', audio: '' },
      { id: 'logging-truck', en: 'Logging truck', vi: 'Xe chở gỗ', ipa: '/ˈlɔːɡɪŋ trʌk/', soundText: 'Ầm ầm chở gỗ!', emoji: '🚛', image: '', audio: '' },
      { id: 'flatbed-truck', en: 'Flatbed truck', vi: 'Xe tải sàn phẳng', ipa: '/ˈflætbed trʌk/', soundText: 'Brừm chở nặng!', emoji: '🚚', image: '', audio: '' },
      { id: 'car-transporter', en: 'Car transporter', vi: 'Xe chuyên chở ô tô', ipa: '/ˈkɑːr trænˌspɔːrtər/', soundText: 'Bòoo chở ô tô!', emoji: '🚛', image: '', audio: '' },
      { id: 'combine-harvester', en: 'Combine harvester', vi: 'Máy gặt đập liên hợp', ipa: '/ˈkɑːmbaɪn ˈhɑːrvɪstər/', soundText: 'Rào rào gặt lúa!', emoji: '🚜', image: '', audio: '' },
      { id: 'harvester', en: 'Harvester', vi: 'Máy thu hoạch', ipa: '/ˈhɑːrvɪstər/', soundText: 'Pành pạch gặt!', emoji: '🚜', image: '', audio: '' },
      { id: 'plow', en: 'Plow', vi: 'Máy cày', ipa: '/plaʊ/', soundText: 'Phạch phạch cày!', emoji: '🚜', image: '', audio: '' },
      { id: 'seeder', en: 'Seeder', vi: 'Máy gieo hạt', ipa: '/ˈsiːdər/', soundText: 'Tách tách gieo!', emoji: '🚜', image: '', audio: '' },
      { id: 'sprayer', en: 'Sprayer', vi: 'Máy phun thuốc', ipa: '/ˈspreɪər/', soundText: 'Xịt xịt phun!', emoji: '🚜', image: '', audio: '' },
      { id: 'hay-baler', en: 'Hay baler', vi: 'Máy cuộn rơm', ipa: '/ˈheɪ ˌbeɪlər/', soundText: 'Xoay xoay cuộn!', emoji: '🚜', image: '', audio: '' },
      { id: 'mower', en: 'Mower', vi: 'Máy cắt cỏ', ipa: '/ˈmoʊər/', soundText: 'Rè rè cắt cỏ!', emoji: '🚜', image: '', audio: '' },
      { id: 'farm-trailer', en: 'Farm trailer', vi: 'Rơ-moóc nông nghiệp', ipa: '/ˈfɑːrm ˌtreɪlər/', soundText: 'Lộc cộc kéo!', emoji: '🚜', image: '', audio: '' },
      { id: 'atv', en: 'ATV', vi: 'Xe địa hình bốn bánh', ipa: '/ˌeɪ tiː ˈviː/', soundText: 'Brừm vượt đồi!', emoji: '🏍️', image: '', audio: '' },
      { id: 'utv', en: 'UTV', vi: 'Xe đa dụng địa hình', ipa: '/ˌjuː tiː ˈviː/', soundText: 'Gừm gừm băng rừng!', emoji: '🚙', image: '', audio: '' },
      { id: 'dune-buggy', en: 'Dune buggy', vi: 'Xe địa hình chạy trên cát', ipa: '/ˈduːn ˌbʌɡi/', soundText: 'Vù vù lướt cát!', emoji: '🚙', image: '', audio: '' },
      { id: 'dirt-bike', en: 'Dirt bike', vi: 'Xe mô tô địa hình', ipa: '/ˈdɝːt baɪk/', soundText: 'Én én vượt dốc!', emoji: '🏍️', image: '', audio: '' },
      { id: 'snowmobile', en: 'Snowmobile', vi: 'Xe trượt tuyết có động cơ', ipa: '/ˈsnoʊməˌbiːl/', soundText: 'Vù vù lướt tuyết!', emoji: '🛷', image: '', audio: '' },
      { id: 'buggy', en: 'Buggy', vi: 'Xe địa hình nhỏ', ipa: '/ˈbʌɡi/', soundText: 'Brừm brừm nhỏ!', emoji: '🚙', image: '', audio: '' },
      { id: 'monster-truck', en: 'Monster truck', vi: 'Xe tải bánh khổng lồ', ipa: '/ˈmɑːnstər trʌk/', soundText: 'Gầm rú khổng lồ!', emoji: '🛻', image: '', audio: '' },
      { id: 'passenger-train', en: 'Passenger train', vi: 'Tàu chở khách', ipa: '/ˈpæsɪndʒər treɪn/', soundText: 'Xình xịch đón khách!', emoji: '🚆', image: '', audio: '' },
      { id: 'freight-train', en: 'Freight train', vi: 'Tàu chở hàng', ipa: '/ˈfreɪt treɪn/', soundText: 'Xình xịch chở hàng!', emoji: '🚂', image: '', audio: '' },
      { id: 'steam-train', en: 'Steam train', vi: 'Tàu hơi nước', ipa: '/ˈstiːm treɪn/', soundText: 'Tu tu xình xịch!', emoji: '🚂', image: '', audio: '' },
      { id: 'electric-train', en: 'Electric train', vi: 'Tàu điện', ipa: '/ɪˈlektrɪk treɪn/', soundText: 'Vút êm tàu điện!', emoji: '🚆', image: '', audio: '' },
      { id: 'diesel-train', en: 'Diesel train', vi: 'Tàu chạy bằng dầu diesel', ipa: '/ˈdiːzəl treɪn/', soundText: 'Ầm ầm xe lửa!', emoji: '🚂', image: '', audio: '' },
      { id: 'locomotive', en: 'Locomotive', vi: 'Đầu máy xe lửa', ipa: '/ˌloʊkəˈmoʊtɪv/', soundText: 'Tu tu kéo tàu!', emoji: '🚂', image: '', audio: '' },
      { id: 'metro', en: 'Metro', vi: 'Tàu điện đô thị', ipa: '/ˈmetroʊ/', soundText: 'Đinh đong phố thị!', emoji: '🚇', image: '', audio: '' },
      { id: 'light-rail', en: 'Light rail', vi: 'Tàu điện nhẹ', ipa: '/ˈlaɪt reɪl/', soundText: 'Leng keng lướt!', emoji: '🚈', image: '', audio: '' },
      { id: 'cable-railway', en: 'Cable railway', vi: 'Đường sắt kéo cáp', ipa: '/ˈkeɪbəl ˈreɪlweɪ/', soundText: 'Rì rì leo núi!', emoji: '🚟', image: '', audio: '' },
      { id: 'motorboat', en: 'Motorboat', vi: 'Thuyền máy', ipa: '/ˈmoʊtərboʊt/', soundText: 'Phành phạch sóng!', emoji: '🛥️', image: '', audio: '' },
      { id: 'canoe', en: 'Canoe', vi: 'Xuồng độc mộc', ipa: '/kəˈnuː/', soundText: 'Khua nước êm!', emoji: '🛶', image: '', audio: '' },
      { id: 'kayak', en: 'Kayak', vi: 'Thuyền kayak', ipa: '/ˈkaɪæk/', soundText: 'Chèo nhanh nào!', emoji: '🛶', image: '', audio: '' },
      { id: 'raft', en: 'Raft', vi: 'Bè', ipa: '/ræft/', soundText: 'Bập bềnh trôi!', emoji: '🛶', image: '', audio: '' },
      { id: 'cargo-ship', en: 'Cargo ship', vi: 'Tàu chở hàng', ipa: '/ˈkɑːrɡoʊ ʃɪp/', soundText: 'Tuuu ra khơi!', emoji: '🚢', image: '', audio: '' },
      { id: 'container-ship', en: 'Container ship', vi: 'Tàu chở container', ipa: '/kənˈteɪnər ʃɪp/', soundText: 'Tuuu khổng lồ!', emoji: '🚢', image: '', audio: '' },
      { id: 'tugboat', en: 'Tugboat', vi: 'Tàu kéo', ipa: '/ˈtʌɡboʊt/', soundText: 'Tu tu kéo tàu!', emoji: '⛴️', image: '', audio: '' },
      { id: 'houseboat', en: 'Houseboat', vi: 'Nhà thuyền', ipa: '/ˈhaʊsboʊt/', soundText: 'Đung đưa sóng!', emoji: '🛥️', image: '', audio: '' },
      { id: 'lifeboat', en: 'Lifeboat', vi: 'Thuyền cứu sinh', ipa: '/ˈlaɪfboʊt/', soundText: 'Ào ào cứu hộ!', emoji: '🚤', image: '', audio: '' },
      { id: 'gondola', en: 'Gondola', vi: 'Thuyền gondola', ipa: '/ˈɡɑːndələ/', soundText: 'Róc rách chèo!', emoji: '🛶', image: '', audio: '' },
      { id: 'jet-ski', en: 'Jet ski', vi: 'Mô tô nước', ipa: '/ˈdʒet skiː/', soundText: 'Vù vù rẽ sóng!', emoji: '🚤', image: '', audio: '' },
      { id: 'hovercraft', en: 'Hovercraft', vi: 'Tàu đệm khí', ipa: '/ˈhʌvərkræft/', soundText: 'Phù phù lướt nước!', emoji: '🚤', image: '', audio: '' },
      { id: 'research-vessel', en: 'Research vessel', vi: 'Tàu nghiên cứu', ipa: '/rɪˈsɝːtʃ ˌvesəl/', soundText: 'Píng píng dò biển!', emoji: '🚢', image: '', audio: '' },
      { id: 'icebreaker', en: 'Icebreaker', vi: 'Tàu phá băng', ipa: '/ˈaɪsˌbreɪkər/', soundText: 'Rắc rắc phá băng!', emoji: '🚢', image: '', audio: '' },
      { id: 'hospital-ship', en: 'Hospital ship', vi: 'Tàu bệnh viện', ipa: '/ˈhɑːspɪtəl ʃɪp/', soundText: 'Tuuu cứu chữa!', emoji: '🛳️', image: '', audio: '' },
      { id: 'patrol-boat', en: 'Patrol boat', vi: 'Tàu tuần tra', ipa: '/pəˈtroʊl boʊt/', soundText: 'Hú còi rẽ sóng!', emoji: '🚤', image: '', audio: '' },
      { id: 'rescue-boat', en: 'Rescue boat', vi: 'Thuyền cứu hộ', ipa: '/ˈreskjuː boʊt/', soundText: 'Vù vù cứu nạn!', emoji: '🚤', image: '', audio: '' },
      { id: 'barge', en: 'Barge', vi: 'Sà lan', ipa: '/bɑːrdʒ/', soundText: 'Xình xịch trên sông!', emoji: '⛴️', image: '', audio: '' },
      { id: 'amphibious-vehicle', en: 'Amphibious vehicle', vi: 'Xe lội nước', ipa: '/æmˈfɪbiəs ˈviːɪkəl/', soundText: 'Brừm ào xuống nước!', emoji: '🚙', image: '', audio: '' },
      { id: 'passenger-plane', en: 'Passenger plane', vi: 'Máy bay chở khách', ipa: '/ˈpæsɪndʒər pleɪn/', soundText: 'Vùuu cất cánh!', emoji: '🛫', image: '', audio: '' },
      { id: 'cargo-plane', en: 'Cargo plane', vi: 'Máy bay chở hàng', ipa: '/ˈkɑːrɡoʊ pleɪn/', soundText: 'Ùm ùm bay cao!', emoji: '✈️', image: '', audio: '' },
      { id: 'private-jet', en: 'Private jet', vi: 'Máy bay phản lực tư nhân', ipa: '/ˈpraɪvət dʒet/', soundText: 'Vút êm mây!', emoji: '🛩️', image: '', audio: '' },
      { id: 'seaplane', en: 'Seaplane', vi: 'Thủy phi cơ', ipa: '/ˈsiːpleɪn/', soundText: 'Ào ào đáp nước!', emoji: '🛩️', image: '', audio: '' },
      { id: 'glider', en: 'Glider', vi: 'Tàu lượn', ipa: '/ˈɡlaɪdər/', soundText: 'Vi vu lượn gió!', emoji: '🛩️', image: '', audio: '' },
      { id: 'airship', en: 'Airship', vi: 'Khí cầu điều khiển', ipa: '/ˈerʃɪp/', soundText: 'Phù phù trôi êm!', emoji: '🎈', image: '', audio: '' },
      { id: 'blimp', en: 'Blimp', vi: 'Khinh khí cầu có động cơ', ipa: '/blɪmp/', soundText: 'Rì rì trên mây!', emoji: '🎈', image: '', audio: '' },
      { id: 'gyrocopter', en: 'Gyrocopter', vi: 'Máy bay cánh quạt tự quay', ipa: '/ˈdʒaɪrəˌkɑːptər/', soundText: 'Phạch phạch bay!', emoji: '🚁', image: '', audio: '' },
      { id: 'ultralight-aircraft', en: 'Ultralight aircraft', vi: 'Máy bay siêu nhẹ', ipa: '/ˌʌltrəˈlaɪt ˈerkræft/', soundText: 'È è lướt mây!', emoji: '🛩️', image: '', audio: '' },
      { id: 'spacecraft', en: 'Spacecraft', vi: 'Tàu vũ trụ', ipa: '/ˈspeɪskræft/', soundText: 'Vút vào ngân hà!', emoji: '🚀', image: '', audio: '' },
      { id: 'space-shuttle', en: 'Space shuttle', vi: 'Tàu con thoi', ipa: '/ˈspeɪs ˌʃʌtəl/', soundText: 'Ùm ùm phóng lên!', emoji: '🚀', image: '', audio: '' },
      { id: 'space-capsule', en: 'Space capsule', vi: 'Khoang tàu vũ trụ', ipa: '/ˈspeɪs ˌkæpsəl/', soundText: 'Bíp bíp hạ cánh!', emoji: '🛸', image: '', audio: '' },
      { id: 'space-station', en: 'Space station', vi: 'Trạm vũ trụ', ipa: '/ˈspeɪs ˌsteɪʃən/', soundText: 'Tít tít quay quanh!', emoji: '🛰️', image: '', audio: '' },
      { id: 'lunar-rover', en: 'Lunar rover', vi: 'Xe thám hiểm Mặt Trăng', ipa: '/ˈluːnər ˌroʊvər/', soundText: 'Rè rè Mặt Trăng!', emoji: '🛰️', image: '', audio: '' },
      { id: 'mars-rover', en: 'Mars rover', vi: 'Xe thám hiểm Sao Hỏa', ipa: '/ˈmɑːrz ˌroʊvər/', soundText: 'Tít tít Sao Hỏa!', emoji: '🛰️', image: '', audio: '' },
      { id: 'satellite', en: 'Satellite', vi: 'Vệ tinh', ipa: '/ˈsætəˌlaɪt/', soundText: 'Bíp bíp vũ trụ!', emoji: '🛰️', image: '', audio: '' },
      { id: 'electric-wheelchair', en: 'Electric wheelchair', vi: 'Xe lăn điện', ipa: '/ɪˈlektrɪk ˈwiːltʃer/', soundText: 'Rì rì lăn êm!', emoji: '🦼', image: '', audio: '' },
      { id: 'golf-cart', en: 'Golf cart', vi: 'Xe điện sân golf', ipa: '/ˈɡɑːlf kɑːrt/', soundText: 'Vi vu sân cỏ!', emoji: '🛺', image: '', audio: '' },
      { id: 'segway', en: 'Segway', vi: 'Xe điện hai bánh tự cân bằng', ipa: '/ˈseɡweɪ/', soundText: 'Bíp bíp lướt êm!', emoji: '🛴', image: '', audio: '' },
      { id: 'unicycle', en: 'Unicycle', vi: 'Xe đạp một bánh', ipa: '/ˈjuːnɪˌsaɪkəl/', soundText: 'Kính coong khéo léo!', emoji: '🚲', image: '', audio: '' },
      { id: 'hoverboard', en: 'Hoverboard', vi: 'Ván điện tự cân bằng', ipa: '/ˈhʌvərbɔːrd/', soundText: 'Vi vu trượt êm!', emoji: '🛹', image: '', audio: '' },
      { id: 'snowplow', en: 'Snowplow', vi: 'Xe ủi tuyết', ipa: '/ˈsnoʊplaʊ/', soundText: 'Ào ào dọn tuyết!', emoji: '🚜', image: '', audio: '' },
      { id: 'street-sweeper', en: 'Street sweeper', vi: 'Xe quét đường', ipa: '/ˈstriːt ˌswiːpər/', soundText: 'Xoẹt xoẹt sạch phố!', emoji: '🚛', image: '', audio: '' },
      { id: 'airport-tug', en: 'Airport tug', vi: 'Xe kéo hành lý sân bay', ipa: '/ˈerpɔːrt tʌɡ/', soundText: 'Bíp bíp kéo vali!', emoji: '🚜', image: '', audio: '' }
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
    trolleybus: 'tram', 'light-rail': 'tram', 'cable-car': 'tram', 'cable-railway': 'tram',
    metro: 'subway', monorail: 'subway', 'electric-train': 'subway',
    locomotive: 'steam-train', 'freight-train': 'steam-train', 'passenger-train': 'steam-train', 'diesel-train': 'steam-train',
    'pickup-truck': 'truck', 'delivery-truck': 'truck', 'semi-truck': 'truck', 'tractor-trailer': 'truck',
    'container-truck': 'truck', 'tanker-truck': 'truck', 'fuel-truck': 'truck', 'refrigerated-truck': 'truck',
    'logging-truck': 'truck', 'flatbed-truck': 'truck', 'car-transporter': 'truck', 'airport-tug': 'truck',
    'garbage-truck': 'dump-truck', 'recycling-truck': 'dump-truck', 'tow-truck': 'dump-truck',
    forklift: 'dump-truck', 'backhoe-loader': 'dump-truck', 'wheel-loader': 'dump-truck',
    'road-roller': 'bulldozer', grader: 'bulldozer', paver: 'bulldozer', snowplow: 'bulldozer',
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
    ['tram', 'tram'], ['streetcar', 'tram'], ['trolleybus', 'tram'], ['light rail', 'tram'], ['cable', 'tram'],
    ['steam', 'steam-train'], ['locomotive', 'steam-train'], ['freight train', 'steam-train'], ['train', 'train'],
    ['sweeper', 'street-sweeper'], ['mixer', 'cement-mixer'], ['crane', 'crane'],
    ['excavator', 'excavator'], ['digger', 'excavator'], ['bulldozer', 'bulldozer'], ['roller', 'bulldozer'], ['grader', 'bulldozer'], ['paver', 'bulldozer'], ['snowplow', 'bulldozer'],
    ['dump', 'dump-truck'], ['garbage', 'dump-truck'], ['recycling', 'dump-truck'], ['forklift', 'dump-truck'], ['tow', 'dump-truck'], ['loader', 'dump-truck'],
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
    truck: 1.0, 'dump-truck': 1.5, bulldozer: 0.85, crane: 2.0, 'street-sweeper': 1.5,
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
