// 绘画基础：平滑曲线、柔光、发丝、图层打光。所有随机都由种子决定，逐帧可复现。
const W=1920,H=1080,TAU=Math.PI*2,PI=Math.PI;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,k)=>a+(b-a)*k,seg=(t,a,b)=>clamp((t-a)/(b-a));
const io=x=>x*x*(3-2*x),out=x=>1-Math.pow(1-x,3),inn=x=>x*x*x,pulse=(t,a,b,c,d)=>io(seg(t,a,b))*(1-io(seg(t,c,d)));
const rnd=s=>{const x=Math.sin(s*127.1+11.7)*43758.5453;return x-Math.floor(x)};
function mk(w,h){const c=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);return c}
const lg=(c,x0,y0,x1,y1,...s)=>{const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach((k,i)=>Array.isArray(k)?g.addColorStop(k[0],k[1]):g.addColorStop(s.length<2?0:i/(s.length-1),k));return g};
const rg=(c,x,y,r,...s)=>{const g=c.createRadialGradient(x,y,0,x,y,r);s.forEach((k,i)=>Array.isArray(k)?g.addColorStop(k[0],k[1]):g.addColorStop(i/(s.length-1),k));return g};
const hex=h=>h.length===4?[1,2,3].map(i=>parseInt(h[i]+h[i],16)):[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),rgba=(h,a)=>{const q=hex(h);return`rgba(${q[0]},${q[1]},${q[2]},${a})`};
const mix=(a,b,k)=>{const p=hex(a),q=hex(b);return'#'+p.map((v,i)=>Math.round(lerp(v,q[i],k)).toString(16).padStart(2,'0')).join('')};
// 过点平滑曲线；点写成 [x,y,1] 表示尖角
function cr(p,closed=true){const n=p.length,P=new Path2D(),g=i=>closed?p[(i+n)%n]:p[clamp(i,0,n-1)],m=i=>g(i)[2]?[0,0]:[(g(i+1)[0]-g(i-1)[0])/6,(g(i+1)[1]-g(i-1)[1])/6];P.moveTo(p[0][0],p[0][1]);for(let i=0;i<(closed?n:n-1);i++){const a=g(i),b=g(i+1),u=m(i),v=m(i+1);P.bezierCurveTo(a[0]+u[0],a[1]+u[1],b[0]-v[0],b[1]-v[1],b[0],b[1])}if(closed)P.closePath();return P}
const pl=(p,closed=true)=>{const P=new Path2D();p.forEach((q,i)=>i?P.lineTo(q[0],q[1]):P.moveTo(q[0],q[1]));if(closed)P.closePath();return P};
const el=(x,y,rx,ry,r=0)=>{const P=new Path2D();P.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),r,0,TAU);return P};
const rr=(x,y,w,h,r)=>{const P=new Path2D();P.roundRect(x,y,w,h,r);return P};
const sym=h=>[...h,...h.filter(q=>q[0]!==0).reverse().map(q=>[-q[0],q[1],q[2]])];
const sc=(p,x,y=x,dx=0,dy=0)=>p.map(q=>[q[0]*x+dx,q[1]*y+dy,q[2]]);
function F(c,p,f){c.fillStyle=f;c.fill(p)}
function K(c,p,col,w,a=1){c.save();c.globalAlpha*=a;c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke(p);c.restore()}
const ln=(c,pts,col,w,a=1)=>K(c,cr(pts,false),col,w,a);
// 有粗细变化的笔触
function brush(c,pts,w,col,a=1){const n=14,L=[],R=[],b=i=>{const k=i/n*(pts.length-1),j=Math.min(pts.length-2,Math.floor(k)),u=k-j,p0=pts[Math.max(0,j-1)],p1=pts[j],p2=pts[j+1],p3=pts[Math.min(pts.length-1,j+2)];return[0,1].map(d=>.5*(2*p1[d]+(p2[d]-p0[d])*u+(2*p0[d]-5*p1[d]+4*p2[d]-p3[d])*u*u+(3*p1[d]-p0[d]-3*p2[d]+p3[d])*u*u*u))};for(let i=0;i<=n;i++){const p=b(i),q=b(Math.min(n,i+.5)),o=b(Math.max(0,i-.5)),dx=q[0]-o[0],dy=q[1]-o[1],l=Math.hypot(dx,dy)||1,ww=(typeof w==='function'?w(i/n):w*Math.sin(PI*clamp(i/n*.92+.04)))/2;L.push([p[0]-dy/l*ww,p[1]+dx/l*ww]);R.unshift([p[0]+dy/l*ww,p[1]-dx/l*ww])}c.save();c.globalAlpha*=a;F(c,pl([...L,...R]),col);c.restore()}
function clip(c,p,fn){c.save();c.clip(p);fn(c);c.restore()}
function at(c,x,y,s,r,fn){c.save();c.translate(x,y);if(r)c.rotate(r);if(Array.isArray(s))c.scale(...s);else if(s!==1)c.scale(s,s);fn(c);c.restore()}
// 柔光团
function soft(c,x,y,rx,ry,col,a,rot=0,op){c.save();c.globalAlpha*=a;if(op)c.globalCompositeOperation=op;c.translate(x,y);c.rotate(rot);c.scale(1,ry/rx);const z=rgba(col,0);c.fillStyle=rg(c,0,0,rx,[0,col],[.35,rgba(col,.72)],[.7,rgba(col,.22)],[1,z]);c.fillRect(-rx,-rx,2*rx,2*rx);c.restore()}
const glow=(c,x,y,r,col,a)=>soft(c,x,y,r,r,col,a,0,'screen');
function fz(c,p,col,b,a=1){c.save();c.globalAlpha*=a;c.filter=`blur(${b}px)`;F(c,p,col);c.restore()}
// 精灵缓存：复杂细节只画一次
const SPR={};
function spr(c,key,box,fn,q=1.5){let s=SPR[key];if(!s){const[x,y,w,h]=box,v=mk(w*q,h*q),g=v.getContext('2d');g.scale(q,q);g.translate(-x,-y);fn(g);s=SPR[key]={v,x,y,w,h}}if(c)c.drawImage(s.v,s.x,s.y,s.w,s.h);return s}
// 背景缓存（可虚化）
function plate(c,key,fn,o={}){const m=o.m||160,q=o.q||(o.blur?.5:1);let s=SPR['p:'+key];if(!s){const a=mk((W+2*m)*q,(H+2*m)*q),g=a.getContext('2d');g.scale(q,q);g.translate(m,m);fn(g);let v=a;if(o.blur){v=mk(a.width,a.height);const h=v.getContext('2d');h.filter=`blur(${o.blur*q}px)`;h.drawImage(a,0,0);if(!o.alpha){h.filter='none';h.globalCompositeOperation='destination-over';h.drawImage(a,0,0)}}s=SPR['p:'+key]={v,m}}c.save();c.imageSmoothingQuality='high';c.drawImage(s.v,-s.m+(o.x||0),-s.m+(o.y||0),W+2*s.m,H+2*s.m);c.restore()}
// 角色层：统一打光（环境色正片叠底 + 单侧轮廓光）
const _L=[];let _d=0;const SHQ=[];
// 影子先记下，等图层合成前画到底下，免得被轮廓光描亮
function shadow(c,y,rx,ry){if(_d>0)SHQ[_d-1].push([c.getTransform(),y,rx,ry,c.globalAlpha]);else{c.save();c.globalAlpha*=.45;fz(c,el(0,y,rx,ry),'#000',6);c.restore()}}
function lay(c,o,fn){if(!_L[_d])_L[_d]=[mk(W,H),mk(W,H)];SHQ[_d]=[];const[a,b]=_L[_d++],g=a.getContext('2d'),h=b.getContext('2d'),m=c.getTransform();g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.clearRect(0,0,W,H);g.setTransform(m);fn(g);g.setTransform(1,0,0,1,0,0);
 h.setTransform(1,0,0,1,0,0);h.globalAlpha=1;h.globalCompositeOperation='copy';h.drawImage(a,0,0);h.globalCompositeOperation='source-over';
 if(o.mul){g.save();g.globalCompositeOperation='multiply';g.fillStyle=typeof o.mul==='string'?o.mul:o.mul(g);g.fillRect(0,0,W,H);g.globalCompositeOperation='destination-in';g.drawImage(b,0,0);g.restore()}
 if(o.add){g.save();g.globalCompositeOperation='source-atop';o.add(g);g.restore()}
 if(o.rim){const dx=o.dx??-5,dy=o.dy??4;h.globalCompositeOperation='destination-out';h.drawImage(a,dx,dy);h.clearRect(0,0,W,8);h.clearRect(W-9,0,9,H);h.clearRect(0,H-8,W,8);h.clearRect(0,0,9,H);h.globalCompositeOperation='source-in';h.fillStyle=o.rim;h.fillRect(0,0,W,H);h.globalCompositeOperation='source-over';g.save();g.globalCompositeOperation='screen';g.globalAlpha=o.ra??.8;g.filter='blur(1.2px)';g.drawImage(b,0,0);g.restore()}
 _d--;for(const[m,y,rx,ry,al]of SHQ[_d]){c.save();c.setTransform(m);c.globalAlpha*=.42*al;fz(c,el(0,y,rx,ry),'#05030a',6);c.restore()}c.save();c.setTransform(1,0,0,1,0,0);if(o.blur)c.filter=`blur(${o.blur}px)`;if(o.a!=null)c.globalAlpha*=o.a;c.drawImage(a,0,0);c.restore()}
const cam=(c,z,x,y,fn)=>{c.save();c.translate(W/2,H/2);c.scale(z,z);c.translate(-W/2+x,-H/2+y);fn(c);c.restore()};
// 发丝：从 (x,y) 沿角度 a 长 l，弯曲 k
function hair(c,x,y,a,l,k,w,col,al=1){const mx=x+Math.cos(a)*l*.5+Math.cos(a+PI/2)*k,my=y+Math.sin(a)*l*.5+Math.sin(a+PI/2)*k,ex=x+Math.cos(a)*l,ey=y+Math.sin(a)*l;c.save();c.globalAlpha*=al;c.fillStyle=col;const nx=Math.cos(a+PI/2)*w/2,ny=Math.sin(a+PI/2)*w/2;c.beginPath();c.moveTo(x+nx,y+ny);c.quadraticCurveTo(mx+nx*.8,my+ny*.8,ex,ey);c.quadraticCurveTo(mx-nx*.8,my-ny*.8,x-nx,y-ny);c.fill();c.restore()}
// 布料织纹、褶皱
function weave(c,x,y,w,h,col,a,st=7){c.save();c.globalAlpha*=a;c.strokeStyle=col;c.lineWidth=1;c.beginPath();for(let i=x;i<x+w;i+=st){c.moveTo(i,y);c.lineTo(i,y+h)}for(let j=y;j<y+h;j+=st){c.moveTo(x,j);c.lineTo(x+w,j)}c.stroke();c.restore()}
function fold(c,pts,w,dk,lt,a=.6){c.save();c.filter='blur(3px)';brush(c,pts,w,dk,a);c.restore();brush(c,pts.map(p=>[p[0]-w*.32,p[1]-w*.1]),w*.28,lt,a*.55)}
function speck(c,x,y,w,h,n,cols,r0,r1,a,sd=0){for(let i=0;i<n;i++){c.globalAlpha=a*(.4+.6*rnd(i+sd+.3));F(c,el(x+w*rnd(i*1.7+sd),y+h*rnd(i*2.3+sd+5),lerp(r0,r1,rnd(i+sd+9)),lerp(r0,r1,rnd(i+sd+9))*.8),cols[i%cols.length])}c.globalAlpha=1}
