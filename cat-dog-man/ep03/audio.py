"""python3 audio.py <dir with meta.json> -> audio.wav. Recordings: ../sfx. Tunes, all public domain: Joplin, Grieg (Mountain King), Offenbach (can-can)."""
import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
from mix import *
L,Rr=-.5,.5;O=M['OUT'];I=M['IN'];Dp=M['DROP'];MO=M['MOON'];ST=M['STARE'];TK=M['TAKE'];FK=M['FAKE'];GO=M['GO'];BK=M['BACK'];TS=M['TOSS'];CT=M['CATCH']
def birds(a,b,g=.2):
    t=a
    while t<b-.3:play('birds',t,g,1,-.2,min(3.1,b-t),fade=.3);t+=2.8
def gallop(a,b,p0,p1,g=.42):
    t=a
    while t<b:play('step',t,g,1.25,p0+(p1-p0)*(t-a)/(b-a),rev=.05);t+=.085
def steps(ts,g=.5):
    for x in ts:play('thud',x,g,.75);play('rumble',x,g*.4,1.2,dur=.25)
birds(0,2.9);birds(23.6,28)
# the fake throw
play('pant',.1,.4,1.1,Rr,.8);play('sq',.32,.3,1.1,.1,.2);play('whoosh2',.86,.7,1);play('bark',1.0,.55,1,Rr);gallop(1.12,1.8,.4,1)
play('chuckle',1.62,.75,1.25,-.1,.8)
# tree, bus stop, police car
for k in range(3):gallop(I[k],Dp[k]-.1,1,.4,.38);play('pant',Dp[k]+.45,.36,1+.05*k,Rr,.55);play('whoosh',Dp[k]-.03,.55,1.1,.3)
play('leaves',I[0],.4,1,Rr);t=Dp[0]+.35;play('crack',t-.12,.6);play('wood',t,.7,.9,L);play('leaves',t,.6,1.1,L);play('thud',t,.6,1.1,L);play('chuckle',4.0,.5,1.3,0,.35)
t=Dp[1]+.35;play('metal',t,.8,1,Rr);play('glass',t+.03,.45,1.1,Rr);play('thud',t,.6,1,Rr);play('hmm',t+.42,.35,1.75,.7)
play('siren',I[2],.55,1,Rr,.95);t=Dp[2]+.35;play('metal',t,.8,.8,Rr);play('thud',t,.8,.9,Rr);play('door',t,.6,.8,Rr);play('siren2',t+.1,.35,1,Rr,.7)
for a,b in((5.2,0),(8.0,1),(10.7,2)):pass
for k in(1,2,3):play('bark2',O[k]-.12,.45,1.05,Rr);gallop(O[k],O[k]+.7,.4,1)
play('hmm',9.75,.5,1.05,0,.3)
# the dinosaur
steps([I[3]+i*.24 for i in range(-3,5)],.55);play('roar2',I[3]-.1,.7,.95,.6,rev=.3);t=Dp[3]+.35;play('thud',t,1,.7);play('rumble',t,.6,1,dur=.7);play('gasp2',t+.2,.55);play('roar',t+.62,.4,1.45,.2,.55)
# the moon
play('bark2',O[4]-.12,.45,1.05,Rr);gallop(O[4],O[4]+.7,.4,1);play('wind',13.6,.22,1,0,1.9);play('rumble',13.75,.55,1,0,1.8,fade=.3);play('gasp',14.55,.45);play('whoosh',MO-.62,.8,.75)
play('boom',MO,1.1,1,0,1.7,rev=.3,fade=.5);play('crash',MO+.02,.7,.9,0,1.5);play('glass',MO+.1,.3)
for x in(16.35,16.75,18.35,18.8,19.2):play('cricket',x,.28,1,-.5 if x<17 else .5)
play('sq',M['SHOW']+.35,.42,1,-.1,.25);play('gulp',ST+.45,.6,1);play('whine2',ST+.75,.55,1,Rr)
# the cat's turn
play('meow3',TK-.15,.5,.95,L,.7);play('sq',TK+.36,.35,1.15,-.3,.2);play('whoosh2',FK-.04,.8,.95,-.2);play('gasp',FK+.13,.5,1.1)
play('laugh',GO,.45,1.1,.2,.5);play('scream2',GO+.15,.45,1.25,.5,.5)
gallop(GO,23.1,0,.9,.25);steps([GO+.35+i*.21 for i in range(6)],.28);play('siren',GO+.25,.38,1.05,Rr,.95);play('tire',GO+.3,.35,1,Rr,.8);play('roar2',GO+.45,.4,1.1,.3);play('metal',GO+.3,.4,1.2,Rr);play('leaves',GO+.5,.5,1.2)
play('rumble',22.35,.32,1.1,.4,1.5,fade=.6);play('whoosh3',22.5,.4,.7,.5)
play('whirr',23.6,.6,1,L);play('meow2',24.0,.4,1.1,L,.45)
# he brings back a stick
gallop(BK,BK+.6,1,.1,.4);play('pant',BK+.55,.55,.85,0,.55);play('whoosh2',TS-.05,.45,1.3,L);play('sq',CT-.02,.45,1.1,.1,.2);play('crack',CT+.38,.35,1.2);play('chuckle',26.6,.55,1.25,-.1,.55);play('pant',27.2,.35,1.1,Rr,.7)
# ---- score. 0 piano 1 pizzicato 2 strings 3 low brass 4 timpani 5 choir 6 violin 7 bassoon 8 horns 10 clarinet 11 piccolo
for c,p,v in((0,3,100),(1,45,112),(2,48,92),(3,57,108),(4,47,116),(5,52,96),(6,40,92),(7,70,108),(8,60,96),(10,71,96),(11,72,78),(15,56,118)):prog(c,p,v,64,50)
def rag(t0,ks,st=.118):
    for i,k in enumerate(ks):
        if k:note(0,t0+i*st,st*1.3,k,92);note(10,t0+i*st,st,k,66)
        if i%2==0:note(1,t0+i*st,.14,[48,55,52,55][i//2%4],86)
rag(26.12,[62,63,64,72,0,64,72,0,64,72,0,72,74,75,76,72])
rag(0,[74,76,0,71,74,0,72])
KING=[57,59,60,62,64,60,64,0,63,59,63,0,62,58,62,0,57,59,60,62,64,60,64,69,67,64,60,64,67,0,0,0]
def king(a,b,st0,st1,key,lv):
    t=a;i=0
    while t<b-.04:
        st=st0+(st1-st0)*(t-a)/(b-a);k=KING[i%32]
        if k:
            k+=key;note(7,t,st*.7,k-12,96);note(1,t,st*.8,k,88+lv*4)
            if lv>0:note(10,t,st*.8,k+12,70+lv*5)
            if lv>1:note(2,t,st*.9,[k,k+12],64+lv*8)
            if lv>2:note(8,t,st*.8,k,76+lv*6);note(11,t,st*.7,k+24,70)
            if lv>3:note(5,t,st,k+12,96)
        if i%2==0:note(1,t,.1,[45,52][i//2%2]+key-(12 if lv>2 else 0),84)
        if lv>1 and i%4==0:note(4,t,.1,45+key-(12 if key>4 else 0),62+lv*10)
        t+=st;i+=1
for k in range(4):king(O[k],Dp[k]+.3,[.15,.13,.115,.105][k],[.13,.115,.1,.085][k],[0,1,3,5][k],k)
king(12.9,14.9,.1,.06,7,4)
def hit(t,n):note(3,t,.35,[[43,50],[43,50,55],[41,48,53],[36,43,48]][n],100+n*5);note(4,t,.4,[43,43,41,36][n],100+n*5)
for k in range(4):hit(Dp[k]+.35,k)
note(3,MO,1.1,[31,36,43],118);note(4,MO,1.1,36,124);note(5,MO+.1,1.3,[60,63,67],84)
for i,k in enumerate((79,76,72,69,64)):note(1,ST+i*.09,.14,k,92)                         # heads turn, one by one
note(2,ST+.5,1.1,[81,82],40)
for x,d,k in((18.55,.32,76),(18.87,.32,74),(19.19,.45,72)):note(6,x,d,k,88)
for i in range(8):note(1,TK+.35+i*.12,.1,[52,53,55,56,57,58,59,60][i],84+i*4);note(7,TK+.35+i*.12,.1,[40,41,43,44,45,46,47,48][i],80)
CAN=[(60,2),(62,1),(65,1),(64,1),(62,1),(67,2),(67,2),(67,1),(69,1),(64,1),(65,1),(62,2),(62,2),(62,1),(65,1),(64,1),(62,1),(60,1),(72,1),(71,1),(69,1),(67,1),(65,1),(64,1),(62,1)]
t=GO;st=.078
for k,d in CAN:
    if t>23.05:break
    note(2,t,d*st*.9,[k,k+12],120);note(15,t,d*st*.9,k+12,118);note(8,t,d*st*.8,k,92);note(11,t,d*st*.8,k+24,84);note(3,t,.08,[36,43][int((t-GO)/st/2)%2],92);ev.append((int(t*1000),bytes([0x99,38,66])));t+=d*st
for i,k in enumerate((60,63,66,69,72)):note(1,23.5+i*.14,.13,k,86);note(7,23.5+i*.14,.12,k-24,84)
for i in range(6):note(0,BK+i*.09,.12,72-i*2,76)
note(1,CT,.3,[60,64,67],96)
finish(music=.15)
