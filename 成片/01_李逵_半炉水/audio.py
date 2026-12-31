# 用法: python3 audio.py out.wav   （先跑一次 render.js 生成 timeline.json）
import sys,os,json;here=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,os.path.join(here,'../../引擎'))
from synth import *
J=json.load(open(os.path.join(here,'timeline.json')));TL=J['TL'];D=J['DUR'];M=Mix(D);put=M.put
L=lambda i:TL[int(i)][0]-.08+(i-int(i))*(TL[int(i)+1][0]-TL[int(i)][0] if int(i)+1<len(TL) else D-TL[int(i)][0]);T=np.arange(M.N)/SR
u=lambda:R.uniform(-.6,.6)
# —— 环境 ——
def bed(x,pts,pan=(1,.92)):
    M.dry[:]+=(x*np.interp(T,[p[0] for p in pts],[p[1] for p in pts]))[:,None]*np.array(pan)
big=R.standard_normal(M.N)
wind=bp(big,180,700)*(.55+.45*np.sin(2*np.pi*.17*T+1))+.35*bp(big[::-1],900,2200)*(.5+.5*np.sin(2*np.pi*.23*T))
bed(wind,[(0,0),(L(4)-.05,0),(L(4)+.3,.09),(L(17)-.3,.07),(L(22),.13),(L(28)-.1,.13),(L(28)+.1,.03),(L(32),.1),(L(35),.05),(L(37),.05),(L(38),.26),(L(41),.24),(L(42),.05),(L(43),.05),(L(44),.12),(L(48),.12),(L(48)+.4,.24),(L(53)-.05,.22),(L(53),0),(L(54),.2),(L(58),.2),(L(58)+.3,.07),(L(62),.05),(L(62)+.4,.0),(L(67),.03),(L(70)-.05,.03),(L(70),0),(L(71),.05),(L(73),.08),(D,.1)])
water=bp(big,250,900)*(.5+.5*np.sin(2*np.pi*.31*T))**2;bed(water,[(0,0),(L(67)-.4,0),(L(67)+.6,.16),(L(70)-.03,.14),(L(70),0),(L(71)-.02,0),(L(71)+.3,.16),(L(75),.1),(D-2,.05),(D,0)])
stream=bp(big[::-1],500,3200);bed(stream,[(0,0),(L(28)-.1,0),(L(28)+.15,.13),(L(29)-.05,.12),(L(29)+.05,0),(L(31)-.1,0),(L(31)+.1,.08),(L(32)-.1,.08),(L(32),0)])
fire=np.zeros(M.N)
for i in range(420):
    s=L(48)+R.random()*(L(62)-L(48))
    if L(53)<s<L(54):continue
    put(bp(nz(.05),900,5000)*np.exp(-tt(.05)*90),s,.16*R.random(),u(),.1)
def cricket(a,b,g):
    s=a
    while s<b:
        t=tt(.32);put(np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*28*t)>0)*env(t,.05,.32,.1),s,g,R.choice([-.7,.6,.2]),.5);s+=.5+R.random()*.9
cricket(L(22),L(28),.022);cricket(L(32),L(37),.02);cricket(L(67),L(70),.018);cricket(L(71),L(73),.018)
def birds(a,b,g):
    s=a
    while s<b:
        for k in range(R.integers(2,5)):
            t=tt(.13);f=2600+900*R.random();put(np.sin(2*np.pi*np.cumsum(f*(1+.18*np.sin(2*np.pi*9*t)))/SR)*env(t,.02,.13,.06),s+k*.17,g,u(),.7)
        s+=1.6+R.random()*2.4
birds(L(4),L(8),.02);birds(L(44),L(47),.03);birds(L(73)+.5,D-1.5,.03)
def crowd(a,b,n,g,laugh=0):
    for i in range(n):
        d=(.1 if laugh else .14)+.22*R.random();s=a+R.random()*(b-a-d);t=tt(d);f0=(130 if laugh else 95)+90*R.random();v=np.sign(np.sin(2*np.pi*f0*t))*.4+.3*nz(d);f=[450,650,850,1100][i%4];put(bp(v,f*.8,f*1.5,.12)*env(t,.03,d,.05),s,g,R.uniform(-.8,.8),.35)
crowd(L(1),L(2)-.1,70,.22);crowd(L(11),L(12)-.05,120,.3,1)
# —— 点效 ——
def steps(a,b,w,g,c=0):
    k=0
    while a+(k+.5)*np.pi/w<b:put(step(),a+(k+.5)*np.pi/w,g*(.85+.3*R.random()),c+.1*(-1)**k,.2);k+=1
BIG=lambda t,f:(put(drum(40,2.6,1.6),t,1.05,0,.6),put(drop(f),t+.08,.5,-.1,1.6),put(drop(f*.8,.4),t+.55,.18,.2,1.6))
put(drum(50,2.2),0.02,.9);put(ring(1.4,(2350,.5),(3170,.3),(5210,.12)),.75,.2,.5,.8);put(whoosh(.6,1200,7000),.55,.5,.3)
put(drum(46,1.6),L(2),.5);put(pad(N['D2'],2.6),L(2),.14)
BIG(L(3),760)
for i in range(3):put(whoosh(.36,1800,7000),L(7)+.1+i*.5,.42,.2,.3);put(ring(.4,(3300,.3),(4700,.2)),L(7)+.28+i*.5,.05,.2,.4)
put(drum(70,.6),L(7.62),.4)
put(whoosh(.45,300,1600),L(8)-.02,.5);put(ring(1.6,(620,.8),(1480,.6),(2350,.5),(3900,.3)),L(8)+.42,.4,.1,.6);put(drum(58,1.2,2.4),L(8)+.42,.9);put(ring(.5,(1700,.4),(2900,.3)),L(8)+.62,.14,.2,.5)
steps(L(9),L(9.52),13,.75);put(pour(.7),L(9.52),.12)
for i in range(4):put(drop(300+30*i,.16),L(13)+.55+i*.42,.22,.3,.2)
put(drop(900,.4),L(14)+.4,.25,0,1);put(ring(.7,(1900,.3),(3100,.2)),L(14.42)+.5,.12,.2,.5);put(whoosh(.5,500,2500),L(14.42)+.4,.25)
steps(L(17)+.3,L(18),6.4,.32,-.3);steps(L(22),L(24),5,.45);steps(L(24),L(25)-.2,5,.18)
put(drop(700,.3),L(25)+1.6,.12,0,1)
steps(L(29),L(29.5),12,.6);put(drum(44,1.2,2),L(29.5)+.05,.5,0,.6)
put(bp(nz(1.6),500,4000)*env(tt(1.6),.2,1.6,.6),L(30)+.35,.14,-.2);put(pour(L(32)-L(31)),L(31),.24)
steps(L(32),L(33),13.5,.7);steps(L(33),L(34),2.6*1,.36)
for s in(L(34)+.5,L(35)+.7):put(drop(620,.2),s,.05,.2,.6)
put(drum(42,2.4,.6),L(40),.7,0,.6);put(growl(1.5,42),L(40)+.1,.16,.5,.9)
for i in range(22):put(drop(500+700*R.random(),.2),L(42)+.12+R.random()*.7,.16,u(),.5)
put(pour(.8),L(42)+.1,.3);put(drum(38,2.6,.5),L(42.6),.7)
put(growl(1.6,40),L(43),.34,-.4,.6);put(growl(1.0,62),L(43.42),.95,0,.5);put(drum(48,1.4,2),L(43.42),1.0)
put(whoosh(.45,700,8000),L(43.74)-.05,1.1,.2,.5);put(ring(1.6,(2350,.6),(3170,.4),(5210,.2)),L(43.74)+.18,.3,.2,.8);put(drum(44,2,2),L(43.74)+.16,1.1)
steps(L(44)+.4,L(45),2.8,.3);put(drum(58,.9,2),L(47)+.05,.6);put(ring(1,(620,.6),(1480,.4)),L(47)+.05,.14);put(pour(.6),L(47.45),.12)
for i in range(14):put(drum(50+4*R.random(),1,.8),L(49)+.3+i*.16,.26*(1-i/18),u(),.5)
put(whoosh(.34,1500,9000),L(50)+.52,.9,-.5,.2);put(drum(80,.5,3),L(50)+.84,.95);
BIG(L(53),620)
for i in range(40):put(drop(500+800*R.random(),.16),L(55)+R.random()*(L(57)-L(55)),.12,u(),.3)
steps(L(55),L(57)-.1,14,.7);put(drop(500,.4),L(57)+.8,.2,0,1)
steps(L(59),L(60),2.6,.4,-.6);steps(L(60),L(61)-.1,14,.55,.6)
for i in range(4):put(drop(280+25*i,.17),L(63)+.75+i*.24,.3,0,.2)
put(ring(.7,(1250,.5),(2300,.25)),L(64)-.12,.16,0,.4)
t=tt(1.2);
for s in(L(67)+.8,L(67)+2,L(71)+.7,L(72)+1.3):put(bp(nz(.9),120,320)*env(tt(.9),.3,.9,.5),s,.35,-.3,.4)
BIG(L(70),700);put(drum(40,2.4,.4),L(74),.25);put(pour(1.0),L(74)+.5,.08)
put(drop(1050,.6),L(76)+1.6,.35,0,2)
# —— 配乐 ——  D 小调五声；“娘”的主题在 17、44、73 三处出现
def arp(a,b,st,seq,g,d=2.6):
    k=0
    while a+k*st<b:
        n=seq[k%len(seq)]
        if n:put(pluck(N[n],d),a+k*st,g*(1 if k%4==0 else .75),.25*(-1)**k,.5)
        k+=1
TH=[('A4',1.5),('C5',.5),('D5',2),('C5',1),('A4',1),('G4',2),('F4',1),('G4',1),('A4',2),('D4',1),('F4',1),('G4',1.5),('F4',.5),('D4',3)]
def melody(ins,seq,a,beat,g,b=1e9,pan=-.1,rv=1.0,up=1):
    s=a;pv=None
    for n,k in seq:
        d=k*beat
        if s+d*.6>b:break
        if n:
            f=N[n]*up;put(erhu(f,d*1.05,pv) if ins=='e' else flute(f,d*1.05),s,g,pan,rv);pv=f
        s+=d
    return s
def pads(a,b,ch,g):
    d=(b-a)/len(ch)
    for i,c in enumerate(ch):
        for n in c.split():put(pad(N[n],d+1),a+i*d,g,0,.5)
arp(L(4),L(12)-.1,.3,['D3',0,'A3','D4',0,'C4','A3',0,'G3',0,'A3','F3',0,'G3',0,0],.3,1.6)
for i in np.arange(L(4),L(12)-.2,1.2):put(drum(75,.5,.6),i,.2)
pads(L(12),L(15),['D2 A2'],.07);put(pluck(N['D3']),L(12)+.5,.3);put(pluck(N['F3']),L(13)+.6,.26);put(pluck(N['A3']),L(14)+.5,.26)
arp(L(15),L(17)-.4,.62,['D3','A3','F3','G3'],.24);put(pluck(N['D2'],3),L(16)+2.0,.45)
B=.52
arp(L(17),L(24),B,['D3','A3','D4','F4','C3','G3','C4','E4','A#2','F3','A#3','D4','A2','E3','A3','C4'],.2);pads(L(17),L(25),['D3 A3','C3 G3','A#2 F3','A2 E3','D3 A3','C3 G3','A#2 F3'],.05)
e=melody('f',TH,L(17)+.2,B,.13,L(20));melody('f',[('D4',1),('F4',1),('G4',1),('A4',3),('G4',1),('F4',1),('D4',3)],L(21)+.2,B,.12,L(23)+.5)
pads(L(25),L(28),['D2 A2','A#1 F2'],.08);put(pluck(N['A3']),L(26),.24);put(pluck(N['D4']),L(27),.22)
arp(L(29),L(33)-.05,.21,['D3','D3','A3','D3','F3','D3','G3','A3'],.24,1.0)
for i in np.arange(L(32),L(33)-.2,.42):put(drum(66,.5),i,.34)
pads(L(33),L(38),['D2 A2','F2 C3','D2 A2'],.06)
for i,n in enumerate(['A3','C4','D4','A3','G3','A3','F3','G3','D3']):put(pluck(N[n]),L(33)+.2+i*1.05,.26,.1*(-1)**i,.8) if L(33)+.2+i*1.05<L(37) else None
pads(L(38)+.2,L(41),['D2 D#2'],.05)
melody('e',[('D4',1.5),('C4',.5),('A3',3)],L(41)+.3,.6,.12,L(43));pads(L(42),L(43),['D2 A2'],.1);melody('e',[('A4',2),('G4',.5),('F4',.5),('D4',3)],L(42.6),.5,.15,L(43)-.1)
for i in np.arange(L(43),L(43.74),.3):put(drum(56,.6,1.4),i,.5)
arp(L(44),L(47)+1,B,['D3','A3','D4','F4','C3','G3','C4','E4','A#2','F3','A#3','D4'],.2);pads(L(44),L(48),['D3 A3','C3 G3','A#2 F3','D3 A3'],.055);melody('f',TH,L(44)+.2,B,.14,L(47.5))
# 方腊
for i,s in enumerate(np.arange(L(48),L(51)-.2,.55)):put(drum(48 if i%4==0 else 62,1,1.5),s,.7 if i%4==0 else .32,0,.4)
pads(L(48),L(53)-.1,['D2 A2','A#1 F2','C2 G2'],.09);melody('e',[('D4',2),('F4',1),('G4',1),('A4',3)],L(51),.5,.12,L(53)-.2)
for i,s in enumerate(np.arange(L(54),L(58)-.25,.22)):put(drum(60,.4,1.6),s,.5 if i%4==0 else .26,.2*(-1)**i,.2)
arp(L(54),L(58)-.2,.11,['D3','D3','F3','D3','G3','D3','A3','C4'],.2,.7);pads(L(54),L(58),['D2 A2','D#2 A#2'],.08)
melody('e',[('A4',3),('G4',1),('F4',1),('G4',1),('D4',4)],L(58)+.35,.55,.15,L(60)+1.2);pads(L(58)+.3,L(62)+.4,['A#1 F2','C2 G2','D2 A2'],.09);melody('e',[('D5',1.5),('C5',.5),('A4',2),('G4',1),('F4',1),('D4',3)],L(61),.55,.16,L(62)+.6)
# 酒
for s,n in((62,'D2'),(62.4,'A2'),(62.8,'D3'),(63.3,'F3'),(64.0,'A#2'),(64.5,'D3'),(65.0,'G2'),(65.6,'A#3'),(66,'A2'),(66.4,'A3'),(66.7,'C4')):put(pluck(N[n],3.2),L(s)+.05,.36,.1,.7)
pads(L(62),L(67),['D2 A2','D2 A2','A#1 F2','G2 D3','A2 E3'],.06);melody('e',[('A4',1.5),('A#4',.5),('A4',2),('G4',1),('F4',1),('E4',3)],L(64)+.2,.6,.12,L(67))
# 船
for s,n in((67.1,'D3'),(67.7,'A3'),(68.2,'F3'),(68.7,'G3'),(69.2,'D3'),(71.4,'A2'),(72.3,'D3')):put(pluck(N[n],3.2),L(s),.26,.1,1.0)
pads(L(67),L(70)-.2,['D2 A2'],.05)
# 归
e0=L(73);arp(e0,D-3.5,B,['D3','A3','D4','F4','C3','G3','C4','E4','A#2','F3','A#3','D4','F3','C4','F4','A4'],.24);pads(e0,D-.8,['D3 A3','C3 G3','A#2 F3','F2 C3 A3','A#2 F3','C3 G3','D3 A3 F3'],.07)
s=melody('f',TH,e0+.2,B,.15);melody('e',TH,s,B,.1,D-1.5);melody('f',TH,s,B,.09,D-1.5,.2,1.2,2)
put(pluck(N['D2'],4),D-4.2,.5);put(pluck(N['D4'],4),D-4.0,.3,0,1)
M.save(sys.argv[1],drive=.95)
