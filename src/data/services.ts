import type { Localized } from "@/i18n/config";
import type { ProjectType } from "@/lib/inquiry";

export interface Service {
  /** Matches the inquiry form's project type, so a service CTA can preselect it. */
  id: Exclude<ProjectType, "other">;
  title: Localized;
  problem: Localized;
  includes: Localized<string[]>;
  receives: Localized;
  cta: Localized;
}

export const services: Service[] = [
  {
    id: "website",
    title: { en: "Website Development", uz: "Veb-sayt yaratish", ru: "Разработка сайтов" },
    problem: {
      en: "People look you up before they write to you. If what they find is slow, dated or missing, the conversation ends there.",
      uz: "Odamlar sizga yozishdan oldin sizni internetdan qidiradi. Topgani sekin, eskirgan yoki umuman yo‘q bo‘lsa, suhbat shu yerda tugaydi.",
      ru: "Прежде чем написать, люди ищут вас в интернете. Если сайт медленный, устаревший или его нет, разговор на этом заканчивается.",
    },
    includes: {
      en: ["Business websites", "Landing pages", "Portfolio websites", "E-commerce websites"],
      uz: ["Biznes saytlar", "Lending sahifalar", "Portfolio saytlar", "Onlayn do‘konlar"],
      ru: ["Сайты для бизнеса", "Лендинги", "Портфолио", "Интернет-магазины"],
    },
    receives: {
      en: "A responsive website on your own domain, its source code, and a short guide to updating it.",
      uz: "O‘z domeningizdagi moslashuvchan sayt, uning kodi va yangilash bo‘yicha qisqa qo‘llanma.",
      ru: "Адаптивный сайт на вашем домене, исходный код и короткая инструкция по обновлению.",
    },
    cta: { en: "Request a website", uz: "Sayt buyurtma qilish", ru: "Заказать сайт" },
  },
  {
    id: "telegram-bot",
    title: { en: "Telegram Bot Development", uz: "Telegram bot yaratish", ru: "Разработка Telegram-ботов" },
    problem: {
      en: "Orders arrive as chat messages, someone answers the same question forty times, and a few always get lost.",
      uz: "Buyurtmalar oddiy xabar bo‘lib keladi, bitta savolga qirq marta javob beriladi va bir nechtasi doim yo‘qolib qoladi.",
      ru: "Заказы приходят сообщениями, на один вопрос отвечают сорок раз, и часть всегда теряется.",
    },
    includes: {
      en: ["Custom Telegram bots", "Business automation", "Product catalogues", "Order management"],
      uz: ["Maxsus Telegram botlar", "Biznesni avtomatlashtirish", "Mahsulot kataloglari", "Buyurtmalarni boshqarish"],
      ru: ["Боты под задачу", "Автоматизация бизнеса", "Каталоги товаров", "Управление заказами"],
    },
    receives: {
      en: "A working bot registered to your account, the way to manage it, and its source code.",
      uz: "Sizning hisobingizga ochilgan ishlaydigan bot, uni boshqarish usuli va kodi.",
      ru: "Рабочий бот на вашем аккаунте, способ управлять им и исходный код.",
    },
    cta: { en: "Request a bot", uz: "Bot buyurtma qilish", ru: "Заказать бота" },
  },
  {
    id: "backend",
    title: { en: "Backend Development", uz: "Backend yaratish", ru: "Backend-разработка" },
    problem: {
      en: "The interface is ready, but there is nothing behind it: no accounts, no stored data, no rules about who can do what.",
      uz: "Interfeys tayyor, lekin ortida hech narsa yo‘q: na hisoblar, na saqlangan ma’lumot, na kim nima qila olishi haqidagi qoidalar.",
      ru: "Интерфейс готов, но за ним пусто: нет аккаунтов, хранения данных и правил, кому что можно.",
    },
    includes: {
      en: ["REST APIs", "Database architecture", "Server-side functionality"],
      uz: ["REST API", "Ma’lumotlar bazasi arxitekturasi", "Server tomonidagi funksiyalar"],
      ru: ["REST API", "Архитектура базы данных", "Серверная логика"],
    },
    receives: {
      en: "A documented API, a structured database, and a Postman collection to try every endpoint.",
      uz: "Hujjatlashtirilgan API, tartibli ma’lumotlar bazasi va har bir endpointni sinash uchun Postman kolleksiyasi.",
      ru: "Документированный API, структурированная база и коллекция Postman для проверки каждого метода.",
    },
    cta: { en: "Request a backend", uz: "Backend buyurtma qilish", ru: "Заказать backend" },
  },
  {
    id: "full-stack",
    title: { en: "Full-Stack Development", uz: "Full-stack yaratish", ru: "Full-stack разработка" },
    problem: {
      en: "One person builds the screens, another the server, and the project stalls in the gap between them.",
      uz: "Bir kishi ekranlarni, boshqasi serverni yasaydi va loyiha ular orasidagi bo‘shliqda to‘xtab qoladi.",
      ru: "Один делает экраны, другой сервер, и проект застревает в промежутке между ними.",
    },
    includes: {
      en: ["Complete web applications", "Frontend + backend integration", "Database-connected systems"],
      uz: ["To‘liq veb-ilovalar", "Frontend va backend integratsiyasi", "Bazaga ulangan tizimlar"],
      ru: ["Веб-приложения целиком", "Связка фронтенда и бэкенда", "Системы с базой данных"],
    },
    receives: {
      en: "One deployed application, from the interface to the database, with a single person responsible for all of it.",
      uz: "Interfeysdan bazagacha ishga tushirilgan bitta ilova va barchasiga javob beradigan bitta odam.",
      ru: "Одно развёрнутое приложение от интерфейса до базы и один человек, который отвечает за всё.",
    },
    cta: { en: "Request an application", uz: "Ilova buyurtma qilish", ru: "Заказать приложение" },
  },
];
