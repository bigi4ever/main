"""Original soundtrack: python3 audio.py <dir with meta.json> -> audio.wav"""
import json,sys,os,wave
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from synth import *
D=sys.argv[1];M=json.load(open(D+'/meta.json'));N=int(M['DUR']*SR);B0=M['BOOM']
voc=np.zeros(N);mus=np.zeros(N);fx=np.zeros(N)
G=dict(corn=.5,hero=.5,kevin=.75,big=.95,mike=.6)
for q in M['NOTES']:
    x=voice(q['f'],q['d'],q['v'],q['who'],q.get('scream'));add(voc,q['t'],x,G[q['who']])
    if q['who']=='corn' and q['v']=='a' or q['who']=='big' and q['f']<440:  # little choir
        for k in(1.26,1.5):add(voc,q['t'],voice(q['f']*k,q['d'],q['v'],'corn'),.2)
def pluck(f,d=.22,b=9):t=T(d);return (np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t)*np.exp(-t*12)+.25*np.sin(8*np.pi*f*t)*np.exp(-t*30))*np.exp(-t*b)*env(len(t),.003,.03)
def bass(f,d=.2):t=T(d);return np.tanh(2*sum(np.sin(2*np.pi*f*h*t)/h for h in(1,2,3)))*np.exp(-t*5)*env(len(t),.004,.03)
def stab(fs):t=T(.13);return sum(np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t) for f in fs)*np.exp(-t*14)*env(len(t),.003,.03)/3
def thud(f=55):t=T(.3);return np.sin(2*np.pi*np.cumsum(f+140*np.exp(-t*40))/SR)*np.exp(-t*13)
def whoosh(d=.25,lo=300,hi=3000):return noise(d,lo,hi)*np.sin(np.pi*T(d)/d)**2*2
def bell(f,d=.6):t=T(d);return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*9))*np.exp(-t*6)*env(len(t),.002,.05)
KK,SN,HT=kick(),snap(),hat()
CH=[(65.4,(262,330,392)),(87.3,(262,349,440)),(73.4,(294,349,440)),(98,(294,392,494))]
def groove(a,b,full=0,c=0):
    for i in range(int(round((b-a)*4))):
        t=a+i*.25;f,ch=CH[(c+i//8)%4]
        if i%2==0:add(mus,t,KK,.9)
        if i%4==2:add(mus,t,SN,.5)
        add(mus,t,HT,.16 if i%2 else .08);add(mus,t,bass(f*(2 if i%4==3 else 1.5 if i%8==6 else 1)),.34)
        if i%2:add(mus,t,stab(ch),.32)
        if full:add(mus,t+.125,HT,.1);add(mus,t,pluck([784,659,784,1047,988,784,659,587][i%8],.12,14),.2)
def roll(a,b):                              # drum roll under every attempt
    x=a
    while x<b:q=(x-a)/(b-a);add(mus,x,SN,.1+.3*q);x+=.0625
def strain(a,b,f0,g):                       # hero squeezing: rising creak
    t=T(b-a);q=t/(b-a);p=f0*(1+1.1*q)*(1+.05*np.sin(2*np.pi*17*t));ph=2*np.pi*np.cumsum(p)/SR
    x=sum(np.sin(h*ph)/h for h in range(1,9))*(.6+.4*np.sin(2*np.pi*31*t));add(fx,a,band(x,250,3500)*(.25+.75*q)*env(len(t),.03,.01),g)
groove(0,1);groove(2,3,0,1);groove(6.5,7.5,1,2);groove(8.5,9.5,1,3)
for a,b,l in M['TRY'][:4]:roll(a,b);strain(a,b,240,.12*l+.03)
roll(9.5,11.3);strain(9.5,11.3,200,.24)
# cut to Mike: his headphones' music, blissfully unaware; hero still straining far away
for i in range(5):add(mus,11.3+i*.125,bass([65.4,98,87.3,98][i%4],.12),.3);add(mus,11.3+i*.125,HT,.12)
strain(11.3,11.97,420,.05)
def popfx(t0,g=1):add(fx,t0,noise(.03,600,7000)*np.exp(-T(.03)*150),2*g);add(fx,t0,thud(90),.8*g);x=T(.12);add(fx,t0+.01,np.sin(2*np.pi*np.cumsum(500+900*x/.12)/SR)*np.exp(-x*22),.35*g)
for c in M['CORN']:popfx(c[3])
for x in(24,24.5,26,26.5):popfx(x,.8)
for x in(1.5,3.55):add(fx,x,pluck(1400,.08,40),.3)
x=T(.45);add(fx,8.25,band(rng.normal(size=len(x)),500,2500)*np.exp(-x*8)*(1+.8*np.sin(2*np.pi*38*x)),.7)    # pfft
# door
def scratch():
    t=T(.34);f=500+2600*np.abs(np.sin(2*np.pi*4.2*t))*np.exp(-t*3);return (np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*.25+noise(.34,800,6000)*.8)*env(len(t),.003,.12)
add(fx,4,scratch(),.55);add(fx,4,whoosh(.3),.5);add(fx,6.1,whoosh(.3),.4);add(fx,6.37,thud(),.9);add(fx,13.3,whoosh(.3),.5);add(fx,13.3,thud(80),.5)
# STOP
add(fx,11.96,noise(.03,800,6000)*np.exp(-T(.03)*150),2);add(fx,11.96,thud(45),1)
for a in(12,12.3,12.9):t=T(.17);add(fx,a,(np.sin(2*np.pi*1980*t)+.3*np.sign(np.sin(2*np.pi*1980*t)))*env(len(t),.003,.01),.32)
t=T(.5);add(mus,12.32,np.sin(2*np.pi*np.cumsum(300-160*t/.5)/SR)*np.exp(-t*3),.25)                               # sagging hopes
# couch: lazy movie-night tune, one instrument drops out per handful
P=[262,330,392,330,349,440,392,330]
for i in range(15):
    x=14.35+i*.25
    if x>17.9:break
    add(mus,x,pluck(P[i%8],.3,7),.3*(1-.18*((x-14)//1)))
    if i%2==0:add(mus,x,bass([65.4,87.3,98][(i//4)%3],.22),.25)
for a in M['GRABS']:
    for k in range(5):add(fx,a+.22+k*.02,noise(.04,900,6000)*np.exp(-T(.04)*70),.45)
    for k in range(3):add(fx,a+.55+k*.15,noise(.1,400,4200)*np.exp(-T(.1)*26)*(.55+.45*np.sin(2*np.pi*33*T(.1))),.8)
for i,f in enumerate((392,370,349,330)):t=T(.45);add(mus,18.05+i*.3,np.sin(2*np.pi*f*t+.5*np.sin(2*np.pi*6*t))*env(len(t),.08,.15),.16)   # lonely violin
x=T(.3);add(fx,19.62,np.sin(2*np.pi*np.cumsum(300+1100*(x/.3)**2)/SR)*env(len(x),.01,.1),.25)
add(fx,20.42,thud(70),.5);x=T(.16);add(fx,20.95,np.sin(2*np.pi*np.cumsum(330-210*np.sin(np.pi*x/.16))/SR)*env(len(x),.01,.05),.45)      # gulp
strain(21.4,B0-.02,150,.34);roll(21.6,B0-.05)
t=T(B0-21.4);add(fx,21.4,np.sin(2*np.pi*np.cumsum(36+30*t/2)/SR)*(t/2.1)**2*(1+.5*np.sin(2*np.pi*14*t)),.7)                               # rumble
# THE pop
t=T(.9);add(fx,B0,noise(.9,50,5000)*np.exp(-t*6),3);add(fx,B0,thud(32),1.6);add(fx,B0+.02,bell(1047,.8),.3)
for i in range(16):add(fx,B0+.1+rng.random()*1.2,pluck(500+900*rng.random(),.06,45),.2)
groove(24,28,1,0)
add(mus,28,stab((262,330,392,523)),.6);add(mus,28,KK,.9)
add(fx,28.55,noise(.1,900,6000)*np.exp(-T(.1)*30),.9)                                                             # plucks a piece
for k in range(5):add(fx,29+k*.2,noise(.1,400,4200)*np.exp(-T(.1)*26)*(.55+.45*np.sin(2*np.pi*33*T(.1))),.75)
a=M['STAMP'] if 'STAMP' in M else 30
add(fx,a+.1,thud(38),1.6);add(fx,a+.1,noise(.08,200,3000)*np.exp(-T(.08)*40),1.6)
for f in(131,196,262,330):add(mus,a+.1,pluck(f,.9,3.5),.3)
t=T(M['DUR']);h=(np.sin(2*np.pi*100*t)+.5*np.sin(2*np.pi*200*t))*.022;h[(t<4)|((t>6.5)&(t<9.5))|(t>=12)]=0;fx+=h[:N]   # microwave hum dies with the STOP
e=np.convolve(np.abs(voc),np.ones(1500)/1500,'same');mus*=1-.45*np.clip(e*4,0,1)
wet=np.zeros(N)
for dl,g in((.031,.2),(.053,.13)):k=int(dl*SR);wet[k:]+=voc[:-k]*g
mix=np.tanh((voc+wet+.8*mus+fx)*1.05);mix*=.9/np.abs(mix).max();mix[-900:]*=np.linspace(1,0,900)
w=wave.open(D+'/audio.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes());w.close()
