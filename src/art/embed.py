import os,base64,json,subprocess
d='/home/claude/art/out/'
js=r"""const fs=require('fs');const rd=f=>fs.readFileSync('/home/claude/v2/'+f,'utf8');const src=['text.js','reuse.js','data.js','scen.js','s23.js','s23t.js','s5.js','s6.js','heroes.js','deckval.js','names.js','allies.js','encs.js'].map(rd).join('\n');
const f=new Function('localStorage','document','location',src+';return [...Object.keys(CARDS).map(k=>k.endsWith("_h")?"h_"+k.slice(0,-2):k),...Object.keys(SH).map(k=>"S_"+k),...Object.keys(ENC).map(k=>"E_"+k),...SPELLS.map(s=>s.k)]');console.log(JSON.stringify(f({getItem:()=>null},{},{hash:''})))"""
K=json.loads(subprocess.run(['node','-e',js],capture_output=True,text=True,check=True).stdout)
K.append('S_uruk2') # jeton Chasseurs
miss=[k for k in K if not os.path.exists(d+k+'.webp')];print('manquantes',miss)
# une seule image par nom : le Mouvement de l'Ombre est commun aux scénarios
o={k:'data:image/webp;base64,'+base64.b64encode(open(d+('S_move' if k.startswith('S_move') else k)+'.webp','rb').read()).decode() for k in sorted(set(K)-set(miss))}
open('/home/claude/v2/art.js','w').write('/* illustrations : moteur de peinture (src/art) et images fournies par l’auteur */\nconst ART='+json.dumps(o)+';\n');print(len(o),os.path.getsize('/home/claude/v2/art.js'))
