# 用 ElevenLabs 生成整集旁白的原始素材（整段生成，带逐字时间）。
# 用法: python3 引擎/voice.py gen <集目录> <缓存目录> [遍数]      生成
#       python3 引擎/voice.py build <集目录> <缓存目录>          选段、变速、排时间 -> 旁白.mp3 + voice.json
# 集目录里需有 voice.cfg.json: {voice_id, model_id, tempo, sections:[每段首句号...], pick:[每段用第几遍]}
# 密钥由环境注入；在别处运行时设环境变量 ELEVENLABS_API_KEY。
import sys,os,json,re,base64,subprocess,urllib.request,urllib.error
import numpy as np
from concurrent.futures import ThreadPoolExecutor
SR=44100;cmd,EP,T=sys.argv[1:4];os.makedirs(T,exist_ok=True)
C=json.load(open(EP+'/voice.cfg.json'));J=json.load(open(EP+'/timeline.json'))
src=open(EP+'/episode.js').read();blk=src[src.index('LINES:['):src.index('],SHOTS')+1]
LN=[(a,float(b or 0),float(c or 0)) for a,b,c in re.findall(r"\['([^']+)'(?:,([\d.]+))?(?:,([\d.]+))?\]",blk)]
S=C['sections']+[len(LN)];han=lambda c:'\u4e00'<=c<='\u9fff'
def text(k):
    o='';pos=[]
    for i in range(S[k],S[k+1]):
        s=LN[i][0]
        if len(re.sub(r'\W','',s))==1:o+='……'
        pos.append(len(o));o+=s
        if LN[i][1]>=.5:o+='\n\n'
    return o.strip(),pos
def gen(a):
    k,n=a;f=f'{T}/s{k}_{n}'
    if os.path.exists(f+'.json'):return f,'已有'
    b={'text':text(k)[0],'model_id':C['model_id'],'seed':100+17*n+k}
    q=urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{C['voice_id']}/with-timestamps?output_format=mp3_44100_128",json.dumps(b).encode(),{'xi-api-key':os.environ.get('ELEVENLABS_API_KEY','injected'),'Content-Type':'application/json'})
    try:r=urllib.request.urlopen(q,timeout=170);d=json.load(r)
    except urllib.error.HTTPError as e:return f,'ERR',e.code,e.read().decode()[:300]
    open(f+'.mp3','wb').write(base64.b64decode(d['audio_base64']));json.dump(d['alignment'],open(f+'.json','w'),ensure_ascii=False)
    return f,'扣点',r.headers.get('character-cost')
def load(f,af=None):
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f]+(['-af',af] if af else [])+['-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,'f4')
def spans(k,n):
    A=json.load(open(f'{T}/s{k}_{n}.json'));t,pos=text(k);ch=''.join(A['characters']);assert ch==t,(ch[:40],t[:40])
    a,b=A['character_start_times_seconds'],A['character_end_times_seconds'];o=[]
    for j,i in enumerate(range(S[k],S[k+1])):
        h=[p for p in range(pos[j],pos[j]+len(LN[i][0])) if han(t[p])];o.append((a[h[0]],b[h[-1]],len(h)))
    return o
if cmd=='gen':
    with ThreadPoolExecutor(3) as p:
        for r in p.map(gen,[(k,n) for n in range(int(sys.argv[4]) if len(sys.argv)>4 else 2) for k in range(len(S)-1)]):print(*r,flush=True)
if cmd=='build':
    tp=C.get('tempo',1);lead,tail=[float(re.search(k+r':([\d.]+)',src).group(1)) for k in('lead','tail')]
    seg=[]
    for k in range(len(S)-1):
        n=C['pick'][k];x=load(f'{T}/s{k}_{n}.mp3',f'atempo={tp},loudnorm=I=-18:TP=-2:LRA=11');o=[(a/tp,b/tp) for a,b,_ in spans(k,n)];D=len(x)/SR
        for j,(a,b) in enumerate(o):
            g0=(a-o[j-1][1]) if j else 2*a;g1=(o[j+1][0]-b) if j+1<len(o) else min(1,D-b)
            h0,h1=min(.1,g0/2),min(.3,g1*(.5 if g1<.4 else .6));y=x[int((a-h0)*SR):int((b+h1)*SR)].copy();f=int(.008*SR);y[:f]*=np.linspace(0,1,f);f=int(min(.06,h1)*SR);y[-f:]*=np.linspace(1,0,f)
            seg.append((y,h0,b-a,g1 if j+1<len(o) else 9))
    # 句间音量找平：偏离中位超过 3dB 的部分拉回来，避免轻声句被配乐盖住，又保留轻重
    lv=[10*np.log10((y[int(h0*SR):int((h0+d)*SR)]**2).mean()+1e-12) for y,h0,d,_ in seg];md=np.median(lv)
    seg=[(y*10**((np.clip(l-md,-3,3)-(l-md))/20),h0,d,g) for (y,h0,d,g),l in zip(seg,lv)]
    t=lead;V=[]
    for i,(y,h0,d,g) in enumerate(seg):
        p=LN[i][1];t+=LN[i][2];a=t;b=a+d;V.append([round(a,3),round(b,3)])
        # 停顿：保留朗读本身的节奏，但夹在 剧本停顿+0.10 与 +0.34 之间；独字句至少占 0.95 秒
        t=max(b,a+.95 if len(re.sub(r'\W','',LN[i][0]))==1 else 0)+min(max(g,p+.10),p+.34)
    N=int((V[-1][1]+tail+1)*SR);o=np.zeros(N)
    for (y,h0,_,_),(a,_) in zip(seg,V):
        s=max(0,int((a-h0)*SR));o[s:s+len(y)]+=y
    o=o[:int((V[-1][1]+tail)*SR)];o*=.9/abs(o).max();r=subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a','192k',EP+'/旁白.mp3'],input=o.astype('<f4').tobytes());r.check_returncode()
    json.dump(V,open(EP+'/voice.json','w'));H=sum(han(c) for s,*_ in LN for c in s)
    print(f'{len(V)} 句，{H} 字，末句止于 {V[-1][1]:.1f}s，含停顿 {H/V[-1][1]*60:.0f} 字/分')
