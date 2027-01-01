import sys;sys.path.insert(0,'/home/claude/art')
from scenes import *
from PIL import Image
L=[('sword','hills','sepia',0),('bow','forest','leaf',0),('orcs','war','blood',0),('hall','plain','rose',0),('spiders','forest','night',0),('ring','void','plum',0),('tower','war','mint',0),('riders','plain','fog',0),('wraith','ruins','mint',0),('eye','void','fire',0),('fire','mount','night',0),('boat','river','teal',0),('book','hall','gold',0),('wolves','mount','grey',0),('troll','cave','teal',0),('eagle','mount','rose',0),('shield','hall','blood',0),('lights','marsh','fog',1),('trees','plain','gold',0),('market','river','rose',0)]
o=Image.new('RGB',(5*384,4*264))
import time;t=time.time()
for i,(m,s,p,v) in enumerate(L):o.paste(scene(m+s,m,s,p,v).done((384,264)),((i%5)*384,(i//5)*264))
print(time.time()-t);o.save('/tmp/at.png')
