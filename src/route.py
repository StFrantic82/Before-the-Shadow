import json,math,random,itertools
d=json.load(open('/tmp/geo.json'));L=d['o']
R=[]
for l,o in L.items():
    w=o['w'];R.append((o['x']-w/2,o['y']+23,o['x']+w/2,o['y']+52,l,'plate'))
for l,(x,y) in d['TH'].items():R.append((x,y,x+d['SHW'],y+d['SHH'],l,'slot'))
for l,s in d['RS'].items():R.append((s['x'],s['y'],s['x']+d['SLW'],s['y']+d['SLH'],l,'rec'))
A=d['ASS'];R.append((A['x'],A['y'],A['x']+A['w'],A['y']+A['h'],'','ass'));R.append((936,20,1000,560,'','rit'))
def overlap():
    for a,b in itertools.combinations(R,2):
        if a[0]<b[2]+2 and b[0]<a[2]+2 and a[1]<b[3]+1 and b[1]<a[3]+1:
            ox=min(a[2],b[2])-max(a[0],b[0]);oy=min(a[3],b[3])-max(a[1],b[1]);
            if ox>0 and oy>0:print('chevauche',a[4:],b[4:],round(ox),round(oy))
def anchors(l):
    o=L[l];x,y,w=o['x'],o['y'],o['w'];out=[((x,y-29),(0,-1))]
    sl=l in d['TH'] and d['TH'][l][0]<x
    if not o['fort']:
        out.append(((x+29,y),(1,0)) if sl else ((x-29,y),(-1,0)))
        out.append(((x+21,y-20),(.7,-.7)) if sl else ((x-21,y-20),(-.7,-.7)))
    yb=y+55
    for f in(-.4,-.2,0,.2,.4):out.append(((x+w*f,yb),(0,1)))
    out+= [((x-w/2-3,y+38),(-1,0)),((x+w/2+3,y+38),(1,0))]
    return out
def bez(p,a,b,q,n=36):
    r=[]
    for i in range(n+1):
        t=i/n;u=1-t;c=(u**3,3*u*u*t,3*u*t*t,t**3);r.append((c[0]*p[0]+c[1]*a[0]+c[2]*b[0]+c[3]*q[0],c[0]*p[1]+c[1]*a[1]+c[2]*b[1]+c[3]*q[1]))
    return r
C=5
def bad(pts,a,b):
    m=pts[len(pts)//2]
    for i,(x,y) in enumerate(pts):
        if not(14<x<926 and 14<y<636):return True
        e=min(i,len(pts)-1-i)
        for r in R:
            c=C if e>2 else (-1 if r[4] in(a,b) else C)
            if r[0]-c<x<r[2]+c and r[1]-c<y<r[3]+c:return True
        for l,o in L.items():
            if l not in(a,b) and math.hypot(x-o['x'],y-o['y'])<33:return True
            if l in(a,b) and e>2 and math.hypot(x-o['x'],y-o['y'])<27:return True
    for r in R:
        if r[0]-10<m[0]<r[2]+10 and r[1]-10<m[1]<r[3]+10:return True
    for o in L.values():
        if math.hypot(m[0]-o['x'],m[1]-o['y'])<42:return True
    return False
def length(p):return sum(math.dist(p[i],p[i+1]) for i in range(len(p)-1))
def seg(a,b,c,e):
    f=lambda p,q,r:(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0])
    return f(a,b,c)*f(a,b,e)<0 and f(c,e,a)*f(c,e,b)<0
def cross(p,q):return any(seg(p[i],p[i+2],q[j],q[j+2]) for i in range(0,35,2) for j in range(0,35,2))
def near(p,q):return sum(1 for x in p[4:-4:3] if min(math.dist(x,y) for y in q[2:-2:3])<16)
if __name__=='__main__':
    overlap();cand={}
    for a,b in d['E']:
        c=[]
        for (p,n) in anchors(a):
            for (q,m) in anchors(b):
                D=math.dist(p,q)
                for k1 in(.15,.3,.5,.8,1.2):
                    for k2 in(.15,.3,.5,.8,1.2):
                        h=max(D,60);A1=(p[0]+n[0]*h*k1,p[1]+n[1]*h*k1);B1=(q[0]+m[0]*h*k2,q[1]+m[1]*h*k2)
                        pts=bez(p,A1,B1,q)
                        if bad(pts,a,b):continue
                        # courbure
                        ang=0
                        for i in range(1,len(pts)-1):
                            t1=math.atan2(pts[i][1]-pts[i-1][1],pts[i][0]-pts[i-1][0]);t2=math.atan2(pts[i+1][1]-pts[i][1],pts[i+1][0]-pts[i][0]);ang+=abs((t2-t1+math.pi)%(2*math.pi)-math.pi)
                        c.append((length(pts)+ang*28,[*p,*A1,*B1,*q],pts))
        c.sort(key=lambda z:z[0]);cand[a+'-'+b]=c[:45];print(a,b,len(c),round(c[0][0]) if c else 'AUCUN')
    K=[k for k in cand if cand[k]];best=None;PC={}
    for run in range(8):
        random.seed(run);cur={k:(0 if run==0 else random.randrange(min(8,len(cand[k])))) for k in K}
        def pair(k,i,o,j):
            key=(k,i,o,j)
            if key in PC:return PC[key]
            s=0;z=cand[k][i];q=cand[o][j][2]
            if 1:
                if 1:
                    if cross(z[2],q):s+=400
                    s+=near(z[2],q)*12
                    if math.dist(z[2][0],q[0])<12 or math.dist(z[2][0],q[-1])<12 or math.dist(z[2][-1],q[0])<12 or math.dist(z[2][-1],q[-1])<12:s+=10
            PC[key]=PC[(o,j,k,i)]=s
            return s
        def cost(k,i):return cand[k][i][0]+sum(pair(k,i,o,cur[o]) for o in K if o!=k)
        for _ in range(4):
            for k in random.sample(K,len(K)):cur[k]=min(range(len(cand[k])),key=lambda i:cost(k,i))
        t=sum(cost(k,cur[k]) for k in K)
        if best is None or t<best[0]:best=(t,dict(cur))
    cur=best[1];x=[(a,b) for a,b in itertools.combinations(K,2) if cross(cand[a][cur[a]][2],cand[b][cur[b]][2])]
    print('croisements',x);json.dump({k:[round(v) for v in cand[k][cur[k]][1]] for k in K},open('/tmp/via.json','w'));print(open('/tmp/via.json').read())
