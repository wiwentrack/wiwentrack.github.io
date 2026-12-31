"""Готовит картинки логотипа для сайта из пяти исходных фото.
Запуск: python3 _build/photos.py ПАПКА   (в ней 1.jpg … 5.jpg; нужны pillow, numpy, scipy)
  1 — слои врозь (отсюда вырезаны три слоя для сборки при прокрутке)   2 — слои ближе
  3 — знак под углом   4 — знак анфас (шапка, внутренние страницы, иконки)    5 — постер на красном фоне (превью для соцсетей)
Если рядом лежит 1-2x.png (фото 1, увеличенное вдвое нейросетью Real-ESRGAN), слои для первого экрана берутся из него — чётче на экранах Retina.
"""
import os, sys, tempfile
import numpy as np
from PIL import Image
from scipy import ndimage as nd
D = os.path.join(os.path.abspath(sys.argv[1]), "")
O = os.path.join(tempfile.mkdtemp(), "")
T = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "img", "")
S8=np.ones((3,3))
def load(n): return np.asarray(Image.open(D+f'{n}.jpg').convert('RGB')).astype(float)
def keep(m,minsz):
    l,k=nd.label(m,S8); s=nd.sum(m,l,range(1,k+1)); return np.isin(l,1+np.where(s>=minsz)[0])
def alpha(mask,inset=1.5,soft=1.6):
    # гладкий край: сглаживаем знак расстояния, срезаем синеватую кайму
    d=nd.distance_transform_edt(mask)-nd.distance_transform_edt(~mask)
    d=nd.gaussian_filter(d,1.3)
    return np.clip((d-inset)/soft+.5,0,1)
def save(a,al,name,crop=True,size=None):
    # убираем синий отлив у кромки
    e=(al>0)&(nd.minimum_filter(al,9)<.02); a=a.copy(); g=a.mean(2,keepdims=True); blue=(a[...,2]>a[...,0]+4)&e; a[blue]=np.repeat(g,3,2)[blue]*.8
    im=Image.fromarray(np.dstack([a,al*255]).clip(0,255).astype(np.uint8)); bb=im.getchannel('A').point(lambda v:255 if v>6 else 0).getbbox()
    if crop: im=im.crop(bb)
    im.save(O+name+'.png')
# --- фото 4: знак анфас, силуэт целиком
a=load(4); m=nd.binary_opening(a.max(2)>13,S8); m=keep(m,4000); m=nd.binary_closing(np.pad(m,20),S8,iterations=6)[20:-20,20:-20]; m=nd.binary_fill_holes(m)
save(a,alpha(m),'emblem')
# --- фото 1: три слоя
a=load(1); lum=a.max(2); R,G,B=a[...,0],a[...,1],a[...,2]; H,W=lum.shape; yy,xx=np.mgrid[:H,:W]
m=keep(nd.binary_opening(lum>9,S8),500); l,k=nd.label(m,S8)
ids=[i for i in range(1,k+1) if (xx[l==i].min()<330)]; front=np.isin(l,ids)
rest=m&~front
red=(R>30)&(R>G*1.6)&(R>B*1.4)&(xx>395); red=keep(red,300)
right=np.where(red.any(1),W-1-np.argmax(red[:,::-1],1),-1); right=np.where(right<1096,right,-1)
# рамка и подложка соприкасаются только в полосе x 925…1095, y < 470 — там делим по красной кромке
frame=rest&((xx<925)|((yy>470)&(xx<1095))|(xx<=nd.maximum_filter1d(right,9)[:,None]+2)); plate=keep(rest&~frame,4000)
front=nd.binary_closing(front,S8,iterations=2)
f=nd.binary_closing(keep(frame,1500),S8,iterations=3)
# полотно дороги внутри рамки — непрозрачное, проём под W и под надпись — сквозной
holes,k=nd.label(~f); outside=holes[0,0]
for i in range(1,k+1):
    if i==outside: continue
    h=holes==i; n=h.sum(); cy,cx=nd.center_of_mass(h)
    big=n>30000
    if not big: f|=h
p=nd.binary_fill_holes(nd.binary_closing(np.pad(plate,30),S8,iterations=8)[30:-30,30:-30])
for n,mk in (('front',front),('frame',f),('plate',p)): save(a,alpha(mk,1.6 if n!='frame' else 1.2),n)
# --- фото 3: убрать жёлто-зелёную кайму
a=load(3); R,G,B=a[...,0],a[...,1],a[...,2]
bad=(G>R*1.12)&(G>B*1.25)&(G>16) | ((R>60)&(G>60)&(B<np.minimum(R,G)*.62)&(np.abs(R-G)<np.maximum(R,G)*.45))
bad=nd.binary_dilation(bad,S8,iterations=2)&((np.maximum(R,G)-B)>10); 
m=nd.binary_opening(a.max(2)>9,S8)&~bad; m=keep(nd.binary_opening(m,S8,iterations=1),3000)
b=a.copy(); b[bad]=0; b[~nd.binary_dilation(nd.binary_closing(m,S8,iterations=3),S8,iterations=1)]=0
Image.fromarray(b.astype(np.uint8)).save(O+'angle.png')

# ------------------------------------------------ готовые файлы
def rs(im,w): return im.resize((w,round(im.height*w/im.width)),Image.LANCZOS)
def wp(im,n,q=84): im.save(T+n,quality=q,method=6,alpha_quality=90); print(n,im.size,os.path.getsize(T+n)//1024,'КБ')
e=Image.open(O+'emblem.png'); wp(rs(e,900),'emblem-900.webp',82)
wp(rs(e,336),'mark.webp',88) # шапка и подвал: знак целиком, вместе с названием
hd = Image.open(D+'1-2x.png').convert('RGB') if os.path.exists(D+'1-2x.png') else None
for n, (x, y) in (('front', (155, 229)), ('frame', (402, 88)), ('plate', (926, 8))):
    lay = Image.open(O+n+'.png'); big = lay.resize((lay.width*2, lay.height*2), Image.LANCZOS)
    if hd:
        a2 = big.getchannel('A'); c = np.asarray(hd.crop((x*2, y*2, x*2+big.width, y*2+big.height))).astype(float)
        m = np.asarray(a2).astype(float)/255; edge = (m > 0) & (nd.minimum_filter(m, 17) < .02)  # синий отлив у кромки
        blue = (c[..., 2] > c[..., 0]+4) & edge; c[blue] = c[blue].mean(1, keepdims=True)*.8
        big = Image.fromarray(c.clip(0, 255).astype(np.uint8)); big.putalpha(a2)
    wp(big, f'build-{n}-2x.webp', 78); wp(big.resize(lay.size, Image.LANCZOS), f'build-{n}.webp', 84)
wp(rs(Image.open(D+'2.jpg').convert('RGB'),1280),'logo-layers.webp',80)
wp(rs(Image.open(O+'angle.png').convert('RGB'),1200),'logo-angle.webp',82)
wp(rs(Image.open(D+'5.jpg').convert('RGB'),1000),'logo-poster.webp',80)
rs(Image.open(D+'4.jpg').convert('RGB'),1200).save(T+'logo.jpg',quality=84,optimize=True,progressive=True)
p=Image.open(D+'5.jpg').convert('RGB')
p.crop((0,240,1254,898)).resize((1200,630),Image.LANCZOS).save(T+'og-image.jpg',quality=86,optimize=True,progressive=True)
p.resize((180,180),Image.LANCZOS).quantize(160,dither=Image.Dither.FLOYDSTEINBERG).save(T+'apple-touch-icon.png',optimize=True)
w=e.crop((262,62,1262,632))
for s in (32,64):
    c=Image.new('RGBA',(s,s),(10,10,11,255)); i=rs(w,s-2 if s==32 else s-6); c.alpha_composite(i,((s-i.width)//2,(s-i.height)//2)); c.save(T+f'favicon-{s}.png',optimize=True)
