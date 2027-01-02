# Fabrique les PDF « print and play » (A4, échelle 1) : python3 src/pnp.py <dossier de sortie>
# Nécessite playwright et Google Chrome.
import asyncio,os,sys,tempfile
from playwright.async_api import async_playwright
d=os.path.dirname(os.path.abspath(__file__));out=sys.argv[1] if len(sys.argv)>1 else os.path.join(d,'..')
rd=lambda f:open(os.path.join(d,f),encoding='utf-8').read()
js='\n'.join(rd(f) for f in ['text.js','art.js','reuse.js','data.js','scen.js','s23.js','s23t.js','s5.js','s6.js','heroes.js','deckval.js','names.js','allies.js','encs.js','engine.js','ai.js','netw.js','refs.js','stats.js','net.js','ui.js','s23ui.js','tokens.js','heroesui.js','guide.js','statsui.js','panels.js'])
# illustrations en JPEG : Chrome les intègre telles quelles, le PDF reste léger
import re,base64,io
from PIL import Image
def _jpg(m):
    b=io.BytesIO();Image.open(io.BytesIO(base64.b64decode(m[1]))).convert('RGB').save(b,'JPEG',quality=82);return 'data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode()
# polices intégrées : le PDF ne dépend pas du réseau
def _fonts():
    o=''
    for n in sorted(os.listdir(os.path.join(d,'fonts'))):
        m=re.match(r'(.+)-latin-(\d+)-(normal|italic)\.woff2',n)
        if m:o+="@font-face{font-family:'%s';font-weight:%s;font-style:%s;src:url(data:font/woff2;base64,%s) format('woff2')}"%(m[1].replace('-',' ').title(),m[2],m[3],base64.b64encode(open(os.path.join(d,'fonts',n),'rb').read()).decode())
    return '<style>'+o+'</style>'
js=re.sub(r'data:image/webp;base64,([A-Za-z0-9+/=]+)',_jpg,js)
GEN=r"""
window.__pnp=lang=>{LANG=lang;const X=PX(),S=T(),i=LI(),t=(a,b,c)=>[a,b,c][i];
 const css=`@page{size:A4;margin:0}html,body{background:#fff!important;margin:0}body>*:not(#pnp){display:none!important}
 #pnp *{box-shadow:none!important;text-shadow:none!important;filter:none!important}#pnp .pg{width:210mm;height:297mm;position:relative;overflow:hidden;break-after:page;background:#fff;color:#2b2418}
 #pnp .cap{position:absolute;left:12mm;top:5mm;font:9pt Alegreya Sans,sans-serif}
 #pnp .grid{position:absolute;left:21mm;top:14mm;display:grid;grid-template-columns:repeat(3,56mm);grid-auto-rows:87mm}
 #pnp .cell{width:56mm;height:87mm;outline:.2mm solid #999;overflow:hidden;background:#fffaf0}
 #pnp .cell>*:not(img){zoom:1.32}#pnp .grid.mini{left:17mm;top:12.5mm;grid-template-columns:repeat(4,44mm);grid-auto-rows:68mm}#pnp .mini .cell{width:44mm;height:68mm}#pnp .mini .cell>*:not(img){zoom:1.04}#pnp .cell .card,#pnp .cell .shcard,#pnp .cell .mcard{width:160px;height:249px;border-radius:0;box-shadow:none}
 @page land{size:A4 landscape;margin:0}#pnp .pg.ls{page:land;width:297mm;height:210mm}#pnp .hbp{position:absolute;left:28mm;width:240mm}#pnp .hbp .pbw{margin:0;max-width:none;width:240mm}
 /* places à la taille du matériel : cubes de 8 mm, petits jetons de 9 mm */
 #pnp .hbp .hbs{min-height:47px;font-size:10.6px;line-height:1.12}#pnp .hbp .hbs .dc{width:31px!important;height:31px!important;background:none!important;border:.3mm dashed #6b4b27!important}#pnp .hbp .mck{width:32px;height:32px}#pnp .hbp .trz>div{flex-wrap:nowrap;flex:1}#pnp .hbp .lot{flex:1;min-height:44px;justify-content:flex-end;align-items:flex-end}#pnp .hbp .lot .cube{display:none}#pnp .hbp .lot::before{content:attr(data-n) ' ▢';font:700 13px Alegreya Sans,sans-serif;color:#6b4b27;margin-right:auto;align-self:flex-start}
 #pnp .hbp .lh{width:34px!important;height:34px!important;font-size:17px}#pnp .hbp .lh.no{font-size:12px}#pnp .hbp .axt{width:36px!important;height:36px!important}#pnp .tk.sm i{width:9mm;height:9mm;font-size:9pt}
 #pnp .tfold{position:absolute;left:14mm;top:16mm;right:14mm;display:flex;flex-wrap:wrap;gap:6mm 5mm}#pnp .tf{display:flex;flex-direction:column;align-items:center;gap:1mm}#pnp .tf u{width:100%;border-top:.25mm dashed #555}#pnp .tf small{font:7.5pt Alegreya Sans,sans-serif;text-align:center;margin-top:1mm}#pnp .tf svg{display:block}
 #pnp .dc{background:#fff!important;border:.3mm solid #2b2418!important}#pnp .nch em{display:none}#pnp .pboard{--hc:#8b6a3e!important}#pnp .pboard *{opacity:1!important}
 #pnp .tk{display:flex;flex-wrap:wrap;gap:4mm;padding:0 14mm}#pnp .tk i{width:15mm;height:15mm;border-radius:50%;display:grid;place-items:center;font:700 13pt Cinzel,serif;color:#fff;border:.4mm solid #2b2418;font-style:normal}#pnp .tk i img{display:block}#pnp .tk i:has(img){grid-auto-flow:column;gap:0}#pnp .hrt{display:inline-flex;gap:3mm;vertical-align:middle;margin-left:8mm}#pnp .hrt i{width:12mm;height:12mm;border:.4mm solid #8e2a2a;border-radius:50%;display:grid;place-items:center;color:#8e2a2a;font-style:normal;font-size:16pt}`;
 const st=document.createElement('style');st.textContent=css;document.documentElement.dataset.theme='light';
 let h='';const pg=(c,b,k='')=>{h+=`<div class="pg ${k}"><div class="cap">Before the Shadow · ${c}</div>${b}</div>`};
 // plateau central : état de départ vide
 for(const sn of[1,2,3,5,6,4]){setScen(sn);demo(()=>{while(G.players.length<4)G.players.push({...G.players[0]});G.phase='shadow';G.turn=freshTurn();G.corrupt=[];G.rit=0;G.rec=Object.fromEntries(Object.keys(REC).map(k=>[k,[]]));G.shadow=[];G.shDiscard=[];G.blocks={};G.chief=null;G.round=1;G.players.forEach(p=>p.loc='none');
  renderMap();const sv=document.querySelector('#map svg').cloneNode(true);sv.querySelectorAll('.loc').forEach(g=>{});
  document.getElementById('map').innerHTML='';
  // étiquette R0 du Rituel : inutile à l'impression
  [...sv.querySelectorAll('[data-tip]')].filter(g=>/^R0$/.test(g.textContent.trim())).forEach(g=>g.remove());
  const sl=Object.values(RSLOT).map(s=>`<rect x="${s.x}" y="${s.y}" width="${s.sh?SHW:SLW}" height="${s.sh?SHH:SLH}" rx="4" fill="#f7f0de" fill-opacity=".8" stroke="#8b6a3e" stroke-width="1.5" stroke-dasharray="5 3"/>`).join('');
  const vb=sv.innerHTML+sl,W=190,H=247;let n=0;
  for(let r=0;r<2;r++)for(let c=0;c<4;c++){n++;pg(t('plateau central','main board','tabellone centrale')+` ${t('scénario','scenario','scenario')} ${sn}`+` · ${n}/8 · ${t('ligne','row','riga')} ${r+1}, ${t('colonne','column','colonna')} ${c+1}`,`<div style="position:absolute;left:10mm;top:25mm;width:${W}mm;height:${H}mm;overflow:hidden;outline:.2mm solid #999"><svg viewBox="0 0 1000 650" style="position:absolute;left:${-c*W}mm;top:${-r*H}mm;width:760mm;height:494mm;max-width:none">${vb}</svg></div>`)}
  if(sn===4)for(let a=0;a<HK.length;a+=2)pg(t('plateaux de héros','hero boards','plance degli eroi'),HK.slice(a,a+2).map((k,z)=>{const q=G.players[0];q.hero=k;q.hp=HEROES[k].hp;q.trophies=0;q.axe=0;q.perm=[];q.cou=null;q.mir=null;q.side=null;return `<div class="hbp" style="top:${z?108:9}mm">${playerBoard(q,false)}</div>`}).join(''),'ls')
 })}
 // cartes
 const gr=cardGroups(),PGN=()=>(h.match(/class="pg /g)||[]).length+1;
 const sheet=(items,name,mm,per,cls,bk)=>{const a=PGN(),N=Math.ceil(items.length/per);for(let k=0;k<items.length;k+=per)pg(`${name} ${k/per+1}/${N} · ${mm} mm`+(bk?'':` · ${t('à coller dos à dos','glue back to back','incollare dorso contro dorso')}`),`<div class="grid ${cls}">${items.slice(k,k+per).map(c=>`<div class="cell">${c}</div>`).join('')}</div>`);
  if(bk)pg(t(`dos : à imprimer ${N} fois, au verso des pages ${a} à ${a+N-1}`,`back: print ${N} times, on the back of pages ${a} to ${a+N-1}`,`dorso: stampare ${N} volte, sul retro delle pagine da ${a} a ${a+N-1}`)+` · ${BKN[bk][i]}`,`<div class="grid ${cls}">${Array(per).fill(`<div class="cell"><img src="${backU(bk)}" style="zoom:1;width:100%;height:100%;display:block"></div>`).join('')}</div>`)};
 const ex=f=>gr.filter(f).flatMap(g=>g.i.flatMap(x=>Array(x.n).fill(x.h))),aid=g=>g.t===AIDT[i].t,spl=g=>g.t===HEROES.gandalf.n+' · '+HX().spW;
 sheet(ex(g=>(g.c===0||g.c===1||g.c===4)&&!aid(g)),t('cartes','cards','carte'),'56 × 87',9,'','de');
 sheet(ex(aid),t('aides de jeu','player aids','aiuti di gioco'),'56 × 87',9,'','');
 sheet(ex(g=>g.c===2&&!spl(g)),t('cartes Ombre','Shadow cards','carte Ombra'),'44 × 68',16,'mini','sh');
 sheet(ex(g=>g.c===5),t('cartes Rencontre','Encounter cards','carte Incontro'),'44 × 68',16,'mini','en');
 sheet(ex(spl),t('Sorts de Gandalf','Gandalf’s Spells','Incantesimi di Gandalf'),'44 × 68',16,'mini','sp');
 sheet(ex(g=>g.c===3),t('missions secrètes','secret missions','missioni segrete'),'44 × 68',16,'mini','ms');
 // jetons
 const tk=(ti,n,col,tx,sm)=>`<h3 style="margin:5mm 14mm 2mm;font-size:11pt">${ti.replace(/★/g,()=>gstar(15))} (${n})</h3><div class="tk ${sm?'sm':''}">${Array.from({length:n},(_,j)=>`<i style="background:${col}">${typeof tx==='function'?tx(j):tx}</i>`).join('')}</div>`;
 pg(t('jetons','tokens','segnalini'),'<div style="padding-top:12mm">'+tk(t('Œil','Eye','Occhio'),1,'#7a1f6b','👁')+tk('Nazgûl · ★2',9,'#3a1e3a',`<svg viewBox="-16 -16 32 32" width="15mm" height="15mm">${tkart('S_rider','#3a1e3a')}</svg>`)+tk(t('Corruption (sur un lieu)','Corruption (on a location)','Corruzione (su un luogo)'),8,'#5b2a66',ic('S',22)+ic('S',22))+tk(t('Pouvoir (sur les plateaux de héros)','Power (on hero boards)','Potere (sulle plance degli eroi)'),8,'#7a4a22','✦',1)+'</div>');pg(t('jetons','tokens','segnalini'),'<div style="padding-top:12mm">'+tk(t('Blessure','Wound','Ferita'),27,'#b0302a','✕',1)+'</div>');
 // jetons de scénario : recto au-dessus du trait, verso dessous ; on plie, on colle, on découpe
 for(const sn of[1,2,3,4,5,6]){setScen(sn);const L=tokSheet(sn);pg(t('jetons du scénario','tokens, scenario','segnalini dello scenario')+' '+sn+' · '+SCN[sn-1].n[LI()],`<div class="tfold">${L.map(([n,d,f,b])=>`<div class="tf" style="width:${d+4}mm"><svg viewBox="-16 -16 32 32" width="${d}mm" height="${d}mm">${f}</svg><u></u><svg viewBox="-16 -16 32 32" width="${d}mm" height="${d}mm" style="transform:rotate(180deg)">${b}</svg><small>${esc(n)}</small></div>`).join('')}</div>`)}setScen(4);
 document.head.append(st);const el=document.createElement('div');el.id='pnp';el.innerHTML=h;el.querySelectorAll('[filter]').forEach(e=>{if(e.tagName==='rect')e.remove();else e.removeAttribute('filter')});el.querySelectorAll('.hbs .cbs em').forEach(e=>e.remove());el.querySelectorAll('.trz>b').forEach(e=>e.textContent=e.textContent.replace(/ · 0$/,''));document.body.append(el);return el.querySelectorAll('.pg').length}
"""
html=re.sub(r'<link[^>]*(googleapis|gstatic)[^>]*>','',rd('head.html'))+_fonts()+'<script>\n{\n'+js+GEN+'\n}\n</script>'+rd('tail.html')
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        with tempfile.NamedTemporaryFile('w',suffix='.html',delete=False,encoding='utf-8') as f:f.write(html)
        for l in ('fr','en','it'):
            g=await b.new_page(viewport={'width':1400,'height':900});g.on('pageerror',lambda e:print('ERR',e));await g.goto('file://'+f.name)
            n=await g.evaluate(f"__pnp('{l}')");await g.wait_for_timeout(1500)
            o=os.path.join(out,f'print-and-play-{l}.pdf');await g.pdf(path=o,prefer_css_page_size=True,print_background=True);print(l,n,os.path.getsize(o)//1024,'Ko');await g.close()
        await b.close();os.unlink(f.name)
asyncio.run(main())
