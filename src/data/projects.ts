import type { Localized } from "@/i18n/config";

/**
 * Every project lives in this file. To publish more about one:
 *  - set `githubUrl` / `liveUrl` and the matching buttons appear;
 *  - set `image` to a file in /public/projects and it replaces the cover art;
 *  - fill `technologies` and move `status` on once they are confirmed.
 */

export const projectCategories = ["telegram", "commerce", "platform", "website"] as const;
export type ProjectCategory = (typeof projectCategories)[number];

/** "details-pending" means the owner has not confirmed the state publicly yet. */
export type ProjectStatus = "completed" | "in-development" | "concept" | "details-pending";

/** Which generated cover composition to draw (see components/project-cover). */
export type CoverKind = "chat" | "market" | "drape" | "ledger" | "stride" | "gallery" | "motor";

export interface Project {
  slug: string;
  name: string;
  category: ProjectCategory;
  status: ProjectStatus;
  cover: CoverKind;
  image: { src: string; alt: Localized } | null;
  technologies: string[];
  githubUrl: string | null;
  liveUrl: string | null;
  /** One line for the showcase. */
  summary: Localized;
  /** A paragraph for the project page. */
  description: Localized;
  /** What the product has to handle, taken from its brief. */
  scope: Localized<string[]>;
}

export const projects: Project[] = [
  {
    slug: "mixlingo",
    name: "MIXLINGO",
    category: "telegram",
    status: "details-pending",
    cover: "chat",
    image: null,
    technologies: ["Telegram Bot", "Telegram Mini App"],
    githubUrl: null,
    liveUrl: null,
    summary: {
      en: "Language learning inside Telegram: a bot and a Mini App that work as one product.",
      uz: "Telegram ichida til o‘rganish: bot va Mini App bitta mahsulot bo‘lib ishlaydi.",
      ru: "Изучение языков прямо в Telegram: бот и Mini App работают как один продукт.",
    },
    description: {
      en: "MIXLINGO brings language practice to an app people already open every day. The bot carries the conversation, and the Mini App gives lessons a full interface when a chat window is not enough.",
      uz: "MIXLINGO til mashqini odamlar har kuni ochadigan ilovaga olib kiradi. Bot suhbatni olib boradi, chat oynasi yetarli bo‘lmaganda esa Mini App darslar uchun to‘liq interfeys beradi.",
      ru: "MIXLINGO переносит языковую практику в приложение, которое люди и так открывают каждый день. Бот ведёт диалог, а Mini App даёт урокам полноценный интерфейс, когда окна чата уже мало.",
    },
    scope: {
      en: ["Telegram bot", "Mini App interface", "Language practice"],
      uz: ["Telegram bot", "Mini App interfeysi", "Til mashqlari"],
      ru: ["Telegram-бот", "Интерфейс Mini App", "Языковая практика"],
    },
  },
  {
    slug: "savdochi",
    name: "SAVDOCHI",
    category: "platform",
    status: "in-development",
    cover: "ledger",
    image: null,
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB", "Mongoose"],
    githubUrl: null,
    liveUrl: null,
    summary: {
      en: "One place to manage sales and stock, from the first order to the last item on the shelf.",
      uz: "Savdo va omborni bir joydan boshqarish: birinchi buyurtmadan javondagi so‘nggi mahsulotgacha.",
      ru: "Продажи и склад в одном месте: от первого заказа до последнего товара на полке.",
    },
    description: {
      en: "SAVDOCHI is a sales and inventory management platform. It connects what was ordered with what is actually in stock, so the numbers a business works from stay in one system.",
      uz: "SAVDOCHI — savdo va omborni boshqarish platformasi. U buyurtma qilingan narsani omborda bor narsa bilan bog‘laydi, shunda biznes tayanadigan raqamlar bitta tizimda turadi.",
      ru: "SAVDOCHI — платформа для управления продажами и складом. Она связывает заказанное с тем, что действительно есть в наличии, и держит рабочие цифры бизнеса в одной системе.",
    },
    scope: {
      en: ["Orders and sales", "Stock tracking", "Business roles"],
      uz: ["Buyurtma va savdo", "Ombor hisobi", "Biznes rollari"],
      ru: ["Заказы и продажи", "Учёт остатков", "Роли в бизнесе"],
    },
  },
  {
    slug: "fuzer",
    name: "FUZER",
    category: "commerce",
    status: "details-pending",
    cover: "drape",
    image: null,
    technologies: [],
    githubUrl: null,
    liveUrl: null,
    summary: {
      en: "A fashion marketplace where the clothes lead and the interface stays out of the way.",
      uz: "Moda marketpleysi: kiyim birinchi o‘rinda, interfeys esa xalaqit bermaydi.",
      ru: "Маркетплейс моды, где на первом плане одежда, а интерфейс не мешает.",
    },
    description: {
      en: "FUZER is a fashion marketplace project. Many products and sellers have to share one catalogue without it turning into noise, and that is the problem its structure is built around.",
      uz: "FUZER — moda marketpleysi loyihasi. Ko‘plab mahsulot va sotuvchi bitta katalogda tartibni buzmasdan joylashishi kerak, loyiha tuzilishi aynan shu vazifa atrofida qurilgan.",
      ru: "FUZER — проект маркетплейса одежды. Множеству товаров и продавцов нужно ужиться в одном каталоге, не превращая его в шум. Вокруг этой задачи и строится проект.",
    },
    scope: {
      en: ["Product catalogue", "Marketplace structure", "Fashion presentation"],
      uz: ["Mahsulotlar katalogi", "Marketpleys tuzilishi", "Moda taqdimoti"],
      ru: ["Каталог товаров", "Структура маркетплейса", "Подача моды"],
    },
  },
  {
    slug: "savdox",
    name: "SAVDOX",
    category: "telegram",
    status: "concept",
    cover: "market",
    image: null,
    technologies: ["Telegram"],
    githubUrl: null,
    liveUrl: null,
    summary: {
      en: "A concept for buying and selling products without ever leaving Telegram.",
      uz: "Telegram’dan chiqmasdan mahsulot sotish va sotib olish konsepsiyasi.",
      ru: "Концепция покупки и продажи товаров, не выходя из Telegram.",
    },
    description: {
      en: "SAVDOX explores a product marketplace that lives entirely in Telegram, where browsing, asking and ordering happen in the same place as the conversation. It is a concept, not a released product.",
      uz: "SAVDOX to‘liq Telegram ichida yashaydigan marketpleys g‘oyasini o‘rganadi: ko‘rish, so‘rash va buyurtma berish suhbat bilan bir joyda kechadi. Bu konsepsiya, chiqarilgan mahsulot emas.",
      ru: "SAVDOX исследует маркетплейс, который целиком живёт в Telegram: просмотр, вопросы и заказ происходят там же, где и разговор. Это концепция, а не выпущенный продукт.",
    },
    scope: {
      en: ["Product listings", "Telegram-first flow", "Buyer and seller contact"],
      uz: ["Mahsulot e’lonlari", "Telegram’ga mos jarayon", "Xaridor va sotuvchi aloqasi"],
      ru: ["Карточки товаров", "Сценарий внутри Telegram", "Связь покупателя и продавца"],
    },
  },
  {
    slug: "velloura",
    name: "VELLOURA",
    category: "commerce",
    status: "details-pending",
    cover: "stride",
    image: null,
    technologies: [],
    githubUrl: null,
    liveUrl: null,
    summary: {
      en: "A fashion and footwear storefront with the pace of a lookbook.",
      uz: "Lukbuk kabi o‘qiladigan moda va poyabzal do‘koni.",
      ru: "Витрина одежды и обуви, которая листается как лукбук.",
    },
    description: {
      en: "VELLOURA is a storefront for fashion and footwear. It treats a single brand’s range as something to look through first and shop from second.",
      uz: "VELLOURA — moda va poyabzal uchun onlayn vitrina. Bitta brend assortimentini avval tomosha qilinadigan, keyin xarid qilinadigan narsa sifatida ko‘rsatadi.",
      ru: "VELLOURA — витрина одежды и обуви. Ассортимент одного бренда здесь сначала хочется рассмотреть, а уже потом купить.",
    },
    scope: {
      en: ["Storefront", "Footwear collection", "Product presentation"],
      uz: ["Onlayn vitrina", "Poyabzal kolleksiyasi", "Mahsulot taqdimoti"],
      ru: ["Онлайн-витрина", "Коллекция обуви", "Подача товара"],
    },
  },
  {
    slug: "imagehub",
    name: "IMAGEHUB",
    category: "platform",
    status: "details-pending",
    cover: "gallery",
    image: null,
    technologies: [],
    githubUrl: null,
    liveUrl: null,
    summary: {
      en: "A full-stack app for uploading images and keeping them organised.",
      uz: "Rasmlarni yuklash va tartibda saqlash uchun full-stack ilova.",
      ru: "Full-stack приложение для загрузки и упорядочивания изображений.",
    },
    description: {
      en: "IMAGEHUB covers the whole path of an image: choosing the file, sending it to the server, storing it, and finding it again later. It is a compact exercise in connecting an interface to a real backend.",
      uz: "IMAGEHUB rasmning butun yo‘lini qamrab oladi: faylni tanlash, serverga yuborish, saqlash va keyin qayta topish. Interfeysni haqiqiy backend bilan bog‘lashga oid ixcham loyiha.",
      ru: "IMAGEHUB охватывает весь путь изображения: выбор файла, отправка на сервер, хранение и поиск. Компактная работа о том, как связать интерфейс с настоящим бэкендом.",
    },
    scope: {
      en: ["Image upload", "File management", "Frontend and backend"],
      uz: ["Rasm yuklash", "Fayllarni boshqarish", "Frontend va backend"],
      ru: ["Загрузка изображений", "Управление файлами", "Фронтенд и бэкенд"],
    },
  },
  {
    slug: "l1-motors",
    name: "L1 MOTORS",
    category: "website",
    status: "details-pending",
    cover: "motor",
    image: null,
    technologies: [],
    githubUrl: null,
    liveUrl: null,
    summary: {
      en: "An automotive website built around the car, not around the menu.",
      uz: "Markazida menyu emas, avtomobil turadigan avto veb-sayt.",
      ru: "Автомобильный сайт, в центре которого машина, а не меню.",
    },
    description: {
      en: "L1 MOTORS is an automotive website project. The visual side has to carry most of the weight, so the work is about composition, image rhythm and a page that still loads quickly.",
      uz: "L1 MOTORS — avtomobil mavzusidagi veb-sayt loyihasi. Bu yerda asosiy yukni vizual qism ko‘taradi, shuning uchun ish kompozitsiya, tasvirlar ritmi va tez yuklanadigan sahifa haqida.",
      ru: "L1 MOTORS — проект автомобильного сайта. Основную нагрузку несёт визуальная часть, поэтому работа здесь о композиции, ритме изображений и странице, которая остаётся быстрой.",
    },
    scope: {
      en: ["Automotive website", "Visual presentation", "Responsive layout"],
      uz: ["Avto veb-sayt", "Vizual taqdimot", "Moslashuvchan dizayn"],
      ru: ["Автомобильный сайт", "Визуальная подача", "Адаптивная вёрстка"],
    },
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
