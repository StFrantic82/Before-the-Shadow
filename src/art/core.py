import numpy as np, skia, math, random, zlib
from scipy import ndimage as nd
W,H=720,496
_r=np.random.default_rng(7)
def _brush(ang,l=46,s=1.1):
    n=_r.normal(size=(H+400,W+400));n=nd.gaussian_filter(n,(s,l));n=nd.rotate(n,ang,reshape=False,mode='wrap')[200:200+H,200:200+W];n=(n-n.mean())/n.std();return np.clip(n,-2.6,2.6)
BR={a:_brush(a) for a in(0,90,35,-35,70)}
SP=nd.gaussian_filter(_r.normal(size=(H,W)),.7);SP/=SP.std()
BL=nd.gaussian_filter(_r.normal(size=(H,W)),38);BL/=BL.std()
YY,XX=np.mgrid[0:H,0:W].astype(np.float32)
def rgb(c):return np.array(c,np.float32)
def mix(a,b,t):return tuple(a[i]*(1-t)+b[i]*t for i in range(3))
def lum(c,k):return tuple(min(255,max(0,x*k)) for x in c)
class C:
    def __init__(s,key):
        s.r=random.Random(zlib.crc32(key.encode()));s.im=np.zeros((H,W,3),np.float32)
    def mask(s,f,blur=0):
        sf=skia.Surface(W,H);cv=sf.getCanvas();cv.clear(0);p=skia.Paint(AntiAlias=True,Color=0xFFFFFFFF)
        f(cv,p);a=sf.makeImageSnapshot().toarray()[:,:,3].astype(np.float32)/255
        return nd.gaussian_filter(a,blur) if blur else a
    def lay(s,m,c,ang=90,tex=.10,shade=None,sh=.25,edge=.22,al=1,c2=None):
        col=np.ones((H,W,3),np.float32)*rgb(c)
        ys,xs=np.where(m>.05)
        if len(ys)==0:return
        y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
        if c2 is not None:
            t=np.clip((YY-y0)/max(1,y1-y0),0,1)[...,None];col=col*(1-t)+rgb(c2)*t
        if shade=='h':t=np.clip((XX-x0)/max(1,x1-x0),0,1);col*=(1+sh*(.5-t))[...,None]
        if shade=='H':t=np.clip((XX-x0)/max(1,x1-x0),0,1);col*=(1-sh*(.5-t))[...,None]
        if shade=='v':t=np.clip((YY-y0)/max(1,y1-y0),0,1);col*=(1+sh*(.5-t))[...,None]
        b=BR[ang];o=s.r.randrange(60);b=np.roll(b,(o*5,o*7),(0,1))
        col*=(1+.72*tex*b+tex*.28*SP)[...,None]
        # pinceau sec : raies plus claires
        col+=(np.clip(b-1.15,0,1)*tex*190)[...,None]
        if edge:
            e=np.clip(m-nd.gaussian_filter(m,5),0,1)*2;col*=(1-edge*e)[...,None]
        a=(m*al)[...,None];s.im=s.im*(1-a)+np.clip(col,0,255)*a
    # formes
    def poly(s,pts,c,smooth=False,blur=0,**k):s.lay(s.mask(lambda cv,p:cv.drawPath(path(pts,smooth),p),blur),c,**k)
    def ell(s,x,y,rx,ry,c,blur=0,rot=0,**k):
        def f(cv,p):cv.save();cv.translate(x,y);cv.rotate(rot);cv.drawOval(skia.Rect.MakeLTRB(-rx,-ry,rx,ry),p);cv.restore()
        s.lay(s.mask(f,blur),c,**k)
    def line(s,pts,w,c,smooth=True,blur=0,cap=True,**k):
        def f(cv,p):
            p.setStyle(skia.Paint.kStroke_Style);p.setStrokeWidth(w);p.setStrokeJoin(skia.Paint.kRound_Join)
            if cap:p.setStrokeCap(skia.Paint.kRound_Cap)
            cv.drawPath(path(pts,smooth,False),p)
        s.lay(s.mask(f,blur),c,**{'edge':.1,**k})
    def many(s,fn,c,blur=0,**k):s.lay(s.mask(fn,blur),c,**k)
    def ring(s,x,y,r,w,c,ry=None,rot=0,blur=0,**k):
        def f(cv,p):
            p.setStyle(skia.Paint.kStroke_Style);p.setStrokeWidth(w);cv.save();cv.translate(x,y);cv.rotate(rot);q=ry or r;cv.drawOval(skia.Rect.MakeLTRB(-r,-q,r,q),p);cv.restore()
        s.lay(s.mask(f,blur),c,**k)
    def glow(s,x,y,r,c,a=.8):
        d=np.sqrt((XX-x)**2+(YY-y)**2)/r;m=np.exp(-d*d*2.2)*a;s.im=255-(255-s.im)*(1-m[...,None]*rgb(c)/255)
    def sky(s,a,b,ang=0):
        t=np.clip(YY/H+BL*.05,0,1)[...,None];s.im=rgb(a)*(1-t)+rgb(b)*t
        s.im*=(1+.03*BR[ang]+.016*SP)[...,None]
    def fog(s,y,h,c,a=.5):
        m=np.exp(-((YY-y)/h)**2)*a*(1+.35*BL);s.im=s.im*(1-np.clip(m,0,1)[...,None])+rgb(c)*np.clip(m,0,1)[...,None]
    def done(s,out=(480,272)):
        d=np.sqrt(((XX-W/2)/W)**2+((YY-H/2)/H)**2);im=s.im*(1.06-.55*d*d-.0*d)[...,None]
        im*=(1+.016*SP+.012*BR[35])[...,None];im=np.clip(im,0,255).astype(np.uint8)
        from PIL import Image
        return Image.fromarray(im[46:454]).resize(out,Image.LANCZOS)
def path(pts,smooth=False,close=True):
    p=skia.Path();P=[tuple(map(float,q)) for q in pts]
    if not smooth:
        p.moveTo(*P[0]);[p.lineTo(*q) for q in P[1:]]
        if close:p.close()
        return p
    n=len(P);g=lambda i:P[i%n] if close else P[max(0,min(n-1,i))]
    p.moveTo(*P[0])
    for i in range(n if close else n-1):
        a,b,c,d=g(i-1),g(i),g(i+1),g(i+2)
        p.cubicTo(b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6,c[0]-(d[0]-b[0])/6,c[1]-(d[1]-b[1])/6,c[0],c[1])
    if close:p.close()
    return p
# palettes : ciel haut, ciel bas, milieu, sombre, accent
PAL={'rose':((236,168,160),(252,222,200),(196,132,116),(74,44,44),(255,214,130)),
'teal':((140,196,184),(220,236,218),(92,142,130),(24,50,50),(244,238,190)),
'fog':((214,222,196),(238,236,214),(150,166,124),(50,60,42),(246,214,110)),
'night':((20,44,66),(96,152,172),(42,82,100),(10,22,34),(196,240,246)),
'sepia':((214,190,146),(246,232,202),(168,136,94),(62,42,28),(240,178,80)),
'fire':((110,22,20),(250,136,44),(166,48,26),(38,12,16),(255,226,110)),
'plum':((58,34,72),(196,116,140),(96,58,98),(26,16,36),(246,186,120)),
'gold':((204,142,52),(252,220,140),(172,116,44),(60,34,20),(255,242,180)),
'mint':((14,50,44),(140,214,176),(54,114,96),(6,22,20),(214,255,222)),
'grey':((168,170,170),(234,230,218),(128,128,128),(38,38,44),(226,96,60)),
'blood':((66,14,22),(184,62,48),(110,30,32),(22,8,12),(250,170,90)),
'leaf':((120,156,92),(226,230,160),(108,132,62),(34,48,26),(250,220,110))}
