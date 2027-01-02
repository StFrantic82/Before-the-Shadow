# réseau (66→40→20→1, ReLU) qui juge une position ; entraîné en numpy sur des parties entre IA (gen.js)
import numpy as np,sys,json,glob,time
pat,out,ep=sys.argv[1],sys.argv[2],int(sys.argv[3]) if len(sys.argv)>3 else 12
NF=int(open('/tmp/nf').read());NET={};rng=np.random.default_rng(1)
for s in ([int(sys.argv[4])] if len(sys.argv)>4 else (1,2,3,4,5,6)):
    fs=[f for p in pat.split(',') for f in glob.glob(p.replace('%',str(s)))]
    if not fs:continue
    t0=time.time();D=[np.fromfile(f,np.float32).reshape(-1,NF+1) for f in fs]
    tr=np.concatenate([d[:int(len(d)*.92)] for d in D]);te=np.concatenate([d[int(len(d)*.92):] for d in D])
    if len(tr)>300000:tr=tr[rng.choice(len(tr),300000,False)]
    mu=tr[:,1:].mean(0);sd=tr[:,1:].std(0)+1e-3
    X=(tr[:,1:]-mu)/sd;Y=tr[:,:1];sz=[NF,40,20,1]
    W=[(rng.normal(0,np.sqrt(2/a),(a,b))).astype('f') for a,b in zip(sz,sz[1:])];W[-1]*=.1;B=[np.zeros(b,'f') for b in sz[1:]];B[-1][:]=Y.mean()
    P=W+B;M=[np.zeros_like(p) for p in P];V=[np.zeros_like(p) for p in P];k=0;n=len(X);bs=256;T=ep*(n//bs)
    for e in range(ep):
        I=rng.permutation(n)
        for i in range(0,n-bs+1,bs):
            x=X[I[i:i+bs]];y=Y[I[i:i+bs]];A=[x]
            for j in range(3):
                h=A[-1]@W[j]+B[j];A.append(np.maximum(h,0) if j<2 else h)
            g=(A[3]-y)*2/bs;gw=[0]*3;gb=[0]*3
            for j in (2,1,0):
                gw[j]=A[j].T@g+1e-5*W[j];gb[j]=g.sum(0)
                if j:g=(g@W[j].T)*(A[j]>0)
            k+=1;lr=2e-3*(1-k/T)+2e-5
            for p,q,m,v in zip(P,gw+gb,M,V):
                m*=.9;m+=.1*q;v*=.999;v+=.001*q*q;p-=lr*(m/(1-.9**k))/(np.sqrt(v/(1-.999**k))+1e-8)
    h=(te[:,1:]-mu)/sd
    for j in range(3):h=h@W[j]+B[j];h=np.maximum(h,0) if j<2 else h
    print('S%d %d lignes R2 %.3f (%.0fs)'%(s,n,1-((h-te[:,:1])**2).mean()/te[:,0].var(),time.time()-t0),flush=True)
    w0=W[0]/sd[:,None];b0=B[0]-mu@w0
    NET[s]=[{'w':np.round(w.T,4).tolist(),'b':np.round(b,4).tolist()} for w,b in zip([w0,W[1],W[2]],[b0,B[1],B[2]])]
open(out,'w').write('/* réseau qui juge une position, entraîné sur des parties entre IA (src/train.py) */\nconst NETW='+json.dumps(NET,separators=(',',':'))+';\n')
