// Étape 1 du tracé des chemins : node geo.js > /tmp/geo.json (depuis src/), puis python3 route.py
const fs=require('fs');let s=['text.js','reuse.js','data.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n');const u=fs.readFileSync('ui.js','utf8');
const g=(re)=>u.match(re)[0];
s+='\n'+g(/const RSLOT=[^\n]*/)+'\n'+g(/const SHMM=[^\n]*/);
s+=`;const o={};for(const l in LOCS){const L=LOCS[l];if(L.dot)continue;let w=0;for(const g of ['fr','en','it']){LANG=g;w=Math.max(w,LN(l).length*6.6,([L.ty.map(TN).join(' · '),RECLOC[l]?RECSYM[RECLOC[l]]:''].filter(Boolean).join(' · ')).length*5.4)}o[l]={x:L.x,y:L.y,w:w+16,fort:L.cat==='fort'}}console.log(JSON.stringify({o,TH:THSLOT,RS:RSLOT,ASS,SHW,SHH,SLW,SLH,E:EDGES}))`;
new Function('localStorage','console',s)({getItem(){}},console);
