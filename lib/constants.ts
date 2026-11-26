import type { ServiceCategory } from "./types";

export const BRAND = {
  name: "Айгерим Кабаева",
  role: "AI Creator",
  initials: "АК",
  status: "Открыта к заказам",
  offer:
    "Превращаю идею, продукт или услугу в визуальный контент, который привлекает внимание и выглядит современно.",
  audience:
    "Помогаю экспертам, бизнесам и личным брендам в Казахстане и СНГ с AI-контентом, дизайном и сайтами.",
} as const;

export const CONTACTS = {
  whatsappNumber: "77007002132",
  whatsappDisplay: "+7 700 700 21 32",
  telegramUsername: "aigerim_aicreator",
  telegramUrl: "https://t.me/aigerim_aicreator",
} as const;

export const WHATSAPP_PREFILL =
  "Здравствуйте, Айгерим! Хочу обсудить AI-контент / дизайн / сайт.";

export function buildWhatsAppUrl(text: string): string {
  return `https://wa.me/${CONTACTS.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function buildServiceWhatsAppUrl(serviceName: string): string {
  return buildWhatsAppUrl(
    `Здравствуйте, Айгерим! Хочу заказать: ${serviceName}.`,
  );
}

export const WHATSAPP_QUICK_URL = buildWhatsAppUrl(WHATSAPP_PREFILL);

export const SERVICES: ServiceCategory[] = [
  {
    id: "ai",
    title: "AI-контент",
    items: [
      "AI-фотосессия",
      "Рекламный / трендовый AI-ролик",
      "3D-визуализация",
      "AI-анимация / оживление фото",
      "AI-персонаж и креативная концепция",
    ],
  },
  {
    id: "design",
    title: "Дизайн",
    items: [
      "Карусель для социальных сетей",
      "Карточка товара",
      "Инфографика для товара",
      "Комплект карточек товара",
    ],
  },
  {
    id: "sites",
    title: "Сайты",
    items: [
      "Сайт-визитка",
      "Лендинг",
      "Интернет-магазины",
      "3D и анимационные сайты",
      "Интеграции AI-консультантов, CRM и онлайн-записи",
    ],
  },
];

export const THEME_STORAGE_KEY = "aicreator-theme";
