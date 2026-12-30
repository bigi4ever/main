"""python3 audio.py <dir with meta.json> -> audio.wav. Recordings: ../sfx. Tunes, both public domain: Strauss (Blue Danube), Rimsky-Korsakov (Flight of the Bumblebee)."""
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from mix import *
L,Rr=-.5,.5;T=M['TAP'];B=M['BURP']
def hum(a,b,g,r,pan=-.2):
    t=a;n=2.9/r
    while t<b-.12:play('vac',t,g,r,pan,min(n,b-t+.05),rev=.05,fade=.12);t+=n-.12
def gulp(t,big=.5,r=1.,p=-.1):play('whoosh2',t+.02,.55*big+.15,r,p);play('pop',t+.36,.5+.4*big,1.35-.5*big,p);play('gulp2',t+.38,.25*big,.9,p)
# power levels: louder and higher each time
hum(.05,T[0],.13,.8,0);hum(T[0]+.1,T[1],.24,1);hum(T[1]+.1,T[2],.24,1.25);hum(T[2]+.1,M['ROOM']+.75,.28,1.6)
play('wind',7.8,.3,1.1,0,2.6);play('gust',10.0,.35,1.2,0,2);play('wind',12.0,.28,1.4,0,1.8);play('gust',13.5,.3,1.35,0,2);play('gust',15.1,.34,1.6,0,1.6)
for i,t in enumerate(T):
    for k in range([1,2,3,1][i]):play('ui',t+k*.11,.5,[1,1.12,1.3,.8][i]*(1+.12*k),-.2)
play('hmm',.5,.4,1.05);play('whoosh2',M['RIDE'],.4,1.3,L);play('fall',M['RIDE']+.35,.35,1.4,L);play('meow2',1.5,.35,1.1,L)
for i in range(9):play('chair',1.62+i*.1,.16,2.1,0,.08,rev=0)
play('pop2',M['SOCK']+.2,.55,1.3);play('hmm',3.3,.35,1.3,0,.4)
play('rub',M['RUG'],.6,1,0,.5);play('gasp2',M['RUG']+.1,.55,1.1);gulp(M['RUG']+.1,.5);play('thud',M['RUG']+.75,.75,1);play('fall',M['RUG']+.77,.6,1)
gulp(M['BOWL'],.35,1.2);play('plate2',M['BOWL']+.35,.3)
for i,t in enumerate((6.65,6.95,7.25)):play('bark' if i!=1 else 'bark2',t,.55,1,Rr)
play('gasp',7.62,.45,1.05)
gulp(M['LAMP'],.4,1.1);play('glass',M['LAMP']+.35,.3,1.2,L);gulp(M['PLANT'],.4,1);play('leaves',M['PLANT'],.4,1.2,Rr);gulp(M['PIC'],.35,1.15);gulp(M['WIN'],.5,.9);play('glass',M['WIN']+.1,.45,.95,L)
play('metal',M['SOFA']-.25,.3,.8);gulp(M['SOFA'],1,.7);play('thud',M['SOFA']+.5,.8,.8);play('rip',M['SWEAT']-.25,.65,1.1);gulp(M['SWEAT'],.4,1.2);play('gasp2',M['SWEAT']+.42,.5,1.15,.1)
play('growl',11.2,.4,1,Rr);play('scream2',12.4,.5,1.05,.3,.9);play('whine',13.0,.45,1.05,0,.9)
play('bark2',M['DOG']-.05,.5,1.2);gulp(M['DOG'],.7,.95);play('scream',14.6,.6,1.05,.3,.75);play('sq',14.75,.3,.8,.6,.4);gulp(M['MAN'],.9,.8);play('scream2',M['MAN'],.6,1.35,0,.4)
play('rip',M['ROOM']-.05,.8,.75,0);play('crash',M['ROOM'],.5,1.3,0,.8);play('whoosh3',M['ROOM']+.15,.7,.7);play('pop',M['ROOM']+.72,1,.6,rev=.5)
# nothing left
play('sigh',17.55,.35,1.3,0,.6,rev=.5);play('whirr',18.2,.6,.9,0,rev=.4);play('cricket',18.75,.25,1,.4,rev=.5)
play('rumble',19.15,.4,1.5,0,.5);play('hic',M['HIC'][0],.7,.85,rev=.4);play('hic2',M['HIC'][1],.8,.72,rev=.4);play('rumble',20.35,.7,1.3,0,.55,fade=.05)
play('bigburp',B,1.15,.82,0,1.6,rev=.35,fade=.4);play('boom',B,.6,1.2,0,.9,fade=.4);play('whoosh',B+.1,.5,1)
for i,(t,p) in enumerate(((21.4,L),(21.47,0),(21.55,Rr),(21.62,L),(21.7,Rr))):play(['fall','plate2','thud','glass','fall'][i],t,.4,1.1,p)
# the wrong voices
play('gasp2',22.15,.4,1);play('bark',M['WOOF'],.75,.95,-.1);play('bark2',M['WOOF']+.25,.5,.9,-.1);play('scream',M['AAH'],.75,1,Rr,.62);play('sigh',23.95,.35,1.4,L,.5)
hum(T[3]+.08,M['POP'],.4,1.5);gulp(M['RE'],.8,1.1);play('pop',M['POP'],1,.8);play('bark',25.65,.5,1.05,Rr);play('phew' if 0 else 'sigh',25.9,.5,1,0,.8)
play('whoosh2',M['OFF'],.4,1.3,L);play('fall',M['OFF']+.35,.35,1.4,L);hum(26.6,28,.13,.8,0);play('hmm',27.25,.35,1.1)
# ---- score. 0 strings 1 pizzicato 2 horn 3 low brass 4 timpani 5 celesta 6 bassoon 7 flute 8 choir 10 clarinet 11 trem strings
for c,p,v in((0,48,96),(1,45,110),(2,60,96),(3,57,108),(4,47,114),(5,8,112),(6,70,104),(7,73,92),(8,52,92),(10,71,92),(11,44,92)):prog(c,p,v,64,60)
DAN=[60,60,64,67,67,0,79,79,0,76,76,0,60,60,64,67,67,0,79,79,0,77,77,0,59,59,62,69,69,0,81,81,0,77,77,0]
def waltz(a,b,q,leads,bass=True,v=90,i0=0):
    i=i0;t=a
    while t<b-.05:
        k=DAN[i%36]
        if k:
            for c in leads:note(c,t,min(q*1.05,b-t),k+(12 if c==5 else 0),v)
        if bass and i>=i0+1:
            j=(i-1)%3;h=[48,64,64] if (i//12)%3<2 else [43,62,62];note(1,t,.16,h[j] if j==0 else [h[j],67],86 if j==0 else 62)
        t+=q;i+=1
waltz(.06,T[0]-.1,.2,[0,10])
def sting(t,k,v=108):note(3,t,.5,[k,k+7,k+12],v);note(4,t,.5,k if k>40 else k+12,v)
sting(T[0]+.02,41,92);sting(T[1]+.02,42,102);sting(T[2]+.02,43,114)
BEE=[76,75,74,73,74,73,72,71,72,71,70,69,68,67,66,65,64,65,66,67,68,69,70,71,72,71,70,69,68,69,70,71,72,73,74,75,76,75,74,73,74,73,72,71,72,73,74,75]
def bee(a,b,s0,s1,key,lv):
    t=a;i=0
    while t<b-.03:
        st=s0+(s1-s0)*(t-a)/(b-a);k=BEE[i%48]+key;note(7,t,st,k+(12 if lv>1 else 0),84+lv*6);note(0 if lv>1 else 10,t,st,k,80+lv*8)
        if i%4==0:note(1,t,.1,[45,52,57,52][i//4%4]+key,86);note(6,t,.1,[45,52,45,52][i//4%4]+key-(12 if key>0 else 0),84)
        if lv>1 and i%8==0:note(3,t,.12,[45+key-12,45+key],70+lv*10);note(4,t,.1,45+key-12+(12 if key<0 else 0),80)
        if lv>2 and i%16==0:note(8,t,st*15,[57+key,64+key,69+key],90)
        t+=st;i+=1
bee(4.6,T[1]-.08,.1,.085,0,1);bee(7.85,T[2]-.08,.085,.07,3,2);bee(12.2,M['ROOM']+.6,.068,.046,6,3)
for t in(M['SOFA']+.45,M['DOG']+.38,M['MAN']+.4):note(3,t,.2,[36,43,48],108)
waltz(17.15,19.15,.24,[5],False,86);note(5,19.3,.5,[72,73],50)
note(11,20.35,.5,[60,63,66,69],100);sting(B,36,120)
for i,k in enumerate((64,63,62,61)):note(6,22.1+i*.16,.15,k-12,96);note(1,22.1+i*.16,.15,k,90)
note(11,23.5,.6,[70,73,76],96);sting(T[3]+.02,41,96)
for i in range(6):note(10,M['RE']+i*.06,.07,60+i*3,86)
note(5,M['POP'],.6,[72,76,79,84],108);waltz(25.15,28,.19,[0,10],i0=21)
finish(music=.15)
