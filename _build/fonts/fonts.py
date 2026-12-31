"""Маленькие файлы шрифтов: Exo 2 Italic 800 для заголовков, Golos Text 400–700 для текста.
Нужны распакованные пакеты npm @fontsource-variable/exo-2 и @fontsource-variable/golos-text рядом и pip install fonttools brotli"""
import glob,sys
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset
from fontTools.merge import Merger
S='.'; OUT='/home/user/wiwentrack-v3/fonts/'
def make(pat,subs,lim,out,uni):
    fs=[]
    for s in subs:
        f=TTFont(glob.glob(pat.replace('SUB',s))[0]); f=instancer.instantiateVariableFont(f,lim)
        f.flavor='woff2'; f.save(OUT+out.replace('SUB',s)); print(out.replace('SUB',s),len(f.getBestCmap()))
        f.flavor=None; f.save('ttf/'+out.replace('SUB',s).replace('woff2','ttf'))
make('fontsource-variable-exo*[0-9]/files/exo-2-SUB-wght-italic.woff2',['cyrillic','latin'],{'wght':800},'exo2-800i-SUB.woff2',0)
make('fontsource-variable-golos*[0-9]/files/golos-text-SUB-wght-normal.woff2',['cyrillic','latin'],{'wght':(400,700)},'golos-SUB.woff2',0)
KEEP=list(range(0x20,0x7f))+[0xa0,0xab,0xb0,0xb7,0xbb,0xd7,0x2013,0x2014,0x2018,0x2019,0x201c,0x201d,0x201e,0x2026,0x2212]
def trim(f,uni,out):
    o=subset.Options(); o.layout_features=['kern','liga','calt','case','tnum','lnum','ccmp','locl','mark','mkmk']; o.notdef_outline=True
    s=subset.Subsetter(o); s.populate(unicodes=uni); s.subset(f); f.flavor='woff2'; f.save(OUT+out)
import os
for n,pat,lim in (('exo2-800i','fontsource-variable-exo*[0-9]/files/exo-2-latin-ext-wght-italic.woff2',{'wght':800}),('golos','fontsource-variable-golos*[0-9]/files/golos-text-latin-ext-wght-normal.woff2',{'wght':(400,700)})):
    f=instancer.instantiateVariableFont(TTFont(glob.glob(pat)[0]),lim); f.flavor=None; f.save('ttf/tmp.ttf'); f=TTFont('ttf/tmp.ttf'); trim(f,[0x20bd],n+'-rub.woff2')
    f=TTFont('ttf/'+n+'-latin.ttf'); trim(f,KEEP,n+'-latin.woff2')
