/* ================= jeu en ligne (pair à pair, l'hôte relaie) =================
   Le joueur dont c'est le tour fait tourner le moteur et envoie l'état complet ; les autres l'affichent.
   L'hôte joue aussi les héros IA. */
const NX=()=>({fr:{b:'Jouer en ligne',t:'Jouer en ligne',lead:'Chacun joue sur son écran. Un joueur crée la partie et donne le code aux autres.',mk:'Créer une partie',jn:'Rejoindre',code:'Code de la partie',name:'Votre nom',hero:'Héros',col:'Couleur',np:'Joueurs',go:'Commencer',wait:'En attente de l’hôte…',con:'Connexion…',copy:'Copier le lien',copied:'Lien copié',free:'libre : joué par l’IA',you:'vous',bad:'Partie introuvable. Vérifiez le code, et que l’hôte a gardé sa page ouverte.',net:'Le service de mise en relation ne répond pas. Réessayez dans un moment.',full:'Cette partie est complète ou déjà commencée.',lost:'Connexion perdue, nouvelle tentative…',plays:'{p} joue…',off:'hors ligne',toAI:'confier à l’IA',back:'Reprendre la partie en ligne',ask:'{p} doit choisir…',skip:'Ne pas attendre (1 Corruption)',site:'Le jeu en ligne fonctionne sur la page publique du jeu, sans compte :',open:'Ouvrir la page du jeu',close:'Fermer',tip:'L’hôte doit garder sa page ouverte pendant la partie.'},
en:{b:'Play online',t:'Play online',lead:'Everyone plays on their own screen. One player creates the game and shares the code.',mk:'Create a game',jn:'Join',code:'Game code',name:'Your name',hero:'Hero',col:'Colour',np:'Players',go:'Start',wait:'Waiting for the host…',con:'Connecting…',copy:'Copy link',copied:'Link copied',free:'free: played by the AI',you:'you',bad:'Game not found. Check the code, and that the host kept their page open.',net:'The matchmaking service is not responding. Try again in a moment.',full:'This game is full or already started.',lost:'Connection lost, trying again…',plays:'{p} is playing…',off:'offline',toAI:'hand over to the AI',back:'Resume the online game',ask:'{p} has to choose…',skip:'Do not wait (1 Corruption)',site:'Online play works on the game’s public page, no account needed:',open:'Open the game page',close:'Close',tip:'The host must keep their page open during the game.'},
it:{b:'Gioca online',t:'Gioca online',lead:'Ognuno gioca sul proprio schermo. Un giocatore crea la partita e dà il codice agli altri.',mk:'Crea una partita',jn:'Entra',code:'Codice della partita',name:'Il tuo nome',hero:'Eroe',col:'Colore',np:'Giocatori',go:'Inizia',wait:'In attesa dell’host…',con:'Connessione…',copy:'Copia il link',copied:'Link copiato',free:'libero: giocato dall’IA',you:'tu',bad:'Partita non trovata. Controlla il codice e che l’host abbia la pagina aperta.',net:'Il servizio di collegamento non risponde. Riprova tra poco.',full:'Questa partita è al completo o già iniziata.',lost:'Connessione persa, nuovo tentativo…',plays:'{p} sta giocando…',off:'non in linea',toAI:'affida all’IA',back:'Riprendi la partita online',ask:'{p} deve scegliere…',skip:'Non aspettare (1 Corruzione)',site:'Il gioco online funziona sulla pagina pubblica del gioco, senza account:',open:'Apri la pagina del gioco',close:'Chiudi',tip:'L’host deve tenere aperta la pagina durante la partita.'}})[LANG];
const PUBURL='https://stfrantic82.github.io/Before-the-Shadow/';
const NET={on:false,host:false,seat:-1,code:'',peer:null,conn:null,conns:[],lob:[],np:2,seq:0,aiS:{},asks:{},tok:'',started:false,st:''};
const mine=p=>NET.on?G.players.indexOf(p)===NET.seat:!p.ai;
const drives=()=>!NET.on||G.cur===NET.seat||(NET.host&&!!P().ai);
const clean=s=>String(s||'').replace(/[<>&"'`]/g,'').trim().slice(0,18);
const netOK=()=>typeof Peer!=='undefined'&&!/claude/.test(location.hostname);
const newCode=()=>Array.from({length:5},()=>'ABCDEFGHJKMNPQRSTUVWXYZ'[Math.floor(Math.random()*23)]).join('');
function mkPeer(id){const m=location.hash.match(/peer=(\d+)/),o=m?{host:'localhost',port:+m[1],path:'/',secure:false}:{};return id?new Peer('before-the-shadow-'+id,o):new Peer(o)}
function netSave(){try{localStorage.setItem('dg-net',JSON.stringify({code:NET.code,host:NET.host,tok:NET.tok,lob:NET.host?NET.lob:null,np:NET.np,seat:NET.seat,seq:NET.seq,aiS:NET.aiS,started:NET.started,G:NET.started&&G&&!G.over?G:null,UID}))}catch(e){}}
function netMsg(m,to){const s=c=>{if(c&&c.open)try{c.send(m)}catch(e){}};if(NET.host){if(to!=null)s(NET.conns.find(c=>c.seat===to&&c.open));else NET.conns.forEach(s)}else s(NET.conn)}
let netT=null;
function netSend(){clearTimeout(netT);netT=null;if(!NET.on||!G)return;NET.seq++;netSave();netMsg({t:'st',seq:NET.seq,G,uid:UID})}
function netSync(){if(NET.on&&NET.started&&drives()&&G.phase!=='handoff'&&!netT)netT=setTimeout(()=>{netT=null;if(G&&drives()&&G.phase!=='handoff')netSend()},80)}
function netPass(){G.phase='handoff';netSend();netTake()}
function netTake(){if(G.over||!drives())return render();if(G.phase==='handoff')return beginTurn();if(G.phase==='start')return openMain();if(G.phase==='shadow')return revealNext();render()}
function netApply(m){if(m.seq<=NET.seq)return false;NET.seq=m.seq;G=m.G;setScen(G.sc||4);UID=m.uid;for(const s in NET.aiS)G.players[s].ai=true;
 if(!NET.started){NET.started=true;$('modal').classList.remove('open');closePanel();$('setup').hidden=true;$('game').hidden=false;netTake();if(G.round===1&&G.cur===0)briefing(()=>scheduleAI());netSave();return true}
 netSave();netTake();return true}
function netAsk(seat,cb){const id=Math.random().toString(36).slice(2),X=NX();let done=false;const fin=v=>{if(done)return;done=true;delete NET.asks[id];$('modal').classList.remove('open');cb(v)};NET.asks[id]=fin;netSend();netMsg({t:'ask',id,seat,from:NET.seat},NET.host?seat:null);
 $('mbody').innerHTML=`<h2>${esc(fmt(X.ask,{p:G.players[seat].name}))}</h2><div class="opts"><button id="nskip">${esc(X.skip)}</button></div>`;$('mbody').classList.remove('wide');$('modal').classList.add('open');$('nskip').onclick=()=>fin({cor:1})}
function netAnswer(m){const q=G.players[NET.seat],X=T(),d=[],send=v=>netMsg({t:'ans',id:m.id,to:m.from,v},NET.host?m.from:null);if(q.hand.length<2)return send({cor:1});
 const pick=()=>{if(d.length===2)return send({d});modal(X.discT,'',q.hand.filter(c=>!d.includes(c.u)).map(c=>({c,l:CN(c.k),f:()=>{d.push(c.u);pick()}})),true)};
 modal(X.ev[8][0],`<p>${esc(X.veilTx)}</p>`,[{l:X.veilD,f:pick},{l:X.takeCorB,f:()=>send({cor:1})}],true)}
/* ---------- hôte ---------- */
function hostOpen(code,again){NET.host=true;NET.on=true;NET.code=code;NET.st=NX().con;let ok=false;
 const pr=NET.peer=mkPeer(code);
 pr.on('open',()=>{ok=true;NET.st='';if(NET.started)render();else lobby()});
 pr.on('connection',c=>{c.seat=-1;NET.conns.push(c);c.on('data',m=>hostData(c,m));const off=()=>{NET.conns=NET.conns.filter(x=>x!==c);if(!NET.started){if(c.seat>0){NET.lob.splice(c.seat,1);NET.conns.forEach(x=>{if(x.seat>c.seat)x.seat--});lobSend()}}else if(G)render()};c.on('close',off);c.on('error',off)});
 pr.on('disconnected',()=>{if(NET.peer===pr&&!pr.destroyed)setTimeout(()=>{try{if(NET.peer===pr&&pr.disconnected&&!pr.destroyed)pr.reconnect()}catch(e){}},2000)});
 pr.on('error',e=>{if(NET.peer!==pr)return;if(e.type==='unavailable-id'){pr.destroy();return setTimeout(()=>{if(NET.peer===pr)hostOpen(again?code:newCode(),again)},again?3000:50)}if(!ok){netLeave();netMenu(NX().net)}})}
function hostData(c,m){if(!m||typeof m!=='object')return;c.last=Date.now();if(m.t==='p')return;
 if(m.t==='hello'){const k=NET.lob.findIndex(x=>x.tok===m.tok);
  if(k>0){c.seat=k;if(NET.started){c.send({t:'st',seq:NET.seq,G,uid:UID,seat:k});render()}else lobSend();return}
  if(NET.started||NET.lob.length>=4){c.send({t:'full'});return}
  const hero=HK.find(h=>!NET.lob.some(x=>x.hero===h)),col=[0,1,2,3].find(x=>!NET.lob.some(y=>y.col===x));c.seat=NET.lob.length;NET.lob.push({name:clean(m.name)||HEROES[hero].n,hero,col,tok:String(m.tok)});NET.np=Math.max(NET.np,NET.lob.length);return lobSend()}
 if(c.seat<1)return;
 if(m.t==='pick'&&!NET.started)return pickFor(c.seat,m);
 if(m.t==='st'&&G&&NET.started&&c.seat===G.cur&&m.G&&Array.isArray(m.G.players)){if(netApply(m))NET.conns.forEach(x=>{if(x!==c&&x.open)x.send({t:'st',seq:NET.seq,G,uid:UID})});return}
 if(m.t==='ask'){m.from=c.seat;return m.seat===0?netAnswer(m):netMsg(m,m.seat)}
 if(m.t==='ans'){return m.to===0?NET.asks[m.id]&&NET.asks[m.id](m.v||{cor:1}):netMsg(m,m.to)}}
function pickFor(i,m){const L=NET.lob[i];if(m.hero&&HEROES[m.hero]&&!NET.lob.some((x,j)=>j!==i&&x.hero===m.hero))L.hero=m.hero;if(PCOL[m.col]&&!NET.lob.some((x,j)=>j!==i&&x.col===m.col))L.col=+m.col;if(m.name!=null)L.name=clean(m.name)||HEROES[L.hero].n;lobSend()}
function lobSend(){netSave();NET.conns.forEach(c=>{if(c.seat>0&&c.open)c.send({t:'lob',lob:NET.lob.map(({name,hero,col})=>({name,hero,col})),np:NET.np,sc:SCSEL,seat:c.seat})});lobby()}
function hostStart(){const s=NET.lob.map(x=>({hero:x.hero,name:x.name,ai:false,col:x.col}));while(s.length<NET.np){const hero=HK.find(h=>!s.some(x=>x.hero===h)),col=[0,1,2,3].find(k=>!s.some(x=>x.col===k));s.push({hero,name:'',ai:true,col})}
 NET.started=true;NET.seat=0;$('modal').classList.remove('open');$('setup').hidden=true;$('game').hidden=false;setScen(SCSEL);newGame(s)}
function netStart(){G.phase='handoff';G.turn=freshTurn();netSend();netTake();briefing(()=>scheduleAI())}
/* ---------- invité ---------- */
function joinOpen(code,name,quiet){NET.host=false;NET.on=true;NET.code=code;NET.st=NX().con;if(!quiet)lobby();const pr=NET.peer=mkPeer();let got=false;
 const again=ms=>setTimeout(()=>{if(NET.peer===pr){pr.destroy();joinOpen(code,name,true)}},ms);
 pr.on('open',()=>{const c=NET.conn=pr.connect('before-the-shadow-'+code,{reliable:true});
  c.on('open',()=>{got=true;NET.st='';c.send({t:'hello',name,tok:NET.tok});if(NET.started&&G&&drives())netSend()});
  c.last=Date.now();c.on('data',m=>{if(!m)return;c.last=Date.now();if(m.t==='full'){netLeave();return netMenu(NX().full)}
   if(m.t==='lob'){NET.lob=m.lob;NET.np=m.np;if(m.sc)NET.sc=m.sc;NET.seat=m.seat;netSave();return lobby()}
   if(m.t==='st'){if(m.seat!=null)NET.seat=m.seat;return netApply(m)||(G&&render())}
   if(m.t==='ask')return netAnswer(m);if(m.t==='ans'&&NET.asks[m.id])return NET.asks[m.id](m.v||{cor:1})});
  c.on('close',()=>{if(NET.peer!==pr)return;NET.st=NX().lost;if(G)render();else lobby();again(3000)})});
 pr.on('error',e=>{if(NET.peer!==pr)return;if(NET.started||got||quiet){NET.st=NX().lost;if(G)render();return again(4000)}netLeave();netMenu(e.type==='peer-unavailable'?NX().bad:NX().net)})}
function netLeave(forget=true){const p=NET.peer;Object.assign(NET,{on:false,host:false,seat:-1,peer:null,conn:null,conns:[],lob:[],np:2,seq:0,aiS:{},asks:{},started:false,st:''});clearTimeout(netT);netT=null;if(p)try{p.destroy()}catch(e){}if(forget)try{localStorage.removeItem('dg-net')}catch(e){}}
/* ---------- écrans ---------- */
function box(h,wide){$('mbody').innerHTML=h;$('mbody').classList.toggle('wide',!!wide);$('modal').classList.add('open')}
function netMenu(err,code=''){const X=NX();
 if(!netOK())return box(`<h2>${esc(X.t)}</h2><p>${esc(X.site)}</p><p><a href="${PUBURL}" target="_blank" rel="noopener">${PUBURL}</a></p><div class="opts"><button id="nx">${esc(X.close)}</button></div>`),$('nx').onclick=()=>$('modal').classList.remove('open');
 let nm='';try{nm=localStorage.getItem('dg-name')||''}catch(e){}
 let sv=null;try{sv=JSON.parse(localStorage.getItem('dg-net')||'null')}catch(e){}if(!(sv&&sv.started))sv=null;
 box(`<h2>${esc(X.t)}</h2>${sv?`<div class="row"><button class="pri" id="netback">${esc(X.back)} (${esc(clean(sv.code))})</button></div>`:''}<p>${esc(X.lead)}</p>${err?`<p class="nerr" role="alert">${esc(err)}</p>`:''}<div class="row"><label for="nname">${esc(X.name)}</label><input id="nname" maxlength="18" value="${esc(nm)}"></div><div class="ncols"><button class="pri" id="nmk">${esc(X.mk)}</button><div class="row"><input id="ncode" maxlength="5" size="7" autocapitalize="characters" autocomplete="off" placeholder="ABCDE" aria-label="${esc(X.code)}" value="${esc(code)}"><button id="njn">${esc(X.jn)}</button></div></div><p class="note">${esc(X.tip)}</p><div class="opts"><button id="nx">${esc(X.close)}</button></div>`);
 const name=()=>{const n=clean($('nname').value);try{localStorage.setItem('dg-name',n)}catch(e){}return n},tok=()=>NET.tok=Math.random().toString(36).slice(2)+Date.now().toString(36);
 if(sv)$('netback').onclick=()=>netResume(sv);$('nx').onclick=()=>$('modal').classList.remove('open');
 $('nmk').onclick=()=>{const n=name();netLeave();tok();NET.np=2;const hero=HK[0];NET.lob=[{name:n||HEROES[hero].n,hero,col:MYCOL,tok:NET.tok}];NET.seat=0;NET.st=X.con;hostOpen(newCode());lobby()};
 $('njn').onclick=()=>{const c=$('ncode').value.trim().toUpperCase(),n=name();if(c.length!==5)return $('ncode').focus();netLeave();tok();joinOpen(c,n)}}
function lobby(){if(!NET.on||NET.started)return;const X=NX(),me=NET.lob[NET.seat],url=/^http/.test(location.protocol)?location.origin+location.pathname+'#join='+NET.code:'';
 box(`<h2>${esc(X.t)}</h2><p class="ncode"><span>${esc(X.code)}</span> <b>${esc(NET.code)}</b> ${url&&NET.host?`<button id="ncp">${esc(X.copy)}</button>`:''}</p>${NET.st?`<p class="note">${esc(NET.st)}</p>`:''}
 <div class="row"><label>${esc(T().scL)}</label>${NET.host?`<div class="seg" id="nsc">${SCN.map((_,i)=>i+1).map(k=>`<button data-n="${k}" aria-pressed="${k===SCSEL}">${k}. ${esc(SCN[k-1].n[LI()])}</button>`).join('')}</div>`:`<b>${esc(SCN[(NET.sc||4)-1].n[LI()])}</b>`}</div>
 ${NET.host?`<div class="row"><label>${esc(X.np)}</label><div class="seg" id="nnp">${[2,3,4].map(k=>`<button data-n="${k}" aria-pressed="${k===NET.np}" ${k<NET.lob.length?'disabled':''}>${k}</button>`).join('')}</div></div>`:''}
 <div class="nseats">${Array.from({length:Math.max(NET.np,NET.lob.length)},(_,i)=>{const s=NET.lob[i];return s?`<div class="nseat"><i class="sw" style="background:${PCOL[s.col][0]}"></i><b>${esc(s.name)}</b>${i===NET.seat?` <span class="aibadge">${esc(X.you)}</span>`:''}<span>${esc(HEROES[s.hero].n)}</span></div>`:`<div class="nseat off"><i class="sw"></i><span>${esc(X.free)}</span></div>`}).join('')}</div>
 ${me?`<div class="row"><label for="nh">${esc(X.hero)}</label><select id="nh">${HK.map(h=>`<option value="${h}" ${h===me.hero?'selected':''} ${NET.lob.some(x=>x!==me&&x.hero===h)?'disabled':''}>${HEROES[h].n} ${difTx(h)}${HEROES[h].ext?' · '+extTx(h):''}</option>`).join('')}</select></div><div class="row"><label>${esc(X.col)}</label><div id="ncol">${PCOL.map(([c,n],i)=>`<button class="col" data-c="${i}" style="--c:${c}" aria-pressed="${i===me.col}" aria-label="${esc(n[LI()])}" ${NET.lob.some(x=>x!==me&&x.col===i)?'disabled':''}></button>`).join('')}</div></div>`:''}
 <div class="opts"><button id="nx">${esc(X.close)}</button>${NET.host?`<button class="pri" id="ngo" ${NET.st?'disabled':''}>${esc(X.go)}</button>`:`<span class="note">${esc(X.wait)}</span>`}</div>`);
 const pk=m=>NET.host?pickFor(0,m):netMsg({t:'pick',...m});
 $('nx').onclick=()=>{netLeave();$('modal').classList.remove('open')};if($('ngo'))$('ngo').onclick=hostStart;
 if($('ncp'))$('ncp').onclick=async()=>{try{await navigator.clipboard.writeText(url);$('ncp').textContent=X.copied}catch(e){prompt(X.copy,url)}};
 if($('nsc'))$('nsc').querySelectorAll('button').forEach(b=>b.onclick=()=>{pickScen(+b.dataset.n);lobSend()});
 if($('nnp'))$('nnp').querySelectorAll('button').forEach(b=>b.onclick=()=>{NET.np=+b.dataset.n;lobSend()});
 if($('nh'))$('nh').onchange=e=>pk({hero:e.target.value});if($('ncol'))$('ncol').querySelectorAll('button').forEach(b=>b.onclick=()=>pk({col:+b.dataset.c}))}
// état de la connexion, à côté des scores ; l'hôte peut confier à l'IA un joueur parti
function netBar(){if(!NET.on)return'';const X=NX();let h=`<span>🌐 ${esc(NET.code)}${NET.st?' · '+esc(NET.st):''}</span>`;
 if(NET.host)G.players.forEach((p,i)=>{if(!p.ai&&i!==NET.seat&&!NET.conns.some(c=>c.seat===i&&c.open))h+=`<span class="noff">${esc(p.name)} : ${esc(X.off)} <button data-nai="${i}">${esc(X.toAI)}</button></span>`});return h}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-nai]');if(!b||!G||!NET.host)return;const i=+b.dataset.nai,was=drives();NET.aiS[i]=1;G.players[i].ai=true;if(!was&&drives()){if(G.phase!=='handoff')netSend();netTake()}else{if(was)netSend();render()}});
// partie en ligne interrompue (page rechargée, connexion coupée) : proposée dans la fenêtre « Jouer en ligne »
function netResume(s){$('modal').classList.remove('open');netLeave(false);Object.assign(NET,{tok:s.tok,np:s.np,seat:s.seat,aiS:s.aiS||{}});if(s.host&&s.G){NET.lob=s.lob;NET.seq=s.seq;NET.started=true;G=s.G;setScen(G.sc||4);UID=s.UID;hostOpen(s.code,true);$('setup').hidden=true;$('game').hidden=false;netTake()}else joinOpen(s.code,'')}
// battement toutes les 3 s : au-delà de 15 s de silence, la connexion est considérée comme perdue
setInterval(()=>{if(!NET.on)return;netMsg({t:'p'});const t=Date.now()-15000;if(NET.host)NET.conns.filter(c=>c.last&&c.last<t).forEach(c=>{c.close();if(NET.conns.includes(c)){NET.conns=NET.conns.filter(x=>x!==c);if(NET.started&&G)render()}});else if(NET.conn&&NET.conn.open&&NET.conn.last<t)NET.conn.close()},3000);
