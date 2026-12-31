// 竖版封面：FONT_DIR=... node 引擎/cover.js <集目录> <输出.jpg>   画面函数写在集目录的 cover.js 里
// 坐标按 1080x1920 写，内部 2 倍绘制后缩小，线条更干净
const{chromium}=require('playwright'),fs=require('fs'),path=require('path');const[ep,dst]=process.argv.slice(2);
const FD=process.env.FONT_DIR||path.join(__dirname,'node_modules/@fontsource');
const css=[['NSS','noto-serif-sc',600],['NSB','noto-serif-sc',900],['MSZ','ma-shan-zheng',400]].map(([n,p,w])=>fs.readFileSync(path.join(FD,p,w+'.css'),'utf8').replace(/font-family:[^;]+;/g,`font-family:'${n}';`).replace(/url\(\.\/files\/([^)]+)\)/g,(m,f)=>/\.woff2$/.test(f)?`url(data:font/woff2;base64,${fs.readFileSync(path.join(FD,p,'files',f)).toString('base64')})`:'url(x)')).join('\n');
(async()=>{const br=await chromium.launch({args:['--disable-gpu-sandbox']}),p=await br.newPage();let bad=0;p.on('pageerror',e=>{bad=1;console.log('ERR',e.message)});
await p.setContent(`<style>${css}</style><canvas id=c width=2160 height=3840></canvas>`);
const src=f=>fs.readFileSync(path.join(__dirname,f+'.js'),'utf8');
await p.addScriptTag({content:src('paint').replace('const W=1920,H=1080','const W=2160,H=3840').replace('fn,q=1.5){let s=SPR[key]','fn,q=1.5){q*=1.7;let s=SPR[key]')});
for(const f of['cast','props','sets'])await p.addScriptTag({content:src(f)});
const text=fs.readFileSync(path.join(ep,'cover.js'),'utf8');await p.addScriptTag({content:text});
const b=await p.evaluate(async s=>{for(const f of['600 40px NSS','900 40px NSB','40px MSZ'])await document.fonts.load(f,s);const c=document.getElementById('c'),g=c.getContext('2d');g.scale(2,2);COVER(g);const o=mk(1080,1920),x=o.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(c,0,0,1080,1920);return o.toDataURL('image/jpeg',.96).slice(23)},text);
fs.writeFileSync(dst,Buffer.from(b,'base64'));await br.close();process.exit(bad)})()
