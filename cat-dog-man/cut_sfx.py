"""Cuts the CC0 recordings used in the episodes. Usage: python3 cut_sfx.py <dir with FSD50K wavs named *_<id>.wav> <outDir>"""
import sys,glob,subprocess,os
CUT={'meow':(110010,0,.85),'meow2':(66515,0,.62),'meow3':(97892,.55,.95),'whine':(118969,.15,1.3),'whine2':(118967,2,.5),'pant':(221496,.1,1.3),'bark':(170015,1.05,.6),'bark2':(420448,0,.5),
'burp':(399764,0,1.5),'gulp':(418853,0,.55),'gulp2':(418853,1.65,.6),'gasp':(344415,.03,.65),'gasp2':(414213,.4,.6),'sob':(343411,4.2,1.9),'scream':(222589,0,1.65),'scream2':(391362,.05,1.05),'sigh':(411022,.95,1.1),
'crash':(132929,0,2.4),'glass':(156578,0,1.2),'wood':(109359,.95,.7),'wind':(407013,5,2.7),'gust':(400992,1.2,2.5),'bubbles':(411761,9.3,2.7),'bubbles2':(395280,2.4,2.4),'torch':(386379,0,.8),
'whoosh':(402238,.12,.95),'whoosh2':(402209,.05,.45),'whoosh3':(402204,.08,.8),'curtain':(345102,.85,.75),'cabinet':(427296,.85,.55),'bonk':(217390,.05,.4),'bonk2':(427389,0,.45),
'hork':(370710,2.35,.6),'spit':(352391,.95,.5),'splat':(361030,0,.6),'splat2':(411034,0,.7),'plate':(418513,2.25,.75),'plate2':(418523,2.0,.55),'thud':(332668,0,.5),'fall':(346692,.42,.9),'mmm':(161004,4.15,.95),'chair':(146977,0,.6),
# ep02
'snore':(432996,.4,1.35),'snore2':(419783,2.2,.65),'yawn':(240139,1.15,1.9),'beep':(196567,.08,.36),'cash':(209578,.05,1.0),'cricket':(164482,0,.35),'stretch':(50904,.2,.95),'rub':(128331,1.1,.9),'whirr':(415107,0,.8),'horn':(433578,0,.55),'step':(369639,.35,.3)}
src,out=sys.argv[1:3];os.makedirs(out,exist_ok=True)
for n,(k,a,d) in CUT.items():
    f=glob.glob(f'{src}/*_{k}.wav')[0]
    subprocess.run(['ffmpeg','-v','error','-y','-ss',str(a),'-t',str(d),'-i',f,'-af',f'highpass=f=55,afade=t=in:d=0.004,afade=t=out:st={max(0,d-.06)}:d=0.06','-ac','1','-ar','44100',f'{out}/{n}.wav'],check=True)
open(f'{out}/SOURCES.md','w').write('# מקורות\n\nכל ההקלטות מתוך FSD50K (Freesound), ברישיון CC0 1.0 (נחלת הכלל). המספר הוא מזהה ההקלטה ב-freesound.org.\n\n'+'\n'.join(f'- `{n}.wav`: {k}' for n,(k,a,d) in CUT.items())+'\n')
