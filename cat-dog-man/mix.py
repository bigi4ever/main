"""Sound engine: places CC0 recordings from sfx/ and renders a sampled score with fluidsynth. Used as: from mix import *"""
import json,sys,os,wave,struct,subprocess
import numpy as np
D=sys.argv[1];M=json.load(open(D+'/meta.json'));SR=44100;N=int(M['DUR']*SR);HERE=os.path.dirname(os.path.abspath(__file__))
fx=np.zeros((N,2));rv=np.zeros((N,2));rng=np.random.default_rng(3);LOG=[]
def load(n):
    w=wave.open(f'{HERE}/sfx/{n}.wav');x=np.frombuffer(w.readframes(w.getnframes()),'<i2')/32768.;x=x/(np.abs(x).max()+1e-9)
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
ev=[]
def prog(ch,p,vol,pan=64,rev=45):ev.extend([(0,bytes([0xC0|ch,p])),(0,bytes([0xB0|ch,7,vol])),(0,bytes([0xB0|ch,10,pan])),(0,bytes([0xB0|ch,91,rev]))])
def note(ch,t,d,k,v=90):
    ks=k if isinstance(k,(list,tuple)) else[k]
    for q in ks:ev.append((int(t*1000),bytes([0x90|ch,q,v])));ev.append((int((t+d)*1000),bytes([0x80|ch,q,0])))
def finish(music=.115,foley=1.55):
    global fx,rv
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
    mus*=music/np.sqrt((mus**2).mean());F*=foley
    if len(sys.argv)>2:                                                       # per-event audit for people (or programs) that cannot listen
        for a in np.arange(0,M['DUR'],1):
            i,j=int(a*SR),int((a+1)*SR);print(f"{a:4.0f}s music {20*np.log10(np.sqrt((mus[i:j]**2).mean())+1e-6):6.1f} dB  foley {20*np.log10(np.sqrt((F[i:j]**2).mean())+1e-6):6.1f} dB")
    mix=np.tanh((F+mus)*1.1);mix*=.9/np.abs(mix).max();mix[-300:]*=np.linspace(1,0,300)[:,None]
    w=wave.open(D+'/audio.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes());w.close()
