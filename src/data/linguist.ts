// All facts come from veon/client.json (ids in comments). Nothing here is invented.
export const contacts = {
  telegram: "https://t.me/Linguist_online", // contacts.messengers
  telegramHandle: "@Linguist_online",
  instagram: "https://www.instagram.com/linguistgroup/", // socials, confirmed
  instagramHandle: "@linguistgroup",
  facebook: "https://www.facebook.com/linguist.lviv.ua/", // socials, confirmed
  phones: [
    { label: "Київстар:", href: "tel:+380980951800", text: "+38 098 095-18-00", short: "098 095-18-00" }, // C-B08
    { label: "Lifecell:", href: "tel:+380636957263", text: "+38 063 695-72-63", short: "063 695-72-63" }, // C-B08
  ],
  city: "місто Львів, заняття онлайн", // C-B09, geography
  years: "13 років на ринку", // C-L01
  legal: "ФОП Мацьків Ольга Василівна", // legal_name
} as const;

export type Price = { value: number; unit: string; name: string; note?: string };

export const englishTabs: { id: string; label: string; gloss: string; prices: Price[]; example: { en: string; uk: string } }[] = [
  {
    id: "work",
    label: "Для роботи",
    gloss: "For work",
    prices: [
      { value: 610, unit: "грн за заняття", name: "Індивідуально", note: "PRO — 800 грн" },
      { value: 400, unit: "грн з особи", name: "Напівіндивідуально", note: "PRO — 450 грн" },
      { value: 375, unit: "грн за заняття", name: "Міні-група 3–4 особи, 2 заняття на тиждень" },
    ],
    example: { en: "Could you send me the report by Friday?", uk: "Чи могли б ви надіслати мені звіт до п’ятниці?" },
  },
  {
    id: "kids",
    label: "Для дитини",
    gloss: "For your child",
    prices: [{ value: 380, unit: "грн за заняття", name: "Англійська для дітей, індивідуально" }],
    example: { en: "My cat likes to sleep on the windowsill.", uk: "Мій кіт любить спати на підвіконні." },
  },
  {
    id: "exam",
    label: "До іспиту",
    gloss: "For the exam",
    prices: [{ value: 800, unit: "грн за заняття", name: "Підготовка до НМТ (ЗНО), IELTS, TOEFL, FCE" }],
    example: { en: "In my opinion, the benefits outweigh the drawbacks.", uk: "На мою думку, переваги переважують недоліки." },
  },
];

export const languages = [
  { id: "es", native: "Español", lang: "es", dir: "ltr", uk: "Іспанська", individual: 610, semi: 400 },
  { id: "ja", native: "日本語", lang: "ja", dir: "ltr", uk: "Японська", individual: 670, semi: 500 },
  { id: "ar", native: "العربية", lang: "ar", dir: "rtl", uk: "Арабська", individual: 750, semi: 500 },
] as const;

export const clubs = [
  { en: "Speaking Club", uk: "розмовний клуб" },
  { en: "Movie Night", uk: "вечір кіно" },
  { en: "Grammar Lab", uk: "граматична лабораторія" },
  { en: "Board Games", uk: "настільні ігри" },
] as const;

export const translationPrices = [
  { value: 200, langs: "англійська, німецька" },
  { value: 275, langs: "польська, іспанська" },
  { value: 300, langs: "чеська" },
  { value: 350, langs: "італійська" },
  { value: 400, langs: "сербська" },
] as const;
