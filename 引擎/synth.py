# 音效与乐器合成工具（numpy，全部自己算出来，无外部素材）
import numpy as np,wave
SR=44100;R=np.random.default_rng(7)
class Mix:
    def __init__(s,D):s.D=D;s.N=int(SR*D);s.dry=np.zeros((s.N,2));s.wet=np.zeros((s.N,2))
    def put(s,x,t,g=1,pan=0,rv=.25):
        i=int(t*SR)
        if i<0:x=x[-i:];i=0
        n=min(len(x),s.N-i)
        if n<=0:return
        y=x[:n,None]*g*np.array([np.sqrt((1-pan)/2),np.sqrt((1+pan)/2)])*1.414;s.dry[i:i+n]+=y;s.wet[i:i+n]+=y*rv
    def save(s,p,peak=.89,drive=1.0):
        ir=R.standard_normal((int(2.4*SR),2))*np.exp(-tt(2.4)*2.7)[:,None];L=1<<int(np.ceil(np.log2(s.N+len(ir))))
        for c in(0,1):
            h=bp(ir[:,c],160,4200);h/=np.sqrt((h**2).sum());s.dry[:,c]+=.55*np.fft.irfft(np.fft.rfft(s.wet[:,c],L)*np.fft.rfft(h,L),L)[:s.N]
        o=np.tanh(s.dry/np.percentile(np.abs(s.dry),99.7)*drive);T=np.arange(s.N)/SR;o*=np.clip((s.D-T)/1.2,0,1)[:,None];o*=peak/np.abs(o).max()
        with wave.open(p,'wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(SR);f.writeframes((o*32767).astype('<i2').tobytes())
tt=lambda d:np.arange(int(d*SR))/SR
nz=lambda d:R.standard_normal(int(d*SR))
def bp(x,lo,hi,soft=.25):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);l=np.log2(np.maximum(f,1));return np.fft.irfft(X*np.exp(-np.maximum(0,np.log2(lo)-l)**2/soft-np.maximum(0,l-np.log2(hi))**2/soft),len(x))
def env(t,a,d,r):return np.clip(t/a,0,1)*np.clip((d-t)/r,0,1)
def drum(f=62,d=1.6,k=1):
    t=tt(d);ph=2*np.pi*np.cumsum(f*(1+1.6*np.exp(-t*28)))/SR;return np.sin(ph)*np.exp(-t*3.2)*np.clip(t/.002,0,1)+k*.25*bp(nz(d),200,1400)*np.exp(-t*32)
_pc={}
def pluck(f,d=3.0,b=.5):
    if (f,d) in _pc:return _pc[f,d]
    n=int(SR/f);x=bp(R.standard_normal(4096),60,3800)[:n];x-=x.mean();x/=np.abs(x).max();o=np.zeros(int(d*SR));o[:n]=x;pos=n
    while pos<len(o):
        prev=o[pos-n:pos];y=.996*(b*prev+(1-b)*np.roll(prev,1));m=min(n,len(o)-pos);o[pos:pos+m]=y[:m];pos+=m
    t=tt(d)[:len(o)];_pc[f,d]=o*np.exp(-t*.7)*np.clip((d-t)/.3,0,1);return _pc[f,d]
def drop(f=900,d=.5):
    t=tt(d);ph=2*np.pi*np.cumsum(f*(1+.9*np.clip(t/.05,0,1)))/SR;return np.sin(ph)*np.exp(-t*20)*np.clip(t/.002,0,1)
def flute(f,d,v=.012):
    t=tt(d);vib=1+v*np.sin(2*np.pi*4.8*t)*np.clip((t-.35)/.5,0,1);ph=2*np.pi*np.cumsum(f*vib*(1-.03*np.exp(-t*18)))/SR;return (np.sin(ph)+.28*np.sin(2*ph)+.08*np.sin(3*ph)+.12*bp(nz(d),f*.9,f*3))*env(t,min(.16,d*.3),d,min(.45,d*.4))
def erhu(f,d,f0=None):
    t=tt(d);g=1 if f0 is None else (f0/f)**np.exp(-t*14);vib=1+.011*np.sin(2*np.pi*5.4*t)*np.clip((t-.25)/.4,0,1);ph=2*np.pi*np.cumsum(f*g*vib)/SR;s=sum(np.sin(k*ph)/k**1.05*a for k,a in enumerate([1,.9,.75,.6,.4,.3,.2,.12],1));return s*.5*env(t,min(.14,d*.3),d,min(.35,d*.4))
def pad(f,d,a=1.2,r=1.4):
    t=tt(d);return sum(np.sin(2*np.pi*f*k*q*t+k)*w for k,w in((1,1),(2,.4),(3,.16)) for q in(.998,1.002))*.5*env(t,min(a,d/2),d,min(r,d/2))*(.88+.12*np.sin(2*np.pi*.27*t))
def whoosh(d,lo,hi):
    t=tt(d);return bp(nz(d),lo,hi)*np.exp(-((t-d*.45)/(d*.2))**2)*2.5
def ring(d,*fs):
    t=tt(d);return sum(np.sin(2*np.pi*f*t)*np.exp(-t*(6+i*3))*a for i,(f,a) in enumerate(fs))
def step(soft=1):
    d=.22;t=tt(d);return bp(nz(d),90,420)*np.exp(-t*26)*1.4+.5*bp(nz(d),1500,4500)*np.exp(-t*34)*soft
def growl(d,f=48):
    t=tt(d);p=np.cumsum(f*(1+.25*np.sin(np.pi*t/d)))/SR;return bp((p%1*2-1)*(.6+.4*np.sin(2*np.pi*23*t))+.6*nz(d),70,900,.2)*env(t,.12,d,.6)*1.6
def pour(d):
    t=tt(d);return (bp(nz(d),700,3200)+bp(nz(d),250,700))*env(t,.15,d,.3)*(.8+.2*np.sin(2*np.pi*7*t))
N={k+str(o):440*2**((i-9)/12+o-4) for o in range(1,7) for i,k in enumerate(['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'])}
