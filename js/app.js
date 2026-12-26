import { createHooshYar3DScene } from './scene3d.js';

const WORKER_API_URL = 'https://hooshyar-telegram-bot.mostafahz1392.workers.dev/api/consultation';

const FLOOR_SCROLL_TARGETS = [0.32, 0.46, 0.60, 0.74];

const COPY = {
  fa: {
    brand: 'هوش‌یار سازمانی',
    chapters: {
      hq: 'دفتر مدیریت',
      factory: 'طبقات ربات‌ها',
      core: 'هسته مرکزی',
    },
    sound: {
      off: 'صدا: خاموش',
      on: 'صدا: روشن',
    },
    cta: {
      book: 'مشاوره رایگان',
    },
    hero: {
      kicker: 'FLOOR 00 // EXECUTIVE COMMAND HQ',
      title: 'دفتر مدیریت هوش‌یار؛ جایی که کارخانه ایجنت‌های AI را هدایت می‌کنیم',
      lead: 'از اینجا به طبقات پایین کارخانه تکنولوژی برو و ببین چطور بازوهای رباتیک، ایجنت‌های هوشمند و پنل مدیریت تلگرام (شروع از ۱۸ میلیون تومان) کارهای تکراری کسب‌وکارت را ۲۴ ساعته انجام می‌دهند.',
      exploreBtn: 'ورود به طبقات کارخانه ↓',
      voiceBtn: '🎙️ گفت‌وگوی زنده با هوش‌آوا',
      scrollHint: 'ELEVATOR READY // برای رفتن به طبقات پایین اسکرول کنید',
    },
    factory: {
      title: 'طبقات کارخانه؛ ربات‌ها و ایجنت‌ها در حال کارند',
      subtitle:
        'با اسکرول از هر طبقه عبور کن و روی ایستگاه سه‌بعدی یا دکمه‌های زیر کلیک کن تا جزئیات هر بخش کارخانه باز بشه.',
    },
    portal: {
      title: 'خط تولید هوشمند کسب‌وکارت را راه‌اندازی کنیم؟',
      desc: 'ساخت اتوماسیون و پنل مدیریتی تلگرام از ۱۸ میلیون تومان شروع می‌شه. برای بررسی رایگان فرآیندهای شرکتت فرم زیر رو پر کن یا مستقیم به ربات تلگرام پیام بده.',
      m1Val: '۱۸ میلیون',
      m1Lbl: 'شروع اتوماسیون و پنل تلگرام',
      m2Val: 'تا ۶۰٪',
      m2Lbl: 'کاهش وقت کارهای تکراری',
      m3Val: '۲۴/۷',
      m3Lbl: 'کارکرد بدون توقف ایجنت‌ها',
      formCta: 'پر کردن فرم مشاوره رایگان',
      tgCta: 'ربات تلگرام @hoshyar_helpbot ↗',
      classicCta: 'نسخه کلاسیک سایت ↗',
    },
    drawer: {
      cta: 'درخواست مشاوره این بخش',
    },
    modal: {
      title: 'رزرو گپ رایگان ۳۰ دقیقه‌ای',
      sub: 'پیام شما مستقیم به پنل مدیریت تلگرام مصطفی امیری می‌رسد و زیر ۲۴ ساعت کاری تماس می‌گیریم.',
      name: 'نام شما',
      company: 'نام کسب‌وکار یا کارخانه',
      size: 'اندازه تیم',
      contact: 'شماره تماس یا ایمیل',
      challenge: 'کدام بخش یا چالش برایتان مهم‌تر است؟',
      submit: 'ارسال درخواست مشاوره رایگان',
      sending: 'در حال ارسال مستقیم به پنل تلگرام...',
      ok: 'درخواست شما با موفقیت ثبت شد! به‌زودی با شما تماس می‌گیریم.',
      errRequired: 'لطفاً نام، نام کسب‌وکار، شماره تماس و توضیح کوتاه را کامل کنید.',
      errNet: 'خطا در اتصال؛ لطفاً مستقیم به ربات @hoshyar_helpbot پیام دهید.',
    },
    services: [
      {
        floor: 'FL -01',
        code: 'FLOOR -01 // TELEGRAM CRM BAY',
        title: 'بخش ۱: اتوماسیون و پنل مدیریتی تلگرام',
        price: 'شروع از ۱۸ میلیون تومان',
        desc: 'در این طبقه ایجنت‌های هوشمند ۲۴ ساعته به پیام‌های مشتریان پاسخ می‌دهند، سرنخ‌ها را در سرور CRM ثبت می‌کنند و گزارش فوری به مدیر می‌فرستند.',
        points: [
          'پاسخ‌گویی ترکیبی صوتی (فارسی طبیعی) و متنی ۲۴ ساعته',
          'ذخیره خودکار اطلاعات مشتریان و ارسال گزارش فوری به مدیر',
          'امکان اتصال به وب‌اپلیکیشن اختصاصی داخل تلگرام',
        ],
        prefill: 'درخواست اطلاعات بیشتر درباره ساخت اتوماسیون و پنل مدیریتی تلگرام (شروع از ۱۸ میلیون تومان).',
      },
      {
        floor: 'FL -02',
        code: 'FLOOR -02 // ROBOTICS ASSEMBLY LINE',
        title: 'بخش ۲: خط خودکارسازی و کاهش هزینه‌ها',
        price: 'تا ۶۰٪ صرفه‌جویی وقت و هزینه',
        desc: 'بازوهای رباتیک نرم‌افزاری ما کارهای تکراری فروش، پیگیری سفارش، فاکتور و گزارش‌گیری روزانه را بدون خطا و بدون نیاز به نیروی اضافه انجام می‌دهند.',
        points: [
          'ممیزی دقیق فرآیندهای هزینه‌بر و طراحی خط اتوماسیون',
          'اتصال خودکار فرم‌ها، اکسل‌ها و پیام‌رسان‌ها به یک جریان منظم',
          'پیاده‌سازی سریع و آموزش کامل به تیم فعلی شما',
        ],
        prefill: 'درخواست ممیزی و خودکارسازی فرآیندهای کسب‌وکار برای کاهش هزینه‌ها.',
      },
      {
        floor: 'FL -03',
        code: 'FLOOR -03 // HOOSHAVA VOICE LAB',
        title: 'بخش ۳: آزمایشگاه ربات صوتی سه‌بعدی (هوش‌آوا)',
        price: 'تجربه اختصاصی وب‌سایت و مشتریان VIP',
        desc: 'آزمایشگاه ایجنت‌های صوتی تعاملی با چهره سه‌بعدی که زنده با بازدیدکنندگان سایت به فارسی و انگلیسی صحبت می‌کنند و آن‌ها را به تلگرام یا خرید هدایت می‌کنند.',
        points: [
          'مکالمه صوتی زنده فارسی و انگلیسی داخل مرورگر',
          'هدایت هوشمند مشتری به ربات تلگرام یا فرم مشاوره',
          'قابل سفارشی‌سازی کامل با لحن و دانش برند شما',
        ],
        prefill: 'علاقه‌مند به پیاده‌سازی ربات صوتی سه‌بعدی (مشابه هوش‌آوا) برای وب‌سایت کسب‌وکارم هستم.',
      },
      {
        floor: 'FL -04',
        code: 'FLOOR -04 // CONTENT & ACADEMY FOUNDRY',
        title: 'بخش ۴: استودیو محتوا، تصویربرداری و آکادمی AI',
        price: 'تولید محتوای حرفه‌ای + آموزش تیم',
        desc: 'کارگاه تولید ویدیوهای صنعتی، تیزرهای هوشمند AI و آموزش عملی کارمندان و مدیران برای بهره‌وری حداکثری از ابزارهای هوش مصنوعی.',
        points: [
          'تصویربرداری، تدوین و تولید محتوای AI برای اینستاگرام و یوتیوب',
          'ساخت تیزر و محتوای معرفی محصول با هزینه بهینه',
          'کارگاه‌های کاربردی هوش مصنوعی اختصاصی تیم فروش و بازاریابی',
        ],
        prefill: 'درخواست مشاوره برای استودیو تولید محتوا، تصویربرداری یا آموزش هوش مصنوعی تیم.',
      },
    ],
  },
  en: {
    brand: 'HooshYar AI',
    chapters: {
      hq: 'HQ Office',
      factory: 'Robot Floors',
      core: 'AI Core',
    },
    sound: {
      off: 'Audio: Off',
      on: 'Audio: On',
    },
    cta: {
      book: 'Free Consult',
    },
    hero: {
      kicker: 'FLOOR 00 // EXECUTIVE COMMAND HQ',
      title: 'HooshYar Executive HQ — Directing Your Autonomous AI Factory',
      lead: 'Ride the glass elevator down into our tech factory to see robotic workflows, 24/7 AI agents, and custom Telegram panels (starting from 18M Toman) running live operations.',
      exploreBtn: 'Descend to Robot Floors ↓',
      voiceBtn: '🎙️ Live Talk with HooshAva',
      scrollHint: 'ELEVATOR READY // SCROLL TO DESCEND TO FACTORY FLOORS',
    },
    factory: {
      title: 'Lower Factory Floors — Robots & AI Agents at Work',
      subtitle:
        'Scroll past each working floor and click any 3D robotics bay or floor button below to inspect its automation blueprint.',
    },
    portal: {
      title: 'Ready to Launch Your Business AI Production Line?',
      desc: 'Telegram automation & management panels start at 18M Toman. Submit the free consultation form below or message our live Telegram AI assistant directly.',
      m1Val: '18M',
      m1Lbl: 'Telegram Panel Starting Tier',
      m2Val: 'Up to 60%',
      m2Lbl: 'Less Repetitive Busywork',
      m3Val: '24/7',
      m3Lbl: 'Non-Stop AI Agent Runtime',
      formCta: 'Book Free Consultation',
      tgCta: 'Telegram Bot @hoshyar_helpbot ↗',
      classicCta: 'Classic Website ↗',
    },
    drawer: {
      cta: 'Request Consultation for This Floor',
    },
    modal: {
      title: 'Book a Free 30-Min Strategy Call',
      sub: 'Your request syncs directly to Mostafa Amiri’s Telegram CRM panel — we reply within 24 business hours.',
      name: 'Your Name',
      company: 'Business or Factory Name',
      size: 'Team Size',
      contact: 'Phone or Email',
      challenge: 'Which factory bay or challenge matters most?',
      submit: 'Send Free Consultation Request',
      sending: 'Syncing directly to Telegram CRM...',
      ok: 'Request received! We will reach out shortly.',
      errRequired: 'Please complete your name, business, contact info, and a short note.',
      errNet: 'Connection error; please message @hoshyar_helpbot on Telegram directly.',
    },
    services: [
      {
        floor: 'FL -01',
        code: 'FLOOR -01 // TELEGRAM CRM BAY',
        title: 'Bay 1: Telegram Automation & Admin Panel',
        price: 'Starting from 18M Toman',
        desc: 'Active AI agent drones reply to customer chats 24/7, log leads to your CRM server racks, and ping management in real time.',
        points: [
          'Hybrid natural Persian/English voice & text replies 24/7',
          'Automatic lead logging with instant owner notifications',
          'Optional embedded Telegram Mini App storefront',
        ],
        prefill: 'Interested in Telegram Automation & Management Panel (starting from 18M Toman).',
      },
      {
        floor: 'FL -02',
        code: 'FLOOR -02 // ROBOTICS ASSEMBLY LINE',
        title: 'Bay 2: Workflow Automation & Cost Reduction',
        price: 'Up to 60% Time & Cost Savings',
        desc: 'Automated software robotics handle repetitive follow-ups, invoicing, daily reporting, and tool integrations without manual errors.',
        points: [
          'Deep operational audit & high-ROI automation pipeline',
          'Automated management dashboards without manual spreadsheets',
          'Fast rollout with hands-on onboarding for your staff',
        ],
        prefill: 'Interested in business process automation to cut costs and save team hours.',
      },
      {
        floor: 'FL -03',
        code: 'FLOOR -03 // HOOSHAVA VOICE LAB',
        title: 'Bay 3: HooshAva 3D Voice Agent Lab',
        price: 'Interactive Web & VIP AI Concierge',
        desc: 'Our live 3D voice AI laboratory powers interactive web hosts that speak Persian & English and guide VIP leads straight to Telegram.',
        points: [
          'Real-time Persian & English voice conversation in-browser',
          'Smart handoff into Telegram bot or booking form',
          'Custom brand voice, persona, and knowledge base',
        ],
        prefill: 'Interested in a custom 3D talking voice AI assistant like HooshAva for our website.',
      },
      {
        floor: 'FL -04',
        code: 'FLOOR -04 // CONTENT & ACADEMY FOUNDRY',
        title: 'Bay 4: AI Content Studio & Corporate Academy',
        price: 'Production + Practical Team Training',
        desc: 'Industrial video production, AI-enhanced brand content, and hands-on workshops training your staff to master AI daily.',
        points: [
          'End-to-end shooting, editing & AI visuals for Instagram/YouTube',
          'High-impact product storytelling at optimized budgets',
          'Hands-on AI workshops tailored to sales & marketing teams',
        ],
        prefill: 'Interested in Content Studio, videography, or corporate AI team training.',
      },
    ],
  },
};

let currentLang = 'fa';
let soundOn = false;
let activeStationIndex = -1;

const canvas = document.getElementById('webgl-canvas');
const hudFloor = document.getElementById('hud-floor');
const hudProgressFill = document.getElementById('hud-progress-fill');
const hudStatusLine = document.getElementById('hud-status-line');
const hudElevMeters = document.getElementById('hud-elev-meters');
const scrollHint = document.getElementById('scroll-hint');
const chapterBtns = Array.from(document.querySelectorAll('.hud-chapter-btn'));

const soundToggle = document.getElementById('sound-toggle');
const soundLabel = document.getElementById('sound-label');
const langToggle = document.getElementById('lang-toggle');
const heroExploreBtn = document.getElementById('hero-explore-btn');
const floorSelector = document.getElementById('floor-selector');

const drawer = document.getElementById('service-drawer');
const drawerCode = document.getElementById('drawer-code');
const drawerTitle = document.getElementById('drawer-title');
const drawerPrice = document.getElementById('drawer-price');
const drawerDesc = document.getElementById('drawer-desc');
const drawerPoints = document.getElementById('drawer-points');
const drawerClose = document.getElementById('drawer-close');
const drawerBookBtn = document.getElementById('drawer-book-btn');

const consultModal = document.getElementById('consult-modal');
const openConsultBtn = document.getElementById('open-consult-btn');
const portalConsultBtn = document.getElementById('portal-consult-btn');
const modalClose = document.getElementById('modal-close');
const consultForm = document.getElementById('v2-consult-form');
const fName = document.getElementById('f-name');
const fCompany = document.getElementById('f-company');
const fSize = document.getElementById('f-size');
const fContact = document.getElementById('f-contact');
const fChallenge = document.getElementById('f-challenge');
const fSubmit = document.getElementById('f-submit');
const fStatus = document.getElementById('f-status');

function getNestedValue(obj, path) {
  return path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : null), obj);
}

function getFloorTelemetry(scroll) {
  if (scroll < 0.2) return { label: 'FL 00 // HQ OFFICE', status: 'COMMAND DECK ONLINE', chapter: 0 };
  if (scroll < 0.39) return { label: 'FL -01 // CRM BAY', status: 'TELEGRAM AGENTS LIVE', chapter: 1 };
  if (scroll < 0.54) return { label: 'FL -02 // ROBOTICS', status: 'ARMS & CONVEYOR ACTIVE', chapter: 1 };
  if (scroll < 0.68) return { label: 'FL -03 // VOICE LAB', status: 'HOOSHAVA AUDIO SYNC', chapter: 1 };
  if (scroll < 0.84) return { label: 'FL -04 // FOUNDRY', status: 'STUDIO RIGS RUNNING', chapter: 1 };
  return { label: 'FL -05 // AI CORE', status: 'REACTOR AT 100%', chapter: 2 };
}

// Initialize 3D Tech Factory Scene
const sceneApi = createHooshYar3DScene(canvas, {
  onSelectStation(index) {
    openServiceDrawer(index, true);
  },
  onTelemetry({ scroll }) {
    const info = getFloorTelemetry(scroll);
    if (hudFloor) hudFloor.textContent = info.label;
    if (hudStatusLine) hudStatusLine.textContent = info.status;
    if (hudElevMeters) {
      const m = (scroll * 32.0).toFixed(1).padStart(4, '0');
      hudElevMeters.textContent = scroll > 0.01 ? `-${m}M` : '00.0M';
    }
    if (hudProgressFill) {
      hudProgressFill.style.width = `${Math.max(4, Math.round(scroll * 100))}%`;
    }
    if (scrollHint) {
      scrollHint.classList.toggle('is-hidden', scroll > 0.06);
    }

    chapterBtns.forEach((btn, i) => {
      btn.classList.toggle('is-active', i === info.chapter);
    });
  },
});

function syncScrollToScene() {
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const progress = Math.max(0, Math.min(1, window.scrollY / maxScroll));
  sceneApi.setScrollProgress(progress);
}

window.addEventListener('scroll', syncScrollToScene, { passive: true });
window.addEventListener('resize', syncScrollToScene);
syncScrollToScene();

function scrollToFraction(fraction) {
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  window.scrollTo({ top: maxScroll * fraction, behavior: 'smooth' });
}

chapterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = parseFloat(btn.dataset.scrollTarget || '0');
    scrollToFraction(target);
  });
});

if (heroExploreBtn) {
  heroExploreBtn.addEventListener('click', () => scrollToFraction(0.32));
}

// Render 4 Factory Floor Directory Buttons
function renderFloorList() {
  const services = COPY[currentLang].services;
  floorSelector.innerHTML = '';

  services.forEach((svc, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `floor-item-btn${idx === activeStationIndex ? ' is-selected' : ''}`;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', idx === activeStationIndex ? 'true' : 'false');

    const left = document.createElement('div');
    const titleEl = document.createElement('strong');
    titleEl.textContent = svc.title;
    const priceEl = document.createElement('small');
    priceEl.textContent = svc.price;
    left.appendChild(titleEl);
    left.appendChild(priceEl);

    const badge = document.createElement('span');
    badge.className = 'floor-badge';
    badge.textContent = svc.floor;

    btn.appendChild(left);
    btn.appendChild(badge);

    btn.addEventListener('click', () => {
      openServiceDrawer(idx, false);
      sceneApi.focusStation(idx);
    });

    floorSelector.appendChild(btn);
  });
}

function openServiceDrawer(idx, fromCanvas) {
  const services = COPY[currentLang].services;
  const svc = services[idx];
  if (!svc) return;

  activeStationIndex = idx;
  drawerCode.textContent = svc.code;
  drawerTitle.textContent = svc.title;
  drawerPrice.textContent = svc.price;
  drawerDesc.textContent = svc.desc;

  drawerPoints.innerHTML = '';
  svc.points.forEach((pt) => {
    const li = document.createElement('li');
    li.textContent = pt;
    drawerPoints.appendChild(li);
  });

  drawer.hidden = false;
  renderFloorList();

  if (!fromCanvas) {
    const targetFrac = FLOOR_SCROLL_TARGETS[idx] ?? 0.36;
    scrollToFraction(targetFrac);
  }
}

function closeServiceDrawer() {
  drawer.hidden = true;
  activeStationIndex = -1;
  sceneApi.focusStation(-1);
  renderFloorList();
}

drawerClose.addEventListener('click', closeServiceDrawer);

drawerBookBtn.addEventListener('click', () => {
  const svc = COPY[currentLang].services[activeStationIndex];
  openConsultModal(svc ? svc.prefill : '');
});

// Soundscape Toggle
soundToggle.addEventListener('click', () => {
  soundOn = !soundOn;
  soundToggle.setAttribute('aria-pressed', String(soundOn));
  sceneApi.setSoundEnabled(soundOn);
  soundLabel.textContent = soundOn ? COPY[currentLang].sound.on : COPY[currentLang].sound.off;
});

// Bilingual FA/EN Switch
function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
  langToggle.textContent = lang === 'fa' ? 'EN' : 'FA';

  const dict = COPY[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const val = getNestedValue(dict, key);
    if (typeof val === 'string') {
      el.textContent = val;
    }
  });

  soundLabel.textContent = soundOn ? dict.sound.on : dict.sound.off;
  renderFloorList();

  if (activeStationIndex >= 0 && !drawer.hidden) {
    openServiceDrawer(activeStationIndex, true);
  }
}

langToggle.addEventListener('click', () => {
  applyLanguage(currentLang === 'fa' ? 'en' : 'fa');
});

// Consultation Modal
function openConsultModal(prefillText = '') {
  if (prefillText && fChallenge) {
    fChallenge.value = prefillText;
  }
  fStatus.hidden = true;
  consultModal.hidden = false;
  setTimeout(() => fName && fName.focus(), 40);
}

function closeConsultModal() {
  consultModal.hidden = true;
}

openConsultBtn.addEventListener('click', () => openConsultModal(''));
portalConsultBtn.addEventListener('click', () => openConsultModal(''));
modalClose.addEventListener('click', closeConsultModal);
consultModal.addEventListener('click', (e) => {
  if (e.target === consultModal) closeConsultModal();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!consultModal.hidden) closeConsultModal();
    else if (!drawer.hidden) closeServiceDrawer();
  }
});

// Form Submission to Live Cloudflare Worker Mini-CRM
consultForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const dict = COPY[currentLang].modal;

  const payload = {
    name: fName.value.trim(),
    company: fCompany.value.trim(),
    size: fSize.value,
    contact: fContact.value.trim(),
    challenge: fChallenge.value.trim(),
    lang: currentLang,
    source: 'hooshyar-3d-factory-v2',
  };

  if (!payload.name || !payload.company || !payload.contact || !payload.challenge) {
    fStatus.className = 'f-status is-err';
    fStatus.textContent = dict.errRequired;
    fStatus.hidden = false;
    return;
  }

  fSubmit.disabled = true;
  fStatus.className = 'f-status is-ok';
  fStatus.textContent = dict.sending;
  fStatus.hidden = false;

  try {
    const res = await fetch(WORKER_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    fStatus.className = 'f-status is-ok';
    fStatus.textContent = dict.ok;
    consultForm.reset();
  } catch (err) {
    console.error('Consultation submit failed:', err);
    fStatus.className = 'f-status is-err';
    fStatus.textContent = dict.errNet;
  } finally {
    fSubmit.disabled = false;
  }
});

applyLanguage('fa');
