import test from "node:test";
import assert from "node:assert/strict";
import {copyVerseText,verseCopyWords} from "../src/verse-copy.js";
test("copies exact Unicode text and reference",async()=>{const value="لە سەرەتادا\nیۆحەنا 1:1";let received;assert.equal(await copyVerseText(value,{navigator:{clipboard:{writeText:async text=>{received=text}}}}),true);assert.equal(received,value)});
test("clipboard denial never reports success",async()=>{assert.equal(await copyVerseText("verse",{navigator:{clipboard:{writeText:async()=>{throw Error("denied")}}}}),false)});
test("all website languages have copy labels",()=>{for(const lang of ["ckb","en","ka","ru"])assert.ok(verseCopyWords[lang].copy)});

test("every word table has Kurmanji copy labels",()=>{for(const key of ["copy","copied","manual"])assert.ok(verseCopyWords.kmr[key])});
