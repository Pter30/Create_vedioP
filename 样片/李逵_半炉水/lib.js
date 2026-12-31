// 基础绘图工具：全部用 Canvas 2D 画，按时间 t 确定性出帧
const W=1920,H=1080,TAU=Math.PI*2;
const C={ink0:'#0a0d18',ink1:'#131a2c',ink2:'#1e2943',ink3:'#33466b',mist:'#8196ba',moon:'#f6edd6',red:'#c9432e',redD:'#8f2a20',
 skL:'#a5673f',skM:'#8a5133',skD:'#643722',hair:'#14121b',hairL:'#2b2735',robe:'#352b38',robeD:'#211a26',robeL:'#4c3d4c',
 stL:'#94a1ae',stM:'#6b7885',stD:'#414c59',stK:'#29313c',clL:'#a9d0de',clM:'#6fa0ba',clD:'#46718d',oldL:'#d3a985',oldM:'#b98a67',oldD:'#8c6147'};
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,k)=>a+(b-a)*k;
const seg=(t,a,b)=>clamp((t-a)/(b-a)),io=x=>x*x*(3-2*x),out=x=>1-Math.pow(1-x,3),inn=x=>x*x*x;
const rnd=s=>{const x=Math.sin(s*127.1+11.7)*43758.5453;return x-Math.floor(x)};
function mk(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function P(c,p,f,s,lw){c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=lw||3;c.lineJoin='round';c.stroke()}}
function S(c,p,f){const n=p.length,m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];c.beginPath();let q=m(p[n-1],p[0]);c.moveTo(...q);for(let i=0;i<n;i++){q=m(p[i],p[(i+1)%n]);c.quadraticCurveTo(p[i][0],p[i][1],...q)}c.closePath();c.fillStyle=f;c.fill()}
function L(c,p,col,w){c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke()}
function Q(c,a,b,d,col,w){c.beginPath();c.moveTo(...a);c.quadraticCurveTo(...b,...d);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.stroke()}
function E(c,x,y,rx,ry,f,r=0){c.beginPath();c.ellipse(x,y,rx,ry,r,0,TAU);c.fillStyle=f;c.fill()}
const lg=(c,x0,y0,x1,y1,...s)=>{const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach((k,i)=>g.addColorStop(i/(s.length-1),k));return g};
const rg=(c,x,y,r,...s)=>{const g=c.createRadialGradient(x,y,0,x,y,r);s.forEach((k,i)=>g.addColorStop(i/(s.length-1),k));return g};
function at(c,x,y,s,r,fn){c.save();c.translate(x,y);c.rotate(r||0);if(Array.isArray(s))c.scale(...s);else c.scale(s,s);fn(c);c.restore()}
function glow(c,x,y,r,col,a){c.save();c.globalCompositeOperation='screen';c.globalAlpha*=a;c.fillStyle=rg(c,x,y,r,col,'rgba(0,0,0,0)');c.fillRect(x-r,y-r,2*r,2*r);c.restore()}
const _b={};function blur(c,k,fn){const w=Math.round(W/k),h=Math.round(H/k),o=_b[k]||(_b[k]=mk(w,h)),x=o.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,w,h);x.setTransform(1/k,0,0,1/k,0,0);fn(x);const o2=_b['f'+k]||(_b['f'+k]=mk(w,h)),y=o2.getContext('2d');y.clearRect(0,0,w,h);y.filter='blur(1.3px)';y.drawImage(o,0,0);c.save();c.imageSmoothingQuality='high';c.drawImage(o2,0,0,W,H);c.restore()}
// 景
function sky(c,a,b,d){c.fillStyle=lg(c,0,0,0,H,a,b,d);c.fillRect(-200,-200,W+400,H+400)}
function stars(c,n,t){for(let i=0;i<n;i++){c.globalAlpha=.25+.5*rnd(i+9)*(.6+.4*Math.sin(t*2+i));E(c,rnd(i)*W,rnd(i+50)*520,1+rnd(i+7)*1.8,1+rnd(i+7)*1.8,'#dfe8ff')}c.globalAlpha=1}
function moon(c,x,y,r){glow(c,x,y,r*5,'#5f7fae',.75);glow(c,x,y,r*2.2,'#b9c6d8',.55);E(c,x,y,r,r,rg(c,x-r*.2,y-r*.2,r*1.3,'#fffaf0',C.moon,'#dccfae'));c.globalAlpha=.13;E(c,x-r*.3,y+r*.1,r*.24,r*.2,'#8d8468');E(c,x+r*.3,y-r*.3,r*.16,r*.13,'#8d8468');E(c,x+r*.15,y+r*.42,r*.2,r*.12,'#8d8468');c.globalAlpha=1}
function ridge(c,sd,y,amp,step,col,off,hi){const p=[[-50,H+50]],i0=Math.floor(off/step)-1;for(let i=i0;i<i0+W/step+4;i++)p.push([i*step-off,y-amp*rnd(i*3.3+sd)*(i%2?1:.35)]);p.push([W+50,H+50]);P(c,p,col);
 if(hi)for(let j=1;j<p.length-2;j++){const a=p[j],b=p[j+1];if(a[1]<b[1])P(c,[a,b,[a[0]+step*.25,b[1]+amp*.5]],hi)}}
function pine(c,x,y,h,a,b,sw=0){at(c,x,y,h/400,sw,c=>{P(c,[[-9,0],[9,0],[6,-150],[-6,-150]],b);for(let i=0;i<4;i++){const w=112-i*22,yy=-60-i*82;P(c,[[-w,yy],[0,yy-140],[w,yy],[w*.4,yy-14],[0,yy+6],[-w*.45,yy-12]],b);P(c,[[-w,yy],[0,yy-140],[-w*.12,yy-6],[-w*.45,yy-12]],a)}})}
function pines(c,sd,y,h,gap,a,b,off,t){const i0=Math.floor(off/gap)-1;for(let i=i0;i<i0+W/gap+3;i++)pine(c,i*gap-off+gap*.5*rnd(i+sd),y+30*rnd(i*2+sd),h*(.7+.6*rnd(i*5+sd)),a,b,.012*Math.sin(t*1.3+i))}
function fog(c,y,a,off,col='#7e95bd'){for(let i=0;i<7;i++){const x=((i*430-off*(1+.2*rnd(i)))%3000+3000)%3000-500;c.save();c.translate(x,y+40*rnd(i+3));c.scale(1,.16);c.globalAlpha=a;c.fillStyle=rg(c,0,0,520,col,'rgba(126,149,189,0)');c.fillRect(-520,-520,1040,1040);c.restore()}}
// 人物部件
function spikes(cx,cy,r1x,r1y,r2x,r2y,a0,a1,n,sd,t,w){const p=[];for(let i=0;i<=n;i++){const a=lerp(a0,a1,i/n),o=i%2,j=.9+.22*rnd(i+sd),rx=o?r1x*j:r2x,ry=o?r1y*j:r2y,s=o?w*Math.sin(t*3+i*.9):0;p.push([cx+Math.cos(a)*rx+s,cy+Math.sin(a)*ry+s*.3])}return p}
function axe(c,s,rot,x,y){at(c,x,y,s,rot,c=>{P(c,[[-11,-330],[11,-330],[13,330],[-13,330]],lg(c,-12,0,12,0,'#7a5233','#4a2f1e'));P(c,[[-15,250],[15,250],[15,300],[-15,300]],C.red);
 P(c,[[8,-300],[60,-330],[170,-385],[205,-270],[170,-150],[60,-205],[8,-225]],lg(c,0,0,200,0,'#2c323d','#66717f'));P(c,[[170,-385],[205,-270],[170,-150],[150,-165],[176,-270],[150,-370]],'#e4ebf2');P(c,[[-22,-305],[20,-305],[20,-220],[-22,-220]],'#20252e')})}
// 李逵正面
function likui(c,o){const t=o.t,w=o.wind||3,bl=o.blink||0,sad=o.sad||0,lk=o.look||0,ly=o.lookY||0;
 // 身
 P(c,[[-640,900],[-560,420],[-470,300],[-290,225],[-120,170],[120,170],[290,225],[470,300],[560,420],[640,900]],lg(c,-560,0,560,0,C.robeL,C.robe,C.robeD));
 P(c,[[-560,420],[-470,300],[-290,225],[-330,420],[-430,900],[-640,900]],'rgba(120,130,170,.14)');
 P(c,[[-130,170],[130,170],[95,420],[0,640],[-95,420]],C.skM);P(c,[[0,170],[130,170],[95,420],[0,640]],C.skD);
 L(c,[[-70,390],[0,415],[70,385]],'rgba(40,18,10,.5)',6);
 P(c,[[-165,178],[-100,168],[40,660],[-10,760]],C.robeD);P(c,[[165,178],[100,168],[-40,660],[0,780]],'#19131e');
 L(c,[[-560,420],[-470,300],[-290,225],[-170,185]],'rgba(170,190,230,.55)',5);
 // 发
 P(c,spikes(0,-60,315,320,225,235,Math.PI*.93,Math.PI*2.07,27,3,t,w),C.hair);
 P(c,spikes(-25,-75,255,275,205,215,Math.PI*1.05,Math.PI*1.6,13,8,t,w*.8),C.hairL);
 // 耳、脸
 E(c,-178,20,26,44,C.skM);E(c,178,20,26,44,C.skD);
 const f=[[0,-215],[-95,-205],[-165,-150],[-178,0],[-155,120],[-90,195],[0,215]];
 P(c,[...f,[90,195],[155,120],[178,0],[165,-150],[95,-205]],C.skL);
 P(c,[[0,-215],[95,-205],[165,-150],[178,0],[155,120],[90,195],[0,215],[14,60],[-6,-40]],C.skM);
 P(c,[[165,-150],[178,0],[155,120],[110,60],[128,-40]],C.skD);P(c,[[-150,30],[-70,55],[-110,100]],'rgba(255,190,140,.14)');
 // 眼
 for(const s of[-1,1]){const ex=78*s;c.save();P(c,[[ex-52,4],[ex-16,-22],[ex+22,-22],[ex+52,2],[ex+18,22],[ex-20,22]],'#f3eee2');c.clip();
  E(c,ex+lk*20,ly*14,17,18,'#1a100c');E(c,ex+lk*20-6,ly*14-6,5,5,'#fff');P(c,[[ex-60,-30],[ex+60,-30],[ex+60,-26+50*bl],[ex-60,-26+50*bl]],s<0?C.skL:C.skM);
  P(c,[[ex-60,-30],[ex+60,-30],[ex+60,-16],[ex-60,-16]],'rgba(20,8,6,.45)');c.restore();
  if(bl>.9)Q(c,[ex-48,8],[ex,26],[ex+48,8],'#2a130c',6);
  if(o.tear){c.globalAlpha=o.tear;Q(c,[ex-34,20],[ex,34],[ex+34,20],'#dff1ff',7);c.globalAlpha=1}
  const inY=lerp(-22,-66,sad),ouY=lerp(-74,-46,sad);P(c,[[s*22,inY-24],[s*70,lerp(-66,-76,sad)],[s*142,ouY-14],[s*150,ouY+10],[s*80,lerp(-34,-48,sad)],[s*24,inY+10]],C.hair)}
 // 鼻
 P(c,[[-4,-30],[-38,66],[-22,84],[0,88]],'#b5744a');P(c,[[-4,-30],[36,66],[22,84],[0,88]],C.skD);
 // 胡
 const b=spikes(0,70,262,300,190,205,Math.PI*.02,Math.PI*.98,23,21,t,w*.8);
 P(c,[[172,20],...b,[-172,20],[-140,80],[-86,112],[-30,100],[0,112],[30,100],[86,112],[140,80]],C.hair);
 P(c,[[-172,20],[-140,80],[-86,112],[-60,190],[-120,240],[-190,170]],C.hairL);
 const m=o.mouth||0;P(c,[[-52,150-m*6],[0,140-m*10],[52,150-m*6],[34,166+m*26],[-34,166+m*26]],'#4a1512');if(m<.2)L(c,[[-46,154],[0,146],[46,154]],'#7d3a2a',6);
 // 抹额
 P(c,[[-172,-172],[0,-190],[172,-172],[180,-118],[0,-134],[-180,-118]],C.red);P(c,[[0,-190],[172,-172],[180,-118],[0,-134]],C.redD);
 const q=w*3*Math.sin(t*3);P(c,[[172,-160],[290+q,-190+q*.4],[350+q*1.5,-150+q],[280+q,-150],[176,-128]],C.redD);
}
// 娘 正面（盲眼、蓝头巾、红线小花）
function flower(c,x,y,s){at(c,x,y,s,0,c=>{for(let i=0;i<5;i++)at(c,0,0,1,i*TAU/5,c=>E(c,0,-9,6,9,C.red));E(c,0,0,4,4,'#f0c66a')})}
function mother(c,o){const m=o.mouth||0;
 S(c,[[-150,-40],[-150,-170],[-60,-235],[60,-235],[150,-170],[155,-30],[175,130],[90,190],[-90,190],[-175,130]],lg(c,-160,0,160,0,C.clL,C.clM,C.clD));
 S(c,[[-112,-120],[0,-150],[112,-120],[118,10],[92,110],[40,168],[-40,168],[-92,110],[-118,10]],C.oldL);
 c.save();c.beginPath();c.rect(10,-200,200,420);c.clip();S(c,[[-112,-120],[0,-150],[112,-120],[118,10],[92,110],[40,168],[-40,168],[-92,110],[-118,10]],C.oldM);c.restore();
 P(c,[[-118,-60],[-108,-128],[0,-158],[-20,-122],[-86,-92]],'#c9ccd2');P(c,[[118,-60],[108,-128],[0,-158],[24,-122],[88,-92]],'#9a9fa9');
 for(const s of[-1,1]){Q(c,[s*82,-4],[s*54,16],[s*24,0],'#5b3a28',6);Q(c,[s*80,-22],[s*54,-32],[s*26,-20],'rgba(110,70,48,.6)',4);Q(c,[s*86,-44],[s*54,-66],[s*24,-52],'#a9a9ad',8);
  Q(c,[s*92,4],[s*104,0],[s*108,-10],'rgba(110,70,48,.6)',3);Q(c,[s*92,10],[s*104,12],[s*110,10],'rgba(110,70,48,.6)',3);Q(c,[s*34,52],[s*66,72],[s*62,112],'rgba(110,70,48,.65)',4)}
 Q(c,[-44,-92],[0,-100],[44,-92],'rgba(110,70,48,.45)',3);Q(c,[-36,-78],[0,-85],[36,-78],'rgba(110,70,48,.45)',3);
 P(c,[[0,0],[-20,52],[0,62]],'#dfb896');P(c,[[0,0],[20,52],[0,62]],C.oldD);
 if(m>.05)E(c,0,104,26,4+15*m,'#6b2a22');Q(c,[-32,100],[0,106-m*8],[32,100],'#8a4636',5);
 S(c,[[-150,-60],[-150,-172],[-60,-240],[60,-240],[150,-172],[152,-60],[110,-128],[0,-162],[-110,-128]],lg(c,-150,0,150,0,C.clL,C.clM,C.clD));
 Q(c,[-120,-120],[0,-178],[120,-120],'rgba(255,255,255,.35)',4);flower(c,-98,-168,1.25)}
// 侧面人偶
function limb(c,x,y,a,l,w1,w2,col,hi){const ex=x+Math.sin(a)*l,ey=y+Math.cos(a)*l,nx=Math.cos(a),ny=-Math.sin(a);P(c,[[x-nx*w1,y-ny*w1],[x+nx*w1,y+ny*w1],[ex+nx*w2,ey+ny*w2],[ex-nx*w2,ey-ny*w2]],col);if(hi)P(c,[[x-nx*w1,y-ny*w1],[x-nx*w1*.3,y-ny*w1*.3],[ex-nx*w2*.3,ey-ny*w2*.3],[ex-nx*w2,ey-ny*w2]],hi);E(c,x,y,w1*.98,w1*.98,col);return[ex,ey]}
function sideHead(c,t,sad,short){P(c,spikes(-8,-14,74,76,48,52,Math.PI*.55,Math.PI*1.95,19,5,t,2.5),C.hair);
 P(c,[[-30,-46],[24,-50],[44,-30],[46,-8],[60,12],[46,18],[40,44],[0,56],[-34,34]],C.skL);P(c,[[-30,-46],[-4,-48],[4,10],[-4,52],[-34,34]],C.skM);
 E(c,-14,4,9,14,C.skD);P(c,[[14,-6],[40,-8],[36,4],[18,4]],'#f3eee2');E(c,31,-2,5,5,'#1a100c');P(c,sad?[[8,-12],[44,-26],[46,-16],[10,-4]]:[[6,-22],[46,-14],[46,-4],[10,-12]],C.hair);
 P(c,[[-24,14],[4,22],[26,24],[48,20],...[[70,44],[52,46],[62,76],[40,66],[40,100],[18,76],[4,102],[-6,70],[-28,80],[-26,46]].map((p,i)=>[p[0]+(i%2?0:2*Math.sin(t*3+i)),p[1]])],C.hair);
 P(c,[[-52,-46],[36,-54],[48,-34],[-50,-24]],C.red);const q=4*Math.sin(t*4);if(!short)P(c,[[-48,-44],[-92,-34+q],[-122,-10+q*2],[-88,-18+q],[-48,-26]],C.redD)}
function motherSide(c,t){ // 伏在背上，原点=李逵肩后
 at(c,0,0,1,.35,c=>{limb(c,-34,96,.95,76,17,12,'#4b5570','#66718f');P(c,[[-58,-6],[-14,-22],[24,16],[8,116],[-62,124],[-84,60]],'#5a6685');P(c,[[-58,-6],[-34,-14],[-44,120],[-62,124],[-84,60]],'#7d8bab')});
 at(c,-12,-64+1.5*Math.sin(t*2),.4,.1,c=>{S(c,[[-120,-40],[-110,-170],[0,-225],[110,-170],[120,-60],[70,150],[-60,170],[-130,90]],C.clM);S(c,[[-10,-120],[80,-110],[108,-40],[126,30],[96,110],[40,150],[-20,120],[-36,0]],C.oldL);P(c,[[-20,-128],[70,-118],[90,-84],[-10,-70]],'#c2c6cd');Q(c,[44,-14],[70,4],[92,-12],'#5b3a28',8);Q(c,[70,86],[86,94],[104,84],'#8a4636',7);S(c,[[-130,60],[-120,-160],[0,-232],[100,-165],[40,-140],[-30,-90],[-44,60],[-60,150]],C.clL);flower(c,-52,-120,1.9)});
 limb(c,8,0,1.15,74,12,8,'#66718f')}
function walker(c,o){const t=o.t,ph=o.ph,A=o.A||.42;
 const leg=p=>{const th=A*Math.sin(p)+.06,b=.12+(o.B||.9)*Math.max(0,Math.cos(p));return[th,th-b]};
 const a=leg(ph),b=leg(ph+Math.PI),T=98,N=100,fy=q=>Math.cos(q[0])*T+Math.cos(q[1])*N;const hip=-Math.max(fy(a),fy(b))-14;
 const shoe=(e,q)=>at(c,e[0],e[1],1,-q[1]*.5,c=>P(c,[[-17,-8],[14,-8],[44,8],[44,15],[-19,15]],'#0f0d14'));
 E(c,0,4,130,12,'rgba(0,0,0,.38)');
 at(c,0,hip,1,0,c=>{let k=limb(c,0,0,b[0],T,34,24,'#1b1822');let e=limb(c,...k,b[1],N,23,16,'#17141d');shoe(e,b)});
 at(c,0,hip,1,o.lean||.16,c=>{
  if(o.hold){const k=limb(c,34,-128,.55,72,22,18,C.robeD);limb(c,...k,1.62,60,17,13,C.skD)}
  if(o.carry)at(c,-84,-156,1.12,0,c=>motherSide(c,t));
  P(c,[[-62,14],[-74,-70],[-58,-150],[-10,-176],[40,-160],[72,-90],[64,-20],[58,14]],C.robe);P(c,[[-62,14],[-74,-70],[-58,-150],[-28,-168],[-34,-60],[-30,14]],C.robeL);P(c,[[20,-168],[40,-160],[72,-90],[50,-70]],C.skM);
  P(c,[[-66,-10],[66,-18],[64,8],[-64,14]],C.red);L(c,[[-74,-70],[-58,-150],[-20,-172]],'rgba(170,190,230,.5)',3)});
 at(c,0,hip,1,0,c=>{const k=limb(c,0,10,a[0],T-10,34,24,'#2a2430');const e=limb(c,...k,a[1],N,24,17,'#2a2430','#3a3342');shoe(e,a);const z=22*Math.sin(ph);P(c,[[-65,-8],[66,-12],[64+Math.max(0,z),84],[-60+Math.min(0,z),92]],C.robe);P(c,[[-65,-8],[-28,-10],[-26+z*.4,90],[-60+Math.min(0,z),92]],C.robeL);L(c,[[22,-4],[28+z*.6,84]],C.robeD,5)});
 at(c,0,hip,1,o.lean||.16,c=>{at(c,22,-218,1.05,-(o.lean||.16)+(o.hold?.2:.05),c=>sideHead(c,t,o.hold,o.carry));
  if(o.carry){limb(c,-20,-172,1.2,86,13,10,'#7d8bab');const k=limb(c,8,-128,-.35,86,28,21,C.robeL);limb(c,...k,-1.25,66,20,15,C.skL)}
  if(o.hold){const k=limb(c,8,-128,.35,82,28,22,C.robeL);const e=limb(c,...k,1.62,86,20,15,C.skL);at(c,e[0]+30,e[1]-6,.3,-(o.lean||.16)+(o.tilt||0),c=>{censer(c,{t,lv:.5,side:1})});E(c,e[0]+8,e[1]+8,19,16,C.skL)}})}
// 石香炉（道具主角）
function censer(c,o){const r=o.flat||(o.side?.16:.3),R=210,ry=R*r,t=o.t;
 for(const s of[-1,1])P(c,[[s*150,120],[s*105,150],[s*118,262],[s*150,262]],s<0?C.stM:C.stK);P(c,[[-24,170],[24,170],[16,280],[-16,280]],C.stD);
 for(const s of[-1,1])P(c,[[s*188,-6],[s*196,-82],[s*246,-90],[s*254,20],[s*200,44],[s*200,16],[s*226,2],[s*222,-58],[s*212,-56],[s*208,6]],s<0?C.stL:C.stD);
 c.beginPath();c.moveTo(-R,0);c.bezierCurveTo(-R*1.12,120,-R*.75,205,0,205);c.bezierCurveTo(R*.75,205,R*1.12,120,R,0);c.closePath();c.fillStyle=lg(c,-R,0,R,60,C.stL,C.stM,C.stD,C.stK);c.fill();
 c.save();c.clip();P(c,[[-205,40],[-120,58],[-60,205],[-160,205]],'rgba(255,255,255,.09)');P(c,[[60,62],[150,46],[120,205],[20,205]],'rgba(0,0,0,.13)');for(let i=0;i<46;i++)E(c,(rnd(i)-.5)*420,rnd(i+80)*200,1.5+rnd(i+5)*3.5,1+rnd(i+4)*2.5,i%2?'rgba(20,26,34,.35)':'rgba(220,230,240,.2)');
 L(c,[[52,20],[66,74],[48,108],[70,150]],'#222a34',5);S(c,[[-190,120],[-120,140],[-90,190],[-150,210]],'rgba(92,120,84,.45)');
 c.strokeStyle='rgba(28,35,44,.6)';c.lineWidth=5;for(let i=-3;i<=3;i++){const x=i*56;c.beginPath();c.arc(x,96,17,Math.PI,TAU*.98);c.stroke()}c.restore();
 E(c,0,0,R+10,ry+9,lg(c,-R,0,R,0,'#b4c0cb',C.stM,C.stD));E(c,0,3,R-16,ry-5,'#161c26');
 const lv=o.lv||0;if(lv>0){c.save();c.beginPath();c.ellipse(0,3,R-16,ry-5,0,0,TAU);c.clip();const y=lerp(ry*1.7,ry*.42,lv);
  E(c,0,y,R-28,ry-9,lg(c,0,y-ry,0,y+ry,'#26496b','#5b93b5','#1b3854'));
  const rp=o.ripple||0,mx=o.mx||-20;c.globalAlpha=.9;const n=7,mr=44;const my=y-ry*.38;c.fillStyle='#fbf3dd';if(rp<.12){c.beginPath();c.ellipse(mx+2*Math.sin(t*2),my,mr,mr*r*1.05,0,0,TAU);c.fill()}else for(let i=0;i<n;i++){const yy=(i/(n-1)-.5)*2,w=mr*Math.sqrt(1-yy*yy*.96)*(1+rp*.3*Math.sin(i*2.1+t*5)),dx=rp*34*Math.sin(t*(3+rp*6)+i*1.35);c.beginPath();c.ellipse(mx+dx,my+yy*mr*r*(1.1+rp*.7),Math.max(3,w),mr*r*lerp(.3,.15,clamp(rp)),0,0,TAU);c.fill()}
  c.globalAlpha=1;if(o.rt>0)for(let i=0;i<4;i++){const q=o.rt*1.1-i*.2;if(q>0&&q<1.3){c.strokeStyle=`rgba(230,244,255,${.75*(1-q/1.3)})`;c.lineWidth=4*(1-q/1.5);c.beginPath();c.ellipse(0,y,q*200,q*200*r,0,0,TAU);c.stroke()}}
  c.globalAlpha=.35;Q(c,[-150,y+ry*.2],[-60,y+ry*.55],[40,y+ry*.45],'#d8efff',4);c.globalAlpha=1;c.restore()}
 c.strokeStyle='rgba(235,243,250,.55)';c.lineWidth=3;c.beginPath();c.ellipse(0,0,R+8,ry+7,0,Math.PI*.95,Math.PI*1.75);c.stroke()}
// 双手捧炉
function hands(c,t){for(const s of[-1,1])at(c,0,0,[s,1],0,c=>{const d=s>0;P(c,[[250,330],[215,170],[300,90],[430,170],[760,470],[640,640]],d?C.robeD:C.robe);P(c,[[215,205],[190,120],[232,50],[300,66],[372,150],[330,250]],d?C.skM:C.skL);P(c,[[372,150],[330,250],[380,300],[440,205]],C.redD);
 for(let i=0;i<4;i++){const y=66+i*38;c.save();c.translate(238,y);c.rotate(.18+i*.05);c.beginPath();c.roundRect(-116+i*9,-17,132-i*9,35,17);c.fillStyle=d?C.skM:C.skL;c.fill();c.strokeStyle='rgba(50,22,12,.55)';c.lineWidth=3;c.stroke();c.beginPath();c.roundRect(-112+i*9,-9,20,17,8);c.fillStyle=d?'#a87454':'#c99670';c.fill();c.restore()}
 c.save();c.translate(232,20);c.rotate(-.5);c.beginPath();c.roundRect(-70,-19,110,38,19);c.fillStyle=d?C.skM:C.skL;c.fill();c.strokeStyle='rgba(50,22,12,.5)';c.lineWidth=3;c.stroke();c.restore()})}
