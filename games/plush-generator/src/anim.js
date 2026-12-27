// Animations for the generated plush. Produced by Jack Orville Rose Jr.
// Each one is a function of p (0..1 through the cycle) that turns bones. +z is forward, L is +x.
const S=Math.sin,C=Math.cos,TAU=Math.PI*2,up=p=>S(p*Math.PI);
const BONES=['hips','spine','head','earL','earR','armL','foreL','armR','foreR','legL','shinL','footL','legR','shinR','footR','tail'];
export const HIP=.40;
// r(bone,x,y,z) turns a bone; o.lift raises the whole plush off the ground
export const ANIMS={
 idle:{n:'Idle',len:3,loop:1,f:(p,r)=>{const a=S(p*TAU);r('armL',0,0,-.3+.05*a);r('armR',0,0,.3-.05*a);r('foreL',0,0,-.12);r('foreR',0,0,.12);r('head',0,.2*S(p*TAU),.05*S(p*TAU*2));r('spine',.02*S(p*TAU*2),0,0);r('tail',0,.25*S(p*TAU*2),0);}},
 wave:{n:'Wave',len:1.6,loop:1,f:(p,r)=>{r('armL',0,0,-.35);r('foreL',0,0,-.12);r('armR',0,0,-.95);r('foreR',0,0,-.45+.45*S(p*TAU*3));r('head',0,-.12,-.1);r('tail',0,.3*S(p*TAU*3),0);}},
 walk:{n:'Walk',len:1,loop:1,f:(p,r,o)=>{const a=S(p*TAU),b=C(p*TAU);r('legL',-.55*a,0,0);r('legR',.55*a,0,0);r('shinL',.5*Math.max(0,b),0,0);r('shinR',.5*Math.max(0,-b),0,0);r('armL',.45*a,0,-.75);r('armR',-.45*a,0,.75);r('spine',.06,.1*a,0);r('head',0,-.08*a,.05*a);r('earL',.12*b,0,.1*a);r('earR',-.12*b,0,.1*a);r('tail',0,.35*a,0);o.lift=.015*Math.abs(b);}},
 run:{n:'Run',len:.6,loop:1,f:(p,r,o)=>{const a=S(p*TAU),b=C(p*TAU);r('legL',-1*a,0,0);r('legR',1*a,0,0);r('shinL',.9*Math.max(0,b),0,0);r('shinR',.9*Math.max(0,-b),0,0);r('armL',1*a,0,-.9);r('armR',-1*a,0,.9);r('spine',.3,.15*a,0);r('head',-.18,-.1*a,0);r('earL',-.45+.2*S(p*TAU*2),0,.15);r('earR',-.45+.2*S(p*TAU*2),0,-.15);r('tail',.4,.3*a,0);o.lift=.09*Math.abs(a);}},
 jump:{n:'Jump',len:1.2,loop:1,f:(p,r,o)=>{const air=p>.25&&p<.8,h=air?up((p-.25)/.55):0,cr=p<=.25?up(p/.25):p>=.8?up((p-.8)/.2):0;r('legL',-.7*cr-.35*h,0,.1*h);r('legR',-.7*cr-.35*h,0,-.1*h);r('shinL',1.1*cr+.6*h,0,0);r('shinR',1.1*cr+.6*h,0,0);r('spine',.28*cr,0,0);r('head',-.15*h+.15*cr,0,0);r('armL',.3*cr,0,-.4+1.35*h);r('armR',.3*cr,0,.4-1.35*h);r('earL',0,0,-.5*h);r('earR',0,0,.5*h);o.lift=.42*h;}},
 dance:{n:'Dance',len:2,loop:1,f:(p,r,o)=>{const a=S(p*TAU*2),b=S(p*TAU);r('hips',0,.35*b,.14*a);r('spine',0,-.2*b,-.1*a);r('head',.05,.15*b,-.18*a);r('armL',0,-.3,.35+.7*a);r('armR',0,.3,-.35+.7*a);r('foreL',0,0,.3*a);r('foreR',0,0,.3*a);r('legL',0,0,.22*Math.max(0,a));r('legR',0,0,-.22*Math.max(0,-a));r('tail',0,.6*a,0);o.lift=.05*Math.abs(S(p*TAU*4));}},
 cheer:{n:'Cheer',len:1,loop:1,f:(p,r,o)=>{const a=Math.abs(S(p*TAU));r('armL',0,0,.75+.35*a);r('armR',0,0,-.75-.35*a);r('foreL',0,0,.25*a);r('foreR',0,0,-.25*a);r('head',-.2,0,.08*S(p*TAU));r('legL',0,0,.12*a);r('legR',0,0,-.12*a);o.lift=.14*a;}},
 sit:{n:'Sit',len:3,loop:1,f:(p,r)=>{const a=S(p*TAU);r('legL',-1.5,.22,0);r('legR',-1.5,-.22,0);r('spine',-.04+.02*a,0,0);r('armL',0,-.55,-.75);r('armR',0,.55,.75);r('head',.06,.18*a,.06*a);r('tail',-.7,0,0);}},
 skate:{n:'Skate stance',len:2,loop:1,f:(p,r)=>{const a=S(p*TAU);r('hips',0,-.5,0);r('legL',-.55,0,.32);r('legR',-.55,0,-.32);r('shinL',.9,0,-.08);r('shinR',.9,0,.08);r('footL',-.35,0,-.2);r('footR',-.35,0,.2);r('spine',.3,.15,0);r('head',-.2,.35,0);r('armL',0,-.35,-.05+.12*a);r('armR',0,.35,.05+.12*a);}},
 flop:{n:'Flop over',len:1.4,loop:0,f:(p,r,o)=>{const q=Math.min(1,p*1.5),e=q*q,b=q>=1?.08*up((p-.667)/.333):0;r('hips',-1.5*e+b,0,.12*e);r('spine',-.08*e,0,0);r('head',-.1*e,.4*e,.2*e);r('armL',0,0,-.3+.9*e);r('armR',0,0,.3-.6*e);r('legL',-.25*e,0,.28*e);r('legR',-.45*e,0,-.2*e);r('earL',0,0,-.4*e);r('earR',0,0,.4*e);}},
};
// lowest point of the plush, roughly: balls round the joints that can touch the floor
const TOUCH=[['footL',.082],['footR',.082],['hips',.19],['spine',.17],['head',.21],['foreL',.075],['foreR',.075]];
let V;
export function pose(rig,id,p){ const B=rig.B,A=ANIMS[id],o={lift:0}; for(const n of BONES)B[n].rotation.set(0,0,0); B.head.scale.setScalar(1.12); B.hips.position.set(0,HIP,0);
  A.f(p,(n,x,y,z)=>B[n].rotation.set(x,y,z),o);
  V=V||B.hips.position.clone(); rig.root.updateMatrixWorld(true); const inv=rig.body.matrixWorld.clone().invert(); let low=9;
  for(const [n,rad] of TOUCH){ B[n].getWorldPosition(V).applyMatrix4(inv); const y=V.y-rad; if(y<low)low=y; }
  B.hips.position.y=HIP-low+o.lift; rig.root.updateMatrixWorld(true); }
