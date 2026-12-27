// Public landing pages; legacy hash links remain supported.
export const pages = {
  home: ["Eastern Orthodoxy in Kurdistan", "Discover Eastern Orthodox Christianity, the Bible, saints, Church Fathers and Eastern Orthodox traditions in Kurdish, English and Georgian."],
  bible: ["Kurdish Eastern Orthodox Bible", "Read Holy Scripture in Sorani Kurdish and other available Bible editions, with Eastern Orthodox study resources."],
  saints: ["Eastern Orthodox Saints and Church Fathers", "Explore the lives, writings and teachings of Eastern Orthodox saints and Church Fathers."],
  fathers: ["Church Fathers’ Quotes", "Read quotations and teachings from the Church Fathers in the Eastern Orthodox Christian tradition."],
  discover: ["Discover Eastern Orthodox Christianity", "Explore Eastern Orthodox Christian history, theology, reading resources and tradition."],
  doctrine: ["Eastern Orthodox Christian Doctrine", "Learn about the teachings and beliefs of Eastern Orthodox Christianity."],
  prayers: ["Eastern Orthodox Christian Prayers", "Explore Eastern Orthodox Christian prayers and devotional resources in Kurdish and other available languages."],
  councils: ["Ecumenical Councils", "Learn about the ecumenical councils of the Eastern Orthodox Church and their teachings."],
  history: ["Eastern Orthodox Church History", "Explore the history and heritage of Eastern Orthodox Christianity."],
  about: ["About Eastern Orthodoxy in Kurdistan", "Learn about the Eastern Orthodoxy in Kurdistan educational project and its resources."],
  reading: ["Eastern Orthodox Reading Library", "Discover Eastern Orthodox Christian reading resources and writings."],
  calendar: ["Eastern Orthodox Church Calendar", "Feasts and fasts of the Eastern Orthodox Church year on the old calendar."],
  books: ["Eastern Orthodox Christian Books", "Read and download Eastern Orthodox Christian books."],
  sources: ["Eastern Orthodox Christian Sources", "Explore source references for Eastern Orthodox Christian learning."]
};
export function publicHref(page) {
  return page === "home" ? "/" : Object.hasOwn(pages, page) ? "/" + page + "/" : "#" + page;
}
export function routeFromLocation(loc) {
  const hash = loc.hash.slice(1);
  if (hash) return hash;
  const path = loc.pathname.replace(/^\/+|\/+$/g, "");
  return Object.hasOwn(pages, path) ? path : "home";
}
export function seoTitle(page) {
  return page === "home" ? "Eastern Orthodoxy in Kurdistan | ئۆرتۆدۆکسی ڕۆم لە کوردستان" :
    Object.hasOwn(pages, page) ? pages[page][0] + " | Eastern Orthodoxy in Kurdistan" : "Eastern Orthodoxy in Kurdistan";
}
