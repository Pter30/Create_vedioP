const SUB=[[.25,2.4,'李逵杀人不眨眼'],[2.85,4.75,'可梁山上 没人敢在他面前'],[4.85,6.1,'说一个字'],[8.3,10.1,'那年他背着瞎眼的老娘'],[10.2,11.6,'翻过沂岭'],[12.0,13.35,'娘趴在他背上说'],[13.55,14.95,'铁牛，娘渴'],[15.25,16.8,'他拿庙里的石香炉'],[16.9,18.4,'舀了半炉水'],[18.85,21.5,'怕洒了，一步一步往回挪'],[22.1,23.2,'可青石上'],[23.5,25.4,'只剩下娘的一块头巾'],[25.95,27.0,'那半炉水'],[27.2,28.7,'一滴没洒']];
const cam=(c,z,x,y,fn)=>{c.save();c.translate(W/2,H/2);c.scale(z,z);c.translate(-W/2+x,-H/2+y);fn(c);c.restore()};
// 1 不眨眼
function s1(c,t){const k=t/2.6,hit=seg(t,1.0,1.18),aft=seg(t,1.18,1.9);
 c.fillStyle=rg(c,W/2,430,1200,'#8e2c20','#4a1518','#150a12');c.fillRect(0,0,W,H);
 blur(c,8,c=>{for(let i=0;i<9;i++)P(c,[[i*250-60,0],[i*250+10,0],[i*250+10,H],[i*250-60,H]],'rgba(20,6,12,.55)');for(let i=0;i<26;i++){const x=rnd(i)*W,y=H-((rnd(i+4)*H+t*(120+160*rnd(i+8)))%H);E(c,x,y,9,9,'#ff9a4a')}});
 const sh=hit>0&&aft<1?(1-aft)*14:0;cam(c,1.04+.1*io(k),sh*Math.sin(t*90),sh*Math.cos(t*77),c=>{
  at(c,W/2,470,1.12,0,c=>{for(const s of[-1,1])at(c,s*330,95,[s,1],.5,c=>axe(c,1.2,0,0,0));likui(c,{t,wind:3+16*(hit>0?1-aft:0),blink:0,look:0})})});
 if(t>.95&&t<1.35){const q=seg(t,.95,1.2);c.save();c.globalAlpha=1-seg(t,1.15,1.35);const x=lerp(-300,W+900,q);c.translate(x,300);c.rotate(.05);P(c,[[-1500,-3],[-60,-16],[-60,16],[-1500,3]],'rgba(255,226,196,.38)');P(c,[[-900,-2],[-60,-6],[-60,6],[-900,2]],'rgba(255,250,235,.9)');P(c,[[-330,-7],[0,-7],[0,7],[-330,7]],'#caa06c');P(c,[[-10,-24],[92,0],[-10,24],[10,0]],'#f2f6fa');P(c,[[-340,-6],[-400,-38],[-300,-34],[-262,-6]],C.red);P(c,[[-340,6],[-400,38],[-300,34],[-262,6]],C.redD);c.restore()}
 if(hit>0){const n=30;for(let i=0;i<n;i++){const q=(t-1.05)*1.5;if(q>0&&q<1){const a=rnd(i)*TAU,d=q*(260+500*rnd(i+3));c.globalAlpha=1-q;E(c,W/2+Math.cos(a)*d,310+Math.sin(a)*d*.6+q*q*160,4,4,'#ffd28a')}}c.globalAlpha=1}}
// 2 聚义厅，突然安静
function man(c,i,t,live,front){const col=['#5a6a7e','#7b5a44','#53705f','#74506a','#8a7146'][i%5],cd=['#3d495a','#573d2e','#38503f','#523649','#604e2e'][i%5],a=live*Math.sin(t*(4+rnd(i)*2)+i*2);
 at(c,0,a*5,1,a*.03,c=>{P(c,[[-46,120],[-52,20],[-30,-14],[30,-14],[52,20],[46,120]],col);P(c,[[0,-14],[30,-14],[52,20],[46,120],[6,120]],cd);
  const tr=(1-live)*(i%2?-1:1)*0;S(c,[[-26,-70],[26,-70],[30,-34],[14,-6],[-14,-6],[-30,-34]],'#c08a62');P(c,[[-32,-48],[-30,-84],[0,-98],[30,-84],[32,-48],[18,-64],[-18,-64]],i%3?'#1b1822':'#3a2c22');if(i%3==0)P(c,[[-46,-62],[0,-104],[46,-62],[0,-70]],'#8d7345');
  const lk=live?0:(i<4?6:-6);E(c,-10+lk*.6,-42,live>.3?2.6:4,live>.3?2.6:4.6,'#1a100c');E(c,10+lk*.6,-42,live>.3?2.6:4,live>.3?2.6:4.6,'#1a100c');if(live>.3)E(c,0,-24,6,4+3*Math.abs(a),'#5a1d18');else L(c,[[-5,-24],[5,-24]],'#5a1d18',3);
  const up=live*(.5+.5*Math.sin(t*3+i*1.7)),k=limb(c,40,14,2.2+up*.5-.9*(1-live),44,12,10,cd);const e=limb(c,...k,2.9-.3*(1-live)*4,38,10,8,'#c08a62');P(c,[[e[0]-18,e[1]-12],[e[0]+18,e[1]-12],[e[0]+10,e[1]+4],[e[0]-10,e[1]+4]],'#e8dcc4')})}
function s2(c,t){const live=1-io(seg(t,1.55,1.8)),k=t/3.6;
 cam(c,1.0+.09*io(k),0,-10*k,c=>{c.fillStyle=lg(c,0,0,0,H,'#2a1216','#5b2a1e','#2a1512');c.fillRect(-100,-100,W+200,H+200);
 P(c,[[560,120],[1360,120],[1360,640],[560,640]],'#6e2219');P(c,[[600,150],[1320,150],[1320,640],[600,640]],'#81291d');glow(c,960,400,700,'#ffae5a',.5);
 P(c,[[740,60],[1180,60],[1180,170],[740,170]],'#1a0f10','#b98a3e',8);c.fillStyle='#e8bd62';c.font='84px MSZ';c.textAlign='center';c.fillText('聚义厅',960,145);
 for(const x of[250,520,1400,1670]){P(c,[[x-34,-20],[x+34,-20],[x+34,760],[x-34,760]],lg(c,x-34,0,x+34,0,'#a2382a','#6b1f1a','#3e1214'))}
 for(const[i,x]of[[0,130],[1,385],[2,1535],[3,1790]]){const a=.05*Math.sin(t*1.6+i);at(c,x,0,1,a,c=>{L(c,[[0,0],[0,170]],'#1a0f10',4);glow(c,0,225,240,'#ff8a3c',.8);E(c,0,225,52,60,rg(c,0,225,64,'#ffd98f','#e8622e','#b5331f'));P(c,[[-26,164],[26,164],[26,174],[-26,174]],'#d9a441');P(c,[[-26,276],[26,276],[26,286],[-26,286]],'#d9a441')})}
 for(let r=0;r<2;r++){const y=[610,745][r],n=[9,8][r],s=[.95,1.25][r];for(let i=0;i<n;i++)at(c,150+(i+.5*r)*(1620/(n-1+.5*r)),y,s,0,c=>man(c,i+r*3,t+r,live));const yy=y+[95,120][r];P(c,[[-60,yy],[W+60,yy],[W+60,yy+34],[-60,yy+34]],['#7a4a2b','#8c5733'][r]);P(c,[[-60,yy+34],[W+60,yy+34],[W+60,yy+130],[-60,yy+130]],['#3a2018','#45271b'][r]);for(let i=0;i<14;i++){E(c,60+i*140+r*50,yy+4,22,7,'#e8dcc4');E(c,60+i*140+r*50,yy+2,16,4,'#8a5a3a')}}
 });
 // 李逵背影走入前景
 const x=lerp(W/2+60,W/2,out(seg(t,0,1.4)));at(c,x,1010,1.35,0,c=>{P(c,[[-560,300],[-470,20],[-300,-90],[-120,-130],[120,-130],[300,-90],[470,20],[560,300]],lg(c,0,-130,0,250,'#1d1119','#0c070c'));P(c,spikes(0,-260,215,215,155,165,Math.PI*.75,Math.PI*2.25,25,3,t,2),'#0f0910');P(c,[[-160,-330],[160,-330],[166,-292],[-166,-292]],'#7e2419');L(c,[[-470,20],[-300,-90],[-140,-128]],'rgba(255,160,90,.55)',5);L(c,[[470,20],[300,-90],[140,-128]],'rgba(255,160,90,.55)',5)});
 c.fillStyle=`rgba(10,8,20,${.42*(1-live)})`;c.fillRect(0,0,W,H)}
// 3 渴
function s3(c,t){c.fillStyle='#07080f';c.fillRect(0,0,W,H);const a=out(seg(t,.02,.2));glow(c,W/2,H/2,700,'#27466b',.55*a);c.save();c.globalAlpha=a;c.translate(W/2,H/2);const z=lerp(1.35,1,out(seg(t,0,.3)))+t*.02;c.scale(z,z);c.font='560px MSZ';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#f1ead9';c.fillText('渴',0,10);c.restore();
 const q=t-.55;if(q>0){const x=W/2-190,y=650+q*q*1500;glow(c,x,y,120,'#8fd0ee',.5);S(c,[[x,y-74],[x+30,y+4],[x+14,y+34],[x-14,y+34],[x-30,y+4]],'#a9e0f7')}c.textBaseline='alphabetic'}
function night(c,t,off,mx=1420,my=250){sky(c,'#0c1226','#20304f','#56698d');stars(c,90,t);moon(c,mx,my,88);ridge(c,2,640,300,260,'#2b3b5c',off*.08,'rgba(140,165,210,.10)');fog(c,640,.5,off*.12+t*12);ridge(c,8,760,260,200,'#1d2946',off*.18,'rgba(140,165,210,.08)');fog(c,770,.45,off*.25+t*18);pines(c,4,830,330,150,'#22345080','#141f35',off*.4,t)}
function ground(c,off,y=880){P(c,[[-100,y],[W+100,y],[W+100,H+100],[-100,H+100]],lg(c,0,y,0,H,'#2a3550','#0d1222'));for(let i=0;i<44;i++){const x=((rnd(i)*2300-off)%2300+2300)%2300-150,yy=y+12+rnd(i+30)*170;P(c,[[x,yy],[x+20+30*rnd(i+2),yy-9],[x+60,yy+3],[x+30,yy+10]],'rgba(130,150,190,.16)')}for(let i=0;i<60;i++){const x=((rnd(i+100)*2300-off)%2300+2300)%2300-150;P(c,[[x-7,y+4],[x-3,y-16-18*rnd(i)],[x+1,y+2],[x+8,y-14-12*rnd(i+1)],[x+11,y+4]],'#131b2e')}}
// 4 背娘过岭
function s4(c,t){const k=t/3.8,A=.44,ph=t*4.6,off=ph/TAU*4*198*Math.sin(A)*1.55;cam(c,1+.05*k,0,0,c=>{night(c,t,off,1350,270);ground(c,off);at(c,lerp(760,900,k),925,1.55,0,c=>walker(c,{t,ph,A,carry:1,lean:.24}))});
 blur(c,6,c=>{for(let i=0;i<2;i++){const x=((i*3800+900-off*1.7)%7600+7600)%7600-600;pine(c,x,1400,1150,'#0a1020','#060a15',0)}});fog(c,960,.3,off*.9+t*20)}
// 5 娘渴
function s5(c,t){const k=t/3.2;blur(c,10,c=>{night(c,t,300,430,230)});fog(c,900,.4,t*30);cam(c,1.02+.1*io(k),lerp(0,60,io(k)),lerp(0,40,io(k)),c=>{const br=4*Math.sin(t*2.2);
 at(c,1130,655+br,1.12,0,c=>{const sp=seg(t,1.7,1.85)*(1-seg(t,2.9,3.05))*(.5+.5*Math.sin(t*13));
  S(c,[[-640,900],[-620,120],[-470,-40],[-300,-40],[-160,100],[-160,900]],lg(c,-600,0,-150,0,'#7d8bab','#4b5570'));
  at(c,-425,-165+3*Math.sin(t*1.7),1.12,.13,c=>mother(c,{mouth:sp}));
  likui(c,{t,wind:3,look:-1*io(seg(t,1.9,2.2)),lookY:-.3*io(seg(t,1.9,2.2)),sad:io(seg(t,1.9,2.5)),blink:Math.max(0,1-Math.abs(t-1.1)/.09)});
  // 娘的手搭在肩上
  at(c,-315,212,1,.35,c=>{P(c,[[-150,-52],[-20,-44],[-14,44],[-150,60]],'#66718f');P(c,[[-24,-40],[60,-34],[80,10],[56,40],[-20,40]],C.oldL);for(let i=0;i<4;i++){c.beginPath();c.roundRect(48,-34+i*19,74-6*Math.abs(i-1.5),17,8);c.fillStyle=i%2?C.oldM:C.oldL;c.fill()}})})})}
// 6 舀水
function s6(c,t){const k=t/3.6,lv=.55*io(seg(t,.9,3.0));blur(c,8,c=>{sky(c,'#101a2e','#1d3044','#0c1422');P(c,[[-50,0],[820,0],[760,420],[860,760],[-50,H]],'#17222f');P(c,[[W+50,0],[1240,0],[1290,380],[1180,800],[W+50,H]],'#111a26');glow(c,1000,200,600,'#7fb0d0',.5)});
 P(c,[[-50,0],[420,0],[520,260],[330,520],[-50,620]],'#1b2836');P(c,[[420,0],[660,0],[600,210],[520,260]],'#263746');P(c,[[-50,620],[330,520],[430,760],[250,H],[-50,H]],'#131d29');P(c,[[W+50,0],[1500,0],[1420,240],[1600,560],[W+50,640]],'#1a2635');P(c,[[1500,0],[1300,0],[1330,190],[1420,240]],'#2a3d4d');P(c,[[W+50,640],[1600,560],[1500,820],[1640,H],[W+50,H]],'#121b27');P(c,[[600,210],[660,0],[760,0],[690,150]],'#1a2733');for(let i=0;i<16;i++){const s=i%2?1:-1,x=W/2+s*(560+26*i),y=300+rnd(i)*420;c.save();c.translate(x,y);c.rotate(s*.5+.06*Math.sin(t*2+i));for(let j=0;j<6;j++)for(const d of[-1,1])P(c,[[0,j*16],[d*(44-j*5),j*16+18],[0,j*16+12]],j%2?'#24433c':'#1c352f');c.restore()}
 cam(c,1.0+.12*io(k),0,-20*k,c=>{const y=560+16*Math.sin(t*1.6),fl=seg(t,.45,.75)*(1-seg(t,2.95,3.2));
  if(fl>0){const top=lerp(-40,y,0);c.save();c.globalAlpha=.9;const w=q=>9+3*Math.sin(t*22+q);const yb=y+1.28*Math.min(56,lerp(71*1.7,71*.42,lv));const p=[],r=[];for(let i=0;i<=20;i++){const yy=lerp(-140,lerp(-140,yb,seg(t,.45,.75)),i/20),x=W/2+60+5*Math.sin(i*.7-t*16);p.push([x-w(i),yy]);r.unshift([x+w(i+2),yy])}
   at(c,W/2,y,1.28,0,c=>censer(c,{t,lv,ripple:.65*fl+.05,flat:.34,mx:-60}));at(c,W/2,y,1.28,0,c=>hands(c,t));P(c,[...p,...r],lg(c,W/2+50,0,W/2+72,0,'#d6f0fb','#7fbcd8'));for(let i=0;i<14;i++){const q=(t*2.2+rnd(i))%1;E(c,W/2+60+(rnd(i+9)-.5)*190*q,yb-10-120*q+130*q*q,5*(1-q)+1.5,5*(1-q)+1.5,'#cdeaf7')}c.restore()}
  else{at(c,W/2,y,1.28,0,c=>censer(c,{t,lv,ripple:.05+.6*(1-seg(t,3.1,3.6))*seg(t,2,3),flat:.34,mx:-60}));at(c,W/2,y,1.28,0,c=>hands(c,t))}
  glow(c,W/2-60,y-20,420,'#8fd0ee',.35*lv)})}
// 7 往回挪
function s7(c,t){const k=t/3.2,A=.2,ph=t*2.7,off=ph/TAU*4*198*Math.sin(A)*1.72+900;cam(c,1.0+.04*k,0,0,c=>{night(c,t,off,520,230);fog(c,860,.5,t*25);ground(c,off,930);const x=lerp(820,870,k);at(c,x,985,1.72,0,c=>walker(c,{t,ph,A,B:.45,hold:1,lean:.13,tilt:.012*Math.sin(t*3)}));glow(c,x+163*1.72,985-255*1.72,240,'#9fd6ee',.5)});
 blur(c,6,c=>{for(let i=0;i<2;i++){const x=((i*2300+2050-off*1.5)%4600+4600)%4600-600;pine(c,x,1420,1300,'#0a1020','#060a15',0)}})}
// 头巾
const SCF=(t,w)=>{const v=(i,p)=>w*Math.sin(t*4.2-p)*i;return{A:[-250,-26],B:[-60,-62],D:[120,-66+v(.3,1)],F:[300,-128+v(1.2,2.2)],G:[250,-34+v(.9,1.9)],K:[118,2+v(.25,1)],M:[70,72],N:[-6,190+v(.15,.6)],O:[-84,66],Q:[-170,16]}};
function scarf(c,t,w){const p=SCF(t,w);
 P(c,[p.A,p.B,p.D,p.F,p.G,p.K,p.M,p.N,p.O,p.Q],C.clM);
 P(c,[p.A,p.B,[-20,4],p.Q],C.clL);P(c,[p.B,p.D,p.K,[-20,4]],'#86b6cd');P(c,[p.D,p.F,p.G,p.K],C.clL);P(c,[p.D,p.F,[(p.F[0]+p.G[0])/2-40,(p.F[1]+p.G[1])/2+8]],'#c6e4ee');
 P(c,[p.Q,[-20,4],p.O],'#7bacc4');P(c,[[-20,4],p.K,p.M],C.clD);P(c,[p.O,[-20,4],p.N],C.clM);P(c,[[-20,4],p.M,p.N],'#3b7391');
 L(c,[[-170+14,16+10],[-84+12,60],[-6,176+(p.N[1]-190)],[58,70]],'rgba(255,255,255,.4)',3);
 flower(c,-118,-14,2.1)}
// 8 青石头巾
function s8(c,t){const k=t/3.8;cam(c,1.0+.34*io(k),lerp(0,-20,k),lerp(20,-95,io(k)),c=>{sky(c,'#080c1a','#141f36','#2a3a57');moon(c,1500,170,70);ridge(c,5,560,260,240,'#141e35',200);pines(c,7,700,420,140,'#16223a','#0c1424',120,t);
  // 暗处虎目
  const e=io(seg(t,2.3,2.7))*(1-Math.max(0,1-Math.abs(t-3.15)/.08));P(c,[[1180,740],[1230,560],[1330,600],[1390,520],[1500,600],[1600,560],[1680,740]],'#070b15');for(const[x,y,s]of[[1350,640,1],[1560,662,.72]])for(const d of[-1,1])if(e>.02){glow(c,x+d*34*s,y,60*s,'#ffa02e',.7*e);at(c,x+d*34*s,y,[s*d,s*e],0,c=>{P(c,[[-20,4],[0,-11],[22,-6],[8,9]],'#ffc44d');E(c,2,-1,3,8,'#1a0d02')})}
  fog(c,720,.4,t*30);P(c,[[-100,800],[W+100,770],[W+100,H+200],[-100,H+200]],'#0f1728');
  // 石
  P(c,[[470,820],[560,700],[800,650],[1130,660],[1370,720],[1450,830],[1400,930],[520,940]],C.stD);P(c,[[560,700],[800,650],[1130,660],[1370,720],[1130,770],[760,775]],lg(c,560,0,1370,0,'#7f93a8','#a3b5c6','#7288a0'));P(c,[[470,820],[560,700],[760,775],[700,940],[520,940]],'#33404f');P(c,[[1130,770],[1370,720],[1450,830],[1400,930],[1160,935]],'#4d5b6b');
  for(let i=0;i<3;i++)Q(c,[1150+i*38,690+i*6],[1168+i*38,740],[1150+i*38,850-i*14],'#1c2530',9-i);
  at(c,880,700,.82,0,c=>{at(c,8,22,1,0,c=>{c.globalAlpha=.3;scarfShadow(c)});c.globalAlpha=1;scarf(c,t,13)});
  for(let i=0;i<70;i++){const x=300+i*21;P(c,[[x,960],[x+6+7*Math.sin(t*2+i),895-40*rnd(i)],[x+14,960]],'#0a101d')}
  for(let i=0;i<9;i++){const q=(t*.35+rnd(i))%1;at(c,lerp(-100,W+100,q),420+300*rnd(i+4)+60*Math.sin(q*9+i),1,t*3+i,c=>P(c,[[-9,0],[0,-4],[10,0],[0,4]],'#5b6b86'))}});
 c.fillStyle=`rgba(4,6,14,${.25*k})`;c.fillRect(0,0,W,H)}
function scarfShadow(c){P(c,[[-250,-22],[-60,-50],[190,-50],[260,-10],[118,16],[74,84],[-4,200],[-90,76],[-170,26]],'#0b1420')}
// 9 一滴没洒 + 泪
function s9(c,t){const k=t/4,dt=2.95,imp=t-dt;blur(c,10,c=>{sky(c,'#0a1020','#17233c','#0c1322');moon(c,1530,190,90);fog(c,700,.5,t*20)});
 blur(c,4,c=>at(c,W/2,120,1.55,0,c=>likui(c,{t,wind:2,sad:1,blink:.55+.45*io(seg(t,2.2,2.6)),lookY:1,tear:io(seg(t,1.7,2.4))})));c.fillStyle='rgba(8,12,26,.38)';c.fillRect(0,0,W,H);
 cam(c,1.0+.12*io(k),0,-30*k,c=>{const y=690;at(c,W/2,y,1.35,0,c=>{censer(c,{t:imp>0?t:t*.4,lv:.6,flat:.4,mx:-10,ripple:imp>0?1*Math.exp(-imp*1.6):0,rt:imp>0?imp:0});hands(c,t)});glow(c,W/2,y,520,'#8fd0ee',.32);
  if(t>dt-.42&&imp<0){const q=(t-dt+.42)/.42,yy=lerp(330,y+20,q*q);S(c,[[W/2,yy-34],[W/2+17,yy+2],[W/2+8,yy+18],[W/2-8,yy+18],[W/2-17,yy+2]],'#e6f6ff')}
  if(imp>0&&imp<.5)for(let i=0;i<7;i++){const a=(i/6-.5)*2,q=imp/.5;E(c,W/2+a*(70+60*rnd(i))*q,y+16-(150+190*rnd(i+3))*q+330*q*q,7*(1-q)+1.5,7*(1-q)+1.5,'#e6f6ff')}})}
// 10 片名
function s10(c,t){c.fillStyle='#07090f';c.fillRect(0,0,W,H);glow(c,W/2,H/2,800,'#1d3350',.7);const a=io(seg(t,.1,.7));c.save();c.globalAlpha=a;c.font='230px MSZ';c.textAlign='center';c.fillStyle='#f1ead9';c.fillText('半炉水',W/2-40,H/2+70);c.restore();
 const b=out(seg(t,.75,.95));if(b>0){c.save();c.globalAlpha=b;c.translate(W/2+395,H/2+20);c.scale(2-b,2-b);c.beginPath();c.roundRect(-46,-88,92,176,12);c.fillStyle=C.red;c.fill();c.font='76px MSZ';c.fillStyle='#fbeee0';c.textAlign='center';c.fillText('李',0,-14);c.fillText('逵',0,66);c.restore()}}
const SC=[[0,2.6,s1,0],[2.6,6.2,s2,.12],[6.2,8,s3,0],[8,11.8,s4,.5],[11.8,15,s5,.3],[15,18.6,s6,.3],[18.6,21.8,s7,.35],[21.8,25.6,s8,.4],[25.6,29.6,s9,.35],[29.6,32,s10,.5]];
const DUR=32;let grain,vig,tmp;
function init(){grain=mk(W,H);const g=grain.getContext('2d'),d=g.createImageData(W,H);let s=1234567;for(let i=0;i<d.data.length;i+=4){s=(s*1103515245+12345)&0x7fffffff;const v=(s>>16)&255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=16}g.putImageData(d,0,0);
 vig=mk(W,H);const v=vig.getContext('2d');const q=v.createRadialGradient(W/2,H/2,520,W/2,H/2,1180);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(0,0,0,.62)');v.fillStyle=q;v.fillRect(0,0,W,H);tmp=mk(W,H)}
function frame(c,T){c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;let i=SC.findIndex(s=>T<s[1]);if(i<0)i=SC.length-1;const s=SC[i],d=s[3],x=T-s[0];
 if(i&&d&&x<d){const p=SC[i-1];c.save();p[2](c,T-p[0]);c.restore();const o=tmp.getContext('2d');o.save();s[2](o,x);o.restore();c.globalAlpha=io(x/d);c.drawImage(tmp,0,0);c.globalAlpha=1}else{c.save();s[2](c,x);c.restore()}
 c.drawImage(vig,0,0);c.save();c.globalCompositeOperation='overlay';const f=Math.floor(T*12);c.drawImage(grain,0,0,W,H,-(rnd(f)*0),0,W,H);c.restore();
 c.textAlign='center';for(const[a,b,x]of SUB)if(T>=a&&T<b){c.globalAlpha=Math.min(1,(T-a)/.12,(b-T)/.12);c.font='600 54px NSS';c.shadowColor='rgba(0,0,0,.85)';c.shadowBlur=12;c.shadowOffsetY=3;c.fillStyle='#fff';c.fillText(x,W/2,990);c.shadowBlur=0;c.shadowOffsetY=0;c.shadowColor='transparent'}
 c.globalAlpha=T<3||T>30?.6:0;if(c.globalAlpha){c.font='600 24px NSS';c.textAlign='left';c.fillStyle='#fff';c.fillText('内容由AI生成',44,58)}c.globalAlpha=1;
 const fo=Math.max(1-seg(T,0,.12),seg(T,31.5,32));if(fo>0){c.fillStyle=`rgba(0,0,0,${fo})`;c.fillRect(0,0,W,H)}}
