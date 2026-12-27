// Plush generator for the Seamrippers cast style. Produced by Jack Orville Rose Jr.
import * as THREE from 'three';
import { LOOK, Plush, forget, FUR, FURS } from './plush.js';
import { Tex } from './tex.js';
import { ANIMS, pose } from './anim.js';
import * as X from './export.js';
const $=s=>document.querySelector(s);
const e=(b,p,r,c,k=.05)=>({t:'e',b,p,r,c,k}), c=(b,a,q,ra,rb,col,k=.045,fz=1)=>({t:'c',b,a,q,ra,rb,c:col,k,fz});
const both=f=>[f(1,'L'),f(-1,'R')].flat();
const spot=(p,r,col)=>[p,r,col];

// ---- the pattern pieces, taken from the cast. col: m main, l light, d dark, pink
const EARS={
 bear:['Bear',C=>both((s,n)=>[e('ear'+n,[s*.185,1.165,-.01],[.088,.088,.05],C.m,.03)]),C=>both(s=>[spot([s*.185,1.17,.045],[.055,.055,.05],C.l)])],
 panda:['Panda',C=>both((s,n)=>[e('ear'+n,[s*.195,1.185,-.02],[.078,.078,.05],C.d,.02)])],
 lop:['Lop rabbit',C=>both((s,n)=>[c('ear'+n,[s*.13,1.17,-.02],[s*.27,1.02,0],.05,.075,C.m,.03,.55),c('ear'+n,[s*.27,1.02,0],[s*.295,s>0?.7:.76,.03],.075,.062,C.m,.04,.55)])],
 bunny:['Upright rabbit',C=>both((s,n)=>[c('ear'+n,[s*.1,1.14,-.01],[s*.17,1.43,-.03],.06,.062,C.m,.03,.5)]),C=>both(s=>[spot([s*.145,1.32,.02],[.035,.11,.05],C.p)])],
 fox:['Fox',C=>both((s,n)=>[c('ear'+n,[s*.15,1.12,-.01],[s*.215,1.3,-.02],.082,.018,C.m,.03,.5)]),C=>both(s=>[spot([s*.2,1.2,.03],[.035,.08,.04],C.d)])],
 cat:['Cat',C=>both((s,n)=>[c('ear'+n,[s*.14,1.13,-.01],[s*.195,1.265,-.02],.078,.016,C.m,.025,.45)]),C=>both(s=>[spot([s*.185,1.19,.03],[.03,.06,.03],C.p)])],
 spaniel:['Spaniel',C=>both((s,n)=>[c('ear'+n,[s*.2,1.12,0],[s*.29,.99,.01],.06,.08,C.d,.03,.5),c('ear'+n,[s*.29,.99,.01],[s*.285,.83,.03],.08,.085,C.d,.04,.5)])],
 koala:['Koala',C=>both((s,n)=>[e('ear'+n,[s*.255,1.12,-.01],[.118,.112,.055],C.m,.03)]),C=>both(s=>[spot([s*.255,1.12,.05],[.075,.07,.05],C.l)])],
 elephant:['Elephant',C=>both((s,n)=>[e('ear'+n,[s*.335,1.02,-.03],[.165,.185,.034],C.m,.03)]),C=>both(s=>[spot([s*.335,1.02,.03],[.125,.14,.05],C.p)])],
 moth:['Moth feelers',C=>both((s,n)=>[c('ear'+n,[s*.08,1.15,.04],[s*.2,1.34,.08],.018,.026,C.d,.02)])],
 frog:['Frog eyes',C=>both((s,n)=>[e('head',[s*.135,1.115,.05],[.082,.082,.08],C.m,.03)])],
 none:['None',C=>both((s,n)=>[e('ear'+n,[s*.1,1.0,-.1],[.03,.03,.03],C.m,.04)])],
};
const A='head';
const FACES={
 button:['Round muzzle',C=>[e(A,[0,.945,.185],[.108,.08,.085],C.l,.03)],{nose:[0,.985,.268,.042,.028],mouth:1}],
 puffs:['Cheek puffs',C=>[e(A,[.045,.945,.19],[.062,.052,.055],C.l,.025),e(A,[-.045,.945,.19],[.062,.052,.055],C.l,.025)],{nose:[0,.985,.235,.026,.018],mouth:1}],
 snout:['Long snout',C=>[c(A,[0,.95,.14],[0,.925,.245],.1,.078,C.l,.04)],{nose:[0,.975,.325,.044,.03],mouth:1}],
 pointy:['Fox nose',C=>[c(A,[0,.955,.12],[0,.93,.3],.105,.04,C.l,.05)],{nose:[0,.945,.338,.032,.026],mouth:0}],
 beak:['Beak',C=>[c(A,[0,.965,.17],[0,.945,.3],.055,.018,C.beak,.02)],{mouth:0}],
 carrot:['Carrot nose',C=>[c(A,[0,.985,.17],[0,.975,.36],.042,.012,'#f0842a',.015)],{mouth:1}],
 koala:['Koala nose',C=>[e(A,[0,.96,.205],[.045,.066,.042],'#2a282e',.015),e(A,[0,.905,.17],[.09,.05,.07],C.l,.03)],{mouth:0}],
 trunk:['Trunk',C=>[c(A,[0,.95,.17],[0,.83,.3],.085,.062,C.m,.05),c(A,[0,.83,.3],[0,.72,.32],.062,.052,C.m,.04),c(A,[0,.72,.32],[0,.665,.4],.052,.046,C.m,.04)],{mouth:0}],
 frog:['Wide grin',C=>[],{mouth:2,paint:C=>[spot([0,.88,.2],[.2,.075,.12],C.l)]}],
};
const TAILS={
 bob:['Bobtail',C=>[e('tail',[0,.42,-.205],[.07,.07,.07],C.m,.03)]],
 pom:['Pom-pom',C=>[e('tail',[0,.44,-.21],[.085,.085,.085],C.l,.02)]],
 brush:['Fox brush',C=>[c('tail',[0,.42,-.17],[0,.5,-.4],.06,.115,C.m,.04),c('tail',[0,.5,-.4],[0,.68,-.5],.115,.03,C.l,.05)]],
 long:['Long tail',C=>[c('tail',[0,.42,-.18],[0,.44,-.42],.042,.042,C.m,.03),c('tail',[0,.44,-.42],[.05,.7,-.5],.042,.036,C.d,.03)]],
 wag:['Short wag',C=>[c('tail',[0,.44,-.18],[0,.56,-.32],.045,.055,C.d,.03)]],
 tuft:['Elephant tuft',C=>[c('tail',[0,.45,-.2],[0,.33,-.28],.02,.018,C.m,.02),e('tail',[0,.31,-.285],[.03,.045,.03],C.d,.02)]],
};
const BUILDS={ standard:['Standard',1,1],slim:['Slim',.9,.9],chunky:['Chunky',1.2,1.14],tiny:['Stubby',1.06,.8],lanky:['Lanky',.92,1.02] };
const EXTRAS={ none:['None',()=>[]], wings:['Moth wings',C=>both(s=>[e('spine',[s*.34,.74,-.17],[.25,.24,.022],C.d,.03),e('hips',[s*.27,.48,-.16],[.17,.15,.02],C.d,.03)]),C=>both(s=>[spot([s*.4,.78,-.17],[.075,.075,.06],'#2c2026'),spot([s*.4,.78,-.17],[.035,.035,.08],'#e0a52c'),spot([s*.27,.47,-.16],[.06,.06,.06],C.l)])],
 ruff:['Fluffy ruff',C=>[e('spine',[0,.8,.03],[.215,.095,.2],C.l,.03)]] };
const PATTERNS={none:'Plain',stripes:'Stripes',spots:'Spots',patches:'Patches',mask:'Eye patches',blaze:'Face blaze',mended:'Mended patches'};
const WEAR={scarf:'Scarf',bandana:'Bandana',bowtie:'Bow tie',beanie:'Beanie',helmet:'Helmet',headphones:'Headphones',goggles:'Goggles'};
const NECK=['none','scarf','bandana','bowtie'], HAT=['none','beanie','helmet','headphones','goggles'];
const EYES={button:'Glossy bead',iris:'Coloured iris',odd:'One sewn button'};

// ---- colours that look like a toy box: main, light, dark
const PALS=[['Honey','#a5713f','#e2bd86','#5a3620'],['Oat','#d9d2c8','#fbf8f2','#8a7e72'],['Leaf','#5f9a3c','#d9dc94','#2f5a26'],['Rust','#cf6826','#f6ead8','#33211c'],['Panda','#f2efe8','#ffffff','#25232a'],['Night','#27324e','#f8f6f0','#141a2c'],['Slate','#8d9bb0','#aab6c8','#5b6678'],['Ash','#a59a8a','#f5f1ea','#6d665e'],['Biscuit','#ead2a6','#f8efe0','#96562a'],['Storm','#8f8f98','#e4e2e0','#4a474e'],['Moth','#cdb89a','#f6ecd8','#6b5136'],['Snow','#f7fbff','#ffffff','#6b4428'],
 ['Raspberry','#c8486a','#f7d9df','#6b2038'],['Sky','#6fa8d8','#e8f3fb','#2f5578'],['Plum','#7a5698','#e3d5ee','#3a2450'],['Mustard','#d8a02c','#fbe9b0','#7a4a12'],['Mint','#6fbf9f','#e4f6ec','#27604c'],['Coral','#e8785a','#fde2d2','#8a3424'],['Cocoa','#6a4634','#c8a488','#32201a']];
const CLOTH=['#c8323c','#2f8f6b','#6a3f7a','#e0a52c','#3a86c8','#24344f','#e8873a','#d8472e','#4f9d73','#f2e6cc','#f4f1e6','#2a2a2e','#6b2a3a','#3f7f6a','#ffcf33','#8c5bd0'];
const NAMES=['Pudding','Bramble','Pip','Marlow','Tansy','Gumdrop','Sorrel','Nutmeg','Bobbin','Pumpernickel','Fennel','Mittens','Toggle','Crumpet','Sprocket','Dumpling','Hazel','Noodle','Figgy','Rhubarb','Thimble','Kipper','Sunny','Mop','Parsnip','Button','Clementine','Otto','Plum','Scraps','Treacle','Wick'];
const SEWN=['Market stall, Saturday','Won at a fair','Birthday, fourth one','Lost and found, unclaimed','Knitted by a neighbour','Made from an old curtain','Factory second, lot 27','Airport, gate 9','Left on a bus, twice','Church jumble, 50p','Sewn from a winter coat','Under the stairs since 1997','Came free with a lamp','Hand-me-down, third owner'];
const BIO=['Owns one scarf and several opinions.','Lands on the soft bits, mostly.','First into the toy box, last to tidy it.','Has never once finished a nap.','Keeps a spare button for emergencies.','Smells faintly of the airing cupboard.','Grinds rails. Also crayons.','Not allowed near the washing machine again.','Claims the ears are aerodynamic.','Bounces back. Literally.'];
const KINDS={bear:'bear',panda:'panda bear',lop:'lop rabbit',bunny:'rabbit',fox:'fox',cat:'cat',spaniel:'pup',koala:'koala',elephant:'elephant',moth:'moth',frog:'frog',none:'oddling'};

// ---- recipe
let seed=1; const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296;};
const FIELDS=[['ears','Ears'],['face','Face'],['tail','Tail'],['build','Body'],['extra','Extra'],['pal','Colours'],['pat','Pattern'],['fur','Fur'],['eyes','Eyes'],['neck','Neck'],['hat','Hat']];
const OPT={ears:k(EARS),face:k(FACES),tail:k(TAILS),build:k(BUILDS),extra:k(EXTRAS),pal:PALS.map((p,i)=>[i,p[0]]),pat:Object.entries(PATTERNS),fur:FURS.map((f,i)=>[i,f[0]]),eyes:Object.entries(EYES),neck:NECK.map(v=>[v,WEAR[v]||'None']),hat:HAT.map(v=>[v,WEAR[v]||'None'])};
function k(o){return Object.entries(o).map(([a,b])=>[a,b[0]]);}
let R=null; const locked=new Set();
function roll(s,keepEars){ const r=rng(s),pick=a=>a[r()*a.length|0],col=()=>pick(CLOTH); const o={};
  let ears=pick(Object.keys(EARS).filter(x=>x!=='none'||r()<.3)); if(keepEars)ears=keepEars;
  // most plush are an animal you can name; some are a happy muddle
  const natural={bear:['button','snout'],panda:['button'],lop:['puffs'],bunny:['puffs'],fox:['pointy'],cat:['puffs'],spaniel:['snout'],koala:['koala'],elephant:['trunk'],moth:['button'],frog:['frog'],none:['beak','carrot']};
  const tails={bear:['bob'],panda:['bob'],lop:['pom'],bunny:['pom'],fox:['brush'],cat:['long'],spaniel:['wag'],koala:['bob'],elephant:['tuft'],moth:['bob'],frog:['bob'],none:['bob','wag']};
  const muddle=r()<.2;
  o.ears=ears; o.face=muddle?pick(Object.keys(FACES)):pick(natural[ears]); o.tail=muddle?pick(Object.keys(TAILS)):pick(tails[ears]);
  o.build=pick(Object.keys(BUILDS)); o.extra=ears==='moth'?pick(['wings','ruff','wings']):r()<.08?pick(['wings','ruff']):'none';
  o.pal=r()*PALS.length|0; o.pat=r()<.5?'none':pick(Object.keys(PATTERNS).slice(1)); o.fur=pick([0,0,0,1,2,3,4]); o.eyes=pick(['button','button','button','iris','odd']);
  o.neck=pick(['none','scarf','bandana','bowtie','scarf']); o.hat=pick(['none','none','none','beanie','helmet','headphones','goggles']);
  o.iris=pick(['#7ea63a','#3a86c8','#c98a1c','#8c5bd0','#a0522d']); o.c1=col(); o.c2=col(); o.c3=col(); o.c4=col();
  if(o.ears==='frog')o.hat=o.hat==='headphones'?o.hat:'none'; if(o.face==='trunk')o.neck='none'; o.name=pick(NAMES); o.sew=pick(SEWN); o.bio=pick(BIO); return o; }
function look(o){ const [,m,l,d]=PALS[o.pal]||PALS[0]; const C={m,l,d,p:'#e6a9a4',beak:'#f09a2e'}; const [,fat,limb]=BUILDS[o.build]; const F=FACES[o.face],frog=o.ears==='frog';
  const panda=o.pal===4; const lm=panda?d:m; const paw=o.pat==='mask'||o.ears==='fox'?d:lm;
  const v=[ e('hips',[0,.46,0],[.215*fat,.2,.195*fat],m,.08), e('spine',[0,.63,0],[.18*fat,.2,.165*fat],m,.08), e('head',[0,frog?.965:.99,.01],frog?[.265,.17,.215]:[.245,.215,.22],m,.035) ];
  v.push(...both((s,n)=>[c('arm'+n,[s*.15,.735,0],[s*.33,.67,0],.072*limb,.076*limb,lm,.05),c('fore'+n,[s*.33,.67,0],[s*.47,.62,0],.076*limb,.086*limb,paw,.05),c('leg'+n,[s*.105,.37,0],[s*.12,.215,0],.098*limb,.088*limb,lm,.055),c('shin'+n,[s*.12,.215,0],[s*.125,.1,0],.088*limb,.08*limb,lm,.05),e('foot'+n,[s*.128,.075,.045],[.088*limb,.07,.13*limb],paw,.04)]));
  const ear=EARS[o.ears],ex=EXTRAS[o.extra]; v.push(...ear[1](C),...F[1](C),...TAILS[o.tail][1](C),...ex[1](C));
  const paint=[spot([0,.52,.2],[.12*fat,.17,.11],l),...(ear[2]?.(C)||[]),...(F[2].paint?.(C)||[]),...(ex[2]?.(C)||[])];
  if(o.pat==='mask')paint.push(...both(s=>[spot([s*.1,1.005,.2],[.066,.082,.07],d)]));
  if(o.pat==='blaze')paint.push(spot([0,1.1,.19],[.05,.16,.1],l),spot([0,.93,.19],[.14,.1,.1],l));
  if(o.pat==='mended')paint.push(spot([.09,.47,.2],[.075,.075,.09],'#5b78b8'),spot([-.13,1.09,.12],[.075,.07,.1],'#a34a48'),spot([.44,.63,0],[.07,.1,.1],'#6b7a4a'));
  const eye=frog?[.138,1.13,.118,.046]:[.095,1.025,.195]; if(o.eyes==='iris'){eye[3]=eye[3]||.044;eye[4]=o.iris;} if(o.face==='beak')eye[1]=1.035;
  const [,len,curl]=FURS[o.fur];
  const L={len,curl,v,paint,eye,mouth:F[2].mouth,pads:l,odd:o.eyes==='odd',worn:o.fur===4,wear:[]};
  if(F[2].nose)L.nose=[...F[2].nose,o.ears==='cat'?'#d97a84':o.ears==='lop'||o.ears==='bunny'?'#e08898':'#2a1a14'];
  if(o.face==='puffs'&&o.ears==='cat')L.whisk=1;
  if(o.pat==='stripes')L.stripe=[d,30]; if(o.pat==='spots'||o.pat==='patches')L.pat=[o.pat,d];
  if(o.neck!=='none')L.wear.push([o.neck,o.c1,o.c2]); if(o.hat!=='none')L.wear.push([o.hat,o.c3,o.c4]); return L; }

// ---- the stage
const canvas=$('#view'); let busy=false;
let renderer;
// ask for the best first, then for less, before giving up
for(const antialias of [true,false]){ try{ renderer=new THREE.WebGLRenderer({canvas,antialias,alpha:true,preserveDrawingBuffer:true}); break; }catch(err){ console.warn(err); } }
if(!renderer){ oops('Your browser would not start 3D graphics (WebGL). Close every tab and reopen the browser. If it still happens, open the browser settings, search for "graphics acceleration", turn it on and restart.',true); throw new Error('no WebGL'); }
// a graphics chip that cannot draw the strand fur still gets a smooth plush
let smooth=false; renderer.debug.onShaderError=()=>{ smooth=true; };
function fallback(){ if(!smooth||!rig)return; rig.fur.visible=false; rig.sh.material=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95}); }
canvas.addEventListener('webglcontextlost',()=>oops('the graphics chip stopped. Reload the page.'));
renderer.setPixelRatio(Math.min(devicePixelRatio,2)); renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.05; renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1,.1,40);
{ const es=new THREE.Scene(); es.add(new THREE.Mesh(new THREE.SphereGeometry(20,32,16),new THREE.ShaderMaterial({side:THREE.BackSide,vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;void main(){float y=normalize(p).y;vec3 c=mix(vec3(.45,.30,.20),vec3(.95,.82,.66),smoothstep(-.4,.1,y));c=mix(c,vec3(.62,.74,.95),smoothstep(.15,.9,y));c+=vec3(2.2,1.9,1.5)*pow(max(dot(normalize(p),normalize(vec3(.6,.6,.6))),0.),24.);gl_FragColor=vec4(c,1.);}'})));
  const pm=new THREE.PMREMGenerator(renderer); scene.environment=pm.fromScene(es,.02).texture; scene.environmentIntensity=.75; pm.dispose(); }
const sun=new THREE.DirectionalLight(0xfff0dc,2.3); sun.position.set(2.2,3.4,2.6); sun.castShadow=true; sun.shadow.mapSize.set(1024,1024); Object.assign(sun.shadow.camera,{left:-1.6,right:1.6,top:2.2,bottom:-.6,near:1,far:9}); sun.shadow.bias=-.0005; sun.shadow.radius=4; scene.add(sun,new THREE.HemisphereLight(0xdfe8ff,0x8a6a4a,.7));
const floor=new THREE.Mesh(new THREE.CircleGeometry(1.4,64),new THREE.ShadowMaterial({opacity:.28})); floor.rotation.x=-Math.PI/2; floor.receiveShadow=true; scene.add(floor);
const tex=new Tex(renderer,512,1);
let rig=null,yaw=0,drag=null,spin=true,wave=0;
FUR.density=130;
function build(){ LOOK.gen=()=>look(R); forget('gen'); if(rig){scene.remove(rig.root);rig.dispose();} rig=new Plush('gen',tex,{}); rig.boardG.visible=false; rig.kr.visible=false; rig.yaw=0; scene.add(rig.root); frameIt(); }
let anim='idle',phase=0,playing=true;
const posed=()=>{ pose(rig,anim,phase); };
function frameIt(){ const tall=R.ears==='bunny'?.26:R.ears==='moth'||R.ears==='fox'?.14:.06; const half=.95+tall/2,asp=cam.aspect; const d=Math.max(half,.78/asp)/Math.tan(15*Math.PI/180); cam.position.set(0,.98+tall/2,d); cam.lookAt(0,.84+tall/2,0); }
function size(){ const b=$('#stage').getBoundingClientRect(); renderer.setSize(b.width,b.height,false); cam.aspect=b.width/b.height; cam.updateProjectionMatrix(); if(rig)frameIt(); }
function draw(){ if(!rig)return; rig.root.rotation.y=0; posed(); rig.root.rotation.y=yaw; renderer.render(scene,cam); }
let last=0; renderer.setAnimationLoop(ms=>{ const dt=Math.min(.05,(ms-last)/1000); last=ms; if(busy)return; if(spin&&!drag)yaw+=dt*.35; if(playing){ const A=ANIMS[anim]; phase+=dt/A.len; if(phase>=1){ if(A.loop||phase>=1.6)phase=0; } $('#scrub').value=Math.min(1,phase); } if(wave&&performance.now()>wave){wave=0;setAnim('idle');} draw(); fallback(); });
canvas.onpointerdown=ev=>{drag={x:ev.clientX,y:yaw,m:0};canvas.setPointerCapture(ev.pointerId);};
canvas.onpointermove=ev=>{if(drag){const dx=ev.clientX-drag.x;drag.m=Math.max(drag.m,Math.abs(dx));yaw=drag.y+dx*.01;}};
canvas.onpointerup=()=>{if(drag&&drag.m<5){setAnim('wave');wave=performance.now()+1600;}else spin=false;drag=null;$('#spin').textContent=spin?'Stop turning':'Turn around';};

// ---- the controls
const enc=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o)))), dec=s=>JSON.parse(decodeURIComponent(escape(atob(s))));
function valid(o){ const has=(f,v)=>OPT[f].some(x=>String(x[0])===String(v)); if(!o||!FIELDS.every(([f])=>has(f,o[f])))return null; for(const x of ['iris','c1','c2','c3','c4'])if(!/^#[0-9a-f]{6}$/i.test(o[x]))return null; for(const x of ['name','sew','bio'])o[x]=String(o[x]||'').slice(0,80); return o; }
function show(){ $('#name').value=R.name; const kind=KINDS[R.ears]; $('#kind').textContent=PALS[R.pal][0]+' '+kind; $('#sew').textContent=R.sew; $('#bio').textContent=R.bio;
  for(const [f] of FIELDS)$('#f_'+f).value=R[f]; try{history.replaceState(null,'','#'+enc(R));}catch(_){} }
function set(o){ R=o; show(); $('#busy').hidden=false; requestAnimationFrame(()=>requestAnimationFrame(()=>{build();$('#busy').hidden=true;})); }
function sew(){ const n=roll(seed=(Math.random()*2**31)|0,R&&locked.has('ears')?R.ears:null); if(R)for(const f of locked){ n[f]=R[f]; if(f==='neck'){n.c1=R.c1;n.c2=R.c2;} if(f==='hat'){n.c3=R.c3;n.c4=R.c4;} if(f==='eyes')n.iris=R.iris; } yaw=-.25; set(n); }
for(const [f,label] of FIELDS){ const row=document.createElement('div'); row.className='row'; row.innerHTML=`<label for="f_${f}">${label}</label><select id="f_${f}"></select><button class="lock" aria-pressed="false" aria-label="Keep ${label}" title="Keep this when sewing a new one">○</button>`; const s=row.querySelector('select'); for(const [v,t] of OPT[f])s.add(new Option(t,v));
  s.onchange=()=>{ R[f]=f==='pal'||f==='fur'?+s.value:s.value; set(R); };
  const b=row.querySelector('button'); b.onclick=()=>{ const on=!locked.has(f); on?locked.add(f):locked.delete(f); b.setAttribute('aria-pressed',on); b.textContent=on?'●':'○'; }; $('#fields').append(row); }
$('#new').onclick=sew; $('#name').oninput=ev=>{R.name=ev.target.value;try{history.replaceState(null,'','#'+enc(R));}catch(_){}};
$('#recolor').onclick=()=>{ const p=()=>CLOTH[Math.random()*CLOTH.length|0]; Object.assign(R,{c1:p(),c2:p(),c3:p(),c4:p()}); set(R); };
$('#spin').onclick=()=>{spin=!spin;$('#spin').textContent=spin?'Stop turning':'Turn around';};
const save=(url,name)=>{const a=document.createElement('a');a.href=url;a.download=name;a.click();};
const file=()=>(R.name.replace(/[^\p{L}\p{N} _-]/gu,'').trim()||'plush');
function snap(){ draw(); const c2=document.createElement('canvas'); c2.width=canvas.width;c2.height=canvas.height; const x=c2.getContext('2d'); x.drawImage(canvas,0,0); return c2; }
$('#png').onclick=()=>save(snap().toDataURL('image/png'),file()+'.png');
$('#json').onclick=()=>{const u=URL.createObjectURL(new Blob([JSON.stringify({recipe:R,look:look(R)},null,1)],{type:'application/json'}));save(u,file()+'.json');setTimeout(()=>URL.revokeObjectURL(u),2000);};
// the toy box: kept in this browser
let box=[]; try{box=JSON.parse(localStorage.getItem('plushbox')||'[]').filter(q=>valid(q.r)&&/^data:image\/png;base64,/.test(q.img));}catch(_){}
function shelf(){ const el=$('#box'); el.textContent=''; $('#empty').hidden=box.length>0; box.forEach((q,i)=>{ const d=document.createElement('figure'); const im=new Image(); im.src=q.img; im.alt=q.r.name; const b=document.createElement('button'); b.className='pick'; b.append(im); b.onclick=()=>set({...q.r}); const cap=document.createElement('figcaption'); cap.textContent=q.r.name; const x=document.createElement('button'); x.className='del'; x.textContent='×'; x.setAttribute('aria-label','Remove '+q.r.name); x.onclick=()=>{box.splice(i,1);keep();}; d.append(b,cap,x); el.append(d); }); }
function keep(){ try{localStorage.setItem('plushbox',JSON.stringify(box));}catch(_){} shelf(); }
$('#keep').onclick=()=>{ const s=snap(),t=document.createElement('canvas'); t.width=t.height=200; const m=Math.min(s.width,s.height); t.getContext('2d').drawImage(s,(s.width-m)/2,(s.height-m)/2,m,m,0,0,200,200); box.unshift({r:{...R},img:t.toDataURL('image/png')}); box=box.slice(0,24); keep(); };
new ResizeObserver(size).observe($('#stage')); size(); shelf();
let start=null; try{if(location.hash.length>1)start=valid(dec(location.hash.slice(1)));}catch(_){}
start?set(start):sew();
// ---- animation controls
for(const [id,A] of Object.entries(ANIMS))$('#anim').add(new Option(A.n,id));
function setAnim(id){ anim=id; phase=0; playing=true; $('#anim').value=id; $('#play').textContent='Pause'; }
$('#anim').onchange=ev=>{wave=0;setAnim(ev.target.value);};
$('#play').onclick=()=>{playing=!playing;wave=0;$('#play').textContent=playing?'Pause':'Play';};
$('#scrub').oninput=ev=>{playing=false;wave=0;phase=+ev.target.value;$('#play').textContent='Play';draw();};
// ---- exports
const blob=(data,type='application/octet-stream')=>data instanceof Blob?data:new Blob([data],{type});
const send=(data,name,type)=>{const u=URL.createObjectURL(blob(data,type));save(u,name);setTimeout(()=>URL.revokeObjectURL(u),30000);};
const wait=()=>new Promise(r=>setTimeout(r,0));
const safe=()=>file().replace(/ /g,'_');
// pictures are taken on a square sheet of their own size, then everything is put back
async function job(label,fn){ if(busy||!rig)return; busy=true; const was={anim,phase,yaw}; const all=[...document.querySelectorAll('button,select,input')]; all.forEach(x=>x.disabled=true); const say=t=>{$('#status').textContent=t;};
  try{ say(label+'…'); await wait(); await fn(say); say(label+': saved to your downloads.'); }catch(err){ console.error(err); say(label+' failed: '+err.message); }
  finally{ ({anim,phase,yaw}=was); all.forEach(x=>x.disabled=false); size(); busy=false; draw(); } }
const still=(id,p)=>{ anim=id; phase=p; rig.root.rotation.y=0; posed(); };
const poses=()=>{ const n=+$('#count').value,ids=$('#which').value==='all'?Object.keys(ANIMS):[anim]; return ids.flatMap(id=>Array.from({length:n},(_,i)=>({id,p:ANIMS[id].loop?i/n:(n>1?i/(n-1):1),tag:id+'_'+String(i+1).padStart(2,'0')}))); };
const VIEWS=[['front',0],['angle',-.65],['side',-Math.PI/2],['back',Math.PI]];
$('#glb').onclick=()=>job('Godot model',async()=>send(await X.riggedGLB(rig),safe()+'.glb','model/gltf-binary'));
$('#objone').onclick=()=>job('OBJ of this pose',async()=>{ still(anim,phase); const n=safe()+'_'+anim,o=X.obj(X.bake(rig),n); send(X.zip([[n+'.obj',o.obj],[n+'.mtl',o.mtl]]),n+'_obj.zip'); });
$('#jpgs').onclick=()=>job('Pose pictures',async say=>{ const list=poses(),files=[],back=document.createElement('canvas'); back.width=back.height=1024; const x=back.getContext('2d'); const pr=renderer.getPixelRatio(); renderer.setPixelRatio(1);
  try{ renderer.setSize(1024,1024,false); cam.aspect=1; cam.position.set(0,1.05,5.6); cam.lookAt(0,.86,0); cam.updateProjectionMatrix();
    for(const [i,q] of list.entries()){ for(const [v,ang] of VIEWS){ still(q.id,q.p); rig.root.rotation.y=ang; renderer.render(scene,cam); const g=x.createRadialGradient(512,380,60,512,512,760); g.addColorStop(0,'#fff8ea'); g.addColorStop(1,'#e3c9a3'); x.fillStyle=g; x.fillRect(0,0,1024,1024); x.drawImage(canvas,0,0); const b=await new Promise(r=>back.toBlob(r,'image/jpeg',.92)); files.push([q.id+'/'+q.tag+'_'+v+'.jpg',new Uint8Array(await b.arrayBuffer())]); } say('Pose pictures: '+(i+1)+' of '+list.length+' poses'); await wait(); }
  } finally { renderer.setPixelRatio(pr); }
  send(X.zip(files),safe()+'_pictures.zip'); });
$('#models').onclick=()=>job('Pose models',async say=>{ const list=poses(),files=[]; for(const [i,q] of list.entries()){ still(q.id,q.p); const g=X.bake(rig),n=q.tag,o=X.obj(g,n); files.push([q.id+'/'+n+'.obj',o.obj],[q.id+'/'+n+'.mtl',o.mtl],[q.id+'/'+n+'.glb',await X.posedGLB(g)]); say('Pose models: '+(i+1)+' of '+list.length); await wait(); }
  send(X.zip(files),safe()+'_pose_models.zip'); });
window.gen={X,still,bake:()=>X.bake(rig),get rig(){return rig;},ANIMS,setAnim,sew,set,roll,halt:()=>renderer.setAnimationLoop(null),draw:(y)=>{spin=false;yaw=y;draw();},get R(){return R;}};
