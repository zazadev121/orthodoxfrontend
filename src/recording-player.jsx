import React,{useEffect,useRef,useState} from "react";
import {Headphones,Play,Pause} from "lucide-react";
import {recordingWords} from "./recordings.js";
import "./recording-player.css";

export function RecordingPlayer({src,language,kind="verse",check=false}) {
 const w=recordingWords[language]||recordingWords.en;
 const audio=useRef(null);
 const [available,setAvailable]=useState(check?null:!!src);
 const [opened,setOpened]=useState(false);
 const [playing,setPlaying]=useState(false);
 const [error,setError]=useState(false);
 useEffect(()=>{
  setOpened(false);setPlaying(false);setError(false);
  if(!src){setAvailable(false);return;}
  if(!check){setAvailable(true);return;}
  const controller=new AbortController();
  setAvailable(null);
  fetch(src,{method:"HEAD",signal:controller.signal}).then(r=>{
   const type=r.headers.get("content-type")||"";
   setAvailable(r.ok&&(/^(audio\/|application\/octet-stream)/i.test(type)));
  }).catch(()=>{if(!controller.signal.aborted)setAvailable(false)});
  return ()=>controller.abort();
 },[src,check]);
 useEffect(()=>{
  const stop=e=>{if(e.detail!==audio.current)audio.current?.pause()};
  window.addEventListener("orthodox-recording-play",stop);
  return ()=>window.removeEventListener("orthodox-recording-play",stop);
 },[]);
 const toggle=()=>{
  if(!audio.current)return;
  if(!audio.current.paused){audio.current.pause();return}
  setOpened(true);setError(false);
  audio.current.play().catch(()=>setError(true));
 };
 return <div className={`recording-player recording-${kind}`} lang={language} dir={language==="ckb"?"rtl":"ltr"}>
  <button className="recording-toggle" type="button" disabled={!available} aria-expanded={opened} onClick={toggle}>
   <span className="recording-symbol">{playing?<Pause size={17}/>:available?<Play size={17}/>:<Headphones size={17}/>}</span>
   <span>{playing?w.pause:w[kind]}</span>
  </button>
  {available!==true&&<small role="status">{available===null?w.checking:w.missing}</small>}
  {kind==="life"&&available&&<small>{w.sorani}</small>}
  {available&&<div className={`recording-controls${opened?" is-open":""}`} inert={!opened}>
   <div><audio ref={audio} controls preload="none" src={src} onPlay={()=>{setPlaying(true);setOpened(true);window.dispatchEvent(new CustomEvent("orthodox-recording-play",{detail:audio.current}))}} onPause={()=>setPlaying(false)} onEnded={()=>setPlaying(false)} onError={()=>{setPlaying(false);setError(true)}}/>
   <label>{w.speed}<select defaultValue="1" onChange={e=>{if(audio.current)audio.current.playbackRate=Number(e.target.value)}}>{[0.75,1,1.25,1.5,2].map(n=><option value={n} key={n}>{n}×</option>)}</select></label></div>
  </div>}
  {error&&<small role="alert">{w.error}</small>}
 </div>;
}
