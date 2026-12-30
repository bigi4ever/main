"""Original soundtrack: python3 audio.py <dir with meta.json> -> audio.wav"""
import json,sys,os,wave
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from synth import *
D=sys.argv[1];M=json.load(open(D+'/meta.json'));N=int(M['DUR']*SR)
voc=np.zeros(N);mus=np.zeros(N);fx=np.zeros(N)
def quack(f,d):
    t=T(d+.05);n=len(t);p=f*(1.25-.45*t/d);ph=2*np.pi*np.cumsum(p)/SR;x=np.zeros(n)
    for h in range(1,26):x+=np.sin(ph*h+h*h*.2)*(np.exp(-.5*((h*f-1150)/260)**2)+.6*np.exp(-.5*((h*f-2300)/350)**2)+.05)
    x*=1+.5*np.sin(2*np.pi*62*t);return np.tanh(2.2*x/np.abs(x).max())*env(n,.01,.07)
G=dict(otto=.55,kevin=.8,duck=.75)
for q in M['NOTES']:
    x=quack(q['f'],q['d']) if q['v']=='q' else voice(q['f'],q['d'],q['v'],q['who'],q.get('scream'))
    add(voc,q['t'],x,G[q['who']])
# --- music: sneaky office pizzicato, only in the office shots; silence sells the reactions
def pluck(f,d=.22,b=9):t=T(d);return (np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t)*np.exp(-t*12)+.25*np.sin(8*np.pi*f*t)*np.exp(-t*30))*np.exp(-t*b)*env(len(t),.003,.03)
KK,SN,HT=kick(),snap(),hat()
BASS=[65.4,98,77.8,98,69.3,103.8,82.4,98];MEL=[392,0,466,392,0,523,466,0,415,0,494,415,0,554,494,392]
def office(a,b,sp=.25,lift=1):
    i=0
    while a+i*sp<b-.01:
        t=a+i*sp
        if i%2==0:add(mus,t,pluck(BASS[(i//2)%8]*lift,.26,7),.55);add(mus,t,KK,.35 if i%4==0 else 0)
        else:add(mus,t,HT,.16)
        if i%4==2:add(mus,t,SN,.28)
        if MEL[i%16]:add(mus,t,pluck(MEL[i%16]*lift),.3)
        i+=1
office(0,2.95);office(3.5,5.5);office(7.5,9.25);office(9.7,11.1);office(12.7,15.1,.15,1.122)
office(23,23.9);office(25.6,26.7)
def whoosh(d=.25,lo=300,hi=3000):t=T(d);return noise(d,lo,hi)*np.sin(np.pi*t/d)**2*2
def click(g=1):return noise(.02,1500,9000)*np.exp(-T(.02)*220)*3*g
def bell(f,d=.6):t=T(d);return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*9))*np.exp(-t*6)*env(len(t),.002,.05)
def thud():t=T(.25);return np.sin(2*np.pi*np.cumsum(55+140*np.exp(-t*40))/SR)*np.exp(-t*14)
def boing():t=T(.35);return np.sin(2*np.pi*np.cumsum(260+120*np.sin(2*np.pi*(16-14*t)*t)*np.exp(-t*4))/SR)*np.exp(-t*9)
for a,b,c,s in M['DRAFT']:
    for i in range(len(s)):add(fx,a+(b-a)*i/len(s),click(.6+.3*rng.random()),.3)
for k in M['TILES']:
    add(fx,k['i'],whoosh(.4,150,900),.3);h=k['h']
    if not k.get('q'):add(fx,h-.42,whoosh(.4,400,2500),.35)
    add(fx,h,thud(),1.);add(fx,h,noise(.07,500,5000)*np.exp(-T(.07)*45),1.3);add(fx,h+.03,boing(),.35)
    add(fx,h+.62,whoosh(.3,600,5000),.45)
for t,me,*_ in M['MSGS']:
    if me:add(fx,t,pluck(784,.15,18),.3);add(fx,t+.06,pluck(1175,.2,14),.3)
    else:add(fx,t,bell(880,.4),.28);add(fx,t+.09,bell(660,.5),.28)
for a in(2.2,2.4,24.3,24.5):add(fx,a,click(1.2),.45);add(fx,a,pluck(196,.1,30),.4)             # tsk tsk
for a in np.arange(12.6,15,.09):add(fx,a,noise(.08,80,500)*np.exp(-T(.08)*20),.35*rng.random()+.12)  # quake
for d0,d1 in M['DOTS']:
    for a in np.arange(d0,d1-.1,.35):add(fx,a,pluck(330,.08,40),.12)
# boss reveal: chair creak, organ sting, then a tiny sad music box
t=T(.6);add(fx,18.72,np.sin(2*np.pi*np.cumsum(420+90*np.sin(2*np.pi*3*t))/SR)*np.sign(np.sin(2*np.pi*38*t))*.12*env(len(t),.05,.1),1)
t=T(.75);add(mus,19.32,sum(np.sin(2*np.pi*f*h*t)/h for f in(130.8,155.6,185,261.6) for h in(1,2,3))*np.exp(-t*2.2)*env(len(t),.004,.2)/4,.9);add(fx,19.32,thud(),1)
for i,f in enumerate((659,587,523,494,440)):add(mus,20.0+i*.26,bell(f,.7),.16)
for f0,a in((311,17.05),(294,17.05)):t=T(1.2);add(mus,a,np.sin(2*np.pi*f0*t)*(1+.4*np.sin(2*np.pi*9*t))*env(len(t),.4,.1),.09)     # tense
add(fx,17.95,np.sin(2*np.pi*np.cumsum(330-210*np.sin(np.pi*T(.16)/.16))/SR)*env(int(.16*SR),.01,.05),.4)                       # gulp
add(fx,26.77,thud(),1)
for i,f in enumerate((233,220,208)):add(mus,27.35+i*.17,pluck(f,.3,6),.5)                                                     # wah-wah
t=T(.35);add(fx,27.78,np.sin(2*np.pi*np.cumsum(1500-2600*t)/SR)*env(len(t),.01,.1),.12);add(fx,28.2,bell(2100,.25),.25)         # thermometer drops
for i in range(5):add(fx,28.74+i*.19,click(1),.3*.7**i)
for i,(a,fs) in enumerate(((28.75,(392,494)),(28.95,(392,494)),(29.15,(523,659,784)),(29.85,(523,659,784,1047)))):             # ta-da + final button
    t=T(.18 if i<2 else .6);add(mus,a,sum(np.sin(2*np.pi*f*h*t)/h for f in fs for h in(1,2,3,4))*np.exp(-t*(9 if i<2 else 4.5))*env(len(t),.008,.05)/len(fs),.4)
add(fx,29.85,KK,.9);add(fx,29.87,bell(2093,.6),.2)
e=np.convolve(np.abs(voc),np.ones(1500)/1500,'same');mus*=1-.45*np.clip(e*4,0,1)
wet=np.zeros(N)
for dl,g in((.031,.18),(.053,.12)):k=int(dl*SR);wet[k:]+=voc[:-k]*g
mix=np.tanh((voc+wet+.85*mus+fx)*1.05);mix*=.9/np.abs(mix).max();mix[-900:]*=np.linspace(1,0,900)
w=wave.open(D+'/audio.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes());w.close()
