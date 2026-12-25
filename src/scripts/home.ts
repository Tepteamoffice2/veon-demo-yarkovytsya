// Підбір ЖК, відкриття рядків, вибір відділу, шапка й нижня панель.
// Без цього файла вся інформація лишається видимою.

type State = { city: string; klass: string; term: string; sold: boolean };

const $ = <T extends HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends HTMLElement>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)];

const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const phoneSize = matchMedia("(max-width: 767px)");
const wide = matchMedia("(min-width: 1024px)");
const MOBILE_FIRST = 6;
const EASE = "cubic-bezier(.2,.7,.2,1)";

const form = $<HTMLFormElement>("[data-filters]");
const rows = $$("[data-row]");
const groups = $$("[data-group]");
const count = $("[data-count]");
const noTerm = $("[data-no-term]");
const reset = $<HTMLButtonElement>("[data-reset]");
const empty = $("[data-empty]");
const more = $<HTMLButtonElement>("[data-more]");
const streetLine = $("[data-street]");
let expanded = false;

const read = (): State => {
  const data = new FormData(form!);
  return { city: String(data.get("city")), klass: String(data.get("class")), term: String(data.get("term")), sold: data.has("sold") };
};

const write = (next: Partial<State>) => {
  if (!form) return;
  const pick = (name: string, value?: string) => {
    if (value === undefined) return;
    const input = form.querySelector<HTMLInputElement>(`input[name="${name}"][value="${value}"]`);
    if (input) input.checked = true;
  };
  pick("city", next.city); pick("class", next.klass); pick("term", next.term);
  if (next.sold !== undefined) form.querySelector<HTMLInputElement>('input[name="sold"]')!.checked = next.sold;
};

const matches = (row: HTMLElement, s: State) => {
  const { city, class: klass, months, sold } = row.dataset;
  if (sold !== undefined && !s.sold) return false;
  if (s.city !== "all" && city !== s.city) return false;
  if (s.klass !== "all" && klass !== s.klass) return false;
  if (s.term !== "all") {
    const [min, max] = s.term.split("-").map(Number);
    if (!months || +months < min || +months > max) return false;
  }
  return true;
};

const apply = (animate = true) => {
  if (!form) return;
  const s = read();
  const before = new Map(rows.filter((r) => r.offsetParent).map((r) => [r, r.getBoundingClientRect().top]));

  const found = rows.filter((r) => matches(r, s));
  const limited = phoneSize.matches && !expanded;
  const shown = new Set(limited ? found.slice(0, MOBILE_FIRST) : found);
  for (const r of rows) {
    r.hidden = !shown.has(r);
    r.classList.toggle("is-shown", shown.has(r));
  }
  for (const g of groups) g.hidden = !rows.some((r) => g.contains(r) && shown.has(r));

  const rest = found.length - shown.size;
  if (more) { more.hidden = rest === 0; more.textContent = `Показати ще ${rest}`; }
  if (count) count.textContent = `Знайдено ${found.length} ЖК`;
  if (noTerm) {
    const n = s.term === "all" ? 0 : rows.filter((r) => !r.dataset.months && r.dataset.sold === undefined && matches(r, { ...s, term: "all" })).length;
    noTerm.textContent = n ? `Ще ${n} ЖК без указаного строку: умови підкаже відділ продажу` : "";
    noTerm.hidden = n === 0;
  }
  if (reset) reset.hidden = s.city === "all" && s.klass === "all" && s.term === "all" && !s.sold;
  if (empty) empty.hidden = found.length > 0;
  if (streetLine) streetLine.dataset.city = s.city;

  if (!animate || reduced.matches) return;
  for (const r of shown) {
    const old = before.get(r);
    if (phoneSize.matches || old === undefined) {
      r.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: EASE });
    } else {
      const shift = old - r.getBoundingClientRect().top;
      if (shift) r.animate([{ transform: `translateY(${shift}px)` }, { transform: "none" }], { duration: 320, easing: EASE });
    }
  }
};

const setOpen = (row: HTMLElement, open: boolean, animate = true) => {
  const button = $<HTMLButtonElement>("[data-toggle]", row);
  if (!button) return;
  row.classList.toggle("is-open", open);
  row.classList.toggle("is-opening", open && animate);
  button.setAttribute("aria-expanded", String(open));
};

/** Показати ЖК незалежно від поточних фільтрів */
const reveal = (id: string) => {
  const row = document.getElementById(`zhk-${id}`);
  if (!row) return;
  expanded = true;
  write({ city: "all", klass: "all", term: "all", sold: row.dataset.sold !== undefined });
  apply(false);
  setOpen(row, true);
  (row.querySelector<HTMLElement>("[data-toggle]") ?? row.querySelector<HTMLElement>("h3"))?.focus({ preventScroll: true });
};

form?.addEventListener("change", () => { expanded = false; apply(); });
form?.addEventListener("submit", (e) => e.preventDefault());
form?.addEventListener("reset", () => setTimeout(() => {
  expanded = false; apply();
  form.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true });
}));
$("[data-reset-all]")?.addEventListener("click", () => form?.reset());
$("[data-show-uptown]")?.addEventListener("click", () => {
  write({ city: "cv", klass: "all", term: "all", sold: false });
  apply();
  const row = document.getElementById("zhk-uptown");
  if (row) { setOpen(row, true); $("[data-toggle]", row)?.focus(); }
});
more?.addEventListener("click", () => {
  const next = rows.find((r) => r.hidden && matches(r, read()));
  expanded = true;
  apply();
  (next?.querySelector<HTMLElement>("[data-toggle]") ?? next?.querySelector<HTMLElement>("h3"))?.focus({ preventScroll: true });
});
phoneSize.addEventListener("change", () => apply(false));

for (const row of rows) {
  $("[data-toggle]", row)?.addEventListener("click", () => setOpen(row, !row.classList.contains("is-open")));
  setOpen(row, false, false);
}
for (const link of $$("[data-pick]")) {
  link.addEventListener("click", (event) => {
    const city = link.dataset.pick!;
    if (city === "keep") return;
    expanded = false;
    write({ city, klass: "all", term: "all", sold: false });
    apply();
    // На телефоні фільтри займають екран: місто вже обране, тому ведемо одразу до результату
    if (city !== "all" && phoneSize.matches && count) {
      event.preventDefault();
      history.pushState(null, "", "#projects");
      count.scrollIntoView({ behavior: reduced.matches ? "instant" : "smooth", block: "start" });
    }
  });
}
for (const link of $$("[data-open]")) link.addEventListener("click", () => reveal(link.dataset.open!));

apply(false);
if (wide.matches && rows[0]) setOpen(rows[0], true, false);
if (location.hash.startsWith("#zhk-")) {
  reveal(location.hash.slice(5));
  document.querySelector(location.hash)?.scrollIntoView({ behavior: "instant" });
}

// Контакти: один вибір, один відділ
const depts = $$("[data-dept]");
const picks = $$("[data-dept-pick]");
const select = $<HTMLSelectElement>("[data-dept-select]");
const choose = (id: string) => {
  for (const d of depts) {
    const on = d.dataset.dept === id;
    d.classList.toggle("is-current", on);
    d.classList.toggle("is-changing", on);
  }
  for (const p of picks) p.setAttribute("aria-pressed", String(p.dataset.deptPick === id));
  if (select) select.value = id;
};
for (const p of picks) p.addEventListener("click", () => choose(p.dataset.deptPick!));
select?.addEventListener("change", () => choose(select.value));
if (select) choose(select.value);

// Вулиця виростає один раз: після зміни ширини екрана анімація не повторюється
Promise.allSettled((streetLine?.getAnimations({ subtree: true }) ?? []).map((a) => a.finished)).then(() => streetLine?.classList.add("is-grown"));

// Мобільне меню
const menu = $<HTMLDetailsElement>("[data-menu]");
menu?.addEventListener("click", (e) => { if ((e.target as HTMLElement).closest("a")) menu.open = false; });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu?.open) { menu.open = false; menu.querySelector("summary")?.focus(); }
});
document.addEventListener("click", (e) => { if (menu?.open && !menu.contains(e.target as Node)) menu.open = false; });

// Шапка отримує біле тло після прокручування, панель працює між підбором і футером
const header = $("[data-header]");
const onScroll = () => header?.classList.toggle("is-stuck", scrollY > 8);
addEventListener("scroll", onScroll, { passive: true });
onScroll();

const bar = $("[data-bar]");
const hero = document.getElementById("hero");
const footer = $("[data-footer]");
const picker = document.getElementById("projects");
if (bar && hero && picker && footer) {
  // У підборі кожен ЖК має свою кнопку дзвінка, тому панель там не показуємо
  const seen = new Map<Element, boolean>([[hero, true], [picker, false], [footer, false]]);
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) seen.set(e.target, e.isIntersecting);
    const on = ![...seen.values()].some(Boolean);
    bar.classList.toggle("is-on", on);
    document.documentElement.style.setProperty("--bar-h", on ? `${bar.offsetHeight}px` : "0px");
  });
  for (const el of seen.keys()) io.observe(el);
}
