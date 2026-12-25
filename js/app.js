import { createHooshYar3DScene } from './scene3d.js';

const WORKER_API_URL = 'https://hooshyar-telegram-bot.mostafahz1392.workers.dev/api/consultation';

const COPY = {
  fa: {
    brand: 'هوش‌یار سازمانی',
    chapters: {
      sanctuary: 'ورودی',
      monoliths: 'خدمات ۳D',
      portal: 'ارتباط زنده',
    },
    sound: {
      off: 'صدا: خاموش',
      on: 'صدا: روشن',
    },
    cta: {
      book: 'مشاوره رایگان',
    },
    hero: {
      kicker: 'HOOSHYAR AI // MOSTAFA AMIRI',
      title: 'آینده‌ی خودکارِ کسب‌وکارت را در فضای سه‌بعدی لمس کن',
      lead: 'اتوماسیون هوشمند، ربات پاسخ‌گوی ۲۴ ساعته صوتی و پنل مدیریتی تلگرام (شروع از ۱۸ میلیون تومان) — طراحی‌شده برای کاهش هزینه‌ها و رشد سریع فروش.',
      exploreBtn: 'شروع سفر سه‌بعدی ↓',
      voiceBtn: '🎙️ گفت‌وگوی زنده با هوش‌آوا',
      scrollHint: 'SCROLL TO DESCEND // اسکرول کنید',
    },
    monoliths: {
      title: 'روی هر مکعب کریستالی کلیک کن تا جزئیاتش باز بشه',
      subtitle:
        'با حرکت ماوس یا لمس صفحه، مکعب‌های سه‌بعدی زنده واکنش نشون می‌دن؛ یا از لیست زیر مستقیم سرویس مورد نظرت رو انتخاب کن.',
    },
    portal: {
      title: 'آماده‌ای سیستم هوشمند کسب‌وکارت رو بسازیم؟',
      desc: 'پکیج شروع سریع اتوماسیون و پنل مدیریتی تلگرام از ۱۸ میلیون تومان شروع می‌شه. برای جزئیات دقیق فرم مشاوره رایگان رو پر کن یا مستقیم با ربات هوشمند تلگرام صحبت کن.',
      m1Val: '۱۸ میلیون',
      m1Lbl: 'شروع اتوماسیون و پنل تلگرام',
      m2Val: 'تا ۶۰٪',
      m2Lbl: 'کاهش وقت کارهای تکراری',
      m3Val: '۲۴/۷',
      m3Lbl: 'پاسخ‌گویی صوتی و متنی',
      formCta: 'پر کردن فرم مشاوره رایگان',
      tgCta: 'ربات تلگرام @hoshyar_helpbot ↗',
      classicCta: 'نسخه کلاسیک سایت ↗',
    },
    drawer: {
      cta: 'درخواست مشاوره این خدمت',
    },
    modal: {
      title: 'رزرو گپ رایگان ۳۰ دقیقه‌ای',
      sub: 'پیام شما مستقیم به پنل مدیریت تلگرام مصطفی امیری می‌رسد و زیر ۲۴ ساعت کاری تماس می‌گیریم.',
      name: 'نام شما',
      company: 'نام کسب‌وکار یا کارخانه',
      size: 'اندازه تیم',
      contact: 'شماره تماس یا ایمیل',
      challenge: 'کدام خدمت یا چالش برایتان مهم‌تر است؟',
      submit: 'ارسال درخواست مشاوره رایگان',
      sending: 'در حال ارسال مستقیم به پنل تلگرام...',
      ok: 'درخواست شما با موفقیت ثبت شد! به‌زودی با شما تماس می‌گیریم.',
      errRequired: 'لطفاً نام، نام کسب‌وکار، شماره تماس و توضیح کوتاه را کامل کنید.',
      errNet: 'خطا در اتصال؛ لطفاً مستقیم به ربات @hoshyar_helpbot پیام دهید.',
    },
    services: [
      {
        code: 'UNIT // 01',
        title: 'اتوماسیون و پنل مدیریتی تلگرام',
        price: 'شروع از ۱۸ میلیون تومان',
        desc: 'پاسخ‌گویی ۲۴ ساعته هوشمند به مشتریان، ثبت خودکار سرنخ‌ها و مدیریت سفارش‌ها داخل پنل اختصاصی تلگرام بدون نیاز به نیروی اضافی.',
        points: [
          'پاسخ‌گویی ترکیبی صوتی (فارسی طبیعی) و متنی ۲۴ ساعته',
          'ذخیره خودکار اطلاعات مشتریان و ارسال گزارش فوری به مدیر',
          'امکان اتصال به وب‌اپلیکیشن اختصاصی داخل تلگرام',
        ],
        prefill: 'درخواست اطلاعات بیشتر درباره ساخت اتوماسیون و پنل مدیریتی تلگرام (شروع از ۱۸ میلیون تومان).',
      },
      {
        code: 'UNIT // 02',
        title: 'کاهش هزینه و خودکارسازی فرآیندها',
        price: 'تا ۶۰٪ صرفه‌جویی وقت و هزینه',
        desc: 'حذف کارهای تکراری فروش، پیگیری مشتری، گزارش‌گیری روزانه و اتصال ابزارهای کسب‌وکار به یک سیستم خودکار و کم‌خطا.',
        points: [
          'ممیزی دقیق فرآیندهای هزینه‌بر و طراحی نقشه اتوماسیون',
          'گزارش‌دهی هوشمند مدیریتی بدون اکسل‌کاری دستی',
          'پیاده‌سازی سریع و آموزش کامل به تیم فعلی شما',
        ],
        prefill: 'درخواست ممیزی و خودکارسازی فرآیندهای کسب‌وکار برای کاهش هزینه‌ها.',
      },
      {
        code: 'UNIT // 03',
        title: 'ربات صوتی سه‌بعدی و مدیریت ۲۴ ساعته',
        price: 'تجربه اختصاصی هوش‌آوا + تلگرام',
        desc: 'دستیار صوتی تعاملی با چهره سه‌بعدی برای وب‌سایت و مشتریان ویژه (VIP) که زنده با مخاطب صحبت می‌کند و او را به خرید هدایت می‌کند.',
        points: [
          'مکالمه صوتی زنده فارسی و انگلیسی روی سایت',
          'هدایت هوشمند مشتری به تلگرام یا فرم مشاوره',
          'قابل سفارشی‌سازی کامل با لحن و هویت برند شما',
        ],
        prefill: 'علاقه‌مند به پیاده‌سازی ربات صوتی سه‌بعدی (مشابه هوش‌آوا) برای وب‌سایت کسب‌وکارم هستم.',
      },
      {
        code: 'UNIT // 04',
        title: 'استودیو محتوا، تصویربرداری و آکادمی AI',
        price: 'تولید محتوای حرفه‌ای + آموزش تیم',
        desc: 'تولید ویدیوهای صنعتی و تبلیغاتی، محتوای هوشمند برند و کارگاه‌های عملی آموزش هوش مصنوعی برای مدیران و پرسنل.',
        points: [
          'تصویربرداری، تدوین و تولید محتوای AI برای اینستاگرام و یوتیوب',
          'ساخت تیزر و محتوای معرفی محصول با هزینه بهینه',
          'دوره‌های کاربردی هوش مصنوعی اختصاصی تیم فروش و بازاریابی',
        ],
        prefill: 'درخواست مشاوره برای استودیو تولید محتوا، تصویربرداری یا آموزش هوش مصنوعی تیم.',
      },
    ],
  },
  en: {
    brand: 'HooshYar AI',
    chapters: {
      sanctuary: 'Sanctuary',
      monoliths: '3D Services',
      portal: 'Live Portal',
    },
    sound: {
      off: 'Audio: Off',
      on: 'Audio: On',
    },
    cta: {
      book: 'Free Consult',
    },
    hero: {
      kicker: 'HOOSHYAR AI // MOSTAFA AMIRI',
      title: 'Step Inside the Automated Future of Your Business',
      lead: 'Intelligent workflow automation, 24/7 bilingual voice AI agents, and custom Telegram management panels (starting from 18M Toman) — built to cut operational costs.',
      exploreBtn: 'Start 3D Descent ↓',
      voiceBtn: '🎙️ Live Talk with HooshAva',
      scrollHint: 'SCROLL TO DESCEND',
    },
    monoliths: {
      title: 'Click Any Floating Crystal Cube to Inspect',
      subtitle:
        'Move your pointer to interact with the real-time 3D monoliths, or pick a unit directly below to open its blueprint.',
    },
    portal: {
      title: 'Ready to Deploy Your Automated AI System?',
      desc: 'Telegram automation & management panels start at 18M Toman. Submit the free consultation form below or message our live Telegram AI assistant directly.',
      m1Val: '18M',
      m1Lbl: 'Telegram Panel Starting Tier',
      m2Val: 'Up to 60%',
      m2Lbl: 'Less Repetitive Busywork',
      m3Val: '24/7',
      m3Lbl: 'Voice & Text AI Coverage',
      formCta: 'Book Free Consultation',
      tgCta: 'Telegram Bot @hoshyar_helpbot ↗',
      classicCta: 'Classic Website ↗',
    },
    drawer: {
      cta: 'Request Consultation for This Unit',
    },
    modal: {
      title: 'Book a Free 30-Min Strategy Call',
      sub: 'Your request syncs directly to Mostafa Amiri’s Telegram CRM panel — we reply within 24 business hours.',
      name: 'Your Name',
      company: 'Business or Factory Name',
      size: 'Team Size',
      contact: 'Phone or Email',
      challenge: 'Which service or challenge matters most?',
      submit: 'Send Free Consultation Request',
      sending: 'Syncing directly to Telegram CRM...',
      ok: 'Request received! We will reach out shortly.',
      errRequired: 'Please complete your name, business, contact info, and a short note.',
      errNet: 'Connection error; please message @hoshyar_helpbot on Telegram directly.',
    },
    services: [
      {
        code: 'UNIT // 01',
        title: 'Telegram Automation & Admin Panel',
        price: 'Starting from 18M Toman',
        desc: '24/7 AI customer responses, automatic lead capture, and order tracking inside a custom Telegram panel without extra headcount.',
        points: [
          'Hybrid natural Persian/English voice & text replies 24/7',
          'Automatic lead logging with instant owner notifications',
          'Optional embedded Telegram Mini App storefront',
        ],
        prefill: 'Interested in Telegram Automation & Management Panel (starting from 18M Toman).',
      },
      {
        code: 'UNIT // 02',
        title: 'Cost Reduction & Workflow Automation',
        price: 'Up to 60% Time & Cost Savings',
        desc: 'Eliminate repetitive sales follow-ups, manual reporting, and fragmented tools with a streamlined automated backbone.',
        points: [
          'Deep operational audit & high-ROI automation roadmap',
          'Automated management dashboards without manual spreadsheets',
          'Fast rollout with hands-on onboarding for your staff',
        ],
        prefill: 'Interested in business process automation to cut costs and save team hours.',
      },
      {
        code: 'UNIT // 03',
        title: '3D Voice AI Agent & 24/7 Concierge',
        price: 'HooshAva 3D + Telegram Sync',
        desc: 'Interactive 3D talking AI face for your website and VIP customers that speaks live and routes qualified leads to Telegram.',
        points: [
          'Real-time Persian & English voice conversation in-browser',
          'Smart handoff into Telegram bot or booking form',
          'Custom brand voice, persona, and knowledge base',
        ],
        prefill: 'Interested in a custom 3D talking voice AI assistant like HooshAva for our website.',
      },
      {
        code: 'UNIT // 04',
        title: 'Content Studio, Videography & AI Academy',
        price: 'Production + Practical Team Training',
        desc: 'Industrial & commercial video production, AI-assisted content pipelines, and practical workshops for managers and teams.',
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
let activeUnitIndex = -1;

const canvas = document.getElementById('webgl-canvas');
const hudDepth = document.getElementById('hud-depth');
const hudProgressFill = document.getElementById('hud-progress-fill');
const hudCoords = document.getElementById('hud-coords');
const hudActCode = document.getElementById('hud-act-code');
const chapterBtns = Array.from(document.querySelectorAll('.hud-chapter-btn'));

const soundToggle = document.getElementById('sound-toggle');
const soundLabel = document.getElementById('sound-label');
const langToggle = document.getElementById('lang-toggle');
const heroExploreBtn = document.getElementById('hero-explore-btn');
const monolithSelector = document.getElementById('monolith-selector');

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

// Initialize 3D Scene
const sceneApi = createHooshYar3DScene(canvas, {
  onSelectMonolith(index) {
    openServiceDrawer(index, true);
  },
  onTelemetry({ scroll, x, y }) {
    const meters = String(Math.round(scroll * 320)).padStart(3, '0');
    if (hudDepth) hudDepth.textContent = `${meters}M`;
    if (hudProgressFill) hudProgressFill.style.width = `${Math.max(4, Math.round(scroll * 100))}%`;
    if (hudCoords) {
      const fx = (x * 45).toFixed(1).padStart(4, ' ');
      const fy = (y * 45).toFixed(1).padStart(4, ' ');
      hudCoords.textContent = `X:${fx} / Y:${fy}`;
    }

    const act = scroll < 0.25 ? 1 : scroll < 0.68 ? 2 : 3;
    if (hudActCode) hudActCode.textContent = `ACT // 0${act}`;

    chapterBtns.forEach((btn, i) => {
      btn.classList.toggle('is-active', i + 1 === act);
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
  heroExploreBtn.addEventListener('click', () => scrollToFraction(0.36));
}

// Render 4 Service Monolith Selector Buttons
function renderMonolithList() {
  const services = COPY[currentLang].services;
  monolithSelector.innerHTML = '';

  services.forEach((svc, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `monolith-item-btn${idx === activeUnitIndex ? ' is-selected' : ''}`;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', idx === activeUnitIndex ? 'true' : 'false');

    const left = document.createElement('div');
    const titleEl = document.createElement('strong');
    titleEl.textContent = svc.title;
    const priceEl = document.createElement('small');
    priceEl.textContent = svc.price;
    left.appendChild(titleEl);
    left.appendChild(priceEl);

    const codeEl = document.createElement('span');
    codeEl.className = 'hud-mono';
    codeEl.style.fontSize = '0.68rem';
    codeEl.style.opacity = '0.72';
    codeEl.textContent = `0${idx + 1}`;

    btn.appendChild(left);
    btn.appendChild(codeEl);

    btn.addEventListener('click', () => {
      openServiceDrawer(idx, false);
      sceneApi.focusMonolith(idx);
    });

    monolithSelector.appendChild(btn);
  });
}

function openServiceDrawer(idx, fromCanvas) {
  const services = COPY[currentLang].services;
  const svc = services[idx];
  if (!svc) return;

  activeUnitIndex = idx;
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
  renderMonolithList();

  if (!fromCanvas) {
    // Smoothly align camera near the chosen monolith if user is outside Act 02
    const targetFrac = 0.34 + idx * 0.1;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const currentFrac = window.scrollY / maxScroll;
    if (Math.abs(currentFrac - targetFrac) > 0.16) {
      scrollToFraction(targetFrac);
    }
  }
}

function closeServiceDrawer() {
  drawer.hidden = true;
  activeUnitIndex = -1;
  sceneApi.focusMonolith(-1);
  renderMonolithList();
}

drawerClose.addEventListener('click', closeServiceDrawer);

drawerBookBtn.addEventListener('click', () => {
  const svc = COPY[currentLang].services[activeUnitIndex];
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
  renderMonolithList();

  if (activeUnitIndex >= 0 && !drawer.hidden) {
    openServiceDrawer(activeUnitIndex, true);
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
    source: 'hooshyar-3d-v2',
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

// Initial render
applyLanguage('fa');
