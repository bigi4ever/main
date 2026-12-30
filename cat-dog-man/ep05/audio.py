"""python3 audio.py <dir with meta.json> -> audio.wav. Recordings: ../sfx. Tunes, both public domain: Petzold (Minuet in G), Strauss (Also sprach Zarathustra, 1896)."""
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from mix import *
L,Rr=-.5,.5;F=M['F'];SH=M['SHOW'];CD=M['CD'];FL=M['FLY'];C1=M['CAM1'];FX=M['FIX'];H=M['HAM']
for i,f in enumerate(F):
    play('click',f-.02,.7,1);play('flash',f,.75,1,0,1.2)
    for j,b in enumerate(CD[i]):play('ui',b,.42,1 if j<2 else 1.35,0)
    if i<5:play('whoosh2',f+.06,.5,1.1);play('wind_on',f+.35,.3,1.2);play('whoosh2',f+SH[i]-.18,.4,.85)
# 0 settling down, 1 sneeze
play('hmm',.2,.45,1.1);play('door',.9,.4,1.5);play('whoosh',1.12,.4,1.4);play('fall',1.65,.5,1.2);play('sneeze',F[0]-.1,.85,.95);play('hmm',3.75,.4,.85)
play('pant',4.4,.3,1,Rr,.5);play('sniff',5.1,.8,1,.2,.5);play('sniff',F[1]+.12,1,.85,0,1.0);play('sq',F[1]+.35,.3,1)
play('sigh',6.85,.35,1.1,0,.4);play('meow',7.1,.5,.95,L);play('whirr',7.6,.45,.9,-.2);play('meow2',F[2]+.2,.5,.8,0);play('gasp',F[2]+.5,.35,1.1)
play('pop',9.35,.6,1.2);play('sq',9.42,.3,1.2);play('step',10.3,.4,1,Rr);play('step',10.45,.4,1.1,Rr);play('step',10.58,.5,1.2,Rr)
play('leaves',F[3]-.05,.6,1.4,Rr,.7);play('splat',F[3]+.05,.5,1.2,Rr);play('meow3',F[3]-.05,.75,1.5,-.1,.6);play('scream2',F[3]+.08,.6,1.15,0,.6)
play('rub',12.0,.4,1);play('gulp',12.62,.5,1)
t=FL
while t<F[4]-.1:
    p=.6*(1-min(1,(t-FL)/.75));play('buzz',t,.24 if t<FL+.75 else .15,1.0 if t<FL+.75 else .85,p,min(.9,F[4]-t),rev=.05,fade=.08);t+=.8
t=F[4];play('boom',t,.7,1.2,0,1.0,fade=.5);play('crash',t,.75,1.1,0,1.5);play('glass',t+.1,.45);play('metal',t+.05,.5,.9,Rr);play('bark',t,.6,1.1,Rr);play('meow3',t+.05,.6,1.4,L,.6);play('scream',t+.1,.65,1.1,0,.8);play('buzz',t+1.1,.3,1,0,.55)
play('sob',16.3,.65,1.05,0,1.7);play('sniffle',18.35,.4,1,0);play('sob',20.0,.35,1.1,0,.6)
# the professionals take over
play('whirr',17.45,.45,1,L);play('whoosh2',C1,.4,1,L);play('fall',C1+.3,.4,1.1);play('chair',FX,.65,.8,-.2);play('wind_on',FX+.02,.45,1);play('door',18.8,.45,1.6);play('whoosh2',19.05,.4,1.2,L);play('fall',19.35,.35,1.3,L);play('whine2',18.95,.25,1.3,Rr)
play('aww',21.7,.35,1,0,1.5)
for h in H:play('nail',h,.7,.9,-.05);play('chair',h,.45,.8)
play('whirr',24.35,.4,1,L);play('sniffle',24.8,.4,1);play('chair',25.25,.2,1.6);play('hmm',25.75,.45,1.15);play('whoosh',26.18,.45,1.2);play('fall',26.8,.45,1);play('pant',27.2,.3,1,Rr,.6)
# ---- score. 0 harpsichord 1 pizzicato 2 strings 3 low brass 4 timpani 5 trumpet 6 violin 7 bassoon 8 organ 10 flute 11 tremolo 12 glockenspiel
for c,p,v in((0,6,112),(1,45,104),(2,48,96),(3,57,112),(4,47,118),(5,56,108),(6,40,96),(7,70,96),(8,19,84),(10,73,84),(11,44,92),(12,9,92)):prog(c,p,v,64,60)
MIN=[(74,1),(67,.5),(69,.5),(71,.5),(72,.5),(74,1),(67,1),(67,1),(76,1),(72,.5),(74,.5),(76,.5),(78,.5),(79,1),(67,1),(67,1),(72,1),(74,.5),(72,.5),(71,.5),(69,.5),(71,1),(72,.5),(71,.5),(69,.5),(67,.5)]
BS=[55,59,55,60,55,60,59,55]
def minuet(a,b,q,i0=0,key=0,lead=(0,10)):
    t=a;i=i0;beat=sum(d for _,d in MIN[:i0]);last=-1
    while t<b-.04:
        k,d=MIN[i%len(MIN)]
        for c in lead:note(c,t,min(d*q*.9,b-t),k+key,92 if c==0 else 74)
        n=int(beat)
        if n!=last and beat==n:note(1,t,.14,(BS[n//3%8] if n%3==0 else BS[n//3%8]+(7 if n%3==1 else 12))+key-(0 if n%3 else 12),86 if n%3==0 else 66);last=n
        t+=d*q;beat+=d;i+=1
def bad(f,n):note(3,f+.03,.45,[[43,49],[42,48],[41,47],[40,46,52],[36,42,48]][n],96+n*5);note(4,f+.03,.4,[43,42,41,40,36][n],100+n*5)
minuet(26.9,28,.22,0);minuet(0,2.96,.22,7)
minuet(4.35,5.6,.21,0,1);minuet(6.95,8.0,.2,0,2);minuet(9.4,10.75,.18,0,4)
for n in range(5):bad(F[n],n)
# don't move
for i in range(9):note(1,12.15+i*.25,.12,[43,50][i%2],80+i*3)
note(11,FL,1.38,[72,73],44);note(11,13.75,.63,[78,79],64)
for t,d,k in((16.35,.4,76),(16.75,.4,75),(17.15,.4,72),(17.55,.6,71)):note(6,t,d,k,90);note(2,t,d,[k-12,k-19],44)
for i,k in enumerate((55,58,60,61,60,58,55)):note(1,18.0+i*.2,.15,k,90);note(7,18.0+i*.2,.14,k-12,84)
# perfect
t=F[5]
for a,d,k in((.05,.36,60),(.41,.36,67),(.77,.5,72)):note(5,t+a,d,[k,k+12],74);note(8,t+a,d,[k-12,k],50)
note(5,t+1.27,.14,[76,79,84],82);note(3,t+1.27,.14,[48,55,60],78);note(2,t+1.27,.14,[72,76,84],78)
note(5,t+1.41,.85,[75,79,84],84);note(3,t+1.41,.85,[48,55,60],82);note(2,t+1.41,.85,[72,75,84],82);note(8,t+1.27,1.0,[36,48,60],62)
for i in range(6):note(4,t+1.55+i*.13,.12,[48,43][i%2],78)
for i,k in enumerate((84,88,91,96)):note(12,t+.1+i*.06,.5,k,76)
for i,k in enumerate((60,59,57,55)):note(7,24.5+i*.2,.18,k-12,86);note(1,24.5+i*.2,.15,k,80)
note(11,25.2,.48,[66,67],70)
finish(music=.15)
