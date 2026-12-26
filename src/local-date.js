// Many browsers have no Sorani (and some no Georgian) date names, so those are written out here.
const names = {
  kmr: {
    days: ["Yekşem", "Duşem", "Sêşem", "Çarşem", "Pêncşem", "În", "Şemî"],
    months: ["Rêbendan", "Reşemî", "Adar", "Avrêl", "Gulan", "Pûşper", "Tîrmeh", "Gelawêj", "Rezber", "Kewçêr", "Sermawez", "Berfanbar"],
    day: (date, month) => `${date} ${month}`, comma: ", ",
  },
  ckb: {
    days: ["یەکشەممە", "دووشەممە", "سێشەممە", "چوارشەممە", "پێنجشەممە", "هەینی", "شەممە"],
    months: ["کانوونی دووەم", "شوبات", "ئازار", "نیسان", "ئایار", "حوزەیران", "تەممووز", "ئاب", "ئەیلوول", "تشرینی یەکەم", "تشرینی دووەم", "کانوونی یەکەم"],
    day: (date, month) => `${date}ی ${month}`, comma: "، ",
  },
  ka: {
    days: ["კვირა", "ორშაბათი", "სამშაბათი", "ოთხშაბათი", "ხუთშაბათი", "პარასკევი", "შაბათი"],
    months: ["იანვარი", "თებერვალი", "მარტი", "აპრილი", "მაისი", "ივნისი", "ივლისი", "აგვისტო", "სექტემბერი", "ოქტომბერი", "ნოემბერი", "დეკემბერი"],
    day: (date, month) => `${date} ${month}`, comma: ", ",
  },
};

export function formatDay(time, language, options) {
  const own = names[language];
  if (!own) return new Intl.DateTimeFormat(language === "ru" ? "ru-RU" : "en-GB", { timeZone: "UTC", ...options }).format(time);
  const date = new Date(time);
  let text = own.day(date.getUTCDate(), own.months[date.getUTCMonth()]);
  if (options.year) text += ` ${date.getUTCFullYear()}`;
  return options.weekday ? `${own.days[date.getUTCDay()]}${own.comma}${text}` : text;
}
