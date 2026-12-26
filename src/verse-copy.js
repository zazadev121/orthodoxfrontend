import { localize } from "./localize.js";
export const verseCopyWords = {
 en:{copy:"Copy verse",copied:"Copied",manual:"Select and copy the verse below."},
 ckb:{copy:"کۆپیکردنی ئایەت",copied:"کۆپی کرا",manual:"دەقەکەی خوارەوە هەڵبژێرە و کۆپی بکە."},
 ru:{copy:"Копировать стих",copied:"Скопировано",manual:"Выделите и скопируйте текст ниже."},
 ka:{copy:"მუხლის კოპირება",copied:"დაკოპირებულია",manual:"მონიშნეთ და დააკოპირეთ ქვემოთ მოცემული ტექსტი."},
 kmr:{copy:"Ayêtê kopî bike",copied:"Hat kopîkirin",manual:"Nivîsa jêr hilbijêre û kopî bike."}
};
localize(verseCopyWords);
export async function copyVerseText(text,env=globalThis){
 if(!text)return false;
 try {if(env.navigator?.clipboard?.writeText){await env.navigator.clipboard.writeText(text);return true;}} catch {}
 const doc=env.document;
 if(!doc?.body||!doc.createElement)return false;
 const field=doc.createElement("textarea");
 const active=doc.activeElement;
 const selection=doc.getSelection?.();
 const ranges=[];
 if(selection)for(let i=0;i<selection.rangeCount;i++)ranges.push(selection.getRangeAt(i).cloneRange());
 field.value=text;field.readOnly=true;
 field.style.cssText="position:fixed;left:0;top:0;opacity:0;font-size:16px;pointer-events:none";
 try{doc.body.appendChild(field);field.focus({preventScroll:true});field.select();field.setSelectionRange(0,field.value.length);return !!doc.execCommand?.("copy");}
 catch{return false;}
 finally{field.remove();try{active?.focus?.({preventScroll:true});if(selection){selection.removeAllRanges();for(const range of ranges)selection.addRange(range);}}catch{}}
}
