import type { Localized } from "@/i18n/config";

export interface Skill {
  name: string;
  note: Localized;
}

export interface SkillGroup {
  id: "frontend" | "backend" | "database" | "tools";
  title: Localized;
  description: Localized;
  skills: Skill[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    title: { en: "Frontend", uz: "Frontend", ru: "Фронтенд" },
    description: {
      en: "What people see, touch and judge first.",
      uz: "Odamlar birinchi ko‘radigan, bosadigan va baholaydigan qism.",
      ru: "То, что люди видят, нажимают и оценивают первым.",
    },
    skills: [
      { name: "HTML5", note: { en: "Semantic structure that search engines and screen readers can follow.", uz: "Qidiruv tizimlari va ekran o‘quvchilari tushunadigan semantik tuzilma.", ru: "Семантическая структура, понятная поисковикам и скринридерам." } },
      { name: "CSS3", note: { en: "Layout, type and motion that hold up on every screen size.", uz: "Har qanday ekranda buzilmaydigan joylashuv, shrift va harakat.", ru: "Сетка, типографика и движение, которые держатся на любом экране." } },
      { name: "JavaScript", note: { en: "The language that ties the browser and the server together.", uz: "Brauzer va serverni bog‘laydigan til.", ru: "Язык, который связывает браузер и сервер." } },
      { name: "React", note: { en: "Interfaces built from small parts that are easy to change.", uz: "Oson o‘zgaradigan kichik qismlardan yig‘ilgan interfeyslar.", ru: "Интерфейсы из небольших частей, которые легко менять." } },
      { name: "Next.js", note: { en: "Server rendering, routing and the framework this site runs on.", uz: "Server rendering, routing va shu sayt ishlayotgan freymvork.", ru: "Серверный рендеринг, маршруты и фреймворк, на котором работает этот сайт." } },
    ],
  },
  {
    id: "backend",
    title: { en: "Backend", uz: "Backend", ru: "Бэкенд" },
    description: {
      en: "The rules and requests behind every button.",
      uz: "Har bir tugma ortidagi qoidalar va so‘rovlar.",
      ru: "Правила и запросы за каждой кнопкой.",
    },
    skills: [
      { name: "Node.js", note: { en: "Server code, bots and automation in one language.", uz: "Server kodi, botlar va avtomatlashtirish bitta tilda.", ru: "Серверный код, боты и автоматизация на одном языке." } },
      { name: "Express.js", note: { en: "A small, clear layer for routes and middleware.", uz: "Route va middleware uchun ixcham, tushunarli qatlam.", ru: "Компактный и понятный слой для маршрутов и middleware." } },
      { name: "REST API", note: { en: "Predictable endpoints that a site, a bot or an app can share.", uz: "Sayt, bot va ilova birga ishlata oladigan tushunarli endpointlar.", ru: "Предсказуемые методы, общие для сайта, бота и приложения." } },
    ],
  },
  {
    id: "database",
    title: { en: "Database", uz: "Ma’lumotlar bazasi", ru: "База данных" },
    description: {
      en: "Where the product remembers things.",
      uz: "Mahsulot hamma narsani eslab qoladigan joy.",
      ru: "Место, где продукт всё помнит.",
    },
    skills: [
      { name: "MongoDB", note: { en: "Document storage for data that keeps changing shape.", uz: "Shakli o‘zgarib turadigan ma’lumotlar uchun hujjatli baza.", ru: "Документная база для данных, форма которых меняется." } },
      { name: "Mongoose", note: { en: "Schemas and validation, so bad data never gets in.", uz: "Noto‘g‘ri ma’lumot kirmasligi uchun sxema va validatsiya.", ru: "Схемы и валидация, чтобы плохие данные не попали внутрь." } },
    ],
  },
  {
    id: "tools",
    title: { en: "Tools", uz: "Asboblar", ru: "Инструменты" },
    description: {
      en: "How work gets checked, versioned and shipped.",
      uz: "Ish qanday tekshiriladi, saqlanadi va ishga tushiriladi.",
      ru: "Как работа проверяется, хранится и выходит в свет.",
    },
    skills: [
      { name: "Git", note: { en: "A history for every change, and a way back.", uz: "Har bir o‘zgarish tarixi va ortga qaytish yo‘li.", ru: "История каждого изменения и путь назад." } },
      { name: "GitHub", note: { en: "Where code is stored, reviewed and shared.", uz: "Kod saqlanadigan, ko‘rib chiqiladigan va ulashiladigan joy.", ru: "Где код хранится, проверяется и передаётся." } },
      { name: "Postman", note: { en: "Testing an API before anything depends on it.", uz: "API’ga biror narsa bog‘lanishidan oldin uni sinash.", ru: "Проверка API до того, как от него что-то зависит." } },
      { name: "VS Code", note: { en: "The editor where the work happens.", uz: "Asosiy ish kechadigan muharrir.", ru: "Редактор, в котором идёт работа." } },
      { name: "Vercel", note: { en: "Deployment, previews and hosting.", uz: "Deploy, preview va hosting.", ru: "Деплой, превью и хостинг." } },
    ],
  },
];
