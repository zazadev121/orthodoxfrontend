import { translated } from "./localize.js";
// Editorial summaries, not quotations. Uncertain dates remain explicitly approximate.
// Sorani quotation translations are identified in the UI alongside the source English.
export const saints = [
  {
    id: "chrysostom", en: "Saint John Chrysostom", ckb: "پایەپیرۆز یۆحەنای دەمزێڕین", dates: "c. 347–407", feast: ["13 November", "١٣ی تشرینی دووەم"],
    bio: ["Born in Antioch, John trained in rhetoric before embracing ascetic life. As a priest he explained Scripture to ordinary Christians; as archbishop of Constantinople he challenged luxury and cared for the poor. Conflict with powerful opponents brought exile. He died in 407 while being moved under guard.", "لە ئەنتاکیا لەدایک بوو و پێش ژیانی زاهدانە، ڕەوانبێژی خوێند. وەک قەشە کتێبی پیرۆزی بۆ خەڵک ڕوون دەکردەوە. وەک سەرۆکقەشەی قسطنطینیە داکۆکی لە هەژاران دەکرد و ڕەخنەی لە ژیانی پڕزێدەڕۆیی دەگرت. دوورخرایەوە و لە ساڵی ٤٠٧ لە کاتی گواستنەوەدا کۆچی دوایی کرد."],
    history: ["Antioch and Constantinople in the late fourth and early fifth centuries; the Church was developing its public life within the Roman Empire.", "لە کۆتایی سەدەی چوارەم و سەرەتای پێنجەمدا لە ئەنتاکیا و قسطنطینیە ژیا؛ کاتێک کڵێسا ژیانی گشتی خۆی لە ناو ئیمپراتۆریەتی ڕۆماندا پەرە پێدەدا."],
    contribution: ["Biblical preaching, care for the poor, and pastoral reform. The Byzantine Divine Liturgy bearing his name preserves his liturgical legacy.", "ڕاگەیاندنی کتێبی پیرۆز، خزمەتی هەژاران و چاکسازیی شوانایەتی. لیتورژیای بیزەنتی کە ناوی ئەوی هەڵگرتووە، میراتە لیتورژییەکەی دەپارێزێت."],
    writings: ["Homilies on Matthew; Homilies on Romans; On the Priesthood.", "وتارەکان لەسەر مەتا؛ وتارەکان لەسەر ڕۆمییەکان؛ دەربارەی کەهانەت."],
    source: "https://www.oca.org/saints/lives/2018/11/13/103292-saint-john-chrysostom-archbishop-of-constantinople",
    quote: { en: "Would you do honor to Christ's body? Neglect Him not when naked", ckb: "دەتەوێت ڕێز لە جەستەی مەسیح بگریت؟ کاتێک ڕووتە پشتگوێی مەخە.", work: "Homilies on Matthew", locator: "Homily 50, §4", url: "https://www.newadvent.org/fathers/200150.htm" }
  },
  {
    id: "basil", en: "Saint Basil the Great", ckb: "پایەپیرۆز باسیلیۆسی مەزن", dates: "c. 330–379", feast: ["1 January", "١ی کانوونی دووەم"],
    bio: ["Basil became bishop of Caesarea in Cappadocia in 370. He joined theological learning to practical care: organizing relief for the sick and poor and guiding communities of monks. With the other Cappadocian Fathers he defended the Nicene faith and taught the full divinity of the Holy Spirit.", "لە ساڵی ٣٧٠ بوو بە ئەسقوفی قیصەریەی کەپەدۆکیا. فێربوونی باوەڕناسی بە خزمەتی نەخۆشان و هەژاران و ڕێنمایی کۆمەڵە تاکمەندەکان بەستەوە. لەگەڵ باوکانی دیکەی کەپەدۆکیا داکۆکی لە باوەڕی نیقیە کرد و خوایەتیی تەواوی ڕۆحی پیرۆزی فێر دەکرد."],
    history: ["Fourth-century Cappadocia, amid disputes over the Nicene confession and the divinity of the Son and Holy Spirit.", "کەپەدۆکیای سەدەی چوارەم، لە ناو مشتومڕەکانی باوەڕی نیقیە و خوایەتیی کوڕ و ڕۆحی پیرۆزدا."],
    contribution: ["Trinitarian theology, communal monastic life, and organized Christian charity.", "باوەڕناسیی سێیەکێتی، ژیانی تاکمەندیی کۆمەڵ و ڕێکخستنی خێرخوازیی مەسیحی."],
    writings: ["On the Holy Spirit; Ascetical Rules; Letters; Hexaemeron.", "دەربارەی ڕۆحی پیرۆز؛ ڕێساکانی ژیانی زاهدانە؛ نامەکان؛ شەش ڕۆژی ئافراندن."],
    source: "https://www.oca.org/saints/lives/2022/01/01/100003-saint-basil-the-great-archbishop-of-caesarea-in-cappadocia",
    quote: { en: "Through the Holy Spirit comes our restoration to paradise", ckb: "لە ڕێگەی ڕۆحی پیرۆزەوە گەڕانەوەمان بۆ بەهەشت دێت.", work: "On the Holy Spirit", locator: "Chapter 15, §36", url: "https://www.newadvent.org/fathers/3203.htm" }
  },
  {
    id: "gregory-theologian", en: "Saint Gregory the Theologian", ckb: "پایەپیرۆز گریگۆری باوەڕناس", dates: "c. 329–389/390", feast: ["25 January", "٢٥ی کانوونی دووەم"],
    bio: ["Gregory of Nazianzus was a close friend of Basil. His preaching in Constantinople helped restore the Nicene confession there. He briefly presided at the council of 381 before retiring. His sermons, letters, and poetry unite careful teaching about the Trinity with a deeply prayerful voice.", "گریگۆری نەزیەنزۆس هاوڕێی نزیکی باسیلیۆس بوو. وتارەکانی لە قسطنطینیە یارمەتیی گەڕاندنەوەی باوەڕی نیقیەیان دا. بۆ ماوەیەکی کورت سەرۆکایەتیی ئەنجومەنی ٣٨١ی کرد. وتار و نامە و شیعرەکانی فێرکردنی وردی سێیەکێتی بە ژیانێکی نوێژئامێز دەبەستنەوە."],
    history: ["The struggle over Arian teaching in the eastern Roman Empire; the council of Constantinople in 381.", "ململانێی فێرکردنی ئاریوسی لە ڕۆژهەڵاتی ئیمپراتۆریەتی ڕۆمان و ئەنجومەنی قسطنطینیە لە ٣٨١."],
    contribution: ["Clarified Trinitarian language and defended Christ's complete humanity, including a human mind.", "زمانی باوەڕناسیی سێیەکێتیی ڕوون کردەوە و داکۆکی لە مرۆڤایەتیی تەواوی مەسیح، لەگەڵ هزری مرۆڤانەی، کرد."],
    writings: ["Five Theological Orations (27–31); Letters 101–102; theological poems.", "پێنج وتاری باوەڕناسی (٢٧–٣١)؛ نامەکانی ١٠١–١٠٢؛ شیعرە باوەڕناسییەکان."],
    source: "https://www.oca.org/saints/id/lives/100298",
    quote: { en: "For that which He has not assumed He has not healed", ckb: "چونکە ئەوەی وەرینەگرتووە، چاکیشی نەکردووەتەوە.", work: "First Letter to Cledonius", locator: "Letter 101, against Apollinarius", url: "https://www.newadvent.org/fathers/3103a.htm" }
  },
  {
    id: "athanasius", en: "Saint Athanasius the Great", ckb: "پایەپیرۆز ئەتاناسیۆسی مەزن", dates: "c. 297–373", feast: ["2 May; also 18 January with Saint Cyril", "٢ی ئایار؛ هەروەها ١٨ی کانوونی دووەم لەگەڵ سیریل"],
    bio: ["Athanasius attended Nicaea in 325 as a deacon and became bishop of Alexandria in 328. Repeated exiles marked his defense of the Nicene faith. He taught that the Son is truly God and that the Word truly became human for our salvation.", "وەک شماس لە ئەنجومەنی نیقیەی ٣٢٥ بەشدار بوو و لە ٣٢٨ بوو بە ئەسقوفی ئەسکەندەریە. داکۆکییەکەی لە باوەڕی نیقیە چەندین جار بووە هۆی دوورخستنەوەی. فێری دەکرد کە کوڕ بەڕاستی خودایە و وشە بۆ ڕزگاریی ئێمە بەڕاستی بوو بە مرۆڤ."],
    history: ["Fourth-century controversy over Arius and the confession that the Son is of one essence with the Father.", "مشتومڕی سەدەی چوارەم لەسەر ئاریوس و دانپێدان بەوەی کوڕ هاوجەوهەری باوکە."],
    contribution: ["Defended the Incarnation and salvation as participation in God's life by grace, never a change into God's essence.", "داکۆکی لە مرۆڤبوونی وشە و ڕزگاری وەک بەشداربوون لە ژیانی خودا بە نیعمەت کرد، نەک گۆڕان بۆ جەوهەری خودا."],
    writings: ["On the Incarnation; Orations against the Arians; Life of Antony; Letters to Serapion.", "دەربارەی مرۆڤبوون؛ وتارەکان دژی ئاریوسییەکان؛ ژیانی ئەنتۆنیۆس؛ نامەکان بۆ سەراپیۆن."],
    source: "https://www.oca.org/saints/lives/2026/05/02/101269-saint-athanasius-the-great-patriarch-of-alexandria",
    quote: { en: "For He was made man that we might be made God", ckb: "چونکە ئەو بوو بە مرۆڤ، تاکو ئێمە بە خودا بین (بە نیعمەت).", work: "On the Incarnation", locator: "§54.3 — deification by grace", url: "https://www.newadvent.org/fathers/2802.htm" }
  },
  {
    id: "ephrem", en: "Saint Ephrem the Syrian", ckb: "پایەپیرۆز ئەفرێمی سووریانی", dates: "c. 306–373", feast: ["28 January", "٢٨ی کانوونی دووەم"],
    bio: ["Ephrem was a Syriac-speaking deacon, poet, and teacher. He lived in Nisibis and later Edessa after Nisibis passed to Persian rule in 363. His hymns taught the Christian faith through biblical images. He also served people suffering during famine.", "ئەفرێم شماس، شاعیر و مامۆستایەکی سووریانیزمان بوو. لە نیسیبین ژیا و دوای کەوتنی شارەکە ژێر دەسەڵاتی فارس لە ٣٦٣، چوو بۆ ڕوها. سروودەکانی بە وێنەکانی کتێبی پیرۆز باوەڕی مەسیحییان فێر دەکرد؛ هەروەها خزمەتی لێقەوماوانی لە کاتی برسێتیدا کرد."],
    history: ["The Syriac Christian world between Roman and Persian territories in the fourth century.", "جیهانی مەسیحیی سووریانی لە نێوان ناوچەکانی ڕۆمان و فارس لە سەدەی چوارەمدا."],
    contribution: ["Biblical poetry and hymns on the Incarnation, faith, and repentance shaped Syriac Christian worship.", "شیعر و سروودەکانی لەسەر مرۆڤبوون، باوەڕ و تۆبە کاریگەرییان لە پەرستشی مەسیحیی سووریانی دانا."],
    writings: ["Hymns on the Nativity; Hymns on Paradise; Hymns on Faith.", "سروودەکانی لەدایکبوون؛ سروودەکانی بەهەشت؛ سروودەکانی باوەڕ."],
    source: "https://www.oca.org/saints/lives/2021/01/28/100328-venerable-ephraim-the-syrian",
    quote: { en: "For the Virgin this day brought forth Immanuel in Bethlehem.", ckb: "چونکە پاکیزە ئەمڕۆ لە بەیت‌لەحم عیمانوێلی لەدایک بوو.", work: "Hymns on the Nativity", locator: "Hymn 1, opening stanza", url: "https://www.newadvent.org/fathers/3703.htm" }
  },
  {
    id: "isaac", en: "Saint Isaac the Syrian", ckb: "پایەپیرۆز ئیسحاقی سووریانی", dates: "7th century · exact dates uncertain", feast: ["28 January (OCA calendar)", "٢٨ی کانوونی دووەم (ڕۆژژمێری OCA)"],
    bio: ["Isaac came from the region of present-day Qatar in the seventh century. He served briefly as bishop of Nineveh before returning to solitude. His ascetical homilies passed from Syriac into Greek and became treasured reading in Eastern Orthodox monastic life. Exact birth and death dates are uncertain.", "ئیسحاق لە سەدەی حەوتەمدا لە ناوچەی قەتەری ئەمڕۆ هات. ماوەیەکی کورت ئەسقوفی نەینەوا بوو و پاشان گەڕایەوە بۆ ژیانی تەنیایی. وتارە زاهدانەکانی لە سووریانییەوە وەرگێڕدران بۆ یۆنانی و بوون بە خوێندنەوەیەکی بەهادار لە تاکمەندیی ئۆرتۆدۆکسی ڕۆمدا. ڕێکەوتی وردی لەدایکبوون و مردنی دیار نییە."],
    history: ["The seventh-century Syriac ascetic tradition. Some older calendar summaries give inconsistent dates; exact years are not asserted here.", "نەریتی زاهدانەی سووریانی لە سەدەی حەوتەمدا. هەندێک کورتەی کۆنی ڕۆژژمێر ڕێکەوتی جیاواز دەدەن؛ لێرە ساڵی ورد بە دڵنیایی دیاری ناکرێت."],
    contribution: ["Teachings on repentance, stillness, humility, and mercy received widely in Eastern Orthodox spirituality.", "فێرکردنی تۆبە، بێدەنگیی ناوەوە، خاکەڕایی و بەزەیی کە لە ژیانی ڕۆحیی ئۆرتۆدۆکسی ڕۆمدا پێشوازیی فراوانیان لێکراوە."],
    writings: ["The Ascetical Homilies. Homily numbering varies between editions; the quotation cites a specified edition.", "وتارە زاهدانەکان. ژمارەی وتارەکان لە چاپە جیاوازەکاندا دەگۆڕێت؛ بۆ وتەکە چاپەکە دیاری کراوە."],
    source: "https://www.goarch.org/chapel/saints?contentid=1950", calendarSource: "https://www.oca.org/saints/lives/1134/01/28/100333-saint-isaac-the-syrian-bishop-of-nineveh",
    quote: { en: "If you are not a peacemaker, at least do not be a troublemaker.", ckb: "ئەگەر ئاشتیخواز نیت، لانیکەم ئاژاوەگێڕ مەبە.", work: "The Ascetical Homilies", locator: "Homily 51 · Holy Transfiguration Monastery, 1984, pp. 243–248 (excerpt p. 247)", url: "https://jbburnett.com/resources/Isaac-the-Syrian-Homily-51.pdf" }
  },
  {
    id: "paisios", en: "Saint Paisios of Mount Athos", ckb: "پایەپیرۆز پائیسیۆسی ئاتۆس", dates: "25 July 1924–12 July 1994", feast: ["12 July", "١٢ی تەمووز"],
    bio: ["Born in Pharasa in Cappadocia, Paisios grew up in Greece after his family's displacement. Following military service he entered monastic life and lived on Athos and in Sinai. Many sought his spiritual counsel. He died at Souroti in 1994 and was glorified by the Ecumenical Patriarchate in 2015.", "لە فاراسای کەپەدۆکیا لەدایک بوو و دوای ئاوارەبوونی خێزانەکەی لە یۆنان گەورە بوو. دوای خزمەتی سەربازی چووە ژیانی تاکمەندی و لە ئاتۆس و سینا ژیا. خەڵکێکی زۆر ڕاوێژی ڕۆحییان لێ دەخواست. لە ١٩٩٤ لە سوورۆتی کۆچی دوایی کرد و پارتریاکیەتی جیهانی لە ٢٠١٥ بە پیرۆزی ڕایگەیاند."],
    history: ["Twentieth-century Greek Orthodox monasticism, shaped by displacement, war, and the renewal of Athonite life.", "تاکمەندیی ئۆرتۆدۆکسی یۆنانی لە سەدەی بیستەمدا، لە ناو ئاوارەبوون و جەنگ و نوێبوونەوەی ژیانی ئاتۆسدا."],
    contribution: ["Pastoral counsel on prayer, humility, discernment, and care for one's neighbour.", "ڕاوێژی شوانایەتی لەسەر نوێژ، خاکەڕایی، جیاکردنەوەی ڕۆحی و چاودێریی نزیکەکان."],
    writings: ["Saint Arsenios the Cappadocian; Athonite Fathers and Athonite Matters; Epistles. Spiritual Counsels was compiled by the sisters of Souroti from his teaching.", "پایەپیرۆز ئەرسەنیۆسی کەپەدۆکی؛ باوکانی ئاتۆس و بابەتەکانی ئاتۆس؛ نامەکان. ڕاوێژە ڕۆحییەکان لەلایەن خوشکانی سوورۆتییەوە لە فێرکردنەکانی کۆکراوەتەوە."],
    source: "https://www.oca.org/saints/lives/2026/07/12/100401-venerable-paisios-of-the-holy-mountain",
    quote: { en: "Only when man is reconciled with God can inward and outward peace come.", ckb: "تەنها کاتێک مرۆڤ لەگەڵ خودا ئاشت دەبێتەوە، ئاشتیی ناوەوە و دەرەوە دەتوانێت بێت.", work: "Spiritual Counsels II: Spiritual Awakening", locator: "p. 395 · reproduced in Holy Cross parish bulletin, 6 July 2025", url: "https://www.holycrosswilliamsport.org/files/Holy-Cross-2025/Bulletin-July-6-2025-Ven-Sisoes.pdf" }
  },
  {
    id: "anthony", en: "Saint Anthony the Great", ckb: "پایەپیرۆز ئەنتۆنیۆسی مەزن", dates: "c. 251–356", feast: ["17 January", "١٧ی کانوونی دووەم"],
    bio: ["Anthony grew up in Egypt. Hearing Christ's call to the rich man in Matthew 19:21, he distributed his possessions and embraced ascetic life. Other monks sought his guidance in the desert. Athanasius's Life of Antony made his example known far beyond Egypt.", "لە میسر گەورە بوو. کاتێک بانگەوازی مەسیحی بۆ پیاوە دەوڵەمەندەکە لە مەتا ١٩:٢١ بیست، ماڵ و سامانی بەخشی و ژیانی زاهدانەی هەڵبژارد. تاکمەندەکانی دیکە لە بیابان ڕێنماییان لێ دەخواست. کتێبی ژیانی ئەنتۆنیۆس، نووسینی ئەتاناسیۆس، نموونەکەی لە دەرەوەی میسریش ناساند."],
    history: ["Early Egyptian desert monasticism, during the transition from persecution to imperial recognition of Christianity.", "سەرەتای تاکمەندیی بیابانی میسر، لە گواستنەوە لە چەوساندنەوە بۆ دانپێدانانی ئیمپراتۆری بە مەسیحیەت."],
    contribution: ["A foundational example of Christian asceticism, spiritual discernment, and persevering prayer.", "نموونەیەکی بنەڕەتیی زوهدی مەسیحی، جیاکردنەوەی ڕۆحی و بەردەوامی لە نوێژدا."],
    writings: ["His teaching is preserved in Athanasius's Life of Antony and the Sayings of the Desert Fathers. The Life is by Athanasius, not Anthony.", "فێرکردنەکانی لە ژیانی ئەنتۆنیۆس و وتەکانی باوکانی بیابان پارێزراون. ژیاننامەکە نووسینی ئەتاناسیۆسە، نەک ئەنتۆنیۆس."],
    source: "https://www.oca.org/saints/all-lives/2022/01/17/100216-venerable-and-god-bearing-father-anthony-the-great",
    quote: { en: "Wherefore, children, let us hold fast our discipline, and let us not be careless.", ckb: "کەواتە، منداڵەکانم، با بە ڕاهێنانە ڕۆحییەکەمانەوە پابەند بین و کەمتەرخەم نەبین.", work: "Athanasius, Life of Antony", locator: "§19 · Anthony's teaching as recorded by Athanasius", url: "https://www.newadvent.org/fathers/2811.htm" }
  },
  {
    id: "maximus", en: "Saint Maximus the Confessor", ckb: "پایەپیرۆز ماکسیموسی دانپێدەر", dates: "c. 580–662", feast: ["21 January; also 13 August", "٢١ی کانوونی دووەم؛ هەروەها ١٣ی ئاب"],
    bio: ["Maximus became a monk and a leading defender of Christ's complete humanity. He opposed the claim that Christ had only one will. Condemned, mutilated, and exiled, he died in 662. The Sixth Ecumenical Council later affirmed the teaching that Christ has both a divine and a human will.", "بوو بە تاکمەند و داکۆکیکارێکی گرنگی مرۆڤایەتیی تەواوی مەسیح. دژی ئەو بانگەشەیە وەستایەوە کە مەسیح تەنها یەک ویستی هەیە. سزا درا، ئەندامی بڕدرا و دوورخرایەوە؛ لە ٦٦٢ کۆچی دوایی کرد. ئەنجومەنی شەشەم دواتر پشتڕاستی کردەوە کە مەسیح هەم ویستی خودایی و هەم ویستی مرۆڤانەی هەیە."],
    history: ["Seventh-century disputes over Christ's wills and energies, resolved at Constantinople in 680–681.", "مشتومڕەکانی سەدەی حەوتەم لەسەر ویست و کردەکانی مەسیح، کە لە قسطنطینیەی ٦٨٠–٦٨١ یەکلایی کرانەوە."],
    contribution: ["Christology, spiritual interpretation of Scripture, love, and the transformation of creation in Christ.", "مەسیحناسی، لێکدانەوەی ڕۆحیی کتێبی پیرۆز، خۆشەویستی و گۆڕانی ئافراندن لە مەسیحدا."],
    writings: ["Four Hundred Texts on Love; Ambigua; Mystagogy; Questions to Thalassius.", "چوارسەد دەق لەسەر خۆشەویستی؛ ئەمبیگوا؛ میستاگۆگیا؛ پرسیارەکان بۆ تەلاسیۆس."],
    source: "https://www.oca.org/saints/lives/2026/01/21/100249-venerable-maximus-the-confessor",
    quote: { en: "Love is a holy state of the soul, disposing it to value knowledge of God above all created things.", ckb: "خۆشەویستی دۆخێکی پیرۆزی گیانە، کە وایدەکات ناسینی خودا لە هەموو شتە ئافرێنراوەکان بەهادارتر بزانێت.", work: "Four Hundred Texts on Love", locator: "First Century, §1 · Philokalia, vol. II", url: "https://www.stasinos.org/Arthra/Philokalia-St%20Maximos%20The%20Confessor%20on%20Love.aspx" }
  },
  {
    id: "gregory-nyssa", en: "Saint Gregory of Nyssa", ckb: "پایەپیرۆز گریگۆری نیسا", dates: "c. 335–after 394", feast: ["10 January", "١٠ی کانوونی دووەم"],
    bio: ["Gregory, the younger brother of Basil, became bishop of Nyssa in 372. After exile during the Arian controversy, he returned to his see and participated in the council of 381. His writings explore Scripture, the human person, and the soul's continuing growth toward God.", "برای بچووکترِ باسیلیۆس بوو و لە ٣٧٢ بوو بە ئەسقوفی نیسا. دوای دوورخستنەوەی لە کاتی مشتومڕی ئاریوسی، گەڕایەوە بۆ کورسییەکەی و لە ئەنجومەنی ٣٨١ بەشدار بوو. نووسینەکانی کتێبی پیرۆز، کەسی مرۆڤ و گەشەی بەردەوامی گیان بەرەو خودا دەکۆڵنەوە."],
    history: ["A Cappadocian Father in the fourth-century defense of the Nicene faith; his exact death year is not established.", "یەکێک لە باوکانی کەپەدۆکیا لە داکۆکیکردن لە باوەڕی نیقیەی سەدەی چوارەمدا؛ ساڵی وردی مردنی بە دڵنیایی دیار نییە."],
    contribution: ["Trinitarian theology, biblical interpretation, and the dignity of humanity made in God's image.", "باوەڕناسیی سێیەکێتی، لێکدانەوەی کتێبی پیرۆز و شکۆی مرۆڤ کە لەسەر وێنەی خودا ئافرێنراوە."],
    writings: ["The Life of Moses; The Great Catechism; On the Making of Man; On the Soul and the Resurrection.", "ژیانی موسا؛ فێرکاریی مەزن؛ دەربارەی ئافراندنی مرۆڤ؛ دەربارەی گیان و هەستانەوە."],
    source: "https://www.oca.org/saints/lives/2024/01/10/100140-saint-gregory-bishop-of-nyssa",
    quote: { en: "We say nothing different from that which Scripture says.", ckb: "هیچ شتێکی جیاواز لەوەی کتێبی پیرۆز دەیڵێت، ناڵێین.", work: "On the Holy Spirit, Against the Macedonians", locator: "Opening argument · paragraph beginning ‘We say nothing different’", url: "https://www.newadvent.org/fathers/2903.htm" }
  }
];
export const saintById = id => saints.find(saint => saint.id === id);
export const localized = (pair, language) => language === "ckb" ? pair[1] : language === "kmr" || language === "ru" ? translated(pair[0], language, pair[0]) : pair[0];
