// Historical English paragraphs. Sorani drafts were removed at the owner's request.
export const englishPassages = [
  {
    "author": "chrysostom",
    "number": 2,
    "verse": 1,
    "en": "For the intellect, having ascended to \"the beginning,\" enquires what \"beginning\"; and then finding the \"was\" always outstripping its imagination, has no point at which to stay its thought; but looking intently onwards, and being unable to cease at any point, it becomes wearied out, and turns back to things below. For this \"was in the beginning,\" is nothing else than expressive of ever being and being infinitely."
  },
  {
    "author": "chrysostom",
    "number": 5,
    "verse": 3,
    "en": "[1.] Moses in the beginning of the history and writings of the Old Testament speaks to us of the objects of sense, and enumerates them to us at length. For, \"In the beginning,\" he says, \"God made the heaven and the earth,\" and then he adds, that light was created, and a second heaven and the stars, the various kinds of living creatures, and, that we may not delay by going through particulars, everything else. But this Evangelist, cutting all short, includes both these things and the things which are above these in a single sentence; with reason, because they were known to his hearers, and because he is hastening to a greater subject, and has instituted all his treatise, that he might speak not of the works but of the Creator, and Him who produced them all. And therefore Moses, though he has selected the smaller portion of the creation, (for he has spoken nothing to us concerning the invisible powers,) dwells on these things; while John, as hastening to ascend to the Creator Himself, runs by both these things, and those on which Moses was silent, having comprised them in one little saying, \"All things were made by Him.\" And that you may not think that he merely speaks of all the things mentioned by Moses, he adds, that \"without Him was not anything made that was made.\" That is to say, that of created things, not one, whether it be visible or intelligible was brought into being without the power of the Son."
  },
  {
    "author": "chrysostom",
    "number": 5,
    "verse": 5,
    "en": "\"And the light shineth in darkness.\" (ver. 5.) He calls death and error, \"darkness.\" For the light which is the object of our senses does not shine in darkness, but apart from it; but the preaching of Christ hath shone forth in the midst of prevailing error, and made it to disappear. And He by enduring death hath so overcome death, that He hath recovered those already held by it. Since then neither death overcame it, nor error, since it is bright everywhere, and shines by its proper strength, therefore he says,"
  },
  {
    "author": "augustine",
    "number": 1,
    "verse": 1,
    "en": "10. Perhaps some one now answers me, \"Who so conceives this Word?\" Do not then imagine, as it were, some paltry thing when thou hearest \"the Word,\" nor suppose it to be words such as thou hearest them every day-\"he spoke such words,\" \"such words he uttered,\" \"such words you tell me;\" for by constant repetition the term word has become, so to speak, worthless. And when thou hearest, \"In the beginning was the Word,\" lest thou shouldest imagine something worthless, such as thou hast been accustomed to think of when thou wert wont to listen to human words, hearken to what thou must think of: \"The Word was God.\""
  },
  {
    "author": "augustine",
    "number": 1,
    "verse": 1,
    "en": "5. Accordingly, brethren, of these mountains was John also, who said, \"In the beginning was the Word, and the Word was with God, and the Word was God.\" This mountain had received peace; he was contemplating the divinity of the Word. Of what sort was this mountain? How lofty? He had risen above all peaks of the earth, he had risen above all plains of the sky, he had risen above all heights of the stars, he had risen above all choirs and legions of the angels. For unless he rose above all those things which were created, he would not arrive at Him by whom all things were made. You cannot imagine what he rose above, unless you see at what he arrived. Dost thou inquire concerning heaven and earth? They were made. Dost thou inquire concerning the things that are in heaven and earth? Surely much more were they made. Dost thou inquire concerning spiritual beings, concerning angels, archangels, thrones, dominions, powers, principalities? These also were made. For when the Psalm enumerated all these things, it finished thus: \"He spoke, and they were made; He commanded, and they were created.\" If \"He spoke and they were made,\" it was by the Word that they were made; but if it was by the Word they were made, the heart of John could not reach to that which he says, \"In the beginning was the Word, and the Word was with God, and the Word was God,\" unless he had risen above all things that were made by the Word. What a mountain this! How holy! How high among those mountains that received peace for the people of God, that the hills might receive righteousness!"
  },
  {
    "author": "cyril",
    "number": 1,
    "verse": 1,
    "en": "There will then be no beginning of beginning, according to exact and true reasoning, but the account of it will recede unto the long-extended and incomprehensive. And since its ever-backward flight has no terminus, and reaches up to the limit of the ages, the Son will be found to have been not made in time, but rather invisibly existing with the Father: for in the beginning was He. But if He was in the beginning, what mind, tell me, can over-leap the force of the was? When will the was stay as at its terminus, seeing that it ever runs before the pursuing reasoning, and springs forward before the conception that follows it?"
  }
];
export function translationsFor(author,number,chapter,verse){return chapter===1?englishPassages.filter(r=>r.author===author&&r.number===number&&r.verse===verse):[];}
export const localHomilies = ["chrysostom-2","chrysostom-5","augustine-1","cyril-1"];
