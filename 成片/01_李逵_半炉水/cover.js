// 《李逵 · 半炉水》竖版封面 1080x1920。标题和脸都在中间 3:4 区域内（y 240-1680），主页裁切不丢字
const CW=1080,CH=1920;
function blurred(c,b,fn){const v=mk(W,H),g=v.getContext('2d');g.scale(2,2);fn(g);c.save();c.setTransform(1,0,0,1,0,0);c.filter=`blur(${b*2}px)`;c.drawImage(v,0,0);c.restore()}
function eyes(c,x,y,s){glow(c,x,y,70*s,'#ffb030',.5);for(const k of[-1,1])at(c,x+k*19*s,y,s,k*.25,c=>{F(c,el(0,0,12,7.5),rg(c,0,0,12,'#fff6a0','#f2c52a','#b0700a'));F(c,el(0,0,2.4,6.5),'#080302')})}
function bg(c){
 F(c,rr(0,0,CW,CH,0),lg(c,0,0,0,CH,'#050a1c','#0f2148','#2b4c80','#16294e','#070d1e'));
 for(let i=0;i<150;i++){c.globalAlpha=.25+.6*rnd(i+4);F(c,el(CW*rnd(i),900*rnd(i+2),.8+1.5*rnd(i+3),.8+1.5*rnd(i+3)),'#dfe9ff')}c.globalAlpha=1;
 moonP(c,540,890,415);
 blurred(c,5,c=>{F(c,cr([[-60,1230],[120,1120],[300,1190],[520,1090],[760,1180],[960,1100],[1140,1210],[1140,2000,1],[-60,2000,1]]),lg(c,0,1090,0,1500,'#31507f','#142444'));
  for(const[x,y,h,i]of[[190,1420,560,1],[900,1430,600,2],[310,1450,430,3],[790,1450,440,4]])pineP(c,x,y,h,'#1a2f58','#41659c',i*37)});
 soft(c,540,1330,760,150,'#7f9fd0',.4);
 blurred(c,2.5,c=>{for(const[x,y,h,i]of[[20,1560,1010,5],[1066,1580,1080,6],[130,1640,720,7],[965,1650,740,8]])pineP(c,x,y,h,'#0b1630','#2c4a7c',i*53)});
 // 林子里四双虎眼
 blurred(c,1,c=>{eyes(c,82,1120,1.05);eyes(c,1002,1085,1.05);eyes(c,150,1300,.8);eyes(c,955,1268,.8)});
 F(c,rr(0,1500,CW,420,0),lg(c,0,1500,0,CH,'rgba(4,8,20,0)','rgba(4,8,20,.92)'));
}
// 半炉水，月光里映着娘
function halfCenser(c){const f=.56,R=210,ry=R*f;censer(c,{t:.4,flat:f,lv:.6,moon:0,cols:['#10293f','#2f6488','#8cc4dc']});
 const y=lerp(ry*1.75,ry*.3,.6);c.save();c.clip(el(0,4,R-15,ry-5));c.clip(el(0,y,R-18,ry-7));
 soft(c,0,y-44,170,84,'#fff6dc',.9);F(c,el(0,y-44,112,62),rg(c,0,y-44,112,'#fffdf2','#fff3cf','#ecd9a0'));
 const v=mk(700,700),g=v.getContext('2d');g.translate(350,370);MO(g,{nobody:1,open:0,smile:.7});c.globalAlpha=.8;c.drawImage(v,-98,y-44-66,196,124);
 c.globalAlpha=1;for(let i=0;i<4;i++)ln(c,[[-150+i*22,y-64+i*20],[-20,y-60+i*20],[130-i*16,y-65+i*20]],'#f4fbff',1.5,.4);c.restore()}
function title(c){c.textAlign='center';c.textBaseline='alphabetic';c.lineJoin='round';
 c.save();c.font='900 54px NSB';c.strokeStyle='rgba(5,8,20,.9)';c.lineWidth=12;const a='没人敢在李逵面前说这个字：',b='渴',wa=c.measureText(a).width;c.font='900 74px NSB';const wb=c.measureText(b).width,x0=540-(wa+wb)/2;
 c.textAlign='left';c.font='900 54px NSB';c.strokeText(a,x0,334);c.fillStyle='#fffaf0';c.fillText(a,x0,334);c.font='900 74px NSB';c.strokeText(b,x0+wa,340);c.fillStyle='#ff5a3c';c.fillText(b,x0+wa,340);c.restore();
 c.save();c.font='306px MSZ';c.shadowColor='rgba(3,6,18,.95)';c.shadowBlur=60;c.strokeStyle='#0a1228';c.lineWidth=26;[['半',215],['炉',540],['水',865]].forEach(([s,x])=>c.strokeText(s,x,618));c.shadowBlur=0;
 c.fillStyle=lg(c,0,346,0,646,'#ffffff','#fff2cc','#f0b95a');[['半',215],['炉',540],['水',865]].forEach(([s,x])=>c.fillText(s,x,618));c.restore()}
function COVER(c){bg(c);
 const N={mul:'#d6d4ee',rim:'#e2edff',ra:.95,dx:-9,dy:7};
 // 细发丝会被轮廓光整根描白，所以人物用更窄更淡的一档
 lay(c,{...N,rim:'#9db8ea',ra:.7,dx:-4,dy:3,add:g=>{soft(g,900,2060,520,620,'#ffb070',.2,0,'soft-light');soft(g,1000,2000,420,520,'#ffd2a0',.16,0,'screen')}},c=>at(c,540,1100,1.1,0,c=>LK(c,{t:.5,open:1.08,sad:.5,ang:.35,wet:1,tr:.8,frown:.5,wind:4})));
 soft(c,540,1420,560,240,'#04070f',.5);
 lay(c,N,c=>at(c,540,1508,1.12,0,c=>{halfCenser(c);hands2(c,'lk')}));
 glow(c,540,1480,330,'#bfe0ff',.32);
 title(c);
 F(c,rr(0,0,CW,CH,0),rg(c,540,960,1150,[0,'rgba(0,0,0,0)'],[.62,'rgba(0,0,0,0)'],[1,'rgba(2,3,10,.7)']));
 c.save();c.globalAlpha=.8;c.font='600 26px NSS';c.textAlign='right';c.fillStyle='#fff';c.shadowColor='#000';c.shadowBlur=8;c.fillText('内容由AI生成',1044,60);c.restore()}
