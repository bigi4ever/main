"""Soundtrack from real recordings (../sfx, all CC0) and a sampled orchestra (fluidsynth + FluidR3_GM).
python3 audio.py <dir with meta.json> -> audio.wav (stereo)"""
import json,sys,os,wave,struct,subprocess
import numpy as np
D=sys.argv[1];M=json.load(open(D+'/meta.json'));SR=44100;N=int(M['DUR']*SR);HERE=os.path.dirname(os.path.abspath(__file__))
fx=np.zeros((N,2));rv=np.zeros((N,2));rng=np.random.default_rng(3);LOG=[]
def load(n):
    w=wave.open(f'{HERE}/../sfx/{n}.wav');x=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768.;x=x/(np.abs(x).max()+1e-9)
    e=np.sqrt(np.convolve(x*x,np.ones(441)/441,'same'));i=max(0,int(np.argmax(e>.12*e.max()))-300);return x[i:]   # start on the sound itself, so hits land on the frame
def play(n,t,g=.6,rate=1.,pan=0.,dur=None,rev=.12,lp=None,fade=.05):
    x=load(n)
    if rate!=1:x=np.interp(np.arange(0,len(x)-1,rate),np.arange(len(x)),x)
    if dur:x=x[:int(dur*SR)].copy();k=min(len(x),int(fade*SR));x[-k:]*=np.linspace(1,0,k)
    if lp:F=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);x=np.fft.irfft(F/(1+(f/lp)**4),len(x))
    # level by loudness of the loud part, not by peak, so clicks and voices sit together
    e=np.sqrt(np.convolve(x*x,np.ones(2205)/2205,'same')).max();x=x*(g*.32/max(e,.05))
    i=int(t*SR);k=min(len(x),N-i)
    if k<=0:return
    s=np.stack([x[:k]*np.sqrt((1-pan)/2),x[:k]*np.sqrt((1+pan)/2)],1)*1.414;fx[i:i+k]+=s;rv[i:i+k]+=s*rev
# ---------------------------------------------------------------- foley
BIG=dict(rev=.45)
L,Rr=-.55,.55
play('mmm',.3,.5,1.06)                                                   # mmm...
play('chair',1.32,.35,1.3,L);play('meow',1.42,.55,1,L);play('fall',1.68,.3,1.5,Rr);play('whine',1.8,.5,1.05,Rr,.8)
play('gasp',2.62,.5);play('pant',2.35,.35,1,Rr,1.0);play('whoosh',2.85,.5,1.25)
play('plate2',3.45,.25,1.3);play('mmm',3.85,.45,1.12,-.2,.7)                # toilet
play('curtain',4.74,.75,.95,Rr,rev=.4);play('pant',4.98,.4,1,Rr,1.2,rev=.35);play('cabinet',5.18,.8,1.1,-.3,rev=.4);play('meow2',5.36,.6,1,-.3,rev=.4);play('gasp2',5.45,.5,1,-.2,rev=.4)
play('wind',6.2,.38,1,0,2.5,rev=.2);play('gust',6.2,.3,1,0,2.4);play('mmm',6.65,.35,1.2,0,.6)                                     # peak
play('fall',7.32,.4,1.2,L);play('meow3',7.42,.45,1.05,L,.8);play('fall',7.62,.4,1.1,Rr);play('bark',7.7,.5,1,Rr);play('gasp',8.15,.45,1.1)
play('bubbles',8.7,.42,1,-.2,2.5);play('bubbles2',8.7,.35,.85,.3,2.4)                                                          # sea (voices muffled)
play('mmm',9.2,.4,.85,0,.8,lp=700);play('whoosh',9.8,.4,.6,L,lp=900);play('meow',9.98,.55,.85,L,lp=1100);play('whoosh',10.1,.4,.65,Rr,lp=900);play('whine2',10.28,.5,.8,Rr,lp=1100);play('gulp2',10.55,.45,.8)
play('sigh',11.3,.45,1,0,rev=.3);play('mmm',11.72,.4,1.1,0,.55,rev=.3)                                                          # moon
for b in(12.2,12.5,12.8):play('bonk',b,.6,.8,rev=.3);play('bonk2',b,.35,.62,rev=.4)
play('thud',13.17,.35,1.3,L);play('meow2',13.27,.45,.95,L,lp=2600);play('thud',13.47,.35,1.3,Rr);play('pant',13.6,.4,1.05,Rr,.6,lp=2600)
play('sob',14.15,.75,1,0,1.5,rev=.3);play('whine2',15.0,.4,1.15,.1);play('plate2',15.05,.3)
play('meow3',15.62,.55,1,.25,.9)
for i,p in enumerate(M['PUSH']):play('plate',p-.03,.6,1.25-.08*i,.4,.3)
play('gasp2',17.32,.55,1,-.3);play('whoosh3',17.4,.55,.8,.5,rev=.4)
play('wind',18.2,.6,1.5,0,2.4,rev=.2);play('gust',18.2,.65,1.3,0,2.4)                                                            # re-entry
play('torch',18.72,.9,.8,0,**BIG);play('torch',19.15,.6,.55,0,**BIG);play('bark2',18.95,.55,1.1,L);play('bark',19.25,.55,1.12,-.2);play('whoosh3',19.05,.6,.9,-.2)
play('whoosh2',20.62,.5,.8)
def crash(t,g=1):play('wood',t,.8*g,1,-.2);play('crash',t,.85*g,1.15,.1,1.9,rev=.3);play('thud',t,.9*g,.9);play('glass',t+.12,.3*g,1,.4,.9)
crash(20.95);play('whoosh3',21.28,.45,1.2);play('gulp',21.6,.95,.9);play('gulp2',21.68,.5,.8);play('burp',22.02,1,1,0,.78,rev=.3,fade=.25)
play('meow3',23.72,.5,.92,-.3,.8);play('sigh',23.05,.4,1,.3,rev=.25)
for i,p in enumerate(M['SHOVE']):play('whoosh2',p-.12,.35,1.5,.1);play('chair',p,.55,1.1,.2)
play('scream2',25.3,.8,1.02,.5,.55,rev=.4);play('scream',25.8,.65,1,0,.5,fade=.03);crash(26.25,.95)
play('hork',26.5,.8,1.1,.4,.4);play('spit',26.78,.6,1,.4);play('splat',26.97,.75,1.1);play('splat2',26.99,.55,.9)
# ---------------------------------------------------------------- score (1 tick = 1 ms)
ev=[]
def prog(ch,p,vol,pan=64,rev=45):ev.extend([(0,bytes([0xC0|ch,p])),(0,bytes([0xB0|ch,7,vol])),(0,bytes([0xB0|ch,10,pan])),(0,bytes([0xB0|ch,91,rev]))])
def note(ch,t,d,k,v=90):
    ks=k if isinstance(k,(list,tuple)) else[k]
    for q in ks:ev.append((int(t*1000),bytes([0x90|ch,q,v])));ev.append((int((t+d)*1000),bytes([0x80|ch,q,0])))
# 0 pizzicato 1 clarinet 2 bassoon 3 low brass 4 timpani 5 accordion 6 marimba 7 harp 8 solo violin 10 whistle 11 nylon guitar 12 tremolo strings 13 choir 14 glockenspiel 15 trumpet mute
for c,p,v,pn in((0,45,112,50),(1,71,88,78),(2,70,104,54),(3,57,112,60),(4,47,118,64),(5,21,78,72),(6,12,110,70),(7,46,104,46),(8,40,96,60),(10,78,82,70),(11,24,110,50),(12,44,96,64),(13,52,92,64),(14,9,84,80),(15,59,96,66)):prog(c,p,v,pn,70 if c in(8,10,13) else 45)
ev.append((0,bytes([0xB9,7,92])))
ST=.17
MEL=[72,76,79,76,81,79,76,74,72,76,79,83,84,79,76,79]
def tune(a,b,key,lead,bass=0,chord=0,drum=True):
    i=0
    while a+i*ST<b-.04:
        t=a+i*ST;sw=.03 if i%2 else 0
        note(lead,t+sw,ST*.85,MEL[i%16]+key,92 if i%4==0 else 78)
        if i%2==0:note(bass,t,.18,[48,55,48,52][(i//2)%4]+key,98)
        else:note(chord,t+sw,.09,[64+key,67+key],62)
        if drum:
            if i%4==0:ev.append((int(t*1000),bytes([0x99,36,64])))
            if i%4==2:ev.append((int(t*1000),bytes([0x99,37,70])))
            ev.append((int((t+sw)*1000),bytes([0x99,42,34 if i%2 else 22])))
        i+=1
def sting(t,n,key=0):
    k=(43 if n==0 else 42)+key;d=.25 if n==0 else .75
    note(3,t,d,[k,k+7,k+12],112);note(4,t,d,k,118);note(12,t,d,[k+24,k+25] if n else [k+24],72)
tune(0,1.3,0,1);sting(1.4,0);sting(1.78,1)
for i,k in enumerate((67,66,65,64,62,60)):note(0,2.85+i*.075,.1,k,86)
tune(3.4,4.7,2,2);sting(4.85,0);sting(5.25,1)
tune(6.2,7.25,4,5,2);sting(7.38,0);sting(7.72,1)
tune(8.7,9.75,5,6,6,7,False);sting(9.95,0);sting(10.25,1);note(14,10.5,.3,91,96)
for i,k in enumerate((48,55,60,64,67,71,74,79)):note(7,11.2+i*.1,1.1,k,74)
note(13,11.25,1.6,[60,67,71],70);sting(13.25,0);sting(13.58,1)
for t,d,k in((14.15,.42,76),(14.57,.42,74),(14.99,.42,72),(15.41,.75,71)):note(8,t,d,k,88);note(12,t,d,[k-12,k-16],38)
for i,p in enumerate(M['PUSH']):note(0,p,.3,[55,54,53][i],112);note(2,p,.25,[43,42,41][i],100)
for i in range(14):note(12,18.2+i*.17,.18,[52+i,55+i,59+i],min(112,58+i*4))
for i in range(28):note(4,18.2+i*.085,.08,43,min(110,40+i*3))
note(15,18.95,.12,79,96);note(15,19.1,.12,79,96);note(15,19.25,.45,84,104);note(4,20.95,.8,36,122);note(3,20.95,.5,[36,43,48],110)
note(0,21.62,.2,48,110);note(14,21.95,.4,84,80)
for i,(k,d) in enumerate(((69,.2),(74,.2),(69,.2),(74,.2),(69,.55))):note(10,22.85+i*.17,d,k,92)   # stand-off whistle
note(11,23.7,.9,[45,52,57,60],96);note(4,23.7,.3,45,90)
for i,p in enumerate(M['SHOVE']):note(0,p,.3,[55,54,53][i],116);note(3,p,.2,[43,42,41][i],96)
note(4,26.25,.8,36,122);note(3,26.25,.45,[36,43,48],108)
for i,k in enumerate((67,71,74,79)):note(1,27.32+i*ST,.15,k,88);note(0,27.32+i*ST,.15,[43,47,50,55][i],90)
ev.sort(key=lambda e:(e[0],e[1][0]&0xF0==0x90))
def vl(n):
    o=[n&127];n>>=7
    while n:o.insert(0,n&127|128);n>>=7
    return bytes(o)
tr=b'\x00\xff\x51\x03'+(1000000).to_bytes(3,'big');last=0
for t,b in ev:tr+=vl(t-last)+b;last=t
tr+=vl(500)+b'\xff\x2f\x00'
open(D+'/score.mid','wb').write(b'MThd'+struct.pack('>IHHH',6,0,1,1000)+b'MTrk'+struct.pack('>I',len(tr))+tr)
subprocess.run(['fluidsynth','-ni','-q','-g','0.7','-r',str(SR),'-F',D+'/score.wav','/usr/share/sounds/sf2/FluidR3_GM.sf2',D+'/score.mid'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
w=wave.open(D+'/score.wav');m=np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,2)/32768.;mus=np.zeros((N,2));k=min(N,len(m));mus[:k]=m[:k]
# ---------------------------------------------------------------- mix: small room reverb on foley, music ducks under it
irn=int(.7*SR);ir=rng.normal(size=(irn,2))*np.exp(-np.arange(irn)/SR*7)[:,None];n2=1<<int(np.ceil(np.log2(N+irn)))
wet=np.stack([np.fft.irfft(np.fft.rfft(rv[:,c],n2)*np.fft.rfft(ir[:,c],n2),n2)[:N] for c in(0,1)],1)*.035
F=fx+wet;e=np.convolve(np.abs(F).max(1),np.ones(2600)/2600,'same');mus*=(1-.5*np.clip(e*3.2,0,1))[:,None]
mus*=.115/np.sqrt((mus**2).mean());F*=1.55
if len(sys.argv)>2:                                                       # per-event audit for people (or programs) that cannot listen
    for a in np.arange(0,M['DUR'],1):
        i,j=int(a*SR),int((a+1)*SR);print(f"{a:4.0f}s music {20*np.log10(np.sqrt((mus[i:j]**2).mean())+1e-6):6.1f} dB  foley {20*np.log10(np.sqrt((F[i:j]**2).mean())+1e-6):6.1f} dB")
mix=np.tanh((F+mus)*1.1);mix*=.9/np.abs(mix).max();mix[-300:]*=np.linspace(1,0,300)[:,None]
w=wave.open(D+'/audio.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes());w.close()
