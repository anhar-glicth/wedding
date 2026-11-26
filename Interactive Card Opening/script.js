// Wedding Organizer Interactive Scripts

// ========================================================
// 1. DATA SLIDER BERANDA (INDEX.HTML)
// ========================================================
const data = [
  {
    place: 'TRADISIONAL & HERITAGE',
    title: 'ADAT &',
    title2: 'NUSANTARA',
    description: 'Menghidupkan kekayaan tradisi Nusantara dalam prosesi sakral, ronce melati puspa, dan busana adat agung Jawa, Sunda, Minang, hingga Bali dengan kurasi terpercaya dan penuh kehormatan.',
    image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1920&q=80',
    link: 'paket.html'
  },
  {
    place: 'INTIMATE & NATURE',
    title: 'GARDEN &',
    title2: 'OUTDOOR',
    description: 'Pesta pernikahan hangat di alam terbuka berhias temaram fairy lights, keindahan floral segar, serta momen intim tak terlupakan bersama keluarga dan sahabat terdekat.',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1920&q=80',
    link: 'paket.html'
  },
  {
    place: 'GRAND CELEBRATION',
    title: 'ROYAL',
    title2: 'BALLROOM',
    description: 'Kemegahan ballroom berhias chandelier kristal dan instalasi bunga spektakuler. Dirancang khusus untuk resepsi akbar berkapasitas ribuan tamu dengan alur protokoler yang presisi.',
    image: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1920&q=80',
    link: 'paket.html'
  },
  {
    place: 'WARM & BOTANICAL',
    title: 'RUSTIC &',
    title2: 'ROMANTIC',
    description: 'Harmoni elemen kayu alami, pampas lembut, dan palet warna terracotta yang memancarkan atmosfer bersahaja, hangat, dan sarat romantisme otentik.',
    image: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1920&q=80',
    link: 'paket.html'
  },
  {
    place: 'CONTEMPORARY CHIC',
    title: 'MODERN',
    title2: 'MINIMALIST',
    description: 'Estetika arsitektural bersih, tata cahaya lembut dramatis, serta dekorasi monokromatik modern bagi pasangan yang mengidamkan kemewahan dalam kesederhanaan.',
    image: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&w=1920&q=80',
    link: 'paket.html'
  },
  {
    place: 'DESTINATION GETAWAY',
    title: 'COASTAL &',
    title2: 'SANCTUARY',
    description: 'Momen pengucapan janji suci berlatar deburan ombak pantai atau panorama tebing tropis eksotis, disempurnakan jamuan makan malam romantis di bawah gemintang langit malam.',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1920&q=80',
    link: 'paket.html'
  },
];

// ========================================================
// 2. DATA DOKUMENTASI PORTOFOLIO (PORTOFOLIO.HTML)
// ========================================================
const WEDDINGS_PORTFOLIO = [
  {
    id: 1,
    title: 'Dimas & Amanda',
    venue: 'Plataran Cilandak, Jakarta Selatan',
    year: '2025',
    category: 'adat',
    categoryLabel: 'Adat Nusantara',
    guests: '450 Tamu',
    theme: 'Jawa Klasik & Botanical Glasshouse',
    bg: '#1e2a22',
    synopsis: 'Pernikahan yang menyatukan keluhuran tradisi Jawa dengan keterbukaan arsitektur kaca modern di tengah rimbun pepohonan Cilandak. Prosesi akad nikah dibuka dengan siraman khidmat dan panggih lengkap, dilanjutkan perjamuan malam bertabur ribuan melati segar dan tata cahaya temaram lilin hangat.',
    excerpt: '“Di hadapan saksi semesta dan teduhnya dedaunan Plataran, janji suci kami mengakar sedalam adat dan mekar seanggun cinta yang kami bina bersama.”',
    vendors: 'Dekorasi: Stupa Caspea • Busana: Didiet Maulana • Foto: Kalyana Visual Atelier • Katering: Plataran Culinary',
    coverUrl: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=500&auto=format&fit=crop&q=80'
  },
  {
    id: 2,
    title: 'Raden Arya & Sekar Wangi',
    venue: 'Keraton Ballroom, Yogyakarta',
    year: '2025',
    category: 'adat',
    categoryLabel: 'Ageng Kanigaran',
    guests: '800 Tamu',
    theme: 'Ageng Yogyakarta Kanigaran',
    bg: '#321d15',
    synopsis: 'Keagungan tata laksana pernikahan pusaka Jawa Ngayogyakarta Hadiningrat. Mempelai mengenakan busana Dodotan Paes Ageng Kanigaran bernuansa beludru hitam pekat dan prada emas murni, diiringi ensemble gamelan Kyai Guntur Madu yang sakral.',
    excerpt: '“Warisan leluhur bukan sekadar estetika, melainkan doa panjang yang tertulis di setiap helaian kain batik motif Sidomukti dan kidung doa restu para sesepuh.”',
    vendors: 'Dekorasi: Suryo Decor • Busana: Sanggar Tienuk Riefky • Foto: Memento Keraton • Katering: Sultan Heritage Catering',
    coverUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=500&auto=format&fit=crop&q=80'
  },
  {
    id: 3,
    title: 'Adrian & Felicia',
    venue: 'The Ritz-Carlton Pacific Place, SCBD',
    year: '2025',
    category: 'ballroom',
    categoryLabel: 'Royal Ballroom',
    guests: '1.200 Tamu',
    theme: 'Grand Contemporary Monolith & Crystal',
    bg: '#191c28',
    synopsis: 'Kemegahan pesta perayaan metropolitan skala megah di jantung distrik finansial SCBD. Mengusung instalasi kanopi kristal gantung setinggi sembilan meter dengan lorong cermin tak berhingga, diiringi orkestra kamar 24 musisi dan tata meja fine-dining perak.',
    excerpt: '“Sebuah malam di mana detak jantung metropolitan melambat sesaat untuk merayakan sebuah janji yang megah, abadi, dan melampaui waktu.”',
    vendors: 'Dekorasi: Lotus Design • Gaun: Sebastian Gunawan • Foto: Axioo Photography • Musik: Magenta Orchestra',
    coverUrl: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=500&auto=format&fit=crop&q=80'
  },
  {
    id: 4,
    title: 'Yoga & Clara',
    venue: 'Glasshouse Hutan Plataran, Sentul',
    year: '2026',
    category: 'garden',
    categoryLabel: 'Intimate Garden',
    guests: '180 Tamu',
    theme: 'Alpine Pine Forest & Botanical Chic',
    bg: '#1b251e',
    synopsis: 'Pernikahan intim di ketinggian perbukitan Sentul dengan latar hutan pinus berkabut. Upacara janji pernikahan dilangsungkan tepat saat matahari tenggelam, diikuti makan malam santai di bawah atap kaca transparan bertabur bunga liar musiman.',
    excerpt: '“Hanya ada lingkaran keluarga terdekat, aroma pinus basah sehabis hujan rintik, dan sumpah setia yang diucapkan dengan ketulusan paling sunyi.”',
    vendors: 'Dekorasi: Nefi Decor • Gaun: Yefta Gunawan • Foto: Kalyana Outdoor Studio • Katering: Plataran Fine Dining',
    coverUrl: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=500&auto=format&fit=crop&q=80'
  },
  {
    id: 5,
    title: 'Fikri & Nabila',
    venue: 'Balai Sudirman Grand Ballroom, Jakarta',
    year: '2026',
    category: 'adat',
    categoryLabel: 'Minang Suntiang',
    guests: '900 Tamu',
    theme: 'Minangkabau Modern Suntiang Sembilan',
    bg: '#361a1a',
    synopsis: 'Perayaan agung adat Minang pesisir dengan arak-arakan marapulai dan anak daro. Menggunakan sunting emas bertingkat sembilan yang megah, panggung pelaminan rumah gadang kontemporer bertabur songket pandai sikek asli tenun tangan.',
    excerpt: '“Gagahnya adat Minangkabau terpancar dari gemerlap emas pusaka dan irama tabuik yang menggema menyambut bersatunya dua klan keluarga terhormat.”',
    vendors: 'Dekorasi: Des Iskandar • Busana: Sanggar Elly Kasim • Foto: Timeless Minang Art • Katering: Akasya Catering',
    coverUrl: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=500&auto=format&fit=crop&q=80'
  },
  {
    id: 6,
    title: 'Ricky & Jessica',
    venue: 'Tirtha Bridal Glass Chapel, Uluwatu Bali',
    year: '2026',
    category: 'minimalis',
    categoryLabel: 'Modern Minimalist',
    guests: '120 Tamu',
    theme: 'Oceanic Cliffside Monotone Chic',
    bg: '#24272c',
    synopsis: 'Upacara pemberkatan sakral di tepi tebing kapur Uluwatu yang menjulang langsung ke Samudera Hindia. Konsep minimalis murni dengan dominasi linen putih gading, susunan arsitektural bunga cala lily tunggal, dan hembusan angin laut senja.',
    excerpt: '“Laut lepas di bawah kaki tebing menjadi saksi bahwa cinta sejati tidak membutuhkan banyak kemeriahan buatan; ketulusan janji kami telah mengisi seluruh cakrawala.”',
    vendors: 'Dekorasi: Tirtha Bali • Busana: Hian Tjen • Foto: Terralogical • Katering: Tirtha Signature Culinary',
    coverUrl: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?w=500&auto=format&fit=crop&q=80'
  },
  {
    id: 7,
    title: 'Bagas & Dinda',
    venue: 'The Dharmawangsa, Brawijaya Jakarta',
    year: '2026',
    category: 'ballroom',
    categoryLabel: 'Royal Ballroom',
    guests: '600 Tamu',
    theme: 'Javanese Aristocratic Colonial Elegance',
    bg: '#2b231c',
    synopsis: 'Pesta resepsi malam yang anggun di hotel legendaris berarsitektur kolonial-Jawa. Menghadirkan sajian rijsttafel klasik tempo doeloe, denting piano steinway mengiringi jamuan makan malam, dan dekorasi bunga melati serta mawar putih lokal.',
    excerpt: '“Sebuah perjumpaan antara masa silam yang terhormat dan masa depan yang penuh harapan, terangkai dalam tata ruang pusaka yang tak lekang oleh zaman.”',
    vendors: 'Dekorasi: Kalingga Decor • Busana: Biyan • Foto: Kalyana Heritage • Katering: The Dharmawangsa Kitchen',
    coverUrl: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?w=500&auto=format&fit=crop&q=80'
  },
  {
    id: 8,
    title: 'Kevin & Michelle',
    venue: 'Pine Hill, Cibodas Lembang Bandung',
    year: '2026',
    category: 'garden',
    categoryLabel: 'Intimate Garden',
    guests: '250 Tamu',
    theme: 'Rustic Pine Meadow & Fairy Canopy',
    bg: '#1d2921',
    synopsis: 'Pernikahan kebun berhawa sejuk di tengah lembah pinus Lembang. Meja panjang banquet kayu jati tanpa taplak dipadukan dengan ratusan bola lentera gantung hangat, bar kopi manual brew lokal, dan sajian panggangan api terbuka.',
    excerpt: '“Saat kabut sore turun perlahan di antara pepohonan pinus, tawa para sahabat dan kehangatan cangkir teh menyempurnakan malam pernikahan impian kami.”',
    vendors: 'Dekorasi: Classy Decor Bandung • Gaun: Monica Ivena • Foto: SweetEscape Bandung • Katering: Rustic Table Catering',
    coverUrl: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=500&auto=format&fit=crop&q=80'
  },
  {
    id: 9,
    title: 'Hafiz & Sabrina',
    venue: 'Sasana Kriya Grand Ballroom, TMII',
    year: '2026',
    category: 'adat',
    categoryLabel: 'Sunda Siger',
    guests: '850 Tamu',
    theme: 'Sunda Siger & Parahyangan Floral',
    bg: '#2b1c28',
    synopsis: 'Rangkaian pernikahan adat Pasundan nan asri dan penuh makna filosofis. Mulai dari siraman air tujuh mata air keramat, sungkeman haru berurai air mata, hingga prosesi huap lingkung dan patarik-tarik bakakak ayam yang penuh tawa suka cita.',
    excerpt: '“Mahkota Siger bukan sekadar lambang kehormatan wanita Sunda, tapi janji bakti untuk menjadi ratu penjaga ketentraman di mahligai rumah tangga kami.”',
    vendors: 'Dekorasi: Azka Anggun Art • Busana: Ayung Berik • Foto: Parahyangan Story • Katering: Puspa Catering',
    coverUrl: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=500&auto=format&fit=crop&q=80'
  },
  {
    id: 10,
    title: 'Michael & Stephanie',
    venue: 'Soehanna Hall The Energy, SCBD',
    year: '2026',
    category: 'minimalis',
    categoryLabel: 'Modern Minimalist',
    guests: '300 Tamu',
    theme: 'Industrial Art-Deco Warm Acoustic',
    bg: '#212025',
    synopsis: 'Pesta resepsi berkonsep salon musik akustik dengan panel kayu walnut khas Soehanna Hall. Tanpa pelaminan panggung kaku, kedua mempelai berbaur leluasa bersama para tamu dalam jamuan canape artisanal dan wine pairing terkurasi.',
    excerpt: '“Kami menginginkan malam pernikahan yang terasa seperti perayaan hangat di ruang tamu rumah kami sendiri, dikelilingi musik jazz lembut dan orang-orang tersayang.”',
    vendors: 'Dekorasi: Atelier Fleuri • Busana: Agus Lim & Hian Tjen • Foto: Iluminen • Katering: The Energy Gourmet',
    coverUrl: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=500&auto=format&fit=crop&q=80'
  },
  {
    id: 11,
    title: 'Rian & Anindya',
    venue: 'Amanjiwo Resort, Borobudur Magelang',
    year: '2026',
    category: 'garden',
    categoryLabel: 'Intimate Garden',
    guests: '100 Tamu',
    theme: 'Heritage Sanctuary & Menoreh Hills',
    bg: '#262319',
    synopsis: 'Pemberkatan suci di amfiteater batu kapur dengan sudut pandang magis Candi Borobudur dan bukit Menoreh. Didukung tata dekorasi minimalis berbahan bunga melati lokal, janur lontar kuno, dan penerangan obor bambu alami.',
    excerpt: '“Di tanah Borobudur yang hening dan sarat perenungan, kami mematri janji abadi yang tenang, mendalam, dan tak tergoyahkan oleh zaman.”',
    vendors: 'Dekorasi: Amanjiwo Floral Team • Busana: Edward Hutabarat • Foto: Kalyana Destination • Katering: Amanjiwo Chef Table',
    coverUrl: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=500&auto=format&fit=crop&q=80'
  },
  {
    id: 12,
    title: 'Danang & Puteri',
    venue: 'Sampoerna Strategic Square, Sudirman',
    year: '2026',
    category: 'ballroom',
    categoryLabel: 'Royal Ballroom',
    guests: '750 Tamu',
    theme: 'Classic Glass Dome Renaissance',
    bg: '#20252b',
    synopsis: 'Resepsi megah di atrium kubah kaca legendaris bergaya Renaisans Eropa. Tangga marmer kembar dihiasi rangkaian bunga mawar putih cascading dan dedaunan eucalyptus segar, menciptakan pintu masuk mempelai yang dramatis dan monumental.',
    excerpt: '“Melangkah turun di bawah kubah kaca monumental bersama pasangan hidup adalah momen sekali seumur hidup yang tak akan pernah kami lupakan.”',
    vendors: 'Dekorasi: Vica Decor • Busana: Anne Avantie • Foto: King Foto Atelier • Katering: Sampoerna Banquet',
    coverUrl: 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=500&auto=format&fit=crop&q=80'
  }
];

const _ = (id) => document.getElementById(id);
const demoContainer = _('demo');
const isHomePage = !!demoContainer;

// ========================================================
// 3. HOME SLIDER GSAP (HANYA BERJALAN DI BERANDA)
// ========================================================
let order = [0, 1, 2, 3, 4, 5];
let detailsEven = true;
let isAnimating = false;
let isHovered = false;

let offsetTop = 200;
let offsetLeft = 700;
let cardWidth = 200;
let cardHeight = 300;
let gap = 36;
let numberSize = 50;
const ease = 'sine.inOut';

function bindCardClicks() {
  document.querySelectorAll('.card').forEach((card) => {
    card.addEventListener('click', () => {
      const idx = parseInt(card.getAttribute('data-index'), 10);
      if (order[0] !== idx && !isAnimating) {
        if (typeof gsap !== 'undefined') gsap.set('.indicator', { x: -window.innerWidth });
        step();
      }
    });
  });
}

function calculateDimensions() {
  const { innerHeight: height, innerWidth: width } = window;
  if (width < 900) {
    cardWidth = 140;
    cardHeight = 210;
    gap = 20;
    offsetTop = height - 260;
    offsetLeft = width - 340;
  } else {
    cardWidth = 200;
    cardHeight = 300;
    gap = 36;
    offsetTop = height - 420;
    offsetLeft = width - 820;
  }
}

function getCard(index) {
  return `#card${index}`;
}
function getCardContent(index) {
  return `#card-content-${index}`;
}
function getSliderItem(index) {
  return `#slide-item-${index}`;
}

function animate(target, duration, properties) {
  return new Promise((resolve) => {
    gsap.to(target, {
      ...properties,
      duration: duration,
      onComplete: resolve,
    });
  });
}

function initSlider() {
  if (!isHomePage || typeof gsap === 'undefined') return;

  const cards = data
    .map(
      (i, index) =>
        `<div class="card" id="card${index}" data-index="${index}" style="background-image:url(${i.image})"></div>`
    )
    .join('');

  const cardContents = data
    .map(
      (i, index) => `<div class="card-content" id="card-content-${index}">
<div class="content-start"></div>
<div class="content-place">${i.place}</div>
<div class="content-title-1">${i.title}</div>
<div class="content-title-2">${i.title2}</div>
</div>`
    )
    .join('');

  const slideNumbers = data
    .map(
      (_, index) =>
        `<div class="item" id="slide-item-${index}">0${index + 1}</div>`
    )
    .join('');

  demoContainer.innerHTML = cards + cardContents;
  bindCardClicks();
  const slideNumContainer = _('slide-numbers');
  if (slideNumContainer) slideNumContainer.innerHTML = slideNumbers;

  calculateDimensions();
  const [active, ...rest] = order;
  const detailsActive = detailsEven ? '#details-even' : '#details-odd';
  const detailsInactive = detailsEven ? '#details-odd' : '#details-even';
  const { innerHeight: height, innerWidth: width } = window;

  gsap.set('#pagination', {
    top: offsetTop + cardHeight + 24,
    left: offsetLeft,
    y: 100,
    opacity: 0,
    zIndex: 60,
  });
  gsap.set('.site-header', { y: -100, opacity: 0 });

  gsap.set(getCard(active), {
    x: 0,
    y: 0,
    width: window.innerWidth,
    height: window.innerHeight,
    borderRadius: 0,
  });
  gsap.set(getCardContent(active), { x: 0, y: 0, opacity: 0 });
  gsap.set(detailsActive, { opacity: 0, zIndex: 22, x: -100 });
  gsap.set(detailsInactive, { opacity: 0, zIndex: 12 });
  gsap.set(`${detailsInactive} .text`, { y: 60 });
  gsap.set(`${detailsInactive} .title-1`, { y: 60 });
  gsap.set(`${detailsInactive} .title-2`, { y: 60 });
  gsap.set(`${detailsInactive} .desc`, { y: 40 });
  gsap.set(`${detailsInactive} .cta`, { y: 40 });

  gsap.set('.progress-sub-foreground', {
    width: 480 * (1 / order.length) * (active + 1),
  });

  rest.forEach((i, index) => {
    gsap.set(getCard(i), {
      x: offsetLeft + 400 + index * (cardWidth + gap),
      y: offsetTop,
      width: cardWidth,
      height: cardHeight,
      zIndex: 30,
      borderRadius: 12,
    });
    gsap.set(getCardContent(i), {
      x: offsetLeft + 400 + index * (cardWidth + gap),
      zIndex: 40,
      y: offsetTop + cardHeight - 96,
    });
    gsap.set(getSliderItem(i), { x: (index + 1) * numberSize });
  });

  gsap.set('.indicator', { x: -window.innerWidth });

  const startDelay = 0.4;

  gsap.to('.cover', {
    x: width + 400,
    delay: 0.2,
    ease,
    duration: 1.0,
    onComplete: () => {
      const cov = document.querySelector('.cover');
      if (cov) cov.style.display = 'none';
      setTimeout(() => {
        loop();
      }, 500);
    },
  });

  rest.forEach((i, index) => {
    gsap.to(getCard(i), {
      x: offsetLeft + index * (cardWidth + gap),
      zIndex: 30,
      ease,
      delay: startDelay + 0.05 * index,
    });
    gsap.to(getCardContent(i), {
      x: offsetLeft + index * (cardWidth + gap),
      zIndex: 40,
      ease,
      delay: startDelay + 0.05 * index,
    });
  });

  gsap.to('#pagination', { y: 0, opacity: 1, ease, delay: startDelay });
  gsap.to('.site-header', { y: 0, opacity: 1, ease, delay: startDelay });
  gsap.to(detailsActive, { opacity: 1, x: 0, ease, delay: startDelay });
}

function step() {
  if (!isHomePage || isAnimating) return Promise.resolve();
  isAnimating = true;

  return new Promise((resolve) => {
    order.push(order.shift());
    detailsEven = !detailsEven;

    const detailsActive = detailsEven ? '#details-even' : '#details-odd';
    const detailsInactive = detailsEven ? '#details-odd' : '#details-even';
    const currentData = data[order[0]];

    const activeText = document.querySelector(`${detailsActive} .place-box .text`);
    const activeT1 = document.querySelector(`${detailsActive} .title-1`);
    const activeT2 = document.querySelector(`${detailsActive} .title-2`);
    const activeDesc = document.querySelector(`${detailsActive} .desc`);

    if (activeText) activeText.textContent = currentData.place;
    if (activeT1) activeT1.textContent = currentData.title;
    if (activeT2) activeT2.textContent = currentData.title2;
    if (activeDesc) activeDesc.textContent = currentData.description;

    gsap.set(detailsActive, { zIndex: 22 });
    gsap.to(detailsActive, { opacity: 1, delay: 0.3, ease });
    gsap.to(`${detailsActive} .text`, { y: 0, delay: 0.1, duration: 0.6, ease });
    gsap.to(`${detailsActive} .title-1`, { y: 0, delay: 0.15, duration: 0.6, ease });
    gsap.to(`${detailsActive} .title-2`, { y: 0, delay: 0.15, duration: 0.6, ease });
    gsap.to(`${detailsActive} .desc`, { y: 0, delay: 0.25, duration: 0.5, ease });
    gsap.to(`${detailsActive} .cta`, {
      y: 0,
      delay: 0.3,
      duration: 0.5,
      onComplete: () => {
        isAnimating = false;
        resolve();
      },
      ease,
    });
    gsap.set(detailsInactive, { zIndex: 12 });

    const [active, ...rest] = order;
    const prv = rest[rest.length - 1];

    gsap.set(getCard(prv), { zIndex: 10 });
    gsap.set(getCard(active), { zIndex: 20 });
    gsap.to(getCard(prv), { scale: 1.3, ease });

    gsap.to(getCardContent(active), {
      y: offsetTop + cardHeight - 10,
      opacity: 0,
      duration: 0.3,
      ease,
    });
    gsap.to(getSliderItem(active), { x: 0, ease });
    gsap.to(getSliderItem(prv), { x: -numberSize, ease });
    gsap.to('.progress-sub-foreground', {
      width: 480 * (1 / order.length) * (active + 1),
      ease,
    });

    gsap.to(getCard(active), {
      x: 0,
      y: 0,
      ease,
      width: window.innerWidth,
      height: window.innerHeight,
      borderRadius: 0,
      onComplete: () => {
        const xNew = offsetLeft + (rest.length - 1) * (cardWidth + gap);
        gsap.set(getCard(prv), {
          x: xNew,
          y: offsetTop,
          width: cardWidth,
          height: cardHeight,
          zIndex: 30,
          borderRadius: 12,
          scale: 1,
        });

        gsap.set(getCardContent(prv), {
          x: xNew,
          y: offsetTop + cardHeight - 96,
          opacity: 1,
          zIndex: 40,
        });
        gsap.set(getSliderItem(prv), { x: rest.length * numberSize });

        gsap.set(detailsInactive, { opacity: 0 });
        gsap.set(`${detailsInactive} .text`, { y: 60 });
        gsap.set(`${detailsInactive} .title-1`, { y: 60 });
        gsap.set(`${detailsInactive} .title-2`, { y: 60 });
        gsap.set(`${detailsInactive} .desc`, { y: 40 });
        gsap.set(`${detailsInactive} .cta`, { y: 40 });
      },
    });

    rest.forEach((i, index) => {
      if (i !== prv) {
        const xNew = offsetLeft + index * (cardWidth + gap);
        gsap.set(getCard(i), { zIndex: 30 });
        gsap.to(getCard(i), {
          x: xNew,
          y: offsetTop,
          width: cardWidth,
          height: cardHeight,
          ease,
          delay: 0.08 * (index + 1),
        });

        gsap.to(getCardContent(i), {
          x: xNew,
          y: offsetTop + cardHeight - 96,
          opacity: 1,
          zIndex: 40,
          ease,
          delay: 0.08 * (index + 1),
        });
        gsap.to(getSliderItem(i), { x: (index + 1) * numberSize, ease });
      }
    });
  });
}

async function loop() {
  if (!isHomePage) return;
  while (true) {
    if (!isHovered) {
      await animate('.indicator', 3.5, { x: 0 });
      if (!isHovered) {
        await animate('.indicator', 0.8, { x: window.innerWidth, delay: 0.2 });
        gsap.set('.indicator', { x: -window.innerWidth });
        await step();
      }
    } else {
      await new Promise((r) => setTimeout(r, 400));
    }
  }
}

// ========================================================
// 4. PORTOFOLIO 3D CAROUSEL, CATALOG & MODAL (PORTOFOLIO.HTML)
// ========================================================
function renderPortfolioCatalog(items) {
  const container = _('editorialWeddingList');
  if (!container) return;

  if (items.length === 0) {
    container.innerHTML = '<p style="padding: 2rem 0; color: var(--ink-muted);">Tidak ada arsip dokumentasi yang cocok dengan filter ini.</p>';
    return;
  }

  container.innerHTML = items
    .map(
      (w) => `
    <article class="catalog-book-row" onclick="openWeddingModal(${w.id})">
      <div class="row-cover-thumb" style="background-color: ${w.bg};">
        <img src="${w.coverUrl}" alt="${w.title}" loading="lazy" />
        <div class="spine-line"></div>
      </div>
      <div class="row-body">
        <div class="row-header">
          <span class="row-genre">${w.categoryLabel}</span>
          <span class="row-year">${w.year}</span>
        </div>
        <h3 class="row-title">${w.title}</h3>
        <p class="row-author">Lokasi: <strong>${w.venue}</strong></p>
        <p class="row-synopsis-snippet">${w.synopsis.slice(0, 145)}...</p>
      </div>
      <div class="row-action">
        <span class="btn-read-detail">Lihat Arsip </span>
      </div>
    </article>
  `
    )
    .join('');
}

let isSpinning = true;
let carouselAngle = 0;

function initPortfolioControls() {
  const a3d = _('a3dRotator') || document.querySelector('.portfolio-page .a3d');
  const scene = _('carouselScene') || document.querySelector('.portfolio-page .scene');
  const btnToggle = _('btnToggleSpin');
  const btnPrev = _('btnPrevSpin');
  const btnNext = _('btnNextSpin');
  const activeLabel = _('activeWeddingLabel');
  const btnOpenCurrent = _('btnOpenCurrentModal');

  if (!a3d) return;

  function setSpinState(running) {
    isSpinning = running;
    if (running) {
      a3d.style.animationPlayState = 'running';
      if (btnToggle) btnToggle.innerHTML = '<span>⏸ Jeda Putaran</span>';
    } else {
      a3d.style.animationPlayState = 'paused';
      if (btnToggle) btnToggle.innerHTML = '<span>▶ Lanjutkan Putaran</span>';
    }
  }

  if (btnToggle) {
    btnToggle.addEventListener('click', () => setSpinState(!isSpinning));
  }

  if (scene) {
    scene.addEventListener('mouseenter', () => {
      if (isSpinning) a3d.style.animationPlayState = 'paused';
    });
    scene.addEventListener('mouseleave', () => {
      if (isSpinning) a3d.style.animationPlayState = 'running';
    });
  }

  const stepDeg = 360 / 12; // 30deg per card for 12 items

  function rotateStep(delta) {
    carouselAngle += delta;
    a3d.style.animation = 'none';
    a3d.style.transition = 'transform 0.6s cubic-bezier(0.2, 0.8, 0.3, 1)';
    a3d.style.transform = `rotateY(${carouselAngle}deg)`;

    const normalized = ((-carouselAngle / 30) % 12 + 12) % 12;
    const curIndex = Math.round(normalized) % 12;
    const w = WEDDINGS_PORTFOLIO[curIndex];
    if (w) {
      if (activeLabel) activeLabel.textContent = w.title;
      if (btnOpenCurrent) {
        btnOpenCurrent.setAttribute('onclick', `openWeddingModal(${w.id})`);
      }
    }
  }

  if (btnPrev) btnPrev.addEventListener('click', () => rotateStep(stepDeg));
  if (btnNext) btnNext.addEventListener('click', () => rotateStep(-stepDeg));

  // Category filter tags
  const pills = document.querySelectorAll('.filter-tag');
  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      pills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      const cat = pill.getAttribute('data-cat');
      if (cat === 'all') {
        renderPortfolioCatalog(WEDDINGS_PORTFOLIO);
      } else {
        renderPortfolioCatalog(WEDDINGS_PORTFOLIO.filter((w) => w.category === cat));
      }
    });
  });

  // Modal close handlers
  const modal = _('weddingModal');
  const closeBtn = _('btnCloseModal');
  const backdrop = _('modalBackdrop');

  const closeModal = () => {
    if (modal) modal.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (backdrop) backdrop.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

window.openWeddingModal = function (id) {
  const w = WEDDINGS_PORTFOLIO.find((item) => item.id === Number(id));
  if (!w) return;

  const modal = _('weddingModal');
  if (!modal) return;

  const cover = _('modalCover');
  if (cover) {
    cover.src = w.coverUrl;
    cover.alt = w.title;
  }

  const catEl = _('modalCategory');
  if (catEl) catEl.textContent = w.categoryLabel;

  const yearEl = _('modalYear');
  if (yearEl) yearEl.textContent = w.year;

  const titleEl = _('modalTitle');
  if (titleEl) titleEl.textContent = w.title;

  const venueEl = _('modalVenue');
  if (venueEl) venueEl.textContent = w.venue;

  const guestsEl = _('modalGuests');
  if (guestsEl) guestsEl.textContent = w.guests;

  const themeEl = _('modalTheme');
  if (themeEl) themeEl.textContent = w.theme;

  const synopsisEl = _('modalSynopsis');
  if (synopsisEl) synopsisEl.textContent = w.synopsis;

  const excerptEl = _('modalExcerpt');
  if (excerptEl) excerptEl.textContent = w.excerpt;

  const vendorsEl = _('modalVendors');
  if (vendorsEl) vendorsEl.textContent = w.vendors;

  const orderBtn = _('btnModalOrderWA');
  if (orderBtn) {
    orderBtn.onclick = () => {
      const msg = `Halo Kalyana Wedding Organizer, saya terkesan dengan arsip dokumentasi pernikahan "${w.title}" di ${w.venue}. Saya tertarik untuk berkonsultasi mengenai konsep dan perencanaan serupa untuk pernikahan saya.`;
      window.open(`https://wa.me/6281234567890?text=${encodeURIComponent(msg)}`, '_blank');
    };
  }

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
};

// ========================================================
// 0. MOBILE HAMBURGER NAVIGATION DRAWER
// ========================================================
function initMobileNavigation() {
  const toggleBtn = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  if (!toggleBtn || !navMenu) return;

  function toggleMenu(forceClose) {
    const shouldOpen = forceClose === true ? false : !navMenu.classList.contains('open');
    if (shouldOpen) {
      toggleBtn.classList.add('active');
      navMenu.classList.add('open');
      toggleBtn.setAttribute('aria-expanded', 'true');
      document.body.classList.add('body-nav-open');
    } else {
      toggleBtn.classList.remove('active');
      navMenu.classList.remove('open');
      toggleBtn.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('body-nav-open');
    }
  }

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMenu();
  });

  // Close when clicking any nav link
  navMenu.querySelectorAll('.nav-item, .nav-cta-btn').forEach((link) => {
    link.addEventListener('click', () => {
      toggleMenu(true);
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && !toggleBtn.contains(e.target)) {
      toggleMenu(true);
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('open')) {
      toggleMenu(true);
    }
  });

  // Close on resize > 768px
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && navMenu.classList.contains('open')) {
      toggleMenu(true);
    }
  });
}

// 5. GLOBAL INTERACTION BINDINGS
// ========================================================
function setupInteractions() {
  initMobileNavigation();
  // Arrow buttons on index page
  const btnNext = _('btn-next');
  if (btnNext) {
    btnNext.addEventListener('click', () => {
      if (!isAnimating) {
        gsap.set('.indicator', { x: -window.innerWidth });
        step();
      }
    });
  }

  const btnPrev = _('btn-prev');
  if (btnPrev) {
    btnPrev.addEventListener('click', () => {
      if (!isAnimating) {
        gsap.set('.indicator', { x: -window.innerWidth });
        step();
      }
    });
  }

  // Card click on index page
  document.querySelectorAll('.card').forEach((card) => {
    card.addEventListener('click', () => {
      const idx = parseInt(card.getAttribute('data-index'), 10);
      if (order[0] !== idx && !isAnimating) {
        gsap.set('.indicator', { x: -window.innerWidth });
        step();
      }
    });
  });

  // Pause autoplay on mouse hover on index page
  const pauseTargets = [_('details-even'), _('details-odd'), _('pagination')];
  pauseTargets.forEach((el) => {
    if (el) {
      el.addEventListener('mouseenter', () => (isHovered = true));
      el.addEventListener('mouseleave', () => (isHovered = false));
    }
  });

  // Bookmark heart toggle
  document.querySelectorAll('.bookmark').forEach((btn) => {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      this.classList.toggle('active');
    });
  });

  // Form submission on kontak.html -> direct to WhatsApp with clean message
  const consultForm = _('consultation-form');
  if (consultForm) {
    consultForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nama = _('nama').value.trim();
      const whatsapp = _('whatsapp').value.trim();
      const tanggal = _('tanggal').value.trim() || 'Belum ditentukan';
      const tema = _('tema').value;
      const tamu = _('tamu').value;
      const catatan = _('catatan').value.trim() || '-';

      const message = `Halo Kalyana Wedding Organizer,\n\nSaya ingin berkonsultasi mengenai rencana pernikahan kami:\n• Nama: ${nama}\n• WhatsApp: ${whatsapp}\n• Rencana Tanggal: ${tanggal}\n• Konsep Acara: ${tema}\n• Estimasi Tamu: ${tamu}\n• Preferensi Lokasi / Catatan: ${catatan}\n\nMohon informasi jadwal ketersediaan tanggal dan janji temu di studio. Terima kasih!`;

      window.open(`https://wa.me/6281234567890?text=${encodeURIComponent(message)}`, '_blank');
    });
  }

  // Window resize
  window.addEventListener('resize', () => {
    if (isHomePage) calculateDimensions();
  });

  // Initialize Portfolio if on portofolio.html
  if (_('editorialWeddingList')) {
    renderPortfolioCatalog(WEDDINGS_PORTFOLIO);
    initPortfolioControls();
  }
}

// Run interactions immediately
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    if (isHomePage) initSlider();
    setupInteractions();
  });
} else {
  if (isHomePage) initSlider();
  setupInteractions();
}
