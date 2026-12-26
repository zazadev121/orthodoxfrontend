import { localize } from "./localize.js";
// Only recordings supplied and approved by the site editor belong here.
export const climacusAudio = "/audio/saints/john-climacus-ckb.mp3";
export const damascusAudio = "/audio/saints/john-damascus-ckb.mp3";
export const verseRecordings = Object.freeze({});
export function verseAudio(edition,book,chapter,verse) {
 return verseRecordings[[edition,book,chapter,verse].join(":")] || null;
}
export const recordingWords = {
 ckb:{life:"گوێ لە ژیاننامەکە بگرە",verse:"گوێ لە ئایەتەکە بگرە",pause:"وەستاندن",missing:"هێشتا دەنگی تۆمارکراو بەردەست نییە",checking:"پشکنینی دەنگ",speed:"خێرایی",sorani:"دەنگ بە کوردی سۆرانی · میوزیکی بیزەنتی لە پاشبنەما",error:"دەنگەکە نەکرایەوە"},
 en:{life:"Listen to the biography",verse:"Listen to the verse",pause:"Pause",missing:"Recording not available yet",checking:"Checking recording",speed:"Playback speed",sorani:"Sorani Kurdish narration · Byzantine-inspired background music",error:"Unable to play the recording"},
 ru:{life:"Послушать житие",verse:"Прослушать стих",pause:"Пауза",missing:"Запись пока недоступна",checking:"Проверка записи",speed:"Скорость воспроизведения",sorani:"Озвучивание на курдском (сорани) · музыка в византийском стиле",error:"Не удалось воспроизвести запись"},
 ka:{life:"მოისმინეთ წმინდანის ცხოვრება",verse:"მოისმინეთ მუხლი",pause:"პაუზა",missing:"ჩანაწერი ჯერ არ არის ხელმისაწვდომი",checking:"ჩანაწერის შემოწმება",speed:"დაკვრის სიჩქარე",sorani:"სორანულ ქურთულ ენაზე · ბიზანტიური სტილის ფონური მუსიკა",error:"ჩანაწერის დაკვრა ვერ მოხერხდა"}
};
localize(recordingWords);
