// 时间轴与出帧框架。集目录有 voice.json（旁白实际起止）时以它为准。每集提供 LINES（字幕+停顿）与 SHOTS（起始句号, 画面函数）
const NIGHT={mul:'#a4b4ea',rim:'#d4e4ff',ra:.85},DAY={rim:'#fff2cc',ra:.8},DUSK={mul:'#ffd8c4',rim:'#ffd08a',ra:.95},ROOM={mul:'#f4cdb4',rim:'#ffbe72',ra:.9},WAR={mul:'#f0b8a4',rim:'#ffb070',ra:.95},DAWN={mul:'#f4e0e8',rim:'#fff0b8',ra:.95};
let TL=[],DUR=0,CUT=[];
function timeline(){let t=EP.lead||.3;TL=EP.LINES.map(([s,p=0,pre=0])=>{t+=pre;const n=s.replace(/[，。：？！、“”《》…—\s]/g,'').length,d=Math.max(.95,n/5.0+.32);const a=t,b=t+d;t=b+.13+p;return[a,b,s,t]});const V=EP.voice;if(V){if(V.length!==TL.length)throw Error('voice.json 句数与 LINES 不符');TL=TL.map((q,i)=>[V[i][0],V[i][1],q[2],V[i+1]?V[i+1][0]:V[i][1]+.13]);t=TL[TL.length-1][3]}DUR=Math.round((t+(EP.tail||0))*30)/30;
 const at_=i=>{const k=Math.floor(i),f=i-k;return k<=0&&!f?0:lerp(TL[k][0]-.08,(TL[k+1]||[DUR])[0]-.08,f)};CUT=EP.SHOTS.map(([i,fn,d],j)=>[at_(i),j+1<EP.SHOTS.length?at_(EP.SHOTS[j+1][0]):DUR,fn,d||0]);return{TL,DUR,CUT:CUT.map(q=>[q[0],q[1],q[3]])}}
function parts(c,t,kind,n=46){const cfg={dust:['#fff4cf',.5,1.5,4,14,-8],ember:['#ffb45a',.9,1.5,4.5,30,-90],fly:['#d9ffb0',.8,2,4,16,-10],snow:['#fff',.7,2,6,-20,60],ash:['#3a2a2e',.7,2,6,40,34]}[kind];for(let i=0;i<n;i++){const x=((rnd(i)*2100+t*cfg[4]*(.5+rnd(i+1))+30*Math.sin(t*.8+i))%2100+2100)%2100-90,y=((rnd(i+3)*1200+t*cfg[5]*(.5+rnd(i+2)))%1200+1200)%1200-60,r=lerp(cfg[2],cfg[3],rnd(i+5));soft(c,x,y,r*2.4,r*2.4,cfg[0],cfg[1]*(.5+.5*Math.sin(t*2+i*1.7)))}}
function bigChar(c,ch,t,col='#f4f0e6',s=560){const k=1+.05*t,a=io(seg(t,0,.12));at(c,960,520,k,0,c=>{c.globalAlpha*=a;c.font=s+'px MSZ';c.textAlign='center';c.textBaseline='middle';c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=40;c.fillStyle=lg(c,0,-s/2,0,s/2,'#ffffff',col);c.fillText(ch,0,0);c.shadowBlur=0;c.textBaseline='alphabetic'})}
const shake=(t,a,f=1)=>[a*Math.sin(t*61*f),a*Math.cos(t*53*f)];
const blinkAt=(t,...b)=>Math.max(0,...b.map(q=>1-Math.abs(t-q)/.09));
let GR=[],VG;
function initRun(){for(let k=0;k<4;k++){const g=mk(480,270),x=g.getContext('2d'),d=x.createImageData(480,270);for(let i=0;i<d.data.length;i+=4){const v=128+(rnd(i*.37+k*91)-.5)*90;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}x.putImageData(d,0,0);GR.push(g)}VG=mk(W,H);const v=VG.getContext('2d');v.fillStyle=rg(v,960,520,1180,[0,'rgba(0,0,0,0)'],[.55,'rgba(0,0,0,0)'],[1,'rgba(4,2,8,.62)']);v.fillRect(0,0,W,H)}
let B2;
function frame(c,T){const f=(g,q)=>{g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.filter='none';g.fillStyle='#000';g.fillRect(0,0,W,H);const t=T-q[0];g.save();q[2](g,t,clamp(t/(q[1]-q[0])),T);g.restore()};
 let i=CUT.findIndex(q=>T<q[1]);if(i<0)i=CUT.length-1;const q=CUT[i];f(c,q);const d=q[3],t=T-q[0];
 if(d&&i&&t<d){B2=B2||mk(W,H);f(B2.getContext('2d'),CUT[i-1]);c.save();c.setTransform(1,0,0,1,0,0);c.globalAlpha=1-io(t/d);c.drawImage(B2,0,0);c.restore()}
 c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.drawImage(VG,0,0);c.save();c.globalCompositeOperation='overlay';c.globalAlpha=.085;c.drawImage(GR[Math.floor(T*12)%4],0,0,W,H);c.restore();
 const L=TL.find(q=>T>=q[0]&&T<q[3]-.08);if(L){c.save();c.font='600 58px NSS';c.textAlign='center';c.lineJoin='round';c.strokeStyle='rgba(8,5,10,.88)';c.lineWidth=10;c.strokeText(L[2],960,1000);c.fillStyle='#fffdf6';c.fillText(L[2],960,1000);c.restore()}
 const ai=1-seg(T,2.8,3.2)+seg(T,DUR-3,DUR-2.6);if(ai>0){c.save();c.globalAlpha=.8*ai;c.font='600 27px NSS';c.textAlign='right';c.fillStyle='#fff';c.shadowColor='#000';c.shadowBlur=6;c.fillText('内容由AI生成',1880,56);c.restore()}
 const bk=Math.max(1-seg(T,0,.12),seg(T,DUR-.9,DUR-.05));if(bk>0){c.fillStyle=`rgba(0,0,0,${bk})`;c.fillRect(0,0,W,H)}}
