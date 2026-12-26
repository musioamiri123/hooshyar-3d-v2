import { createHooshYar3DScene, FLOOR_SCENES } from './tower-scene3d.js';

const WORKER_BASE_URL = 'https://hooshyar-telegram-bot.mostafahz1392.workers.dev';
const WORKER_API_URL = `${WORKER_BASE_URL}/api/consultation`;
const BG_MUSIC_SRC = './assets/lofi-background.mp3';
const LANG_STORAGE_KEY = 'b2b_landing_lang';

const FLOOR_META = [
  { id: 'floor-0', code: '00' },
  { id: 'floor-1', code: '01' },
  { id: 'floor-2', code: '02' },
  { id: 'floor-3', code: '03' },
  { id: 'floor-4', code: '04' },
  { id: 'floor-5', code: '05' },
];

const COPY = {
  fa: {
    meta: {
      title: 'هوش‌یار سازمانی | راهکارهای هوش مصنوعی و اتوماسیون برای کسب‌وکارها',
      description:
        'هوش‌یار سازمانی (مصطفی امیری): دستیار هوشمند تلگرام از ۱۸ میلیون تومان، خودکارسازی فرآیندهای کسب‌وکار، دستیار صوتی سه‌بعدی هوش‌آوا، استودیو محتوا و آموزش عملی هوش مصنوعی.',
    },
    a11y: {
      skip: 'رفتن به محتوای اصلی',
      canvasLabel: 'نمای سه‌بعدی برج هوشمند هوش‌یار سازمانی',
      soundOff: 'پخش صدای پس‌زمینه (اختیاری)',
      soundOn: 'قطع صدای پس‌زمینه',
      menuOpen: 'باز کردن منو',
      menuClose: 'بستن منو',
      close: 'بستن',
    },
    brand: 'هوش‌یار سازمانی',
    nav: {
      home: 'خانه',
      solutions: 'خدمات',
      cases: 'نمونه‌کارها',
      pricing: 'تعرفه‌ها',
      journal: 'مجله',
      consultation: 'مشاوره',
      liveShortcut: 'تست زنده هوش‌آوا',
      allServices: 'صفحه تفصیلی خدمات',
    },
    mobileMenu: {
      pages: 'بخش‌های سایت',
      floors: 'دسترسی سریع به طبقات خدمات',
      telegram: 'گفت‌وگو با ربات تلگرام @hoshyar_helpbot',
    },
    hero: {
      kicker: 'هوش‌یار سازمانی · راهکارهای سازمانی هوش مصنوعی',
      titleLines: ['کارهای تکراری را به', 'هوش مصنوعی بسپارید.'],
      lead: 'از پاسخ‌گویی به مشتریان و مدیریت سفارش‌ها تا تولید محتوا و آموزش تیم؛ راهکارهای هوش مصنوعی متناسب با کسب‌وکار شما.',
      primaryCta: 'مشاهده خدمات',
      secondaryCta: 'تست زنده هوش‌آوا',
      scrollCue: 'ورود به طبقات خدمات',
    },
    floor5: {
      kicker: 'طبقه ۰۵ · شروع همکاری',
      title: 'از کجا شروع کنیم؟',
      lead: 'در یک جلسه رایگان بررسی می‌کنیم کدام بخش کسب‌وکارتان به اتوماسیون نیاز دارد.',
      p1Title: 'دستیار واقعی تلگرام',
      p1Desc: 'قبل از همکاری، ربات فعال @hoshyar_helpbot را امتحان کنید.',
      p2Title: 'شروع شفاف خدمات',
      p2Desc: 'راه‌اندازی دستیار و پنل مدیریتی تلگرام از ۱۸ میلیون تومان.',
      p3Title: 'تست زنده هوش‌آوا',
      p3Desc: 'دستیار صوتی سه‌بعدی را همین الان در مرورگر تجربه کنید.',
      cta: 'دریافت مشاوره رایگان',
      tgCta: 'آزمایش ربات @hoshyar_helpbot',
    },
    footer: {
      contactPage: 'صفحه تماس',
      classic: 'نمای کلاسیک',
      copy: 'هوش‌یار سازمانی — مصطفی امیری',
    },
    videoUi: {
      slotReadyBadge: 'جایگاه آماده ویدیو (۲۰ تا ۴۵ ثانیه)',
      slotReadyNote:
        'فایل ویدیوی کوتاه معرفی این خدمت پس از ضبط در این جایگاه نمایش داده می‌شود (بدون پخش خودکار صدا). تا آن زمان می‌توانید نمونه واقعی و زنده را بررسی کنید.',
      consultBtn: 'درخواست مشاوره رایگان',
    },
    modal: {
      kicker: 'مشاوره رایگان کسب‌وکار',
      title: 'دریافت مشاوره رایگان',
      sub: 'درخواست شما مستقیم به پنل مدیریتی تلگرام مصطفی امیری ارسال می‌شود و ظرف یک روز کاری پاسخ می‌دهیم.',
      name: 'نام و نام خانوادگی',
      namePh: 'مثلاً: علی رضایی',
      company: 'نام شرکت یا کسب‌وکار',
      companyPh: 'مثلاً: گروه تولیدی سپهر',
      size: 'اندازه تیم',
      sizeOptions: [
        { value: '1-15', label: '۱ تا ۱۵ نفر' },
        { value: '16-50', label: '۱۶ تا ۵۰ نفر' },
        { value: '51-150', label: '۵۱ تا ۱۵۰ نفر' },
        { value: '151-500', label: 'بیش از ۱۵۰ نفر' },
      ],
      contact: 'شماره تماس یا ایمیل',
      contactPh: '09123456789',
      challenge: 'کدام بخش کسب‌وکارتان اولویت دارد؟',
      challengePh: 'مثلاً: راه‌اندازی دستیار هوشمند تلگرام برای پاسخ به مشتریان و ثبت سفارش...',
      submit: 'ارسال درخواست مشاوره رایگان',
      sending: 'در حال ارسال درخواست به پنل مدیریت...',
      ok: 'درخواست شما با کد پیگیری {ref} ثبت شد. به‌زودی با شما تماس می‌گیریم.',
      errRequired: 'لطفاً نام، نام شرکت، شماره تماس یا ایمیل معتبر و توضیح کوتاه (حداقل ۱۰ کاراکتر) را وارد کنید.',
      errNet: 'خطا در اتصال؛ لطفاً پیام خود را مستقیم در ربات @hoshyar_helpbot ارسال کنید.',
    },
    stations: {
      1: {
        num: '01',
        floorLabel: 'طبقه ۰۱',
        shortTitle: 'دستیار هوشمند تلگرام',
        shortSub: 'پاسخ به مشتری، ثبت سفارش و گزارش مدیریتی',
        title: 'دستیار هوشمند تلگرام',
        summary: 'پاسخ به مشتری، ثبت سفارش و گزارش برای مدیر؛ همه در تلگرام.',
        priceTag: 'شروع از ۱۸ میلیون تومان',
        benefits: [
          'پاسخ‌گویی ۲۴ ساعته صوتی و متنی به پرسش‌های مشتریان',
          'ثبت خودکار سفارش و سرنخ همراه با پنل مدیریتی در تلگرام',
          'امکان اتصال مینی‌اپلیکیشن اختصاصی برای نمایش خدمات و کاتالوگ',
        ],
        primaryAction: { type: 'consult', label: 'درخواست مشاوره و دمو' },
        detailLink: { href: './service.html?id=ai-management', label: 'جزئیات خدمت' },
        prefill: 'درخواست اطلاعات بیشتر درباره دستیار هوشمند و پنل مدیریتی تلگرام (شروع از ۱۸ میلیون تومان).',
        video: {
          duration: '0:35',
          title: 'پیش‌نمایش عملکرد دستیار تلگرام',
          subtitle: 'نمایش کوتاه پاسخ به مشتری، ثبت سفارش و ارسال گزارش به مدیر',
          poster: './assets/scenes/fl01-agents.webp',
          videoSrc: '',
          proofTag: 'نمونه واقعی و فعال',
          proofText:
            'دستیار واقعی هوش‌یار سازمانی هم‌اکنون در تلگرام فعال است. می‌توانید پرسش متنی یا صوتی بفرستید و نحوه ثبت درخواست و پاسخ‌گویی را مستقیماً بسنجید.',
          primaryLinkLabel: 'آزمایش زنده ربات @hoshyar_helpbot',
          primaryLinkHref: 'https://t.me/hoshyar_helpbot',
          external: true,
        },
      },
      2: {
        num: '02',
        floorLabel: 'طبقه ۰۲',
        shortTitle: 'خودکارسازی کسب‌وکار',
        shortSub: 'کارهای تکراری، پیگیری سفارش و گزارش‌ها',
        title: 'خودکارسازی کسب‌وکار',
        summary: 'کارهای تکراری، پیگیری سفارش‌ها و گزارش‌ها را خودکار کنید.',
        priceTag: '',
        benefits: [
          'اتصال فروش، انبار و پیگیری سفارش‌ها بدون ثبت دستی تکراری',
          'ارسال منظم گزارش‌های خلاصه برای مدیران در تلگرام یا ایمیل',
          'طراحی جریان کار روی ابزارهای فعلی بدون توقف عملیات روزانه',
        ],
        primaryAction: { type: 'consult', label: 'بررسی فرآیندهای کسب‌وکار' },
        detailLink: { href: './service.html?id=automation', label: 'جزئیات خدمت' },
        prefill: 'درخواست بررسی و خودکارسازی کارهای تکراری، پیگیری سفارش‌ها و گزارش‌گیری.',
        video: {
          duration: '0:30',
          title: 'پیش‌نمایش گردش کار خودکار',
          subtitle: 'مسیر اتصال سفارش، پیگیری و گزارش مدیریتی بدون دخالت دستی',
          poster: './assets/scenes/fl02-robotics.webp',
          videoSrc: '',
          proofTag: 'نمونه معماری جریان کار',
          proofText:
            'در این مسیر، فرم یا پیام مشتری ثبت می‌شود، وضعیت پیگیری برای تیم مشخص می‌گردد و گزارش تجمیعی به مدیر ارسال می‌شود. سناریوهای نمونه در صفحه نمونه‌کارها قابل بررسی است.',
          primaryLinkLabel: 'مشاهده سناریوها در صفحه نمونه‌کارها',
          primaryLinkHref: './cases.html',
          external: false,
        },
      },
      3: {
        num: '03',
        floorLabel: 'طبقه ۰۳',
        shortTitle: 'هوش‌آوا',
        shortSub: 'دستیار صوتی سه‌بعدی روی وب‌سایت',
        title: 'هوش‌آوا',
        summary: 'دستیار صوتی سه‌بعدی که با مشتریان سایت شما گفت‌وگو می‌کند.',
        priceTag: '',
        benefits: [
          'گفت‌وگوی صوتی زنده به زبان فارسی و انگلیسی مستقیم در مرورگر',
          'پاسخ به پرسش‌های بازدیدکنندگان و هدایت آن‌ها به تلگرام یا فرم مشاوره',
          'شخصی‌سازی کامل بر اساس هویت برند و دانش محصولات شما',
        ],
        primaryAction: { type: 'link', href: './live-demo.html', label: 'تست زنده هوش‌آوا' },
        detailLink: { type: 'consult', label: 'درخواست نسخه اختصاصی' },
        prefill: 'علاقه‌مند به پیاده‌سازی دستیار صوتی سه‌بعدی هوش‌آوا روی وب‌سایت کسب‌وکار هستم.',
        video: {
          duration: '0:25',
          title: 'پیش‌نمایش گفت‌وگو با هوش‌آوا',
          subtitle: 'تعامل صوتی زنده با رابط سه‌بعدی در وب‌سایت',
          poster: './assets/scenes/fl03-voice.webp',
          videoSrc: '',
          proofTag: 'دموی تعاملی آماده تست',
          proofText:
            'نسخه واقعی و تعاملی هوش‌آوا همین الان روی سایت در دسترس است. می‌توانید بدون نصب برنامه با آن گفت‌وگو کنید و کیفیت پاسخ‌گویی صوتی را ببینید.',
          primaryLinkLabel: 'ورود به صفحه تست زنده هوش‌آوا',
          primaryLinkHref: './live-demo.html',
          external: false,
        },
      },
      4: {
        num: '04',
        floorLabel: 'طبقه ۰۴',
        shortTitle: 'استودیو و آموزش',
        shortSub: 'ویدیوهای تبلیغاتی و آموزش عملی تیم',
        title: 'استودیو و آموزش هوش مصنوعی',
        summary: 'تولید ویدیوهای تبلیغاتی و آموزش عملی هوش مصنوعی به تیم شما.',
        priceTag: '',
        benefits: [
          'تولید ویدیوهای تبلیغاتی، معرفی محصول و محتوای منظم برای شبکه‌ها',
          'کارگاه‌های عملی و پروژه‌محور هوش مصنوعی ویژه مدیران و پرسنل',
          'تدوین دستورالعمل کاربردی برای به‌کارگیری روزمره AI در واحدهای سازمان',
        ],
        primaryAction: { type: 'consult', label: 'درخواست مشاوره استودیو و آموزش' },
        detailLink: { href: './service.html?id=content-studio', label: 'جزئیات خدمت' },
        prefill: 'درخواست مشاوره برای تولید ویدیوهای تبلیغاتی یا آموزش عملی هوش مصنوعی به تیم.',
        video: {
          duration: '0:40',
          title: 'پیش‌نمایش استودیو و آموزش عملی',
          subtitle: 'نمونه تولید محتوای ویدیویی و مسیر آموزش کاربردی تیم‌ها',
          poster: './assets/scenes/fl04-studio.webp',
          videoSrc: '',
          proofTag: 'نمونه‌های منتشرشده واقعی',
          proofText:
            'ویدیوها و آموزش‌های عملی مصطفی امیری به‌صورت مستمر در کانال یوتیوب و اینستاگرام منتشر می‌شوند و مبنای استاندارد اجرایی پروژه‌های استودیو هستند.',
          primaryLinkLabel: 'مشاهده ویدیوها در یوتیوب',
          primaryLinkHref: 'https://www.youtube.com/@mostafa.amirii',
          external: true,
        },
      },
    },
  },

  en: {
    meta: {
      title: 'HooshYar AI | Practical AI Automation & Solutions for Business',
      description:
        'HooshYar AI by Mostafa Amiri: Intelligent Telegram Assistants, Business Workflow Automation, HooshAva 3D AI Voice Assistant, AI Creative Studio and practical team training.',
    },
    a11y: {
      skip: 'Skip to main content',
      canvasLabel: 'Interactive 3D architectural view of HooshYar AI',
      soundOff: 'Enable ambient sound (optional)',
      soundOn: 'Mute ambient sound',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      close: 'Close',
    },
    brand: 'HooshYar AI',
    nav: {
      home: 'Home',
      solutions: 'Solutions',
      cases: 'Case Studies',
      pricing: 'Pricing',
      journal: 'Journal',
      consultation: 'Free Consultation',
      liveShortcut: 'Try HooshAva Live',
      allServices: 'All Solutions',
    },
    mobileMenu: {
      pages: 'Navigation',
      floors: 'Jump to a Floor',
      telegram: 'Try Telegram Bot @hoshyar_helpbot',
    },
    hero: {
      kicker: 'HooshYar AI · Enterprise & SMB Solutions',
      titleLines: ['Put AI to Work', 'for Your Business.'],
      lead: 'From customer support and workflow automation to content production and team training, we build AI solutions around your business.',
      primaryCta: 'Explore Our Solutions',
      secondaryCta: 'Try HooshAva Live',
      scrollCue: 'Explore floors',
    },
    floor5: {
      kicker: 'Floor 05 · Next Steps',
      title: "Let's Build Your Next Workflow",
      lead: 'Discover where AI can make the biggest difference in your business.',
      p1Title: 'Live Telegram Assistant',
      p1Desc: 'Test @hoshyar_helpbot directly to evaluate response quality first-hand.',
      p2Title: 'Interactive 3D Voice',
      p2Desc: 'Try HooshAva live in your browser before scoping your deployment.',
      p3Title: 'Scoped Around Reality',
      p3Desc: 'Transparent deliverables tailored to your tools, channels and team.',
      cta: 'Book a Free Consultation',
      tgCta: 'Test @hoshyar_helpbot',
    },
    footer: {
      contactPage: 'Contact',
      classic: 'Classic View',
      copy: 'HooshYar AI — Founded by Mostafa Amiri',
    },
    videoUi: {
      slotReadyBadge: '20–45s Walkthrough Slot Ready',
      slotReadyNote:
        'A short product walkthrough clip will play here on click (never autoplaying sound). In the meantime, explore the live working system below.',
      consultBtn: 'Book a Free Consultation',
    },
    modal: {
      kicker: 'Free Strategy Session',
      title: 'Book a Free Consultation',
      sub: 'Your enquiry goes directly to Mostafa Amiri’s Telegram management desk. We respond within one business day.',
      name: 'Your Name',
      namePh: 'e.g., Daniel Carter',
      company: 'Company Name',
      companyPh: 'e.g., Northline Manufacturing',
      size: 'Team Size',
      sizeOptions: [
        { value: '1-15', label: '1 – 15 people' },
        { value: '16-50', label: '16 – 50 people' },
        { value: '51-150', label: '51 – 150 people' },
        { value: '151-500', label: '150+ people' },
      ],
      contact: 'Phone or Email',
      contactPh: 'name@company.com',
      challenge: 'Which workflow or channel should we focus on?',
      challengePh: 'e.g., Automating customer enquiries and order summaries in Telegram...',
      submit: 'Request Free Consultation',
      sending: 'Sending to management desk...',
      ok: 'Your request has been logged (Ref: {ref}). We will follow up shortly.',
      errRequired: 'Please enter your name, company, valid phone or email, and a brief note (10+ characters).',
      errNet: 'Unable to reach the server right now. Please message @hoshyar_helpbot on Telegram directly.',
    },
    stations: {
      1: {
        num: '01',
        floorLabel: 'Floor 01',
        shortTitle: 'Telegram Assistant',
        shortSub: 'Enquiries, orders and manager updates',
        title: 'Intelligent Telegram Assistant',
        summary: 'Handle customer enquiries, manage orders and keep your team informed in one place.',
        priceTag: 'Custom scope · Domestic Iran packages from 18M Toman',
        benefits: [
          '24/7 voice and text customer responses trained on your catalog',
          'Structured order capture and instant reporting inside Telegram',
          'Optional Telegram Mini App for clean service discovery',
        ],
        primaryAction: { type: 'consult', label: 'Request a Walkthrough' },
        detailLink: { href: './service.html?id=ai-management', label: 'View details' },
        prefill: 'Interested in an Intelligent Telegram Assistant and management workflow.',
        video: {
          duration: '0:35',
          title: 'Telegram Assistant Walkthrough',
          subtitle: 'Short clip covering customer replies, order capture and manager updates',
          poster: './assets/scenes/fl01-agents.webp',
          videoSrc: '',
          proofTag: 'Live Production System',
          proofText:
            'Our live Telegram assistant @hoshyar_helpbot is running today. Send a text or voice message to test conversational quality and lead handoff directly.',
          primaryLinkLabel: 'Test @hoshyar_helpbot Live',
          primaryLinkHref: 'https://t.me/hoshyar_helpbot',
          external: true,
        },
      },
      2: {
        num: '02',
        floorLabel: 'Floor 02',
        shortTitle: 'Business Automation',
        shortSub: 'Repetitive tasks, tracking and reports',
        title: 'Business Automation',
        summary: 'Automate repetitive tasks, order tracking and business reporting.',
        priceTag: '',
        benefits: [
          'Connect orders, stock and customer follow-ups without manual copy-paste',
          'Automated daily and weekly executive summaries delivered on schedule',
          'Designed around your existing tools so operations stay uninterrupted',
        ],
        primaryAction: { type: 'consult', label: 'Audit Your Workflows' },
        detailLink: { href: './service.html?id=automation', label: 'View details' },
        prefill: 'Interested in automating repetitive tasks, order tracking and business reporting.',
        video: {
          duration: '0:30',
          title: 'Workflow Automation Overview',
          subtitle: 'How enquiries, order tracking and executive summaries connect automatically',
          poster: './assets/scenes/fl02-robotics.webp',
          videoSrc: '',
          proofTag: 'Workflow Architecture',
          proofText:
            'See illustrative before-and-after operational scenarios and explore how routine handoffs move from scattered messages to structured reports.',
          primaryLinkLabel: 'Explore Case Studies',
          primaryLinkHref: './cases.html',
          external: false,
        },
      },
      3: {
        num: '03',
        floorLabel: 'Floor 03',
        shortTitle: 'HooshAva Voice AI',
        shortSub: 'Interactive 3D website voice assistant',
        title: 'HooshAva — AI Voice Assistant',
        summary: 'Give your website an interactive 3D voice assistant that speaks with your customers.',
        priceTag: '',
        benefits: [
          'Real-time voice conversations in English and Persian inside the browser',
          'Answers product questions and routes enquiries straight to Telegram or CRM',
          'Tailored to your brand voice, visual identity and service knowledge',
        ],
        primaryAction: { type: 'link', href: './live-demo.html', label: 'Try HooshAva Live' },
        detailLink: { type: 'consult', label: 'Request custom setup' },
        prefill: 'Interested in deploying HooshAva 3D AI Voice Assistant on our website.',
        video: {
          duration: '0:25',
          title: 'HooshAva Voice Preview',
          subtitle: 'Interactive 3D voice conversation running directly in the browser',
          poster: './assets/scenes/fl03-voice.webp',
          videoSrc: '',
          proofTag: 'Live Interactive Demo',
          proofText:
            'HooshAva is live on this website right now. Launch the interactive demo to test real-time voice dialogue and Telegram routing yourself.',
          primaryLinkLabel: 'Launch HooshAva Live Demo',
          primaryLinkHref: './live-demo.html',
          external: false,
        },
      },
      4: {
        num: '04',
        floorLabel: 'Floor 04',
        shortTitle: 'Studio & Training',
        shortSub: 'Promotional videos and team workshops',
        title: 'AI Creative Studio & Training',
        summary: 'Create promotional videos and equip your team with practical AI skills.',
        priceTag: '',
        benefits: [
          'Promotional product videos and consistent AI-assisted campaign visuals',
          'Practical, role-specific AI workshops for leadership, sales and operations',
          'Clear internal playbooks so teams apply AI confidently every day',
        ],
        primaryAction: { type: 'consult', label: 'Discuss Studio & Training' },
        detailLink: { href: './service.html?id=content-studio', label: 'View details' },
        prefill: 'Interested in AI Creative Studio video production or practical team training.',
        video: {
          duration: '0:40',
          title: 'Creative Studio & Team Training',
          subtitle: 'Promotional video workflow and hands-on corporate training format',
          poster: './assets/scenes/fl04-studio.webp',
          videoSrc: '',
          proofTag: 'Published Media Portfolio',
          proofText:
            'Explore real published video production and practical AI walkthroughs on Mostafa Amiri’s YouTube channel to see our production standard.',
          primaryLinkLabel: 'Watch on YouTube',
          primaryLinkHref: 'https://www.youtube.com/@mostafa.amirii',
          external: true,
        },
      },
    },
  },
};

// Lightweight Privacy-Friendly Visit Tracking (skipped on localhost)
(function trackVisit() {
  const host = window.location.hostname || '';
  if (host === 'localhost' || host === '127.0.0.1' || host === '') return;
  fetch(`${WORKER_BASE_URL}/api/track`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ page: 'home' }),
    keepalive: true,
  }).catch(() => {});
})();

function detectInitialLang() {
  try {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('lang');
    if (q === 'en' || q === 'fa') return q;
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'fa') return saved;
  } catch {}
  return 'fa';
}

let currentLang = detectInitialLang();
let currentFloorIndex = 0;
let soundOn = false;
let isWebglFallback = false;
let activeMediaFloor = 1;

const canvas = document.getElementById('webgl-canvas');
const fallbackImg = document.getElementById('fallback-img');
const railBeam = document.getElementById('rail-beam');
const railButtonsWrap = document.getElementById('rail-buttons');
const scrollHint = document.getElementById('scroll-hint');
const heroTitleEl = document.getElementById('hero-title');
const heroDirectory = document.getElementById('hero-directory');
const solutionsMenuList = document.getElementById('solutions-menu-list');
const solutionsTrigger = document.getElementById('solutions-trigger');
const solutionsMenu = document.getElementById('solutions-menu');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileDrawer = document.getElementById('mobile-drawer');
const mobileFloorJumps = document.getElementById('mobile-floor-jumps');
const mobileConsultBtn = document.getElementById('mobile-consult-btn');

const soundToggle = document.getElementById('sound-toggle');
const langBtns = Array.from(document.querySelectorAll('.lang-btn[data-lang]'));
const heroExploreBtn = document.getElementById('hero-explore-btn');

const mediaModal = document.getElementById('media-modal');
const mediaModalClose = document.getElementById('media-modal-close');
const mediaModalFloor = document.getElementById('media-modal-floor');
const mediaModalDuration = document.getElementById('media-modal-duration');
const mediaModalTitle = document.getElementById('media-modal-title');
const mediaModalDesc = document.getElementById('media-modal-desc');
const mediaStage = document.getElementById('media-stage');
const mediaProofTag = document.getElementById('media-proof-tag');
const mediaProofText = document.getElementById('media-proof-text');
const mediaPrimaryLink = document.getElementById('media-primary-link');
const mediaConsultBtn = document.getElementById('media-consult-btn');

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

function closeSolutionsMenu() {
  if (!solutionsMenu || !solutionsTrigger) return;
  solutionsMenu.hidden = true;
  solutionsTrigger.setAttribute('aria-expanded', 'false');
}

function closeMobileDrawer() {
  if (!mobileDrawer || !mobileMenuBtn) return;
  mobileDrawer.hidden = true;
  mobileMenuBtn.setAttribute('aria-expanded', 'false');
  mobileMenuBtn.setAttribute('aria-label', COPY[currentLang].a11y.menuOpen);
}

function jumpToFloor(floorIdx) {
  const meta = FLOOR_META[floorIdx];
  if (!meta) return;
  closeSolutionsMenu();
  closeMobileDrawer();
  const el = document.getElementById(meta.id);
  if (el) {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
  }
}

// Build Desktop Elevator Rail Buttons
const railButtons = [];
FLOOR_META.forEach((fl, idx) => {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = `rail-btn${idx === 0 ? ' is-active' : ''}`;
  btn.textContent = fl.code;
  btn.dataset.floorIdx = String(idx);
  btn.addEventListener('click', () => jumpToFloor(idx));
  railButtonsWrap.appendChild(btn);
  railButtons.push(btn);
});

function updateFallbackBackdrop(floorIdx) {
  if (!isWebglFallback || !fallbackImg) return;
  const target = FLOOR_SCENES[floorIdx]?.file || FLOOR_SCENES[0].file;
  if (fallbackImg.getAttribute('src') !== target) {
    fallbackImg.setAttribute('src', target);
  }
}

// Initialize 3D WebGL Engine with Graceful Fallback
const sceneApi = createHooshYar3DScene(canvas, {
  onFallback() {
    isWebglFallback = true;
    document.body.classList.add('webgl-fallback');
    updateFallbackBackdrop(currentFloorIndex);
  },
  onSelectFloor(floorIdx) {
    if (floorIdx >= 1 && floorIdx <= 4) {
      openMediaModal(floorIdx);
    }
  },
  onTelemetry({ scroll, floorIndex }) {
    currentFloorIndex = floorIndex;
    if (railBeam) {
      railBeam.style.height = `${Math.max(14, Math.round(scroll * 100))}%`;
    }
    if (scrollHint) {
      scrollHint.classList.toggle('is-hidden', scroll > 0.04);
    }
    railButtons.forEach((b, i) => {
      const active = i === floorIndex;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-current', active ? 'step' : 'false');
    });
    updateFallbackBackdrop(floorIndex);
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

// Delegate all [data-floor-jump] clicks cleanly
document.addEventListener('click', (e) => {
  const target = e.target instanceof Element ? e.target.closest('[data-floor-jump]') : null;
  if (target) {
    e.preventDefault();
    const idx = parseInt(target.getAttribute('data-floor-jump') || '0', 10);
    jumpToFloor(idx);
    return;
  }

  // Close Solutions popover when clicking outside
  if (solutionsMenu && !solutionsMenu.hidden) {
    const inside = e.target instanceof Element && e.target.closest('#solutions-dropdown');
    if (!inside) closeSolutionsMenu();
  }
});

if (solutionsTrigger) {
  solutionsTrigger.addEventListener('click', () => {
    const nextOpen = solutionsMenu.hidden;
    solutionsMenu.hidden = !nextOpen;
    solutionsTrigger.setAttribute('aria-expanded', String(nextOpen));
  });
}

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', () => {
    const nextOpen = mobileDrawer.hidden;
    mobileDrawer.hidden = !nextOpen;
    mobileMenuBtn.setAttribute('aria-expanded', String(nextOpen));
    mobileMenuBtn.setAttribute(
      'aria-label',
      nextOpen ? COPY[currentLang].a11y.menuClose : COPY[currentLang].a11y.menuOpen
    );
  });
}

if (heroExploreBtn) {
  heroExploreBtn.addEventListener('click', () => jumpToFloor(1));
}

// ==========================================================================
// Strictly User-Opt-In Ambient Sound (ZERO autoplay / scroll-unlock!)
// ==========================================================================
let bgMusic = null;

function updateSoundUI() {
  if (!soundToggle) return;
  soundToggle.setAttribute('aria-pressed', String(soundOn));
  const label = soundOn ? COPY[currentLang].a11y.soundOn : COPY[currentLang].a11y.soundOff;
  soundToggle.setAttribute('aria-label', label);
  soundToggle.title = label;
}

if (soundToggle) {
  soundToggle.addEventListener('click', () => {
    if (!bgMusic) {
      bgMusic = new Audio(BG_MUSIC_SRC);
      bgMusic.loop = true;
      bgMusic.preload = 'none';
      bgMusic.volume = 0.24;
    }
    if (soundOn) {
      bgMusic.pause();
      soundOn = false;
      updateSoundUI();
    } else {
      const p = bgMusic.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          soundOn = true;
          updateSoundUI();
        }).catch(() => {
          soundOn = false;
          updateSoundUI();
        });
      } else {
        soundOn = true;
        updateSoundUI();
      }
    }
  });
}

// ==========================================================================
// Render Bilingual Floor Cards, Directory & Solutions Menus
// ==========================================================================
function renderHeroHeadline(dict) {
  if (!heroTitleEl) return;
  heroTitleEl.innerHTML = '';
  dict.hero.titleLines.forEach((line, idx) => {
    heroTitleEl.appendChild(document.createTextNode(line));
    if (idx < dict.hero.titleLines.length - 1) {
      heroTitleEl.appendChild(document.createElement('br'));
    }
  });
}

function renderNavigationLists(dict) {
  const floors = [1, 2, 3, 4];

  if (heroDirectory) {
    heroDirectory.innerHTML = floors
      .map((idx) => {
        const st = dict.stations[idx];
        return `
          <button type="button" class="dir-chip" data-floor-jump="${idx}">
            <span class="mono-num">${st.num}</span>
            <span>${st.shortTitle}</span>
          </button>
        `;
      })
      .join('');
  }

  if (solutionsMenuList) {
    solutionsMenuList.innerHTML = floors
      .map((idx) => {
        const st = dict.stations[idx];
        return `
          <button type="button" class="popover-item" data-floor-jump="${idx}">
            <span class="mono-num">${st.num}</span>
            <span class="popover-item-copy">
              <strong>${st.title}</strong>
              <small>${st.shortSub}</small>
            </span>
          </button>
        `;
      })
      .join('');
  }

  if (mobileFloorJumps) {
    mobileFloorJumps.innerHTML = floors
      .map((idx) => {
        const st = dict.stations[idx];
        return `
          <button type="button" class="mobile-floor-btn" data-floor-jump="${idx}">
            <span class="mono-num">${st.num}</span>
            <span>${st.title}</span>
          </button>
        `;
      })
      .join('');
  }

  // Update desktop elevator rail button accessible titles
  railButtons.forEach((btn, idx) => {
    if (idx === 0) btn.title = dict.nav.home;
    else if (idx === 5) btn.title = dict.floor5.title;
    else if (dict.stations[idx]) btn.title = dict.stations[idx].title;
    btn.setAttribute('aria-label', btn.title);
  });
}

function renderStationCards(dict) {
  document.querySelectorAll('[data-station-card]').forEach((card) => {
    const idx = parseInt(card.getAttribute('data-station-card'), 10);
    const st = dict.stations[idx];
    if (!st) return;

    card.innerHTML = '';

    // Kicker
    const kicker = document.createElement('div');
    kicker.className = 'floor-kicker';
    kicker.innerHTML = `<span class="mono-num">${st.num}</span><span class="kicker-rule" aria-hidden="true"></span><span>${st.floorLabel}</span>`;
    card.appendChild(kicker);

    // Heading
    const h2 = document.createElement('h2');
    h2.className = 'floor-title';
    h2.textContent = st.title;
    card.appendChild(h2);

    // One-line executive summary
    const summary = document.createElement('p');
    summary.className = 'floor-summary';
    summary.textContent = st.summary;
    card.appendChild(summary);

    // Optional real price callout (kept strictly on Floor 01)
    if (st.priceTag) {
      const priceEl = document.createElement('p');
      priceEl.className = 'floor-price-tag';
      priceEl.textContent = st.priceTag;
      card.appendChild(priceEl);
    }

    // Max 3 tangible benefits
    const ul = document.createElement('ul');
    ul.className = 'floor-benefits';
    st.benefits.slice(0, 3).forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      ul.appendChild(li);
    });
    card.appendChild(ul);

    // Per-Service 20–45s Short Video Demo Slot (Static poster + play button, no autoplay)
    if (st.video) {
      const videoBtn = document.createElement('button');
      videoBtn.type = 'button';
      videoBtn.className = 'video-slot-btn';
      videoBtn.setAttribute('data-video-floor', String(idx));
      videoBtn.innerHTML = `
        <span class="video-poster">
          <img src="${st.video.poster}" alt="${st.video.title}" loading="lazy" decoding="async" />
          <span class="video-play-badge" aria-hidden="true">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="7 4 20 12 7 20 7 4" />
            </svg>
          </span>
        </span>
        <span class="video-slot-meta">
          <span class="video-slot-top">
            <span class="video-slot-title">${st.video.title}</span>
            <span class="mono-num video-slot-duration">${st.video.duration}</span>
          </span>
          <span class="video-slot-sub">${st.video.subtitle}</span>
        </span>
      `;
      videoBtn.addEventListener('click', () => openMediaModal(idx));
      card.appendChild(videoBtn);
    }

    // Single Primary CTA + 1 Optional Details Link
    const actions = document.createElement('div');
    actions.className = 'action-row floor-actions';

    if (st.primaryAction.type === 'link') {
      const link = document.createElement('a');
      link.href = st.primaryAction.href;
      link.className = 'btn-primary';
      link.textContent = st.primaryAction.label;
      actions.appendChild(link);
    } else {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-primary';
      btn.textContent = st.primaryAction.label;
      btn.addEventListener('click', () => openConsultModal(st.prefill));
      actions.appendChild(btn);
    }

    if (st.detailLink) {
      if (st.detailLink.type === 'consult') {
        const secondaryBtn = document.createElement('button');
        secondaryBtn.type = 'button';
        secondaryBtn.className = 'text-link';
        secondaryBtn.textContent = st.detailLink.label;
        secondaryBtn.addEventListener('click', () => openConsultModal(st.prefill));
        actions.appendChild(secondaryBtn);
      } else {
        const detailsA = document.createElement('a');
        detailsA.href = st.detailLink.href;
        detailsA.className = 'text-link';
        detailsA.textContent = st.detailLink.label;
        actions.appendChild(detailsA);
      }
    }

    card.appendChild(actions);
  });
}

// ==========================================================================
// Video Demo / Walkthrough Modal (20–45s Slot, No Autoplay Sound)
// ==========================================================================
function openMediaModal(floorIdx) {
  const dict = COPY[currentLang];
  const st = dict.stations[floorIdx];
  if (!st || !st.video || !mediaModal) return;

  activeMediaFloor = floorIdx;
  sceneApi.focusFloor(floorIdx);

  mediaModalFloor.textContent = st.num;
  mediaModalDuration.textContent = st.video.duration;
  mediaModalTitle.textContent = st.video.title;
  mediaModalDesc.textContent = st.summary;

  mediaStage.innerHTML = '';
  if (st.video.videoSrc) {
    const vid = document.createElement('video');
    vid.controls = true;
    vid.playsInline = true;
    vid.preload = 'metadata';
    vid.poster = st.video.poster;
    const src = document.createElement('source');
    src.src = st.video.videoSrc;
    src.type = 'video/mp4';
    vid.appendChild(src);
    mediaStage.appendChild(vid);
  } else {
    const img = document.createElement('img');
    img.src = st.video.poster;
    img.alt = st.video.title;
    mediaStage.appendChild(img);

    const overlay = document.createElement('div');
    overlay.className = 'media-placeholder-overlay';
    overlay.innerHTML = `
      <span class="media-slot-badge">${dict.videoUi.slotReadyBadge} · ${st.video.duration}</span>
      <p>${dict.videoUi.slotReadyNote}</p>
    `;
    mediaStage.appendChild(overlay);
  }

  mediaProofTag.textContent = st.video.proofTag;
  mediaProofText.textContent = st.video.proofText;

  mediaPrimaryLink.textContent = st.video.primaryLinkLabel;
  mediaPrimaryLink.href = st.video.primaryLinkHref;
  if (st.video.external) {
    mediaPrimaryLink.target = '_blank';
    mediaPrimaryLink.rel = 'noopener noreferrer';
  } else {
    mediaPrimaryLink.removeAttribute('target');
    mediaPrimaryLink.removeAttribute('rel');
  }

  mediaConsultBtn.textContent = dict.videoUi.consultBtn;
  mediaModal.hidden = false;
  setTimeout(() => mediaModalClose && mediaModalClose.focus(), 30);
}

function closeMediaModal() {
  if (!mediaModal) return;
  const vid = mediaStage.querySelector('video');
  if (vid) vid.pause();
  mediaModal.hidden = true;
  sceneApi.focusFloor(-1);
}

if (mediaModalClose) mediaModalClose.addEventListener('click', closeMediaModal);
if (mediaModal) {
  mediaModal.addEventListener('click', (e) => {
    if (e.target === mediaModal) closeMediaModal();
  });
}
if (mediaConsultBtn) {
  mediaConsultBtn.addEventListener('click', () => {
    const st = COPY[currentLang].stations[activeMediaFloor];
    closeMediaModal();
    openConsultModal(st ? st.prefill : '');
  });
}

// ==========================================================================
// Bilingual FA <-> EN Switcher (Preserves Scroll Position & Full UI Sync)
// ==========================================================================
function applyLanguage(lang, preserveScroll = false) {
  // Capture exact active floor & vertical offset before layout/direction flips
  const anchorEl = preserveScroll ? document.getElementById(FLOOR_META[currentFloorIndex]?.id || 'floor-0') : null;
  const anchorOffset = anchorEl ? anchorEl.getBoundingClientRect().top : 0;

  currentLang = lang;
  const dir = lang === 'fa' ? 'rtl' : 'ltr';
  document.documentElement.lang = lang;
  document.documentElement.dir = dir;

  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {}

  const dict = COPY[lang];
  document.title = dict.meta.title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', dict.meta.description);

  if (canvas) canvas.setAttribute('aria-label', dict.a11y.canvasLabel);
  if (modalClose) modalClose.setAttribute('aria-label', dict.a11y.close);
  if (mediaModalClose) mediaModalClose.setAttribute('aria-label', dict.a11y.close);

  langBtns.forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const val = getNestedValue(dict, key);
    if (typeof val === 'string') {
      el.textContent = val;
    }
  });

  // Sync form placeholders, select options, and contact input direction
  if (fName) fName.placeholder = dict.modal.namePh;
  if (fCompany) fCompany.placeholder = dict.modal.companyPh;
  if (fContact) fContact.placeholder = dict.modal.contactPh;
  if (fChallenge) fChallenge.placeholder = dict.modal.challengePh;
  if (fSize) {
    const prevVal = fSize.value || '16-50';
    fSize.innerHTML = dict.modal.sizeOptions
      .map((opt) => `<option value="${opt.value}">${opt.label}</option>`)
      .join('');
    fSize.value = prevVal;
  }

  renderHeroHeadline(dict);
  renderNavigationLists(dict);
  renderStationCards(dict);
  updateSoundUI();
  sceneApi.setDirection(dir);

  if (!mediaModal.hidden) {
    openMediaModal(activeMediaFloor);
  }

  if (preserveScroll && anchorEl) {
    requestAnimationFrame(() => {
      const nextTop = anchorEl.getBoundingClientRect().top + window.scrollY - anchorOffset;
      window.scrollTo({ top: Math.max(0, nextTop), behavior: 'auto' });
      syncScrollToScene();
    });
  }
}

langBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const targetLang = btn.dataset.lang;
    if (targetLang && targetLang !== currentLang) {
      applyLanguage(targetLang, true);
    }
  });
});

// ==========================================================================
// Consultation Modal & Client-Side Validation (Live Cloudflare Worker CRM)
// ==========================================================================
function openConsultModal(prefillText = '') {
  closeSolutionsMenu();
  closeMobileDrawer();
  if (prefillText && fChallenge) {
    fChallenge.value = prefillText;
  }
  fStatus.hidden = true;
  consultModal.hidden = false;
  setTimeout(() => fName && fName.focus(), 30);
}

function closeConsultModal() {
  consultModal.hidden = true;
}

if (openConsultBtn) openConsultBtn.addEventListener('click', () => openConsultModal(''));
if (portalConsultBtn) portalConsultBtn.addEventListener('click', () => openConsultModal(''));
if (mobileConsultBtn) mobileConsultBtn.addEventListener('click', () => openConsultModal(''));
if (modalClose) modalClose.addEventListener('click', closeConsultModal);
if (consultModal) {
  consultModal.addEventListener('click', (e) => {
    if (e.target === consultModal) closeConsultModal();
  });
}

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!consultModal.hidden) closeConsultModal();
    else if (!mediaModal.hidden) closeMediaModal();
    else if (solutionsMenu && !solutionsMenu.hidden) closeSolutionsMenu();
    else if (mobileDrawer && !mobileDrawer.hidden) closeMobileDrawer();
  }
});

consultForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const dict = COPY[currentLang].modal;

  const payload = {
    managerName: fName.value.trim(),
    companyName: fCompany.value.trim(),
    teamSize: fSize.value,
    contact: fContact.value.trim(),
    challenge: fChallenge.value.trim(),
    lang: currentLang,
  };

  if (
    payload.managerName.length < 2 ||
    payload.companyName.length < 2 ||
    payload.contact.length < 6 ||
    payload.challenge.length < 10
  ) {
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

    const body = await res.json().catch(() => ({}));
    if (!res.ok || body.ok === false) throw new Error(`HTTP ${res.status}`);

    fStatus.className = 'f-status is-ok';
    fStatus.textContent = dict.ok.replace('{ref}', body.referenceId || 'OK');
    consultForm.reset();
  } catch (err) {
    console.error('Consultation submit failed:', err);
    fStatus.className = 'f-status is-err';
    fStatus.textContent = dict.errNet;
  } finally {
    fSubmit.disabled = false;
  }
});

applyLanguage(currentLang, false);
