"""Original soundtrack, fully synthesised from meta.json: python3 audio.py <dir> -> audio.wav"""
import json,sys,wave
import numpy as np
D=sys.argv[1];M=json.load(open(D+'/meta.json'));SR=44100;N=int(M['DUR']*SR);rng=np.random.default_rng(7)
voc=np.zeros(N);mus=np.zeros(N);fx=np.zeros(N)
def add(b,t,x,g=1):
    i=int(t*SR);n=min(len(x),N-i)
    if n>0:b[i:i+n]+=x[:n]*g
T=lambda d:np.arange(int(d*SR))/SR
def env(n,a=.012,r=.06):
    e=np.ones(n);A=int(a*SR);R=int(r*SR);e[:A]=np.linspace(0,1,A);e[-R:]*=np.linspace(1,0,R);return e
def band(x,lo,hi):
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);F*=1/(1+np.exp(-(f-lo)/(lo*.12+1)))/(1+np.exp((f-hi)/(hi*.12)));return np.fft.irfft(F,len(x))
FORM={'o':[(480,90,1),(850,110,.6),(2600,200,.12)],'a':[(800,110,1),(1250,130,.75),(2800,220,.3)],'m':[(230,70,1),(1000,150,.06)]}
SIZE=dict(egg=1.15,cheese=1.05,pickle=.95,kevin=.75,tomato=1.5,gus=1.2)
def voice(f,d,v,who,scream=0):
    t=T(d+.08);n=len(t);k=SIZE[who]
    p=f*(1-.16*np.exp(-t*38))*(1+.022*np.sin(2*np.pi*5.8*t)*np.clip((t-.18)*5,0,1))
    if scream:p*=1+.7*t/d;p*=1+.05*np.sin(2*np.pi*13*t)
    if v=='m':p*=1.12-.25*t/d
    ph=2*np.pi*np.cumsum(p)/SR;x=np.zeros(n)
    for h in range(1,int(7000/f)):
        a=sum(g*np.exp(-.5*((h*f-c*k)/(w*k*1.4))**2) for c,w,g in FORM[v])+.025/h
        x+=a*np.sin(ph*h+h*h*.3)
    x=np.tanh(1.6*x/np.abs(x).max())
    if v=='o':  # "b" onset + "p" stop
        m=int(.02*SR);x[:m]*=np.linspace(.2,1,m)
    return x*env(n)
for q in M['NOTES']:
    g=dict(egg=.5,cheese=.5,pickle=.72,kevin=.85,tomato=.55,gus=.4)[q['who']]
    if 26<q['t']<27:g*=.6
    if q['t']==28:g=.75
    add(voc,q['t'],voice(q['f'],q['d'],q['v'],q['who'],q.get('scream')),g)
    if q['v']=='o':add(voc,q['t']+q['d']+.03,band(rng.normal(size=int(.03*SR)),600,3500)*np.exp(-T(.03)*150),.25)
# --- band: kick / snap / hat / bouncy bass / organ stabs, 120 bpm
def kick():t=T(.28);return np.sin(2*np.pi*np.cumsum(48+130*np.exp(-t*32))/SR)*np.exp(-t*13)
def snap():t=T(.16);return band(rng.normal(size=len(t)),900,6500)*np.exp(-t*30)*2
def hat():t=T(.05);return band(rng.normal(size=len(t)),7000,15000)*np.exp(-t*90)*2
def bass(f,d=.2):t=T(d);return np.tanh(2*sum(np.sin(2*np.pi*f*h*t)/h for h in(1,2,3)))*np.exp(-t*5)*env(len(t),.004,.03)
def stab(fs):t=T(.13);return sum(np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t) for f in fs)*np.exp(-t*14)*env(len(t),.003,.03)/3
KK,SN,HT=kick(),snap(),hat()
CH=[(65.4,(262,330,392)),(73.4,(294,349,440)),(65.4,(262,330,392)),(98,(294,392,494))]
def groove(a,b,full):
    for i in range(int(round((b-a)*4))):
        t=a+i*.25;f,ch=CH[int((t-a)//2)%4 if b-a>2 else 0]
        if i%2==0:add(mus,t,KK,.9)
        if i%4==2:add(mus,t,SN,.5)
        add(mus,t,HT,.16 if i%2 else .08)
        add(mus,t,bass(f*(2 if i%4==3 else 1.5 if i%8==6 else 1)),.34)
        if i%2:add(mus,t,stab(ch),.3 if full else .2)
        if full:add(mus,t+.125,HT,.1)
for a,b in M['PARTY']:groove(a,b,a>=11)
# --- effects
def noise(d,lo,hi):return band(rng.normal(size=int(d*SR)),lo,hi)
def whoosh(up):t=T(.3);x=noise(.3,250,2600)*np.sin(np.pi*t/.3)**2;return x*2 if up else x[::-1]*1.6
def scratch():
    t=T(.34);f=500+2600*np.abs(np.sin(2*np.pi*4.2*t))*np.exp(-t*3);return (np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*.25+noise(.34,800,6000)*.8)*env(len(t),.003,.12)
def thud():t=T(.25);return np.sin(2*np.pi*np.cumsum(60+80*np.exp(-t*40))/SR)*np.exp(-t*16)
def click():return noise(.02,1500,9000)*np.exp(-T(.02)*220)*3
for i,(a,b) in enumerate(M['OPEN']):
    add(fx,a-.02,whoosh(1),.6);add(fx,b,whoosh(0),.5);add(fx,b+.27,thud(),.9)
    add(fx,a,scratch(),.55);add(fx,a+.02,click(),.5)
hum=(np.sin(2*np.pi*100*T(M['DUR']))+.5*np.sin(2*np.pi*200*T(M['DUR'])))*.022   # fridge hum, heard only in the awkward silences
t=T(M['DUR'])
for a,b in M['PARTY']:hum[(t>=a)&(t<b)]=0
fx+=hum[:N]
for a in(13.9,14.25,14.65):add(fx,a+.2,click(),.12)            # awkward blinks
for c in np.arange(9.2,10.6,.22):x=T(.07);add(fx,c,np.sin(2*np.pi*(700+500*x/.07)*x)*env(len(x),.005,.03),.09)  # egg wobble squeaks
x=T(.5)
for a in(21.02,29.65):add(fx,a,np.sin(2*np.pi*np.cumsum(70+25*np.sin(2*np.pi*7*x))/SR)*(1+.6*np.sin(2*np.pi*23*x))*env(len(x),.05,.2),.4)  # tummy
x=T(.35);add(fx,21.95,np.sin(2*np.pi*np.cumsum(300+1400*(x/.35)**2)/SR)*env(len(x),.01,.1),.25)               # yoink
for k in range(16):add(fx,23+rng.random()*.09+k*.018,noise(.035,700,7500)*np.exp(-T(.035)*70),1.5*np.exp(-k*.13))   # CRUNCH
add(fx,23,thud(),.8)
for a in(23.75,):add(fx,a,noise(.05,500,3000)*np.exp(-T(.05)*60),.5)
for f in(523,659,784,1047):x=T(.7);add(fx,26.2,np.sin(2*np.pi*f*x)*np.exp(-x*5),.12)                         # cheer sparkle
add(fx,26.2,KK,.9);add(fx,26.5,KK,.9);add(fx,26.5,SN,.5);add(fx,26.75,SN,.5)
for c in np.arange(29.1,30.1,.285):add(fx,c,noise(.13,350,3800)*np.exp(-T(.13)*22)*(.55+.45*np.sin(2*np.pi*31*T(.13))),.8)   # crunchy chewing
x=T(.16);add(fx,30.1,np.sin(2*np.pi*np.cumsum(330-210*np.sin(np.pi*x/.16))/SR)*env(len(x),.01,.05),.4)   # gulp
add(fx,31.42,click(),.5)
# duck band under voices, light slap echo, limit
e=np.convolve(np.abs(voc),np.ones(1500)/1500,'same');mus*=1-.45*np.clip(e*4,0,1)
wet=np.zeros(N)
for dl,g in((.031,.2),(.053,.14),(.089,.08)):k=int(dl*SR);wet[k:]+=voc[:-k]*g
mix=voc+wet+.75*mus+fx;mix=np.tanh(mix*1.05);mix*=.9/np.abs(mix).max();mix[-200:]*=np.linspace(1,0,200)
w=wave.open(D+'/audio.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes());w.close()
