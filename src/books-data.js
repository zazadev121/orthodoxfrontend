// The library shelf. To add a book, put the PDF in public/books/ and add an entry here:
// { id: "short-name", file: "/books/short-name.pdf", size: "2.4 MB", language: "ckb",
//   image: optional cover picture, translator: optional,
//   topics: ids from book-topics.js,
//   cover: "wine" | "forest" | "night" | "umber", title: "...", author: "..." }
export const books = [
  {"id": "dijmin-di-hundure-me-da", "topics": ["spiritual", "virtues"], "language": "kmr", "title": "“Dijmin di hundur’ê me da ye: guh nede wî”", "author": "Dîyonîsîyos (Kalambokas)", "translator": "Werger: Madaî (Mehemdî)", "cover": "night", "file": "/books/dijmin-di-hundure-me-da.pdf", "size": "6.5 MB", "image": "/books/covers/dijmin-di-hundure-me-da.jpg", "pages": 24, "pageSize": [1000, 1401]},
  {"id": "serafime-sarovi", "topics": ["spiritual", "virtues", "prayer"], "language": "kmr", "title": "Derbarê armanca jîyana Mesîhîtîyê da", "author": "Sêrafîmê Sarovî", "translator": "Werger: Madaî (Mehemdî)", "cover": "forest", "file": "/books/serafime-sarovi.pdf", "size": "7.1 MB", "image": "/books/covers/serafime-sarovi.jpg", "pages": 68, "pageSize": [1000, 1401]},
  {"id": "101-kurtegotin", "topics": ["god", "christ", "spiritual", "virtues", "prayer", "fasting"], "language": "kmr", "title": "101 kurtegotinên Bavên Pîroz yên Kilîseyê", "author": "Bavên Kilîseyê", "translator": "Werger: Madaî (Mehemdî)", "cover": "wine", "file": "/books/101-kurtegotin.pdf", "size": "2.5 MB", "image": "/books/covers/101-kurtegotin.jpg", "pages": 48, "pageSize": [743, 1031]},
  {"id": "nimejname", "topics": ["prayer"], "language": "kmr", "title": "Nimêjnameya mesîhîyên ortodoks", "author": "", "translator": "Werger: K’eşîş Madaî", "cover": "wine", "file": "/books/nimejname.pdf", "size": "1.4 MB", "image": "/books/covers/nimejname.jpg", "pages": 32, "pageSize": [743, 1031]},
  {"id": "nimeja-isake-ninewi", "topics": ["spiritual", "prayer"], "language": "kmr", "title": "Nimêja Xwedêp’erest Îsakê Nînewî", "author": "Îsakê Nînewî", "translator": "Werger: Madaî (Mehemdî)", "cover": "umber", "file": "/books/nimeja-isake-ninewi.pdf", "size": "1.1 MB", "image": "/books/covers/nimeja-isake-ninewi.jpg", "pages": 56, "pageSize": [743, 1031]},
  {"id": "ruhe-xwe-amade-bike", "topics": ["spiritual", "virtues"], "language": "kmr", "title": "Ruhê xwe ji ceribandinê ra amade bike", "author": "Nîkolozê Pîroz ê Japonî", "translator": "Werger: Madaî Mehemdî", "cover": "umber", "file": "/books/ruhe-xwe-amade-bike.pdf", "size": "5.9 MB", "image": "/books/covers/ruhe-xwe-amade-bike.jpg", "pages": 10, "pageSize": [991, 1406]},
  {"id": "ci-ye-kilise", "topics": ["trinity", "christ", "history", "orthodoxy", "heresies", "protestantism", "catholicism"], "language": "kmr", "title": "Çi ye Kilîseyê Ortodoksî?", "author": "", "translator": "", "cover": "night", "image": "/books/covers/ci-ye-kilise.jpg", "file": "/books/ci-ye-kilise.pdf", "size": "0.9 MB", "pages": 2, "pageSize": [1800, 1391]},
];

export const shelves = ["ckb", "kmr", "en", "ru", "ka"];
export const coverTones = ["wine", "forest", "night", "umber"];
