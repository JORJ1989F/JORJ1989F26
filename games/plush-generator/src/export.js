// Exports: glTF for Godot, OBJ, pictures and zips. Produced by Jack Orville Rose Jr.
import * as THREE from 'three';
import { GLTFExporter } from './GLTFExporter.js';
import { ANIMS, pose } from './anim.js';
const BONES=['hips','spine','head','earL','earR','armL','foreL','armR','foreR','legL','shinL','footL','legR','shinR','footR','tail'];
const F=x=>x-Math.floor(x);
// the body as a plain mesh: puffed out to where the fur would end, with a little grain in the colour
function bodyGeo(rig){ const g=rig.sh.geometry,n=g.attributes.position.count,pos=new Float32Array(n*3),col=new Float32Array(n*3),P=g.attributes.position,N=g.attributes.normal,C=g.attributes.color,L=g.attributes.furLen,A=g.attributes.aN;
  for(let i=0;i<n;i++){ const d=rig.L.len*L.getX(i)*(.25+.45*A.getX(i))*Math.min(1,Math.max(0,(P.getY(i)-.02)/.07)); pos.set([P.getX(i)+N.getX(i)*d,P.getY(i)+N.getY(i)*d,P.getZ(i)+N.getZ(i)*d],i*3); const k=.88+.24*F(A.getY(i)*3.1); col.set([C.getX(i)*k,C.getY(i)*k,C.getZ(i)*k],i*3); }
  const o=new THREE.BufferGeometry(); o.setAttribute('position',new THREE.BufferAttribute(pos,3)); o.setAttribute('normal',g.attributes.normal.clone()); o.setAttribute('color',new THREE.BufferAttribute(col,3)); o.setAttribute('skinIndex',g.attributes.skinIndex.clone()); o.setAttribute('skinWeight',g.attributes.skinWeight.clone()); o.setIndex(Array.from(g.index.array)); return o; }
const mats=new Map();
function flat(m){ const key=m.color.getHexString()+(m.side===2?'d':''); if(!mats.has(key)){ const n=new THREE.MeshStandardMaterial({color:m.color.clone(),roughness:Math.min(1,Math.max(.15,m.roughness??.8)),metalness:0,side:m.side}); n.name='c_'+key; mats.set(key,n); } return mats.get(key); }
// a copy of the rigged plush with nothing in it that another program cannot read
export function model(rig){ const keep=BONES.map(n=>rig.B[n].quaternion.clone()),hp=rig.B.hips.position.clone();
  for(const n of BONES)rig.B[n].quaternion.identity(); rig.B.hips.position.set(0,.4,0);
  const root=new THREE.Group(); root.name='Plush'; const bones={}; let parts=0;
  for(const n of BONES){ const s=rig.B[n],b=new THREE.Bone(); b.name=n; b.position.copy(s.position); bones[n]=b; (s.parent.isBone?bones[s.parent.name]:root).add(b); }
  root.updateMatrixWorld(true);
  const body=new THREE.SkinnedMesh(bodyGeo(rig),new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95,metalness:0})); body.name='Body'; body.material.name='fur'; root.add(body);
  body.bind(new THREE.Skeleton(BONES.map(n=>bones[n])),new THREE.Matrix4());
  bones.head.scale.setScalar(1.12);
  const copy=(src,dst)=>{ for(const o of src.children){ if(o.isBone||o.isSkinnedMesh)continue; const c=o.isMesh?new THREE.Mesh(o.geometry.clone(),flat(o.material)):new THREE.Group(); c.name='part'+(++parts); if(o.isMesh){ for(const a of Object.keys(c.geometry.attributes))if(!['position','normal'].includes(a))c.geometry.deleteAttribute(a); } c.position.copy(o.position); c.quaternion.copy(o.quaternion); c.scale.copy(o.scale); dst.add(c); copy(o,c); } };
  for(const n of BONES)copy(rig.B[n],bones[n]);
  BONES.forEach((n,i)=>rig.B[n].quaternion.copy(keep[i])); rig.B.hips.position.copy(hp);
  return {root,bones}; }
export function clips(rig,fps=24){ const out=[];
  for(const [id,A] of Object.entries(ANIMS)){ const n=Math.round(A.len*fps),times=[],rot=BONES.map(()=>[]),hip=[];
    for(let i=0;i<=n;i++){ times.push(i/n*A.len); pose(rig,id,A.loop&&i===n?0:i/n); BONES.forEach((b,j)=>rot[j].push(...rig.B[b].quaternion.toArray())); hip.push(...rig.B.hips.position.toArray()); }
    // Godot loops an imported animation whose name ends in -loop
    out.push(new THREE.AnimationClip(id+(A.loop?'-loop':''),A.len,[...BONES.map((b,j)=>new THREE.QuaternionKeyframeTrack(b+'.quaternion',times,rot[j])),new THREE.VectorKeyframeTrack('hips.position',times,hip)])); }
  return out; }
const gltf=(root,animations=[])=>new Promise((ok,no)=>new GLTFExporter().parse(root,b=>ok(new Uint8Array(b)),no,{binary:true,animations}));
export const riggedGLB=rig=>gltf(model(rig).root,clips(rig));
// the pose as it stands, baked into plain meshes: [{name, mat, pos, nor, col, idx}]
export function bake(rig){ const M=model(rig); for(const n of BONES){M.bones[n].quaternion.copy(rig.B[n].quaternion);} M.bones.hips.position.copy(rig.B.hips.position); M.root.updateMatrixWorld(true); const out=new THREE.Group(); out.name='Plush'; const v=new THREE.Vector3();
  M.root.traverse(o=>{ if(!o.isMesh)return; let g; if(o.isSkinnedMesh){ o.skeleton.update(); g=o.geometry.clone(); const p=g.attributes.position; for(let i=0;i<p.count;i++){ v.fromBufferAttribute(o.geometry.attributes.position,i); o.applyBoneTransform(i,v); v.applyMatrix4(o.matrixWorld); p.setXYZ(i,v.x,v.y,v.z); } g.deleteAttribute('skinIndex'); g.deleteAttribute('skinWeight'); g.computeVertexNormals(); }
    else { g=o.geometry.clone().applyMatrix4(o.matrixWorld); }
    const m=new THREE.Mesh(g,o.material); m.name=o.name; out.add(m); }); return out; }
export const posedGLB=group=>gltf(group);
const srgb=(r,g,b)=>new THREE.Color(r,g,b).convertLinearToSRGB();
export function obj(group,base){ const out=['# Seamrippers plush. Produced by Jack Orville Rose Jr.',`mtllib ${base}.mtl`],lib=new Map(); let off=1;
  const f4=x=>+x.toFixed(4);
  const use=c=>{ const k='m'+c.getHexString(); lib.set(k,c); return k; };
  for(const m of group.children){ const g=m.geometry,P=g.attributes.position,N=g.attributes.normal,C=g.attributes.color,n=P.count,own=C?null:srgb(m.material.color.r,m.material.color.g,m.material.color.b);
    out.push('o '+m.name); for(let i=0;i<n;i++){ const c=C?srgb(C.getX(i),C.getY(i),C.getZ(i)):own; out.push(`v ${f4(P.getX(i))} ${f4(P.getY(i))} ${f4(P.getZ(i))} ${f4(c.r)} ${f4(c.g)} ${f4(c.b)}`); }
    for(let i=0;i<n;i++)out.push(`vn ${f4(N.getX(i))} ${f4(N.getY(i))} ${f4(N.getZ(i))}`);
    const I=g.index?g.index.array:Array.from({length:n},(_,i)=>i),by=new Map();
    for(let t=0;t<I.length;t+=3){ let k; if(C){ const q=[0,0,0]; for(let j=0;j<3;j++){const i=I[t+j];q[0]+=C.getX(i)/3;q[1]+=C.getY(i)/3;q[2]+=C.getZ(i)/3;} const s=srgb(...q),r=v=>Math.min(1,Math.round(v*9)/9); k=use(new THREE.Color().setRGB(r(s.r),r(s.g),r(s.b))); } else k=use(own); if(!by.has(k))by.set(k,[]); const [a,b,c]=[I[t]+off,I[t+1]+off,I[t+2]+off]; by.get(k).push(`f ${a}//${a} ${b}//${b} ${c}//${c}`); }
    for(const [k,faces] of by){ out.push('usemtl '+k); for(const q of faces)out.push(q); } off+=n; }
  const mtl=[...lib].map(([k,c])=>`newmtl ${k}\nKd ${f4(c.r)} ${f4(c.g)} ${f4(c.b)}\nKs 0 0 0\nillum 1\n`).join('');
  return {obj:out.join('\n')+'\n',mtl}; }
// ---- a zip with nothing squeezed, which is all that is needed here
const CRC=new Uint32Array(256).map((_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n;});
export function zip(files){ const parts=[],dir=[]; let off=0; const te=new TextEncoder();
  const head=(n,f)=>{const b=new Uint8Array(n),d=new DataView(b.buffer);let p=0;f((v)=>{d.setUint16(p,v,true);p+=2;},(v)=>{d.setUint32(p,v,true);p+=4;});return b;};
  for(const [name,data] of files){ const nm=te.encode(name),d=typeof data==='string'?te.encode(data):data; let c=~0; for(let i=0;i<d.length;i++)c=CRC[(c^d[i])&255]^(c>>>8); c=~c>>>0;
    parts.push(head(30,(s,l)=>{l(0x04034b50);s(20);s(0x800);s(0);s(0);s(33);l(c);l(d.length);l(d.length);s(nm.length);s(0);}),nm,d);
    dir.push(head(46,(s,l)=>{l(0x02014b50);s(20);s(20);s(0x800);s(0);s(0);s(33);l(c);l(d.length);l(d.length);s(nm.length);s(0);s(0);s(0);s(0);l(0);l(off);}),nm); off+=30+nm.length+d.length; }
  const size=dir.reduce((a,b)=>a+b.length,0); return new Blob([...parts,...dir,head(22,(s,l)=>{l(0x06054b50);s(0);s(0);s(files.length);s(files.length);l(size);l(off);s(0);})],{type:'application/zip'}); }
