# 全部音效与配乐用 numpy 合成，无任何外部素材。用法: python3 audio.py out.wav
import numpy as np,sys,wave
SR=44100;D=32;N=SR*D;R=np.random.default_rng(7);T=np.arange(N)/SR
dry=np.zeros((N,2));wet=np.zeros((N,2))
def put(x,t,g=1,pan=0,rv=.25):
    i=int(t*SR);n=min(len(x),N-i)
    if n<=0:return
    s=x[:n,None]*g*np.array([np.sqrt((1-pan)/2),np.sqrt((1+pan)/2)])*1.414
    dry[i:i+n]+=s;wet[i:i+n]+=s*rv
def bp(x,lo,hi,soft=.25):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);l=np.log2(np.maximum(f,1))
    return np.fft.irfft(X*np.exp(-np.maximum(0,np.log2(lo)-l)**2/soft-np.maximum(0,l-np.log2(hi))**2/soft),len(x))
tt=lambda d:np.arange(int(d*SR))/SR
nz=lambda d:R.standard_normal(int(d*SR))
def env(t,a,d,r):return np.clip(t/a,0,1)*np.clip((d-t)/r,0,1)
def drum(f=62,d=1.6,k=1):
    t=tt(d);ph=2*np.pi*np.cumsum(f*(1+1.6*np.exp(-t*28)))/SR
    return np.sin(ph)*np.exp(-t*3.2)*np.clip(t/.002,0,1)+k*.25*bp(nz(d),200,1400)*np.exp(-t*32)
def pluck(f,d=3.2,b=.5):
    n=int(SR/f);x=bp(R.standard_normal(4096),60,3800)[:n];x-=x.mean();x/=np.abs(x).max();o=np.zeros(int(d*SR));o[:n]=x;pos=n
    while pos<len(o):
        prev=o[pos-n:pos];y=.996*(b*prev+(1-b)*np.roll(prev,1));m=min(n,len(o)-pos);o[pos:pos+m]=y[:m];pos+=m
    t=tt(d)[:len(o)];return o*np.exp(-t*.7)*np.clip((d-t)/.3,0,1)
def drop(f=900,d=.5):
    t=tt(d);ph=2*np.pi*np.cumsum(f*(1+.9*np.clip(t/.05,0,1)))/SR;return np.sin(ph)*np.exp(-t*20)*np.clip(t/.002,0,1)
def flute(f,d,v=.012):
    t=tt(d);vib=1+v*np.sin(2*np.pi*4.8*t)*np.clip((t-.35)/.5,0,1);ph=2*np.pi*np.cumsum(f*vib*(1-.03*np.exp(-t*18)))/SR
    return (np.sin(ph)+.28*np.sin(2*ph)+.08*np.sin(3*ph)+.12*bp(nz(d),f*.9,f*3))*env(t,.16,d,.45)
def whoosh(d,lo,hi):
    t=tt(d);return bp(nz(d),lo,hi)*np.exp(-((t-d*.45)/(d*.2))**2)
# 开场
put(drum(52,2.2),0,.8);put(whoosh(.5,900,6000),.86,.9,-.2);t=tt(.7);put(np.sin(2*np.pi*2350*t)*np.exp(-t*9)*.5+np.sin(2*np.pi*3170*t)*np.exp(-t*12)*.3,1.14,.13,.5,.6);put(drum(70,1),1.12,.55)
t=tt(2.5);put(bp(nz(2.5),40,160)*env(t,.4,2.5,.3),.1,.8)
# 聚义厅人声嘈杂 → 4.2 秒骤停
for i in range(70):
    d=.12+.3*R.random();s=2.55+R.random()*1.45;t=tt(d);f0=95+90*R.random();v=np.sign(np.sin(2*np.pi*f0*t))*.4+.3*nz(d);f=[450,650,850,1100][i%4]
    put(bp(v,f*.8,f*1.5,.12)*env(t,.03,d,.05),min(s,4.1-d),.26,R.uniform(-.8,.8),.3)
for i in range(9):
    t=tt(.4);f=1700+1500*R.random();put((np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.76*t))*np.exp(-t*20),2.65+R.random()*1.4,.06,R.uniform(-.7,.7),.5)
put(drum(45,1.6),4.2,.45);t=tt(1.8);put(np.sin(2*np.pi*55*t)*env(t,.8,1.8,.1),4.4,.16)
# 渴
put(drum(40,2.4,1.6),6.2,1.05,0,.6);put(drop(760),7.22,.5,-.15,1.4)
# 风
w=bp(R.standard_normal(N),180,700)*(.55+.45*np.sin(2*np.pi*.17*T+1))+.35*bp(R.standard_normal(N),900,2200)*(.5+.5*np.sin(2*np.pi*.23*T))
g=np.interp(T,[0,7.9,8.6,15,15.4,18.4,18.9,22,25,28,29.6,30.4,32],[0,0,.13,.10,.04,.04,.12,.17,.17,.07,.05,.02,0]);dry+=(w*g)[:,None]*np.array([1,.9]);
# 脚步（与画面步态同步）
def step(g):
    d=.22;t=tt(d);return (bp(nz(d),90,420)*np.exp(-t*26)+.5*bp(nz(d),1500,4500)*np.exp(-t*34))*g
for w0,a,b,g in((4.6,8.05,11.8,.55),(2.7,18.7,21.7,.42)):
    a0=8 if w0==4.6 else 18.6;k=0
    while True:
        s=a0+(k+.5)*np.pi/w0;k+=1
        if s>b:break
        if s>a:put(step(g*(.85+.3*R.random())),s,1,.1*(-1)**k,.2)
# 注水
d=2.75;t=tt(d);p=bp(nz(d),700,3200)*.5+bp(nz(d),250,700)*.5;put(p*env(t,.12,d,.3)*(.8+.2*np.sin(2*np.pi*7*t)),15.5,.3,.05,.3)
for i in range(60):
    s=R.random()*2.5;put(drop(420+240*s+260*R.random(),.14),15.6+s,.1,R.uniform(-.3,.3),.4)
for s in(19.6,20.7,21.4):put(drop(620,.2),s,.05,.2,.6)
# 虎的低吼
d=1.7;t=tt(d);f=48+10*np.sin(np.pi*t/d);ph=2*np.pi*np.cumsum(f)/SR;v=((ph/(2*np.pi))%1*2-1)*(.6+.4*np.sin(2*np.pi*23*t))+.5*nz(d);put(bp(v,70,420,.2)*env(t,.5,d,.7),24.0,.5,.4,.5)
# 泪滴
put(drop(1050,.6),28.55,.6,0,2.2)
# 配乐：D 小调五声，拨弦 + 箫 + 低音铺底
n={'D2':73.42,'A2':110,'C3':130.8,'D3':146.8,'F3':174.6,'G3':196,'A3':220,'C4':261.6,'D4':293.7,'F4':349.2,'G4':392,'A4':440}
for s,k,g in[(8.0,'D2',.5),(8.0,'D3',.4),(8.9,'A3',.35),(9.6,'C4',.32),(10.4,'A3',.34),(11.1,'G3',.32),(11.8,'F3',.4),(11.8,'D2',.4),(12.9,'G3',.3),(13.5,'A3',.42),(14.3,'D4',.34),(15.0,'C3',.38),(16.1,'G3',.28),(17.0,'C4',.3),(17.8,'D4',.32),(18.6,'D2',.45),(18.6,'A3',.32),(19.7,'F3',.3),(20.8,'G3',.3),(21.8,'A2',.45),(25.6,'D2',.5),(25.6,'F3',.32),(27.0,'D3',.35),(29.7,'D2',.55),(29.7,'D3',.4),(29.85,'A3',.32),(30.0,'D4',.32)]:put(pluck(n[k]),s,g*.62,R.uniform(-.25,.25),.6)
for s,k,d in[(13.4,'D4',1.5),(22.0,'A4',1.0),(22.9,'G4',.7),(23.5,'F4',.8),(24.2,'D4',1.7),(25.9,'C4',.8),(26.6,'D4',.6),(27.1,'F4',.6),(27.6,'D4',1.6)]:put(flute(n[k],d),s,.12,-.1,1.1)
for a,b,f in[(8,15.2,73.42),(8,15.2,110),(15,21.9,65.4),(15,21.9,98),(21.6,25.8,58.27),(21.6,25.8,87.3),(25.5,31.6,73.42),(25.5,31.6,110)]:
    d=b-a;t=tt(d);put((np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.003*t)+.15*np.sin(2*np.pi*f*3.01*t))*env(t,1.2,d,1.0)*(.85+.15*np.sin(2*np.pi*.3*t)),a,.075,0,.4)
put(drum(60,.9),30.38,.6,.1,.5)
# 混响
ir=R.standard_normal((int(2.2*SR),2))*np.exp(-tt(2.2)*2.9)[:,None];L=1<<int(np.ceil(np.log2(N+len(ir))))
for c in(0,1):
    h=bp(ir[:,c],160,4200);h/=np.sqrt((h**2).sum());dry[:,c]+=.55*np.fft.irfft(np.fft.rfft(wet[:,c],L)*np.fft.rfft(h,L),L)[:N]
o=np.tanh(dry*1.3/np.percentile(np.abs(dry),99.8)*.75);o*=np.clip((D-T)/.5,0,1)[:,None];o*=.89/np.abs(o).max()
with wave.open(sys.argv[1],'wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(SR);f.writeframes((o*32767).astype('<i2').tobytes())
