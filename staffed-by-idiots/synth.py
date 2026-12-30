"""Shared synth kit for Staffed By Idiots episodes (from ep01)."""
import numpy as np
SR=44100;rng=np.random.default_rng(7)
T=lambda d:np.arange(int(d*SR))/SR
def env(n,a=.012,r=.06):
    e=np.ones(n);A=int(a*SR);R=int(r*SR);e[:A]=np.linspace(0,1,A);e[-R:]*=np.linspace(1,0,R);return e
def band(x,lo,hi):
    F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);F*=1/(1+np.exp(-(f-lo)/(lo*.12+1)))/(1+np.exp((f-hi)/(hi*.12)));return np.fft.irfft(F,len(x))
FORM={'o':[(480,90,1),(850,110,.6),(2600,200,.12)],'a':[(800,110,1),(1250,130,.75),(2800,220,.3)],'m':[(230,70,1),(1000,150,.06)]}
SIZE=dict(egg=1.15,cheese=1.05,pickle=.95,kevin=.75,tomato=1.5,gus=1.2,otto=1.3,duck=1.0,pip=1.5,burt=.8,bread=1.15,toast=.72,corn=1.4,hero=1.25,big=.95,mike=1.05)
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
def kick():t=T(.28);return np.sin(2*np.pi*np.cumsum(48+130*np.exp(-t*32))/SR)*np.exp(-t*13)
def snap():t=T(.16);return band(rng.normal(size=len(t)),900,6500)*np.exp(-t*30)*2
def hat():t=T(.05);return band(rng.normal(size=len(t)),7000,15000)*np.exp(-t*90)*2
def bass(f,d=.2):t=T(d);return np.tanh(2*sum(np.sin(2*np.pi*f*h*t)/h for h in(1,2,3)))*np.exp(-t*5)*env(len(t),.004,.03)
def stab(fs):t=T(.13);return sum(np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t) for f in fs)*np.exp(-t*14)*env(len(t),.003,.03)/3
KK,SN,HT=kick(),snap(),hat()
def noise(d,lo,hi):return band(rng.normal(size=int(d*SR)),lo,hi)
def whoosh(up):t=T(.3);x=noise(.3,250,2600)*np.sin(np.pi*t/.3)**2;return x*2 if up else x[::-1]*1.6
def scratch():
    t=T(.34);f=500+2600*np.abs(np.sin(2*np.pi*4.2*t))*np.exp(-t*3);return (np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*.25+noise(.34,800,6000)*.8)*env(len(t),.003,.12)
def thud():t=T(.25);return np.sin(2*np.pi*np.cumsum(60+80*np.exp(-t*40))/SR)*np.exp(-t*16)
def click():return noise(.02,1500,9000)*np.exp(-T(.02)*220)*3
def add(b,t,x,g=1):
    i=int(t*SR);n=min(len(x),len(b)-i)
    if n>0:b[i:i+n]+=x[:n]*g
