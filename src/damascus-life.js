import {damascusSorani,damascusEnglish} from "./damascus-life-ckb-en.js";
export const damascusSources=[
["Orthodox Church in America","https://www.oca.org/saints/lives/2017/12/04/103473-venerable-john-of-damascus"],
["Eastern Orthodox Encyclopedia","https://m.pravenc.ru/text/ИОАНН%20ДАМАСКИН.html"],
["Three Treatises on the Divine Images","https://azbyka.ru/otechnik/Ioann_Damaskin/tri-zashhititelnyh-slova-protiv-otvergayushhih-svjatye-ikony/"],
["Exact Exposition of the Eastern Orthodox Faith","https://azbyka.ru/otechnik/Ioann_Damaskin/tochnoe-izlozhenie-pravoslavnoj-very/"]
];
export const damascusTitle={ckb:"ژیان و ژیاننامەی پایەپیرۆز یۆحەنای دیمەشقی",en:"The life of Saint John of Damascus",ru:"Житие преподобного Иоанна Дамаскина",ka:"ღირსი იოანე დამასკელის ცხოვრება"};
export function isDamascus(a){return !!a&&(/damasc|damask|دیمەشق|دیمشق|Дамаскин|დამასკელ/i.test([a.slug,a.name_en,a.name_ckb,a.name_ru,a.name_ka].filter(Boolean).join(" ")))}
export function withDamascusLife(a){if(!isDamascus(a))return a;return {...a,biography_ckb:damascusSorani,biography_en:damascusEnglish}}
export const damascusLocal=withDamascusLife({id:"library-2026-john-of-damascus",slug:"john-of-damascus",name_en:"Saint John of Damascus",name_ckb:"پایەپیرۆز یۆحەنای دیمەشقی",name_ru:"Преподобный Иоанн Дамаскин",name_ka:"ღირსი იოანე დამასკელი",feast_en:"December 4",feast_ckb:"٤ی کانوونی یەکەم",feast_ru:"4 декабря",feast_ka:"4 დეკემბერი",source_url:damascusSources[0][1],kind:"saint",published:true,local_library:true,sort_order:550,quote_count:0,writing_count:0,aliases:["john-damascus","john-damascene","Mansur ibn Sarjun"]});
