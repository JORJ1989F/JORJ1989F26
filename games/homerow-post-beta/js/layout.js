// Homerow Post Beta - Produced by Jack Orville Rose Jr
// Which key makes which character, which finger owns it, and where it sits.
export const FINGERS=[ // left little finger to right little finger, then thumbs
  {n:'left little finger',s:'left little',c:'#ef7566'},{n:'left ring finger',s:'left ring',c:'#f2a83e'},{n:'left middle finger',s:'left middle',c:'#e9d548'},{n:'left pointing finger',s:'left pointer',c:'#74c97a'},
  {n:'right pointing finger',s:'right pointer',c:'#56c3cf'},{n:'right middle finger',s:'right middle',c:'#7aa0f0'},{n:'right ring finger',s:'right ring',c:'#b48cea'},{n:'right little finger',s:'right little',c:'#ec86c0'},{n:'thumb',s:'thumb',c:'#efe3c8'}];
const R=[["`1234567890-=",'~!@#$%^&*()_+',0],["qwertyuiop[]\\",'QWERTYUIOP{}|',1.5],["asdfghjkl;'",'ASDFGHJKL:"',1.75],["zxcvbnm,./",'ZXCVBNM<>?',2.25]];
const F=[[0,0,1,2,3,3,4,4,5,6,7,7,7],[0,1,2,3,3,4,4,5,6,7,7,7,7],[0,1,2,3,3,4,4,5,6,7,7],[0,1,2,3,3,4,4,5,6,7]];
export const KEYS=[]; export const CH={};
R.forEach(([lo,up,x0],r)=>[...lo].forEach((k,i)=>{ const o={k,up:up[i],r,x:x0+i+.5-7.5,z:r-2,f:F[r][i],w:1}; KEYS.push(o); CH[k]={key:o,shift:false}; CH[up[i]]={key:o,shift:true}; }));
export const WIDE=[{k:'Back',x:13.95-7.5,z:-2,w:1.8,f:7},{k:'Tab',x:.72-7.5,z:-1,w:1.4,f:0},{k:'Caps',x:.82-7.5,z:0,w:1.6,f:0},{k:'Enter',x:13.9-7.5,z:0,w:2.2,f:7},{k:'ShiftL',x:1.1-7.5,z:1,w:2.1,f:0},{k:'ShiftR',x:13.62-7.5,z:1,w:2.7,f:7},{k:' ',x:7.1-7.5,z:2,w:6.2,f:8}];
CH[' ']={key:WIDE[6],shift:false}; CH['\n']={key:WIDE[3],shift:false};
export const HOME=['a','s','d','f','j','k','l',';'];
// capitals are made with the little finger of the other hand
export const shiftFor=ch=>{const i=CH[ch];return i&&i.shift?(i.key.f<4?'ShiftR':'ShiftL'):null;};
export const nameOf=ch=>({' ':'Space','\n':'Enter',';':'semicolon',',':'comma','.':'full stop','/':'slash',"'":'apostrophe','"':'speech marks','?':'question mark','!':'exclamation mark',':':'colon','-':'hyphen','_':'underscore','@':'at sign','#':'number sign','$':'dollar sign','%':'per cent sign','&':'ampersand','(':'open bracket',')':'close bracket','*':'asterisk','+':'plus sign','=':'equals sign'})[ch]||ch.toUpperCase();
export const keyName=ch=>ch===' '?'Space':ch==='\n'?'Enter':ch;
