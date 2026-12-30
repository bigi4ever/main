"""Original soundtrack: python3 audio.py <dir with meta.json> -> audio.wav"""
import json,sys,os,wave
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from synth import *
D=sys.argv[1];M=json.load(open(D+'/meta.json'));N=int(M['DUR']*SR)
voc=np.zeros(N);mus=np.zeros(N);fx=np.zeros(N)
G=dict(bread=.5,pip=.5,burt=.75,kevin=.75,toast=.95)
for q in M['NOTES']:add(voc,q['t'],voice(q['f'],q['d'],q['v'],q['who'],q.get('scream')),G[q['who']])
def pluck(f,d=.22,b=9):t=T(d);return (np.sin(2*np.pi*f*t)+.5*np.sin(4*np.pi*f*t)*np.exp(-t*12)+.25*np.sin(8*np.pi*f*t)*np.exp(-t*30))*np.exp(-t*b)*env(len(t),.003,.03)
def whoosh(d=.25,lo=300,hi=3000):return noise(d,lo,hi)*np.sin(np.pi*T(d)/d)**2*2
def tick(hi):t=T(.04);return (np.sin(2*np.pi*(2300 if hi else 1700)*t)+.6*noise(.04,1500,7000))*np.exp(-t*130)
def bell(f,d=.6):t=T(d);return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*9))*np.exp(-t*6)*env(len(t),.002,.05)
def thud(f=55):t=T(.3);return np.sin(2*np.pi*np.cumsum(f+140*np.exp(-t*40))/SR)*np.exp(-t*13)
def sproing():t=T(.6);return np.sin(2*np.pi*np.cumsum(240+260*t+130*np.sin(2*np.pi*(22-16*t)*t))/SR)*np.exp(-t*6)
def pad(fs,d,a=.3,r=.05):
    t=T(d);x=np.zeros(len(t))
    for f in fs:
        for det in(.996,1,1.005):
            ph=2*np.pi*f*det*t+.25*np.sin(2*np.pi*5.2*t)
            x+=np.sin(ph)+.45*np.sin(2*ph)+.3*np.sin(3*ph)
    return x/len(fs)/4*env(len(t),a,r)
KK,SN,HT=kick(),snap(),hat()
# tick-tock of Pip's stopwatch is the whole rhythm section until the golden moment
for a,b,sp in((1.0,3.3,.25),(5.5,6.1,.25),(8.1,11,.25),(11,12,.125),(27.6,30,.25)):
    for i,x in enumerate(np.arange(a,b-.01,sp)):add(fx,x,tick(i%2==0),.3+.2*(x>8)*(x<12))
# lazy sauna bossa under the tanning
def bossa(a,b,k=1):
    B=[65.4,98,87.3,98];C=[(330,392,494),(349,440,523)]
    for i in range(int(round((b-a)/.25))):
        x=a+i*.25
        if i%4 in(0,3):add(mus,x,pluck(B[(i//4)%4]*k,.35,6),.6)
        if i%8 in(1,4,6):
            for f in C[(i//8)%2]:add(mus,x,pluck(f*k,.3,8),.15)
        add(mus,x,HT,.1)
bossa(1,3.25);bossa(9,12,1.06)
# heavenly choir, cut dead the instant it burns
add(mus,12,pad((261.6,329.6,392,523.2),1.2,.12,.1),1.25);add(mus,13.1,pad((293.7,349.2,440,587.3),.8,.08,.1),1.25);add(mus,13.8,pad((329.6,392,523.2,659.3),.8,.08,.004),1.45)
for i,f in enumerate((1047,1319,1568,2093,2637)):add(fx,12+i*.07,bell(f,.7),.12)
for i in range(7):add(fx,12.6+i*.28,bell(2093+(i*397)%1400,.4),.05)
x=T(.72);add(fx,.03,np.sin(2*np.pi*np.cumsum(1250-1100*(x/.72)**1.3)/SR)*env(len(x),.02,.05),.3)   # slide whistle: slice comes down
for i,f in enumerate((262,330,392)):add(mus,.02+i*.12,pluck(f,.25,8),.4)
# burn: whoomp, crackle, silence
x=T(.5);add(fx,14.6,noise(.5,60,900)*np.exp(-x*7),2.2);add(fx,14.6,thud(38),1)
for i in range(16):add(fx,14.75+rng.random()*1.0,noise(.015,1500,8000),.35*rng.random())
# panic paint: double-time polka + squelchy rollers
for i in range(20):
    x=16+i*.125
    if i%2==0:add(mus,x,pluck([98,146.8,130.8,146.8][(i//2)%4],.12,12),.6);add(mus,x,KK,.45)
    else:
        for f in(392,494,587):add(mus,x,pluck(f,.09,20),.2)
        add(mus,x,SN,.22)
    add(mus,x,pluck([784,740,784,880,988,880,784,740][i%8],.1,16),.24)
for i in range(13):x=T(.15);add(fx,16.05+i*.185,noise(.15,250,1500)*np.sin(np.pi*x/.15)*(1+.7*np.sin(2*np.pi*45*x)),.8)
add(fx,18.6,whoosh(.25,500,2500),.3);add(fx,18.6,bell(1568,.4),.2)
# pops, landings
for p in M['POPS']:add(fx,p-.03,noise(.02,1500,9000)*np.exp(-T(.02)*200),1.5);add(fx,p,sproing(),.5);add(fx,p,thud(),.7);add(fx,p+.02,bell(1760,.5),.3);add(fx,p+.05,whoosh(.3),.5)
for l in M['LANDS']:
    big=l>24 and l<25;add(fx,l,thud(38 if big else 60),1.1 if big else .6);add(fx,l,noise(.05,300,2500)*np.exp(-T(.05)*60),.8);add(fx,l+.03,sproing(),.12)
for a in(4.35,7.18):add(fx,a+.05,whoosh(.2,200,1500),.5);add(fx,a+.25,noise(.05,800,5000)*np.exp(-T(.05)*60),1.2);add(fx,a+.25,thud(70),.6) # pushed down
add(fx,23.62,noise(.05,800,5000)*np.exp(-T(.05)*60),1.2);add(fx,23.62,thud(70),.8)
for i,f in enumerate((784,988,1175,1568)):add(mus,19.85+i*.07,bell(f,.6),.17)                       # "finally!"
for k in range(18):add(fx,20.8+k*.016+rng.random()*.02,noise(.035,700,7500)*np.exp(-T(.035)*70),1.5*np.exp(-k*.12))
for c in np.arange(20.97,22.1,.28):add(fx,c,noise(.13,350,3800)*np.exp(-T(.13)*22)*(.55+.45*np.sin(2*np.pi*31*T(.13))),.8*(1-(c-20.97)*.45))
for i in range(9):add(fx,22.55+i*.03,noise(.1,200,1400)*np.exp(-T(.1)*12),.35)                       # puff of smoke
# the burnt one returns: low drone, slow western twang
add(mus,24.35,pad((55,82.4,110),2.6,.05,.5),.8)
for a,f in((24.9,146.8),(25.3,138.6),(25.7,146.8),(27.0,110)):add(mus,a,pluck(f,.7,4),.5)
add(fx,26.0,noise(.05,400,3000)*np.exp(-T(.05)*50),1);add(fx,26.0,bell(520,.25),.3)                  # hat on
add(mus,27.3,pluck(523,.3,7),.3);add(mus,27.45,pluck(659,.3,7),.3)                                   # cheerful newcomer
add(mus,28.9,pad((55,77.8,110,155.6),1.35,.02,.5),1);add(fx,28.9,thud(38),1)
add(fx,30.05,bell(1760,.5),.45);add(fx,30.05,KK,.8)                                                  # final ding
x=T(M['DUR']);h=(np.sin(2*np.pi*100*x)+.5*np.sin(2*np.pi*200*x))*.02
for a,b in((0,.75),(3.4,5.4),(6.2,8),(12,16),(18.9,24.3)):h[(x>=a)&(x<b)]=0
fx+=h[:N]
e=np.convolve(np.abs(voc),np.ones(1500)/1500,'same');mus*=1-.45*np.clip(e*4,0,1)
wet=np.zeros(N)
for dl,g in((.027,.22),(.049,.15),(.083,.08)):k=int(dl*SR);wet[k:]+=voc[:-k]*g
mix=np.tanh((voc+wet+.85*mus+fx)*1.05);mix*=.9/np.abs(mix).max();mix[-900:]*=np.linspace(1,0,900)
w=wave.open(D+'/audio.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes());w.close()
