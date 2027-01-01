import sys,os,io,base64,json;sys.path.insert(0,'/home/claude/art')
from multiprocessing import Pool
from scenes import *
from table import T
def one(k):
    v=T[k]
    try:
        if v[0]=='crop':
            a=np.asarray(crop(*v[1:])).astype(np.float32);im=Image.fromarray(a.astype(np.uint8))
            # images à fond blanc ou noir : posées sur un décor peint
            if v[1] in BGS:
                s,p=BGS[v[1]];c=C(k);SET[s](c,PAL[p]);I=src(v[1]);A,B=I.size;ww=v[4]*A;hh=ww*272/480;x=min(max(v[2]*A-ww/2,0),A-ww);y=min(max(v[3]*B-hh/2,0),B-hh);cutout(c,v[1],(x/A,y/B,(x+ww)/A,(y+hh)/B),410,W/2,45,0);im=c.done()
        elif v[0]=='cut':
            c=C(k);SET[v[1]](c,PAL[v[2]]);cutout(c,*v[3:]);im=c.done()
        else:im=scene(k,*v[:3],v[3]).done()
        im.save(f'/home/claude/art/out/{k}.webp',quality=62,method=6);return k,None
    except Exception as e:
        import traceback;return k,traceback.format_exc()[-400:]
BGS={'9971b59c':('forest','leaf'),'dc43668b':('hills','gold'),'fb392419':('forest','fog'),'bed7ffb4':('cave','teal'),'1b0f99ec':('war','fire')}
if __name__=='__main__':
    os.makedirs('/home/claude/art/out',exist_ok=True);K=sys.argv[1:] or list(T)
    with Pool(4) as p:
        for k,e in p.imap_unordered(one,K):
            if e:print(k,e)
    import math
    w,h=240,136
    for n in range(0,len(K),42):
        o=Image.new('RGB',(7*w,6*(h+14)));from PIL import ImageDraw;d=ImageDraw.Draw(o)
        for i,k in enumerate(K[n:n+42]):
            f=f'/home/claude/art/out/{k}.webp'
            if os.path.exists(f):o.paste(Image.open(f).resize((w,h)),(i%7*w,i//7*(h+14)));d.text((i%7*w+3,i//7*(h+14)+h+1),k,fill=(255,255,255))
        o.save(f'/tmp/sheet{n//42}.png')
    print(len(K),sum(os.path.getsize('/home/claude/art/out/'+f) for f in os.listdir('/home/claude/art/out'))//1024,'Ko')
