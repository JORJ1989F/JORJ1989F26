// Homerow Post Beta - Produced by Jack Orville Rose Jr
// Settings and saves. If the browser will not store anything, the game still plays; it just forgets.
const KEY='homerow-post-beta-v1'; let mem=null; export let blocked=false;
const DEF={ preset:'medium',ask:1,colour:100,contrast:100,bright:100,cvd:'off',camMove:1,softFlash:0,hiVis:0,showFps:0,fpsCap:60,autoRes:1,superRes:0,dist:700,
  vMaster:80,vMusic:62,vFx:80,vAmb:60,vVoice:75,vMenu:70,vKeys:75,vWarn:85,mute:0,muteBg:1,band:'full',adaptive:1,pauseMusic:0,mono:0,balance:0,width:100,night:0,bass:0,treble:0,keySound:'typewriter',errSound:1,lowAlarm:1,readAloud:0,captions:0,bubbles:1,cues:1,beat:0,
  mistakes:'stop',paws:'show',colours:1,guide:'auto',goal:20,pace:100,openAll:0,big:0,calm:0,hud:100,hideHud:0,caretGap:1,
  padStyle:'auto',padSwap:0,padInv:0,padSpeed:5,padDead:20,rumble:60,padSnap:1,padMap:{},oskSize:100,oskFade:92,oskSplit:0,oskFlip:0,oskLift:0 };
function read(){ if(mem)return mem; let d=null; try{d=JSON.parse(localStorage.getItem(KEY));}catch(e){blocked=true;} mem=Object.assign({v:1,set:{},prof:[],cur:0,try:0},d||{}); mem.set={...DEF,...mem.set}; return mem; }
export const S=read().set; export const defaults=DEF;
let tm; export function save(){ clearTimeout(tm); tm=setTimeout(flush,120); }
export function flush(){ try{localStorage.setItem(KEY,JSON.stringify(read()));}catch(e){blocked=true;} }
export const D=read();
export const fresh=(name,paw)=>({name,paw,made:Date.now(),place:0,stars:{},best:{},seen:{},games:{},keys:{},hist:[],mins:0,done:0});
export const P=()=>D.prof[D.cur]||null;
export function addProfile(name,paw){ D.prof.push(fresh(name,paw)); D.cur=D.prof.length-1; save(); return P(); }
export function dropProfile(i){ D.prof.splice(i,1); D.cur=Math.max(0,Math.min(D.cur,D.prof.length-1)); save(); }
export const opened=i=>S.openAll||i<=reach();
export function reach(){ const p=P(); if(!p)return 0; let r=p.place||0; while(r<24&&p.stars[r])r++; return r; }
// a save code that can be copied by hand to another machine
export function code(){ const s=JSON.stringify(P()); return 'HP1.'+btoa(unescape(encodeURIComponent(s))); }
export function decode(t){ try{ const m=t.trim(); if(!m.startsWith('HP1.'))return null; const p=JSON.parse(decodeURIComponent(escape(atob(m.slice(4))))); if(!p||typeof p.name!=='string'||typeof p.stars!=='object')return null; return Object.assign(fresh('',0),p,{name:p.name.slice(0,12)}); }catch(e){return null;} }
export function note(run){ const p=P(); if(!p)return; for(const k in run.keys){const a=p.keys[k]||(p.keys[k]={n:0,e:0,ms:0}),b=run.keys[k]; const n=a.n+b.n; if(b.n)a.ms=a.ms?a.ms+(b.ms/b.n-a.ms)*Math.min(.5,b.n/(n+4)):b.ms/b.n; a.n=n;a.e+=b.e; if(a.n>400){a.n=Math.round(a.n/2);a.e=Math.round(a.e/2);} } p.mins+=run.time/60; p.hist.push([Date.now(),Math.round(run.wpm()*10)/10,Math.round(run.acc()*1000)/10,run.kind]); if(p.hist.length>240)p.hist.splice(0,p.hist.length-240); save(); }
addEventListener('pagehide',flush); document.addEventListener('visibilitychange',()=>{if(document.hidden)flush();});
