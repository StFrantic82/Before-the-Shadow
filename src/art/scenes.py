from core import *
# ---------- décors ----------
def ridge(c,y,amp,n=9):
    r=c.r;return [(-40,H+40)]+[(-40+i*(W+80)/(n-1),y+r.uniform(-amp,amp)) for i in range(n)]+[(W+40,H+40)]
def hill(c,y,amp,col,n=7,**k):
    pts=ridge(c,y,amp,n);top=pts[1:-1];c.poly([(-60,H+60)]+[(-60,top[0][1])]+top+[(W+60,top[-1][1]),(W+60,H+60)],col,smooth=False if k.pop('hard',0) else True,**k)
def conif(c,x,y,h,col,**k):
    w=h*.2;pts=[(x,y-h)];n=7
    for i in range(1,n+1):
        t=i/n;yy=y-h+h*t;pts+=[(x+w*t*1.25,yy),(x+w*t*.55,yy-h*.015)]
    L=[(2*x-a,b) for a,b in pts[1:]][::-1];c.poly(pts+[(x+3,y+12),(x-3,y+12)]+L,col,**k)
def conifs(c,y,h,col,n,**k):
    for i in range(n):
        x=(i+.5)*W/n+c.r.uniform(-28,28);conif(c,x,y+c.r.uniform(-8,14),h*c.r.uniform(.65,1.15),col,**k)
def fan(c,x,y,r,col,rib,n=13,a0=-165,a1=-15):
    pts=[(x,y)]+[(x+r*(1+.04*math.sin(i*2.1))*math.cos(math.radians(a0+(a1-a0)*i/n)),y+r*(1+.04*math.sin(i*2.1))*math.sin(math.radians(a0+(a1-a0)*i/n))) for i in range(n+1)]
    c.poly(pts,col,ang=90,shade='v',sh=.35)
    def f(cv,p):
        p.setStyle(skia.Paint.kStroke_Style);p.setStrokeWidth(max(1.6,r*.018))
        for i in range(1,n):
            a=math.radians(a0+(a1-a0)*i/n);cv.drawLine(x,y,x+r*.96*math.cos(a),y+r*.96*math.sin(a),p)
    c.many(f,rib,al=.75,edge=0)
def bushes(c,P,n=5,y=None,big=1):
    for i in range(n):
        x=c.r.choice([c.r.uniform(-20,W*.26),c.r.uniform(W*.74,W+20)]);r=c.r.uniform(50,105)*big;d=mix(P[2],P[3],c.r.uniform(.35,.9));fan(c,x,(y or H+14)+c.r.uniform(-6,18),r,d,lum(d,1.55))
def grass(c,y,col,n=70,h=34):
    def f(cv,p):
        p.setStyle(skia.Paint.kStroke_Style);p.setStrokeWidth(2.2)
        for i in range(n):
            x=c.r.uniform(0,W);q=skia.Path();hh=h*c.r.uniform(.5,1.2);q.moveTo(x,y+20);q.quadTo(x,y-hh*.5,x+c.r.uniform(-14,14),y-hh);cv.drawPath(q,p)
    c.many(f,col,edge=0)
def sun(c,P,x=None,y=None,r=44):
    x=x or c.r.choice([W*.2,W*.8]);y=y or H*.24;c.glow(x,y,r*3.4,P[4],.42);c.ell(x,y,r,r,mix(P[4],(255,255,255),.25),tex=.07,edge=.05,al=.9)
def strands(c,col,n=5,y=90):
    for i in range(n):
        yy=y+i*9;c.line([(-20,yy+30),(W*.25,yy-10),(W*.5,yy+14),(W*.75,yy-14),(W+20,yy+12)],2.2,col,al=.32,edge=0)
def S_hills(c,P):
    c.sky(P[0],P[1]);sun(c,P)
    hill(c,H*.52,26,mix(P[2],P[1],.62),shade='v',edge=.1);conifs(c,H*.58,74,mix(P[2],P[1],.42),16,tex=.08)
    c.fog(H*.6,46,P[1],.55);hill(c,H*.68,22,mix(P[2],P[1],.2),shade='v');c.fog(H*.72,34,P[1],.3);hill(c,H*.83,16,mix(P[2],P[3],.35),shade='v',ang=0)
def S_forest(c,P):
    c.sky(mix(P[0],P[1],.5),P[1],90);c.glow(W/2,H*.4,300,P[4],.3)
    for d,(n,w,t) in enumerate([(15,14,.68),(11,24,.42),(7,40,.05)]):
        col=mix(P[2],P[1],t) if d<2 else mix(P[2],P[3],.55)
        for i in range(n):
            x=(i+.5)*W/n+c.r.uniform(-20,20)
            if d==2 and W*.24<x<W*.76:continue
            ww=w*c.r.uniform(.7,1.25);l=c.r.uniform(-18,18);c.poly([(x-ww/2+l,-20),(x+ww/2+l,-20),(x+ww*.55,H*.8),(x+ww*1.1,H*.9),(x-ww*1.1,H*.9),(x-ww*.55,H*.8)],col,shade='h',sh=.4)
        c.fog(H*.72,90,P[1],.42-.1*d)
    hill(c,H*.84,12,mix(P[2],P[3],.45),ang=0,shade='v')
def S_mount(c,P):
    c.sky(P[0],P[1]);sun(c,P,y=H*.2)
    for d,(y,t,n) in enumerate([(H*.3,.62,7),(H*.42,.32,6),(H*.6,0,6)]):
        col=mix(P[2],P[1],t)
        for i in range(n):
            x=(i+.5)*W/n+c.r.uniform(-50,50);h=c.r.uniform(150,230);w=h*c.r.uniform(.5,.72);yy=y+h
            c.poly([(x,y+c.r.uniform(-30,30)),(x+w*.35,y+h*.4),(x+w,yy+60),(x-w,yy+60),(x-w*.4,y+h*.45)],col,ang=70,tex=.14,shade='h',sh=.5)
            c.poly([(x,y-6),(x+w*.2,y+h*.26),(x+w*.06,y+h*.2),(x-w*.04,y+h*.3),(x-w*.2,y+h*.24)],mix(P[1],(255,255,255),.4),al=.65*(1-t*.5),edge=0)
        c.fog(y+170,50,P[1],.45)
    hill(c,H*.84,14,mix(P[2],P[3],.5),ang=0,shade='v')
def S_marsh(c,P):
    c.sky(P[0],P[1]);hill(c,H*.42,18,mix(P[2],P[1],.7),edge=.1)
    for i in range(15):
        x=i*W/14+c.r.uniform(-14,14);h=c.r.uniform(60,125);t=c.r.uniform(.35,.65);col=mix(P[2],P[1],t);y=H*.52;c.line([(x,y),(x,y-h)],3,col,smooth=False);c.ell(x,y-h,13,17,col,shade='v')
    c.fog(H*.5,40,P[1],.5)
    c.poly([(-10,H*.54),(W+10,H*.54),(W+10,H+10),(-10,H+10)],mix(P[1],P[0],.5),ang=0,c2=mix(P[2],P[0],.4),edge=0,tex=.07)
    for i in range(9):
        y=H*(.6+.045*i);x=c.r.uniform(0,W);c.line([(x-90,y),(x,y-3),(x+110,y)],3.5,mix(P[1],(255,255,255),.5),al=.5,edge=0)
    for s in(-1,1):
        c.poly([(W/2+s*(W*.5+30),H*.66),(W/2+s*W*.3,H*.74),(W/2+s*W*.22,H*.86),(W/2+s*W*.34,H+30),(W/2+s*(W*.6),H+30)],mix(P[2],P[3],.5),smooth=True,ang=0,shade='v')
    hill(c,H*.93,8,mix(P[2],P[3],.75),ang=0);grass(c,H*.93,mix(P[2],P[3],.9),90,60)
def S_plain(c,P):
    c.sky(P[0],P[1]);sun(c,P);strands(c,mix(P[1],(255,255,255),.5))
    hill(c,H*.58,14,mix(P[2],P[1],.55),edge=.1,shade='v');c.fog(H*.6,30,P[1],.5)
    for i in range(7):fan(c,c.r.uniform(0,W),H*.71,c.r.uniform(26,54),mix(P[2],P[1],.3),mix(P[2],P[1],.55))
    hill(c,H*.72,12,mix(P[2],P[1],.12),shade='v',ang=0);hill(c,H*.84,10,mix(P[2],P[3],.4),shade='v',ang=0);grass(c,H*.84,mix(P[2],P[3],.55),70,22)
def S_hall(c,P):
    c.sky(mix(P[3],P[2],.35),mix(P[3],P[2],.75),90);c.glow(W/2,H*.36,290,P[4],.5)
    c.poly([(W*.3,H*.82),(W*.3,H*.3),(W*.36,H*.15),(W*.5,H*.07),(W*.64,H*.15),(W*.7,H*.3),(W*.7,H*.82)],mix(P[2],P[1],.55),tex=.08,c2=mix(P[2],P[4],.4))
    for s in(-1,1):
        for j,(o,w) in enumerate([(.27,34),(.45,58)]):
            x=W/2+s*W*o;col=mix(P[2],P[3],.35+.3*j);c.poly([(x-w/2,-10),(x+w/2,-10),(x+w*.42,H*.86),(x-w*.42,H*.86)],col,shade='h' if s<0 else 'H',sh=.55)
            for yy in(.12,.2,.72):c.poly([(x-w*.56,H*yy),(x+w*.56,H*yy),(x+w*.56,H*yy+9),(x-w*.56,H*yy+9)],mix(P[4],col,.45))
        x=W/2+s*W*.365;c.poly([(x-22,40),(x+22,40),(x+22,210),(x,236),(x-22,210)],mix(P[2],P[4],.28),shade='v');c.ring(x,110,11,3,P[4],al=.8);c.line([(x,136),(x,190)],3,P[4],al=.7)
    c.poly([(-10,H*.82),(W+10,H*.82),(W+10,H+10),(-10,H+10)],mix(P[2],P[3],.5),ang=0,shade='v')
def S_cave(c,P):
    c.sky(mix(P[3],P[2],.5),mix(P[2],P[1],.2),90);c.glow(W/2,H*.5,270,P[4],.5)
    for d,t in((0,.45),(1,.8)):
        col=mix(P[2],P[3],t)
        for i in range(10-3*d):
            x=i*W/(9-3*d)+c.r.uniform(-20,20);h=c.r.uniform(60,200)*(1-.25*d)*(1.2 if abs(x-W/2)>W*.26 else .45);w=c.r.uniform(26,52)*(1+.5*d);c.poly([(x-w,-10),(x+w,-10),(x+w*.2,h*.7),(x,h),(x-w*.25,h*.6)],col,ang=90,shade='h',sh=.4)
        for s in(-1,1):c.poly([(W/2+s*(W*.55),-10),(W/2+s*W*(.44-.05*d),H*.3),(W/2+s*W*(.38+.04*d),H*.6),(W/2+s*W*.3,H*.88),(W/2+s*W*.55,H+10)],col,smooth=False,ang=90,shade='h' if s>0 else 'H',sh=.5)
    hill(c,H*.84,14,mix(P[2],P[3],.7),ang=0,shade='v')
def S_river(c,P):
    c.sky(P[0],P[1]);sun(c,P);hill(c,H*.44,20,mix(P[2],P[1],.66),edge=.1);conifs(c,H*.5,84,mix(P[2],P[1],.4),15,tex=.08);c.fog(H*.52,40,P[1],.5)
    c.poly([(-10,H*.53),(W+10,H*.53),(W+10,H+10),(-10,H+10)],mix(P[0],P[1],.45),ang=0,edge=0,c2=mix(P[0],P[3],.35),tex=.08)
    for i in range(14):
        y=H*(.56+.03*i);x=c.r.uniform(0,W);w=c.r.uniform(40,130);c.line([(x-w,y),(x,y-4),(x+w,y)],3,mix(P[1],(255,255,255),.55),al=.5,edge=0)
    for s in(-1,1):
        x=W/2+s*W*.52;c.poly([(x,H*.56),(W/2+s*W*.34,H*.66),(W/2+s*W*.4,H*.8),(W/2+s*W*.24,H*.95),(W/2+s*W*.3,H+20),(x+s*40,H+20)],mix(P[2],P[3],.3),smooth=True,ang=0,shade='v')
def S_ruins(c,P):
    c.sky(P[0],P[1]);sun(c,P);hill(c,H*.56,18,mix(P[2],P[1],.6),edge=.1);c.fog(H*.58,50,P[1],.5)
    for x,h,t in((W*.1,230,.25),(W*.24,150,.42),(W*.76,190,.4),(W*.92,260,.2)):
        col=mix(P[2],P[1],t);w=46;y=H*.82;c.poly([(x-w,y),(x-w,y-h),(x-w*.5,y-h-c.r.uniform(8,30)),(x-w*.1,y-h+18),(x+w*.3,y-h-12),(x+w,y-h+40),(x+w,y)],col,shade='h',sh=.45)
        c.poly([(x-14,y),(x-14,y-h*.42),(x,y-h*.55),(x+14,y-h*.42),(x+14,y)],mix(P[2],P[3],.4))
        for j in range(5):c.line([(x-w+8,y-h*.15*j-20),(x-w+28,y-h*.15*j-20)],3,lum(col,.7),smooth=False,al=.7)
    hill(c,H*.82,10,mix(P[2],P[3],.35),ang=0,shade='v');grass(c,H*.84,mix(P[2],P[3],.5),60,24)
def S_war(c,P):
    c.sky(P[0],P[1]);c.glow(W/2,H*.62,330,P[4],.5);strands(c,P[3],7,60);hill(c,H*.58,30,mix(P[2],P[1],.35),hard=1,n=11,edge=.1);c.fog(H*.6,44,P[1],.5)
    hill(c,H*.72,20,mix(P[2],P[3],.3),hard=1,n=13,shade='v');hill(c,H*.85,12,mix(P[2],P[3],.75),ang=0)
def S_void(c,P):
    c.sky(mix(P[0],P[3],.2),P[1],35);c.glow(W/2,H*.44,270,P[4],.55);strands(c,mix(P[1],(255,255,255),.4),6,120);hill(c,H*.84,12,mix(P[2],P[3],.35),ang=0,shade='v')
SET={k[2:]:v for k,v in globals().items() if k.startswith('S_')}
# ---------- sujets ----------
ST=(206,210,206);STD=(120,130,134);WD=(112,72,42);WDD=(70,44,28);GO=(228,176,72);GOD=(150,98,34);LE=(126,78,44);CL=(222,206,170)
def shadow(c,x=W/2,y=H*.87,rx=150):c.ell(x,y,rx,15,(0,0,0),blur=5,al=.34,edge=0,tex=0)
def blade(c,x,y,L,w,rot,hilt=GO,grip=LE,st=ST,leaf=0):
    a=math.radians(rot);T=lambda u,v:(x+u*math.cos(a)-v*math.sin(a),y+u*math.sin(a)+v*math.cos(a));q=lambda P,col,**k:c.poly([T(*p) for p in P],col,**k)
    b=[(-w/2,0),(-w*(.62 if leaf else .46),-L*.55),(0,-L),(w*(.62 if leaf else .46),-L*.55),(w/2,0)]
    q(b,st,smooth=False,ang=70,shade='h',sh=.2);q([(0,0),(0,-L),(w*(.62 if leaf else .46),-L*.55),(w/2,0)],lum(st,.72),ang=70);q([(-2,0),(-1,-L*.8),(1,-L*.8),(2,0)],lum(st,.5),al=.6)
    q([(-w*1.5,-4),(-w*1.7,10),(0,16),(w*1.7,10),(w*1.5,-4),(0,2)],hilt,shade='v');q([(-w*.26,14),(w*.26,14),(w*.22,w*2.3),(-w*.22,w*2.3)],grip)
    for i in range(4):q([(-w*.26,20+i*w*.5),(w*.26,15+i*w*.5),(w*.26,19+i*w*.5),(-w*.26,24+i*w*.5)],hilt,al=.7)
    X,Y=T(0,w*2.5);c.ell(X,Y,w*.42,w*.42,hilt,shade='v')
def M_sword(c,P,v=0):blade(c,W/2,H*.62,300,40,[18,-24,0,32][v%4],st=[ST,(190,214,226),(214,196,168),(200,206,214)][v%4])
def M_broken(c,P):
    blade(c,W*.43,H*.64,118,42,-16);c.poly([(W*.5,H*.5),(W*.62,H*.16),(W*.66,H*.2),(W*.56,H*.52)],ST,ang=70);c.poly([(W*.61,H*.56),(W*.72,H*.4),(W*.74,H*.44),(W*.66,H*.6)],lum(ST,.8),ang=70);c.glow(W*.5,H*.48,110,P[4],.5)
def M_knives(c,P):blade(c,W*.4,H*.66,220,30,28,leaf=1,st=(196,220,208));blade(c,W*.6,H*.66,220,30,-28,leaf=1,st=(206,224,214))
def M_daggers(c,P):
    for i,x in enumerate((.3,.44,.58,.72)):blade(c,W*x,H*.64+(i%2)*14,170,26,-9+6*i,leaf=1)
def M_bow(c,P,v=0):
    x=W*.46;c.line([(x+70,H*.1),(x-30,H*.22),(x-62,H*.46),(x-30,H*.7),(x+70,H*.82)],15,[WD,(150,110,140),(60,60,66)][v%3],shade='h');c.line([(x+70,H*.1),(x+70,H*.82)],2.4,CL,smooth=False,edge=0);arrow(c,x-90,H*.46,x+250,H*.46);c.line([(x-60,H*.4),(x-62,H*.52)],20,LE)
def arrow(c,x0,y0,x1,y1,col=WD,head=ST,fl=(190,60,46),w=5):
    a=math.atan2(y1-y0,x1-x0);n=(-math.sin(a),math.cos(a));d=(math.cos(a),math.sin(a));c.line([(x0,y0),(x1,y1)],w,col,smooth=False)
    c.poly([(x1+d[0]*34,y1+d[1]*34),(x1+n[0]*12,y1+n[1]*12),(x1+d[0]*8,y1+d[1]*8),(x1-n[0]*12,y1-n[1]*12)],head,ang=70)
    for s in(-1,1):c.poly([(x0,y0),(x0-d[0]*16+s*n[0]*16,y0-d[1]*16+s*n[1]*16),(x0+d[0]*40+s*n[0]*16,y0+d[1]*40+s*n[1]*16),(x0+d[0]*54,y0+d[1]*54)],fl)
def M_arrows(c,P):
    for i in range(6):y=H*(.16+.1*i)+c.r.uniform(-10,10);x=W*(.1+.07*((i*3)%5));arrow(c,x,y,x+300,y+70,col=WDD,head=STD,fl=P[4])
def M_onearrow(c,P):arrow(c,W*.2,H*.66,W*.74,H*.24,col=(26,24,28),head=(40,40,46),fl=(36,34,40),w=9);c.glow(W*.78,H*.2,90,P[4],.7)
def M_axe(c,P,v=0,x=W*.5,y=H*.5,k=1,rot=None):
    a=math.radians(rot if rot is not None else [20,-22][v%2]);T=lambda u,w_:(x+k*(u*math.cos(a)-w_*math.sin(a)),y+k*(u*math.sin(a)+w_*math.cos(a)));q=lambda Q,col,**kk:c.poly([T(*p) for p in Q],col,**kk)
    q([(-8,-160),(8,-160),(10,190),(-10,190)],WD,shade='h')
    for s in(-1,1):
        q([(s*6,-140),(s*50,-150),(s*104,-186),(s*122,-104),(s*100,-26),(s*48,-64),(s*6,-76)],ST if s>0 else lum(ST,.82),smooth=True,ang=35,shade='v');q([(s*104,-186),(s*122,-104),(s*100,-26),(s*92,-38),(s*106,-104),(s*92,-170)],lum(ST,1.18),al=.8)
    for i in range(5):q([(-10,60+i*22),(10,54+i*22),(10,62+i*22),(-10,68+i*22)],GO)
    q([(-15,-150),(15,-150),(15,-66),(-15,-66)],GOD)
def M_axes2(c,P):M_axe(c,P,x=W*.43,rot=24,k=.86);M_axe(c,P,x=W*.57,rot=-24,k=.86)
def M_shield(c,P,v=0):
    x,y=W/2,H*.47;col=[(150,54,44),(58,92,120),(62,96,64),(70,60,54),(204,206,206)][v%5];c.ell(x+8,y+12,166,166,(0,0,0),blur=9,al=.35,tex=0,edge=0);c.ell(x,y,164,164,GOD,ang=35,shade='v');c.ell(x,y,148,148,col,ang=90,shade='h',sh=.4)
    for i in range(8):
        a=i*math.pi/4;c.poly([(x+22*math.cos(a-.5),y+22*math.sin(a-.5)),(x+142*math.cos(a),y+142*math.sin(a)),(x+22*math.cos(a+.5),y+22*math.sin(a+.5))],mix(col,GO,.28 if i%2 else .55),al=.9)
    c.ring(x,y,92,7,GO);c.ell(x,y,40,40,GO,shade='v',sh=.5);c.ell(x-8,y-10,16,14,lum(GO,1.3),al=.7)
    for i in range(16):a=i*math.pi/8;c.ell(x+156*math.cos(a),y+156*math.sin(a),5,5,lum(GO,1.15))
def M_ring(c,P,v=0):
    x,y=W/2,H*.45;col=[GO,(206,216,226),(222,110,70)][v%3];c.glow(x,y,200,mix(P[4],col,.4),.75);c.ring(x,y,92,26,lum(col,.7),ry=100,rot=14);c.ring(x-3,y-4,92,14,col,ry=100,rot=14);c.ring(x-6,y-8,90,4,lum(col,1.35),ry=98,rot=14,al=.85)
    if v:c.poly([(x-4,y-150),(x+34,y-124),(x+22,y-84),(x-26,y-84),(x-38,y-120)],[0,(240,250,255),(230,60,40)][v],ang=35,shade='v',sh=.6);c.glow(x,y-116,70,(255,255,255),.55)
    for i in range(10):a=i*.63;c.line([(x+150*math.cos(a),y+150*math.sin(a)),(x+176*math.cos(a),y+176*math.sin(a))],3,P[4],smooth=False,al=.7)
def M_gem(c,P,v=0):
    x,y=W/2,H*.46;col=[(206,232,240),(120,200,150),(240,236,224)][v%3];c.glow(x,y,190,col,.8);p=[(x-96,y-36),(x-48,y-92),(x+48,y-92),(x+96,y-36),(x,y+112)]
    c.poly(p,col,ang=35);c.poly([p[0],p[1],(x-32,y-36)],lum(col,1.15));c.poly([p[1],p[2],(x+32,y-36),(x-32,y-36)],lum(col,.94));c.poly([p[2],p[3],(x+32,y-36)],lum(col,.74));c.poly([p[0],(x-32,y-36),p[4]],lum(col,.86));c.poly([(x-32,y-36),(x+32,y-36),p[4]],lum(col,1.1));c.poly([(x+32,y-36),p[3],p[4]],lum(col,.62))
    c.ring(x,y-116,18,7,GO);c.line([(x-150,20),(x-80,y-130),(x,y-134),(x+80,y-130),(x+150,20)],4,GO)
def M_gems(c,P):
    for i,(x,y,k) in enumerate(((.3,.66,34),(.43,.56,48),(.57,.64,44),(.7,.55,36),(.5,.74,40))):
        x*=W;y*=H;c.glow(x,y,k*2.4,(230,245,250),.55);c.poly([(x-k,y-k*.3),(x-k*.5,y-k),(x+k*.5,y-k),(x+k,y-k*.3),(x,y+k)],(226,238,240),ang=35,shade='h',sh=.5);c.poly([(x-k*.4,y-k*.3),(x+k*.4,y-k*.3),(x,y+k)],(250,252,250),al=.8)
def M_star(c,P):
    x,y=W/2,H*.42;c.glow(x,y,230,P[4],.95)
    for a,l in[(i*22.5,(170 if i%4==0 else 104 if i%2==0 else 56)) for i in range(16)]:
        t=math.radians(a);n=(-math.sin(t)*9,math.cos(t)*9);c.poly([(x+n[0],y+n[1]),(x+l*math.cos(t),y+l*math.sin(t)),(x-n[0],y-n[1])],mix(P[4],(255,255,255),.55),edge=0)
    c.ell(x,y,18,18,(255,255,255),edge=0)
def M_phial(c,P):
    x,y=W/2,H*.5;c.glow(x,y+20,220,(210,250,255),.95);c.poly([(x-15,y-120),(x+15,y-120),(x+18,y-60),(x+58,y+20),(x+46,y+110),(x,y+132),(x-46,y+110),(x-58,y+20),(x-18,y-60)],(190,226,232),smooth=True,shade='h',sh=.4,al=.92);c.ell(x,y+46,36,48,(244,255,252),blur=6,edge=0);c.poly([(x-20,y-150),(x+20,y-150),(x+15,y-112),(x-15,y-112)],GO)
def M_scroll(c,P,v=0):
    x,y=W/2,H*.48;c.poly([(x-170,y-104),(x+170,y-116),(x+164,y+112),(x-166,y+122)],(238,220,176),ang=0,shade='h',sh=.2)
    for s in(-1,1):c.poly([(x+s*170-17,y-130),(x+s*170+17,y-130),(x+s*166+17,y+138),(x+s*166-17,y+138)],lum((238,220,176),.78),shade='h',sh=.7);c.ell(x+s*169,y-136,13,13,GOD);c.ell(x+s*166,y+144,13,13,GOD)
    if v==0:
        for i in range(7):c.line([(x-130,y-76+i*25),(x-20,y-80+i*25),(x+130-(i%3)*40,y-80+i*25)],4,(96,66,42),al=.8,edge=0)
    else:
        c.line([(x-130,y+60),(x-70,y+10),(x-20,y+40),(x+40,y-20),(x+120,y-50)],4,(150,50,40),edge=0)
        for i in range(5):X=x-110+i*36;c.poly([(X,y-20-(i%2)*18),(X+18,y+10),(X-18,y+10)],(110,80,52),al=.85)
        for i in range(6):X=x+20+i*17;c.poly([(X,y+30),(X+8,y+54),(X-8,y+54)],(70,90,56),al=.85)
        c.line([(x+100,y-70),(x+140,y-30)],5,(150,50,40),edge=0);c.line([(x+140,y-70),(x+100,y-30)],5,(150,50,40),edge=0)
def M_book(c,P,v=0):
    x,y=W/2,H*.56;col=[(140,42,36),(52,78,104)][v%2];c.poly([(x-184,y-62),(x,y-36),(x+184,y-62),(x+190,y+90),(x,y+118),(x-190,y+90)],col,shade='v')
    for s in(-1,1):
        c.poly([(x,y-30),(x+s*60,y-84),(x+s*168,y-76),(x+s*174,y+74),(x+s*64,y+68),(x,y+102)],(242,226,186) if s<0 else (230,210,166),smooth=False,ang=0,shade='h')
        for i in range(6):c.line([(x+s*28,y-32+i*19),(x+s*90,y-52+i*19),(x+s*152,y-50+i*19)],3,(104,76,50),al=.65,edge=0)
    c.glow(x,y-60,150,P[4],.45)
def M_books(c,P):
    for j in range(3):
        y=H*(.3+.22*j);c.poly([(W*.14,y),(W*.86,y),(W*.86,y+13),(W*.14,y+13)],WDD,ang=0);x=W*.17
        while x<W*.82:
            w=c.r.uniform(16,38);h=c.r.uniform(58,92);col=c.r.choice([(140,46,38),(54,78,98),(92,104,60),(186,140,70),(104,62,46),(196,178,140)])
            if c.r.random()<.8:
                l=c.r.choice([0,0,0,12]);c.poly([(x,y),(x+w,y),(x+w+l,y-h),(x+l,y-h)],col,shade='h',sh=.5);c.line([(x+4+l*.8,y-h*.78),(x+w-4+l*.8,y-h*.78)],3,GO,smooth=False,al=.8)
            x+=w+3
def M_cup(c,P,v=0):
    x,y=W*.57,H*.62;wine=(132,26,48);c.poly([(x-52,y-116),(x+52,y-116),(x+38,y-30),(x+9,y-8),(x+9,y+66),(x+46,y+84),(x-46,y+84),(x-9,y+66),(x-9,y-8),(x-38,y-30)],(214,196,150),shade='h',sh=.5);c.ell(x,y-116,52,13,wine);b=W*.38
    c.poly([(b-20,y-210),(b+20,y-210),(b+22,y-130),(b+56,y-84),(b+56,y+84),(b-56,y+84),(b-56,y-84),(b-22,y-130)],(54,74,52),smooth=False,shade='h',sh=.6);c.poly([(b-50,y-40),(b+50,y-40),(b+50,y+30),(b-50,y+30)],CL);c.ell(b,y-5,18,20,wine);shadow(c,y=y+86,rx=190)
def M_mug(c,P):
    for k,(x,y) in enumerate(((W*.38,H*.56),(W*.62,H*.6))):
        c.poly([(x-62,y-84),(x+62,y-84),(x+54,y+104),(x-54,y+104)],WD,shade='h',sh=.5)
        for yy in(-50,60):c.poly([(x-63,y+yy),(x+63,y+yy),(x+62,y+yy+14),(x-62,y+yy+14)],STD)
        c.ring(x+(78 if k else -78),y+6,38,13,WDD,ry=48);[c.ell(x-44+i*22,y-92-(i%2)*10,24,20,(250,240,212),shade='v') for i in range(5)]
def M_food(c,P,v=0):
    x,y=W/2,H*.66;c.ell(x,y+40,210,36,WD,ang=0,shade='v')
    if v==0:
        for i,(a,b) in enumerate(((-90,10),(0,-4),(92,12),(-46,-44),(48,-46))):c.ell(x+a,y+b,56,32,(214,160,84),shade='v',sh=.6);c.line([(x+a-26,y+b-8),(x+a,y+b-14),(x+a+26,y+b-8)],4,(250,214,140),al=.7)
    elif v==1:
        for i in range(3):X=x-110+i*110;c.poly([(X-46,y-20),(X+46,y-20),(X+46,y+24),(X-46,y+24)],(232,206,150),shade='v');c.poly([(X-50,y-16),(X+6,y-60),(X+50,y-16)],(104,142,78),shade='h');c.line([(X,y-40),(X,y+24)],4,(70,100,54))
    else:
        for i in range(3):
            X,Y=x-90+i*84,y-20-i*14;c.poly([(X-70,Y),(X-10,Y-26),(X+46,Y-4),(X+84,Y-26),(X+76,Y+2),(X+84,Y+26),(X+46,Y+6),(X-10,Y+26)],(176,146,112),smooth=True,shade='v');c.ell(X-44,Y-5,4,4,(30,24,20))
def M_bottle(c,P):
    x,y=W/2,H*.52;c.glow(x,y,190,P[4],.6);c.poly([(x-20,y-130),(x+20,y-130),(x+20,y-80),(x+78,y-10),(x+70,y+100),(x,y+124),(x-70,y+100),(x-78,y-10),(x-20,y-80)],(120,168,160),smooth=True,shade='h',sh=.5);c.poly([(x-66,y+14),(x+66,y+14),(x+62,y+94),(x,y+112),(x-62,y+94)],(226,176,82),smooth=True,al=.85);c.ell(x,y-138,22,16,WDD)
def roof(c,x,y,w,h,wall,rf,door=1,light=1,P=None):
    c.poly([(x-w,y),(x-w,y-h),(x+w,y-h),(x+w,y)],wall,ang=0,shade='h',sh=.35);c.poly([(x-w*1.28,y-h+8),(x-w*.1,y-h*2.1),(x+w*.1,y-h*2.1),(x+w*1.28,y-h+8)],rf,ang=35,shade='v',sh=.4)
    for i in range(6):c.line([(x-w*1.1+i*w*.44,y-h+4),(x-w*.1+i*w*.04,y-h*2.05)],2.5,lum(rf,.7),smooth=False,al=.6)
    if door:c.poly([(x-16,y),(x-16,y-h*.56),(x,y-h*.72),(x+16,y-h*.56),(x+16,y)],WDD)
    if light:
        for s in(-.6,.6):c.poly([(x+s*w-11,y-h*.66),(x+s*w+11,y-h*.66),(x+s*w+11,y-h*.34),(x+s*w-11,y-h*.34)],(255,222,120),edge=0);c.glow(x+s*w,y-h*.5,52,(255,200,90),.5)
def M_hall(c,P,v=0):
    wall,rf=[((168,124,76),(96,60,36)),((196,178,140),(92,108,70)),((210,200,184),(70,92,110)),((120,84,56),(54,40,34))][v%4];shadow(c,y=H*.86,rx=240);roof(c,W/2,H*.86,170,104,wall,rf);c.line([(W*.62,H*.3),(W*.64,H*.2),(W*.6,H*.12),(W*.66,0)],9,mix(P[1],(255,255,255),.4),al=.5,blur=4,edge=0)
    for s in(-1,1):c.line([(W/2+s*10,H*.44),(W/2-s*22,H*.38)],8,WD,smooth=False)
def M_village(c,P,v=0):
    for i,(x,k) in enumerate(((.2,.5),(.8,.52),(.36,.66),(.64,.7),(.5,.86))):roof(c,W*x,H*(.7+.04*i),78*k*1.3,54*k*1.3,mix((178,140,96),P[2],.3),mix((92,58,40),P[3],.3),light=1)
    if v:
        for x in(.3,.55,.74):flame(c,W*x,H*.6,70);c.line([(W*x,H*.48),(W*x-20,H*.3),(W*x+16,H*.14),(W*x-10,0)],30,(40,30,32),al=.5,blur=10,edge=0)
def M_door(c,P,v=0):
    x,y=W/2,H*.86;col=[(150,112,66),(74,108,70),(70,74,84)][v%3]
    if v==1:c.ell(x,y-120,128,128,WDD);c.ell(x,y-120,108,108,col,ang=90,shade='h',sh=.4);[c.line([(x-80+i*40,y-210),(x-80+i*40,y-30)],3,lum(col,.7),smooth=False,al=.7) for i in range(5)];c.ell(x+40,y-118,11,11,GO)
    else:
        c.poly([(x-116,y),(x-116,y-210),(x,y-300),(x+116,y-210),(x+116,y)],mix((120,116,110),P[2],.3),shade='h');c.poly([(x-86,y),(x-86,y-190),(x,y-258),(x+86,y-190),(x+86,y)],col,ang=90,shade='h',sh=.4)
        for i in range(4):c.poly([(x-86,y-40-i*48),(x+86,y-40-i*48),(x+86,y-30-i*48),(x-86,y-30-i*48)],STD)
        if v==2:[c.line([(x-60+i*30,y),(x-60+i*30,y-200+abs(i-2)*14)],8,(44,46,52),smooth=False) for i in range(5)]
def M_tower(c,P,v=0):
    x,y=W/2,H*.88;col=[mix(P[2],P[3],.7),(206,204,194),(50,46,54)][v%3];c.glow(x,y-300,150,P[4],.5)
    c.poly([(x-66,y),(x-46,y-260),(x-62,y-280),(x-62,y-312),(x-38,y-298),(x-16,y-330 if v<2 else y-360),(x,y-304),(x+16,y-330 if v<2 else y-360),(x+38,y-298),(x+62,y-312),(x+62,y-280),(x+46,y-260),(x+66,y)],col,ang=90,shade='h',sh=.6)
    for i in range(4):c.poly([(x-6,y-70-i*52),(x+6,y-70-i*52),(x+6,y-44-i*52),(x-6,y-44-i*52)],P[4],edge=0);c.glow(x,y-56-i*52,26,P[4],.45)
    for s in(-1,1):c.poly([(x+s*66,y+6),(x+s*52,y-90),(x+s*92,y-60),(x+s*120,y+6)],lum(col,.85),shade='v')
def M_path(c,P,v=0):
    col=mix(P[1],P[4],.35);c.poly([(W*.5-9,H*.58),(W*.5+9,H*.58),(W*.58,H*.66),(W*.48,H*.76),(W*.68,H*.9),(W*.72,H+10),(W*.3,H+10),(W*.36,H*.88),(W*.38,H*.76),(W*.5,H*.66)],col,smooth=True,ang=0,shade='v',sh=.2)
    if v==1:
        x,y=W*.3,H*.84;c.poly([(x-8,y),(x-8,y-170),(x+8,y-170),(x+8,y)],WD,shade='h')
        for i,(s,t) in enumerate(((1,150),(-1,112))):c.poly([(x-s*20,y-t),(x+s*92,y-t-6),(x+s*116,y-t+14),(x+s*92,y-t+32),(x-s*20,y-t+32)],lum(WD,1.35),ang=0)
    if v==2:
        for x,y,k in((.38,.84,46),(.62,.86,54),(.49,.8,66),(.56,.94,40),(.42,.95,36),(.5,.68,34)):
            X,Y=W*x,H*y;a=[c.r.uniform(.75,1.15) for _ in range(7)];c.poly([(X+k*1.25*a[i]*math.cos(i*.897),Y+k*.85*a[i]*math.sin(i*.897)) for i in range(7)],mix(P[2],P[3],c.r.uniform(.35,.65)),ang=70,tex=.16,shade='v',sh=.7)
def M_tracks(c,P,v=0):
    for i in range(7):
        t=i/6;x=W*(.22+.56*t)+(-22 if i%2 else 22);y=H*(.93-.28*t);k=1-.5*t;c.ell(x,y,15*k,24*k,mix(P[3],P[2],.15),rot=40,al=.9);c.ell(x+15*k,y-26*k,10*k,10*k,mix(P[3],P[2],.15),al=.9)
def flame(c,x,y,h,glow=1):
    if glow:c.glow(x,y-h*.35,h*1.5,(255,170,70),.7)
    for k,col in((1,(214,66,30)),(.72,(246,140,40)),(.42,(255,226,130))):
        hh=h*k;w=h*.36*k;c.poly([(x-w*.5,y),(x-w,y-hh*.34),(x-w*.5,y-hh*.55),(x-w*.35,y-hh*.8),(x+w*.06,y-hh*1.06),(x+w*.3,y-hh*.7),(x+w*.66,y-hh*.62),(x+w,y-hh*.3),(x+w*.5,y)],col,smooth=True,edge=.05,tex=.12)
def M_fire(c,P,v=0):
    x,y=W/2,H*.84
    for a in((-96,10,84,-16),(-84,-18,96,12),(-40,16,60,18)):c.line([(x+a[0],y+a[1]),(x+a[2],y+a[3])],20,WDD,smooth=False,shade='v')
    flame(c,x,y-4,[190,250,150][v%3])
    for i in range(16):c.ell(x+c.r.uniform(-150,150),y-c.r.uniform(120,340),3,3,(255,220,130),edge=0)
def M_beacons(c,P):
    for x,y,h in((.5,.78,170),(.2,.62,70),(.82,.58,60),(.34,.5,36),(.68,.48,32)):c.poly([(W*x-h*.34,H*y+h*.3),(W*x-h*.2,H*y),(W*x+h*.2,H*y),(W*x+h*.34,H*y+h*.3)],WDD);flame(c,W*x,H*y+3,h)
def M_fireworks(c,P):
    for x,y,r,col in((.34,.34,120,(250,190,90)),(.66,.28,100,(150,220,230)),(.54,.58,76,(240,110,90))):
        c.glow(W*x,H*y,r*1.1,col,.6)
        for i in range(22):a=i*math.pi/11;q=r*c.r.uniform(.75,1.05);c.line([(W*x+q*.25*math.cos(a),H*y+q*.25*math.sin(a)),(W*x+q*math.cos(a),H*y+q*math.sin(a)+8)],3.4,col,edge=0);c.ell(W*x+q*math.cos(a),H*y+q*math.sin(a)+9,5,5,(255,250,220),edge=0)
def bird(c,x,y,k,col,rot=0,eagle=0):
    a=math.radians(rot);T=lambda u,v:(x+k*(u*math.cos(a)-v*math.sin(a)),y+k*(u*math.sin(a)+v*math.cos(a)));q=lambda Q,cc,**kk:c.poly([T(*p) for p in Q],cc,**kk)
    for s in(-1,1):
        q([(0,-6),(s*50,-40),(s*120,-46),(s*176,-10),(s*150,-8),(s*160,14),(s*128,4),(s*132,28),(s*98,12),(s*94,36),(s*60,16),(s*20,22)],col,ang=35,shade='v',sh=.4)
    q([(0,-26),(16,-8),(13,34),(26,66),(0,58),(-26,66),(-13,34),(-16,-8)],lum(col,.8),smooth=False)
    if eagle:q([(0,-44),(13,-28),(11,-8),(-11,-8),(-13,-28)],(240,232,214));q([(-5,-46),(5,-46),(0,-60)],GO)
def M_eagle(c,P):bird(c,W/2,H*.44,1.45,(116,78,46),-8,1)
def M_crows(c,P):
    for i in range(13):bird(c,c.r.uniform(40,W-40),c.r.uniform(40,H*.66),c.r.uniform(.2,.42),mix(P[3],(20,16,22),.6),c.r.uniform(-25,25))
    bird(c,W*.5,H*.42,.95,(28,24,32),10)
def horse(c,x,y,k,col,rider=None,mane=None):
    T=lambda Q:[(x+k*a,y+k*b) for a,b in Q]
    for L in([(-70,-50),(-96,-10),(-130,6),(-136,0),(-108,-24),(-92,-60)],[(-54,-46),(-50,-4),(-64,40),(-54,42),(-36,0),(-34,-46)],[(46,-46),(84,-20),(120,-26),(122,-18),(82,-6),(36,-34)],[(32,-46),(44,0),(74,26),(68,34),(30,8),(16,-42)]):c.poly(T(L),lum(col,.82),smooth=False)
    c.poly(T([(-96,-90),(-50,-108),(20,-104),(62,-128),(98,-176),(112,-180),(112,-168),(146,-136),(138,-122),(104,-132),(84,-92),(56,-50),(0,-38),(-66,-40),(-98,-62)]),col,smooth=True,shade='v',sh=.35)
    c.poly(T([(60,-134),(92,-180),(70,-176),(34,-150),(10,-116),(40,-118)]),mane or lum(col,.55));c.poly(T([(-94,-92),(-140,-96),(-180,-66),(-150,-74),(-118,-58),(-94,-72)]),mane or lum(col,.55),smooth=True)
    if rider:
        c.poly(T([(-46,-92),(-60,-140),(-34,-190),(-10,-200),(12,-186),(22,-140),(26,-84)]),rider,smooth=True,shade='h');c.poly(T([(-50,-96),(-110,-130),(-84,-150),(-34,-186),(-20,-150)]),lum(rider,.75),smooth=True);c.ell(x+k*-8,y-k*208,k*17,k*20,lum(rider,.6))
def M_horse(c,P,v=0):shadow(c,y=H*.86,rx=170);horse(c,W*.48,H*.84,1.25,[(214,206,192),(150,96,58),(66,52,46)][v%3])
def M_ponies(c,P):
    for x,k,col in((.24,.72,(170,120,76)),(.76,.74,(120,80,54)),(.5,.95,(206,178,140))):horse(c,W*x,H*(.74+.1*(k>.9)),k,col)
def M_riders(c,P,v=0):
    cols=[((196,176,146),(72,104,66)),((214,212,206),(78,104,130)),((180,150,120),(130,52,42))][v%3]
    for i,(x,y,k) in enumerate(((.2,.68,.5),(.5,.66,.52),(.8,.69,.5),(.34,.8,.74),(.7,.84,.84))):
        horse(c,W*x,H*y,k,mix(cols[0],P[2],.3*(k<.6)),cols[1]);c.line([(W*x+k*10,H*y-k*60),(W*x+k*40,H*y-k*300)],5*k+1,WDD,smooth=False);c.poly([(W*x+k*40,H*y-k*300),(W*x+k*36,H*y-k*262),(W*x-k*40,H*y-k*276)],P[4])
def M_spears(c,P,v=0):
    col=[(64,84,60),(70,74,92),(112,52,42),(84,66,48)][v%4]
    for row,(y,k,n,t) in enumerate(((.66,.6,13,.45),(.8,.85,9,.15),(.97,1.15,6,0))):
        for i in range(n):
            x=(i+.5)*W/n+c.r.uniform(-8,8);cc=mix(col,P[1],t);yy=H*y
            c.line([(x+24*k,yy),(x+24*k,yy-250*k)],4.5*k,mix(WDD,P[1],t),smooth=False);c.poly([(x+24*k,yy-286*k),(x+33*k,yy-250*k),(x+15*k,yy-250*k)],mix(ST,P[1],t))
            c.poly([(x-34*k,yy+40),(x-32*k,yy-88*k),(x,yy-112*k),(x+32*k,yy-88*k),(x+34*k,yy+40)],cc,smooth=True,shade='h');c.ell(x,yy-112*k,13*k,15*k,mix((196,150,116),cc,.2));c.poly([(x-17*k,yy-98*k),(x-15*k,yy-132*k),(x,yy-164*k),(x+15*k,yy-132*k),(x+17*k,yy-98*k)],mix(STD,P[1],t),shade='h')
def M_banner(c,P,v=0):
    f=[(146,40,38),(58,88,62),(60,80,116),(52,46,56),(210,206,196)][v%5];x=W*.36;c.poly([(x-7,H*.94),(x-6,H*.06),(x+6,H*.06),(x+7,H*.94)],WD,shade='h');c.ell(x,H*.05,11,15,GO)
    c.poly([(x+6,H*.1),(x+110,H*.14),(x+210,H*.09),(x+300,H*.15),(x+262,H*.3),(x+304,H*.46),(x+200,H*.43),(x+110,H*.5),(x+6,H*.45)],f,smooth=False,ang=90,shade='h',sh=.35)
    for i in(70,150,230):c.line([(x+i,H*.13),(x+i+8,H*.3),(x+i,H*.46)],9,lum(f,.66),al=.45,blur=3,edge=0)
    X,Y=x+140,H*.29;g=P[4] if v!=4 else (70,70,80)
    c.ring(X,Y,42,6,g)
    if v in(0,3):[c.poly([(X+12*math.cos(a-.4),Y+12*math.sin(a-.4)),(X+36*math.cos(a),Y+36*math.sin(a)),(X+12*math.cos(a+.4),Y+12*math.sin(a+.4))],g) for a in [i*math.pi/4 for i in range(8)]]
    elif v==4:c.line([(X,Y+34),(X,Y-20)],7,g);[c.line([(X,Y-4),(X+s*16,Y-16),(X+s*26,Y-30)],5,g) for s in(-1,1)]
    else:c.poly([(X,Y-34),(X+20,Y+6),(X+8,Y+6),(X+8,Y+32),(X-8,Y+32),(X-8,Y+6),(X-20,Y+6)],g)
def goblin(c,x,y,k,col,eye=(255,210,80),weap=0):
    T=lambda Q:[(x+k*a,y+k*b) for a,b in Q];c.poly(T([(-64,60),(-70,-40),(-42,-96),(0,-110),(42,-96),(70,-40),(64,60)]),lum(col,.6),smooth=True,ang=90,shade='v')
    c.poly(T([(-46,-112),(-104,-146),(-52,-150),(-40,-182),(0,-198),(40,-182),(52,-150),(104,-146),(46,-112),(26,-82),(0,-74),(-26,-82)]),col,smooth=False,ang=35,shade='v',sh=.45)
    for s in(-1,1):c.poly(T([(s*8,-138),(s*34,-152),(s*32,-136),(s*14,-128)]),eye,edge=0);c.glow(x+s*k*22,y-k*140,22*k,eye,.4)
    c.poly(T([(-24,-106),(24,-106),(16,-94),(-16,-94)]),(28,12,14));[c.poly(T([(a,-106),(a+7,-106),(a+3.5,-96)]),(240,230,200),edge=0) for a in(-20,-8,4,14)]
    if weap:c.line(T([(72,50),(84,-190)]),8*k,WDD,smooth=False);c.poly(T([(70,-186),(84,-250),(104,-196),(92,-178)]),STD,ang=70)
def M_orcs(c,P,v=0):
    col=[(96,110,62),(104,78,66),(78,90,84),(62,54,58)][v%4]
    for x,y,k in((.14,.78,.5),(.38,.74,.46),(.63,.75,.48),(.87,.78,.52)):goblin(c,W*x,H*y,k,mix(col,P[2],.45),weap=1)
    c.fog(H*.72,40,mix(P[1],P[2],.4),.4)
    for x,y,k in((.27,.96,.92),(.73,.97,.94),(.5,1.02,1.18)):goblin(c,W*x,H*y,k,col,weap=1)
def M_orcface(c,P):goblin(c,W/2,H*1.14,2.0,(112,124,70));c.poly([(W*.36,H*.34),(W*.39,H*.16),(W*.45,H*.26),(W*.5,H*.12),(W*.55,H*.26),(W*.61,H*.16),(W*.64,H*.34)],GOD,ang=35)
def M_ambush(c,P):
    for s in(-1,1):
        for i in range(3):x=W/2+s*W*(.2+.13*i);y=H*(.52-.06*i);goblin(c,x,y+66,.44,(70,64,56),weap=0)
        c.poly([(W/2+s*W*.6,H*.2),(W/2+s*W*.38,H*.4),(W/2+s*W*.26,H*.52),(W/2+s*W*.13,H*.62),(W/2+s*W*.16,H*.8),(W/2+s*W*.2,H+10),(W/2+s*W*.6,H+10)],mix(P[2],P[3],.6),ang=70,shade='v',sh=.4)
def wolf(c,x,y,k,col,eye=(255,220,110)):
    T=lambda Q:[(x+k*a,y+k*b) for a,b in Q]
    for L in([(-78,-40),(-96,10),(-112,44),(-92,44),(-72,8),(-52,-36)],[(-44,-36),(-40,40),(-22,40),(-24,-34)],[(40,-40),(70,0),(104,24),(110,12),(84,-14),(66,-52)],[(28,-40),(40,40),(58,40),(50,-36)]):c.poly(T(L),lum(col,.7))
    c.poly(T([(-118,-120),(-84,-96),(-30,-104),(20,-118),(50,-142),(64,-170),(76,-146),(92,-164),(98,-134),(142,-104),(136,-90),(96,-84),(72,-48),(20,-30),(-60,-30),(-92,-56),(-130,-78),(-166,-70)]),col,ang=35,tex=.2,shade='v',sh=.4);c.poly(T([(80,-128),(94,-124),(84,-118)]),eye,edge=0);c.glow(x+k*86,y-k*122,16*k,eye,.5)
def M_wolves(c,P,v=0):
    col=[(92,88,92),(60,52,54)][v%2]
    for x,y,k in((.2,.72,.5),(.76,.7,.5)):wolf(c,W*x,H*y,k,mix(col,P[1],.35))
    c.fog(H*.7,40,P[1],.35);wolf(c,W*.38,H*.88,.95,col);wolf(c,W*.7,H*.95,1.1,lum(col,.85))
def spider(c,x,y,k,col=(38,32,38)):
    for s in(-1,1):
        for i in range(4):a=-62+i*34;c.line([(x+s*k*14,y),(x+s*k*(62+10*i),y+k*(a-34)),(x+s*k*(96+12*(i%3)),y+k*(a+44))],6*k,col)
    c.ell(x,y+k*30,k*44,k*52,col,ang=35,shade='v',sh=.5);c.ell(x,y-k*26,k*25,k*23,lum(col,1.25),shade='v')
    for i in range(4):c.ell(x-k*12+i*k*8,y-k*34+(i%2)*k*6,k*3.4,k*3.4,(230,70,50),edge=0)
    c.poly([(x-k*12,y+k*16),(x+k*12,y+k*16),(x,y+k*58)],(150,40,40),al=.7)
def web(c,x,y,r,col=(236,236,226),al=.7):
    def f(cv,p):
        p.setStyle(skia.Paint.kStroke_Style);p.setStrokeWidth(2)
        A=[i*math.pi/6+.1 for i in range(12)]
        for a in A:cv.drawLine(x,y,x+r*math.cos(a),y+r*math.sin(a),p)
        for j in range(1,7):
            q=skia.Path();rr=r*j/6.5
            for i in range(13):
                a=A[i%12];b=A[(i-1)%12];m=(a+b)/2 if i%12 else (A[0]+A[11]-2*math.pi)/2;X,Y=x+rr*math.cos(a),y+rr*math.sin(a)
                q.moveTo(X,Y) if i==0 else q.quadTo(x+rr*.84*math.cos(m),y+rr*.84*math.sin(m),X,Y)
            cv.drawPath(q,p)
    c.many(f,col,al=al,edge=0,tex=0)
def M_spiders(c,P,v=0):
    web(c,W*.5,H*.36,330)
    if v==0:spider(c,W*.5,H*.46,1.5);spider(c,W*.17,H*.28,.5);spider(c,W*.85,H*.66,.6)
    else:
        for x,y,k in((.28,.34,.8),(.68,.5,1.05),(.42,.76,.6),(.86,.2,.45)):spider(c,W*x,H*y,k)
def M_wraith(c,P,v=0):
    for i,(x,y,k) in enumerate(((.24,.9,.8),(.76,.9,.84),(.5,.98,1.14)) if v==0 else ((.5,1.0,1.3),)):
        x*=W;y*=H;c.glow(x,y-k*170,130*k,P[4],.45);col=mix((196,222,214),P[2],.25);c.poly([(x-k*70,y+20),(x-k*56,y-k*90),(x-k*46,y-k*190),(x-k*24,y-k*236),(x,y-k*246),(x+k*24,y-k*236),(x+k*46,y-k*190),(x+k*56,y-k*90),(x+k*70,y+20)],col,smooth=True,ang=90,tex=.16,shade='v',sh=-.5,al=.86);c.poly([(x-k*24,y-k*176),(x-k*20,y-k*216),(x,y-k*228),(x+k*20,y-k*216),(x+k*24,y-k*176),(x,y-k*158)],(14,26,28),smooth=True)
        for s in(-1,1):c.ell(x+s*k*9,y-k*196,k*4,k*4,P[4],edge=0);c.glow(x+s*k*9,y-k*196,k*18,P[4],.7)
        c.ring(x,y-k*226,k*23,k*5,GOD,ry=k*9)
def M_troll(c,P,v=0):
    x,y=W/2,H*1.0;col=[(112,118,92),(122,112,100)][v%2];c.poly([(x-190,y+10),(x-196,y-130),(x-150,y-246),(x-62,y-300),(x+62,y-300),(x+150,y-246),(x+196,y-130),(x+190,y+10)],col,smooth=True,ang=70,tex=.17,shade='v',sh=.5)
    c.poly([(x-60,y-290),(x-66,y-350),(x-34,y-392),(x+34,y-392),(x+66,y-350),(x+60,y-290),(x+28,y-252),(x-28,y-252)],lum(col,1.12),smooth=True,shade='v');c.poly([(x-60,y-342),(x+60,y-342),(x+52,y-328),(x-52,y-328)],lum(col,.5))
    for s in(-1,1):c.ell(x+s*24,y-330,6,5,(255,206,90),edge=0);c.poly([(x+s*16,y-284),(x+s*26,y-284),(x+s*22,y-308)],(240,230,200));c.poly([(x+s*150,y-246),(x+s*216,y-180),(x+s*226,y-40),(x+s*172,y-20),(x+s*164,y-140)],lum(col,.86),smooth=True,shade='v')
    c.line([(x-26,y-284),(x,y-290),(x+26,y-284)],6,(40,30,28));c.line([(x+206,y-20),(x+248,y-330)],26,WDD,smooth=False);c.ell(x+250,y-350,44,62,WDD,rot=8,ang=35)
def M_eye(c,P,v=0):
    x,y=W/2,H*.45;c.glow(x,y,290,(255,120,40),.85)
    for k,col in((1,(70,14,16)),(.88,(204,60,26)),(.7,(246,150,46)),(.5,(255,222,120))):c.poly([(x-236*k,y),(x-120*k,y-84*k),(x,y-112*k),(x+120*k,y-84*k),(x+236*k,y),(x+120*k,y+84*k),(x,y+112*k),(x-120*k,y+84*k)],col,smooth=True,tex=.14,ang=0)
    c.poly([(x,y-94),(x+21,y),(x,y+94),(x-21,y)],(14,6,8),smooth=True,tex=0)
    for i in range(16):a=i*math.pi/8+.2;q=c.r.uniform(150,200);c.line([(x+q*math.cos(a)*1.2,y+q*.62*math.sin(a)),(x+q*1.5*math.cos(a+.06),y+q*.9*math.sin(a+.06))],5,(240,120,44),al=.6,edge=0)
def M_cloak(c,P,v=0):
    col=[(92,120,92),(70,82,74),(120,132,124),(66,58,54)][v%4];x,y=W/2,H*.88;c.poly([(x-130,y),(x-96,y-150),(x-62,y-240),(x-44,y-310),(x,y-344),(x+44,y-310),(x+62,y-240),(x+96,y-150),(x+130,y),(x+60,y-14),(x,y+6),(x-60,y-14)],col,smooth=True,ang=90,shade='h',sh=.5,tex=.16);c.poly([(x-34,y-242),(x-30,y-296),(x,y-322),(x+30,y-296),(x+34,y-242),(x,y-216)],lum(col,.28),smooth=True)
    for i in(-70,-34,30,72):c.line([(x+i*.4,y-206),(x+i,y-100),(x+i*1.25,y-8)],5,lum(col,.62),al=.7,edge=0)
    c.poly([(x-14,y-212),(x,y-228),(x+14,y-212),(x,y-188)],(150,196,120));c.ring(x,y-208,17,3,(210,220,200));c.line([(x-150,y-336),(x-60,y-322),(x,y-340),(x+70,y-330),(x+150,y-352)],11,WDD)
def M_harp(c,P):
    x,y=W/2,H*.5;c.glow(x,y,200,P[4],.5);c.poly([(x-104,y+150),(x-84,y+150),(x+96,y-130),(x+116,y-150),(x+92,y-164),(x+70,y-140)],(222,222,210),ang=35)
    c.line([(x-96,y+148),(x-120,y+40),(x-104,y-70),(x-60,y-128),(x+20,y-118),(x+92,y-154)],17,(212,216,208));[c.line([(x-104+i*19,y-92+(-22 if 1<i<7 else 0)+i*-2),(x-84+i*21,y+118-i*31)],2.3,(255,250,220),smooth=False,edge=0) for i in range(1,8)];c.ell(x+98,y-158,17,17,GO)
def M_song(c,P,v=0):
    for i,(x,y,k) in enumerate(((.24,.5,1),(.42,.34,1.3),(.6,.5,1.1),(.78,.32,1.25))):
        x*=W;y*=H;c.glow(x,y,70*k,P[4],.5);c.ell(x,y+40*k,21*k,15*k,P[4],rot=-20);c.line([(x+18*k,y+36*k),(x+18*k,y-50*k)],6*k,P[4],smooth=False);c.poly([(x+18*k,y-52*k),(x+50*k,y-26*k),(x+40*k,y+4*k),(x+18*k,y-26*k)],P[4],smooth=False)
    strands(c,P[4],6,150)
def M_horn(c,P):
    x,y=W/2,H*.5;c.glow(x+150,y-96,160,P[4],.6);c.poly([(x+182,y-132),(x+206,y-52),(x+110,y-34),(x+30,y+34),(x-60,y+96),(x-170,y+92),(x-178,y+76),(x-80,y+60),(x-16,y-6),(x+60,y-84)],(236,222,190),smooth=True,ang=35,shade='v',sh=.5);c.ell(x+196,y-92,18,44,(92,62,40),rot=-16)
    for a,b,w in((116,-62,20),(4,24,16),(-96,80,13)):c.line([(x+a-w,y+b-w*1.3),(x+a+w*.7,y+b+w*1.5)],12,GO,smooth=False)
    c.line([(x-90,y+84),(x-20,y+170),(x+90,y+120),(x+112,y-38)],6,LE)
    for i in range(3):c.ring(x+230,y-100,40+i*34,4,P[4],ry=60+i*40,al=.5)
def M_lantern(c,P,n=1):
    for i,(x,y,k) in enumerate(((.5,.5,1.35),) if n==1 else ((.2,.4,.7),(.38,.56,.8),(.56,.36,.75),(.74,.54,.85),(.88,.34,.6))):
        x*=W;y*=H;c.glow(x,y,190*k,(255,206,104),.85);c.line([(x,y-76*k),(x,-10)],3,WDD,smooth=False);c.ring(x,y-88*k,13*k,4*k,GOD);c.poly([(x-38*k,y-52*k),(x,y-82*k),(x+38*k,y-52*k)],GOD);c.poly([(x-32*k,y-52*k),(x+32*k,y-52*k),(x+38*k,y+56*k),(x-38*k,y+56*k)],(255,226,140),tex=.05);c.poly([(x-42*k,y+56*k),(x+42*k,y+56*k),(x+34*k,y+72*k),(x-34*k,y+72*k)],GOD)
        for s in(-34,0,34):c.line([(x+s*.9*k,y-50*k),(x+s*1.06*k,y+56*k)],5*k,GOD,smooth=False)
def M_dwarf(c,P,v=0):
 # mineur nain : silhouette trapue, capuche, grande barbe, lanterne et pioche
 x,y=W*.5,H*1.02;co=(94,66,44);ho=(150,84,40);be=(196,132,62);sk=(222,172,132)
 shadow(c,x,H*.95,170)
 c.line([(x+96,y+10),(x+128,H*.2)],11,WD,smooth=False);c.poly([(x+62,H*.25),(x+98,H*.155),(x+150,H*.14),(x+196,H*.24),(x+150,H*.2),(x+110,H*.215)],ST)
 c.poly([(x-112,y+20),(x-104,H*.62),(x-66,H*.5),(x+66,H*.5),(x+104,H*.62),(x+112,y+20)],co,smooth=False)
 c.poly([(x-58,H*.52),(x-64,H*.3),(x-36,H*.16),(x,H*.11),(x+36,H*.16),(x+64,H*.3),(x+58,H*.52)],ho,smooth=True)
 c.ell(x,H*.345,39,38,sk);c.ell(x-15,H*.325,4.5,5.5,(30,22,20));c.ell(x+15,H*.325,4.5,5.5,(30,22,20))
 c.poly([(x-29,H*.285),(x-7,H*.295),(x-8,H*.31),(x-28,H*.305)],be,smooth=False);c.poly([(x+29,H*.285),(x+7,H*.295),(x+8,H*.31),(x+28,H*.305)],be,smooth=False)
 c.poly([(x-42,H*.37),(x-16,H*.395),(x,H*.385),(x+16,H*.395),(x+42,H*.37),(x+56,H*.6),(x+26,H*.76),(x,H*.86),(x-26,H*.76),(x-56,H*.6)],be,smooth=True)
 c.ell(x,H*.365,12,11,(206,140,106))
 c.ell(x+104,H*.63,20,18,sk)
 c.glow(x-112,H*.66,110,(255,214,120),.7);c.line([(x-112,H*.52),(x-112,H*.6)],5,(50,40,34),smooth=False);c.poly([(x-132,H*.6),(x-92,H*.6),(x-96,H*.78),(x-128,H*.78)],(70,56,44),smooth=False);c.ell(x-112,H*.69,11,16,(255,222,130));c.ell(x-108,H*.53,19,17,sk)
def M_pipe(c,P):
    x,y=W*.52,H*.64;c.line([(x-190,y-26),(x-90,y+6),(x+40,y+20)],13,WD);c.poly([(x+30,y-64),(x+114,y-64),(x+110,y+20),(x+84,y+46),(x+44,y+44),(x+26,y+14)],WDD,smooth=True,shade='h',sh=.6);c.ell(x+72,y-64,42,12,(240,120,50));c.glow(x+72,y-70,60,(255,160,70),.6)
    for i,(a,b,r) in enumerate(((74,-124,26),(30,-190,36),(-60,-236,46))):c.ring(x+a,y+b,r,8,mix(P[1],(255,255,255),.6),ry=r*.66,al=.75,blur=1.5)
def M_flowers(c,P,v=0):
    col=[(248,246,236),(236,206,90),(200,160,214)][v%3]
    for i in range(13):
        x=W*(.1+.8*i/12)+c.r.uniform(-16,16);y=H*c.r.uniform(.36,.66);c.line([(x,H*.96),(x+c.r.uniform(-14,14),y+70),(x,y)],5,(86,112,64));c.poly([(x,y+110),(x+40,y+70),(x+12,y+130)],(98,126,70));[c.ell(x+17*math.cos(j*1.257),y+17*math.sin(j*1.257),14,10,col,rot=j*72,shade='v') for j in range(5)];c.ell(x,y,8,8,GO)
def M_herb(c,P,v=0):
    x,y=W/2,H*.9;c.glow(x,H*.45,210,P[4],.5)
    for s in(-1,0,1):
        pts=[(x+s*12,y),(x+s*40,y-120),(x+s*(84 if s else 0),y-270)];c.line(pts,8,(74,104,56))
        for i in range(6):
            t=.25+i*.13;X=x+s*(12+72*t);Y=y-270*t
            for q in(-1,1):a=math.radians(-90+q*56+s*16);c.poly([(X,Y),(X+34*math.cos(a-.4),Y+34*math.sin(a-.4)),(X+76*math.cos(a),Y+76*math.sin(a)),(X+34*math.cos(a+.4),Y+34*math.sin(a+.4))],mix((110,150,84),P[4],.1*i*.5),smooth=True,shade='h',ang=35)
def M_orb(c,P,v=0):
    x,y=W/2,H*.46;c.glow(x,y,230,[P[4],(240,110,50)][v%2],.7);c.ell(x,y,124,124,(26,24,40),shade='v',sh=.6);c.ell(x,y+8,88,80,(92,44,70),blur=16,edge=0);c.ell(x+4,y+14,44,40,[(150,210,230),(250,150,60)][v%2],blur=14,edge=0);c.ell(x-44,y-58,26,16,(220,225,240),rot=-34,blur=4,al=.7,edge=0);c.poly([(x-84,y+96),(x+84,y+96),(x+112,y+168),(x-112,y+168)],GOD,ang=0,shade='v')
def M_basin(c,P):
    x,y=W/2,H*.56;c.glow(x,y-24,220,(200,240,250),.8);c.poly([(x-30,y+20),(x+30,y+20),(x+44,y+140),(x+84,y+160),(x-84,y+160),(x-44,y+140)],(150,164,164),shade='h',sh=.5);c.poly([(x-170,y-30),(x+170,y-30),(x+96,y+34),(x-96,y+34)],(176,190,190),smooth=False,shade='v');c.ell(x,y-30,170,36,(206,216,214));c.ell(x,y-30,148,27,(70,120,146));c.ell(x-20,y-33,80,11,(210,240,246),al=.8,blur=2,edge=0);[c.ell(x-60+i*40,y-90-((i*37)%60),4,4,(240,255,255),edge=0) for i in range(5)]
def M_chest(c,P,v=0):
    x,y=W/2,H*.8;shadow(c,y=y+6,rx=190);c.glow(x,y-130,210,(255,210,100),.75);c.poly([(x-150,y-112),(x-130,y-200),(x+130,y-200),(x+150,y-112)],WDD,ang=0,shade='v')
    for i in range(34):c.ell(x+c.r.uniform(-130,130),y-112+c.r.uniform(-26,12),15,10,lum(GO,c.r.uniform(.8,1.2)),rot=c.r.uniform(-30,30))
    c.poly([(x-154,y-100),(x+154,y-100),(x+146,y),(x-146,y)],WD,ang=0,shade='v')
    for a in(-120,0,120):c.poly([(x+a-12,y-102),(x+a+12,y-102),(x+a+12,y),(x+a-12,y)],GOD)
    c.ell(x,y-66,16,18,GO)
def M_hoard(c,P):
    for i in range(120):
        t=c.r.random();x=W*c.r.uniform(.04,.96);y=H*.98-abs(1-abs(x-W/2)/(W/2))*190*c.r.random();c.ell(x,y,15,9,lum(GO,c.r.uniform(.7,1.25)),rot=c.r.uniform(-40,40))
    blade(c,W*.34,H*.7,150,24,-26);c.poly([(W*.58,H*.62),(W*.6,H*.5),(W*.63,H*.57),(W*.66,H*.47),(W*.69,H*.57),(W*.72,H*.5),(W*.74,H*.62)],lum(GO,1.1));c.glow(W*.5,H*.66,260,(255,210,110),.45)
def boat(c,x,y,k,hull,sail=None,swan=0):
    T=lambda Q:[(x+k*a,y+k*b) for a,b in Q];c.poly(T([(-170,-40),(-120,-6),(120,-6),(176,-52),(140,40),(-130,40)]),hull,smooth=False,ang=0,shade='v',sh=.5)
    if sail:c.line(T([(0,0),(0,-230)]),7*k,WDD,smooth=False);c.poly(T([(8,-222),(112,-180),(118,-60),(8,-40)]),sail,smooth=False,shade='h');c.poly(T([(-8,-200),(-84,-60),(-8,-46)]),lum(sail,.85))
    if swan:c.line(T([(150,-30),(196,-110),(168,-176),(200,-196)]),22*k,hull);c.poly(T([(190,-206),(240,-190),(200,-182)]),GO);c.poly(T([(-150,-34),(-60,-110),(40,-60),(-40,-20)]),lum(hull,.92),smooth=True,shade='v')
    c.line(T([(-160,46),(0,54),(160,46)]),5*k,(255,255,255),al=.5,edge=0)
def M_boat(c,P,v=0):
    if v==0:boat(c,W/2,H*.76,1,WD,None);c.line([(W*.42,H*.4),(W*.58,H*.86)],8,WDD,smooth=False)
    elif v==1:boat(c,W/2,H*.76,1,(236,236,228),None,1)
    elif v==2:
        for x,y,k in((.26,.64,.5),(.76,.66,.55),(.48,.82,.95)):boat(c,W*x,H*y,k,WD,(226,206,160))
def M_barrels(c,P):
    for x,y,k,r in((.26,.72,.8,-14),(.74,.7,.8,12),(.5,.84,1.1,-4)):
        x*=W;y*=H;c.ell(x,y+40*k,96*k,18*k,(255,255,255),al=.35,blur=4,edge=0);c.poly([(x-54*k,y-96*k),(x+54*k,y-96*k),(x+70*k,y-26*k),(x+54*k,y+44*k),(x-54*k,y+44*k),(x-70*k,y-26*k)],WD,smooth=True,shade='h',sh=.55);c.ell(x,y-94*k,54*k,14*k,lum(WD,1.3))
        for q in(-66,-26,16):c.line([(x-66*k,y+q*k),(x,y+q*k+8*k),(x+66*k,y+q*k)],8*k,STD)
def M_bridge(c,P):
    y=H*.64;col=mix((170,160,146),P[2],.3);c.poly([(-10,y-10),(W*.3,y-52),(W*.5,y-62),(W*.7,y-52),(W+10,y-10),(W+10,y+30),(W*.84,y+120),(W*.8,y+30),(W*.66,y+4),(W*.56,y+22),(W*.52,y+124),(W*.48,y+124),(W*.44,y+22),(W*.34,y+4),(W*.2,y+30),(W*.16,y+120),(-10,y+30)],col,ang=0,shade='v',sh=.4)
def M_rope(c,P):
    x,y=W/2,H*.56
    for i in range(7):c.ring(x,y+20,168-i*20,15,lum((206,212,200),1-.1*(i%2)),ry=84-i*10.5)
    c.line([(x+166,y+20),(x+214,y-60),(x+150,y-150),(x+220,-20)],14,(206,212,200));[c.line([(x-160+i*24,y+8+abs(i-6.5)*-2),(x-150+i*24,y+24)],3,(150,156,146),al=.5) for i in range(0)]
def M_mail(c,P):
    x,y=W/2,H*.52;c.glow(x,y,210,(230,240,250),.6);p=[(x-50,y-160),(x,y-136),(x+50,y-160),(x+150,y-110),(x+126,y-40),(x+88,y-56),(x+96,y+150),(x-96,y+150),(x-88,y-56),(x-126,y-40),(x-150,y-110)];m=c.mask(lambda cv,q:cv.drawPath(path(p),q));c.lay(m,(206,214,222),ang=35,shade='h',sh=.4)
    def f(cv,q):
        q.setStyle(skia.Paint.kStroke_Style);q.setStrokeWidth(1.8)
        for j in range(26):
            for i in range(26):cv.drawCircle(x-156+i*12.4+(j%2)*6,y-160+j*12.4,6,q)
    c.lay(c.mask(f)*m,(112,122,136),edge=0,al=.8)
def M_belt(c,P):
    x,y=W/2,H*.5;c.ring(x,y,190,34,lum(GO,.7),ry=84);c.ring(x,y-4,190,20,GO,ry=84)
    for i in range(9):a=math.radians(18+i*18);X,Y=x+190*math.cos(a),y+84*math.sin(a);c.poly([(X,Y-22),(X+16,Y),(X,Y+22),(X-16,Y)],(120,190,140) if i%2 else (240,236,220),shade='v')
    c.glow(x,y+80,120,(255,220,120),.5)
def M_helm(c,P,v=0):
    x,y=W/2,H*.56;col=[ST,GO,STD][v%3];c.poly([(x-104,y+96),(x-116,y-20),(x-76,y-120),(x,y-158),(x+76,y-120),(x+116,y-20),(x+104,y+96),(x+52,y+112),(x+44,y+14),(x+14,y+6),(x+10,y+70),(x-10,y+70),(x-14,y+6),(x-44,y+14),(x-52,y+112)],col,smooth=False,ang=90,shade='h',sh=.5);c.poly([(x-12,y-170),(x+12,y-170),(x+12,y+4),(x-12,y+4)],GO if v!=1 else GOD,shade='v')
    if v==0:
        for s in(-1,1):c.poly([(x+s*100,y-50),(x+s*190,y-176),(x+s*156,y-90),(x+s*176,y-70),(x+s*134,y-30),(x+s*110,y-10)],(236,232,220),ang=35)
    if v==2:[c.poly([(x-90+i*36,y-34),(x-72+i*36,y-62),(x-54+i*36,y-34)],GO) for i in range(5)]
    c.poly([(x-116,y-24),(x+116,y-24),(x+114,y-6),(x-114,y-6)],GOD,ang=0)
def M_crown(c,P,v=0):
    x,y=W/2,H*.52;col=[GO,(150,150,160),(206,140,60)][v%3];c.glow(x,y,200,P[4],.55);c.poly([(x-140,y+70),(x-156,y-60),(x-96,y-4),(x-76,y-106),(x-30,y-16),(x,y-136),(x+30,y-16),(x+76,y-106),(x+96,y-4),(x+156,y-60),(x+140,y+70)],col,ang=35,shade='h',sh=.4);c.poly([(x-142,y+46),(x+142,y+46),(x+138,y+84),(x-138,y+84)],lum(col,.75),ang=0)
    for i in range(5):c.ell(x-100+i*50,y+65,11,11,[(176,40,46),(60,110,140)][i%2],shade='v')
def M_antler(c,P):
    x,y=W/2,H*.6;c.glow(x,y-60,220,P[4],.55)
    for s in(-1,1):
        c.line([(x+s*26,y+40),(x+s*70,y-50),(x+s*96,y-150),(x+s*60,y-240)],15,WD)
        for a,b,d,e in((60,-30,130,-56),(84,-90,164,-130),(96,-150,150,-216)):c.line([(x+s*a,y+b),(x+s*(a+d)/2,y+(b+e)/2+12),(x+s*d,y+e)],11,WD)
        for a,b in((120,-60),(150,-126),(66,-236)):[c.ell(x+s*a+c.r.uniform(-14,14),y+b+c.r.uniform(-12,12),13,8,c.r.choice([(214,120,50),(190,60,44),(226,176,70)]),rot=c.r.uniform(0,90)) for _ in range(4)]
    c.poly([(x-72,y+66),(x-62,y+24),(x,y+4),(x+62,y+24),(x+72,y+66),(x,y+84)],GO,smooth=True,ang=0,shade='v')
def M_bear(c,P,v=0):
    x,y=W/2,H*1.0;col=[(84,58,42),(120,82,54)][v%2];c.poly([(x-220,y),(x-200,y-150),(x-130,y-236),(x-96,y-320),(x-116,y-376),(x-66,y-380),(x-46,y-356),(x+46,y-356),(x+66,y-380),(x+116,y-376),(x+96,y-320),(x+130,y-236),(x+200,y-150),(x+220,y)],col,smooth=True,ang=90,tex=.2,shade='v',sh=.4);c.ell(x,y-262,52,42,lum(col,1.45),shade='v');c.ell(x,y-280,20,14,(26,18,16))
    for s in(-1,1):c.ell(x+s*46,y-310,8,8,(246,200,90),edge=0);c.ell(x+s*46,y-310,4,5,(20,12,10),edge=0);c.line([(x+s*150,y-90),(x+s*164,y-20)],8,lum(col,.6),al=.6)
    c.line([(x-18,y-238),(x,y-248),(x+18,y-238)],5,(26,18,16))
    for s in(-1,1):c.line([(x+s*66,y-332),(x+s*30,y-320)],8,lum(col,.5))
def M_dogs(c,P):
    for x,y,k,cc in((.24,.84,.8,(196,170,130)),(.52,.92,1.05,(140,96,60)),(.8,.84,.8,(220,206,180))):wolf(c,W*x,H*y,k,cc,(60,40,30))
def M_hive(c,P):
    x,y=W/2,H*.82
    for i in range(6):r=104-i*(5+i*2.4);c.ell(x,y-20-i*38,r,27,lum((216,162,78),1-.03*(i%2)),ang=0,shade='v')
    c.ell(x,y-26,22,20,(50,30,20));c.line([(x-40,y+14),(x-30,y+40),(x-44,y+66)],15,(240,170,50))
    for i in range(12):X,Y=W*c.r.uniform(.12,.88),H*c.r.uniform(.12,.66);c.ell(X,Y,9,6,(240,190,60));c.line([(X-2,Y-6),(X-2,Y+6)],3,(50,32,22),smooth=False,edge=0);c.ell(X-4,Y-9,8,4,(255,255,255),al=.7,rot=-30,edge=0)
def M_goats(c,P):
    for x,y,k in((.3,.66,.7),(.66,.82,1.05)):
        T=lambda Q:[(W*x+k*a,H*y+k*b) for a,b in Q];col=(226,218,200)
        for a in(-62,-40,34,54):c.line(T([(a,-40),(a+4,44)]),11*k,lum(col,.75),smooth=False)
        c.poly(T([(-84,-96),(-20,-106),(46,-104),(70,-140),(96,-158),(128,-128),(112,-112),(92,-112),(76,-56),(40,-34),(-60,-34),(-86,-60)]),col,smooth=True,ang=90,shade='v',tex=.16);c.line(T([(92,-154),(70,-196),(36,-190)]),9*k,WDD);c.line(T([(104,-112),(104,-84)]),7*k,(240,234,220))
def M_cave(c,P,v=0):
    x,y=W/2,H*.84;c.poly([(x-130,y),(x-122,y-110),(x-70,y-190),(x+20,y-206),(x+96,y-156),(x+132,y-60),(x+136,y)],(18,12,16),smooth=True,tex=.05)
    for i,(a,b) in enumerate(((-60,-60),(-20,-96),(40,-70),(74,-40)) if v==0 else ()):[c.ell(x+a+s*8,y+b,4,4,(255,206,90),edge=0) for s in(-1,1)];c.glow(x+a,y+b,24,(255,190,80),.5)
def M_lair(c,P):M_cave(c,P);[c.line([(W/2+s*150,H*.9),(W/2+s*160,H*.5)],9,WDD,smooth=False) or c.ell(W/2+s*160,H*.47,20,24,(230,222,196),shade='v') or [c.ell(W/2+s*160+q*7,H*.47,5,6,(30,20,20),edge=0) for q in(-1,1)] for s in(-1,1)]
def M_storm(c,P):
    for i in range(5):c.ell(W*(.1+.2*i),H*.14+(i%2)*18,110,56,mix(P[3],P[2],.3+.1*(i%3)),shade='v',ang=0)
    for x in(.36,.68):X=W*x;c.glow(X,H*.44,150,(240,240,255),.6);c.poly([(X,H*.2),(X+36,H*.2),(X+10,H*.42),(X+40,H*.42),(X-26,H*.76),(X-4,H*.5),(X-32,H*.5)],(255,250,210),edge=0)
    def f(cv,p):
        p.setStyle(skia.Paint.kStroke_Style);p.setStrokeWidth(2)
        for i in range(110):x,y=c.r.uniform(0,W),c.r.uniform(0,H);cv.drawLine(x,y,x-12,y+36,p)
    c.many(f,(220,228,236),al=.45,edge=0)
def M_lights(c,P,v=0):
    for i in range(7):
        x,y=W*(.1+.13*i)+c.r.uniform(-16,16),H*c.r.uniform(.5,.8);h=c.r.uniform(40,84);c.glow(x,y-h*.4,90,P[4],.8);c.poly([(x-h*.22,y),(x-h*.2,y-h*.4),(x,y-h),(x+h*.2,y-h*.4),(x+h*.22,y)],mix(P[4],(255,255,255),.5),smooth=True,edge=0,al=.85)
        if v:c.ell(x,y+26,26,9,(190,214,196),al=.5,blur=3,edge=0)
def M_fog(c,P):
    for i in range(6):c.fog(H*(.24+.13*i),36,mix(P[1],(255,255,255),.3),.55)
    for x,k in((.36,.5),(.62,.34)):c.poly([(W*x-36*k,H*.84),(W*x-30*k,H*.84-130*k),(W*x,H*.84-190*k),(W*x+30*k,H*.84-130*k),(W*x+36*k,H*.84)],mix(P[2],P[3],.4),smooth=True,al=.7)
def M_trees(c,P,v=0):
    for x in(.22,.5,.79):
        X=W*x;k=1.15 if x==.5 else .85;c.line([(X-10,H*.9),(X+6,H*.6),(X-4,H*.34)],30*k,WDD,shade='h')
        for s in(-1,1):c.line([(X,H*.52),(X+s*40*k,H*.4),(X+s*70*k,H*.34)],13*k,WDD)
        for a,b,r in((0,-.02,76),(-62,.06,54),(62,.06,56),(-26,-.1,54),(34,-.1,52)):fan(c,X+a*k,H*(.34+b)+r*.5*k,r*k,[(214,164,70),(98,128,74),(70,66,60)][v%3],[(250,214,130),(150,176,110),(110,104,92)][v%3],11,-175,-5)
def M_badtree(c,P):
    x=W/2;c.poly([(x-60,H*.92),(x-34,H*.6),(x-50,H*.36),(x-20,H*.3),(x+22,H*.3),(x+48,H*.38),(x+32,H*.62),(x+66,H*.92)],(52,44,40),smooth=True,ang=90,tex=.2,shade='h',sh=.5)
    for s in(-1,1):
        for a,b,d,e in((40,.36,170,.2),(30,.32,110,.06),(44,.46,210,.42)):c.line([(x+s*a,H*b),(x+s*(a+d)/2,H*(b+e)/2-16),(x+s*d,H*e)],13,(46,38,36));c.line([(x+s*(a+d)/2,H*(b+e)/2-10),(x+s*(d-10),H*(e+.1))],6,(46,38,36))
        c.poly([(x+s*10,H*.5),(x+s*26,H*.46),(x+s*24,H*.53)],(240,190,80),edge=0)
    c.poly([(x-20,H*.62),(x,H*.58),(x+20,H*.62),(x+10,H*.7),(x-10,H*.7)],(16,10,10),smooth=True)
def M_birch(c,P):
    for i in range(7):
        x=W*(.08+.14*i);w=c.r.uniform(18,32);c.poly([(x-w/2,-10),(x+w/2,-10),(x+w*.6,H*.9),(x-w*.6,H*.9)],(228,226,212),shade='h',sh=.4);[c.line([(x-w*.4,y),(x-w*.05,y+3)],4,(90,84,76),smooth=False,al=.8) for y in range(10,int(H*.86),c.r.randrange(38,60))]
    for i in range(34):c.ell(W*c.r.random(),H*c.r.uniform(0,.5),16,9,c.r.choice([(236,190,80),(246,214,110),(214,160,60)]),rot=c.r.uniform(0,180))
def M_tomb(c,P,v=0):
    c.poly([(W*.14,H*.86),(W*.26,H*.62),(W*.5,H*.5),(W*.74,H*.62),(W*.86,H*.86)],mix(P[2],(110,120,80),.3),smooth=True,ang=0,shade='v');c.poly([(W*.42,H*.86),(W*.42,H*.68),(W*.58,H*.68),(W*.58,H*.86)],(20,18,22));c.poly([(W*.38,H*.69),(W*.62,H*.69),(W*.61,H*.63),(W*.39,H*.63)],(150,146,136),ang=0)
    for s in(-1,1):c.poly([(W*.5+s*60-14,H*.86),(W*.5+s*60-12,H*.68),(W*.5+s*60+12,H*.68),(W*.5+s*60+14,H*.86)],(140,138,130));c.poly([(W*.5+s*250-16,H*.88),(W*.5+s*250-10,H*.5),(W*.5+s*250+12,H*.48),(W*.5+s*250+18,H*.88)],mix((120,120,116),P[2],.3),ang=90)
def M_statue(c,P):
    for s in(-1,1):
        x=W/2+s*190;c.poly([(x-60,H*.9),(x-52,H*.36),(x-26,H*.2),(x,H*.12),(x+26,H*.2),(x+52,H*.36),(x+60,H*.9)],mix((166,164,154),P[2],.3),smooth=True,ang=90,shade='h',sh=.5);c.ring(x,H*.2,24,5,(140,138,128),ry=8);c.line([(x-s*46,H*.44),(x-s*8,H*.4)],14,(140,138,128));c.line([(x-s*52,H*.86),(x-s*52,H*.28)],9,(120,118,110),smooth=False)
def M_drum(c,P):
    for x,y,k in((.24,.72,.7),(.76,.72,.7),(.5,.8,1.25)):
        x*=W;y*=H;c.poly([(x-90*k,y-60*k),(x+90*k,y-60*k),(x+76*k,y+56*k),(x-76*k,y+56*k)],(120,44,36),shade='h',sh=.5);c.ell(x,y-60*k,90*k,26*k,(222,200,158),shade='v');[c.line([(x-84*k+i*28*k,y-50*k),(x-72*k+((i+1)%7)*24*k,y+52*k)],4*k,CL,smooth=False) for i in range(6)]
        for i in range(2):c.ring(x,y-66*k,(110+i*40)*k,4,P[4],ry=(40+i*18)*k,al=.5)
def M_sack(c,P):
    for x,y,k in((.28,.84,.9),(.72,.84,.95),(.5,.88,1.2)):
        x*=W;y*=H;c.poly([(x-76*k,y),(x-84*k,y-70*k),(x-34*k,y-130*k),(x+34*k,y-130*k),(x+84*k,y-70*k),(x+76*k,y)],(186,154,108),smooth=True,shade='h',sh=.5);c.poly([(x-34*k,y-126*k),(x-50*k,y-168*k),(x,y-156*k),(x+50*k,y-168*k),(x+34*k,y-126*k)],(166,132,90));c.line([(x-36*k,y-128*k),(x+36*k,y-128*k)],8*k,LE)
def M_market(c,P):
    for x,col in((.22,(168,58,46)),(.78,(60,98,120)),(.5,(196,150,64))):
        X=W*x;y=H*(.82 if x!=.5 else .9);k=.84 if x!=.5 else 1.1;[c.line([(X+s*96*k,y),(X+s*96*k,y-170*k)],9*k,WDD,smooth=False) for s in(-1,1)];c.poly([(X-90*k,y-60*k),(X+90*k,y-60*k),(X+90*k,y),(X-90*k,y)],WD,ang=0)
        for i in range(6):c.poly([(X+(-120+i*40)*k,y-150*k),(X+(-80+i*40)*k,y-150*k),(X+(-62+i*25)*k,y-214*k),(X+(-88+i*29)*k,y-214*k)],col if i%2 else (238,226,196))
        for i in range(8):c.ell(X+(-76+i*22)*k,y-68*k,14*k,12*k,c.r.choice([(200,80,50),(226,176,70),(110,140,70)]),shade='v')
def M_lightdoor(c,P):c.glow(W/2,H*.5,240,P[4],.8)
def M_rain(c,P):M_storm(c,P)
def M_toy(c,P):
    x,y=W/2,H*.82;horse(c,x-30,y-34,.95,(176,64,48),None,(240,206,120));c.line([(x-190,y-30),(x-60,y+22),(x+60,y+22),(x+180,y-40)],17,(70,104,120));bird(c,W*.84,H*.26,.42,(226,176,70),-14);c.poly([(W*.1,H*.86),(W*.1,H*.74),(W*.16,H*.66),(W*.22,H*.74),(W*.22,H*.86)],(214,160,70));c.ell(W*.86,H*.8,30,30,(80,120,90),shade='v')
def M_chain(c,P):
    for i in range(9):c.ring(W*(.14+.09*i),H*(.3+.05*i)+(-10 if i%2 else 10),30,10,STD,ry=18,rot=20+(i%2)*60)
    M_door(c,P,2)
def M_twofaces(c,P):
    for s,col,e in((-1,(236,232,222),(60,80,100)),(1,(70,40,80),(250,170,80))):
        x=W/2+s*62;y=H*.46;c.poly([(W/2+s*4,y-150),(x+s*64,y-130),(x+s*86,y-20),(x+s*58,y+90),(W/2+s*4,y+150)],col,smooth=False,ang=90,shade='v');c.poly([(x-24,y-20),(x+24,y-34 if s>0 else y-12),(x+22,y-2),(x-22,y-2)],e);c.line([(W/2+s*16,y+70),(x,y+(84 if s<0 else 62)),(x+s*36,y+(60 if s<0 else 84))],7,e);c.line([(x+s*84,y-50),(x+s*170,y-20),(x+s*150,y+80)],9,GO)
def M_prism(c,P):
    x,y=W/2,H*.48
    for i,col in enumerate(((200,60,60),(226,140,60),(236,210,90),(110,170,100),(80,140,180),(120,80,160))):c.poly([(x+40,y-24+i*9),(W+10,y-150+i*50),(W+10,y-100+i*50),(x+40,y-15+i*9)],col,al=.8,edge=0,ang=0)
    c.poly([(-10,y-60),(x-50,y-6),(x-50,y+10),(-10,y-30)],(255,255,250),al=.85,edge=0);c.poly([(x,y-130),(x+120,y+84),(x-120,y+84)],(230,236,240),shade='h',sh=.4,al=.8);c.line([(x,y-130),(x+120,y+84),(x-120,y+84),(x,y-130)],5,(255,255,255),smooth=False)
def M_hands(c,P,v=0):
    for s in(-1,1):
        x=W/2+s*120;y=H*.56;col=[(214,166,130),(196,146,110)][s>0];c.poly([(x+s*200,y-40),(x+s*70,y-38),(x,y-46),(x-s*84,y-24),(x-s*90,y-4),(x-s*20,y),(x-s*70,y+14),(x-s*64,y+30),(x,y+34),(x+s*70,y+46),(x+s*200,y+54)],col,smooth=True,ang=0,shade='v');c.poly([(x+s*80,y-56),(x+s*260,y-60),(x+s*260,y+72),(x+s*80,y+60)],[(70,90,110),(120,50,44)][s>0],ang=90,shade='v')
    c.glow(W/2,H*.5,130,P[4],.5)
def M_round(c,P):
    x,y=W/2,H*.7;c.ell(x,y,230,60,WD,ang=0,shade='v');c.ell(x,y-10,230,58,lum(WD,1.25),ang=0);[c.poly([(x+250*math.cos(a)-24,y+70*math.sin(a)+10),(x+250*math.cos(a)-20,y+70*math.sin(a)-96),(x+250*math.cos(a)+20,y+70*math.sin(a)-96),(x+250*math.cos(a)+24,y+70*math.sin(a)+10)],WDD,ang=90,shade='h') for a in (math.pi*1.1,math.pi*1.3,math.pi*1.7,math.pi*1.9)]
    c.glow(x,y-60,170,P[4],.7);[c.poly([(x+a-7,y-10),(x+a-7,y-60),(x+a+7,y-60),(x+a+7,y-10)],(240,230,204)) or flame(c,x+a,y-58,26,0) for a in(-40,0,40)]
def M_weave(c,P):
    x,y=W/2,H*.5;c.poly([(x-150,y-160),(x-134,y-160),(x-134,y+170),(x-150,y+170)],WDD);c.poly([(x+134,y-160),(x+150,y-160),(x+150,y+170),(x+134,y+170)],WDD);c.line([(x-166,y-150),(x+166,y-150)],15,WD,smooth=False);[c.line([(x-124+i*12.4,y-144),(x-124+i*12.4,y+150)],2.4,(236,230,210),smooth=False,edge=0) for i in range(21)];c.poly([(x-126,y+10),(x+126,y+2),(x+126,y+150),(x-126,y+150)],(104,136,112),ang=0,shade='v');[c.line([(x-124,y+30+i*22),(x-60,y+22+i*22),(x,y+34+i*22),(x+60,y+22+i*22),(x+124,y+30+i*22)],4,(206,214,180),edge=0) for i in range(5)];c.poly([(x+20,y-20),(x+80,y-30),(x+130,y-22),(x+80,y-12)],WD)
def M_soil(c,P):
    x,y=W/2,H*.8;c.poly([(x-100,y),(x-100,y-96),(x+100,y-96),(x+100,y)],(196,196,186),ang=0,shade='h',sh=.4);c.poly([(x-110,y-96),(x+110,y-96),(x+104,y-116),(x-104,y-116)],(216,216,204));c.ell(x,y-116,96,20,(70,50,36));c.line([(x,y-116),(x-6,y-190),(x,y-240)],7,(96,120,70));[c.poly([(x,y-170-i*26),(x+s*58,y-206-i*26),(x+s*20,y-164-i*26)],(226,190,90),smooth=True,shade='h') for i in range(3) for s in(-1,1)];c.glow(x,y-220,130,P[4],.6);c.poly([(x-14,y-70),(x,y-88),(x+14,y-70),(x+8,y-34),(x-8,y-34)],GO)
def M_none(c,P):pass
def M_dark(c,P):
    for i in range(5):a=i*1.256-.6;c.line([(W/2,H*.9),(W/2+180*math.cos(a-1.57)*.6,H*.5),(W/2+320*math.cos(a-1.57),H*.5-240*abs(math.sin(a-.3)))],38,mix(P[3],(10,6,14),.5),al=.55,blur=9,edge=0)
    c.ell(W/2,H*.34,54,54,(16,10,20),blur=3);c.ring(W/2,H*.34,58,5,P[4],al=.9);c.glow(W/2,H*.34,140,P[4],.5)
def M_mush(c,P,v):
    shadow(c,rx=170)
    for x,y,k in((W*.34,H*.86,.75),(W*.66,H*.87,.9),(W*.5,H*.9,1.35)):
        c.poly([(x-14*k,y),(x-9*k,y-70*k),(x+9*k,y-70*k),(x+14*k,y)],(238,230,206),ang=90,shade='h')
        c.poly([(x-52*k,y-62*k),(x-44*k,y-92*k),(x-18*k,y-116*k),(x+18*k,y-116*k),(x+44*k,y-92*k),(x+52*k,y-62*k),(x,y-54*k)],(206,222,214),ang=0,shade='v')
        for dx,dy in((-22,-88),(4,-100),(24,-82)):c.ell(x+dx*k,y+dy*k,6*k,4.5*k,(246,250,240))

# ---------- personnages : figures originales, en buste, même peinture que les décors ----------
SK=[(232,190,154),(214,164,124),(240,206,176),(190,138,100)]
def arm(c,x0,y0,x1,y1,x2,y2,w,col,sk,k=1):
    c.line([(x0,y0),(x1,y1),(x2,y2)],w*k,col,smooth=True);c.ell(x2,y2,12*k,12*k,sk)
def fig(c,x,y,k=1,sk=0,coat=(74,92,60),tun=(150,124,82),hair=(92,58,34),cut='short',hood=None,helm=None,beard=None,ears=0,fem=0,hat=None,look=0,belt=1,wide=1):
    # (x,y) : centre du visage
    s=SK[sk] if isinstance(sk,int) else sk;Q=lambda *p:[(x+a*k,y+b*k) for a,b in p];w=(92 if not fem else 78)*wide;L=look*5*k;dk=lum(coat,.7)
    if cut=='long' and not hood:c.poly(Q((-38,-30),(-50,20),(-54,92),(-30,120),(30,120),(54,92),(50,20),(38,-30),(0,-52)),lum(hair,.82),smooth=True)
    c.poly(Q((-w-22,330),(-w-4,130),(-w+14,84),(-30,58),(30,58),(w-14,84),(w+4,130),(w+22,330)),coat,smooth=False,shade='h',sh=.35)
    c.poly(Q((-34,60),(34,60),(44,330),(-44,330)),tun,shade='v',sh=.3)
    c.line(Q((-36,60),(-44,330)),5*k,dk,smooth=False);c.line(Q((36,60),(44,330)),5*k,dk,smooth=False)
    if belt:c.poly(Q((-46,196),(46,196),(47,216),(-47,216)),LE);c.ring(x,y+206*k,10*k,4*k,GO)
    c.poly(Q((-17,30),(17,30),(22,72),(0,84),(-22,72)),lum(s,.86))
    if hood:c.poly(Q((-74,92),(-60,30),(-58,-30),(-34,-72),(4,-86),(38,-70),(58,-28),(60,30),(74,92),(30,112),(-30,112)),hood,smooth=True,shade='v',sh=.4);c.ell(x,y+2*k,43*k,54*k,lum(hood,.5),edge=0)
    if ears:
        for q in(-1,1):c.poly(Q((q*34,-6),(q*58,-30),(q*38,16)),s)
    elif not hood and not helm:[c.ell(x+q*37*k,y+4*k,8*k,11*k,lum(s,.92)) for q in(-1,1)]
    c.poly(Q((-36,-26),(-36,10),(-24,38),(0,50),(24,38),(36,10),(36,-26),(0,-48)),s,smooth=True,shade='h',sh=.16)
    for q in(-1,1):
        c.ell(x+q*14.5*k+L,y-2*k,3.9*k,5*k,(34,24,22),edge=0);c.line([(x+q*22*k+L,y-15*k),(x+q*8*k+L,y-(15+(0 if fem else 1.5))*k)],3.8*k,lum(beard or hair,.72),smooth=False,edge=0)
    c.line([(x+1*k+L,y+1*k),(x+5*k+L,y+15*k),(x-1*k+L,y+16*k)],2.6*k,lum(s,.72),edge=0);c.line([(x-9*k+L,y+27*k),(x+L,y+29*k),(x+9*k+L,y+26*k)],3*k,(166,84,74) if fem else lum(s,.6),edge=0)
    if fem:[c.ell(x+q*22*k,y+14*k,8*k,6*k,(226,142,120),al=.45,blur=3,edge=0) for q in(-1,1)]
    if beard:c.poly(Q((-37,6),(-22,22),(0,20),(22,22),(37,6),(36,44),(20,76),(0,96) ,(-20,76),(-36,44)),beard,smooth=True,shade='v',sh=.3);c.ell(x+L,y+29*k,9*k,4*k,(150,80,70),edge=0)
    if helm:c.poly(Q((-42,-14),(-40,-46),(-20,-74),(0,-90),(20,-74),(40,-46),(42,-14),(26,-22),(6,-22),(4,12),(-4,12),(-6,-22),(-26,-22)),helm,shade='h',sh=.5);c.line(Q((-42,-18),(42,-18)),5*k,GOD,smooth=False)
    elif hat:c.poly(Q((-66,-24),(-40,-34),(40,-34),(66,-24),(40,-18),(-40,-18)),hat,smooth=True);c.poly(Q((-36,-32),(-30,-70),(0,-82),(30,-70),(36,-32)),lum(hat,1.12),smooth=True)
    elif not hood:
        if cut=='bald':pass
        elif cut in('long',):c.poly(Q((0,-60),(-28,-54),(-44,-22),(-46,30),(-42,74),(-33,60),(-37,16),(-33,-10),(-20,-30),(0,-42)),hair,smooth=True);c.poly(Q((0,-60),(28,-54),(44,-22),(46,30),(42,74),(33,60),(37,16),(33,-10),(20,-30),(0,-42)),lum(hair,.94),smooth=True)
        elif cut=='bun':c.ell(x,y-66*k,22*k,18*k,hair);c.poly(Q((-40,8),(-44,-20),(-28,-50),(0,-58),(28,-50),(44,-20),(40,8),(30,-16),(0,-34),(-30,-16)),hair,smooth=True)
        else:c.poly(Q((-41,2),(-44,-26),(-26,-56),(4,-62),(32,-52),(44,-24),(40,2),(32,-18),(10,-34),(-16,-28),(-32,-16)),hair,smooth=True)
EG=(226,196,120);EB=(96,64,40);ED=(54,42,40)
def quiver(c,x,y,k=1):c.line([(x+50*k,y+150*k),(x+84*k,y+8*k)],30*k,LE,smooth=False);[c.line([(x+(76+i*9)*k,y+4*k),(x+(84+i*11)*k,y-38*k)],6*k,[(226,222,206),(196,74,54),(226,222,206)][i]) for i in range(3)]
def bowman(c,x,y,k,coat,tun,**o):
    quiver(c,x-4,y+10,k);fig(c,x,y,k,coat=coat,tun=tun,**o);s=SK[o.get('sk',0)]
    bx=x-168*k;c.line([(bx+34*k,y-128*k),(bx-8*k,y-60*k),(bx-18*k,y+52*k),(bx-8*k,y+164*k),(bx+34*k,y+232*k)],10*k,WD);c.line([(bx+34*k,y-128*k),(bx+34*k,y+232*k)],2.4*k,(240,236,220),smooth=False,edge=0)
    arm(c,x-78*k,y+112*k,x-120*k,y+120*k,bx-14*k,y+56*k,34,lum(coat,.86),s,k)
def spear(c,x,y0,y1,k=1):c.line([(x,y1),(x,y0)],9*k,WD,smooth=False);c.poly([(x-13*k,y0),(x,y0-50*k),(x+13*k,y0),(x,y0+12*k)],ST)
def guard(c,x,y,k,coat,tun,sh=None,**o):
    spear(c,x+134*k,y-120*k,H+30,k);fig(c,x,y,k,coat=coat,tun=tun,**o);s=SK[o.get('sk',0)];arm(c,x+78*k,y+112*k,x+112*k,y+168*k,x+134*k,y+128*k,34,lum(coat,.86),s,k)
    if sh:c.ell(x-72*k,y+190*k,74*k,84*k,sh,shade='h',sh=.4);c.ring(x-72*k,y+190*k,70*k,9*k,GOD,ry=80*k);c.ell(x-72*k,y+190*k,16*k,18*k,GO)
X0=W*.5;Y0=H*.42
def M_p_archer(c,P,v=0):
    o=[dict(coat=(58,92,56),tun=(132,112,66),hair=EG,cut='long',ears=1),dict(coat=(150,84,58),tun=(206,176,124),hair=EB,beard=(112,72,42),sk=1),dict(coat=(46,92,112),tun=(206,196,160),hair=(150,96,50),cut='long'),dict(coat=(66,78,62),tun=(110,96,70),hood=(54,70,50),hair=ED,ears=0)][v%4];bowman(c,X0+14,Y0,1,**o)
def M_p_guard(c,P,v=0):
    o=[dict(coat=(66,104,62),tun=(206,176,84),helm=(206,186,120),hair=EG,cut='long',ears=1,sh=(60,110,70)),dict(coat=(70,84,126),tun=(226,206,140),hood=None,helm=(190,200,212),hair=EG,cut='long',ears=1),dict(coat=(122,88,66),tun=(186,152,108),helm=(150,150,150),hair=EB,beard=(120,76,44),sk=1,sh=(150,70,48)),dict(coat=(92,70,52),tun=(150,110,70),hair=ED,beard=(64,44,34),sk=3,cut='long',sh=(112,76,46),wide=1.25)][v%4]
    sh=o.pop('sh',None)
    for q,dx in((.62,-212),(.62,214)):
        p=dict(o);guard(c,X0+dx,Y0+52,q,p.pop('coat'),p.pop('tun'),sh,**p)
    guard(c,X0-10,Y0,1,o.pop('coat'),o.pop('tun'),sh,**o)
def M_p_captain(c,P,v=0):
    o=dict(coat=(52,112,104),tun=(214,196,140),hair=(206,150,82),cut='long',ears=1)
    for dx in(-212,214):guard(c,X0+dx,Y0+56,.62,(58,96,88),(190,170,120),None,helm=(196,190,150),hair=EG,cut='long',ears=1)
    fig(c,X0,Y0,1,**o);c.line([(X0-40,Y0-36),(X0,Y0-30),(X0+40,Y0-36)],6,GO);c.ell(X0,Y0-31,6,7,(90,200,190));blade(c,X0+96,Y0+192,250,28,14,leaf=1);arm(c,X0+74,Y0+118,X0+114,Y0+180,X0+92,Y0+200,34,(44,96,90),SK[0])
def M_p_ranger(c,P,v=0):
    for dx,q in((-206,.66),(208,.66)):fig(c,X0+dx,Y0+54,q,coat=(60,66,70),tun=(94,84,70),hood=(50,56,62),hair=ED,beard=(70,52,40))
    fig(c,X0,Y0,1,sk=1,coat=(64,76,72),tun=(104,90,70),hood=(54,66,62),hair=ED,beard=(74,54,40));c.ell(X0-52,Y0+92,13,13,(214,220,226));blade(c,X0+92,Y0+190,250,26,16);arm(c,X0+74,Y0+118,X0+112,Y0+180,X0+88,Y0+198,34,(54,64,62),SK[1])
def M_p_guide(c,P,v=0):
    x=X0;c.line([(x+124,H+20),(x+116,Y0-90)],12,WD,smooth=False);fig(c,x,Y0,1,sk=1,coat=[(104,92,52),(74,96,84)][v%2],tun=(178,148,98),hair=EB,beard=(126,82,48) if v%2==0 else None,hat=[(92,78,46),(104,70,46)][v%2]);arm(c,x+76,Y0+114,x+110,Y0+150,x+120,Y0+96,34,(92,80,48) if v%2==0 else (64,84,74),SK[1]);arm(c,x-78,Y0+114,x-140,Y0+120,x-196,Y0+76,34,(92,80,48) if v%2==0 else (64,84,74),SK[1]);c.line([(x-196,Y0+74),(x-226,Y0+58)],9,SK[1])
def M_p_maiden(c,P,v=0):
    for dx,co,h in((-186,(226,210,160),EG),(188,(188,206,178),(190,132,70))):fig(c,X0+dx,Y0+42,.76,sk=2,coat=co,tun=(244,238,214),hair=h,cut='long',ears=1,fem=1,belt=0)
    x=X0;fig(c,x,Y0,1,sk=2,coat=(240,232,206),tun=(250,246,230),hair=EG,cut='long',ears=1,fem=1,belt=0)
    for i in range(7):a=math.radians(-160+i*23.3);px,py=x+44*math.cos(a),Y0-12+46*math.sin(a);c.ell(px,py,8,8,(250,214,96));c.ell(px,py,3.4,3.4,(200,120,40),edge=0)
    for i in range(9):px=x+c.r.uniform(-54,54);py=Y0+150+c.r.uniform(-26,18);c.line([(px,py),(x,Y0+226)],3,(92,124,62),edge=0);c.ell(px,py,12,12,[(250,222,110),(252,246,226)][i%2]);c.ell(px,py,4,4,(206,136,46),edge=0)
    arm(c,x-64,Y0+110,x-84,Y0+190,x-16,Y0+214,28,(228,218,188),SK[2]);arm(c,x+64,Y0+110,x+84,Y0+190,x+16,Y0+214,28,(228,218,188),SK[2])
def M_p_weaver(c,P,v=0):
    x=X0-96;L=X0+120
    for q in(-92,104):c.line([(L+q,H+10),(L+q,Y0-110)],16,WDD,smooth=False)
    c.line([(L-112,Y0-104),(L+124,Y0-104)],16,WD,smooth=False);[c.line([(L-80+i*11,Y0-98),(L-80+i*11,H)],2.2,(244,238,214),smooth=False,edge=0) for i in range(16)];c.poly([(L-84,Y0+66),(L+90,Y0+66),(L+90,H+10),(L-84,H+10)],(92,128,92),ang=0,tex=.2)
    for j in range(5):c.line([(L-82,Y0+84+j*26),(L+88,Y0+84+j*26)],4,[(206,186,110),(60,96,76)][j%2],smooth=False,edge=0)
    fig(c,x,Y0,1,sk=2,coat=(112,140,116),tun=(232,226,196),hair=(170,112,60),cut='bun',ears=1,fem=1,look=1);arm(c,x+62,Y0+112,x+104,Y0+130,L-60,Y0+58,28,(100,126,104),SK[2])
def M_p_smith(c,P,v=0):
    x=X0-60;ax=X0+120;c.glow(ax,Y0+120,220,(255,150,60),.7);dw=v%3==1
    if dw:fig(c,x,Y0+14,1,sk=1,coat=(104,72,48),tun=(150,104,62),hair=(170,98,48),beard=(184,108,54),wide=1.2)
    else:fig(c,x,Y0,1,sk=1,coat=(96,82,74),tun=(104,70,46),hair=ED,cut='short',beard=(66,46,38),wide=1.12)
    c.poly([(ax-80,Y0+150),(ax+66,Y0+150),(ax+124,Y0+162),(ax+64,Y0+186),(ax+34,Y0+190),(ax+50,H+10),(ax-50,H+10),(ax-34,Y0+190),(ax-74,Y0+182)],(74,76,84),shade='v',sh=.5);c.poly([(ax-36,Y0+138),(ax+44,Y0+138),(ax+44,Y0+150),(ax-36,Y0+150)],(255,176,70),edge=0)
    co=(104,72,48) if dw else (96,82,74);arm(c,x+84,Y0+112,x+132,Y0+70,x+120,Y0+6,36,lum(co,.86),SK[1]);c.line([(x+112,Y0+30),(x+138,Y0-76)],13,WD,smooth=False);c.poly([(x+98,Y0-72),(x+108,Y0-112),(x+186,Y0-92),(x+176,Y0-52)],STD)
    for i in range(16):a=c.r.uniform(-2.9,-.2);q=c.r.uniform(30,120);c.line([(ax+q*math.cos(a),Y0+138+q*.8*math.sin(a)),(ax+(q+10)*math.cos(a),Y0+138+(q+10)*.8*math.sin(a))],3,(255,226,130),edge=0)
def M_p_rune(c,P,v=0):
    x=X0-40;fig(c,x,Y0+6,1,sk=1,coat=(86,80,104),tun=(150,128,88),hair=(206,200,188),beard=(222,216,204),cut='bald',wide=1.15);sx=X0+112;c.poly([(sx-66,H+10),(sx-72,Y0+84),(sx-40,Y0+52),(sx+44,Y0+46),(sx+78,Y0+88),(sx+74,H+10)],(132,130,128),ang=35,shade='h',sh=.4)
    for px in(-34,8,46):
        q=sx+px;c.line([(q,Y0+98),(q,Y0+150)],6,(120,214,232),smooth=False,edge=0);c.line([(q,Y0+98),(q+16,Y0+114),(q,Y0+128)],5,(120,214,232),smooth=False,edge=0)
    c.glow(sx+6,Y0+124,110,(120,214,232),.35);arm(c,x+84,Y0+118,x+110,Y0+96,x+128,Y0+74,34,(74,68,90),SK[1]);c.line([(x+120,Y0+62),(x+146,Y0+98)],8,STD,smooth=False)
def M_p_pick(c,P,v=0):
    for dx,b in((-196,(150,86,44)),(198,(96,70,54))):
        c.line([(X0+dx+70,H+10),(X0+dx+70,Y0-20)],8,WD,smooth=False);c.line([(X0+dx+30,Y0-2),(X0+dx+70,Y0-26),(X0+dx+112,Y0-2)],10,ST);fig(c,X0+dx,Y0+70,.74,sk=1,coat=(92,76,66),tun=(140,104,66),hair=b,beard=b,helm=(150,152,156),wide=1.2)
    x=X0;c.line([(x+122,H+10),(x+118,Y0-92)],12,WD,smooth=False);c.line([(x+50,Y0-62),(x+118,Y0-100),(x+188,Y0-62)],15,ST);fig(c,x,Y0+14,1,sk=1,coat=(112,70,50),tun=(160,118,70),hair=(190,108,50),beard=(204,118,54),helm=(176,178,180),wide=1.22);arm(c,x+92,Y0+124,x+128,Y0+170,x+122,Y0+110,38,(98,62,44),SK[1])
def M_p_warrior(c,P,v=0):
    for dx,b in((-196,(86,62,50)),(198,(178,112,58))):M_axe(c,P,x=X0+dx+74,y=Y0+50,k=.5,rot=6);fig(c,X0+dx,Y0+70,.74,sk=1,coat=(86,92,104),tun=(140,50,40),hair=b,beard=b,helm=(140,146,154),wide=1.2)
    x=X0;M_axe(c,P,x=x+138,y=Y0+30,k=.78,rot=8);fig(c,x,Y0+14,1,sk=1,coat=(96,104,118),tun=(158,54,42),hair=(120,74,44),beard=(132,80,46),helm=(178,184,190),wide=1.22);arm(c,x+92,Y0+124,x+130,Y0+180,x+134,Y0+128,38,(84,92,106),SK[1])
def M_p_merchant(c,P,v=0):
    x=X0-50;fig(c,x,Y0,1,sk=2,coat=(150,52,58),tun=(232,206,142),hair=EB,beard=(128,82,46),hat=(108,38,50),wide=1.18);a=X0+122
    c.poly([(a-84,H+10),(a-84,Y0+170),(a+84,Y0+170),(a+84,H+10)],WD,ang=0);c.poly([(a-92,Y0+156),(a+92,Y0+156),(a+92,Y0+172),(a-92,Y0+172)],WDD,ang=0)
    for i,(px,co) in enumerate(((-58,(206,74,54)),(-22,(228,176,72)),(14,(206,74,54)),(50,(110,140,70)))):c.ell(a+px,Y0+142,19,17,co)
    arm(c,x+86,Y0+114,x+122,Y0+110,x+148,Y0+74,34,(132,46,52),SK[2]);[c.ell(x+148+q*12,Y0+60-abs(q)*3,8,8,GO) for q in(-1,0,1)]
def M_p_watch(c,P,v=0):
    x=X0-30;spear(c,x-116,Y0-92,H+20);fig(c,x,Y0,1,sk=0,coat=(44,70,96),tun=(120,112,96),hood=(38,60,84),hair=EB,beard=(112,80,54));arm(c,x-78,Y0+114,x-112,Y0+170,x-116,Y0+124,34,(38,60,84),SK[0]);lx,ly=x+158,Y0+74;c.glow(lx,ly,210,(255,206,104),.85);arm(c,x+78,Y0+114,x+120,Y0+70,lx,Y0-6,34,(38,60,84),SK[0])
    c.ring(lx,ly-64,12,4,GOD);c.poly([(lx-32,ly-36),(lx,ly-58),(lx+32,ly-36)],GOD);c.poly([(lx-27,ly-36),(lx+27,ly-36),(lx+31,ly+44),(lx-31,ly+44)],(255,226,140),edge=0);[c.line([(lx+q,ly-36),(lx+q*1.1,ly+44)],5,GOD,smooth=False) for q in(-28,0,28)];c.poly([(lx-36,ly+44),(lx+36,ly+44),(lx+36,ly+56),(lx-36,ly+56)],GOD)
def M_p_chief(c,P,v=0):
    for dx,o in((-200,dict(coat=(120,92,58),tun=(184,150,100),hair=EB,beard=(112,72,42))),(202,dict(coat=(92,104,66),tun=(196,166,110),hair=(170,110,60),cut='long',fem=1))):fig(c,X0+dx,Y0+56,.7,sk=1,**o)
    x=X0;fig(c,x,Y0,1,sk=1,coat=(108,76,50),tun=(168,116,66),hair=(150,142,130),beard=(178,170,156),cut='long',wide=1.15);c.poly([(x-104,Y0+84),(x-60,Y0+60),(x-18,Y0+96),(x,Y0+108),(x+18,Y0+96),(x+60,Y0+60),(x+104,Y0+84),(x+84,Y0+124),(x+30,Y0+128),(x-30,Y0+128),(x-84,Y0+124)],(70,50,38),smooth=True,tex=.3);c.line([(x-40,Y0-34),(x,Y0-42),(x+40,Y0-34)],7,GOD);M_axe(c,P,x=x+132,y=Y0+60,k=.62,rot=6);arm(c,x+86,Y0+124,x+124,Y0+178,x+130,Y0+136,36,(92,64,42),SK[1])
def M_p_barred(c,P,v=0):
    # palissade fermée, pieux taillés, deux guetteurs
    for dx,o in((-120,dict(coat=(92,80,62),tun=(150,124,86),hair=EB,beard=(112,76,46))),(132,dict(coat=(70,86,78),tun=(168,146,104),hair=(160,104,56),hood=(64,78,70)))):fig(c,X0+dx,Y0-34,.72,sk=1,**o)
    spear(c,X0-206,Y0-150,H,.8)
    for i in range(17):x=-8+i*46;h=c.r.uniform(-10,12);c.poly([(x,H+10),(x,Y0+74+h),(x+21,Y0+40+h),(x+42,Y0+74+h),(x+42,H+10)],mix(WD,WDD,c.r.uniform(.1,.7)),shade='h',sh=.5)
    for y in(Y0+108,Y0+172):c.poly([(-10,y),(W+10,y),(W+10,y+17),(-10,y+17)],WDD,ang=0)
    c.poly([(X0-86,Y0+124),(X0+96,Y0+112),(X0+96,Y0+136),(X0-86,Y0+148)],(146,98,58),ang=0)
def M_p_spy(c,P,v=0):
    # silhouette encapuchonnée, foulard sur la bouche, à moitié cachée par un pilier
    x=X0-24;fig(c,x,Y0,1,sk=1,coat=(52,44,58),tun=(74,62,70),hood=(44,36,50),hair=ED,look=1);c.poly([(x-44,Y0+14),(x,Y0+22),(x+44,Y0+14),(x+40,Y0+74),(x,Y0+92),(x-40,Y0+74)],(96,44,52),smooth=True);arm(c,x-70,Y0+116,x-86,Y0+190,x-30,Y0+186,34,(42,36,48),SK[1]);blade(c,x-26,Y0+192,110,20,64)
    for q in(0,1):c.poly([(X0+62+q*9,-10),(X0+190-q*9,-10),(X0+190-q*9,H+10),(X0+62+q*9,H+10)],[(44,84,78),(74,128,118)][q],shade='h',sh=.5)
    c.poly([(X0+46,H-70),(X0+206,H-70),(X0+214,H+10),(X0+38,H+10)],(52,96,88))
def M_c_warg(c,P,v=0):
    wolf(c,W*.44,H*1.02,2.05,(64,58,66),(255,120,50))
    for i in range(5):c.poly([(W*.44-60+i*38,H*.47-i*9),(W*.44-46+i*38,H*.35-i*10),(W*.44-30+i*38,H*.46-i*9)],(44,40,48))
    c.fog(H*.9,40,P[1],.3)
def M_c_uruk(c,P,v=0):
    goblin(c,W/2,H*1.16,1.85,(74,66,56) if v==0 else (96,108,80),weap=0)
    x=W/2;Y=lambda f:H*(f*.88+.14);c.poly([(x-104,Y(.34)),(x-84,Y(.1)),(x,Y(.0)),(x+84,Y(.1)),(x+104,Y(.34)),(x+40,Y(.25)),(x,Y(.33)),(x-40,Y(.25))],(62,62,70) if v==0 else (120,96,50),smooth=False,shade='h',sh=.5)
    for s in(-1,1):c.poly([(x+s*92,Y(.16)),(x+s*(150 if v==0 else 168),Y(.02 if v==0 else -.04)),(x+s*112,Y(.3))],(216,206,180) if v else (48,48,54))
    if v==0:c.ell(x,Y(.16),20,12,(226,222,206),edge=0);c.ell(x,Y(.16),6,6,(170,30,24),edge=0)
    blade(c,W*.86,H*.98,330,30,8 if v==0 else -6)
def M_c_queen(c,P,v=0):
    web(c,W*.5,H*.4,380);spider(c,W*.5,H*.52,2.0,(44,34,46) if v==0 else (96,70,58))
    if v==0:c.poly([(W*.5-38,H*.34),(W*.5-36,H*.18),(W*.5-18,H*.27),(W*.5,H*.14),(W*.5+18,H*.27),(W*.5+36,H*.18),(W*.5+38,H*.34)],(214,206,226),ang=35)
    else:[c.ell(W*(.1+.16*i),H*(.93-.03*(i%2)),44,36,(232,224,204),shade='v') for i in range(6)]
def M_c_thing(c,P,v=0):
    x=W/2;c.glow(x,H*.62,240,(90,200,170),.5);c.ell(x,H*1.02,W*.46,H*.16,(18,34,38),edge=0)
    for s in(-1,1):
        for i,(a,b,t) in enumerate(((60,.2,.1),(130,.34,.42),(190,.55,.6))):c.line([(x+s*(20+i*26),H*1.0),(x+s*(a+20),H*.78),(x+s*(a+70-i*14),H*(b+.12)),(x+s*(a+10+i*16),H*b),(x+s*(a-26+i*30),H*(b+.07))],34-i*5,lum((74,112,104),1-.12*i))
    c.poly([(x-104,H*1.04),(x-98,H*.66),(x-54,H*.46),(x,H*.41),(x+54,H*.46),(x+98,H*.66),(x+104,H*1.04)],(58,92,90),smooth=True,shade='v',sh=.5)
    for q,(a,b,r) in enumerate(((-44,.64,14),(44,.64,14),(0,.55,18),(-20,.75,9),(24,.76,9))):c.ell(x+a,H*b,r*1.2,r,(250,226,120),edge=0);c.ell(x+a,H*b,r*.34,r*.8,(20,20,20),edge=0);c.glow(x+a,H*b,r*2.4,(250,226,120),.35)
MOT={k[2:]:v for k,v in globals().items() if k.startswith('M_')}
def scene(key,mot,st,pal,v=0,fg=1):
    c=C(key);P=PAL[pal];SET[st](c,P)
    f=MOT[mot]
    try:f(c,P,v)
    except TypeError as e:
        if 'positional' in str(e):f(c,P)
        else:raise
    if fg and st in('hills','plain','forest','mount','ruins','void'):bushes(c,P,4)
    return c
def M_rider(c,P,v=0):
    shadow(c,y=H*.9,rx=190);col=[(222,216,202),(120,82,54)][v%2];horse(c,W*.47,H*.87,1.45,col,[(62,104,72),(150,52,42),(70,96,132)][v%3]);x=W*.47;c.line([(x+20,H*.55),(x+76,H*.04)],8,WDD,smooth=False);c.poly([(x+74,H*.05),(x+66,H*.2),(x-80,H*.22),(x-50,H*.13),(x-88,H*.05)],P[4],shade='h')
def M_swords2(c,P,v=0):blade(c,W*.36,H*.72,300,34,32,st=(206,214,222));blade(c,W*.64,H*.72,300,34,-32,st=(206,214,222))
def M_throne(c,P,v=0):
    x,y=W/2,H*.86;col=[(210,208,200),(150,104,60),(70,60,76)][v%3];c.glow(x,H*.4,200,P[4],.6);c.poly([(x-84,y),(x-84,y-250),(x-60,y-300),(x,y-344),(x+60,y-300),(x+84,y-250),(x+84,y)],col,ang=90,shade='h',sh=.4);c.poly([(x-56,y-96),(x-56,y-240),(x,y-290),(x+56,y-240),(x+56,y-96)],lum(col,.72),ang=90);c.poly([(x-100,y-96),(x+100,y-96),(x+112,y-66),(x-112,y-66)],lum(col,1.1),ang=0)
    for s in(-1,1):c.poly([(x+s*84,y-170),(x+s*118,y-170),(x+s*118,y),(x+s*84,y)],lum(col,.9),shade='h');c.ell(x+s*101,y-178,24,15,GO)
    c.ell(x,y-210,18,18,GO)
def M_staff(c,P,v=0):
    x=W/2;c.glow(x,H*.24,230,P[4],.95);c.line([(x-10,H*1.05),(x+6,H*.7),(x-4,H*.36)],20,[(40,38,42),WD][v%2],shade='h')
    for s in(-1,1):c.line([(x-4,H*.38),(x+s*44,H*.28),(x+s*36,H*.14),(x+s*8,H*.08)],13,[(40,38,42),WD][v%2])
    c.ell(x,H*.23,25,25,(255,255,246),edge=0)
def M_butterfly(c,P):
    for i in range(11):
        x,y=c.r.uniform(60,W-60),c.r.uniform(40,H*.8);k=c.r.uniform(.5,1.3);[c.ell(x+s*13*k,y-6*k,14*k,10*k,(240,196,110),rot=s*-32,shade='v') for s in(-1,1)];[c.ell(x+s*9*k,y+8*k,9*k,7*k,(214,150,70),rot=s*30) for s in(-1,1)]
def M_smith(c,P):
    x,y=W/2,H*.84;c.glow(W*.5,H*.5,260,(255,150,60),.8);c.poly([(x-150,y-150),(x+110,y-150),(x+190,y-132),(x+110,y-100),(x+50,y-90),(x+46,y-46),(x+90,y),(x-90,y),(x-46,y-46),(x-50,y-96),(x-110,y-106)],(70,72,80),shade='v',sh=.5);c.ring(x-20,y-166,44,11,GO,ry=15);M_axe(c,P,x=x+120,y=y-230,k=.0) if 0 else None
    c.line([(x+30,y-190),(x+190,y-290)],15,WD,smooth=False);c.poly([(x-6,y-210),(x+34,y-236),(x+70,y-182),(x+28,y-156)],STD,ang=35)
    for i in range(22):a=c.r.uniform(-3,-.1);q=c.r.uniform(50,210);c.line([(x+q*math.cos(a),y-166+q*.9*math.sin(a)),(x+(q+12)*math.cos(a),y-166+(q+12)*.9*math.sin(a))],3.5,(255,226,130),edge=0)

# ---------- personnages : figures originales, en buste, même peinture que les décors ----------
SK=[(232,190,154),(214,164,124),(240,206,176),(190,138,100)]
def arm(c,x0,y0,x1,y1,x2,y2,w,col,sk,k=1):
    c.line([(x0,y0),(x1,y1),(x2,y2)],w*k,col,smooth=True);c.ell(x2,y2,12*k,12*k,sk)
def fig(c,x,y,k=1,sk=0,coat=(74,92,60),tun=(150,124,82),hair=(92,58,34),cut='short',hood=None,helm=None,beard=None,ears=0,fem=0,hat=None,look=0,belt=1,wide=1):
    # (x,y) : centre du visage
    s=SK[sk] if isinstance(sk,int) else sk;Q=lambda *p:[(x+a*k,y+b*k) for a,b in p];w=(92 if not fem else 78)*wide;L=look*5*k;dk=lum(coat,.7)
    if cut=='long' and not hood:c.poly(Q((-38,-30),(-50,20),(-54,92),(-30,120),(30,120),(54,92),(50,20),(38,-30),(0,-52)),lum(hair,.82),smooth=True)
    c.poly(Q((-w-22,330),(-w-4,130),(-w+14,84),(-30,58),(30,58),(w-14,84),(w+4,130),(w+22,330)),coat,smooth=False,shade='h',sh=.35)
    c.poly(Q((-34,60),(34,60),(44,330),(-44,330)),tun,shade='v',sh=.3)
    c.line(Q((-36,60),(-44,330)),5*k,dk,smooth=False);c.line(Q((36,60),(44,330)),5*k,dk,smooth=False)
    if belt:c.poly(Q((-46,196),(46,196),(47,216),(-47,216)),LE);c.ring(x,y+206*k,10*k,4*k,GO)
    c.poly(Q((-17,30),(17,30),(22,72),(0,84),(-22,72)),lum(s,.86))
    if hood:c.poly(Q((-74,92),(-60,30),(-58,-30),(-34,-72),(4,-86),(38,-70),(58,-28),(60,30),(74,92),(30,112),(-30,112)),hood,smooth=True,shade='v',sh=.4);c.ell(x,y+2*k,43*k,54*k,lum(hood,.5),edge=0)
    if ears:
        for q in(-1,1):c.poly(Q((q*34,-6),(q*58,-30),(q*38,16)),s)
    elif not hood and not helm:[c.ell(x+q*37*k,y+4*k,8*k,11*k,lum(s,.92)) for q in(-1,1)]
    c.poly(Q((-36,-26),(-36,10),(-24,38),(0,50),(24,38),(36,10),(36,-26),(0,-48)),s,smooth=True,shade='h',sh=.16)
    for q in(-1,1):
        c.ell(x+q*14.5*k+L,y-2*k,3.9*k,5*k,(34,24,22),edge=0);c.line([(x+q*22*k+L,y-15*k),(x+q*8*k+L,y-(15+(0 if fem else 1.5))*k)],3.8*k,lum(beard or hair,.72),smooth=False,edge=0)
    c.line([(x+1*k+L,y+1*k),(x+5*k+L,y+15*k),(x-1*k+L,y+16*k)],2.6*k,lum(s,.72),edge=0);c.line([(x-9*k+L,y+27*k),(x+L,y+29*k),(x+9*k+L,y+26*k)],3*k,(166,84,74) if fem else lum(s,.6),edge=0)
    if fem:[c.ell(x+q*22*k,y+14*k,8*k,6*k,(226,142,120),al=.45,blur=3,edge=0) for q in(-1,1)]
    if beard:c.poly(Q((-37,6),(-22,22),(0,20),(22,22),(37,6),(36,44),(20,76),(0,96) ,(-20,76),(-36,44)),beard,smooth=True,shade='v',sh=.3);c.ell(x+L,y+29*k,9*k,4*k,(150,80,70),edge=0)
    if helm:c.poly(Q((-42,-14),(-40,-46),(-20,-74),(0,-90),(20,-74),(40,-46),(42,-14),(26,-22),(6,-22),(4,12),(-4,12),(-6,-22),(-26,-22)),helm,shade='h',sh=.5);c.line(Q((-42,-18),(42,-18)),5*k,GOD,smooth=False)
    elif hat:c.poly(Q((-66,-24),(-40,-34),(40,-34),(66,-24),(40,-18),(-40,-18)),hat,smooth=True);c.poly(Q((-36,-32),(-30,-70),(0,-82),(30,-70),(36,-32)),lum(hat,1.12),smooth=True)
    elif not hood:
        if cut=='bald':pass
        elif cut in('long',):c.poly(Q((0,-60),(-28,-54),(-44,-22),(-46,30),(-42,74),(-33,60),(-37,16),(-33,-10),(-20,-30),(0,-42)),hair,smooth=True);c.poly(Q((0,-60),(28,-54),(44,-22),(46,30),(42,74),(33,60),(37,16),(33,-10),(20,-30),(0,-42)),lum(hair,.94),smooth=True)
        elif cut=='bun':c.ell(x,y-66*k,22*k,18*k,hair);c.poly(Q((-40,8),(-44,-20),(-28,-50),(0,-58),(28,-50),(44,-20),(40,8),(30,-16),(0,-34),(-30,-16)),hair,smooth=True)
        else:c.poly(Q((-41,2),(-44,-26),(-26,-56),(4,-62),(32,-52),(44,-24),(40,2),(32,-18),(10,-34),(-16,-28),(-32,-16)),hair,smooth=True)
EG=(226,196,120);EB=(96,64,40);ED=(54,42,40)
def quiver(c,x,y,k=1):c.line([(x+50*k,y+150*k),(x+84*k,y+8*k)],30*k,LE,smooth=False);[c.line([(x+(76+i*9)*k,y+4*k),(x+(84+i*11)*k,y-38*k)],6*k,[(226,222,206),(196,74,54),(226,222,206)][i]) for i in range(3)]
def bowman(c,x,y,k,coat,tun,**o):
    quiver(c,x-4,y+10,k);fig(c,x,y,k,coat=coat,tun=tun,**o);s=SK[o.get('sk',0)]
    bx=x-168*k;c.line([(bx+34*k,y-128*k),(bx-8*k,y-60*k),(bx-18*k,y+52*k),(bx-8*k,y+164*k),(bx+34*k,y+232*k)],10*k,WD);c.line([(bx+34*k,y-128*k),(bx+34*k,y+232*k)],2.4*k,(240,236,220),smooth=False,edge=0)
    arm(c,x-78*k,y+112*k,x-120*k,y+120*k,bx-14*k,y+56*k,34,lum(coat,.86),s,k)
def spear(c,x,y0,y1,k=1):c.line([(x,y1),(x,y0)],9*k,WD,smooth=False);c.poly([(x-13*k,y0),(x,y0-50*k),(x+13*k,y0),(x,y0+12*k)],ST)
def guard(c,x,y,k,coat,tun,sh=None,**o):
    spear(c,x+134*k,y-120*k,H+30,k);fig(c,x,y,k,coat=coat,tun=tun,**o);s=SK[o.get('sk',0)];arm(c,x+78*k,y+112*k,x+112*k,y+168*k,x+134*k,y+128*k,34,lum(coat,.86),s,k)
    if sh:c.ell(x-72*k,y+190*k,74*k,84*k,sh,shade='h',sh=.4);c.ring(x-72*k,y+190*k,70*k,9*k,GOD,ry=80*k);c.ell(x-72*k,y+190*k,16*k,18*k,GO)
X0=W*.5;Y0=H*.42
def M_p_archer(c,P,v=0):
    o=[dict(coat=(58,92,56),tun=(132,112,66),hair=EG,cut='long',ears=1),dict(coat=(150,84,58),tun=(206,176,124),hair=EB,beard=(112,72,42),sk=1),dict(coat=(46,92,112),tun=(206,196,160),hair=(150,96,50),cut='long'),dict(coat=(66,78,62),tun=(110,96,70),hood=(54,70,50),hair=ED,ears=0)][v%4];bowman(c,X0+14,Y0,1,**o)
def M_p_guard(c,P,v=0):
    o=[dict(coat=(66,104,62),tun=(206,176,84),helm=(206,186,120),hair=EG,cut='long',ears=1,sh=(60,110,70)),dict(coat=(70,84,126),tun=(226,206,140),hood=None,helm=(190,200,212),hair=EG,cut='long',ears=1),dict(coat=(122,88,66),tun=(186,152,108),helm=(150,150,150),hair=EB,beard=(120,76,44),sk=1,sh=(150,70,48)),dict(coat=(92,70,52),tun=(150,110,70),hair=ED,beard=(64,44,34),sk=3,cut='long',sh=(112,76,46),wide=1.25)][v%4]
    sh=o.pop('sh',None)
    for q,dx in((.62,-212),(.62,214)):
        p=dict(o);guard(c,X0+dx,Y0+52,q,p.pop('coat'),p.pop('tun'),sh,**p)
    guard(c,X0-10,Y0,1,o.pop('coat'),o.pop('tun'),sh,**o)
def M_p_captain(c,P,v=0):
    o=dict(coat=(52,112,104),tun=(214,196,140),hair=(206,150,82),cut='long',ears=1)
    for dx in(-212,214):guard(c,X0+dx,Y0+56,.62,(58,96,88),(190,170,120),None,helm=(196,190,150),hair=EG,cut='long',ears=1)
    fig(c,X0,Y0,1,**o);c.line([(X0-40,Y0-36),(X0,Y0-30),(X0+40,Y0-36)],6,GO);c.ell(X0,Y0-31,6,7,(90,200,190));blade(c,X0+96,Y0+192,250,28,14,leaf=1);arm(c,X0+74,Y0+118,X0+114,Y0+180,X0+92,Y0+200,34,(44,96,90),SK[0])
def M_p_ranger(c,P,v=0):
    for dx,q in((-206,.66),(208,.66)):fig(c,X0+dx,Y0+54,q,coat=(60,66,70),tun=(94,84,70),hood=(50,56,62),hair=ED,beard=(70,52,40))
    fig(c,X0,Y0,1,sk=1,coat=(64,76,72),tun=(104,90,70),hood=(54,66,62),hair=ED,beard=(74,54,40));c.ell(X0-52,Y0+92,13,13,(214,220,226));blade(c,X0+92,Y0+190,250,26,16);arm(c,X0+74,Y0+118,X0+112,Y0+180,X0+88,Y0+198,34,(54,64,62),SK[1])
def M_p_guide(c,P,v=0):
    x=X0;c.line([(x+124,H+20),(x+116,Y0-90)],12,WD,smooth=False);fig(c,x,Y0,1,sk=1,coat=[(104,92,52),(74,96,84)][v%2],tun=(178,148,98),hair=EB,beard=(126,82,48) if v%2==0 else None,hat=[(92,78,46),(104,70,46)][v%2]);arm(c,x+76,Y0+114,x+110,Y0+150,x+120,Y0+96,34,(92,80,48) if v%2==0 else (64,84,74),SK[1]);arm(c,x-78,Y0+114,x-140,Y0+120,x-196,Y0+76,34,(92,80,48) if v%2==0 else (64,84,74),SK[1]);c.line([(x-196,Y0+74),(x-226,Y0+58)],9,SK[1])
def M_p_maiden(c,P,v=0):
    for dx,co,h in((-186,(226,210,160),EG),(188,(188,206,178),(190,132,70))):fig(c,X0+dx,Y0+42,.76,sk=2,coat=co,tun=(244,238,214),hair=h,cut='long',ears=1,fem=1,belt=0)
    x=X0;fig(c,x,Y0,1,sk=2,coat=(240,232,206),tun=(250,246,230),hair=EG,cut='long',ears=1,fem=1,belt=0)
    for i in range(7):a=math.radians(-160+i*23.3);px,py=x+44*math.cos(a),Y0-12+46*math.sin(a);c.ell(px,py,8,8,(250,214,96));c.ell(px,py,3.4,3.4,(200,120,40),edge=0)
    for i in range(9):px=x+c.r.uniform(-54,54);py=Y0+150+c.r.uniform(-26,18);c.line([(px,py),(x,Y0+226)],3,(92,124,62),edge=0);c.ell(px,py,12,12,[(250,222,110),(252,246,226)][i%2]);c.ell(px,py,4,4,(206,136,46),edge=0)
    arm(c,x-64,Y0+110,x-84,Y0+190,x-16,Y0+214,28,(228,218,188),SK[2]);arm(c,x+64,Y0+110,x+84,Y0+190,x+16,Y0+214,28,(228,218,188),SK[2])
def M_p_weaver(c,P,v=0):
    x=X0-96;L=X0+120
    for q in(-92,104):c.line([(L+q,H+10),(L+q,Y0-110)],16,WDD,smooth=False)
    c.line([(L-112,Y0-104),(L+124,Y0-104)],16,WD,smooth=False);[c.line([(L-80+i*11,Y0-98),(L-80+i*11,H)],2.2,(244,238,214),smooth=False,edge=0) for i in range(16)];c.poly([(L-84,Y0+66),(L+90,Y0+66),(L+90,H+10),(L-84,H+10)],(92,128,92),ang=0,tex=.2)
    for j in range(5):c.line([(L-82,Y0+84+j*26),(L+88,Y0+84+j*26)],4,[(206,186,110),(60,96,76)][j%2],smooth=False,edge=0)
    fig(c,x,Y0,1,sk=2,coat=(112,140,116),tun=(232,226,196),hair=(170,112,60),cut='bun',ears=1,fem=1,look=1);arm(c,x+62,Y0+112,x+104,Y0+130,L-60,Y0+58,28,(100,126,104),SK[2])
def M_p_smith(c,P,v=0):
    x=X0-60;ax=X0+120;c.glow(ax,Y0+120,220,(255,150,60),.7);dw=v%3==1
    if dw:fig(c,x,Y0+14,1,sk=1,coat=(104,72,48),tun=(150,104,62),hair=(170,98,48),beard=(184,108,54),wide=1.2)
    else:fig(c,x,Y0,1,sk=1,coat=(96,82,74),tun=(104,70,46),hair=ED,cut='short',beard=(66,46,38),wide=1.12)
    c.poly([(ax-80,Y0+150),(ax+66,Y0+150),(ax+124,Y0+162),(ax+64,Y0+186),(ax+34,Y0+190),(ax+50,H+10),(ax-50,H+10),(ax-34,Y0+190),(ax-74,Y0+182)],(74,76,84),shade='v',sh=.5);c.poly([(ax-36,Y0+138),(ax+44,Y0+138),(ax+44,Y0+150),(ax-36,Y0+150)],(255,176,70),edge=0)
    co=(104,72,48) if dw else (96,82,74);arm(c,x+84,Y0+112,x+132,Y0+70,x+120,Y0+6,36,lum(co,.86),SK[1]);c.line([(x+112,Y0+30),(x+138,Y0-76)],13,WD,smooth=False);c.poly([(x+98,Y0-72),(x+108,Y0-112),(x+186,Y0-92),(x+176,Y0-52)],STD)
    for i in range(16):a=c.r.uniform(-2.9,-.2);q=c.r.uniform(30,120);c.line([(ax+q*math.cos(a),Y0+138+q*.8*math.sin(a)),(ax+(q+10)*math.cos(a),Y0+138+(q+10)*.8*math.sin(a))],3,(255,226,130),edge=0)
def M_p_rune(c,P,v=0):
    x=X0-40;fig(c,x,Y0+6,1,sk=1,coat=(86,80,104),tun=(150,128,88),hair=(206,200,188),beard=(222,216,204),cut='bald',wide=1.15);sx=X0+112;c.poly([(sx-66,H+10),(sx-72,Y0+84),(sx-40,Y0+52),(sx+44,Y0+46),(sx+78,Y0+88),(sx+74,H+10)],(132,130,128),ang=35,shade='h',sh=.4)
    for px in(-34,8,46):
        q=sx+px;c.line([(q,Y0+98),(q,Y0+150)],6,(120,214,232),smooth=False,edge=0);c.line([(q,Y0+98),(q+16,Y0+114),(q,Y0+128)],5,(120,214,232),smooth=False,edge=0)
    c.glow(sx+6,Y0+124,110,(120,214,232),.35);arm(c,x+84,Y0+118,x+110,Y0+96,x+128,Y0+74,34,(74,68,90),SK[1]);c.line([(x+120,Y0+62),(x+146,Y0+98)],8,STD,smooth=False)
def M_p_pick(c,P,v=0):
    for dx,b in((-196,(150,86,44)),(198,(96,70,54))):
        c.line([(X0+dx+70,H+10),(X0+dx+70,Y0-20)],8,WD,smooth=False);c.line([(X0+dx+30,Y0-2),(X0+dx+70,Y0-26),(X0+dx+112,Y0-2)],10,ST);fig(c,X0+dx,Y0+70,.74,sk=1,coat=(92,76,66),tun=(140,104,66),hair=b,beard=b,helm=(150,152,156),wide=1.2)
    x=X0;c.line([(x+122,H+10),(x+118,Y0-92)],12,WD,smooth=False);c.line([(x+50,Y0-62),(x+118,Y0-100),(x+188,Y0-62)],15,ST);fig(c,x,Y0+14,1,sk=1,coat=(112,70,50),tun=(160,118,70),hair=(190,108,50),beard=(204,118,54),helm=(176,178,180),wide=1.22);arm(c,x+92,Y0+124,x+128,Y0+170,x+122,Y0+110,38,(98,62,44),SK[1])
def M_p_warrior(c,P,v=0):
    for dx,b in((-196,(86,62,50)),(198,(178,112,58))):M_axe(c,P,x=X0+dx+74,y=Y0+50,k=.5,rot=6);fig(c,X0+dx,Y0+70,.74,sk=1,coat=(86,92,104),tun=(140,50,40),hair=b,beard=b,helm=(140,146,154),wide=1.2)
    x=X0;M_axe(c,P,x=x+138,y=Y0+30,k=.78,rot=8);fig(c,x,Y0+14,1,sk=1,coat=(96,104,118),tun=(158,54,42),hair=(120,74,44),beard=(132,80,46),helm=(178,184,190),wide=1.22);arm(c,x+92,Y0+124,x+130,Y0+180,x+134,Y0+128,38,(84,92,106),SK[1])
def M_p_merchant(c,P,v=0):
    x=X0-50;fig(c,x,Y0,1,sk=2,coat=(150,52,58),tun=(232,206,142),hair=EB,beard=(128,82,46),hat=(108,38,50),wide=1.18);a=X0+122
    c.poly([(a-84,H+10),(a-84,Y0+170),(a+84,Y0+170),(a+84,H+10)],WD,ang=0);c.poly([(a-92,Y0+156),(a+92,Y0+156),(a+92,Y0+172),(a-92,Y0+172)],WDD,ang=0)
    for i,(px,co) in enumerate(((-58,(206,74,54)),(-22,(228,176,72)),(14,(206,74,54)),(50,(110,140,70)))):c.ell(a+px,Y0+142,19,17,co)
    arm(c,x+86,Y0+114,x+122,Y0+110,x+148,Y0+74,34,(132,46,52),SK[2]);[c.ell(x+148+q*12,Y0+60-abs(q)*3,8,8,GO) for q in(-1,0,1)]
def M_p_watch(c,P,v=0):
    x=X0-30;spear(c,x-116,Y0-92,H+20);fig(c,x,Y0,1,sk=0,coat=(44,70,96),tun=(120,112,96),hood=(38,60,84),hair=EB,beard=(112,80,54));arm(c,x-78,Y0+114,x-112,Y0+170,x-116,Y0+124,34,(38,60,84),SK[0]);lx,ly=x+158,Y0+74;c.glow(lx,ly,210,(255,206,104),.85);arm(c,x+78,Y0+114,x+120,Y0+70,lx,Y0-6,34,(38,60,84),SK[0])
    c.ring(lx,ly-64,12,4,GOD);c.poly([(lx-32,ly-36),(lx,ly-58),(lx+32,ly-36)],GOD);c.poly([(lx-27,ly-36),(lx+27,ly-36),(lx+31,ly+44),(lx-31,ly+44)],(255,226,140),edge=0);[c.line([(lx+q,ly-36),(lx+q*1.1,ly+44)],5,GOD,smooth=False) for q in(-28,0,28)];c.poly([(lx-36,ly+44),(lx+36,ly+44),(lx+36,ly+56),(lx-36,ly+56)],GOD)
def M_p_chief(c,P,v=0):
    for dx,o in((-200,dict(coat=(120,92,58),tun=(184,150,100),hair=EB,beard=(112,72,42))),(202,dict(coat=(92,104,66),tun=(196,166,110),hair=(170,110,60),cut='long',fem=1))):fig(c,X0+dx,Y0+56,.7,sk=1,**o)
    x=X0;fig(c,x,Y0,1,sk=1,coat=(108,76,50),tun=(168,116,66),hair=(150,142,130),beard=(178,170,156),cut='long',wide=1.15);c.poly([(x-104,Y0+84),(x-60,Y0+60),(x-18,Y0+96),(x,Y0+108),(x+18,Y0+96),(x+60,Y0+60),(x+104,Y0+84),(x+84,Y0+124),(x+30,Y0+128),(x-30,Y0+128),(x-84,Y0+124)],(70,50,38),smooth=True,tex=.3);c.line([(x-40,Y0-34),(x,Y0-42),(x+40,Y0-34)],7,GOD);M_axe(c,P,x=x+132,y=Y0+60,k=.62,rot=6);arm(c,x+86,Y0+124,x+124,Y0+178,x+130,Y0+136,36,(92,64,42),SK[1])
MOT={k[2:]:v for k,v in globals().items() if k.startswith('M_')}
# ---------- images fournies ----------
import glob
from PIL import Image
def src(h):return Image.open(glob.glob('/mnt/user-data/uploads/'+h+'*')[0]).convert('RGB')
def crop(h,cx,cy,w,out=(480,272)):
    im=src(h);A,B=im.size;ww=w*A;hh=ww*272/480
    if hh>B:hh=B;ww=hh*480/272
    x=min(max(cx*A-ww/2,0),A-ww);y=min(max(cy*B-hh/2,0),B-hh);return im.crop((int(x),int(y),int(x+ww),int(y+hh))).resize(out,Image.LANCZOS)
def cutout(c,h,box,hgt,x,y,dark=0):
    """silhouette de l'image fournie, posée sur un décor peint : box en fraction, hgt hauteur finale, (x,y) haut-centre"""
    im=src(h);A,B=im.size;im=im.crop((int(box[0]*A),int(box[1]*B),int(box[2]*A),int(box[3]*B)));k=hgt/im.size[1];im=im.resize((int(im.size[0]*k),int(hgt)),Image.LANCZOS);a=np.asarray(im).astype(np.float32)
    w=(a.max(2)<16) if dark else (a.min(2)>236);lab,n=nd.label(w);keep=set(np.unique(np.r_[lab[0],lab[-1],lab[:,0],lab[:,-1]]))-{0}
    sz=nd.sum(w,lab,range(n+1));bg=np.isin(lab,[i for i in range(1,n+1) if i in keep or (sz[i]>260 and not dark)]);m=1-nd.gaussian_filter(nd.binary_dilation(bg,iterations=1).astype(np.float32),.8)
    lab,n=nd.label(m>.3)
    if n>1:s=nd.sum(m>.3,lab,range(n+1));m=m*np.isin(lab,[i for i in range(1,n+1) if s[i]>s.max()*.3])
    X=int(x-a.shape[1]/2);Y=int(y);x0,y0=max(0,X),max(0,Y);x1,y1=min(W,X+a.shape[1]),min(H,Y+a.shape[0]);A_=np.zeros((H,W),np.float32);A_[y0:y1,x0:x1]=m[y0-Y:y1-Y,x0-X:x1-X];F=np.zeros((H,W,3),np.float32);F[y0:y1,x0:x1]=a[y0-Y:y1-Y,x0-X:x1-X]
    sh=np.roll(nd.gaussian_filter(A_,9),(6,10),(0,1))*.35;c.im*=(1-sh*(1-A_))[...,None];c.im=c.im*(1-A_[...,None])+F*A_[...,None]
def M_burning(c,P):M_scroll(c,P,0);[flame(c,W*x,H*.84,h,0) for x,h in((.32,150),(.45,210),(.58,180),(.7,130))]
def oak(c,x,y,h,bark,leaf,lean=0,limbs=5,bare=0):
    w=h*.16;tx=x+lean
    for k in range(6):
        a=(k-2.5)*w*.75;c.line([(x+a*.3,y-h*.1),(x+a*.9,y-4),(x+a*1.7,y+12)],w*.28,lum(bark,.85))
    c.poly([(x-w*.62,y+6),(x-w*.36,y-h*.22),(tx-w*.42,y-h*.52),(tx+w*.42,y-h*.52),(x+w*.36,y-h*.22),(x+w*.62,y+6)],bark,smooth=True,ang=90,shade='h',sh=.5)
    for k in range(limbs):
        a=math.radians(-160+140*k/(limbs-1));l=h*.44;c.line([(tx,y-h*.46),(tx+l*.5*math.cos(a),y-h*.52+l*.5*math.sin(a)),(tx+l*math.cos(a),y-h*.55+l*math.sin(a))],w*.3,bark)
        if bare:
            for d in(-.5,.5):c.line([(tx+l*.6*math.cos(a),y-h*.53+l*.6*math.sin(a)),(tx+l*1.05*math.cos(a+d*.7),y-h*.55+l*1.05*math.sin(a+d*.7))],w*.12,bark)
        else:
            for _ in range(3):
                r=h*c.r.uniform(.13,.19);fan(c,tx+l*math.cos(a)+c.r.uniform(-r,r)*.8,y-h*.55+l*math.sin(a)+c.r.uniform(-.2,.9)*r,r,lum(leaf,c.r.uniform(.8,1.15)),lum(leaf,1.5),n=9,a0=-178,a1=-2)
    for k in range(5):xx=tx+c.r.uniform(-.3,.3)*w;c.line([(xx,y-h*.45),(xx+c.r.uniform(-5,5),y-h*.25),(xx*.6+x*.4,y-h*.04)],2.4,lum(bark,.6),al=.6,edge=0)
def M_oak(c,P,v=0):
    shadow(c,rx=200);oak(c,W/2,H*.9,H*.84,[(112,84,54),(84,64,56),(120,100,72)][v%3],[(196,160,66),(168,92,70),(106,142,92)][v%3],lean=[30,-24,0][v%3])
def M_huorns(c,P):
    for x,y,h,k in((.12,.84,.62,.5),(.88,.84,.64,.5),(.3,.9,.76,.38),(.72,.9,.78,.38),(.5,.95,.9,.26)):oak(c,W*x,H*y,H*h,mix((70,60,56),P[1],k*.5),mix(P[2],(40,54,48),.6),lean=(.5-x)*90,bare=1)
    c.fog(H*.84,50,P[1],.4)
    for i in range(7):x=c.r.uniform(W*.1,W*.9);y=c.r.uniform(H*.42,H*.66);[c.ell(x+d,y,4.5,3.2,(236,216,120),edge=0) for d in(-8,8)]
def M_moot(c,P):
    c.glow(W/2,H*.6,240,P[4],.6)
    for a in(-160,-128,-90,-52,-20):
        t=math.radians(a);x=W/2+300*math.cos(t);y=H*.74+H*.2*(1+math.sin(t))*.7;oak(c,x,y,H*(.58+.1*(1+math.sin(t))),(104,82,58),[(120,140,70),(150,140,64),(92,120,78)][int(-a)%3],lean=(W/2-x)*.12)
    c.ell(W/2,H*.9,150,20,mix(P[1],(255,255,255),.3),al=.5,blur=5,edge=0)
def M_march(c,P):
    for x,y,h in((.08,.8,.6),(.28,.84,.7),(.5,.88,.82),(.72,.84,.7),(.92,.8,.6)):oak(c,W*x,H*y,H*h,(44,34,32),(74,54,36),lean=46)
    for i in range(9):x=W*(.04+i*.115);c.poly([(x,H+10),(x+6,H*.9-c.r.uniform(0,22)),(x+12,H+10)],(30,24,24),edge=0)
    c.fog(H*.95,30,P[4],.45)
def M_boulders(c,P):
    for x,y,r,s in((.3,.3,48,-20),(.52,.5,70,16),(.74,.28,40,40),(.36,.78,56,8),(.68,.82,66,-12)):
        X,Y=W*x,H*y
        if y<.6:[c.line([(X-26-q*9,Y-r*1.1-q*16),(X-50-q*9,Y-r*1.9-q*18)],5,mix(P[1],(255,255,255),.4),al=.5,edge=0) for q in range(-1,2)]
        c.poly([(X+r*1.05*math.cos(t*.785+s)*c.r.uniform(.86,1.08),Y+r*.9*math.sin(t*.785+s)*c.r.uniform(.86,1.08)) for t in range(8)],(134,126,118),ang=35,shade='v',sh=.6,tex=.2);c.line([(X-r*.4,Y-r*.3),(X,Y-r*.1),(X+r*.3,Y+r*.4)],3,(84,78,74),edge=0)
    c.fog(H*.95,36,P[1],.55)
def M_bowl(c,P):
    x,y=W/2,H*.78;c.glow(x,y-90,230,(170,230,160),.8);c.ell(x,y+6,170,18,(0,0,0),blur=6,al=.35,edge=0)
    c.poly([(x-150,y-110),(x-118,y-36),(x-52,y),(x+52,y),(x+118,y-36),(x+150,y-110)],(118,84,52),smooth=True,ang=0,shade='v',sh=.5);c.ell(x,y-112,150,30,(88,60,38));c.ell(x,y-110,134,23,(150,214,168));c.ell(x-30,y-114,50,7,(226,250,220),edge=0,al=.8)
    for i in range(3):c.line([(x-60+i*60,y-130),(x-44+i*60,y-180),(x-66+i*60,y-226),(x-50+i*60,y-270)],5,(224,246,214),al=.45,blur=2,edge=0)
def M_flood(c,P):
    for d in range(5):
        y=H*(.5+d*.11);col=mix((84,134,156),(214,232,234),.55-d*.1);pts=[(-20,H+20),(-20,y)]
        for i in range(13):
            x=i*W/12;pts.append((x,y-26*math.sin(i*1.7+d*1.3)-(36 if i%3==d%3 else 0)))
        c.poly(pts+[(W+20,H+20)],col,smooth=False if 0 else True,ang=0,shade='v',sh=.5)
        for i in range(8):x=c.r.uniform(0,W);c.line([(x,y+16),(x+34,y+4),(x+70,y+14)],4,(240,248,246),al=.75,edge=0)
    for x,y,k in((.26,.62,1.0),(.52,.72,1.25),(.78,.64,1.0)):horse(c,W*x,H*y,k,(226,240,242))
    for i in range(50):c.ell(c.r.uniform(0,W),c.r.uniform(H*.4,H*.75),3,3,(250,255,255),edge=0,al=.8)
    c.fog(H*.82,26,(236,246,246),.7)

# ---------- personnages : figures originales, en buste, même peinture que les décors ----------
SK=[(232,190,154),(214,164,124),(240,206,176),(190,138,100)]
def arm(c,x0,y0,x1,y1,x2,y2,w,col,sk,k=1):
    c.line([(x0,y0),(x1,y1),(x2,y2)],w*k,col,smooth=True);c.ell(x2,y2,12*k,12*k,sk)
def fig(c,x,y,k=1,sk=0,coat=(74,92,60),tun=(150,124,82),hair=(92,58,34),cut='short',hood=None,helm=None,beard=None,ears=0,fem=0,hat=None,look=0,belt=1,wide=1):
    # (x,y) : centre du visage
    s=SK[sk] if isinstance(sk,int) else sk;Q=lambda *p:[(x+a*k,y+b*k) for a,b in p];w=(92 if not fem else 78)*wide;L=look*5*k;dk=lum(coat,.7)
    if cut=='long' and not hood:c.poly(Q((-38,-30),(-50,20),(-54,92),(-30,120),(30,120),(54,92),(50,20),(38,-30),(0,-52)),lum(hair,.82),smooth=True)
    c.poly(Q((-w-22,330),(-w-4,130),(-w+14,84),(-30,58),(30,58),(w-14,84),(w+4,130),(w+22,330)),coat,smooth=False,shade='h',sh=.35)
    c.poly(Q((-34,60),(34,60),(44,330),(-44,330)),tun,shade='v',sh=.3)
    c.line(Q((-36,60),(-44,330)),5*k,dk,smooth=False);c.line(Q((36,60),(44,330)),5*k,dk,smooth=False)
    if belt:c.poly(Q((-46,196),(46,196),(47,216),(-47,216)),LE);c.ring(x,y+206*k,10*k,4*k,GO)
    c.poly(Q((-17,30),(17,30),(22,72),(0,84),(-22,72)),lum(s,.86))
    if hood:c.poly(Q((-74,92),(-60,30),(-58,-30),(-34,-72),(4,-86),(38,-70),(58,-28),(60,30),(74,92),(30,112),(-30,112)),hood,smooth=True,shade='v',sh=.4);c.ell(x,y+2*k,43*k,54*k,lum(hood,.5),edge=0)
    if ears:
        for q in(-1,1):c.poly(Q((q*34,-6),(q*58,-30),(q*38,16)),s)
    elif not hood and not helm:[c.ell(x+q*37*k,y+4*k,8*k,11*k,lum(s,.92)) for q in(-1,1)]
    c.poly(Q((-36,-26),(-36,10),(-24,38),(0,50),(24,38),(36,10),(36,-26),(0,-48)),s,smooth=True,shade='h',sh=.16)
    for q in(-1,1):
        c.ell(x+q*14.5*k+L,y-2*k,3.9*k,5*k,(34,24,22),edge=0);c.line([(x+q*22*k+L,y-15*k),(x+q*8*k+L,y-(15+(0 if fem else 1.5))*k)],3.8*k,lum(beard or hair,.72),smooth=False,edge=0)
    c.line([(x+1*k+L,y+1*k),(x+5*k+L,y+15*k),(x-1*k+L,y+16*k)],2.6*k,lum(s,.72),edge=0);c.line([(x-9*k+L,y+27*k),(x+L,y+29*k),(x+9*k+L,y+26*k)],3*k,(166,84,74) if fem else lum(s,.6),edge=0)
    if fem:[c.ell(x+q*22*k,y+14*k,8*k,6*k,(226,142,120),al=.45,blur=3,edge=0) for q in(-1,1)]
    if beard:c.poly(Q((-37,6),(-22,22),(0,20),(22,22),(37,6),(36,44),(20,76),(0,96) ,(-20,76),(-36,44)),beard,smooth=True,shade='v',sh=.3);c.ell(x+L,y+29*k,9*k,4*k,(150,80,70),edge=0)
    if helm:c.poly(Q((-42,-14),(-40,-46),(-20,-74),(0,-90),(20,-74),(40,-46),(42,-14),(26,-22),(6,-22),(4,12),(-4,12),(-6,-22),(-26,-22)),helm,shade='h',sh=.5);c.line(Q((-42,-18),(42,-18)),5*k,GOD,smooth=False)
    elif hat:c.poly(Q((-66,-24),(-40,-34),(40,-34),(66,-24),(40,-18),(-40,-18)),hat,smooth=True);c.poly(Q((-36,-32),(-30,-70),(0,-82),(30,-70),(36,-32)),lum(hat,1.12),smooth=True)
    elif not hood:
        if cut=='bald':pass
        elif cut in('long',):c.poly(Q((0,-60),(-28,-54),(-44,-22),(-46,30),(-42,74),(-33,60),(-37,16),(-33,-10),(-20,-30),(0,-42)),hair,smooth=True);c.poly(Q((0,-60),(28,-54),(44,-22),(46,30),(42,74),(33,60),(37,16),(33,-10),(20,-30),(0,-42)),lum(hair,.94),smooth=True)
        elif cut=='bun':c.ell(x,y-66*k,22*k,18*k,hair);c.poly(Q((-40,8),(-44,-20),(-28,-50),(0,-58),(28,-50),(44,-20),(40,8),(30,-16),(0,-34),(-30,-16)),hair,smooth=True)
        else:c.poly(Q((-41,2),(-44,-26),(-26,-56),(4,-62),(32,-52),(44,-24),(40,2),(32,-18),(10,-34),(-16,-28),(-32,-16)),hair,smooth=True)
EG=(226,196,120);EB=(96,64,40);ED=(54,42,40)
def quiver(c,x,y,k=1):c.line([(x+50*k,y+150*k),(x+84*k,y+8*k)],30*k,LE,smooth=False);[c.line([(x+(76+i*9)*k,y+4*k),(x+(84+i*11)*k,y-38*k)],6*k,[(226,222,206),(196,74,54),(226,222,206)][i]) for i in range(3)]
def bowman(c,x,y,k,coat,tun,**o):
    quiver(c,x-4,y+10,k);fig(c,x,y,k,coat=coat,tun=tun,**o);s=SK[o.get('sk',0)]
    bx=x-168*k;c.line([(bx+34*k,y-128*k),(bx-8*k,y-60*k),(bx-18*k,y+52*k),(bx-8*k,y+164*k),(bx+34*k,y+232*k)],10*k,WD);c.line([(bx+34*k,y-128*k),(bx+34*k,y+232*k)],2.4*k,(240,236,220),smooth=False,edge=0)
    arm(c,x-78*k,y+112*k,x-120*k,y+120*k,bx-14*k,y+56*k,34,lum(coat,.86),s,k)
def spear(c,x,y0,y1,k=1):c.line([(x,y1),(x,y0)],9*k,WD,smooth=False);c.poly([(x-13*k,y0),(x,y0-50*k),(x+13*k,y0),(x,y0+12*k)],ST)
def guard(c,x,y,k,coat,tun,sh=None,**o):
    spear(c,x+134*k,y-120*k,H+30,k);fig(c,x,y,k,coat=coat,tun=tun,**o);s=SK[o.get('sk',0)];arm(c,x+78*k,y+112*k,x+112*k,y+168*k,x+134*k,y+128*k,34,lum(coat,.86),s,k)
    if sh:c.ell(x-72*k,y+190*k,74*k,84*k,sh,shade='h',sh=.4);c.ring(x-72*k,y+190*k,70*k,9*k,GOD,ry=80*k);c.ell(x-72*k,y+190*k,16*k,18*k,GO)
X0=W*.5;Y0=H*.42
def M_p_archer(c,P,v=0):
    o=[dict(coat=(58,92,56),tun=(132,112,66),hair=EG,cut='long',ears=1),dict(coat=(150,84,58),tun=(206,176,124),hair=EB,beard=(112,72,42),sk=1),dict(coat=(46,92,112),tun=(206,196,160),hair=(150,96,50),cut='long'),dict(coat=(66,78,62),tun=(110,96,70),hood=(54,70,50),hair=ED,ears=0)][v%4];bowman(c,X0+14,Y0,1,**o)
def M_p_guard(c,P,v=0):
    o=[dict(coat=(66,104,62),tun=(206,176,84),helm=(206,186,120),hair=EG,cut='long',ears=1,sh=(60,110,70)),dict(coat=(70,84,126),tun=(226,206,140),hood=None,helm=(190,200,212),hair=EG,cut='long',ears=1),dict(coat=(122,88,66),tun=(186,152,108),helm=(150,150,150),hair=EB,beard=(120,76,44),sk=1,sh=(150,70,48)),dict(coat=(92,70,52),tun=(150,110,70),hair=ED,beard=(64,44,34),sk=3,cut='long',sh=(112,76,46),wide=1.25)][v%4]
    sh=o.pop('sh',None)
    for q,dx in((.62,-212),(.62,214)):
        p=dict(o);guard(c,X0+dx,Y0+52,q,p.pop('coat'),p.pop('tun'),sh,**p)
    guard(c,X0-10,Y0,1,o.pop('coat'),o.pop('tun'),sh,**o)
def M_p_captain(c,P,v=0):
    o=dict(coat=(52,112,104),tun=(214,196,140),hair=(206,150,82),cut='long',ears=1)
    for dx in(-212,214):guard(c,X0+dx,Y0+56,.62,(58,96,88),(190,170,120),None,helm=(196,190,150),hair=EG,cut='long',ears=1)
    fig(c,X0,Y0,1,**o);c.line([(X0-40,Y0-36),(X0,Y0-30),(X0+40,Y0-36)],6,GO);c.ell(X0,Y0-31,6,7,(90,200,190));blade(c,X0+96,Y0+192,250,28,14,leaf=1);arm(c,X0+74,Y0+118,X0+114,Y0+180,X0+92,Y0+200,34,(44,96,90),SK[0])
def M_p_ranger(c,P,v=0):
    for dx,q in((-206,.66),(208,.66)):fig(c,X0+dx,Y0+54,q,coat=(60,66,70),tun=(94,84,70),hood=(50,56,62),hair=ED,beard=(70,52,40))
    fig(c,X0,Y0,1,sk=1,coat=(64,76,72),tun=(104,90,70),hood=(54,66,62),hair=ED,beard=(74,54,40));c.ell(X0-52,Y0+92,13,13,(214,220,226));blade(c,X0+92,Y0+190,250,26,16);arm(c,X0+74,Y0+118,X0+112,Y0+180,X0+88,Y0+198,34,(54,64,62),SK[1])
def M_p_guide(c,P,v=0):
    x=X0;c.line([(x+124,H+20),(x+116,Y0-90)],12,WD,smooth=False);fig(c,x,Y0,1,sk=1,coat=[(104,92,52),(74,96,84)][v%2],tun=(178,148,98),hair=EB,beard=(126,82,48) if v%2==0 else None,hat=[(92,78,46),(104,70,46)][v%2]);arm(c,x+76,Y0+114,x+110,Y0+150,x+120,Y0+96,34,(92,80,48) if v%2==0 else (64,84,74),SK[1]);arm(c,x-78,Y0+114,x-140,Y0+120,x-196,Y0+76,34,(92,80,48) if v%2==0 else (64,84,74),SK[1]);c.line([(x-196,Y0+74),(x-226,Y0+58)],9,SK[1])
def M_p_maiden(c,P,v=0):
    for dx,co,h in((-186,(226,210,160),EG),(188,(188,206,178),(190,132,70))):fig(c,X0+dx,Y0+42,.76,sk=2,coat=co,tun=(244,238,214),hair=h,cut='long',ears=1,fem=1,belt=0)
    x=X0;fig(c,x,Y0,1,sk=2,coat=(240,232,206),tun=(250,246,230),hair=EG,cut='long',ears=1,fem=1,belt=0)
    for i in range(7):a=math.radians(-160+i*23.3);px,py=x+44*math.cos(a),Y0-12+46*math.sin(a);c.ell(px,py,8,8,(250,214,96));c.ell(px,py,3.4,3.4,(200,120,40),edge=0)
    for i in range(9):px=x+c.r.uniform(-54,54);py=Y0+150+c.r.uniform(-26,18);c.line([(px,py),(x,Y0+226)],3,(92,124,62),edge=0);c.ell(px,py,12,12,[(250,222,110),(252,246,226)][i%2]);c.ell(px,py,4,4,(206,136,46),edge=0)
    arm(c,x-64,Y0+110,x-84,Y0+190,x-16,Y0+214,28,(228,218,188),SK[2]);arm(c,x+64,Y0+110,x+84,Y0+190,x+16,Y0+214,28,(228,218,188),SK[2])
def M_p_weaver(c,P,v=0):
    x=X0-96;L=X0+120
    for q in(-92,104):c.line([(L+q,H+10),(L+q,Y0-110)],16,WDD,smooth=False)
    c.line([(L-112,Y0-104),(L+124,Y0-104)],16,WD,smooth=False);[c.line([(L-80+i*11,Y0-98),(L-80+i*11,H)],2.2,(244,238,214),smooth=False,edge=0) for i in range(16)];c.poly([(L-84,Y0+66),(L+90,Y0+66),(L+90,H+10),(L-84,H+10)],(92,128,92),ang=0,tex=.2)
    for j in range(5):c.line([(L-82,Y0+84+j*26),(L+88,Y0+84+j*26)],4,[(206,186,110),(60,96,76)][j%2],smooth=False,edge=0)
    fig(c,x,Y0,1,sk=2,coat=(112,140,116),tun=(232,226,196),hair=(170,112,60),cut='bun',ears=1,fem=1,look=1);arm(c,x+62,Y0+112,x+104,Y0+130,L-60,Y0+58,28,(100,126,104),SK[2])
def M_p_smith(c,P,v=0):
    x=X0-60;ax=X0+120;c.glow(ax,Y0+120,220,(255,150,60),.7);dw=v%3==1
    if dw:fig(c,x,Y0+14,1,sk=1,coat=(104,72,48),tun=(150,104,62),hair=(170,98,48),beard=(184,108,54),wide=1.2)
    else:fig(c,x,Y0,1,sk=1,coat=(96,82,74),tun=(104,70,46),hair=ED,cut='short',beard=(66,46,38),wide=1.12)
    c.poly([(ax-80,Y0+150),(ax+66,Y0+150),(ax+124,Y0+162),(ax+64,Y0+186),(ax+34,Y0+190),(ax+50,H+10),(ax-50,H+10),(ax-34,Y0+190),(ax-74,Y0+182)],(74,76,84),shade='v',sh=.5);c.poly([(ax-36,Y0+138),(ax+44,Y0+138),(ax+44,Y0+150),(ax-36,Y0+150)],(255,176,70),edge=0)
    co=(104,72,48) if dw else (96,82,74);arm(c,x+84,Y0+112,x+132,Y0+70,x+120,Y0+6,36,lum(co,.86),SK[1]);c.line([(x+112,Y0+30),(x+138,Y0-76)],13,WD,smooth=False);c.poly([(x+98,Y0-72),(x+108,Y0-112),(x+186,Y0-92),(x+176,Y0-52)],STD)
    for i in range(16):a=c.r.uniform(-2.9,-.2);q=c.r.uniform(30,120);c.line([(ax+q*math.cos(a),Y0+138+q*.8*math.sin(a)),(ax+(q+10)*math.cos(a),Y0+138+(q+10)*.8*math.sin(a))],3,(255,226,130),edge=0)
def M_p_rune(c,P,v=0):
    x=X0-40;fig(c,x,Y0+6,1,sk=1,coat=(86,80,104),tun=(150,128,88),hair=(206,200,188),beard=(222,216,204),cut='bald',wide=1.15);sx=X0+112;c.poly([(sx-66,H+10),(sx-72,Y0+84),(sx-40,Y0+52),(sx+44,Y0+46),(sx+78,Y0+88),(sx+74,H+10)],(132,130,128),ang=35,shade='h',sh=.4)
    for px in(-34,8,46):
        q=sx+px;c.line([(q,Y0+98),(q,Y0+150)],6,(120,214,232),smooth=False,edge=0);c.line([(q,Y0+98),(q+16,Y0+114),(q,Y0+128)],5,(120,214,232),smooth=False,edge=0)
    c.glow(sx+6,Y0+124,110,(120,214,232),.35);arm(c,x+84,Y0+118,x+110,Y0+96,x+128,Y0+74,34,(74,68,90),SK[1]);c.line([(x+120,Y0+62),(x+146,Y0+98)],8,STD,smooth=False)
def M_p_pick(c,P,v=0):
    for dx,b in((-196,(150,86,44)),(198,(96,70,54))):
        c.line([(X0+dx+70,H+10),(X0+dx+70,Y0-20)],8,WD,smooth=False);c.line([(X0+dx+30,Y0-2),(X0+dx+70,Y0-26),(X0+dx+112,Y0-2)],10,ST);fig(c,X0+dx,Y0+70,.74,sk=1,coat=(92,76,66),tun=(140,104,66),hair=b,beard=b,helm=(150,152,156),wide=1.2)
    x=X0;c.line([(x+122,H+10),(x+118,Y0-92)],12,WD,smooth=False);c.line([(x+50,Y0-62),(x+118,Y0-100),(x+188,Y0-62)],15,ST);fig(c,x,Y0+14,1,sk=1,coat=(112,70,50),tun=(160,118,70),hair=(190,108,50),beard=(204,118,54),helm=(176,178,180),wide=1.22);arm(c,x+92,Y0+124,x+128,Y0+170,x+122,Y0+110,38,(98,62,44),SK[1])
def M_p_warrior(c,P,v=0):
    for dx,b in((-196,(86,62,50)),(198,(178,112,58))):M_axe(c,P,x=X0+dx+74,y=Y0+50,k=.5,rot=6);fig(c,X0+dx,Y0+70,.74,sk=1,coat=(86,92,104),tun=(140,50,40),hair=b,beard=b,helm=(140,146,154),wide=1.2)
    x=X0;M_axe(c,P,x=x+138,y=Y0+30,k=.78,rot=8);fig(c,x,Y0+14,1,sk=1,coat=(96,104,118),tun=(158,54,42),hair=(120,74,44),beard=(132,80,46),helm=(178,184,190),wide=1.22);arm(c,x+92,Y0+124,x+130,Y0+180,x+134,Y0+128,38,(84,92,106),SK[1])
def M_p_merchant(c,P,v=0):
    x=X0-50;fig(c,x,Y0,1,sk=2,coat=(150,52,58),tun=(232,206,142),hair=EB,beard=(128,82,46),hat=(108,38,50),wide=1.18);a=X0+122
    c.poly([(a-84,H+10),(a-84,Y0+170),(a+84,Y0+170),(a+84,H+10)],WD,ang=0);c.poly([(a-92,Y0+156),(a+92,Y0+156),(a+92,Y0+172),(a-92,Y0+172)],WDD,ang=0)
    for i,(px,co) in enumerate(((-58,(206,74,54)),(-22,(228,176,72)),(14,(206,74,54)),(50,(110,140,70)))):c.ell(a+px,Y0+142,19,17,co)
    arm(c,x+86,Y0+114,x+122,Y0+110,x+148,Y0+74,34,(132,46,52),SK[2]);[c.ell(x+148+q*12,Y0+60-abs(q)*3,8,8,GO) for q in(-1,0,1)]
def M_p_watch(c,P,v=0):
    x=X0-30;spear(c,x-116,Y0-92,H+20);fig(c,x,Y0,1,sk=0,coat=(44,70,96),tun=(120,112,96),hood=(38,60,84),hair=EB,beard=(112,80,54));arm(c,x-78,Y0+114,x-112,Y0+170,x-116,Y0+124,34,(38,60,84),SK[0]);lx,ly=x+158,Y0+74;c.glow(lx,ly,210,(255,206,104),.85);arm(c,x+78,Y0+114,x+120,Y0+70,lx,Y0-6,34,(38,60,84),SK[0])
    c.ring(lx,ly-64,12,4,GOD);c.poly([(lx-32,ly-36),(lx,ly-58),(lx+32,ly-36)],GOD);c.poly([(lx-27,ly-36),(lx+27,ly-36),(lx+31,ly+44),(lx-31,ly+44)],(255,226,140),edge=0);[c.line([(lx+q,ly-36),(lx+q*1.1,ly+44)],5,GOD,smooth=False) for q in(-28,0,28)];c.poly([(lx-36,ly+44),(lx+36,ly+44),(lx+36,ly+56),(lx-36,ly+56)],GOD)
def M_p_chief(c,P,v=0):
    for dx,o in((-200,dict(coat=(120,92,58),tun=(184,150,100),hair=EB,beard=(112,72,42))),(202,dict(coat=(92,104,66),tun=(196,166,110),hair=(170,110,60),cut='long',fem=1))):fig(c,X0+dx,Y0+56,.7,sk=1,**o)
    x=X0;fig(c,x,Y0,1,sk=1,coat=(108,76,50),tun=(168,116,66),hair=(150,142,130),beard=(178,170,156),cut='long',wide=1.15);c.poly([(x-104,Y0+84),(x-60,Y0+60),(x-18,Y0+96),(x,Y0+108),(x+18,Y0+96),(x+60,Y0+60),(x+104,Y0+84),(x+84,Y0+124),(x+30,Y0+128),(x-30,Y0+128),(x-84,Y0+124)],(70,50,38),smooth=True,tex=.3);c.line([(x-40,Y0-34),(x,Y0-42),(x+40,Y0-34)],7,GOD);M_axe(c,P,x=x+132,y=Y0+60,k=.62,rot=6);arm(c,x+86,Y0+124,x+124,Y0+178,x+130,Y0+136,36,(92,64,42),SK[1])
MOT={k[2:]:v for k,v in globals().items() if k.startswith('M_')}
