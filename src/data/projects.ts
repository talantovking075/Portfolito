import { locales, type Localized } from "@/i18n/config";

/**
 * Every project lives in this file. Pictures are in /public/projects and show the real
 * product: SAVDOCHI running with its own demo accounts, and the messages FUZZY PAY
 * really sends, recorded in a test run.
 */

export const projectCategories = ["telegram", "platform"] as const;
export type ProjectCategory = (typeof projectCategories)[number];

export type ProjectStatus = "live" | "published";

export interface Picture {
  src: Localized;
  width: number;
  height: number;
  alt: Localized;
}

export interface Project {
  slug: string;
  name: string;
  category: ProjectCategory;
  status: ProjectStatus;
  /** The deep tone behind captions, dark enough for white text. */
  deep: string;
  cover: Picture;
  gallery: { layout: "phones" | "screens"; note: Localized; items: (Picture & { caption: Localized })[] };
  technologies: string[];
  liveUrl: string;
  githubUrl: string;
  /** One line for the showcase. */
  summary: Localized;
  /** A paragraph for the project page. */
  description: Localized;
  /** What the product does today. Every line can be found in its code. */
  features: Localized<string[]>;
  /** Facts a visitor can check: a number from the code, then what it counts. */
  proof: { value: string; label: Localized }[];
}

/** The same file in every language. */
const same = (src: string): Localized => ({ en: src, uz: src, ru: src });
/** One file per language, named "<base>-<locale>.webp". */
const each = (base: string) => Object.fromEntries(locales.map((l) => [l, `${base}-${l}.webp`])) as Localized;

export const projects: Project[] = [
  {
    slug: "savdochi",
    name: "SAVDOCHI",
    category: "platform",
    status: "live",
    deep: "#0a1a4d",
    cover: {
      src: each("/projects/savdochi-cover"),
      width: 1800,
      height: 1350,
      alt: {
        en: "SAVDOCHI: the welcome page, sales analytics and the phone view",
        uz: "SAVDOCHI: bosh sahifa, savdo analitikasi va telefondagi ko‘rinish",
        ru: "SAVDOCHI: главная страница, аналитика продаж и вид на телефоне",
      },
    },
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "MongoDB", "Mongoose", "Zod", "Capacitor"],
    liveUrl: "https://savdochi-v2.vercel.app",
    githubUrl: "https://github.com/Irodaa-web/savdochi-v2",
    summary: {
      en: "A wholesale platform where suppliers and shops trade directly: catalogue, orders, debts and stock.",
      uz: "Kompaniya va do‘konlar to‘g‘ridan-to‘g‘ri savdo qiladigan ulgurji platforma: katalog, buyurtma, qarz va ombor.",
      ru: "Оптовая платформа, где компании и магазины торгуют напрямую: каталог, заказы, долги и склад.",
    },
    description: {
      en: "On SAVDOCHI a shop does not wait for a sales agent. It finds the supplier, agrees on terms in the chat and places the order. The supplier sees orders, unpaid debts and what its partner shops are running out of.",
      uz: "SAVDOCHI’da do‘kon agent kelishini kutmaydi: yetkazib beruvchini topadi, shartlarni chatda kelishadi va buyurtma beradi. Kompaniya esa buyurtmalarni, to‘lanmagan qarzlarni va hamkor do‘konlarda nima tugayotganini ko‘rib turadi.",
      ru: "В SAVDOCHI магазин не ждёт торгового агента: он находит поставщика, договаривается в чате и оформляет заказ. Поставщик видит заказы, неоплаченные долги и то, что заканчивается у магазинов-партнёров.",
    },
    features: {
      en: ["Catalogue with volume prices", "Orders from cart to delivery", "Debt ledger and payments", "Shop stock and restocking", "Business chat and notifications", "Payme and Click integration", "Sales analytics", "Uzbek, Russian and English"],
      uz: ["Hajmga qarab narxli katalog", "Savatdan yetkazishgacha buyurtma", "Qarz daftari va to‘lovlar", "Do‘kon ombori va to‘ldirish", "Biznes chat va bildirishnomalar", "Payme va Click integratsiyasi", "Savdo analitikasi", "O‘zbek, rus va ingliz tillari"],
      ru: ["Каталог с ценами от объёма", "Заказы от корзины до доставки", "Учёт долгов и оплат", "Склад магазина и пополнение", "Деловой чат и уведомления", "Интеграция Payme и Click", "Аналитика продаж", "Узбекский, русский и английский"],
    },
    proof: [
      { value: "106", label: { en: "automated tests pass", uz: "ta avtomatik test o‘tadi", ru: "автотестов проходят" } },
      { value: "3", label: { en: "interface languages", uz: "ta interfeys tili", ru: "языка интерфейса" } },
    ],
    gallery: {
      layout: "screens",
      note: {
        en: "Real screens of the product, opened with its demo accounts. The companies and sums are sample data.",
        uz: "Mahsulotning haqiqiy ekranlari, demo hisoblar bilan ochilgan. Kompaniyalar va summalar namuna uchun.",
        ru: "Настоящие экраны продукта, открытые с демо-аккаунтами. Компании и суммы приведены для примера.",
      },
      items: [
        {
          src: each("/projects/savdochi-analytics"), width: 1600, height: 1000,
          alt: { en: "SAVDOCHI sales analytics for a supplier", uz: "SAVDOCHI: kompaniya uchun savdo analitikasi", ru: "SAVDOCHI: аналитика продаж для поставщика" },
          caption: { en: "Supplier: sales, received money and debt", uz: "Kompaniya: savdo, tushum va qarz", ru: "Поставщик: продажи, оплаты и долг" },
        },
        {
          src: each("/projects/savdochi-stock"), width: 1600, height: 1000,
          alt: { en: "SAVDOCHI shop inventory with items running low", uz: "SAVDOCHI: do‘kon ombori va kam qolgan mahsulotlar", ru: "SAVDOCHI: склад магазина и заканчивающиеся товары" },
          caption: { en: "Shop: what is running out and how much to order", uz: "Do‘kon: nima tugayapti va qancha buyurtma kerak", ru: "Магазин: что заканчивается и сколько заказать" },
        },
        {
          src: each("/projects/savdochi-orders"), width: 1600, height: 1000,
          alt: { en: "SAVDOCHI order list with delivery and payment status", uz: "SAVDOCHI: yetkazish va to‘lov holati bilan buyurtmalar", ru: "SAVDOCHI: список заказов со статусом доставки и оплаты" },
          caption: { en: "Orders with delivery and payment status", uz: "Yetkazish va to‘lov holati ko‘rinib turgan buyurtmalar", ru: "Заказы со статусом доставки и оплаты" },
        },
      ],
    },
  },
  {
    slug: "fuzzy-pay",
    name: "FUZZY PAY",
    category: "telegram",
    status: "published",
    deep: "#2b0509",
    cover: {
      src: same("/projects/fuzzy-pay-cover.webp"),
      width: 1800,
      height: 1350,
      alt: {
        en: "FUZZY PAY bot: welcome message, price list and payment step",
        uz: "FUZZY PAY bot: salomlashuv, narxlar ro‘yxati va to‘lov bosqichi",
        ru: "Бот FUZZY PAY: приветствие, список цен и шаг оплаты",
      },
    },
    technologies: ["Node.js", "Telegraf", "MongoDB", "Mongoose", "Express", "Railway"],
    liveUrl: "https://t.me/fuzzypay_bot",
    githubUrl: "https://github.com/talantovking075/FuzzyDonatService",
    summary: {
      en: "A whole shop inside one Telegram bot: game top-ups, cart, payment receipts and an admin panel.",
      uz: "Bitta Telegram bot ichidagi butun do‘kon: o‘yin donatlari, savat, to‘lov cheki va admin panel.",
      ru: "Целый магазин в одном Telegram-боте: пополнение игр, корзина, чеки оплаты и панель администратора.",
    },
    description: {
      en: "In FUZZY PAY customers pick a top-up, pay by card transfer and send the receipt without leaving Telegram. The admin gets the order with the receipt, checks the money and moves the order forward from the same chat.",
      uz: "FUZZY PAY’da mijoz donatni tanlaydi, kartaga pul o‘tkazadi va chekni yuboradi, bularning hammasi Telegram ichida. Admin buyurtmani chek bilan birga oladi, pul tushganini tekshiradi va buyurtmani shu chatning o‘zida yuritadi.",
      ru: "В FUZZY PAY клиент выбирает пополнение, переводит деньги на карту и отправляет чек, не выходя из Telegram. Администратор получает заказ вместе с чеком, проверяет оплату и ведёт заказ в том же чате.",
    },
    features: {
      en: ["Catalogue of games and digital goods", "Cart with several products", "Payment receipts checked by the admin", "Order status and history", "Encrypted, short-lived login data", "Admin panel with statistics", "Broadcasts to customers"],
      uz: ["O‘yinlar va raqamli mahsulotlar katalogi", "Bir nechta mahsulotli savat", "Admin tekshiradigan to‘lov cheklari", "Buyurtma holati va tarixi", "Shifrlangan, qisqa muddat saqlanadigan login ma’lumotlari", "Statistikali admin panel", "Mijozlarga xabar tarqatish"],
      ru: ["Каталог игр и цифровых товаров", "Корзина на несколько товаров", "Чеки, которые проверяет администратор", "Статус и история заказов", "Зашифрованные данные входа с коротким сроком хранения", "Панель администратора со статистикой", "Рассылки клиентам"],
    },
    proof: [
      { value: "53", label: { en: "automated tests pass", uz: "ta avtomatik test o‘tadi", ru: "автотеста проходят" } },
      { value: "7", label: { en: "product categories", uz: "ta mahsulot toifasi", ru: "категорий товаров" } },
    ],
    gallery: {
      layout: "phones",
      note: {
        en: "The bot’s own messages from a test order, set in this site’s style. The bot speaks Uzbek; the card and customer are samples.",
        uz: "Sinov buyurtmasida botning o‘zi yuborgan xabarlar, shu sayt uslubida ko‘rsatilgan. Karta va mijoz namuna uchun.",
        ru: "Сообщения самого бота из тестового заказа, оформленные в стиле этого сайта. Бот работает на узбекском; карта и клиент приведены для примера.",
      },
      items: [
        {
          src: same("/projects/fuzzy-pay-start.webp"), width: 800, height: 2060,
          alt: { en: "FUZZY PAY welcome message and main menu", uz: "FUZZY PAY salomlashuvi va asosiy menyu", ru: "Приветствие и главное меню FUZZY PAY" },
          caption: { en: "Welcome and menu", uz: "Salomlashuv va menyu", ru: "Приветствие и меню" },
        },
        {
          src: same("/projects/fuzzy-pay-catalog.webp"), width: 800, height: 1504,
          alt: { en: "FUZZY PAY price list for PUBG Mobile UC", uz: "FUZZY PAY: PUBG Mobile UC narxlari", ru: "FUZZY PAY: цены на UC для PUBG Mobile" },
          caption: { en: "Price list", uz: "Narxlar ro‘yxati", ru: "Список цен" },
        },
        {
          src: same("/projects/fuzzy-pay-payment.webp"), width: 800, height: 1092,
          alt: { en: "FUZZY PAY payment instructions for a new order", uz: "FUZZY PAY: yangi buyurtma uchun to‘lov yo‘riqnomasi", ru: "FUZZY PAY: инструкция по оплате нового заказа" },
          caption: { en: "Payment step", uz: "To‘lov bosqichi", ru: "Шаг оплаты" },
        },
        {
          src: same("/projects/fuzzy-pay-admin.webp"), width: 800, height: 1498,
          alt: { en: "FUZZY PAY order message for the admin", uz: "FUZZY PAY: adminga kelgan buyurtma xabari", ru: "FUZZY PAY: сообщение о заказе для администратора" },
          caption: { en: "What the admin sees", uz: "Admin ko‘radigan xabar", ru: "Что видит администратор" },
        },
      ],
    },
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
