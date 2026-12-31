// 用法: node render.js <输出目录> still 1,5,7.2   |   node render.js <输出目录> all [fps]
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),cp=require('child_process');
const [,,OUT,mode,arg]=process.argv,D=__dirname;
const F=process.env.FONT_DIR||path.join(D,'node_modules/@fontsource');
(async()=>{fs.mkdirSync(OUT,{recursive:true});
 const lib=fs.readFileSync(D+'/lib.js','utf8'),sc=fs.readFileSync(D+'/scenes.js','utf8');
 const css=(n,fam)=>fs.readFileSync(`${F}/${n}`,'utf8').replace(/url\(\.\/files\/([^)]+?)\)/g,(m,f)=>f.endsWith('.woff2')?`url(data:font/woff2;base64,${fs.readFileSync(path.join(F,path.dirname(n),'files',f)).toString('base64')})`:'url(x)').replace(/font-family:[^;]+;/g,`font-family:'${fam}';`);
 const style=css('noto-serif-sc/600.css','NSS')+css('ma-shan-zheng/400.css','MSZ');
 const b=await chromium.launch();
 const mkp=async()=>{const p=await b.newPage();p.on('pageerror',e=>{console.error('PAGE',e.message);process.exit(1)});await p.setContent(`<style>${style}</style><canvas id=c width=1920 height=1080></canvas>`);await p.addScriptTag({content:lib+'\n'+sc+'\ninit();window.go=T=>{const c=document.getElementById("c");frame(c.getContext("2d"),T);return c.toDataURL("image/jpeg",.95).slice(23)};window.fonts=()=>Promise.all([document.fonts.load("600 54px NSS",SUB.map(s=>s[2]).join("")+"内容由AI生成"),document.fonts.load("230px MSZ","渴半炉水李逵聚义厅")]).then(r=>r.map(x=>x.length));window.DURV=DUR;'});const n=await p.evaluate(()=>fonts());if(!n[0]||!n[1])throw Error('字体未加载');return p};
 const save=async(p,T,f)=>fs.writeFileSync(path.join(OUT,f),Buffer.from(await p.evaluate(T=>go(T),T),'base64'));
 if(mode==='still'){const p=await mkp();let i=0;for(const T of arg.split(','))await save(p,+T,`s${String(i++).padStart(2,'0')}.jpg`)}
 else{const fps=+(arg||30),N=Math.round(32*fps),K=+(process.env.WORKERS||4);let n=0;await Promise.all([...Array(K)].map(async()=>{const p=await mkp();while(n<N){const i=n++;await save(p,i/fps,`f${String(i).padStart(5,'0')}.jpg`)}}))}
 await b.close()})();
