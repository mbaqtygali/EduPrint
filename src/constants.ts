export const SUBJECTS = [
  { id: "kaz_lang", label_kz: "Қазақ тілі", label_ru: "Казахский язык", csv: "Қазақ_тілі" },
  { id: "kaz_lit", label_kz: "Қазақ әдебиеті", label_ru: "Казахская литература", csv: "Қазақ_әдебиеті" },
  { id: "kaz_lang_lit", label_kz: "Қазақ тілі мен әдебиеті", label_ru: "Казахский язык и литература", csv: "Қазақ_тілі_мен_әдебиеті" },
  { id: "rus_lang", label_kz: "Орыс тілі", label_ru: "Русский язык", csv: "Орыс_тілі" },
  { id: "rus_lit", label_kz: "Орыс әдебиеті", label_ru: "Русская литература", csv: "Орыс_әдебиеті" },
  { id: "rus_lang_lit", label_kz: "Орыс тілі мен әдебиеті", label_ru: "Орыс тілі мен әдебиеті", csv: "Орыс_тілі_мен_әдебиеті" },
  { id: "mother_tongue", label_kz: "Ана тілі", label_ru: "Родной язык", csv: "Ана_тілі" },
  { id: "world_lit", label_kz: "Әлем әдебиеті", label_ru: "Мировая литература", csv: "әлем_әдебиеті" },
  { id: "eng", label_kz: "Шетел тілі", label_ru: "Иностранный язык", csv: "Шетел_тілі" },
  { id: "algebra", label_kz: "Алгебра", label_ru: "Алгебра", csv: "Алгебра" },
  { id: "geometry", label_kz: "Геометрия", label_ru: "Геометрия", csv: "Геометрия" },
  { id: "informatics", label_kz: "Информатика", label_ru: "Информатика", csv: "Информатика" },
  { id: "geography", label_kz: "География", label_ru: "География", csv: "География" },
  { id: "biology", label_kz: "Биология", label_ru: "Биология", csv: "Биология" },
  { id: "physics", label_kz: "Физика", label_ru: "Физика", csv: "Физика" },
  { id: "chemistry", label_kz: "Химия", label_ru: "Химия", csv: "Химия" },
  { id: "history_world", label_kz: "Дүниежүзі тарихы", label_ru: "Всемирная история", csv: "Дүние_жүзі_тарихы", col: 2 },
  { id: "history_kz", label_kz: "Қазақстан тарихы", label_ru: "История Казахстана", csv: "Қазақстан_тарихы", col: 2 },
  { id: "law", label_kz: "Құқық негіздері", label_ru: "Основы права", csv: "Құқық_негіздері", col: 2 },
  { id: "music", label_kz: "Музыка", label_ru: "Музыка", csv: "Музыка", col: 2 },
  { id: "drawing", label_kz: "Көркем еңбек", label_ru: "Художественный труд", csv: "Көркем_еңбек", col: 2 },
  { id: "pe", label_kz: "Дене шынықтыру", label_ru: "Физическая культура", csv: "Дене_шынықтыру", col: 2 }
];

export const LAYOUTS_CONFIG = {
  attestat_9_cover_combined: {
    id: "attestat_9_cover_combined",
    name: "ТИТУЛ БЕТІ",
    width: 210,
    height: 297,
    type: "main_combined",
    bgImage: "titul",
    fields: [
      { key: "dative_name", label: "Кімге (KZ)", x: 45, y: 55, style: "font-bold text-lg text-center w-[90mm]" },
      { key: "serial", label: "Тіркеу № (KZ)", x: 80, y: 155, style: "text-red-900 font-mono font-bold" },
      { key: "year", label: "Жылы (KZ)", x: 65, y: 72 },
      { key: "titul_school_kz", label: "Мектеп KZ", x: 15, y: 82, style: "w-[125mm] text-center leading-snug font-serif" },
      { key: "director", label: "Директор (KZ)", x: 25, y: 115 },
      { key: "deputy", label: "Орынбасар (KZ)", x: 25, y: 125 },
      { key: "class_teacher", label: "Сынып жет. (KZ)", x: 25, y: 135 },
      { key: "city_kz", label: "Елді мекен KZ", x: 100, y: 115 },
      { key: "date", label: "Күні", x: 90, y: 125 },
      { key: "month_kz", label: "Айы (KZ)", x: 105, y: 125 },
      { key: "year_bottom_kz", label: "Жылы (Асты)", x: 120, y: 125 },

      { key: "fullname_ru", label: "Кому (RU)", x: 45, y: 200, style: "font-bold text-lg text-center w-[90mm]" },
      { key: "serial_ru", label: "Рег. № (RU)", x: 80, y: 280, style: "text-red-900 font-mono font-bold" },
      { key: "year_ru", label: "Год (RU)", x: 65, y: 215 },
      { key: "titul_school_ru", label: "Школа RU", x: 15, y: 225, style: "w-[125mm] text-center leading-snug font-serif" },
      { key: "director_ru", label: "Директор (RU)", x: 25, y: 255 },
      { key: "deputy_ru", label: "Заместитель (RU)", x: 25, y: 265 },
      { key: "class_teacher_ru", label: "Кл. рук (RU)", x: 25, y: 275 },
      { key: "city_ru", label: "Город RU", x: 100, y: 255 },
      { key: "date_ru", label: "Дата (RU)", x: 90, y: 265 },
      { key: "month_ru", label: "Месяц (RU)", x: 105, y: 265 },
      { key: "year_bottom_ru", label: "Год (Снизу)", x: 120, y: 265 }
    ]
  },
  attestat_9_app_kz: {
    id: "attestat_9_app_kz",
    name: "ҚОСЫМША 🇰🇿",
    width: 210,
    height: 297,
    type: "appendix",
    lang: "kz",
    bgImage: "app_kz",
    fields: [
      { key: "attestat_number", label: "Аттестат №", x: 150, y: 25, style: "text-red-900 font-bold" },
      { key: "fullname", label: "Т.А.Ә.", x: 40, y: 40, style: "font-bold" },
      { key: "location_kz_school", label: "Мектеп/Елді мекен", x: 40, y: 50, style: "text-sm w-[80mm]" },
      { key: "language_kz", label: "Оқыту тілі", x: 40, y: 180, style: "text-sm" },
      { key: "kurs_kz", label: "Курс атауы", x: 40, y: 210, style: "text-sm" },
      { key: "subjects_container_left", label: "Пәндер (Сол: 1-16)", x: 20, y: 70, isContainer: true, columns: 2, colIndex: 0 },
      { key: "subjects_container_right", label: "Пәндер (Оң: 17-22)", x: 110, y: 70, isContainer: true, columns: 2, colIndex: 1 },
      { key: "subj_drawing_kz", label: "Пән: Көркем еңбек", x: 20, y: 220, style: "text-sm font-bold" },
      { key: "subj_pe_kz", label: "Пән: Дене шынықтыру", x: 20, y: 225, style: "text-sm font-bold" },
      { key: "subj_nvp_kz", label: "Пән: АӘД", x: 20, y: 230, style: "text-sm font-bold" },
      { key: "subj_business_kz", label: "Пән: Бизнес", x: 110, y: 220, style: "text-sm font-bold" },
      { key: "subj_graphics_kz", label: "Пән: Графика", x: 110, y: 225, style: "text-sm font-bold" },
      { key: "subj_elective_kz", label: "Пән: Таңдау курс", x: 110, y: 230, style: "text-sm font-bold" },
      { key: "director", label: "Директор", x: 40, y: 250 },
      { key: "deputy", label: "Орынбасар", x: 40, y: 260 },
      { key: "class_teacher", label: "Сынып жетекші", x: 40, y: 270 }
    ]
  },
  attestat_9_app_ru: {
    id: "attestat_9_app_ru",
    name: "ҚОСЫМША 🇷🇺",
    width: 210,
    height: 297,
    type: "appendix",
    lang: "ru",
    bgImage: "app_ru",
    fields: [
      { key: "attestat_number", label: "№ Аттестата", x: 150, y: 25, style: "text-red-900 font-bold" },
      { key: "fullname", label: "ФИО", x: 40, y: 40, style: "font-bold" },
      { key: "location_ru_school", label: "Школа/Город", x: 40, y: 50, style: "text-sm w-[80mm]" },
      { key: "language_ru", label: "Язык обучения", x: 40, y: 180, style: "text-sm" },
      { key: "kurs_ru", label: "Название курса", x: 40, y: 210, style: "text-sm" },
      { key: "subjects_container_left", label: "Список (Левый: 1-16)", x: 20, y: 70, isContainer: true, columns: 2, colIndex: 0 },
      { key: "subjects_container_right", label: "Список (Правый: 17-22)", x: 110, y: 70, isContainer: true, columns: 2, colIndex: 1 },
      { key: "subj_drawing_ru", label: "Пән: Худ. труд", x: 20, y: 220, style: "text-sm font-bold" },
      { key: "subj_pe_ru", label: "Пән: Физ. культура", x: 20, y: 225, style: "text-sm font-bold" },
      { key: "subj_nvp_ru", label: "Пән: НВП", x: 20, y: 230, style: "text-sm font-bold" },
      { key: "subj_business_ru", label: "Пән: Основы предпр.", x: 110, y: 220, style: "text-sm font-bold" },
      { key: "subj_graphics_ru", label: "Пән: Графика", x: 110, y: 225, style: "text-sm font-bold" },
      { key: "subj_elective_ru", label: "Пән: Курс по выбору", x: 110, y: 230, style: "text-sm font-bold" },
      { key: "director", label: "Директор", x: 40, y: 250 },
      { key: "deputy", label: "Заместитель", x: 40, y: 260 },
      { key: "class_teacher", label: "Кл. руководитель", x: 40, y: 270 }
    ]
  }
};

export const BACKGROUND_IMAGES = {
  titul: "https://i.imgur.com/example_titul.png",
  app_kz: "https://i.imgur.com/example_app_kz.png",
  app_ru: "https://i.imgur.com/example_app_ru.png"
};

export const formatGrade = (val: string, lang: 'kz' | 'ru' = 'kz') => {
  if (!val) return "";
  const v = String(val).toUpperCase().trim();
  const map: any = {
    "5": { kz: "5 (өте жақсы)", ru: "5 (отлично)" },
    "4": { kz: "4 (жақсы)", ru: "4 (хорошо)" },
    "3": { kz: "3 (қанағаттанарлық)", ru: "3 (удовлетворительно)" },
    "ЕСП": { kz: '"есептелді"', ru: '"зачтено"' },
    "ОЖ": { kz: '"оқыған жоқ"', ru: '"не обучался(ась)"' },
    "Б": { kz: '"босатылған"', ru: '"освобождён(а)"' }
  };
  return map[v]?.[lang] || v;
};
