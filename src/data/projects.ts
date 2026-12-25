// Єдине джерело даних про ЖК.
// Умови, адреси, відділи й графіки: публічні дані сайту забудовника.
// Висоту фасаду, довжину смуги й площу фігур рахують компоненти з цих чисел.

export type CityId = "if" | "cv";
export type ClassId = "comfort" | "premium";

export interface Phone { display: string; tel: string }

export interface Department {
  id: string;
  /** Назва ЖК у виборі контактів */
  name: string;
  city: CityId;
  phones: Phone[];
  /** Адреса відділу продажу */
  office: string;
  route?: string;
  hours?: string[];
}

export interface Project {
  id: string;
  name: string;
  /** Черга або версія, яку показуємо окремо від назви */
  phase?: string;
  city: CityId;
  /** Адреса з населеним пунктом */
  address: string;
  classId?: ClassId;
  /** Найдовший строк розтермінування, місяців. Немає даних, немає смуги */
  months?: number;
  /** Перший внесок, % */
  deposit?: number;
  status?: string;
  sold?: boolean;
  department: string;
  /** Ім'я набору кадрів у src/assets/crops */
  image?: string;
  /** Підпис на вулиці першого екрана */
  street?: { label: string; note?: string; mobile?: boolean };
}

/** Кінець шкали, місяців: найдовший строк у підборі */
export const SCALE_MONTHS = 30;
export const SCALE_TICKS = [0, 12, 18, 24, 30];

export const cityName: Record<CityId, string> = { if: "Івано-Франківськ і передмістя", cv: "Чернівці" };
export const className: Record<ClassId, string> = { comfort: "Комфорт", premium: "Преміум" };

const phone = (display: string): Phone => ({ display, tel: `+38${display.replace(/\s/g, "")}` });

const IF = "Івано-Франківськ";
const officePhone = phone("077 197 70 70");

export const centralOffice: Department = {
  id: "central",
  name: "Центральний офіс",
  city: "if",
  phones: [officePhone],
  office: `${IF}, вул. Хотинська, 47`,
  route: "https://maps.app.goo.gl/fMDfP4UkNotnUMfcA",
  hours: ["пн–пт 9:00–17:30"],
};

export const landEmail = "yarkovytsya.ua@gmail.com";

export const departments: Department[] = [
  // Для цих двох відділів точку на карті уточнюємо, тому маршруту немає.
  { id: "avtohraf", name: "Автограф", city: "if", phones: [officePhone], office: `${IF}, вул. Хотинська, 47`, route: "https://maps.app.goo.gl/NMq7E7m9b6LV2U8b7", hours: ["пн–пт 9:00–17:00"] },
  { id: "akvareli", name: "Акварелі", city: "if", phones: [phone("050 033 12 88")], office: `${IF}, вул. Пасічна, 30`, route: "https://maps.app.goo.gl/MBN3926rhi1ijeap8", hours: ["пн–пт 9:00–19:00", "сб 10:00–14:00"] },
  { id: "alpiiskyi", name: "Альпійський", city: "if", phones: [phone("077 111 10 78")], office: `${IF}, вул. 22 Січня, 3, новий офісний центр на набережній`, route: "https://maps.app.goo.gl/pWT6YQvG6je6ekmQ9", hours: ["пн–пт 9:00–17:00"] },
  { id: "kaskad-yarko", name: "Каскад Ярко", city: "if", phones: [phone("067 210 08 00"), phone("050 378 40 70")], office: `${IF}, вул. Василіянок, 15, 4 поверх`, route: "https://maps.app.goo.gl/6ECsZbdy9kyYseBAA", hours: ["пн–пт 9:00–17:30"] },
  { id: "klubnyi-budynok", name: "Клубний будинок", city: "if", phones: [phone("050 777 99 07")], office: `${IF}, перетин вул. Південний бульвар і вул. Тичини`, route: "https://maps.app.goo.gl/7dRoVMt8EU4ozu5Z9", hours: ["пн–пт 9:00–19:00", "сб 10:00–14:00"] },
  { id: "lypky-2", name: "Липки-2", city: "if", phones: [phone("068 155 66 77")], office: `${IF}, вул. Мазепи, 168` },
  { id: "lypky-premium", name: "Липки Premium", city: "if", phones: [phone("077 111 10 78")], office: `${IF}, вул. 22 Січня, 3, Office Centre на набережній`, route: "https://maps.app.goo.gl/1L5JufhpyXcPraB7A" },
  { id: "lypski-vezhi", name: "Липські вежі", city: "if", phones: [phone("097 783 07 73")], office: `${IF}, вул. Військових Ветеранів, 10Б` },
  { id: "novi-vovchyntsi", name: "Нові Вовчинці", city: "if", phones: [phone("067 848 08 05")], office: "Вовчинець, вул. Потічна, 17", route: "https://maps.app.goo.gl/UPnQ4e6UXfH8RoSi7", hours: ["пн–пт 9:30–17:00"] },
  { id: "opryshivska-sloboda", name: "Опришівська Слобода", city: "if", phones: [phone("095 778 80 09")], office: `${IF}, вул. Блавацького, 6г`, route: "https://maps.app.goo.gl/8g3JkcQ8q4dWwyEf8", hours: ["пн–пт 9:00–18:00", "сб 9:00–13:00"] },
  { id: "yarko-premium", name: "ЯРКО. premium", city: "if", phones: [officePhone], office: `${IF}, вул. Хотинська, 47`, route: "https://maps.app.goo.gl/NMq7E7m9b6LV2U8b7", hours: ["пн–пт 9:00–17:00"] },
  { id: "yarko-tsentr", name: "ЯРКО Центр", city: "if", phones: [phone("050 777 99 07")], office: `${IF}, перетин вул. Південний бульвар і вул. Тичини`, route: "https://maps.app.goo.gl/7dRoVMt8EU4ozu5Z9", hours: ["пн–пт 9:00–19:00", "сб 10:00–14:00"] },
  { id: "green-park", name: "Green Park", city: "if", phones: [phone("098 848 08 05")], office: `${IF}, вул. Селянська, 28`, route: "https://maps.app.goo.gl/Y6gUuoa1gUY5PmM76", hours: ["пн–пт 9:30–17:00"] },
  { id: "lake-park", name: "Lake Park", city: "if", phones: [phone("068 720 00 77")], office: `${IF}, вул. Мазепи, 164, корп. 1, біля в’їзду в містечко Липки`, route: "https://maps.app.goo.gl/1zCJJQu8x8Ydjj9L8", hours: ["пн–пт 9:00–17:00"] },
  { id: "park-avenue", name: "Park Avenue", city: "if", phones: [phone("068 720 07 77")], office: `${IF}, вул. Мазепи, 164, корп. 1, біля в’їзду в містечко Липки`, route: "https://maps.app.goo.gl/k57S9yKHtR7KHsYq5", hours: ["пн–пт 9:00–17:00"] },
  { id: "prime-hills", name: "PRIME HILLS", city: "if", phones: [phone("067 848 08 05")], office: `${IF}, вул. Потічна, 9`, route: "https://maps.app.goo.gl/mg8gvYWL4xbexZ3Y6" },
  { id: "uptown", name: "UPTOWN", city: "cv", phones: [phone("050 777 48 55")], office: "Чернівці, вул. Кармелюка, 78", route: "https://maps.app.goo.gl/Gm6kdwpnn12He9fq7", hours: ["пн–пт 9:00–17:00"] },
];

export const projects: Project[] = [
  { id: "kaskad-yarko-5", name: "Каскад Ярко (5 черга)", city: "if", address: `${IF}, вул. Бугая, 39`, classId: "comfort", months: 24, deposit: 30, department: "kaskad-yarko", image: "kaskad-yarko-5", street: { label: "Каскад Ярко" } },
  { id: "yarko-premium", name: "ЯРКО. premium", city: "if", address: `${IF}, вул. Тичини`, classId: "premium", status: "Pre-sale", department: "yarko-premium" },
  // Показуємо лише місто.
  { id: "avtohraf", name: "Автограф", city: "if", address: IF, classId: "premium", months: 24, deposit: 30, department: "avtohraf", image: "avtohraf", street: { label: "Автограф" } },
  { id: "park-avenue", name: "Park Avenue", city: "if", address: `${IF}, вул. Дорошенка, 27`, classId: "premium", months: 8, deposit: 30, department: "park-avenue", image: "park-avenue", street: { label: "Park Avenue", mobile: true } },
  { id: "uptown", name: "UPTOWN", city: "cv", address: "Чернівці, вул. Кармелюка, 78", classId: "premium", months: 25, deposit: 30, department: "uptown", image: "uptown", street: { label: "UPTOWN", note: "Чернівці", mobile: true } },
  { id: "klubnyi-budynok", name: "Клубний будинок (II черга)", city: "if", address: `${IF}, вул. Заклинських, 3`, classId: "comfort", status: "Старт продажу", department: "klubnyi-budynok" },
  { id: "prime-hills", name: "PRIME HILLS", city: "if", address: "Вовчинець, вул. Бандери", classId: "premium", status: "Pre-sale", department: "prime-hills" },
  { id: "kaskad-yarko-3", name: "Каскад Ярко (3 черга)", city: "if", address: `${IF}, вул. Василя Симоненка`, classId: "comfort", months: 24, deposit: 30, department: "kaskad-yarko" },
  { id: "yarko-tsentr", name: "ЯРКО Центр", city: "if", address: `${IF}, вул. Сонячна, 56`, status: "Усі квартири продано", sold: true, department: "yarko-tsentr" },
  { id: "opryshivska-sloboda", name: "Опришівська Слобода", phase: "Нова історія", city: "if", address: `${IF}, вул. Блавацького, 6г`, classId: "comfort", months: 22, deposit: 30, department: "opryshivska-sloboda", image: "opryshivska-nova-istoriia", street: { label: "Опри\u00ADшівська Слобода" } },
  { id: "akvareli", name: "Акварелі", city: "if", address: `${IF}, вул. Пасічна, 30`, classId: "comfort", months: 30, deposit: 30, department: "akvareli", image: "akvareli", street: { label: "Акварелі", mobile: true } },
  { id: "lake-park", name: "Lake Park", city: "if", address: `${IF}, вул. Мазепи, 157/1-159`, classId: "comfort", months: 23, deposit: 30, department: "lake-park", image: "lake-park", street: { label: "Lake Park", mobile: true } },
  // Клас комплексу.
  { id: "lypky-premium", name: "Липки Premium", city: "if", address: IF, classId: "premium", months: 22, deposit: 30, department: "lypky-premium", image: "lypky-premium", street: { label: "Липки Premium" } },
  { id: "lypski-vezhi", name: "Липські вежі", city: "if", address: `${IF}, вул. Василя Стефаника`, classId: "premium", department: "lypski-vezhi" },
  { id: "green-park", name: "Green Park", city: "if", address: `${IF}, вул. Селянська, 28`, classId: "comfort", months: 17, deposit: 30, department: "green-park", image: "green-park", street: { label: "Green Park", mobile: true } },
  { id: "alpiiskyi", name: "Альпійський", city: "if", address: `${IF}, вул. Федьковича, 57`, classId: "comfort", months: 18, deposit: 10, department: "alpiiskyi", image: "alpiiskyi", street: { label: "Альпій\u00ADський" } },
  { id: "novi-vovchyntsi", name: "Нові Вовчинці", city: "if", address: "Вовчинець, вул. Потічна, 17", classId: "premium", months: 15, deposit: 30, department: "novi-vovchyntsi", image: "novi-vovchyntsi", street: { label: "Нові Вовчинці" } },
  { id: "lypky-2", name: "Липки-2", city: "if", address: `${IF}, вул. Василя Стефаника`, classId: "comfort", department: "lypky-2" },
];

export type TermProject = Project & { months: number };
const hasTerm = (p: Project): p is TermProject => p.months !== undefined;

/** Підбір: від довшого строку до коротшого, порядок рівних як на сайті клієнта */
export const withTerm = projects.filter(hasTerm).sort((a, b) => b.months - a.months);
export const withoutTerm = projects.filter((p) => !hasTerm(p)).sort((a, b) => Number(!!a.sold) - Number(!!b.sold));

/** Вулиця: від коротшого строку до довшого */
export const street = projects.filter(hasTerm).filter((p) => p.street)
  .sort((a, b) => a.months - b.months);

export const departmentOf = (p: Project): Department => {
  const found = departments.find((d) => d.id === p.department);
  if (!found) throw new Error(`Немає відділу продажу для «${p.name}»`);
  return found;
};

/** Мінімальні площі, м² */
export const propertyTypes = [
  { name: "Паркомісце", area: 15, home: false },
  { name: "Комерція", area: 20, home: false },
  { name: "1-кімнатна", area: 35, home: true },
  { name: "З терасою", area: 50, home: true },
  { name: "2-кімнатна", area: 54, home: true },
  { name: "3-кімнатна", area: 64, home: true },
];

// Від найновішого.
export const delivered = [
  { name: "Липки", year: 2022, street: "вул. Мазепи", image: "delivered-lypky" },
  { name: "Опришівська Слобода (перша черга)", year: 2020, street: "вул. О. Блавацького", image: "delivered-opryshivska-sloboda" },
  { name: "Калинова Слобода", year: 2017, street: "вул. Двірська", image: "delivered-kalynova-sloboda" },
];

export const socials = [
  { name: "Instagram", url: "https://www.instagram.com/yarkovytsya_developer/" },
  { name: "Facebook", url: "https://www.facebook.com/bk.yarkovytsya" },
  { name: "TikTok", url: "https://www.tiktok.com/@yarkovytsya.com.ua" },
  { name: "YouTube", url: "https://www.youtube.com/@yarkovytsya" },
];

export const nav = [
  { href: "#projects", label: "Проєкти" },
  { href: "#property-types", label: "Квартири й комерція" },
  { href: "#delivered", label: "Здані ЖК" },
  { href: "#developer", label: "Про компанію" },
  { href: "#contacts", label: "Контакти" },
];
