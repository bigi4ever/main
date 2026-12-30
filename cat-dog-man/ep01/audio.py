"""Original soundtrack: python3 audio.py <dir with meta.json> -> audio.wav"""
import json,sys,os,wave
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','staffed-by-idiots'))
import synth
from synth import *
synth.SIZE.update(man=.92,dog=1.05,burp=.6)
D=sys.argv[1];M=json.load(open(D+'/meta.json'));N=int(M['DUR']*SR)
voc=np.zeros(N);mus=np.zeros(N);fx=np.zeros(N)
def fall(f0,f1,d,g=.3):t=T(d);return np.sin(2*np.pi*np.cumsum(f0+(f1-f0)*(t/d)**.8)/SR)*env(len(t),.02,.05)*g
def yell(d,f,who):
    x=voice(f,d,'a',who,1);return x
for q in M['NOTES']:
    if q['who']=='burp':
        t=T(.55);x=sum(np.sin(2*np.pi*np.cumsum(68-14*t/.55+5*np.sin(2*np.pi*19*t))/SR*h)*np.exp(-.5*((h*68-420)/260)**2) for h in range(1,22));add(voc,q['t'],np.tanh(x*1.5)*(.6+.4*np.sin(2*np.pi*24*t))*env(len(t),.03,.12),.8);continue
    big=q['t'] in(18.95,25.35,25.8)
    add(voc,q['t'],voice(q['f'],q['d'],q['v'],q['who'],big),.75 if q['who']=='man' else .5)
def meow(f,d):                                      # vowel glide ee-ah-oo
    t=T(d);p=f*(1+.35*np.sin(np.pi*np.clip(t/d*1.1,0,1)))*(1+.015*np.sin(2*np.pi*7*t));ph=2*np.pi*np.cumsum(p)/SR;x=np.zeros(len(t));F=700+900*np.sin(np.pi*t/d)
    for h in range(1,14):x+=np.sin(ph*h)*(np.exp(-.5*((h*p-F)/330)**2)+.25*np.exp(-.5*((h*p-2700)/400)**2)+.04)
    return np.tanh(1.4*x/np.abs(x).max())*env(len(t),.05,.12)
def pluck(f,d=.22,b=9):t=T(d);return (np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t)*np.exp(-t*12)+.25*np.sin(8*np.pi*f*t)*np.exp(-t*30))*np.exp(-t*b)*env(len(t),.003,.03)
def thud(f=55):t=T(.3);return np.sin(2*np.pi*np.cumsum(f+140*np.exp(-t*40))/SR)*np.exp(-t*13)
def whoosh(d=.25,lo=300,hi=3000):return noise(d,lo,hi)*np.sin(np.pi*T(d)/d)**2*2
def bell(f,d=.6):t=T(d);return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*9))*np.exp(-t*6)*env(len(t),.002,.05)
def boing(f=240):t=T(.45);return np.sin(2*np.pi*np.cumsum(f+260*t+110*np.sin(2*np.pi*(20-16*t)*t))/SR)*np.exp(-t*7)
def brass(fs,d):t=T(d);return sum(np.sin(2*np.pi*f*h*t+.1*np.sin(2*np.pi*5.5*t))/h for f in fs for h in range(1,6))*env(len(t),.015,.08)/len(fs)*.6
KK,SN,HT=kick(),snap(),hat()
# Happy lunch tune; a new key and colour in every place. It stops dead when he is being watched.
MEL=[523,659,784,659,880,784,659,587]
def tune(a,b,k=1,wet=0):
    i=0
    while a+i*.17<b-.02:
        t=a+i*.17
        add(mus,t,pluck(MEL[i%8]*k,.25,8),.3)
        if i%2==0:add(mus,t,pluck([131,196][(i//2)%2]*k,.25,7),.55);add(mus,t,KK,.3)
        else:add(mus,t,HT,.14);add(mus,t,pluck(392*k,.1,18),.12);add(mus,t,pluck(330*k,.1,18),.12)
        i+=1
def sting(t,n):  # dun ... DUN
    f=[98,92.5][n];add(mus,t,brass((f,f*1.5,f*2),.28 if n==0 else .55),.55 if n==0 else .75);add(fx,t,thud(48),.7)
def pops(t,hi):add(fx,t-.03,whoosh(.2,400,2500),.4);add(fx,t+.05,boing(330 if hi else 220),.25)
tune(0,1.3);pops(1.3,1);sting(1.4,0);pops(1.65,0);sting(1.78,1);add(fx,2.75,fall(700,160,.6,.3))
tune(3.4,4.7,1.122);add(fx,4.75,whoosh(.25,1500,7000),.8);sting(4.85,0);add(fx,5.2,noise(.03,800,5000)*np.exp(-T(.03)*120),1.4);sting(5.25,1)
tune(6.2,7.25,1.26);pops(7.3,1);sting(7.38,0);pops(7.6,0);sting(7.72,1)
tune(8.7,9.75,1.335);pops(9.85,1);sting(9.95,0);pops(10.12,0);sting(10.25,1);add(fx,10.5,pluck(1319,.3,8),.4)
# wind, bubbles
x=T(2.5);add(fx,6.2,noise(2.5,300,900)*(.6+.4*np.sin(2*np.pi*.9*x))*env(len(x),.2,.1),.35)
for i in range(16):t0=8.75+i*.15;x=T(.07);add(fx,t0,np.sin(2*np.pi*np.cumsum(380+rng.random()*300+900*x/.07)/SR)*env(len(x),.005,.03),.12)
# moon: lonely space pad, then bonk bonk bonk
def pad(fs,d):t=T(d);return sum(np.sin(2*np.pi*f*k*t) for f in fs for k in(.997,1.004))*env(len(t),.25,.3)/len(fs)/2
add(mus,11.2,pad((262,392,494,587),2),.3)
for b in(12.2,12.5,12.8):add(fx,b,bell(620,.35),.6);add(fx,b,thud(150),.7)
pops(13.15,1);sting(13.25,0);pops(13.45,0);sting(13.58,1)
for i,f in enumerate((392,370,349,330,311)):t=T(.42);add(mus,14.15+i*.36,np.sin(2*np.pi*f*t+.6*np.sin(2*np.pi*6*t))*env(len(t),.06,.12),.22)
for i in range(4):x=T(.1);add(fx,15.0+i*.17,np.sin(2*np.pi*np.cumsum(700+700*x/.1)/SR)*env(len(x),.01,.04),.13)     # excited dog
add(voc,15.68,meow(430,.34),.5)
for i,p in enumerate(M['PUSH']):add(fx,p,noise(.1,250,1800)*np.exp(-T(.1)*22),.9);add(mus,p,pluck([196,185,175][i],.35,6),.6)
add(fx,17.4,fall(1500,500,.8,.28))
# the fall
x=T(2.4);add(fx,18.2,noise(2.4,150,1800)*(x/2.4)**1.2*env(len(x),.05,.03),1.5)
add(fx,18.75,noise(.6,80,1200)*np.exp(-T(.6)*5),1.6);add(fx,18.2,fall(1300,260,2.35,.2))
def crash(t):
    add(fx,t,thud(38),1.5);add(fx,t,noise(.5,120,5000)*np.exp(-T(.5)*9),2)
    for i in range(7):add(fx,t+.12+rng.random()*.6,noise(.03,700,5000)*np.exp(-T(.03)*90),.6)
add(fx,20.62,fall(900,300,.32,.25));crash(20.95)
add(fx,21.3,fall(1400,700,.3,.2));x=T(.18);add(fx,21.62,np.sin(2*np.pi*np.cumsum(420-290*np.sin(np.pi*x/.18))/SR)*env(len(x),.01,.05),.9);add(fx,21.62,thud(80),.8)
# stare-down
x=T(1.1)
for i in range(3):add(mus,22.95+i*.42,pluck([220,208,220][i],.4,5),.35);add(fx,22.95+i*.42,noise(.02,2000,8000)*np.exp(-T(.02)*200),.5)
add(voc,23.75,meow(390,.3),.42)
for i,p in enumerate(M['SHOVE']):add(fx,p,noise(.1,250,1800)*np.exp(-T(.1)*22),1);add(mus,p,pluck([196,185,175][i],.35,6),.7)
add(fx,25.8,fall(900,300,.42,.2));crash(26.25)
# regurgitated: hork, ptoo, plop
for i in range(2):x=T(.09);add(fx,26.55+i*.11,noise(.09,150,900)*np.sin(np.pi*x/.09)*(1+np.sin(2*np.pi*40*x)),1.1)
add(fx,26.76,whoosh(.18,500,3500),.7);add(fx,26.97,noise(.12,200,1600)*np.exp(-T(.12)*25)*(1+.8*np.sin(2*np.pi*55*T(.12))),1.4);add(fx,26.97,thud(75),.6)
for i,f in enumerate((392,494,587,784)):add(mus,27.32+i*.17,pluck(f,.3,7),.32)      # pickup straight back into the tune
e=np.convolve(np.abs(voc),np.ones(1500)/1500,'same');mus*=1-.4*np.clip(e*4,0,1)
wet=np.zeros(N)
for dl,g in((.029,.18),(.051,.12)):k=int(dl*SR);wet[k:]+=voc[:-k]*g
mix=np.tanh((voc+wet+.85*mus+fx)*1.05);mix*=.9/np.abs(mix).max();mix[-300:]*=np.linspace(1,0,300)
w=wave.open(D+'/audio.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes());w.close()
