"""python3 audio.py <dir with meta.json> -> audio.wav. Recordings: ../sfx. Tunes: Brahms' lullaby and Rossini's William Tell (both public domain)."""
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from mix import *
L,Rr=-.5,.5
def flop(t,g=1):play('fall',t,.6*g,1.1);play('rub',t,.4*g,1.2,dur=.4)
def land(t,p,g=1):play('whoosh2',t-.3,.35*g,1.1,p);play('fall',t,.45*g,1.3,p)
def thud(t):play('thud',t,1,.9,.3);play('fall',t+.02,.75,.9,.3);play('wood',t,.3,.8,.3)
def nap(a,b,p=0,g=.5,step=1.75,r=1.):
    t=a
    while t<b-.4:play('snore',t,g,r,p,min(1.35,b-t),fade=.12);t+=step
# one
flop(.32);play('mmm',.55,.5,1.05);land(1.72,L);play('meow',1.8,.5,1,L);land(2.04,0);play('pant',2.12,.4,1,.1,.7);nap(2.8,5.9,L,.4)
for k in M['KICK']:play('whoosh2',k-.1,.3,1.6);play('chair',k,.65,1.05,.2)
play('gasp2',4.2,.6,1,.4);play('whoosh',4.32,.4,1.5,.5);thud(4.69);play('sigh',4.98,.5,1,.3)
for c in(5.05,5.5):play('cricket',c,.28,1,-.4)
# king
play('cash',5.95,.6);flop(6.05,.8);play('mmm',6.3,.45,1.12);land(7.5,L);play('meow2',7.55,.5,1,L);land(7.75,-.7);play('bark',7.8,.35,1.1,-.7)
for b in M['BEEP']:play('beep',b,.62,1,-.1,.27,rev=.1)
for i in range(12):play('step',8.02+i*.155,.28,1.3,-.2+i*.04)
play('rub',9.3,.5,1,.3);play('gasp2',9.62,.55,1.05,.4);play('scream2',9.95,.6,1.1,.5,.33);thud(10.3);play('sigh',10.42,.4,1.05,.3,.4)
# street
play('cash',10.75,.6);flop(10.85,.8);nap(11.2,12.3,.2,.45);play('whoosh3',11.95,.45,.8,-.3);play('meow3',12.6,.5,.95,L,.75)
for t,r in((13.15,.75),(13.62,.95),(14.0,1.2),(14.32,1.5)):play('stretch',t,.55,r,-.2,dur=.6)
play('whoosh',13.9,.5,.9,-.3);play('chair',14.76,.7,.9,.2);play('gasp2',14.72,.5,1.05,.3);play('scream2',14.95,.6,1.1,.4,.35);thud(15.3);play('horn',15.52,.45,.95,-.5,.32,rev=.6)
# planet
play('cash',15.85,.6);play('mmm',16.1,.5,1,0,.9,rev=.35);land(17.15,L);play('meow',17.2,.45,1.05,L,rev=.3);land(17.5,0);play('pant',17.55,.35,1,0,.4);nap(17.9,18.45,0,.4);play('whine2',18.3,.45,1.1)
t=18.45;st=.17
while t<20.75:play('step',t,.45,1.35,0,rev=.05);t+=st;st=max(.06,st*.94)
play('gasp',18.98,.5)
for q,p,g in((19.55,.6,.45),(20.0,-.6,.55),(20.36,.5,.6)):play('scream2',q,g,1.1,p,.34,rev=.3)
play('whoosh',19.4,.35,.9);play('whoosh',20.1,.45,1.2);play('whoosh',20.65,.7,1);play('scream',20.72,.85,1.05,0,.72,rev=.35)
# dog bed
play('wood',21.8,.8,1);play('crash',21.8,.75,1.15,0,1.4,rev=.3);play('thud',21.8,.9,.9);play('gasp',22.35,.3,1.1);play('mmm',22.95,.6,1);nap(23.35,25.1,0,.5)
play('meow2',24.35,.4,1.1,-.6);play('pant',24.6,.35,1,.6,.5);land(25.43,L);land(25.63,Rr);play('gasp2',25.68,.5,1.1);play('whirr',25.95,.45,.9,-.3);play('snore2',26.15,.35,1.1,.3);play('whirr',26.75,.3,.9,-.3)
play('whoosh3',27.35,.5,1.1);play('rub',27.32,.4,1.3)
# ---- score. 0 music box 1 harp 2 strings 3 low brass 4 timpani 5 choir 6 pizzicato 7 bassoon 8 trumpet 10 clarinet 11 horn
for c,p,v in((0,10,112),(1,46,104),(2,48,84),(3,57,108),(4,47,116),(5,52,92),(6,45,112),(7,70,100),(8,56,92),(10,71,92),(11,60,92)):prog(c,p,v,64,60)
LUL=[(64,.5),(64,.5),(67,2),(64,.5),(64,.5),(67,2),(64,.5),(67,.5),(72,1),(71,1),(69,1),(69,1),(67,1)]
CH=[(1,[48,55,64]),(4,[48,55,64]),(7,[48,57,65]),(10,[43,53,62])]
def lullaby(a,b,key,leads,beat=.3,pad=None,v=88):
    t=a
    for k,d in LUL:
        if t>=b-.05:break
        for c,o in leads:note(c,t,min(d*beat*1.4,b-t),k+key+o,v)
        t+=d*beat
    for q,c in CH:
        t=a+q*beat
        if t<b-.1:
            for i,k in enumerate(c):note(1,t+i*beat,min(.6,b-t),k+key,70)
            if pad is not None:note(pad,t,min(3*beat,b-t),[k+key for k in c],64)
def sting(t,n):
    k=43 if n==0 else 42;d=.2 if n==0 else .6;note(3,t,d,[k,k+7,k+12],108);note(4,t,d,k,112)
lullaby(.38,1.65,0,[(0,12)],.28);sting(1.72,0);sting(2.04,1)
for i,p in enumerate(M['KICK']):note(6,p,.3,[55,54,53][i],110);note(7,p,.2,[43,42,41][i],96)
note(4,4.69,.6,36,118);note(7,5.15,.18,48,92);note(7,5.4,.4,41,92)
lullaby(6.05,7.42,2,[(0,12),(10,0)],.25,2);sting(7.5,0);sting(7.75,1)
for i in range(8):note(6,8.0+i*.225,.15,[43,50][i%2]+i//2,92);note(7,8.0+i*.225,.12,[43,50][i%2]+i//2,70)
note(4,10.3,.6,36,118)
lullaby(10.85,12.45,4,[(0,12),(11,0)],.23,2)
for i in range(18):note(2,13.12+i*.09,.1,[50+i,53+i,57+i],50+i*3)
note(3,14.76,.18,[43,50,55],110);note(4,15.3,.6,36,118)
lullaby(15.95,17.05,5,[(0,12),(2,12)],.21,5,96);sting(17.15,0);sting(17.5,1)
# William Tell, faster and faster until he is thrown off
T1=[(60,1),(60,1),(60,2)]*2+[(60,1),(60,1),(65,2),(67,2),(69,2)]+[(60,1),(60,1),(60,2)]*2+[(65,1),(69,1),(67,2),(64,2),(60,2)]
t=18.5;st=.088;i=0
while t<20.68:
    k,d=T1[i%len(T1)];q=d*st;note(8,t,q*.8,k+12,92 if d==2 else 80);note(2,t,q*.8,k,84);note(6,t,q*.8,k-12+(5 if k>60 else 0),88)
    if d==2:note(4,t,.1,41 if k!=67 else 36,74);ev.append((int(t*1000),bytes([0x99,38,60])))
    t+=q;st=max(.05,st*.978);i+=1
note(3,20.7,.5,[41,48,53],112);note(4,21.8,.8,36,122);note(3,21.8,.4,[36,43,48],104)
lullaby(22.75,24.3,0,[(0,12)],.3,5,84);note(6,24.3,.2,55,80);note(6,24.5,.2,52,80);sting(25.43,0);sting(25.63,1)
for i,k in enumerate((48,51,54,55)):note(6,26.45+i*.2,.16,k,96);note(7,26.45+i*.2,.14,k-12,80)
for i in range(14):note(1,27.33+i*.045,.5,60+[0,2,4,5,7,9,11,12,14,16,17,19,21,23][i],78)
finish(music=.165)
