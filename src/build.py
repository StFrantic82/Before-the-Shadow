# Reconstruit index.html à partir des sources : python3 src/build.py
import os
d=os.path.dirname(os.path.abspath(__file__))
js='\n'.join(open(os.path.join(d,f),encoding='utf-8').read() for f in ['text.js','art.js','reuse.js','data.js','scen.js','s23.js','s23t.js','s5.js','s6.js','heroes.js','deckval.js','names.js','allies.js','encs.js','engine.js','ai.js','netw.js','refs.js','stats.js','net.js','ui.js','s23ui.js','tokens.js','heroesui.js','guide.js','statsui.js','panels.js'])
head=open(os.path.join(d,'head.html'),encoding='utf-8').read();tail=open(os.path.join(d,'tail.html'),encoding='utf-8').read()
open(os.path.join(d,'..','index.html'),'w',encoding='utf-8').write(head+'<script>'+open(os.path.join(d,'peer.js'),encoding='utf-8').read()+'</script>\n<script>\n{\n'+js+'\n}\n</script>'+tail)
