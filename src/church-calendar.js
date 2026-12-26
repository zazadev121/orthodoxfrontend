// Orthodox church calendar on the Julian (old) calendar, as used by the Church of
// Georgia, which the community's priest serves. Valid 1900–2099.
import { translated } from "./localize.js";

const DAY = 86400000;
// Days the Julian calendar runs behind the civil one. Set to 0 for the new calendar.
export const OLD_CALENDAR_OFFSET = 13;
export const churchTime = time => time - OLD_CALENDAR_OFFSET * DAY;
const utc = (y, m, d) => Date.UTC(y, m - 1, d);

export function pascha(year) {
  const c = year % 19, d = (19 * c + 15) % 30;
  const e = (2 * (year % 4) + 4 * (year % 7) - d + 34) % 7;
  return utc(year, Math.floor((d + e + 114) / 31), ((d + e + 114) % 31) + 1) + 13 * DAY;
}

// [en, ckb, ka, ru]
const fixed = {
  "1-1": ["Circumcision of Christ · Saint Basil the Great", "خەتەنەکردنی مەسیح · پایەپیرۆز باسیلی مەزن", "უფლის წინადაცვეთა · წმ. ბასილი დიდი", "Обрезание Господне · свт. Василий Великий"],
  "1-6": ["Theophany of the Lord", "دەرکەوتنی خودا (سیۆفانی)", "ნათლისღება", "Богоявление"],
  "1-30": ["The Three Holy Hierarchs", "سێ مامۆستا گەورەکەی کڵێسا", "სამი მღვდელმთავარი", "Собор трёх святителей"],
  "2-2": ["Meeting of the Lord in the Temple", "پێشکەشکردنی مەسیح لە پەرستگا", "მირქმა", "Сретение Господне"],
  "3-25": ["Annunciation to the Theotokos", "مژدەدان بە دایکی خودا", "ხარება", "Благовещение"],
  "6-24": ["Nativity of John the Forerunner", "لەدایکبوونی یەحیای پێشڕەو", "იოანე ნათლისმცემლის შობა", "Рождество Иоанна Предтечи"],
  "6-29": ["The Apostles Peter and Paul", "نێردراوان پەترۆس و پۆڵس", "მოციქულები პეტრე და პავლე", "Апостолы Пётр и Павел"],
  "8-6": ["Transfiguration of the Lord", "گۆڕانی ڕواڵەتی مەسیح", "ფერისცვალება", "Преображение Господне"],
  "8-15": ["Dormition of the Theotokos", "نوستنی دایکی خودا", "მიძინება ღვთისმშობლისა", "Успение Богородицы"],
  "8-29": ["Beheading of John the Forerunner", "سەربڕینی یەحیای پێشڕەو", "იოანე ნათლისმცემლის თავისკვეთა", "Усекновение главы Иоанна Предтечи"],
  "9-8": ["Nativity of the Theotokos", "لەدایکبوونی دایکی خودا", "ღვთისმშობლის შობა", "Рождество Богородицы"],
  "9-14": ["Elevation of the Holy Cross", "بەرزکردنەوەی خاچی پیرۆز", "ჯვართამაღლება", "Воздвижение Креста"],
  "11-21": ["Entrance of the Theotokos into the Temple", "هاتنی دایکی خودا بۆ پەرستگا", "ღვთისმშობლის ტაძრად მიყვანება", "Введение во храм"],
  "12-6": ["Saint Nicholas of Myra", "پایەپیرۆز نیکۆلاسی میرا", "წმ. ნიკოლოზი", "Свт. Николай Чудотворец"],
  "12-25": ["Nativity of Christ", "لەدایکبوونی مەسیح", "ქრისტეს შობა", "Рождество Христово"],
  "12-26": ["Synaxis of the Theotokos", "کۆبوونەوەی ڕێزگرتن لە دایکی خودا", "ღვთისმშობლის კრება", "Собор Богородицы"],
  "12-27": ["Saint Stephen the First Martyr", "پایەپیرۆز ستیفانۆس، یەکەم شەهید", "წმ. სტეფანე პირველმოწამე", "Первомученик Стефан"],
};
const movable = {
  "-8": ["Lazarus Saturday", "شەممەی لازەر", "ლაზარეს შაბათი", "Лазарева суббота"],
  "-7": ["Entry into Jerusalem (Palm Sunday)", "یەکشەممەی چڵە دارخورما", "ბზობა", "Вход Господень в Иерусалим"],
  "-2": ["Great and Holy Friday", "هەینی مەزن", "წითელი პარასკევი", "Великая пятница"],
  "0": ["Holy Pascha, the Resurrection of Christ", "جەژنی هەستانەوە (پاسخا)", "აღდგომა", "Светлое Христово Воскресение"],
  "39": ["Ascension of the Lord", "بەرزبوونەوەی مەسیح بۆ ئاسمان", "ამაღლება", "Вознесение Господне"],
  "49": ["Holy Pentecost", "پەنجاهەمین (هاتنی ڕۆحی پیرۆز)", "სულთმოფენობა", "Троица, Пятидесятница"],
  "56": ["All Saints", "هەموو پایەپیرۆزان", "ყოველთა წმინდანთა", "Всех святых"],
};
const fasts = {
  lent: ["Great Lent and Holy Week", "ڕۆژووی گەورە", "დიდი მარხვა", "Великий пост"],
  apostles: ["Apostles’ Fast", "ڕۆژووی نێردراوان", "პეტრე-პავლობის მარხვა", "Петров пост"],
  dormition: ["Dormition Fast", "ڕۆژووی دایکی خودا", "მარიამობის მარხვა", "Успенский пост"],
  nativity: ["Nativity Fast", "ڕۆژووی لەدایکبوون", "საშობაო მარხვა", "Рождественский пост"],
  weekly: ["Wednesday and Friday fast", "ڕۆژووی چوارشەممە و هەینی", "ოთხშაბათ-პარასკევის მარხვა", "Пост в среду и пятницу"],
  day: ["Fast day", "ڕۆژی ڕۆژوو", "მარხვის დღე", "Постный день"],
  cheese: ["Cheese week: no meat", "هەفتەی پەنیر: بێ گۆشت", "ყველიერი: ხორცის გარეშე", "Сырная седмица: без мяса"],
  free: ["No fasting", "ڕۆژوو نییە", "მარხვა არ არის", "Поста нет"],
};
const column = language => Math.max(0, ["en", "ckb", "ka", "ru"].indexOf(language));
// Kurmanji is looked up from the English name; the tables above hold the other four.
const name = (row, language) => language === "kmr" ? translated(row[0], "kmr") : row[column(language)];

export function dayInfo(time, language = "en") {
  // Fixed feasts follow the church date; weekdays and Pascha follow the real day.
  const date = new Date(time), church = new Date(churchTime(time));
  const m = church.getUTCMonth() + 1, d = church.getUTCDate();
  const easter = pascha(date.getUTCFullYear());
  const offset = Math.round((time - easter) / DAY);
  const md = m * 100 + d, weekday = date.getUTCDay();
  const feasts = [movable[offset], fixed[`${m}-${d}`]].filter(Boolean).map(f => name(f, language));
  let fast = "free";
  const fastFree = (offset >= 0 && offset <= 6) || (offset >= 49 && offset <= 55) ||
    (offset >= -70 && offset <= -64) || md >= 1225 || md <= 104;
  if (offset >= -48 && offset < 0) fast = "lent";
  else if (offset >= -55 && offset <= -49) fast = "cheese";
  else if (offset >= 57 && md <= 628) fast = "apostles";
  else if (md >= 801 && md <= 814) fast = "dormition";
  else if (md >= 1115 && md <= 1224) fast = "nativity";
  else if ([105, 829, 914].includes(md)) fast = "day";
  else if (!fastFree && (weekday === 3 || weekday === 5)) fast = "weekly";
  return { time, feasts, fast, fastLabel: name(fasts[fast], language), pascha: offset === 0 };
}

export const todayUTC = (now = new Date()) => utc(now.getFullYear(), now.getMonth() + 1, now.getDate());

export function upcomingFeasts(from, language, count = 5) {
  const list = [];
  for (let n = 1; n <= 400 && list.length < count; n++) {
    const info = dayInfo(from + n * DAY, language);
    if (info.feasts.length) list.push(info);
  }
  return list;
}
