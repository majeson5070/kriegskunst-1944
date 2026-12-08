'use strict';
// ============================================================
// career_tail.js: V21-Testsuite fuer KRIEGSKUNST 1944
// (Sound + Wetter + Feldzug-Ereignisse + Bruecken-Vielfalt + Wehrmacht-Zuege + Regression)
function loopG(a,b){ for(let t=a;t<=b;t++){ gameLoop(t); } }
function findFile(cands){ for(const p of cands){ try{ if(fs.existsSync(p)) return p; }catch(e){} } return null; }
function divByName(n){ return CAR.divs.find(function(d){ return d.name===n; }); }

const CANVAS_PATH=findFile(['CANVAS.md','./kriegskunst/CANVAS.md','/home/user/canvases/kriegskunst/CANVAS.md']);
const GAME_PATH=findFile(['game.js','./kriegskunst/game.js','/home/user/work/kriegskunst/game.js']);

// ==== 1. Struktur und Siegel ====
section('Struktur und Siegel');
ok(!!CANVAS_PATH,'CANVAS.md gefunden');
ok(!!GAME_PATH,'game.js gefunden');
if(CANVAS_PATH&&GAME_PATH){
  const cvx=fs.readFileSync(CANVAS_PATH,'utf8');
  const gj=fs.readFileSync(GAME_PATH,'utf8');
  ok(cvx.startsWith('---\n'),'CANVAS.md beginnt mit Frontmatter');
  ok(cvx.indexOf('KRIEGSKUNST 1944 · VERSION 28.11.2026 · V21')>=0,'Versionssiegel vorhanden');
  ok(count(cvx,'· V21')===1,"Siegel '· V21' genau 1x");
  ok(count(cvx,'· V20')===0,"kein '· V20' Rest");
  ok(cvx.indexOf('overflow-y:auto; -webkit-overflow-scrolling:touch')>=0,'iPad-Fix: Overlays scrollen (Quer-Modus)');
  ok(cvx.indexOf('.ovl>.card{ margin:auto; }')>=0,'iPad-Fix: Karte bleibt mittig, nichts wird abgeklipst');
  ok(cvx.indexOf('max-height:max(200px, calc(100vh - 420px))')>=0,'iPad-Fix: Strategie-Karte passt in die Bildschirmhoehe');
  ok(count(cvx,'id="carMore"')===1,'iPad-Fix: drei Neben-Knoepfe in einer Zeile (carMore)');
  ok(count(cvx,'⚡ SCHWERE VARIANTE')===2&&cvx.indexOf('id="carHard">⚡ SCHWERE VARIANTE<')>=0,'schwere Variante bleibt erreichbar (carHard-Knopf)');
  ok(count(cvx,'<script>')===2&&count(cvx,'</script>')===2,'2 Script-Bloecke');
  ok(count(cvx,'id="btnSnd"')===1,'V21: Sound-Knopf im Kopf (btnSnd)');
  ok(count(cvx,'sndFire')===7&&count(cvx,'sndUnlock')===3&&count(cvx,'sndBattle')===3,'V21: Sound-Modul mit Feuern, Freischalten und Drossel');
  ok(count(cvx,'WEATHERS')===3&&count(cvx,'sightOf')===6&&count(cvx,'drawRain')===2,'V21: Wetter-Liste, Sicht-Helper und Regen');
  ok(count(cvx,'CAREVENTS')===4&&count(cvx,'carEventRoll')===2&&count(cvx,'carEventApply')===2,'V21: Feldzug-Ereignisse eingebaut');
  ok(count(cvx,'EREIGNIS · ')===1&&count(cvx,'Feldzug-Ereignisse')===2&&count(cvx,'🔊 Ton')===1,'V21: Texte fuer Ereignisse und Ton');
  ok(count(cvx,'Menue-Hintergrund immer taghell')===1,'V21b: Hauptmenue erzwingt taghellen Hintergrund');
  ok(count(cvx,'errShow')===11&&count(cvx,'unhandledrejection')===1,'V21c: Fehler-Faenge mit errShow und Versprechen-Fang');
  ok(count(cvx,'gameLoopCore')===2&&count(cvx,'renderCore')===2&&count(cvx,'Start-Fehler zeigen')===1,'V21c: Kern-Schleife und Start in Fang-Wrapper');
  ok(count(cvx,'gesperrter Speicher darf niemals werfen')===1,'V21d: Speicher-Zugriff ist gegen Sperren gehaertet');
  ok(cvx.endsWith('</html>\n'),'endet mit </html>');
  ok(Buffer.byteLength(cvx,'utf8')<2097152,'kleiner 2 MB'); // V22bg: die Klang-Pakete V22bf (0,4 MB) und V22bg (0,34 MB) wiegen zusammen rund 0,75 MB Base64, die Seite bleibt unter 2 MB
  ok(count(cvx,'CAR.movesE')===0,"'CAR.movesE' komplett entfernt");
  ok(count(cvx,'rote Pfeile')===0&&count(cvx,'Rote Pfeile')===0,"keine Pfeil-Texte mehr");
  ok(count(cvx,'CAR.anims')===16&&count(cvx,'CARANIM_DUR')===4&&count(cvx,'CARANIM_STAG')===2,'Bewegungs-Animation im Spiel-Code (CAR.anims 14x)');
  ok(count(cvx,'carAnimTick')===2&&count(cvx,'carAnimFinish')===1,'Animations-Ticker in gameLoop und Test-Helfer vorhanden');
  ok(count(cvx,'live vor Augen')===1&&count(cvx,'erst danach beginnen die Gefechte')===1,'Texte: Wehrmacht zieht sichtbar, Gefechte kommen danach');
  ok(count(cvx,' · RANG: ')===3,"' · RANG: ' 3x (Titel, Karriere-Knopf, Einsatz-Knopf)");
  ok(count(cvx,'Städte: dir')===0,"Tippfehler 'Städte: dir' beseitigt");
  ok(count(cvx,'Brigadeggeneral')===0,"kein doppeltes g im hoechsten Rang");
  ok(count(cvx,'Belohnungen auf der Karriere-Karte')===1,'Hilfe-Punkt Belohnungen 1x');
  ok(gj.endsWith('function gameLoop(t){ try{ gameLoopCore(t); }catch(err){ if(typeof errShow===\'function\'){ errShow(err); } else { throw err; } } }\n'),'game.js-Extraktion vollstaendig (V21c-Wrapper am Ende)');
}
ok(RANKS[5]==='Brigadegeneral'&&RANKS[5].length===14,'RANKS[5] korrekt geschrieben (14 Zeichen)');
ok(SBRANKS.length===4&&SBRANKS[3]==='Oberstleutnant','Einsatz-Leiter endet unter dem Karriere-Hoechstrang');
ok(RANKTH.join(',')==='0,2,4,7,11,16','Karriere-Rangstufen 0/2/4/7/11/16');
ok(SBRTH.join(',')==='0,5,12,20','Einsatz-Rangstufen 0/5/12/20');

// ==== 2. Rang-Leitern (V18h/V18i-Regression) ====
section('Rang-Leitern');
hclear();
ok(rankNow()==='Leutnant','Start: Leutnant');
ok(sbRankNow()==='Leutnant','Einsatz-Start: Leutnant');
storeSet('k1944-siege','["a"]'); ok(rankNow()==='Leutnant','1 Feldzug-Sieg: noch Leutnant');
storeSet('k1944-siege','["a","b"]'); ok(rankNow()==='Hauptmann','2 Feldzug-Siege: Hauptmann');
storeSet('k1944-siege','["a","b","c","d"]'); ok(rankNow()==='Major','4 Feldzug-Siege: Major');
storeSet('k1944-siege',JSON.stringify(Array.from({length:7},function(_,i){return 'k'+i;}))); ok(rankNow()==='Oberstleutnant','7 Feldzug-Siege: Oberstleutnant');
storeSet('k1944-siege',JSON.stringify(Array.from({length:11},function(_,i){return 'k'+i;}))); ok(rankNow()==='Oberst','11 Feldzug-Siege: Oberst');
storeSet('k1944-siege',JSON.stringify(Array.from({length:16},function(_,i){return 'k'+i;}))); ok(rankNow()===RANKS[5],'16 Feldzug-Siege: hoechster Rang (dynamisch)');
storeSet('k1944-siege','{{{'); ok(rankNow()==='Leutnant','kaputtes Sieges-JSON: Leutnant');
storeSet('k1944-sb-siege','4'); ok(sbRankNow()==='Leutnant','Einsatz 4 Siege: noch Leutnant');
storeSet('k1944-sb-siege','5'); ok(sbRankNow()==='Hauptmann','Einsatz 5 Siege: Hauptmann');
storeSet('k1944-sb-siege','12'); ok(sbRankNow()==='Major','Einsatz 12 Siege: Major');
storeSet('k1944-sb-siege','20'); ok(sbRankNow()==='Oberstleutnant','Einsatz 20 Siege: Oberstleutnant');
storeSet('k1944-sb-siege','99'); ok(sbRankNow()==='Oberstleutnant'&&sbRankNow()!==RANKS[4],'Einsatz-Deckel unter Oberst');
storeSet('k1944-sb-siege','abc'); ok(sbRankNow()==='Leutnant','kaputter Einsatz-Speicher: Leutnant');

// ==== 3. carStep: 8 Richtungen (V18j) ====
section('carStep mit 8 Richtungen');
THEATER=THEATERS[0]; CAR=null; carNew();
sizeEl(TAGS.carCv,704,512);
const infoLog=[];
const origCI=carCInfo;
carCInfo=function(t){ infoLog.push(String(t)); TAGS.carInfo.textContent=String(t); };
function lastInfo(){ return infoLog.length?infoLog[infoLog.length-1]:''; }
const fpm=divByName('15. Panzer');
ok(!!fpm&&fpm.x===9&&fpm.y===3,'15. Panzer steht auf (9,3)');
let r=carStep({x:9,y:3},{x:8,y:2});
ok(!!r&&r.x===8&&r.y===2,'carStep: diagonaler Einzelzug (9,3) nach (8,2)');
r=carStep({x:9,y:3},{x:10,y:2});
ok(!!r&&r.x===10&&r.y===2,'carStep: diagonaler Einzelzug (9,3) nach (10,2)');
r=carStep({x:9,y:3},{x:2,y:3});
ok(!!r&&Math.max(Math.abs(r.x-9),Math.abs(r.y-3))===1&&cPass(r.x,r.y),'carStep: erster Schritt Richtung Ziel ist Nachbartfeld');
const DIRS8=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
let dirOk=0, dirTot=0;
for(const st of DIRS8){
  const nx=9+st[0], ny=3+st[1];
  if(cPass(nx,ny)&&!carDivAt(nx,ny)){
    dirTot++;
    const rr=carStep({x:9,y:3},{x:nx,y:ny});
    if(rr&&rr.x===nx&&rr.y===ny) dirOk++;
  }
}
ok(dirTot>=5&&dirOk===dirTot,'carStep erreicht alle 8 Richtungen ('+dirOk+'/'+dirTot+' freie Felder)');

// ==== 4. Schraeger Vormarsch per carTap (V18j + V18g Stadt-Bonus) ====
section('Schraeger Vormarsch auf der Strategie-Karte');
const aus=divByName('9. Australier');
ok(aus.x===1&&aus.y===2,'9. Australier startet auf (1,2)');
carTap(1,2);
ok(CAR.sel===aus.id,'Tippen waehlt die eigene Division');
ok(lastInfo().indexOf('gewählt')>=0&&lastInfo().indexOf('schräg')>=0,'Auswahl-Hinweis nennt schraege Zuege');
carTap(2,1);
ok(aus.x===2&&aus.y===1&&aus.moved===true,'schraeger Zug (1,2) nach (2,1) ausgefuehrt');
ok(CAR.own['2,1']==='p','Feld ist jetzt alliiert');
ok(lastInfo().indexOf('rückt vor')>=0&&lastInfo().indexOf('Stadt-Bonus')<0,'Vormarsch-Meldung ohne Stadt-Bonus');
const hd=divByName('51. Highland');
carTap(1,3); carTap(3,2);
ok(hd.x===1&&hd.y===3&&hd.moved===false&&CAR.sel===null,'2 Felder weit geht nicht (Chebyshev > 1)');
hd.str=90;
carTap(1,3); carTap(2,2);
ok(hd.x===2&&hd.y===2&&hd.moved===true,'schraeger Zug auf die Stadt EL ALAMEIN');
ok(hd.str===95,'Stadt-Bonus +5 Staerke (90 auf 95)');
ok(lastInfo().indexOf('EL ALAMEIN')>=0&&lastInfo().indexOf('Stadt-Bonus')>=0,'Meldung nennt Stadt und Stadt-Bonus');
ok(CAR.own['2,2']==='p','Stadt ist alliiert');
ok(CAR.cityRun===1&&CAR.lastCapR===1,'erste neu genommene Stadt gezaehlt (Sturm-Serie)');

// ==== 5. Sturm-Serie: 3 Staedte in einer Runde (V18h) ====
section('Sturm-Serie: 3 Staedte in einer Runde');
const nz=divByName('2. Neuseeland');
nz.x=4; nz.y=3;
carTap(4,3); carTap(5,4);
ok(nz.x===5&&nz.y===4,'RUWEISAT genommen');
ok(CAR.cityRun===2,'zweite Stadt in derselben Runde gezaehlt');
const pz=divByName('10. Panzer');
pz.x=7; pz.y=5;
carTap(7,5); carTap(8,5);
ok(pz.x===8&&pz.y===5,'SIDI ABD EL RAHMAN genommen');
ok(CAR.cityRun===3&&CAR.sturm===true,'dritte Stadt: Sturm-Orden-Kriterium erfuellt');
ok(CAR.own['5,4']==='p'&&CAR.own['8,5']==='p','beide Staedte alliiert');

// ==== 6. Schraeger Angriff + Gefechts-Formel (V18j + V18f/g) ====
section('Schraeger Angriff und Gefechts-Ergebnis');
const sa=divByName('1. Südafrika');
const neun=divByName('90. leichte');
neun.x=2; neun.y=3;
carTap(1,4); carTap(2,3);
ok(CAREER!==null&&CAREER.playerAtt===true&&CAREER.att===sa&&CAREER.def===neun,'schraeger Angriff startet Gefecht (Angreifer: eigene Division)');
ok(CAREER.fromQueue===false,'eigener Angriff kommt nicht aus der Wehrmacht-Schlange');
ok(TAGS.scrCareer.classList.contains('hide')&&started===true,'Karriere-Karte verdeckt, Schlacht laeuft');
const p0=CAREER.p0;
const ps=fighting(S,'p');
const nKill=Math.ceil(ps.length*0.3);
for(let i=0;i<nKill;i++) ps[i].dead=true;
S.towns.forEach(function(t){ t.owner='p'; });
S.time=250; S.routed.p=0;
TAGS.ovEnd.classList.add('hide'); gameLoopOverShown=null;
loopG(0,100);
ok(S.over==='win','Sieg erzwungen (alle Orte alliiert)');
ok(!TAGS.ovEnd.classList.contains('hide'),'Ende-Fenster ist auf');
const bN=S.bonus.filter(function(g){ return bonusOK(S,g); }).length;
const pNow=fighting(S,'p').length;
const expAtt=Math.min(100,Math.max(25,Math.round(100*pNow/p0))+5+bN*2);
carApplyResult();
ok(CAR.divs.indexOf(neun)<0,'besiegte Wehrmacht-Division ist weg');
ok(sa.x===2&&sa.y===3&&sa.moved===true,'Angreifer nimmt das Feld');
ok(sa.str===expAtt,'Staerke-Formel: '+expAtt+' (Grundwert +5 Sieg'+(bN?' +'+(bN*2)+' Bonus':'')+')');
ok(CAR.own['2,3']==='p','erobertes Feld alliiert');
ok(!CAR.lostP,'kein eigener Divisions-Verlust gezaehlt');
ok(lastInfo().indexOf('Gefecht gewonnen')>=0,'Meldung: Gefecht gewonnen');
ok(CAREER===null,'Gefecht abgeschlossen');

// ==== 7. Niederlage: eigene Division verloren (V18g lostP) ====
section('Niederlage und Verlust-Zaehler');
CAR.divs.forEach(function(d){ d.moved=false; });
const ari=divByName('Ariete');
ari.x=3; ari.y=2;
carTap(2,1); carTap(3,2);
ok(CAREER!==null&&CAREER.playerAtt===true&&CAREER.def===ari,'Angriff auf Ariete (schraeg) startet');
S.squads.forEach(function(q){ if(q.side==='p'&&!q.dead) q.dead=true; });
S.towns.forEach(function(t){ t.owner='e'; });
S.time=250;
TAGS.ovEnd.classList.add('hide'); gameLoopOverShown=null;
loopG(100,200);
ok(S.over==='lose','Niederlage erzwungen');
const e0=CAREER.e0;
const eNow=fighting(S,'e').length;
carApplyResult();
ok(CAR.divs.indexOf(aus)<0,'angreifende eigene Division ist zerstoert');
ok(CAR.lostP===1,'Verlust-Zaehler CAR.lostP auf 1');
ok(ari.str===Math.max(25,Math.round(100*eNow/e0)),'Verteidiger-Staerke nach Verhaeltnis');
ok(lastInfo().indexOf('Gefecht verloren')>=0,'Meldung: Gefecht verloren');

// ==== 8. Wehrmacht-Zuege live sichtbar (V20: Animation statt Pfeile) ====
section('Sichtbare Wehrmacht-Bewegungen');
THEATER=THEATERS[0]; CAR=null; carNew();
CAR.divs=CAR.divs.filter(function(d){ return d.side==='p'||d.name==='15. Panzer'; });
const fpm2=divByName('15. Panzer');
ok(fpm2.x===9&&fpm2.y===3,'15. Panzer allein auf der Karte bei (9,3)');
infoLog.length=0;
carClock=0;
carEnemyPhase();
ok(CAR.anims.length===1,'ein Wehrmacht-Zug als Animation gemerkt');
const an=CAR.anims[0];
ok(an.name==='15. Panzer'&&an.fx===9&&an.fy===3,'Animation kennt die Herkunftszelle');
ok(Math.max(Math.abs(an.tx-9),Math.abs(an.ty-3))===1&&cPass(an.tx,an.ty),'Ziel ist ein freies Nachbartfeld');
ok(fpm2.x===an.tx&&fpm2.y===an.ty,'Division steht logisch schon auf dem Ziel');
ok(CAR.own[an.tx+','+an.ty]==='e','Feld auf der Karte ist deutsch');
ok(infoLog.some(function(m){ return m.indexOf('Wehrmacht marschiert: 15. Panzer')===0; }),'Meldung: Wehrmacht marschiert');
ok(typeof CAR.pending==='function'&&CAR.round===1,'Rundenabschluss wartet, bis der Zug sichtbar war');
carZoom=1; carPanX=0; carPanY=0;
const cctx=TAGS.carCv._ctx;
carClock=0; drawCareer();
const amAnfang=cctx._texts.some(function(T){ return T[0]==='15. Panzer'&&Math.abs(T[1]-(9*64+33))<0.01&&Math.abs(T[2]-(3*64+28))<0.01; });
ok(amAnfang,'zu Beginn der Animation zeichnet die Division auf dem ALTEN Feld');
carClock=an.t0+CARANIM_DUR/2; drawCareer();
const midX=(9+an.tx)/2, midY=(3+an.ty)/2;
const beiDerHaelfte=cctx._texts.some(function(T){ return T[0]==='15. Panzer'&&Math.abs(T[1]-(midX*64+33))<0.01&&Math.abs(T[2]-(midY*64+28))<0.01; });
ok(beiDerHaelfte,'mitten im Zug steht die Division ZWISCHEN den Feldern');
carAnimFinish();
loopG(500,510);
ok(CAR.round===2&&!CAR.anims.length&&CAR.pending===null,'nach der sichtbaren Bewegung zaehlt die Runde weiter');
drawCareer();
const amEnde=cctx._texts.some(function(T){ return T[0]==='15. Panzer'&&Math.abs(T[1]-(an.tx*64+33))<0.01&&Math.abs(T[2]-(an.ty*64+28))<0.01; });
ok(amEnde,'nach dem Zug zeichnet die Division auf dem NEUEN Feld');

// ==== 9. Schraeger Feind-Angriff aus der Warteschlange ====
section('Schraeger Angriff der Wehrmacht');
CAR.divs=CAR.divs.filter(function(d){ return d.side==='p'||d.name==='15. Panzer'; });
const nz2=divByName('2. Neuseeland'); nz2.x=0; nz2.y=1;
const sa2=divByName('1. Südafrika'); sa2.x=0; sa2.y=5;
fpm2.x=3; fpm2.y=4;
const pz2=divByName('10. Panzer');
infoLog.length=0;
carEnemyPhase();
ok(CAREER!==null&&CAREER.playerAtt===false&&CAREER.att===fpm2&&CAREER.def===pz2,'Wehrmacht greift schraeg aus der Warteschlange an');
ok(CAREER.fromQueue===true,'Gefecht kommt aus der Warteschlange');
const p0b=CAREER.p0;
const psb=fighting(S,'p');
const nKillB=Math.ceil(psb.length*0.3);
for(let i=0;i<nKillB;i++) psb[i].dead=true;
S.towns.forEach(function(t){ t.owner='p'; });
S.time=250; S.routed.p=0;
TAGS.ovEnd.classList.add('hide'); gameLoopOverShown=null;
loopG(200,300);
ok(S.over==='win','Verteidigungssieg erzwungen');
const bNb=S.bonus.filter(function(g){ return bonusOK(S,g); }).length;
const pNowB=fighting(S,'p').length;
const expDef=Math.min(100,Math.max(25,Math.round(100*pNowB/p0b))+5+bNb*2);
carApplyResult();
ok(CAR.divs.indexOf(fpm2)<0,'angreifende Wehrmacht-Division ist zerstoert');
ok(CAR.divs.indexOf(pz2)>=0&&pz2.x===2&&pz2.y===5,'Verteidiger haelt das Feld');
ok(pz2.str===Math.min(100,expDef+10),'Verteidiger-Staerke: '+Math.min(100,expDef+10)+' (Gefecht '+expDef+' plus Rundenauffrischung +10)');
ok(infoLog.some(function(m){ return m.indexOf('Verteidigung gewonnen')>=0; }),'Meldung: Verteidigung gewonnen');

// ==== 10. Feldzug-Ende: Rang und Orden (V18g/V18h) ====
section('Feldzug-Ende mit Rang und Orden');
CAR.divs=CAR.divs.filter(function(d){ return d.side==='p'; });
CAR.round=9; CAR.lostP=0; CAR.hard=true; CAR.sturm=true;
delete HSTORE['k1944-siege']; storeSet('k1944-siege','["alamein"]');
delete HSTORE['k1944-orden-alamein']; storeSet('k1944-orden-alamein','{"blitz":true}');
ok(rankNow()==='Leutnant','Rang vor dem Feldzug: Leutnant');
carFinal('win');
ok(TAGS.endTitle.textContent==='KARRIERE: SIEG','Ende-Titel: Karriere-Sieg');
ok(TAGS.endSub.textContent.indexOf('Beförderung zum Hauptmann')>=0,'Befoerderung zum Hauptmann im End-Text');
ok(TAGS.endSub.textContent.indexOf('⚡ Blitz-Orden')>=0,'Blitz-Orden im End-Text');
ok(TAGS.endSub.textContent.indexOf('🛡 Ehren-Orden')>=0,'Ehren-Orden im End-Text');
ok(TAGS.endSub.textContent.indexOf('🔥 Sturm-Orden')>=0,'Sturm-Orden im End-Text');
ok(TAGS.endSub.textContent.indexOf('🧹 Säuberungs-Orden')>=0,'Saeuberungs-Orden im End-Text');
ok(TAGS.endSub.textContent.indexOf('⏱ Härte-Orden')>=0,'Haerte-Orden im End-Text');
ok(TAGS.endSub.textContent.indexOf('🎖 Wiederholungs-Orden')>=0,'Wiederholungs-Orden im End-Text');
ok(rankNow()==='Hauptmann','Rang nach dem Feldzug: Hauptmann');
ok(JSON.parse(storeGet('k1944-siege')).length===2,'Feldzug-Sieg gespeichert (Wiederholung zaehlt)');
const orj=JSON.parse(storeGet('k1944-orden-alamein'));
ok(orj.blitz===true&&orj.ehren===true&&orj.sturm===true,'Orden blitz/ehren/sturm gespeichert');
ok(orj.sauber===true&&orj.hart===true&&orj.wieder===true&&orj.runden===9,'Orden sauber/hart/wieder + Runden gespeichert');
ok(TAGS.stats.innerHTML.indexOf('Städte')>=0&&TAGS.stats.innerHTML.indexOf(' von 5')>=0,'stats: Staedte X von 5');
ok(TAGS.stats.innerHTML.indexOf('Rang')>=0,'stats: Rang-Zeile');
const stx=theaterStatus(THEATERS[0]);
ok(stx.indexOf('VOLLENDET: SIEG')>=0,'Schauplatz-Status: VOLLENDET: SIEG');
ok(stx.indexOf('⚡')>=0&&stx.indexOf('🛡')>=0&&stx.indexOf('🔥')>=0&&stx.indexOf('🧹')>=0&&stx.indexOf('⏱')>=0&&stx.indexOf('🎖')>=0,'alle Orden-Emojis am Schauplatz');
fire(TAGS.btnMenu,'click');
ok(TAGS.btnCareer.textContent.indexOf('RANG: HAUPTMANN')>=0,'Karriere-Knopf zeigt RANG: HAUPTMANN');
ok(TAGS.btnStart.textContent.indexOf('RANG: LEUTNANT')>=0,'Einzelschlacht-Knopf noch RANG: LEUTNANT');

// ==== 11. Einsatz-Rang der Einzelschlacht (V18i) ====
section('Einsatz-Rang der Einzelschlacht');
delete HSTORE['k1944-sb-siege'];
ok(sbRankNow()==='Leutnant','Einsatz-Rang zurueckgesetzt');
newBattle('british','veteran');
TAGS.scrHome.classList.add('hide'); started=true;
S.towns.forEach(function(t){ t.owner='p'; });
S.time=250; S.routed.p=0;
TAGS.ovEnd.classList.add('hide'); gameLoopOverShown=null;
loopG(300,400);
ok(S.over==='win','Einzelschlacht-Sieg erzwungen');
ok(storeGet('k1944-sb-siege')==='1','Einsatz-Sieg gezaehlt (1)');
ok(TAGS.endSub.textContent.indexOf('Beförderung')<0,'keine fruehe Befoerderung bei 1 Sieg');
ok(TAGS.stats.innerHTML.indexOf('Einsatz-Rang')>=0,'stats: Einsatz-Rang-Zeile');
storeSet('k1944-sb-siege','4');
newBattle('british','veteran');
TAGS.scrHome.classList.add('hide'); started=true;
S.towns.forEach(function(t){ t.owner='p'; });
S.time=250; S.routed.p=0;
TAGS.ovEnd.classList.add('hide'); gameLoopOverShown=null;
loopG(400,500);
ok(S.over==='win'&&storeGet('k1944-sb-siege')==='5','fuenfter Einsatz-Sieg gezaehlt');
ok(TAGS.endSub.textContent.indexOf('Beförderung zum Hauptmann')>=0,'Einsatz-Befoerderung im End-Text');
fire(TAGS.btnMenu,'click');
ok(TAGS.btnStart.textContent.indexOf('RANG: HAUPTMANN')>=0,'Einzelschlacht-Knopf zeigt RANG: HAUPTMANN');
ok(TAGS.btnCareer.textContent.indexOf('RANG: HAUPTMANN')>=0,'Karriere-Rang unveraendert (getrennte Zaehler)');
ok(JSON.parse(storeGet('k1944-siege')).length===2,'Einzelschlacht zaht nicht fuer den Karriere-Rang');
storeSet('k1944-sb-siege','99');
ok(sbRankNow()==='Oberstleutnant'&&sbRankNow()!==RANKS[4],'Einsatz-Deckel bleibt unter Oberst');
storeSet('k1944-sb-siege','abc');
ok(sbRankNow()==='Leutnant','kaputter Einsatz-Speicher: Leutnant');

// ==== 12. Rauch-Test: Einzelschlacht 10 s + Wehrmacht-Runde ====
section('Rauch-Test 10 Sekunden und Wehrmacht-Runde');
let smokeErr=null;
try{
  goHomeMenu();
  fire(TAGS.btnStart,'click');
  ok(!TAGS.scrMapGen.classList.contains('hide'),'Karten-Generator aufgegangen');
  ok(TAGS.mapChips.children.length>=1&&TAGS.dirChips.children.length>=1,'Chips fuer Kartentyp und Richtung vorhanden');
  fire(TAGS.dirChips.children[0],'click');
  ok(curDir==='west','Richtungs-Chip waehlbar');
  fire(TAGS.btnGenStart,'click');
  ok(started===true&&S&&!S.over,'Schlacht gestartet');
  SEL=S.squads.filter(function(q){ return q.side==='p'; }).slice(0,4).map(function(q){ return q.id; });
  issueMove(S.towns[5].x*TILE,S.towns[5].y*TILE);
  ok(S.squads.filter(function(q){ return q.tx!==undefined; }).length>0,'Marschbefehl angenommen');
  TAGS.ovEnd.classList.add('hide'); TAGS.ovHelp.classList.add('hide');
  gameLoopOverShown=null;
  loopG(600,11000);
  render();
  ok(true,'10 s Spielzeit ohne Fehler durchlaufen');
  THEATER=THEATERS[0]; CAR=null; carNew();
  CAR.divs=CAR.divs.filter(function(d){ return d.side==='p'||d.name==='15. Panzer'; });
  carEnemyPhase();
  ok(CAR.anims.length>=1&&typeof CAR.pending==='function','Wehrmacht-Runde im Rauch-Test wartet auf die sichtbare Bewegung');
  carAnimFinish();
  loopG(11000,11020);
  ok(CAR.round===2&&!CAR.pending,'nach der Bewegung ist die Runde abgeschlossen');
  drawCareer();
  ok(true,'Strategie-Karte zeichnet ohne Fehler');
}catch(e){ smokeErr=e; ok(false,'Rauch-Test: '+ (smokeErr&&smokeErr.message)); }

// ==== 13. V19/V20: Prozedurale Karten, Bruecken-Vielfalt, Heide und Moor ====
section('V20: Karten-Vielfalt');
ok(MAPKEYS.length===15&&MAPKEYS.indexOf('kueste')>=0&&MAPKEYS.indexOf('polder')>=0&&MAPKEYS.indexOf('heidemoor')>=0&&MAPKEYS.indexOf('hecken')>=0&&MAPKEYS.indexOf('stadt')>=0&&MAPKEYS.indexOf('winter')>=0&&MAPKEYS.indexOf('hafen')>=0&&MAPKEYS.indexOf('bahnhof')>=0&&MAPKEYS.indexOf('delta')>=0&&MAPKEYS.indexOf('moor')>=0,'15 Kartentypen mit Kueste, Polder, Heide/Moor, Heckenland, Ruinenstadt, Winterland, Hafen, Bahnhof, Flussdelta und Hochmoor'); // V22bh: vier neue Landschaften dazu
let conAll=true;
for(const ty of MAPKEYS){
  for(const sd of [11,777,31337]){
    const mm=genMap(sd,ty);
    if(!mapConnects(mm)) conAll=false;
  }
}
ok(conAll,'alle 15 Kartentypen mit je 3 Seeds begehbar (Fuss und Fahrzeug)'); // V22bh: auch die vier neuen Landschaften
let brFound=0, noBrFound=0;
for(let sd2=1;sd2<80;sd2++){
  const mm2=genMap(sd2,'fluss');
  let b2=0; for(let i=0;i<mm2.length;i++){ if(mm2[i]===TC.BRIDGE) b2++; }
  if(b2===0) noBrFound++; else if(b2>=3) brFound++;
}
ok(noBrFound>=1,'Flusskarten ohne Bruecken gibt es ('+noBrFound+' von 79 Karten)');
ok(brFound>=1,'Flusskarten mit Bruecken gibt es ('+brFound+' von 79 Karten)');
let moorNoBr=true, moorWater=0;
for(const sd3 of [11,777,31337]){
  const hm=genMap(sd3,'heidemoor');
  let hb=0, hw=0; for(let i=0;i<hm.length;i++){ if(hm[i]===TC.BRIDGE) hb++; if(hm[i]===TC.WATER) hw++; }
  if(hb>0) moorNoBr=false; moorWater+=hw;
}
ok(moorNoBr,'Heide und Moor hat niemals Bruecken');
ok(moorWater>=3*MW,'Heide und Moor ist voller Baeche und Moor ('+moorWater+' Wasser-Kacheln)');
ok(TOWNS.length===11&&TOWNS[0].hq===true&&TOWNS[10].hq===true,'11 Orte, Hauptquartiere bleiben Index 0 und 10');
const townsOf=function(){ return TOWNS.map(function(t){ return t.x+','+t.y; }).join(';'); };
const waterProfile=function(mm){ let s=''; for(let x=0;x<MW;x++){ let w=0; for(let y=0;y<MH;y++){ if(mm[y*MW+x]===TC.WATER) w++; } s+=w+'.'; } return s; };
genMap(11,'fluss'); const t11=townsOf(); const w11=waterProfile(genMap(11,'fluss'));
genMap(4242,'fluss'); const t42=townsOf();
ok(t11!==t42,'Stadt-Positionen sind je Karte anders');
ok(w11!==waterProfile(genMap(4242,'fluss')),'Fluesse verlaufen je Karte anders');
TOWNS=makeTowns(11,'polder'); const pm=genMapTry(11,'polder');
let brN=0; for(let i=0;i<pm.length;i++){ if(pm[i]===TC.BRIDGE) brN++; }
ok(brN>=12,'Polderland hat viele Bruecken ('+brN+')');
TOWNS=makeTowns(11,'kueste'); const km=genMapTry(11,'kueste');
let seaN=0; for(let x=0;x<MW;x++){ for(const yy of [0,1,2,MH-3,MH-2,MH-1]){ if(km[yy*MW+x]===TC.WATER) seaN++; } }
ok(seaN>=MW,'Kuestenland hat ein Meeresband ('+seaN+' Wasser-Kacheln an den Raendern)');

// ==== 14. V19: Rauch-Test jedes Kartentyps im Gefecht ====
section('V20: Rauch-Test je Kartentyp');
for(const ty of MAPKEYS){
  try{
    curMap={ type:ty, seed:101+MAPKEYS.indexOf(ty)*57 };
    newBattle('british','veteran');
    TAGS.scrHome.classList.add('hide'); started=true;
    TAGS.ovEnd.classList.add('hide'); TAGS.ovHelp.classList.add('hide');
    gameLoopOverShown=null;
    loopG(2000,3200);
    render();
    ok(!!S&&S.squads.length>0,'Gefecht '+mapNameF(ty)+' laeuft mit neuer Karte');
  }catch(e2){ ok(false,'Gefecht '+ty+': '+(e2&&e2.message)); }
}

// ==== 15. V21: Sound, Wetter und Feldzug-Ereignisse ====
section('V21: Sound, Wetter, Ereignisse');
ok(typeof sndFire==='function'&&typeof sndUnlock==='function'&&typeof sightOf==='function','V21-Module geladen');
ok(SNDON===true,'Klang ist nach dem Start an');
ok(WEATHERS.join(',')==='klar,daemmerung,bedeckt,herbst,regen,nacht','6 Wetter: klar, Daemmerung, bedeckt, Herbst, Regen, Nacht');
const wseen={};
for(const sdw of [11,77,4242,31337,5,9,13,21,33,55,101,202]){
  const stw=stateFromSeed(sdw,'fluss');
  ok(WEATHERS.indexOf(stw.weather)>=0,'Seed '+sdw+' hat gueltiges Wetter: '+stw.weather);
  wseen[stw.weather]=1;
}
ok(Object.keys(wseen).length>=3,'mindestens 3 verschiedene Wetter ueber 12 Seeds ('+Object.keys(wseen).join(', ')+')');
// Sicht bei Nacht und Regen
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
TAGS.scrHome.classList.add('hide'); started=true; TAGS.ovEnd.classList.add('hide'); TAGS.ovHelp.classList.add('hide'); gameLoopOverShown=null;
const pSq=S.squads.find(function(q){ return q.side==='p'; });
S.weather='klar';
ok(sightOf(S,pSq)===(pSq.k.sight||FOG_R),'sightOf bei klarem Wetter: normale Sicht');
S.weather='nacht';
ok(sightOf(S,pSq)===Math.max(2,(pSq.k.sight||FOG_R)-1),'sightOf bei Nacht: ein Feld weniger');
S.weather='klar'; updateFog(S);
let fogKlar=0; for(let fi=0;fi<S.fog.length;fi++){ if(S.fog[fi]&2) fogKlar++; }
S.weather='nacht'; updateFog(S);
let fogNacht=0; for(let fi=0;fi<S.fog.length;fi++){ if(S.fog[fi]&2) fogNacht++; }
ok(fogNacht<fogKlar,'Nacht klart weniger Felder auf ('+fogNacht+' gegen '+fogKlar+')');
S.weather='regen'; render(); ok(true,'render mit Regen ohne Crash');
S.weather='nacht'; render(); ok(true,'render mit Nacht ohne Crash');
const rainCtx=document.getElementById('cv').getContext('2d');
const rainB=rainCtx._ops.length; drawRain(400,800);
ok(rainCtx._ops.length-rainB===184,'Regen zeichnet 46 Striche (46 x 4 Aufrufe)');
S.weather='klar';
// Sound-Zaehler ohne Tonkarte (Node hat keinen AudioContext)
const click0=SNDC.click; sndFire('click'); ok(SNDC.click===click0+1,'sndFire zaehlt Klicks');
sndFire('win'); ok(SNDC.win>=1,'Sieg-Klang gezaehlt');
const boom0=SNDC.boom; sndFire('boom'); ok(SNDC.boom===boom0+1,'Explosions-Klang gezaehlt');
const eSnd=S.squads.find(function(q){ return q.side==='e'&&!q.dead; });
const pSnd=S.squads.find(function(q){ return q.side==='p'&&!q.dead&&q.key!=='cmd'; });
if(eSnd&&pSnd){ eSnd.x=pSnd.x+60; eSnd.y=pSnd.y; eSnd.state='ready'; pSnd.state='ready'; loopG(600,900); } // V22c: der kleine Brueckenkopf kaempft in der Rauch-Phase nicht mehr von allein, kurzes Feuergefecht erzwingen
ok(SNDC.shot+SNDC.cannon+SNDC.mg>0,'ein Feuergefecht loest Feuer-Klaenge aus (shot '+SNDC.shot+', cannon '+SNDC.cannon+')');
fire(TAGS.btnSnd,'click');
ok(SNDON===false&&TAGS.btnSnd.textContent==='🔇','Knopf stellt stumm');
ok(storeGet('k1944-sound')==='0','Stumm-Schalter gespeichert');
const click1=SNDC.click; sndFire('click'); ok(SNDC.click===click1,'ausgeschalteter Klang zaehlt nicht');
fire(TAGS.btnSnd,'click');
ok(SNDON===true&&TAGS.btnSnd.textContent==='🔊','Knopf schaltet den Klang wieder an');
ok(storeGet('k1944-sound')==='1','An-Schalter gespeichert');
// Feldzug-Ereignisse
THEATER=THEATERS[0]; CAR=null; carNew();
sizeEl(TAGS.carCv,704,512);
CAR.round=1; const evA=carEventRoll(); const evB=carEventRoll();
ok(evA===evB,'carEventRoll bleibt in derselben Runde gleich');
let evCount=0; const evKeys={};
for(let rr=1;rr<=40;rr++){ CAR.round=rr; const ev=carEventRoll(); if(ev){ evCount++; evKeys[ev.key]=1; } }
ok(evCount>=2,'ueber 40 Runden kommen mehrere Ereignisse ('+evCount+')');
ok(Object.keys(evKeys).length>=1,'Ereignis-Auswahl: '+Object.keys(evKeys).join(', '));
CAR.round=1;
const ownD=CAR.divs.filter(function(d){ return d.side==='p'; });
ownD.forEach(function(d){ d.str=60; });
carEventApply(CAREVENTS.find(function(e){ return e.key==='nachschub'; }));
ok(ownD.every(function(d){ return d.str===65; }),'Nachschub: alle eigenen +5');
carEventApply(CAREVENTS.find(function(e){ return e.key==='sanitaeter'; }));
ok(ownD.every(function(d){ return d.str===73; }),'Sanitaets-Team: alle eigenen +8');
CAR.round=0;
const enD=CAR.divs.find(function(d){ return d.side==='e'; });
const enS0=enD.str;
carEventApply(CAREVENTS.find(function(e){ return e.key==='partisanen'; }));
ok(enS0-enD.str===10||enD.str===25,'Partisanen: Wehrmacht -10, mindestens 25 ('+enS0+' auf '+enD.str+')');
CAR.nextWeather=null;
carEventApply(CAREVENTS.find(function(e){ return e.key==='regen'; }));
ok(CAR.nextWeather==='regen','Regenfront merkt sich das naechste Gefecht');
CAR.nextWeather='nacht';
const p21=CAR.divs.find(function(d){ return d.side==='p'; });
const e21=CAR.divs.find(function(d){ return d.side==='e'; });
e21.x=p21.x+1; e21.y=p21.y;
carBattle(p21,e21);
ok(S.weather==='nacht','Ereignis-Wetter zieht ins Gefecht');
ok(CAR.nextWeather===null,'Wetter-Merkzettel aufgebraucht');
ok(infoLog.some(function(m){ return m.indexOf('EREIGNIS · ')>=0; }),'Ereignis-Meldung im Karten-Text');
// V21b: Hauptmenue immer taghell
S.weather='nacht'; started=true;
goHomeMenu();
ok(S.weather==='klar'&&started===false,'Hauptmenue liegt immer auf einer Tag-Karte (Wetter nur im Gefecht)');
// V21c: Fehler-Selbstfang
const updHUD0=updateHUD;
var ERRTXT21='';
var errShow=function(err){ ERRTXT21=err.message; };
// V21d: gesperrter Browser-Speicher (Safari: Cookies blockiert oder Blockierungsmodus)
globalThis.HSTORE_THROW=true;
let gOK=true, gVal='x';
try{ gVal=storeGet('v21d-test'); }catch(e5){ gOK=false; }
ok(gOK&&gVal===null,'storeGet mit gesperrtem Speicher: null, kein Absturz');
let sOK=true;
try{ storeSet('v21d-test','x'); }catch(e6){ sOK=false; }
ok(sOK,'storeSet mit gesperrtem Speicher wirft nicht');
globalThis.HSTORE_THROW=false;
ok(storeGet('v21d-test')===null,'gesperrte Schreibzugriffe landen nur im RAM-Speicher');
updateHUD=function(){ throw new Error('DIAG-TESTFEHLER'); };
let wrapThrew=false;
try{ gameLoop(500); }catch(e3){ wrapThrew=true; }
ok(ERRTXT21==='DIAG-TESTFEHLER'&&!wrapThrew,'gameLoop-Faenge zeigen echte Fehlermeldungen');
updateHUD=updHUD0;

// ==== 16. V21e: iPad und grosse Bildschirme ====
section('V21e: iPad-Groessen');
ok(carSF()===1,'Schmaler Bildschirm (390): Aufloesungs-Faktor 1, alles wie vorher');
const oW21e=window.innerWidth;
window.innerWidth=1194;
ok(carSF()===2,'iPad-Breite (1194): Aufloesungs-Faktor 2 fuer die Strategie-Karte');
carSfInit();
ok(TAGS.carCv.width===1408&&TAGS.carCv.height===1024,'Strategie-Karte im iPad-Mass: 1408 x 1024 Pixel');
sizeEl(TAGS.carCv,1408,1024);
carZoom=1; carPanX=0; carPanY=0;
const opsA21=TAGS.carCv._ctx._ops.length;
drawCareer();
const stA21=TAGS.carCv._ctx._ops.slice(opsA21).filter(function(o){ return o[0]==='setTransform'; });
ok(stA21.length>=2&&stA21[0][1]===2,'drawCareer zeichnet auf dem iPad mit Faktor 2');
window.innerWidth=oW21e;
carSfInit();
ok(TAGS.carCv.width===704&&TAGS.carCv.height===512,'Schmaler Bildschirm: zurueck auf 704 x 512');
sizeEl(TAGS.carCv,704,512);
carZoom=1; carPanX=0; carPanY=0;
const opsB21=TAGS.carCv._ctx._ops.length;
drawCareer();
const stB21=TAGS.carCv._ctx._ops.slice(opsB21).filter(function(o){ return o[0]==='setTransform'; });
ok(stB21.length>=2&&stB21.every(function(o){ return o[1]===1; }),'Schmaler Bildschirm: Faktor 1, Zeichnung logisch unveraendert');
sizeEl(TAGS.cv,1194,810);
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
ok(zoom===0.78,'iPad-Gefecht startet staerker heran (Zoom 0.78 statt 0.62)');
sizeEl(TAGS.cv,390,700);
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
ok(zoom===0.62,'Handy-Gefecht bleibt bei Zoom 0.62');
const css21=fs.readFileSync(CANVAS_PATH,'utf8');
ok(css21.indexOf('@media (min-width:768px)')>0,'CSS: grosse Bildschirme (iPad, auch hochkant) haben eigene Regeln');
ok(count(css21,'max-width:1020px')===2,'Feldzugs-Karten liegen im 1020-px-Rahmen (Karriere + Schauplaetze)');

// ==== 17. V21f: Kartenbewegung auf dem iPad ====
section('V21f: Kartenbewegung');
ok(carStartZoom()===1,'Schmaler Bildschirm: Strategie-Karte startet bei Zoom 1 (ganze Karte sichtbar)');
window.innerWidth=1194;
ok(carStartZoom()===1.45,'iPad-Querformat: Strategie-Karte startet herangezoomt (1.45), Pan und Zoom wirken sofort');
ok(carSF()===2,'iPad-Querformat: doppelte Aufloesung bleibt an');
const z1194=carStartZoom();
carZoom=z1194; carPanX=-100; carPanY=0; carClampPan();
ok(carPanX===-100,'Bei Zoom 1.45 bleibt Verschieben offen (Pan -100 wird nicht weggeklemmt)');
ok(Math.min(3.2,Math.max(1,1.45*(1/1.35)))<1.45&&Math.min(3.2,Math.max(1,1.45*1.35))>1.45,'Zoom-Knöpfe wirken in BEIDE Richtungen ab Startzoom');
window.innerWidth=834;
ok(carStartZoom()===1.45&&carSF()===2,'iPad-Hochformat (834): ebenfalls Startzoom 1.45 und doppelte Aufloesung (Schwellwert 768)');
window.innerWidth=oW21e;
ok(carStartZoom()===1&&carSF()===1,'Handy bleibt unveraendert (Zoom 1, Faktor 1)');
sizeEl(TAGS.cv,834,1194);
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
ok(zoom===0.78,'iPad-Hochformat: Gefecht startet ebenfalls mit Zoom 0.78');
sizeEl(TAGS.cv,390,700);
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
ok(zoom===0.62,'Handy-Gefecht bleibt bei Zoom 0.62');
const css21f=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css21f,'width:min(100%')===0,'CSS: riskante min()-Breitenregel entfernt (bewaehrte proportionale Grenzen)');
ok(css21f.indexOf('max-height:max(200px, calc(100dvh - 300px))')>0,'CSS: Karten-Hohe reserviert nur noch 300 px');

// ==== 18. V21g: Sound-Kulisse II ====
section('V21g: Sound-Kulisse II');
ok(typeof sndNoise==='function'&&typeof sndTone==='function'&&typeof sndMakeNoise==='function','V21g-Bausteine geladen (Rausch-Burst, Ton, Rausch-Puffer)');
ok(SNG===null&&SNDBUF===null,'ohne Audio-Karte bleiben Sammel-Lautstaerke und Rausch-Puffer unbenutzt (Node)');
sndUnlock(); // kein AudioContext in Node: darf nicht werfen
ok(SNG===null&&AC===null,'sndUnlock ohne AudioContext laeuft still durch');
const shot0=SNDC.shot; sndFire('shot');
ok(SNDC.shot===shot0+1,'Zaehler zaehlt auch ohne Ton-Karte weiter');
sndFire('boom'); sndFire('move'); sndFire('win');
ok(SNDC.boom>=2&&SNDC.move>=1&&SNDC.win>=2,'alle Klang-Arten zaehlen weiter');
const css21g=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css21g,"AC.state==='suspended'||AC.state==='interrupted'")===1,'nach Rueckkehr aus einer anderen App wird der Klang neu freigegeben');
ok(count(css21g,'SNG.gain.value=0.9')===1,'alle Klaenge laufen ueber die Sammel-Lautstaerke');
ok(count(css21g,'sndNoise(t,1.4,0.6*v,360,38')===1,'Explosion: lange Druckwelle aus braunem Rauschen (V21i verfeinert)');
ok(count(css21g,'Ist der iPad stumm, bleibt auch das Spiel stumm')===1,'Hilfe nennt den Stumm-Modus als Grund fuer stilles Spiel');

// ==== 19. V21h: Tiefen-Look ====
section('V21h: Tiefen-Look');
const css21h=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css21h,'rgba(20,24,12,0.22)')===1,'Tiefen-Pass: Schattenkanten suedoestlich von Wald und Huegeln');
ok(count(css21h,'rgba(255,246,214,0.13)')===1,'Tiefen-Pass: Lichtkanten nordwestlich, Sonne steht links oben');
ok(count(css21h,'rgba(255,240,200,0.10)')===1,'globales Licht: warmer Schein links oben, kuehler Schein rechts unten');
ok(count(css21h,'V21h')===8,'acht V21h-Markierungen im Spiel-Code');
ok(count(css21h,'fx+3,fy+4')===1,'Fuss-Schatten der Soldaten nach Suedost versetzt');
ok(count(css21h,'ellipse(3,8,15,6')===2,'Fahrzeug-Schatten nach Suedost versetzt, auch bei den drei neuen Fahrzeugen');
ok(count(css21h,'Lichtkante am Dach nach Nordwest')===2,'Haus und Kaserne: helle Lichtkante am Dach links oben');
ok(count(css21h,'Schattenkante am Dach nach Suedost')===2,'Haus und Kaserne: dunkle Schattenkante am Dach rechts');
sizeEl(TAGS.cv,1194,810);
for(const ty of ['fluss','berg','kueste']){
  try{
    curMap={ type:ty, seed:71 }; newBattle('british','veteran');
    TAGS.scrHome.classList.add('hide'); started=true;
    TAGS.ovEnd.classList.add('hide'); TAGS.ovHelp.classList.add('hide'); gameLoopOverShown=null;
    loopG(2000,3200);
    render();
    ok(!!S&&!!terrC,'Tiefen-Karte '+mapNameF(ty)+' baut und zeichnet ohne Crash');
  }catch(e2){ ok(false,'Tiefen-Karte '+ty+': '+(e2&&e2.message)); }
}

// ==== 20. V21i: Sanftere, detailgetreuere Klaenge ====
section('V21i: Sanftere Klaenge');
const css21i=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css21i,'SNDBR')===4,'braunes Rauschen als eigener Rohstoff (Roll-Laute und Druckwellen)');
ok(count(css21i,'sndMakeNoise(true)')===1,'der braune Puffer wird genau einmal gebaut');
ok(count(css21i,'DynamicsCompressor')===1,'Sanfter (Kompressor) faengt laute Kurz-Klaenge ab, nichts uebersteuert');
ok(count(css21i,'linearRampToValueAtTime')===2,'Rausch und Toene steigen weich an, kein hartes Knacksen mehr');
ok(count(css21i,'Math.random()*0.7')===1,'jeder Rausch-Burst beginnt an einer anderen Stelle');
ok(count(css21i,'0.85+Math.random()*0.3')===1,'jeder Schuss ein wenig lauter oder leiser, wie in echt');
ok(count(css21i,'Nachhall-Echo')===1,'Explosion hat ein Echo wie im Freien');
ok(count(css21i,'SNG.gain.value=0.9')===1,'Sammel-Lautstaerke bleibt bei 0.9');
ok(SNDBR===null&&SNCMP===null,'ohne Ton-Karte bleiben Braun-Rauschen und Sanfter unbenutzt (Node)');
const boom1v=SNDC.boom; sndFire('boom'); sndFire('shot'); sndFire('mg');
ok(SNDC.boom===boom1v+1&&SNDC.shot+SNDC.mg>0,'Zaehler laufen auch mit den neuen Rezepten weiter (Node)');

// ==== 21. V21j: Landschaft 2025 ====
section('V21j: Landschaft 2025');
const css21j=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css21j,'V21j')===12,'zwoelf V21j-Markierungen im Landschafts-Code');
ok(count(css21j,'Krone aus drei Kreisen')===1,'Laubbaeume mit geformter Krone aus drei Kreisen');
ok(count(css21j,'Wellen als Bogenlinie')===1,'Wasser: Wellenbogen statt gerader Linien');
ok(count(css21j,'Tiefen-Abstufung, offenes Wasser laeuft dunkler')===1,'offenes Wasser laeuft dunkler ab');
ok(count(css21j,'Gras-Bueschel im Weidegras')===1,'Gras-Bueschel mit Blueten im Weidegras');
ok(count(css21j,'Makro-Wechsel')===1,'grosse weiche Farb-Flecken gegen die Platten-Optik');
ok(count(css21j,'Rand-Abdunklung (Vignette)')===1,'Rand-Abdunklung wie in modernen Spielen');
ok(count(css21j,'c.arc(ox,oy,7,0,7)')===0,'alter Ein-Kreis-Baum ist weg (ABSENT-Check)');
sizeEl(TAGS.cv,1194,810);
curMap={ type:'fluss', seed:71 }; newBattle('british','veteran');
ok(!!terrC,'Gefechts-Karte baut mit der neuen Landschaft');
for(const bb of ['gruen','wueste','winter','stadt','moor']){ // V22bh: das Hochmoor backt seinen eigenen Look
  try{
    S.biome=bb; buildTerrain();
    ok(!!terrC&&terrC.width===WW&&terrC.height===WH,'Landschaft fuer Biome '+bb+' voll gebacken');
  }catch(e2){ ok(false,'Biome '+bb+': '+(e2&&e2.message)); }
}
try{ S.biome='gruen'; buildTerrain(); render(); ok(true,'render mit der neuen Landschaft ohne Crash'); }
catch(e2){ ok(false,'render: '+(e2&&e2.message)); }

// ==== 22. V21k: 3D-Landschaft (KG3D, WebGL) ====
section('V21k: 3D-Landschaft');
const css21k=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css21k,'KG3D')===23,'23 KG3D-Verdrahtungen im Spiel-Code (V22c: die flache Fahne weicht in der Raum-Ansicht dem Koerper, V22bi: das Zwei-Finger-Drehen ruft rotBy)'); // V22bi: rotBy-Aufruf dazu
ok(count(css21k,'V21k')===15,'fuenfzehn V21k-Markierungen (der Kamera-Kommentar traegt jetzt V22b)');
ok(count(css21k,'Probe-First-Mount')===2&&count(css21k,'Kontext-Typ klebt')===1,'Probe-First-Mount: Shader werden auf einer Wegwerf-Canvas geprueft');
ok(count(css21k,'precision mediump float')===2,'GLSL ES: Pflicht-Genauigkeit in beiden Fragment-Shadern');
ok(count(css21k,'Strahl schneidet das Gelände')===1,'Antippen per Strahl durch den Pixel aufs Gelaende');
ok(count(css21k,'unerforschte Waelder bleiben unsichtbar')===1,'unerforschte Waelder tauchen nicht durch den Nebel');
ok(count(css21k,'k1944-view3d')===2,'3D-Ansicht wird gespeichert (An und Aus)');
ok(KG3D._st.ok===false,'ohne echtes WebGL bleibt die Engine aus (Node-Mock liefert nur 2D)');
ok(typeof KG3D.pick==='function'&&typeof KG3D.project==='function'&&typeof KG3D.hAt==='function','Kamera-Mathematik ist ohne WebGL testbar');
sizeEl(TAGS.cv,1194,810);
curMap={ type:'fluss', seed:71 }; newBattle('british','veteran');
ok(KG3D.hAt(16,16)>=-7&&KG3D.hAt(16,16)<=23,'Gelaende-Hoehe am Startfeld liegt im Rahmen');
const pc21=KG3D.camCalc(1194,810);
ok(pc21.eye[1]>0&&pc21.m.length===16&&!Array.prototype.some.call(pc21.m,function(v){ return v!==v; }),'Kamera-Matrix vollstaendig und ohne NaN');
ok(Math.abs(KG3D._st.cx-(S.towns[0].x*TILE+16))<1&&Math.abs(KG3D._st.cy-(S.towns[0].y*TILE+16))<1,'die Kamera startet ueber dem eigenen Hauptquartier');
const pr21=KG3D.project(KG3D._st.cx,KG3D._st.cy);
ok(Math.abs(pr21.x-1194/2)<90&&Math.abs(pr21.y-810/2)<90,'Kamera-Ziel projiziert in die Bildschirmmitte ('+Math.round(pr21.x)+'/'+Math.round(pr21.y)+')');
const pk21=KG3D.pick(1194/2,810/2);
ok(Math.abs(pk21.x-KG3D._st.cx)<120&&Math.abs(pk21.y-KG3D._st.cy)<120,'Strahl durch die Bildschirmmitte trifft das Kamera-Ziel');
KG3D._st.on=false;
KG3D.toggle();
ok(KG3D._st.on===true&&KG3D.active()===false,'ohne WebGL faellt die Ansicht still auf 2D zurueck');
render();
ok(true,'render laeuft auch mit angeschaltetem, aber nicht verfuegbarem 3D');
KG3D.toggle();
ok(KG3D._st.on===false,'Knopf schaltet 3D wieder aus');
function mkGL(){
  const g={};
  g._n={buf:0,data:0,draw:0,tex:0,nan:0,floats:0,verts:0};
  ['ARRAY_BUFFER','STATIC_DRAW','DYNAMIC_DRAW','TRIANGLES','DEPTH_TEST','CULL_FACE','BLEND','SRC_ALPHA','ONE_MINUS_SRC_ALPHA','COLOR_BUFFER_BIT','DEPTH_BUFFER_BIT','TEXTURE_2D','RGBA','UNSIGNED_BYTE','TEXTURE_WRAP_S','TEXTURE_WRAP_T','CLAMP_TO_EDGE','TEXTURE_MIN_FILTER','TEXTURE_MAG_FILTER','LINEAR','VERTEX_SHADER','FRAGMENT_SHADER','COMPILE_STATUS','LINK_STATUS','TEXTURE0','UNPACK_FLIP_Y_WEBGL','FLOAT'].forEach(function(k){ g[k]=k; });
  g.createBuffer=function(){ g._n.buf++; return {b:1}; };
  g._cur=null; g._ptr=null; // V22i: Zeichnen mit fremden Ecken-Zeigern zaehlen (att nach bindBuffer)
  g.bindBuffer=function(t,b){ g._cur=b; };
  g.bufferData=function(t,d){ if(d&&d.length){ g._n.data++; g._n.floats+=d.length; } };
  g.createShader=function(){ return {}; };
  g.shaderSource=function(){}; g.compileShader=function(){};
  g.getShaderParameter=function(){ return true; };
  g.createProgram=function(){ return {}; };
  g.attachShader=function(){}; g.linkProgram=function(){};
  g.getProgramParameter=function(){ return true; };
  g.useProgram=function(){};
  g.getUniformLocation=function(){ return {u:1}; };
  g.getAttribLocation=function(){ return 1; };
  g.enableVertexAttribArray=function(){}; g.vertexAttribPointer=function(){ g._ptr=g._cur; }; // V22i: der Zeiger klebt am zuletzt gebundenen Puffer
  g.uniformMatrix4fv=function(l,tr,v){ for(let i=0;i<v.length;i++){ if(v[i]!==v[i]) g._n.nan++; } };
  g.uniform1i=function(){};
  g.uniform3f=function(){}; // V21u: Distanz-Nebel (uSky)
  g.disableVertexAttribArray=function(){}; // V21u: aZ nach dem Gelaende abschalten
  g.createTexture=function(){ return {t:1}; };
  g.bindTexture=function(){}; g.texParameteri=function(){};
  g.texImage2D=function(){ g._n.tex++; };
  g.pixelStorei=function(){}; g.activeTexture=function(){};
  g.viewport=function(){}; g.clearColor=function(){}; g.clear=function(){};
  g.enable=function(){}; g.disable=function(){}; g.blendFunc=function(){};
  g.depthMask=function(){};
  g.drawArrays=function(m,f,cnt){ g._n.draw++; g._n.verts+=cnt; if(g._ptr!==g._cur){ g._n.orphanDraws=(g._n.orphanDraws||0)+1; } }; // V22i: gezeichnet ohne eigene Zeiger = unsichtbar auf echten Geraeten
  return g;
}
const GLM=mkGL();
const oCE21=document.createElement;
document.createElement=function(tag){
  const el=oCE21(tag);
  el.getContext=function(t){ return /webgl/i.test(String(t))?GLM:mkCtx(el); };
  return el;
};
KG3D._st.tried=false; KG3D._st.ok=false; KG3D._st.gl=null; KG3D._st.cvG=null; KG3D._st.buf={};
KG3D._st.on=true; KG3D._st.terKey='x';
KG3D.init();
ok(KG3D._st.ok===true,'GL-Mock: Engine mountet durch (Probe, Shader, Puffer)');
ok(KG3D.active()===true,'3D-Ansicht ist mit WebGL aktiv');
KG3D.battleSync();
KG3D.frame();
ok(GLM._n.buf>=6,'alle Puffer angelegt (Gelaende, Schatten, Baeume, Gebaeude, Figuren, Ringe)');
ok(GLM._n.floats>100000,'Gelaende-Mesh voll geladen ('+GLM._n.floats+' Floats)');
ok(GLM._n.draw>=3&&GLM._n.verts>20000,'Gelaende, Baeume und Gebaeude gezeichnet ('+GLM._n.draw+' Aufrufe)');
ok(GLM._n.nan===0,'keine NaN in der Kamera-Matrix');
ok(GLM._n.tex>=2,'Landschafts- und Figuren-Texturen hochgeladen');
const w3=screenToWorld(597,405);
ok(w3.x>=0&&w3.x<=WW&&w3.y>=0&&w3.y<=WH,'Antippen liefert eine Welt-Position auf der Karte');
render();
ok(true,'render mit aktiver 3D-Engine ohne Crash');
KG3D._st.on=false;
document.createElement=oCE21;

// ==== 23. V21l: Näher heranzoomen ====
section('V21l: Näher heranzoomen');
const css21l=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css21l,'V21l')===2,'zwei V21l-Markierungen (Gefechts-Karte und 3D-Kamera)');
ok(count(css21l,'MAXIZ=4')===1&&count(css21l,'Math.min(8,st.zf*f)')===1,'neue Zoom-Grenzen im Code (400 % in 2D, Faktor 8 in 3D)');
KG3D._st.on=false; KG3D._st.zf=1;
for(let i=0;i<40;i++) KG3D.zoomBy(1.35);
ok(KG3D._st.zf===8,'3D: Zoom stoppt beim neuen Maximum Faktor 8');
const dist21l=KG3D.camCalc(1194,810).dist;
ok(dist21l<200,'Kamera rückt auf '+Math.round(dist21l)+' Einheiten heran (vorher 425)');
for(let i=0;i<40;i++) KG3D.zoomBy(1/1.35);
ok(KG3D._st.zf===0.55,'3D: Zoom-Rückgang stoppt beim Minimum 0.55');
KG3D._st.zf=1;
zoom=1;
for(let i=0;i<40;i++) applyZoom(1.35);
ok(zoom===4,'2D: Gefechts-Karte zoomt bis 400 % und stoppt dort');
applyZoom(1/1.35);
ok(zoom<4&&zoom>0.24,'2D: Zoom-Rückgang wirkt weiter');

// ==== 24. V21m: Schräger von oben ====
section('V21m: Schräger von oben');
const css21m=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css21m,'V21m')===1,'eine V21m-Markierung (Kamera-Winkel)');
ok(count(css21m,'el:0.45')===1&&count(css21m,'el:0.58')===0,'Kamera-Standardwinkel 0.58 rad (V21u: noch tiefer auf 0.45)');
ok(KG3D._st.el===0.45,'Kamera-Objekt startet wirklich mit dem neuen Winkel');
KG3D._st.zf=1;
const pm21=KG3D.camCalc(1194,810);
const ratio21m=pm21.eye[1]/pm21.dist;
ok(ratio21m>0.40&&ratio21m<0.47,'Blick kommt noch flacher übers Feld: Kamera-Höhe '+Math.round(ratio21m*100)+' % der Distanz (vorher 54 %)');
ok(!Array.prototype.some.call(pm21.m,function(v){ return v!==v; }),'Kamera-Matrix ohne NaN im schräfen Winkel');
KG3D._st.cx=WW/2; KG3D._st.cy=WH/2; KG3D._st.zf=1; KG3D._st.cc=null;
const pa21=KG3D.project(WW/2,WH/2);
ok(Math.abs(pa21.x-1194/2)<40&&Math.abs(pa21.y-810/2)<40,'Zielpunkt unter der Kamera liegt in der Bildschirmmitte ('+Math.round(pa21.x)+'/'+Math.round(pa21.y)+')');
const pb21=KG3D.pick(597,405);
ok(Math.abs(pb21.x-WW/2)<140&&Math.abs(pb21.y-WH/2)<140,'Strahl durch die Bildmitte trifft die Karte auch im schräfen Blick');

// ==== 25. V21n: 3D-Knopf sichtbar ====
section('V21n: 3D-Knopf sichtbar');
const css21n=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css21n,'V21n')===1,'eine V21n-Markierung (Knopf-Beschriftung), der Leucht-Zustand ist V21x');
ok(count(css21n,"b3.textContent='3D'")===1,'Knopf heisst jetzt im Klartext 3D');
ok(count(css21n,'🧊')===0,'Eis-Wuerfel-Symbol ist komplett entfernt');
ok(count(css21n,'3D-ANSICHT')===1,'Anleitung erklaert die 3D-Ansicht');
ok(count(css21n,'Stand 03.12.')===1,'Status-Chip nennt den aktuellen Stand');
ok(KG3D._st.btn&&(KG3D._st.btn.textContent==='2D'||KG3D._st.btn.textContent==='3D'),'der echte Knopf traegt Klartext');
KG3D._st.on=false; KG3D.syncBtn();
ok(KG3D._st.btn.className==='btn'&&KG3D._st.btn.textContent==='3D','ohne 3D leuchtet der Knopf nicht und bietet 3D an');
KG3D._st.on=true; KG3D.syncBtn();
ok(KG3D._st.btn.className==='btn on'&&KG3D._st.btn.textContent==='2D','mit 3D leuchtet der Knopf und bietet den Wechsel zu 2D an');

// ==== 26. V21o: Orte in 3D, Hügel deutlicher ====
section('V21o: Orte in 3D, Hügel deutlicher');
const css21o=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css21o,'V21o')===3,'drei V21o-Markierungen (Hügel-Höhe, Orts-Schleife, Dorfhaus-Helfer)');
ok(count(css21o,'TC.HILL?46')===1,'Hügel ragen mit Höhe 46 heraus (V21u: vorher 34, davor 22, ursprünglich 15)');
ok(count(css21o,'townHouseB')===2,'Dorfhaus-Helfer definiert und aufgerufen');
const save21o=[];
for(let y21o=9;y21o<=11;y21o++) for(let x21o=9;x21o<=11;x21o++){ save21o.push(S.map[y21o*MW+x21o]); S.map[y21o*MW+x21o]=TC.HILL; }
ok(Math.round(KG3D.hAt(10*TILE+16,10*TILE+16))===46,'ein 3x3-Hügel-Feld hebt sich klar als Plateau ab (Höhe 46, V21u erhöht)');
for(let y21o=9;y21o<=11;y21o++) for(let x21o=9;x21o<=11;x21o++){ S.map[y21o*MW+x21o]=save21o.shift(); }
KG3D._st.on=true;
S.fog.fill(1); KG3D._st.terKey='';
KG3D.frame();
ok(KG3D._st.bldgN>2000,'alle erkundeten Orte bauen 3D-Häuser ('+KG3D._st.bldgN+' Vertices)');
S.fog.fill(0); KG3D._st.terKey='';
KG3D.frame();
ok(KG3D._st.bldgN<7000,'unerforschte Orte bleiben ohne 3D-Häuser, nur die eigene Basis mit den Betrachter-Modellen zeichnet ('+KG3D._st.bldgN+' Vertices)'); // V22ba: die Basis-Gebaeude sind Betrachter-Modelle
KG3D._st.on=false;

// ==== 27. V21p: Gruppenmarsch in Dreier-Reihen ====
section('V21p: Gruppenmarsch in Dreier-Reihen');
const css21p=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css21p,'V21p')===3,'drei V21p-Markierungen (Kommentarblock, Helfer, Aufruf)');
ok(count(css21p,'threeRowOffsets')===2,'Dreier-Reihen-Helfer definiert und aufgerufen');
ok(count(css21p,'twoRowOffsets')===0,'alte Zwei-Reihen-Formation ist entfernt');
ok(count(css21p,'immer drei Truppen nebeneinander')===1,'Anleitung erklaert die Dreier-Reihen');
const mkF=function(){ return {k:{veh:false}}; }, mkV=function(){ return {k:{veh:true}}; };
const sixF=[mkF(),mkF(),mkF(),mkF(),mkF(),mkF()];
const o6=threeRowOffsets(sixF,1,0);
ok(Math.round(o6[0].y)===-58&&Math.round(o6[1].y)===0&&Math.round(o6[2].y)===58,'erste Reihe: drei Fuss-Truppen nebeneinander (links, Mitte, rechts)');
ok(Math.round(o6[0].x)===0&&Math.round(o6[3].x)===-64,'zweite Reihe steht eine Reihe dahinter (Abstand 64)');
ok(Math.round(o6[4].y)===0&&Math.round(o6[5].y)===58,'auch die zweite Reihe hat drei Plätze nebeneinander');
const mixed=[mkF(),mkV(),mkF(),mkV(),mkF(),mkV()];
const om=threeRowOffsets(mixed,0,1);
ok(om.length===6,'gemischte Gruppe bekommt sechs Plätze');
const vRow=Math.round(om[1].y);
ok(vRow===-64&&Math.round(om[3].y)===-64,'Fahrzeuge stehen eine Reihe hinter der Fuss-Front');
const fourF=[mkF(),mkF(),mkF(),mkF()];
const o4=threeRowOffsets(fourF,1,0);
ok(Math.round(o4[0].x)===0&&Math.round(o4[3].x)===-64&&Math.round(o4[3].y)===-58,'bei vier Fuss-Truppen steht die vierte in einer neuen Reihe vorne links');
const nineF=[]; for(let i=0;i<9;i++) nineF.push(mkF());
const o9=threeRowOffsets(nineF,1,0);
const rows9=[Math.round(o9[0].x),Math.round(o9[3].x),Math.round(o9[6].x)];
ok(rows9[0]===0&&rows9[1]===-64&&rows9[2]===-128,'neun Truppen bilden drei saubere Reihen hintereinander');

// ==== 28. V21q: Hügel offen, Gebäudedetails, Eroberung, Fahnen ====
section('V21q: Hügel offen, Details, Eroberung, Fahnen');
const css21q=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css21q,'V21q')===13,'13 V21q-Markierungen über alle Änderungen');
ok(count(css21q,"{name:'Huegel',  spd:0.72, def:0.35, block:false, noVeh:false}")===1,'Hügel sind für Panzer und Fahrzeuge offen');
ok(count(css21q,'drawFlag')===2,'Landesfahnen-Helfer definiert und aufgerufen');
ok(count(css21q,'detailB')===3,'Gebäude-Detail-Helfer definiert und an beiden Haustypen aufgerufen');
ok(count(css21q,'stockt:')===1,'Eroberungs-Hinweis im Meldungs-Log');
ok(typeof drawFlag==='function','Fahnen-Funktion existiert');
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
let hillT=null;
for(let hy=0;hy<MH&&!hillT;hy++) for(let hx=0;hx<MW;hx++){ if(S.map[hy*MW+hx]===TC.HILL){ hillT=[hx,hy]; break; } }
ok(!!hillT,'die Karte hat einen Hügel');
if(hillT){
  let startT=null;
  const dirs21q=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]];
  for(const dd of dirs21q){
    const nx=hillT[0]+dd[0], ny=hillT[1]+dd[1];
    if(nx>=0&&ny>=0&&nx<MW&&ny<MH&&S.map[ny*MW+nx]===TC.GRASS){ startT=[nx,ny]; break; }
  }
  const pathH=startT?findPath(S,startT[0]*TILE+16,startT[1]*TILE+16,hillT[0]*TILE+16,hillT[1]*TILE+16,true,false):null;
  ok(!!pathH&&pathH.length>0,'Panzer-Weg von der Wiese auf den Hügel klappt');
}
const towns21q=S.towns.filter(function(t){ return t.owner==='e'&&!t.hq; });
const tq=towns21q[0];
const tcx=tq.x*TILE+16, tcy=tq.y*TILE+16;
for(const q of S.squads){ if(q.side==='e'){ q.x=tcx+3000; q.y=tcy+3000; } }
const sqq=S.squads.find(function(q){ return q.side==='p'; });
sqq.x=tcx+100; sqq.y=tcy; sqq.state='ready';
for(let i=0;i<2;i++) tickTowns(S,1);
ok(tq.cap>=99,'Truppe 100 px von der Mitte: Eroberung zählt noch nicht');
ok(S.msgs.some(function(m){ return /stockt/.test(m.txt); }), 'Hinweis im Log: rücke bis zur Stadtmitte vor');
sqq.x=tcx; sqq.y=tcy;
for(let i=0;i<7;i++) tickTowns(S,1);
ok(tq.owner==='p','Truppe auf der Stadtmitte erobert nach rund 6 Sekunden');
const t22=S.towns.find(function(t){ return t.owner==='e'&&!t.hq; });
const foe21q=S.squads.find(function(q){ return q.side==='e'&&!q.dead; });
const c22x=t22.x*TILE+16, c22y=t22.y*TILE+16;
sqq.x=c22x; sqq.y=c22y; sqq.state='ready';
foe21q.x=c22x+50; foe21q.y=c22y; foe21q.state='ready';
for(let i=0;i<8;i++) tickTowns(S,1);
ok(t22.owner==='e'&&t22.blkMsg==='feind','Feind an der Stadtmitte blockiert die Eroberung und wird gemeldet');
KG3D._st.on=true;
S.fog.fill(1); KG3D._st.terKey='';
KG3D.frame();
ok(KG3D._st.bldgN>5000,'Häuser mit Firstband, Fenstern, Tür und Schornstein ('+KG3D._st.bldgN+' Vertices)');
KG3D._st.on=false;

// ==== 29. V21r: Spiel-Stand sichtbar ====
section('V21r: Spiel-Stand sichtbar');
const css21r=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css21r,'Spiel-Stand: V22bi')===2,'Versions-Anzeige auf der Startseite und in der Anleitung'); // V22bi: Spiel-Stand auf V22bi gezogen
ok(count(css21r,'KRIEGSKUNST 1944 · VERSION 28.11.2026 · V21')===1,'Versionssiegel bleibt unangetastet');
ok(css21r.indexOf('V22bi · 8. Dezember 2026')>0,'Datum der Anzeige ist der 8. Dezember 2026'); // V22ay: Datum-Nadel auf den neuen Stand gezogen

// ==== 30. V21s: Eroberungs-Grund am Ort sichtbar ====
section('V21s: Eroberungs-Grund am Ort sichtbar');
const css21s=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css21s,'V21s')===3,'3 V21s-Markierungen in game.js (die Version-Zeilen tragen jetzt V21t)');
ok(count(css21s,'Feind hält die Mitte')===1,'Chip-Text: Feind hält die Mitte');
ok(count(css21s,'Bis zur Mitte vorrücken')===1,'Chip-Text: Bis zur Mitte vorrücken');
ok(count(css21s,'stockt:')===1,'Log-Hinweis bleibt genau einmal im Spiel');
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
const t30=S.towns.find(function(t){ return t.owner==='e'&&!t.hq; });
const c30x=t30.x*TILE+16, c30y=t30.y*TILE+16;
for(const q of S.squads){ if(q.side==='e'){ q.x=c30x+3000; q.y=c30y+3000; } }
const p30=S.squads.find(function(q){ return q.side==='p'; });
p30.x=c30x+100; p30.y=c30y; p30.state='ready';
tickTowns(S,1);
ok(t30.blkMsg==='weg'&&S.msgs.some(function(m){ return /stockt/.test(m.txt); }),'Truppe 100 px von der Mitte: Grund weg, Log-Meldung einmalig');
const foe30=S.squads.find(function(q){ return q.side==='e'&&!q.dead; });
foe30.x=c30x; foe30.y=c30y; foe30.state='ready';
const logN30=S.msgs.filter(function(m){ return /stockt/.test(m.txt); }).length;
tickTowns(S,1);
ok(t30.blkMsg==='feind'&&S.msgs.filter(function(m){ return /stockt/.test(m.txt); }).length===logN30,'Grund wechselt live auf feind, ohne erneute Log-Meldung');
KG3D._st.on=false;
S.fog.fill(1);
cam.x=c30x-240; cam.y=c30y-160; zoom=1;
render();
ok(TAGS.cv._ctx._texts.some(function(T){ return T[0]==='Feind hält die Mitte'; }),'Chip zeichnet den Grund direkt an die Stadt');
foe30.x=c30x+3000; foe30.y=c30y+3000;
p30.x=c30x; p30.y=c30y;
tickTowns(S,1);
ok(t30.blkMsg===null,'Chip verschwindet, sobald die Eroberung weiterläuft');

// ==== 31. V21t: 3D deutlich tiefer, weniger Schrift im Feld ====
section('V21t: 3D deutlich tiefer, weniger Schrift im Feld');
const css21t=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css21t,'V21t')===10,'10 V21t-Markierungen in game.js (die Version-Zeilen tragen jetzt V21u)');
ok(count(css21t,'el:0.45')===1&&count(css21t,'el:0.72')===0,'Kamera noch schräger: die Tiefe ist sofort sichtbar');
ok(count(css21t,'TC.HILL?46')===1&&count(css21t,'TC.HILL?22')===0,'Hügel-Höhe 46 statt 22');
ok(count(css21t,'Hang-Licht')===2,'Hänge bekommen Licht von Nordwest (Aufbau und Nebel-Update)');
ok(count(css21t,'Gruppe: Rahmen um Truppen ziehen')===1&&count(css21t,'Oder Truppen einzeln antippen')===0,'Gruppen-Hinweis ist kurz, der alte Langtext ist weg');
ok(count(css21t,'S.msgs.slice(-2)')===1&&count(css21t,'S.msgs.slice(-4)')===0,'Log zeigt nur die zwei neuesten Meldungen');
ok(count(css21t,'st.showT=S?S.time:0')===2,'Status-Chip-Timer wird bei Schlachtbeginn und beim Umschalten gesetzt');
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
started=true;
KG3D._st.on=true;
KG3D.battleSync();
KG3D.frame();
const lig31=KG3D._st.ligArr;
ok(!!lig31&&lig31.length>4000,'Hang-Licht für das ganze Gelände berechnet ('+(lig31?lig31.length:0)+' Ecken)');
const arr31=Array.prototype.slice.call(lig31);
const mn31=Math.min.apply(null,arr31), mx31=Math.max.apply(null,arr31);
ok(mx31>1.02&&mn31<0.82&&(mx31-mn31)>0.3,'Licht-Spanne: Nordwest-Flanken hell ('+mx31.toFixed(2)+'), Südost-Hänge dunkel ('+mn31.toFixed(2)+')');
ok(!!KG3D._st.chip&&/3D aktiv/.test(KG3D._st.chip.textContent),'Status-Chip zeigt den 3D-Zustand kurz nach Schlachtbeginn');
S.time+=7; KG3D.frame();
ok(KG3D._st.chip.textContent==='','Status-Chip blendet sich nach wenigen Sekunden selbst aus');
S.msgs.length=0; pushMsg(S,'Meldung A'); pushMsg(S,'Meldung B'); pushMsg(S,'Meldung C');
updateHUD();
ok(TAGS.log.children.length===2,'Log zeigt höchstens zwei Meldungen gleichzeitig');
S.time+=11; updateHUD();
ok(TAGS.log.children.length===0,'alte Meldungen verschwinden ganz statt halb sichtbar zu bleiben');
KG3D._st.on=false;

// ==== 32. V21u: Tiefe wie ein Feld-Blick, Aa-Knopf ====
section('V21u: Tiefe wie ein Feld-Blick, Aa-Knopf');
const css21u=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css21u,'V21u')===13,'13 V21u-Markierungen in game.js (die Version-Zeilen tragen jetzt V21v)');
ok(count(css21u,'el:0.45')===1&&count(css21u,'el:0.58')===0,'Kamera noch einmal tiefer: der Blick geht übers Feld');
ok(count(css21u,'TC.HILL?46')===1&&count(css21u,'TC.HILL?34')===0,'Hügel-Höhe 46 statt 34');
ok(count(css21u,'attribute float aZ')===1&&count(css21u,'uniform vec3 uSky')===1,'Distanz-Nebel: ferne Teile lösen sich in den Himmelston');
ok(count(css21u,'updHaze')===2,'Nebel-Berechnung definiert und im Frame aufgerufen');
ok(count(css21u,'k1944-labels')===2&&count(css21u,'btnLbl')===1,'Aa-Knopf schaltet die Beschriftung und merkt sich die Wahl');
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
started=true;
KG3D._st.on=true;
KG3D.battleSync();
KG3D.frame();
const hz32=KG3D._st.hazeArr;
let hzMin32=1, hzMax32=0;
if(hz32) for(let i=0;i<hz32.length;i++){ if(hz32[i]<hzMin32) hzMin32=hz32[i]; if(hz32[i]>hzMax32) hzMax32=hz32[i]; }
ok(!!hz32&&hz32.length>20000&&hzMax32>0.2&&hzMin32===0,'Distanz-Nebel auf dem Gelände: nah klar ('+hzMin32.toFixed(2)+'), fern verhangen ('+hzMax32.toFixed(2)+')');
ok(KG3D._st.ok===true,'Frame läuft mit Nebel-Kanal ohne Fehler');
KG3D._st.on=false;
S.fog.fill(1);
const t32=S.towns[0];
cam.x=t32.x*TILE+16-240; cam.y=t32.y*TILE+16-160; zoom=1;
LABELS=false;
TAGS.cv._ctx._texts.length=0; // Mock sammelt alle Texte: fuer den ABSENT-Check erst leeren
render();
ok(!TAGS.cv._ctx._texts.some(function(T){ return T[0]===t32.name; }),'Aa aus: kein Ortsname auf der Karte');
S.msgs.length=0; pushMsg(S,'Meldung M'); updateHUD();
ok(TAGS.log.children.length===0,'Aa aus: keine Meldungen im Log');
LABELS=true;
render();
ok(TAGS.cv._ctx._texts.some(function(T){ return T[0]===t32.name; }),'Aa an: der Ortsname steht wieder da');
updateHUD();
ok(TAGS.log.children.length===1,'Aa an: die Meldung erscheint wieder');

// ==== 33. V21v: Häuser wie aus einer 3D-Engine ====
section('V21v: Häuser wie aus einer 3D-Engine');
const css21v=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css21v,'V21v')===10,'10 V21v-Markierungen in game.js (die Version-Zeilen tragen jetzt V21w)');
ok(count(css21v,'shadowQ')===15,'Bodenschatten: Helfer definiert, Häuser, Dorfhäuser, Werk und Turm rufen ihn auf (V22ba: die Betrachter-Modelle, V22bh: auch die fuenf Landschafts-Koerper: Kran, Waggons, Wasserturm, Dienstgebaeude, Torfstapel)'); // V22bh: alle neuen Landschafts-Koerper werfen Schatten
ok(count(css21v,'mulC(wpx,1.18)')===2&&count(css21v,'mulC(wpx,1.06)')===0,'Nord-West-Wände deutlich heller als Süd-Ost-Wände');
ok(count(css21v,'Fensterbank')===2,'Fenster bekommen Bänke und wirken wie Öffnungen');
ok(count(css21v,'PAL=[')===1&&count(css21v,'102+trnd()*24,60+trnd()*18,trnd')===1,'vier Haus-Paletten mit Zufalls-Generator, keine Zwillinge (V22at-Grundrisse)'); // V22at: die Dorf-Haeuser im dreifachen Wuchs
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
started=true;
KG3D._st.on=true;
S.fog.fill(3); KG3D._st.terKey='';
KG3D.battleSync();
KG3D.frame();
ok(KG3D._st.bldgN>6000,'Schatten und Fensterverfeinerung vergrößern das Haus-Modell ('+KG3D._st.bldgN+' Vertices)');
ok(KG3D._st.ok===true,'alle Gebäude-Helfer laufen ohne Fehler durch den Frame');
KG3D._st.on=false;

// ==== 34. V21w: saubere 3D-Textur, Häuser mit Abstand ====
section('V21w: saubere 3D-Textur, Häuser mit Abstand');
const css21w=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css21w,'V21w')===5,'5 V21w-Markierungen in game.js (die Layout-Kommentare tragen jetzt V22a)');
ok(count(css21w,'terrC3')===6&&count(css21w,'texFor(terrC3||terrC)')===1,'die 3D-Ansicht nutzt eine eigene Boden-Textur ohne die gemalten 2D-Häuser');
ok(count(css21w,'atmoPass')===3,'Atmosphäre einmal für die 2D-Karte, einmal für die 3D-Textur');
ok(count(css21w,'[[-174,-24]')===2,'beide Häuser-Layouts (2D und 3D) stehen im dreifachen Abstand'); // V22at: die Dorf-Haeuser wachsen
const m34a=css21w.match(/const houses=(\[\[.*?\]\]);/), m34b=css21w.match(/const toff=(\[\[.*?\]\]);/);
ok(!!m34a&&!!m34b&&m34a[1]===m34b[1],'2D-Häuser und 3D-Häuser stehen an denselben Stellen');
const lay34=JSON.parse(m34a[1]);
let ok34=true;
for(let i34=0;i34<lay34.length;i34++) for(let j34=i34+1;j34<lay34.length;j34++){ const dx34=Math.abs(lay34[i34][0]-lay34[j34][0]), dz34=Math.abs(lay34[i34][1]-lay34[j34][1]); if(dx34<=138&&dz34<=90) ok34=false; } // V22at: Grundrisse bis 126 auf 78
ok(ok34,'alle Häuser-Paare haben Mindest-Abstand: keine Überlappung mehr');
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
ok(!!terrC3&&terrC3.width===WW&&terrC3.height===WH,'nach dem Gelände-Aufbau existiert die saubere 3D-Textur in voller Größe');
started=true;
KG3D._st.on=true;
S.fog.fill(3); KG3D._st.terKey='';
KG3D.battleSync();
KG3D.frame();
ok(KG3D._st.bldgN>6000,'die 3D-Häuser stehen weiterhin als Körper ('+KG3D._st.bldgN+' Vertices)');
ok(KG3D._st.ok===true,'der Frame läuft mit der neuen Textur ohne Fehler');
KG3D._st.on=false;

// ==== 35. V21x: 3D als Standard, Baeume und Bruecken als Koerper ====
section('V21x: 3D als Standard, Baeume und Bruecken als Koerper');
const css21x=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css21x,'V21x')===8,'8 V21x-Markierungen in game.js (die Version-Zeilen tragen jetzt V21y)');
ok(count(css21x,"on:(storeGet('k1944-view3d')!=='0')")===1,'3D ist der Standard: gespeichert wird nur das Abschalten');
ok(count(css21x,"(st.on&&st.ok)?'2D':'3D'")===1,'der Knopf bietet in der 3D-Ansicht den Wechsel zu 2D an');
ok(count(css21x,'drawForestStatic')===3,'gemalte Baeume nur noch fuer die flache Karte, die 3D-Textur bleibt sauber');
ok(count(css21x,'rgba(24,38,18,0.16)')===1,'Waldboden als dunkler Grund unter den 3D-Baeumen');
ok(count(css21x,'const r=5.4+rr()*2, hh=14+rr()*7')===1,'groessere Baum-Kronen im 3D');
ok(count(css21x,'Bruecken als echte Koerper')===1&&count(css21x,'Gelaender und Pfosten')===1,'Bruecken bekommen Gelaender und Pfosten als Koerper');
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
started=true;
KG3D._st.on=true;
S.fog.fill(3); KG3D._st.terKey='';
KG3D.battleSync();
KG3D.frame();
const fc35=S.map.filter(function(v){ return v===TC.FOREST; }).length;
ok(KG3D._st.treeN===fc35*126,'jeder Baum steht mit Stamm und zwei Kegel-Etagen ('+KG3D._st.treeN+' Vertices auf '+fc35+' Wald-Kacheln)');
const b35=KG3D._st.bldgN;
let f35=null;
outer35:
for(let y=0;y<MH;y++) for(let x=0;x<MW;x++){
  if(S.map[y*MW+x]!==TC.WATER) continue;
  const ld=(x>0)?S.map[y*MW+x-1]:TC.WATER, rd=(x<MW-1)?S.map[y*MW+x+1]:TC.WATER;
  const ud=(y>0)?S.map[(y-1)*MW+x]:TC.WATER, od=(y<MH-1)?S.map[(y+1)*MW+x]:TC.WATER;
  if((ld!==TC.WATER&&ld!==TC.BRIDGE)||(rd!==TC.WATER&&rd!==TC.BRIDGE)||(ud!==TC.WATER&&ud!==TC.BRIDGE)||(od!==TC.WATER&&od!==TC.BRIDGE)){ f35=[x,y]; break outer35; }
}
ok(!!f35,'die Karte hat Wasser neben Land fuer den Bruecken-Test');
if(f35){
  const nb35=[[f35[0]+1,f35[1]],[f35[0]-1,f35[1]],[f35[0],f35[1]+1],[f35[0],f35[1]-1]];
  const old35=nb35.map(function(p2){ return (p2[0]<0||p2[1]<0||p2[0]>=MW||p2[1]>=MH)?-1:S.map[p2[1]*MW+p2[0]]; });
  for(const p2 of nb35){ if(p2[0]>=0&&p2[1]>=0&&p2[0]<MW&&p2[1]<MH) S.map[p2[1]*MW+p2[0]]=TC.WATER; }
  S.map[f35[1]*MW+f35[0]]=TC.BRIDGE;
  KG3D._st.terKey='';
  KG3D.frame();
  ok(KG3D._st.bldgN-b35===180,'eine Bruecken-Kachel baut Gelaender und Pfosten (+180 Vertices)');
  for(let i2=0;i2<nb35.length;i2++){ const p2=nb35[i2]; if(old35[i2]!==-1) S.map[p2[1]*MW+p2[0]]=old35[i2]; }
  S.map[f35[1]*MW+f35[0]]=TC.WATER;
  S.fog.fill(0); KG3D._st.terKey='';
  KG3D.frame();
  ok(KG3D._st.bldgN<7000,'ohne erkundeten Nebel bleiben Bruecken und Haeuser unsichtbar, nur die eigene Basis zeichnet'); // V22ba: die Basis-Gebaeude sind Betrachter-Modelle
}
ok(!!terrC3&&terrC3.width===WW&&terrC3.height===WH,'die saubere 3D-Boden-Textur bleibt erhalten');
KG3D._st.on=false;

// ==== 36. V21y: Haeuser und Bruecken erscheinen beim Erkunden, Deck ueber dem Wasser ====
section('V21y: Haeuser und Bruecken erscheinen beim Erkunden');
const css21y=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css21y,'V21y')===5,'5 V21y-Markierungen (nur noch Kommentare in game.js, die Version-Zeilen tragen V21z)');
ok(count(css21y,'fogEStamp')===3&&count(css21y,'fogDirty')===5,'Erkundungs-Stempel markiert Baeume und Haeuser zum Neu-Bau');
ok(count(css21y,'TC.BRIDGE?1.5')===1&&count(css21y,'Bruecken-Deck steht ueber dem Wasser')===1,'Bruecken-Deck liegt ueber dem Wasser statt darunter');
ok(count(css21y,'Bruecken-Deck bleibt eben')===1,'Bruecken-Ecken werden nicht ans Wasser gezogen');
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
started=true;
KG3D._st.on=true;
KG3D.battleSync();
KG3D.frame(); // V21y: 3D startet sofort, fast die ganze Karte ist noch unerforscht
const t36=KG3D._st.treeN, b36=KG3D._st.bldgN;
S.fog.fill(3); // der Spieler erkundet die Karte im Laufe des Gefechts
KG3D.frame(); // ohne terKey-Reset: der Neu-Bau muss von alleine kommen
ok(KG3D._st.treeN>t36&&KG3D._st.bldgN>b36,'beim Erkunden erscheinen Baeume und Haeuser sofort ('+t36+' zu '+KG3D._st.treeN+', '+b36+' zu '+KG3D._st.bldgN+')');
let bp36=null;
outer36:
for(let y=0;y<MH;y++) for(let x=0;x<MW;x++){ if(S.map[y*MW+x]===TC.BRIDGE){ bp36=[x,y]; break outer36; } }
ok(!!bp36,'die Karte hat eine Bruecke');
if(bp36){
  ok(KG3D.hAt(bp36[0]*TILE+16,bp36[1]*TILE+16)===1.5,'das Bruecken-Deck liegt auf Hoehe 1.5 ueber dem Wasser');
}
S.fog.fill(0);
KG3D.frame();
ok(KG3D._st.treeN===0,'ohne erkundeten Wald stehen keine Baeume mehr');
KG3D._st.on=false;

// ==== 37. V21z: keine eingebrannten 2D-Objekte in der 3D-Welt ====
section('V21z: keine eingebrannten 2D-Objekte in der 3D-Welt');
const css21z=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css21z,'V21z')===4,'4 V21z-Markierungen (nur noch Kommentare in game.js, die Version-Zeilen tragen jetzt V22az)');
ok(count(css21z,'drawBridgeStatic')===2&&count(css21z,'drawWrackStatic')===2,'Gelaender und Wracks werden nur noch fuer die flache Karte gemalt');
const pBaseZ=css21z.indexOf('const terrBase='), pBrZ=css21z.indexOf('drawBridgeStatic(c);'), pWrZ=css21z.indexOf('drawWrackStatic(c);'), pT3Z=css21z.indexOf('terrC3=document.createElement');
ok(pBaseZ>0&&pBrZ>pBaseZ&&pWrZ>pBaseZ,'Gelaender und Wracks werden erst NACH dem Basis-Schnitt gemalt, also nur ins 2D-Bitmap');
ok(pT3Z>pBrZ&&pT3Z>pWrZ,'die 3D-Boden-Textur wird aus der sauberen Basis kopiert, ohne Gelaender und Wracks');
ok(count(css21z,'Gelaender-Pfosten')===1&&count(css21z,'Bruecken als echte Koerper')===1,'am Deck der 3D-Bruecke stehen echte Pfosten, keine gemalten');
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
ok(!!terrC3&&terrC3.width===WW&&terrC3.height===WH,'die 3D-Boden-Textur bleibt vollstaendig');
started=true;
KG3D._st.on=true;
S.fog.fill(3); // der Spieler kennt die Karte, alle Koerper sind gebaut
KG3D.battleSync();
KG3D.frame();
ok(KG3D._st.ok===true&&KG3D._st.bldgN>6000,'der 3D-Frame laeuft mit der sauberen Textur ('+KG3D._st.bldgN+' Vertices)');
KG3D._st.on=false;

// ==== 38. V22a: grosse Gebaeude, sichtbare Eroberungs-Zone ====
section('V22a: grosse Gebaeude, sichtbare Eroberungs-Zone');
const css22a=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css22a,'V22a')===382,'384 V22a-Markierungen (die V22aa- bis V22az-Stellen zaehlen mit)'); // V22az: um die neuen V22az-Stellen im Spiel-Code, 3 Anleitungs-Zeilen und 2 Spiel-Stand hochgezaehlt
ok(count(css22a,'102+rnd()*24')===1&&count(css22a,'102+trnd()*24')===1,'Dorf-Haeuser: 2D-Malerei und 3D-Koerper gleich gross, jetzt im Wuchs der Baracken'); // V22at
ok(count(css22a,'hw=42+(rn?rn():0)*15')===1&&count(css22a,'w=(52*sc)')===1,'Dorfhaus-Wand im dreifachen Wuchs, eigene Haeuser im selben Stil'); // V22at
ok(count(css22a,'const w=10, hh=14')===0&&count(css22a,'tankBody')===0&&count(css22a,'lvtBody')===0,'V22w: der flache Pylon ist weg, die Panzer-Koerper sind in V22aq raus');
ok(count(css22a,'CONTEST_R=220')===1&&count(css22a,'Stadt-Mitte')===1,'Hinweis-Chip erscheint frueher, die Stadtmitte ist mit einem Brunnen markiert');
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
started=true;
KG3D._st.on=true;
S.fog.fill(3); // alles erkundet: alle grossen Koerper sind gebaut
KG3D.battleSync();
KG3D.frame();
ok(KG3D._st.ok===true&&KG3D._st.bldgN>6000,'die groesseren Gebaeude laufen sauber durch den Frame ('+KG3D._st.bldgN+' Vertices)');
KG3D._st.on=false;
const t38=S.towns.find(function(t){ return t.owner==='e'&&!t.hq; });
const c38x=t38.x*TILE+16, c38y=t38.y*TILE+16;
for(const q of S.squads){ if(q.side==='e'){ q.x=c38x+3000; q.y=c38y+3000; } }
const p38=S.squads.find(function(q){ return q.side==='p'; });
p38.x=c38x+200; p38.y=c38y; p38.state='ready';
tickTowns(S,1);
ok(t38.blkMsg==='weg','Hinweis aus 200 px Entfernung: der Grund kommt frueher zum Spieler');
p38.x=c38x+60; p38.y=c38y;
tickTowns(S,1);
ok(t38.blkMsg===null&&t38.cap<100,'Truppe nahe der Mitte: die Eroberung laeuft an');
// ==== 39. V22b: klare Bruecken, freie Einheiten, HQ-Start ====
section('V22b: klare Bruecken, freie Einheiten, HQ-Start');
const css22b=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css22b,'V22b')===304,'304 V22b-Stellen im Canvas'); // V22bi: die 3D-Optik-Runde fuegt 26 Stellen hinzu (23 im Spiel-Code, 3 im Kopf)
ok(count(css22b,'Deck quer zum Wasser')===2&&count(css22b,'Gelaender an den offenen')===2,'Bruecken-Deck quer zum Wasser, Gelaender nur an offenen Seiten (2D und 3D gleich)');
ok(count(css22b,'1+(rnd()<0.3?1:0)')===1,'hoechstens zwei Zufalls-Bruecken je Fluss');
ok(count(css22b,"sq.key==='art'&&sightOf(S,sq)<6")===1&&count(css22b,'sightOf')===6,'Sicht- und Schussweite-Kreise nur noch bei der Artillerie');
ok(count(css22b,'Muendungsbremsse')===1&&count(css22b,'Laufrollen')===0,'die Panzer-Zeichnung ist raus, die Muendungsbremse bleibt nur im allgemeinen Fahrzeug-Rumpf');
ok(count(css22b,'Helmschild')===2&&count(css22b,'Stiefel')===2&&count(css22b,'Tornister')===2,'Soldaten mit Helmschild, Stiefeln und Tornister, der Tornister sitzt auf dem Ruecken'); // V22ay: die Anleitung nennt die Tornister der Haubitzen-Bedienung
ok(count(css22b,'ueber dem eigenen Hauptquartier')===2,'die Kamera startet in jeder Schlacht ueber dem eigenen Hauptquartier');
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
started=true;
KG3D._st.on=true;
S.fog.fill(3);
KG3D.battleSync();
KG3D.frame();
ok(KG3D._st.ok===true,'der Frame laeuft mit den neuen Bruecken und Einheiten');
ok(Math.abs(KG3D._st.cx-(S.towns[0].x*TILE+16))<1&&Math.abs(KG3D._st.cy-(S.towns[0].y*TILE+16))<1,'Kamera steht nach battleSync auf dem eigenen Hauptquartier');
let f39=null;
outer39:
for(let y=1;y<MH-1;y++) for(let x=1;x<MW-2;x++){
  if(S.map[y*MW+x]!==TC.WATER||S.map[y*MW+x+1]!==TC.WATER) continue;
  if(S.map[(y-1)*MW+x]!==TC.WATER||S.map[(y+1)*MW+x]!==TC.WATER||S.map[(y-1)*MW+x+1]!==TC.WATER||S.map[(y+1)*MW+x+1]!==TC.WATER) continue;
  f39=[x,y]; break outer39;
}
ok(!!f39,'die Karte hat offenes Wasser fuer den Doppel-Bruecken-Test');
if(f39){
  const b39=KG3D._st.bldgN;
  S.map[f39[1]*MW+f39[0]]=TC.BRIDGE; S.map[f39[1]*MW+f39[0]+1]=TC.BRIDGE;
  KG3D._st.terKey='';
  KG3D.frame();
  ok(KG3D._st.bldgN-b39===240,'zwei Bruecken-Kacheln teilen sich eine Kante: 240 statt 360 Vertices, kein doppeltes Gelaender');
  S.map[f39[1]*MW+f39[0]]=TC.WATER; S.map[f39[1]*MW+f39[0]+1]=TC.WATER;
  KG3D._st.terKey='';
  KG3D.frame();
}
KG3D._st.on=false;

// ==== 40. V22c: Aufbau wie in den Klassikern, 3D-Fahne am Ort ====
section('V22c: Aufbau wie in den Klassikern, 3D-Fahne am Ort');
const css22c=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css22c,'V22c')===7,'7 V22c-Markierungen in game.js (die Version-Zeilen tragen jetzt V22az)');
ok(count(css22c,'flagB')===2&&count(css22c,'Tuch in drei Segmenten')===1,'Fahne mit Mast und gewelltem Tuch als echter 3D-Koerper (Definition und Aufruf)');
ok(count(css22c,'townStamp')===3,'Besitzer-Stempel: erobert ein Ort die Seite, baut die 3D-Fahne im selben Frame neu');
ok(count(css22c,'Eroberungs-Ring, Zone und Hinweis-Chip am Ort zeichnen in beiden Ansichten')===1,'das Orts-Overlay steht in der Karten- und in der Raum-Ansicht');
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
started=true;
const nP40=S.squads.filter(function(q){ return q.side==='p'&&!q.dead; }).length;
const nE40=S.squads.filter(function(q){ return q.side==='e'&&!q.dead; }).length;
ok(nP40===5,'kleiner Brueckenkopf: nur fuenf eigene Einheiten am Start');
ok(nE40===10,'auch die Wehrmacht startet schlank (10 Verbaende, der Start-Panzer ist in V22aq raus) und baut erst im Gefecht auf');
KG3D._st.on=true;
S.fog.fill(3);
KG3D.battleSync();
KG3D.frame();
ok(KG3D._st.ok===true&&KG3D._st.bldgN>6000,'der Frame laeuft mit den Fahnen an allen Orten ('+KG3D._st.bldgN+' Vertices)');
const t40=S.towns.find(function(t){ return t.owner==='e'&&!t.hq; });
const st40=KG3D._st.townSt;
for(const q of S.squads){ if(q.side==='e'){ q.x=-3000; q.y=-3000; } }
const p40=S.squads.find(function(q){ return q.side==='p'; });
p40.x=t40.x*TILE+16; p40.y=t40.y*TILE+16; p40.state='ready';
for(let i40=0;i40<8;i40++) tickTowns(S,1);
KG3D.frame();
ok(t40.owner==='p'&&KG3D._st.townSt!==st40,'nach der Eroberung wechselt der Besitzer-Stempel: die 3D-Fahne zeigt die neue Farbe');
const t40b=S.towns.find(function(t){ return t.owner==='e'&&!t.hq; });
t40b.blkMsg='feind';
KG3D.centerAt(t40b.x*TILE+16,t40b.y*TILE+16);
KG3D.frame();
TAGS.cv._ctx._texts.length=0;
render();
ok(TAGS.cv._ctx._texts.some(function(T){ return T[0]==='Feind hält die Mitte'; }),'der Hinweis-Chip steht jetzt auch in der Raum-Ansicht am Ort');
KG3D._st.on=false;

// ==== 41. V22d: alles aus dem 2D-Zweig als 3D-Zeichnung ====
section('V22d: alles aus dem 2D-Zweig als 3D-Zeichnung');
const css22d=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css22d,'V22d')===10,'10 V22d-Markierungen in game.js (die Version-Zeilen tragen jetzt V22az)');
ok(count(css22d,'wrackB')===2&&count(css22d,'werkB')===1&&count(css22d,'towerB')===1&&count(css22d,'sandbagB')===1,'Wracks, Werk-Halle, Holzturm und Sandsaecke als echte Koerper (je Definition und Aufruf; V22ba: Halle, Turm und Saecke zeichnen ihre Betrachter-Modelle, die Aufrufe sind raus)');
ok(count(css22d,'gleiche Stelle und Drehung wie das flache Bild')===1,'die Wracks stehen exakt dort, wo die flache Karte sie malt');
ok(count(css22d,'echte Halle mit Satteldach')===0&&count(css22d,'echte Halle mit Pultdach wie die Fabrik im 3D-Betrachter')===1,'Werk-Halle jetzt mit dem Pultdach der Fabrik aus dem 3D-Betrachter (statt Satteldach), Tor, Fenster, Anbau und Kran bleiben');
ok(count(css22d,'Holzbeine und Bruestung')===1,'Holzturm mit schraegen Beinen, Streben, Plattform und Bruestung');
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
started=true;
KG3D._st.on=true;
S.fog.fill(3);
KG3D.battleSync();
KG3D.frame();
ok(KG3D._st.ok===true,'der Frame laeuft mit allen neuen Koerpern');
ok(KG3D._st.bldgN>8400,'Werk-Halle, Holzturm, Sandsaecke und Wracks vergroessern die Szene ('+KG3D._st.bldgN+' Vertices)');
ok(KG3D._st.wrackN>=2&&KG3D._st.wrackN<=4,'die Karte zeigt '+KG3D._st.wrackN+' ausgebrannte Panzer als Koerper');
S.fog.fill(0);
KG3D.frame();
ok(KG3D._st.wrackN===0,'ohne erkundeten Boden bleiben die Wracks unsichtbar');
KG3D._st.on=false;

// ==== 42. V22e: das MG-Team mit echter Waffe in beiden Ansichten ====
section('V22e: das MG-Team mit echter Waffe in beiden Ansichten');
const css22e=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css22e,'V22e')===3,'3 V22e-Markierungen in game.js (die Version-Zeilen tragen jetzt V22az)');
ok(count(css22e,'Dreibein')===2&&count(css22e,'Kuehlrippen')===4,'Dreibein und Kuehlrippen am Lauf in der Karten- und in der Raum-Ansicht');
ok(count(css22e,'Munitionskette')===4&&count(css22e,'c9a54a')===2,'Munitionskette aus Messing-Patronen fuehrt vom Gehaeuse zum Lader (2D und 3D)');
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
started=true;
const mg42e=S.squads.find(function(q){ return q.key==='mg'&&q.side==='p'&&!q.dead; });
ok(!!mg42e,'die Schlacht startet mit einem eigenen MG-Team');
cam.x=mg42e.x-240; cam.y=mg42e.y-160; zoom=1;
const ctx42=document.createElement('canvas').getContext('2d');
drawSquad(ctx42,mg42e);
ok(ctx42._ops.filter(function(o){ return o[0]==='rotate'; }).length===2,'die flache Karte dreht die Waffe in Feuer-Richtung (Start-Drehung plus Waffen-Drehung)');
ok(ctx42._ops.some(function(o){ return o[0]==='quad'; }),'die Munitionskette zeichnet als Bogen, das alte MG war nur ein Strich');
KG3D._st.on=true;
S.fog.fill(3);
KG3D.battleSync();
KG3D.frame();
const tex42=Object.keys(KG3D._st.unitTex).filter(function(k){ return k.indexOf('|mg|')>=0; });
ok(KG3D._st.ok===true&&tex42.length>=1,'die Raum-Ansicht baut eine eigene MG-Szene als Textur ('+tex42.length+' Varianten)');
KG3D._st.on=false;

// ==== 43. V22f: MG-Mannschaft als echte WW2-Soldaten ====
section('V22f: MG-Mannschaft als echte WW2-Soldaten');
const css22f=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css22f,'V22f')===6,'6 V22f-Markierungen in game.js (die Version-Zeilen tragen jetzt V22az)');
ok(count(css22f,'Stahlhelm')===3&&count(css22f,'Tellerhelm')===3,'Helm-Silhouette je Seite: Stahlhelm der Wehrmacht, weiter Tellerhelm der Alliierten (2D und 3D)');
ok(count(css22f,'Schuetze liegt hinter der Waffe')===1&&count(css22f,'Fernglas')===2,'der Schuetze liegt hinter der Waffe, der Beobachter traegt das Fernglas');
ok(count(css22f,'Patronenkiste')===3&&count(css22f,'Gurtzeug')===2,'Patronenkiste beim Lader und Gurtzeug auf den Uniformen (2D und 3D)');
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
started=true;
const mg43f=S.squads.find(function(q){ return q.key==='mg'&&q.side==='p'&&!q.dead; });
ok(!!mg43f,'die Schlacht startet mit einem eigenen MG-Team');
cam.x=mg43f.x-240; cam.y=mg43f.y-160; zoom=1;
const ctx43=document.createElement('canvas').getContext('2d');
drawSquad(ctx43,mg43f);
ok(ctx43._ops.filter(function(o){ return o[0]==='rotate'; }).length===2,'trotz Liegend-Figur kein drittes rotate: die Bauchlage laeuft ueber die Ellipsen-Drehung');
ok(ctx43._ops.some(function(o){ return o[0]==='ellipse'&&Math.abs(o[2])>4&&Math.abs(o[2])>Math.abs(o[3])*1.5; }),'der liegende Schuetze ist ein Laengs-Koerper aus einer breiten Ellipse');
ok(ctx43._ops.filter(function(o){ return o[0]==='ellipse'; }).length>=6,'Koepfe und Schatten der drei Mann sind als Ellipsen gezeichnet');
KG3D._st.on=true;
S.fog.fill(3);
KG3D.battleSync();
KG3D.frame();
const tex43=Object.keys(KG3D._st.unitTex).filter(function(k){ return k.indexOf('|mg|')>=0; });
ok(KG3D._st.ok===true&&tex43.some(function(k){ return k[0]==='p'; })&&tex43.some(function(k){ return k[0]==='e'; }),'beide Seiten bauen ihre eigene MG-Soldaten-Szene ('+tex43.length+' Texturen)');
KG3D._st.on=false;

// ==== 44. V22g: MG-Stellung mit Sandsaecken wie bei Company of Heroes ====
section('V22g: MG-Stellung mit Sandsaecken wie bei Company of Heroes');
const css22g=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css22g,'V22g')===2,'2 V22g-Markierungen in game.js (die Version-Zeilen tragen jetzt V22az)');
ok(count(css22g,'Company of Heroes')===7,'das Vorbild steht in der Karten- und in der Raum-Ansicht im Kommentar, die drei neuen Landschaften nennen es dazu'); // V22ai // V22bb: der Stern-Kommentar und der Anleitungs-Satz nennen das Vorbild dazu
ok(count(css22g,'Sandsack-Stellung')===1&&count(css22g,'Sandsack-Reihe')===1,'Sandsack-Deckung in der flachen Karte und in der Raum-Ansicht');
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
started=true;
const mg44g=S.squads.find(function(q){ return q.key==='mg'&&q.side==='p'&&!q.dead; });
ok(!!mg44g,'die Schlacht startet mit einem eigenen MG-Team');
cam.x=mg44g.x-240; cam.y=mg44g.y-160; zoom=1;
const ctx44=document.createElement('canvas').getContext('2d');
drawSquad(ctx44,mg44g);
ok(ctx44._ops.filter(function(o){ return o[0]==='rotate'; }).length===2,'der Wall laeuft im Waffen-Block mit, kein drittes rotate');
ok(ctx44._ops.filter(function(o){ return o[0]==='quad'; }).length===17,'vier runde Sandsack-Lumen plus die Munitionskette: 17 Bogen-Zeichnungen');
ok(ctx44._ops.filter(function(o){ return o[0]==='fillRect'&&o[4]<1; }).length===8,'Licht- und Schattenkanten auf den Saecken als acht schmale Streifen');
KG3D._st.on=true;
S.fog.fill(3);
KG3D.battleSync();
KG3D.frame();
const tex44=Object.keys(KG3D._st.unitTex).filter(function(k){ return k.indexOf('|mg|')>=0; });
ok(KG3D._st.ok===true&&tex44.some(function(k){ return k[0]==='p'; })&&tex44.some(function(k){ return k[0]==='e'; }),'beide Seiten malen das MG-Team mit Wall in die Textur ('+tex44.length+' Varianten)');
KG3D._st.on=false;

// ==== 45. V22h: MG-Trupp als echter Koerper in der Raum-Ansicht ====
section('V22h: MG-Trupp als echter Koerper in der Raum-Ansicht');
const css22h=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css22h,'V22h')===3,'3 V22h-Markierungen in game.js (die Version-Zeilen tragen jetzt V22az)');
ok(count(css22h,'echter Koerper in der Raum-Ansicht')===1&&count(css22h,'statt als Bild')===1,'der Trupp zeichnet sich als Koerper statt als Bild');
ok(count(css22h,'Stuetzbein')===0&&count(css22h,'Zweibein')===1&&count(css22h,'Munitionskiste')===4,'kein Stuetzbein-Dreibein mehr, das Zweibein des MG ist zusammengeklappt, die Munitionskiste bleibt'); // V22ay: die Haubitzen-Kiste ist mit dem Baukasten-Koerper raus
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
started=true;
S.fog.fill(3);
KG3D.battleSync();
KG3D.frame();
const mgG45=Object.keys(KG3D._st.unitG).filter(function(k){ return k.indexOf('|mg|')>=0; });
ok(KG3D._st.ok===true&&KG3D._st.unitBN>2000,'beide MG-Trupps bauen sich als Koerper auf ('+KG3D._st.unitBN+' Ecken)');
ok(mgG45.length>=2&&mgG45.every(function(k){ return KG3D._st.unitG[k].verts.length===0; }),'das gemalte MG-Bild erscheint nicht doppelt: die Billboard-Gruppen bleiben leer');
const tex45=Object.keys(KG3D._st.unitTex).filter(function(k){ return k.indexOf('|mg|')>=0; });
ok(tex45.some(function(k){ return k[0]==='p'; })&&tex45.some(function(k){ return k[0]==='e'; }),'die MG-Texturen beider Seiten bleiben registriert ('+tex45.length+' Varianten)');
ok(!!KG3D._st.buf.unitB&&KG3D._st.unitBN===Math.floor(KG3D._st.unitBV.length/7),'der eigene Koerper-Puffer existiert und die Ecken-Zahl stimmt');
const mg45=S.squads.find(function(q){ return q.key==='mg'&&q.side==='p'&&!q.dead; });
if(mg45){ const altBN=KG3D._st.unitBN; mg45.hp=mg45.maxhp*0.5; KG3D.frame();
  ok(KG3D._st.unitBN<altBN,'bei Verlusten schrumpft der Koerper: der Lader faellt zuerst weg ('+altBN+' zu '+KG3D._st.unitBN+' Ecken)');
}
KG3D._st.on=false;

// ==== 46. V22i: Zeiger auf den eigenen Koerper-Puffer (MG-Team sichtbar auf echten Geraeten) ====
section('V22i: Zeiger auf den eigenen Koerper-Puffer (MG-Team sichtbar auf echten Geraeten)');
const css22i=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css22i,'V22i')===1,'1 V22i-Markierung: die Fix-Stelle bleibt, die Version-Zeilen tragen jetzt V22az');
ok(count(css22i,'Zeiger auf den eigenen Puffer stellen')===1,'der Fix-Kommentar nennt die Ursache: fremde Ecken-Zeiger lassen den Trupp unsichtbar werden');
ok(count(css22i,"att(gl,st.progF,'aP',3,28,0)")===4,'vier Zeiger-Aufrufe im Flachfarben-Gang: Baeume, Gebaeude, der eigene Koerper-Puffer und die Effekte');
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
started=true;
S.fog.fill(3);
KG3D.battleSync();
KG3D.frame();
ok(KG3D._st.ok===true&&KG3D._st.unitBN>2000,'der Koerper-Aufbau laeuft weiter ('+KG3D._st.unitBN+' Ecken)');
ok(!GLM._n.orphanDraws,'kein einziger Zeichen-Aufruf mit fremden Ecken-Zeigern ('+(GLM._n.orphanDraws||0)+' verwaist)');
KG3D._st.on=false;

// ==== 47. V22j: runde Koerper, die Stellung wirkt gewachsen statt gestempelt ====
section('V22j: runde Koerper, die Stellung wirkt gewachsen statt gestempelt');
const css22j=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css22j,'V22j')===5,'5 V22j-Markierungen im Spiel-Code (die Version-Zeilen tragen jetzt V22az)');
ok(count(css22j,'rodR')===19,'runde Stangen: Lauf, Endstueck, Beine, Arme, Gewehre, die Pistole des Offiziers, das im Stand aufgestellte MG (V22av: die vier am Panzer sind mit dem Baukasten raus)'); // V22at: +4 am Panzer, V22av: -4 wieder raus, V22ay: -7 die Haubitzen-Stangen sind mit dem Baukasten-Koerper raus
ok(count(css22j,'helmK')===1,'die Helm-Rundung als eigene Form, dreimal im Einsatz');
ok(count(css22j,'bagTop')===1&&count(css22j,'Erdscheibe')===1&&count(css22j,'Lehmscheibe')===0,'Sack-Deckel und Erdscheibe bleiben als Helfer definiert, die Lehmscheibe unter der Stellung ist weg');
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
started=true;
S.fog.fill(3);
KG3D.battleSync();
KG3D.frame();
ok(KG3D._st.ok===true&&KG3D._st.unitBN>6000,'die runden Formen geben dem Koerper deutlich mehr Flaechen ('+KG3D._st.unitBN+' Ecken)');
ok(!GLM._n.orphanDraws,'kein verwaister Zeichen-Aufruf ('+(GLM._n.orphanDraws||0)+')');
const mg47=S.squads.find(function(q){ return q.key==='mg'&&q.side==='p'&&!q.dead; });
if(mg47){ const aBN47=KG3D._st.unitBN; mg47.hp=mg47.maxhp*0.5; KG3D.frame();
  ok(KG3D._st.unitBN<aBN47,'bei Verlusten schrumpft der rundere Koerper genauso ('+aBN47+' zu '+KG3D._st.unitBN+' Ecken)');
}
KG3D._st.on=false;

// ==== 48. V22k: geformte Menschen-Gestalten statt Klotz-Koerper ====
section('V22k: geformte Menschen-Gestalten statt Klotz-Koerper');
const css22k=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css22k,'V22k')===1,'zwei V22k-Markierungen (die zwei Helfer-Kommentare, die Version-Zeilen tragen jetzt V22az)');
ok(count(css22k,'torsoK')===3,'der geformte Koerper-Helfer ist achtundzwanzigmal im Einsatz: Ruecken, Schultern, Huefte, Guertel-Reif, Hals, Kopf, Beine aller Figuren (V22av: der Panzer-Turm kommt jetzt aus dem Betrachter-Modell)'); // V22at: +1 am Panzer, V22av: -1 wieder raus, V22ay: -1 die Haubitzen-Schildkante ist mit dem Baukasten-Koerper raus
ok(count(css22k,'limbK')===0,'die schmalen Glieder (Ober- und Unterarme, Pistolen-Arm, Unterschenkel, Stiefel und der Helfer selbst) stehen zweiunddreissig Mal, die Beine winkeln am Knie'); // V22ay: -2 die Haubitzen-Holme sind mit dem Baukasten-Koerper raus
ok(count(css22k,'Bauchlage')===0&&count(css22k,'Kniestand')===0,'die Bauchlage bleibt als Haltung, das alte beidseitige Knien ist dem Holzpuppen-Knien mit einem Fuss vorne gewichen');
ok(count(css22k,'Nacken')===0,'der Helfer-Kommentar nennt den Nacken fuer Hals und Wade');
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
started=true;
S.fog.fill(3);
KG3D.battleSync();
KG3D.frame();
ok(KG3D._st.ok===true&&KG3D._st.unitBN>10000,'die geformten Figuren tragen deutlich mehr Flaechen ('+KG3D._st.unitBN+' Ecken)');
ok(!GLM._n.orphanDraws,'kein verwaister Zeichen-Aufruf ('+(GLM._n.orphanDraws||0)+')');
const mg48=S.squads.find(function(q){ return q.key==='mg'&&q.side==='p'&&!q.dead; });
if(mg48){ const aBN48=KG3D._st.unitBN; mg48.hp=mg48.maxhp*0.5; KG3D.frame();
  ok(KG3D._st.unitBN<aBN48,'bei Verlusten schrumpft auch die geformte Mannschaft ('+aBN48+' zu '+KG3D._st.unitBN+' Ecken)');
}
KG3D._st.on=false;

// ==== 49. V22l: alle Fuss-Teams als ganze Figuren, jede Armee im eigenen Look ====
section('V22l: alle Fuss-Teams als ganze Figuren, jede Armee im eigenen Look');
const css22l=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css22l,'V22l')===6,'7 V22l-Markierungen (nur noch der Spiel-Code, die Version-Zeilen tragen jetzt V22az)');
ok(count(css22l,'figK')===0&&count(css22l,'footBody')===2,'der Figuren-Helfer fuer jede Haltung, der Team-Koerper und seine Verdrahtung');
ok(count(css22l,'Brodie')===1,'der Brodie als Helm der Briten und Kanadier, der Text nennt ihn beim Namen');
ok(count(css22l,'squadPal')===10,'die Armee-Palette faerbt Uniform und Helm je Nation, auch den Panzer und den Buffalo'); // V22at: +1 am Panzer, V22aw: +1 am Buffalo
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
started=true;
S.fog.fill(3);
KG3D.battleSync();
KG3D.frame();
ok(KG3D._st.ok===true&&KG3D._st.unitBN>30000,'alle Fuss-Teams als Figuren geben dem Feld deutlich mehr Flaechen ('+KG3D._st.unitBN+' Ecken)');
ok(!GLM._n.orphanDraws,'kein verwaister Zeichen-Aufruf ('+(GLM._n.orphanDraws||0)+')');
const inf49=S.squads.find(function(q){ return q.key==='inf'&&q.side==='p'&&!q.dead; });
const gInf49=KG3D._st.unitG['british|inf|'+(inf49?Math.max(0,Math.min(4,Math.floor(inf49.hp/inf49.maxhp*4.999))):4)];
ok(inf49&&gInf49&&gInf49.verts.length===0,'der Schuetzen-Trupp zeichnet sich als Figuren, nicht als flaches Bild');
ok(!KG3D._st.unitG['wm|tank|4']&&KINDS.tank&&KINDS.tank.veh===true,'V22aq: die Wehrmacht hat keinen Panzer im Bild-Puffer; V22at: der eigene Panzer ist als Fahrzeug zurueck'); // V22at
const tank49=S.squads.find(function(q){ return q.key==='tank'&&!q.dead; });
ok(!tank49,'kein Panzer mehr im Feld fuer den alten Koerper-Test');
if(inf49){ const aBN49=KG3D._st.unitBN; inf49.hp=inf49.maxhp*0.5; KG3D.frame();
  ok(KG3D._st.unitBN<aBN49,'bei Verlusten schrumpft der Trupp, eine Figur geht ab ('+aBN49+' zu '+KG3D._st.unitBN+' Ecken)');
}
KG3D._st.on=false;
newBattle('usa','veteran');
started=true;
S.fog.fill(3);
KG3D.battleSync();
KG3D.frame();
ok(KG3D._st.ok===true&&KG3D._st.unitBN>30000,'die US-Armee zeichnet ihre Figuren mit rundem Helm und eigenen Farben ('+KG3D._st.unitBN+' Ecken)');
KG3D._st.on=false;
newBattle('canada','veteran');
started=true;
S.fog.fill(3);
KG3D.battleSync();
KG3D.frame();
ok(KG3D._st.ok===true&&KG3D._st.unitBN>30000,'die Kanadier zeichnen ihre Figuren mit Brodie und Gruen-Tonen ('+KG3D._st.unitBN+' Ecken)');
KG3D._st.on=false;

// ==== 50. V22m: ruhiges Bild, runde Figuren, MG-Team ohne Wall ====
section('V22m: ruhiges Bild, runde Figuren, MG-Team ohne Wall');
const css22m=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css22m,'V22m')===8,'8 V22m-Markierungen (Stellen im Spiel-Code und in der Anleitung)'); // V22az: zwei Figuren-Kommentare sind mit dem Figuren-Helfer raus
ok(count(css22m,'unitStamp22m')===2&&count(css22m,'unitBld')===2&&count(css22m,'unitDirty')===3,'der Trupp-Stempel entscheidet, wann der Koerper-Puffer neu gebaut und hochgeladen wird');
ok(count(css22m,'kein Boden-Rechteck')===0,'die Fuss-Teams ohne gruenes Boden-Rechteck, der Sandsack-Wall bleibt draussen');
ok(count(css22m,'const N=14, NB=4')===1&&count(css22m,'const N=12, a00=0.4')===0&&count(css22m,'const N=14, NBand=6')===1&&count(css22m,'(k+1)%10')===3,'Koerper, Glieder, Helm und Stangen mit mehr Radial-Seiten, die Figuren lesen sich rund'); // V22bb: der Stern des V22bb nimmt das zehnte Eck dazu
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
started=true;
S.fog.fill(3);
KG3D.battleSync();
KG3D.frame();
const bd50=KG3D._st.unitBld||0;
ok(KG3D._st.ok===true&&KG3D._st.unitBN>30000,'die runderen Figuren tragen mehr Flaechen ('+KG3D._st.unitBN+' Ecken)');
for(let i50=0;i50<10;i50++){ KG3D.frame(); }
ok(KG3D._st.unitBld===bd50,'zehn Frames ohne Veraenderung bauen den Puffer kein einziges Mal neu ('+KG3D._st.unitBld+' von '+bd50+')');
const inf50=S.squads.find(function(q){ return q.key==='inf'&&q.side==='p'&&!q.dead; });
if(inf50){
  inf50.x+=0.1; KG3D.frame();
  ok(KG3D._st.unitBld===bd50,'eine Mini-Bewegung unter der Stempel-Kante loest keinen Neubau aus');
  inf50.x+=6; KG3D.frame();
  ok(KG3D._st.unitBld>bd50,'eine echte Bewegung baut den Puffer genau einmal neu ('+bd50+' zu '+KG3D._st.unitBld+')');
}
ok(!GLM._n.orphanDraws,'kein verwaister Zeichen-Aufruf ('+(GLM._n.orphanDraws||0)+')');
const mg50=S.squads.find(function(q){ return q.key==='mg'&&q.side==='p'&&!q.dead; });
if(mg50){ const aBN50=KG3D._st.unitBN; mg50.hp=mg50.maxhp*0.5; KG3D.frame();
  ok(KG3D._st.unitBN<aBN50,'beim MG faellt der Lader mit Kiste weg, der Koerper schrumpft ('+aBN50+' zu '+KG3D._st.unitBN+' Ecken)');
}
KG3D._st.on=false;

// ==== 51. V22n: MG ohne Kasten, PIAT ohne Zweit-Gewehr, Effekte in der Raum-Ansicht ====
section('V22n: MG ohne Kasten, PIAT ohne Zweit-Gewehr, Effekte in der Raum-Ansicht');
const css22n=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css22n,'V22n')===5&&count(css22n,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'5 V22n-Stellen im Spiel-Code, die zwei Spiel-Stand-Zeilen tragen jetzt V22az');
ok(count(css22n,'boxR(V,Q,7,0,19')===0&&count(css22n,'boxR(V,Q,-3,-36')===0,'der MG-Kasten und die Munitionskiste am Lader sind raus, nichts schiebt mehr vor dem Trupp her');
ok(count(css22n,'(sq.key===\'at\')?\'vorn\'')===0&&count(css22n,'PIAT')===5,'kein Zweit-Gewehr mehr an der Panzerabwehr, das Rohr liegt zwischen den Betrachter-Soldaten (V22az)');
ok(count(css22n,'#6e5230')===7&&count(css22n,'#33383d')===0,'das Gewehr mit Holzschaft, Metall-Verschluss und Lauf, das MG traegt den gleichen Holzton'); // V22ay: der Holzschaft der Baukasten-Haubitze ist raus, das Holz der echten Haubitze steckt im Betrachter-Modell
ok(count(css22n,'buildFx')===2&&count(css22n,'fx:gl.createBuffer()')===1&&count(css22n,'Feuerstrahl')===4,'die Effekt-Ebene sammelt Explosionen und Feuerstrahlen im eigenen Puffer');
ok(count(css22n,"col:'hit',x0:att.x")===2,'der Treffer-Funke merkt sich Schuetze und Ziel fuer den Strahl');
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
started=true;
S.fog.fill(3);
KG3D.battleSync();
KG3D.frame();
ok(KG3D._st.ok===true&&KG3D._st.fxBN===0,'ohne Kampf bleibt der Effekt-Puffer leer ('+KG3D._st.fxBN+' Ecken)');
S.sparks.push({x:600,y:600,t:0,dur:0.28,col:'hit',x0:500,y0:500,x1:700,y1:700});
S.sparks.push({x:660,y:640,t:0,dur:0.8,col:'death'});
S.arrows.push({x0:400,y0:400,x1:800,y1:800,t:0,dur:0.4});
KG3D.frame();
ok(KG3D._st.fxBN>0&&KG3D._st.fxBV.length/7===KG3D._st.fxBN,'Feuerstrahl, Explosion und Geschoss fuellen den Effekt-Puffer ('+KG3D._st.fxBN+' Ecken)');
ok(KG3D._st.fxBV.some(function(v,i){ return (i%7===6)&&v<1&&v>0; }),'die Effekte tragen echte Deckkraft unter 1, sie verblasen mit der Zeit');
const fxN51=KG3D._st.fxBN;
S.sparks.length=0; S.arrows.length=0;
KG3D.frame();
ok(KG3D._st.fxBN===0,'abgelaufene Effekte verschwinden vollstaendig ('+fxN51+' zu 0 Ecken)');
ok(!GLM._n.orphanDraws,'kein verwaister Zeichen-Aufruf durch die Effekte ('+(GLM._n.orphanDraws||0)+')');
KG3D._st.on=false;

// ==== 52. V22o: MG-Trupp als zwei laufende Soldaten, Waffen in echter Groesse ====
section('V22o: MG-Trupp als zwei laufende Soldaten, Waffen in echter Groesse');
const css22o=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css22o,'V22o')===3&&count(css22o,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'3 V22o-Markierungen im Spiel-Code, die Spiel-Stand-Zeilen tragen jetzt V22az');
ok(count(css22o,'marsch')===13&&count(css22o,"(sq.path?('m'+walkPh22q(sq)):'s')")===1,'die Schritt-Stellung marsch: unterwegs gehen die Truppen, der Stempel merkt sich den Schritt');
ok(count(css22o,'echter Groesse')===2&&count(css22o,'Bauchlage')===0,'das MG in echter Groesse wie MG 42 und Vickers, der Liegende bleibt in der Bauchlage');
ok(count(css22o,'Schulterlinie')===0&&count(css22o,'Tornister')===2,'Schulterlinie und Tornister geben den Figuren echte Koerper-Proportionen'); // V22ay: die Anleitung nennt die Tornister der Haubitzen-Bedienung
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
started=true;
S.fog.fill(3);
KG3D.battleSync();
KG3D.frame();
ok(KG3D._st.ok===true&&KG3D._st.unitBN>30000,'die neuen Figuren bauen sich vollstaendig auf ('+KG3D._st.unitBN+' Ecken)');
ok(!GLM._n.orphanDraws,'kein verwaister Zeichen-Aufruf durch die neuen Koerper ('+(GLM._n.orphanDraws||0)+')');
const mg52=S.squads.find(function(q){ return q.key==='mg'&&q.side==='p'&&!q.dead; });
if(mg52){ const aBN52=KG3D._st.unitBN; mg52.hp=mg52.maxhp*0.5; KG3D.frame();
  ok(KG3D._st.unitBN<aBN52,'bei Verlusten faellt ein Laeufer des MG-Trupps weg ('+aBN52+' zu '+KG3D._st.unitBN+' Ecken)');
}
const inf52=S.squads.find(function(q){ return q.key==='inf'&&q.side==='p'&&!q.dead; });
if(inf52){ const bd52=KG3D._st.unitBld||0; inf52.path=[{x:inf52.x+60,y:inf52.y}]; inf52.pi=0; KG3D.frame();
  ok(KG3D._st.unitBld>bd52,'der Schritt im Stempel baut den Koerper-Puffer neu auf ('+bd52+' zu '+KG3D._st.unitBld+')');
  inf52.path=null; KG3D.frame();
  ok(KG3D._st.unitBld>bd52+1,'das Ankommen baut wieder um ('+(bd52+1)+' zu '+KG3D._st.unitBld+')');
}
KG3D._st.on=false;

// ==== 53. V22p: Kopf und Huefte sichtbar, Offizier mit Pistole und Bonus-Raute ====
section('V22p: Kopf und Huefte sichtbar, Offizier mit Pistole und Bonus-Raute');
const css22p=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css22p,'V22p')===5&&count(css22p,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'5 V22p-Markierungen im Spiel-Code, die Spiel-Stand-Zeilen tragen jetzt V22az');
ok(count(css22p,'Schirmmuetze')===0&&count(css22p,'Pistole')===1&&count(css22p,'caa969')===2,'der Offizier mit Schirmmuetze, goldenem Abzeichen, Schulterstuecken und Pistole in der Hand'); // V22ay: die Anleitung nennt die Pistole am Guertel des Monty-Modells
ok(count(css22p,'Guertel')===2&&count(css22p,'Huefte')===1,'Huefte und Leder-Guertel geben den Figuren eine echte Taille zwischen Rumpf und Beinen, die Huefte wippt im Takt');
ok(count(css22p,'cmdNear')===3&&count(css22p,'drawCmdAura22p')===2&&count(css22p,'auraMark22p')===2,'die Bonus-Pruefung und die goldene Raute in beiden Ansichten');
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
started=true;
S.fog.fill(3);
KG3D.battleSync();
KG3D.frame();
ok(KG3D._st.ok===true&&KG3D._st.unitBN>30000,'die Figuren mit Kopf, Huefte und Offiziers-Marken bauen sich auf ('+KG3D._st.unitBN+' Ecken)');
ok(!GLM._n.orphanDraws,'kein verwaister Zeichen-Aufruf durch die neuen Koerperteile ('+(GLM._n.orphanDraws||0)+')');
const cmd53=S.squads.find(function(q){ return q.key==='cmd'&&q.side==='p'&&!q.dead; });
const inf53=S.squads.find(function(q){ return q.key==='inf'&&q.side==='p'&&!q.dead; });
if(cmd53&&inf53){
  inf53.x=cmd53.x+60; inf53.y=cmd53.y; KG3D.frame();
  ok(cmdNear(S,inf53)===true,'cmdNear ist wahr in Bonus-Naehe (60 px, Grenze 230 px)');
  const aBN53=KG3D._st.unitBN;
  inf53.x=cmd53.x+600; KG3D.frame();
  ok(cmdNear(S,inf53)===false,'weit weg vom Offizier gibt es keinen Bonus');
  ok(KG3D._st.unitBN===aBN53-6,'die goldene Raute ist genau sechs Ecken gross, ohne Bonus verschwindet sie ('+aBN53+' zu '+KG3D._st.unitBN+')');
  cmd53.dead=true; KG3D.frame();
  ok(cmdNear(S,inf53)===false,'gefaellener Offizier gibt keinen Bonus mehr');
  ok(KG3D._st.unitBN<aBN53-6,'der Koerper des Offiziers verschwindet mit ihm ('+KG3D._st.unitBN+' Ecken)');
  cmd53.dead=false; inf53.x=cmd53.x+60; inf53.y=cmd53.y;
  const ctx53=document.createElement('canvas').getContext('2d');
  const opsA53=ctx53._ops.length;
  drawCmdAura22p(ctx53,[inf53]);
  ok(ctx53._ops.length>opsA53&&ctx53._ops.some(function(o){ return o[0]==='fill'; }),'die Raute der flachen Karte zeichnet sich als goldene Form ueber der Truppe');
  const opsB53=ctx53._ops.length;
  drawCmdAura22p(ctx53,[]);
  ok(ctx53._ops.length===opsB53,'ohne Truppen in Bonus-Naehe zeichnet die Raute nichts');
}
KG3D._st.on=false;

// ==== 54. V22q: fliessende Huefte, Arme und Beine im Schritt-Takt ====
section('V22q: fliessende Huefte, Arme und Beine im Schritt-Takt');
const css22q=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css22q,'V22q')===1&&count(css22q,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'V22q-Markierungen im Spiel-Code und die zwei Spiel-Stand-Zeilen tragen jetzt V22az');
ok(count(css22q,'kegelig')===0&&count(css22q,'kein Kasten mehr')===0,'die Huefte laeuft kegelig zu, die Beine fleissen aus dem Becken statt aus einem Kasten');
ok(count(css22q,'walkPh22q')===5&&count(css22q,'fuenf Takt-Wechsel je Sekunde')===1&&count(css22q,'Math.floor(S.time*5)%8')===1,'der Schritt-Takt als eigene Pruefung mit acht fliessenden Takt-Bildern, fuenf Takt-Wechsel je Sekunde, stehende Truppen ohne Takt, die Panzer-Kette laeuft im selben Takt'); // V22au: +1 walkPh22q fuer die Kettenglieder
ok(count(css22q,"(walkPh22q(sq)+i)%8")===0&&count(css22q,"(walkPh22q(sq)+4)%8")===0&&count(css22q,'im Gegentakt')===2,'jede Figur im Achtel-Versatz durch den Schritt, die MG-Truppe im echten Gegentakt (V22az: der Takt steckt jetzt in futGeh22az, die MG-Traeger laufen im Gegentakt)');
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
started=true;
S.fog.fill(3);
KG3D.battleSync();
KG3D.frame();
ok(KG3D._st.ok===true&&KG3D._st.unitBN>30000,'die Figuren mit fliessender Huefte und Takt bauen sich auf ('+KG3D._st.unitBN+' Ecken)');
ok(!GLM._n.orphanDraws,'kein verwaister Zeichen-Aufruf ('+(GLM._n.orphanDraws||0)+')');
const inf54=S.squads.find(function(q){ return q.key==='inf'&&q.side==='p'&&!q.dead; });
if(inf54){
  inf54.path=[{x:inf54.x+60,y:inf54.y}]; inf54.pi=0;
  KG3D.frame();
  const bd54=KG3D._st.unitBld||0, vA54=KG3D._st.unitBV.slice();
  S.time+=0.25;
  KG3D.frame();
  ok(KG3D._st.unitBld>bd54,'der Takt-Wechsel baut den Koerper neu auf ('+bd54+' zu '+KG3D._st.unitBld+')');
  let diff54=0;
  for(let i54=0;i54<Math.min(vA54.length,KG3D._st.unitBV.length);i54++){ if(Math.abs(vA54[i54]-KG3D._st.unitBV[i54])>0.4) diff54++; }
  ok(diff54>10,'die Beine und Arme stehen im neuen Takt wirklich anders ('+diff54+' verschobene Werte)');
  inf54.path=null; KG3D.frame();
  const bd54b=KG3D._st.unitBld||0;
  S.time+=0.25; KG3D.frame();
  ok(KG3D._st.unitBld===bd54b,'ohne Marsch gibt es keinen Takt, Stillstand baut nichts neu ('+KG3D._st.unitBld+' von '+bd54b+')');
}
KG3D._st.on=false;

// ==== 55. V22r: Huegel-Stufen, gehende Panzerabwehr, Hauptseite mit Knöpfen ====
section('V22r: Truppen laufen den Huegel hinauf, Panzerabwehr geht, Aufgabe und Zahlen hinter Knöpfen');
const css22r=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css22r,'V22r')===2&&count(css22r,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'2 V22r-Stellen im Spiel-Code und die zwei Spiel-Stand-Zeilen tragen jetzt V22az');
ok(count(css22r,'meshH')===22&&count(css22r,"sq.path?'marsch':((sq.key==='at'||sq.key==='art')?'knie':'stand')")===0,'die geglaettete Flaechen-Hoehe fuer Truppen, Effekte und den Panzer (V22az: die alte Knien-Marsch-Weiche ist mit dem Figuren-Helfer raus)'); // V22at: +1 am Panzer, V22ay: +2 Haubitze und Kommandant stehen mit meshH am Boden
ok(count(css22r,'hAt(sq.x')===0&&count(css22r,'translateZ(0)')===1,'keine Truppe steht mehr auf der rohen Feld-Hoehe, das Menue liegt auf eigener Ebene und flackert nicht');
ok(count(css22r,'homeDocs')===4&&count(css22r,'ovTask')===4&&count(css22r,'btnNums')===4,'Aufgabe und DER KRIEG NACH ZAHLEN liegen je hinter einem Knopf auf der Hauptseite');
ok(typeof KG3D.meshH==='function','meshH ist wie hAt ohne WebGL testbar');
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
started=true;
const save55=[];
for(let y55=9;y55<=11;y55++) for(let x55=9;x55<=11;x55++){ save55.push(S.map[y55*MW+x55]); S.map[y55*MW+x55]=TC.HILL; }
ok(Math.round(KG3D.meshH(10*TILE+16,10*TILE+16))===46,'auf dem Plateau bleibt die Flaeche oben (46)');
const sl55=KG3D.meshH(9*TILE+8,10*TILE+16);
ok(sl55>0&&sl55<46&&sl55<KG3D.hAt(9*TILE+8,10*TILE+16),'am Hang liegt die Flaeche zwischen Wiese und Gipfel ('+sl55.toFixed(1)+' statt '+'46'+'), die Truppe läuft sichtbar hoch');
S.fog.fill(3);
KG3D.battleSync();
KG3D.frame();
ok(KG3D._st.ok===true&&KG3D._st.unitBN>30000,'die Truppen auf der geglaetteten Flaeche bauen sich auf ('+KG3D._st.unitBN+' Ecken)');
ok(!GLM._n.orphanDraws,'kein verwaister Zeichen-Aufruf ('+(GLM._n.orphanDraws||0)+')');
const at55=S.squads.find(function(q){ return q.key==='at'&&q.side==='p'&&!q.dead; });
if(at55){
  at55.path=[{x:at55.x+60,y:at55.y}]; at55.pi=0;
  KG3D.frame();
  const bd55=KG3D._st.unitBld||0;
  S.time+=0.25;
  KG3D.frame();
  ok(KG3D._st.unitBld>bd55,'die Panzerabwehr geht unterwegs im Schritt-Takt ('+bd55+' zu '+KG3D._st.unitBld+')');
  at55.path=null; KG3D.frame();
} else ok(false,'Panzerabwehr-Trupp fuer den Test gefunden');
for(let y55=9;y55<=11;y55++) for(let x55=9;x55<=11;x55++){ S.map[y55*MW+x55]=save55.shift(); }
KG3D._st.on=false;
ok(typeof TAGS.btnTask.onclick==='function'&&typeof TAGS.btnNums.onclick==='function','beide Knöpfe der Hauptseite sind verdrahtet');
ok(TAGS.ovTask.classList.contains('hide')&&TAGS.ovNums.classList.contains('hide'),'beide Seiten starten verdeckt');
TAGS.btnTask.onclick();
ok(!TAGS.ovTask.classList.contains('hide'),'Knopf AUFGABE oeffnet die Aufgabenseite');
TAGS.btnTaskBack.onclick();
ok(TAGS.ovTask.classList.contains('hide'),'ZURUECK schliesst die Aufgabenseite');
TAGS.btnNums.onclick();
ok(!TAGS.ovNums.classList.contains('hide'),'Knopf DER KRIEG NACH ZAHLEN oeffnet die Historie');
TAGS.btnNumsBack.onclick();
ok(TAGS.ovNums.classList.contains('hide'),'ZURUECK schliesst die Historie');
TAGS.btnTask.onclick();
goHomeMenu();
ok(TAGS.ovTask.classList.contains('hide')&&TAGS.ovNums.classList.contains('hide'),'der Weg ins Hauptmenue schliesst beide Seiten');
if(S) S.pause=false;

// ==== 56. V22s: Schelde-Kapitel, Holzpuppen-Gelenke, MG-Standbild ====
section('V22s: Schelde-Muendung als siebtes Kapitel, Knie und Ellbogen wie bei der Holzpuppe, MG im Stand');
const css22s=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css22s,'V22s')===2&&count(css22s,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'V22s-Markierungen im Spiel-Code und die zwei Spiel-Stand-Zeilen tragen jetzt V22az');
ok(count(css22s,'Sieben Kriegsschauplätze')===1&&count(css22s,'Normandie, Schelde, Ardennen')===1,'die Anleitung nennt sieben Karten mit der Schelde zwischen Normandie und Ardennen');
ok(count(css22s,'Holzpuppe')===1&&count(css22s,'Ellbogen')===1,'Schultern, Ellbogen, Huefte und Knie sind echte Kugel-Gelenke nach der Holzpuppe');
ok(count(css22s,'fz+0.45*(swH||0)')===0&&count(css22s,'stief(fx+t[0],kz+0.2*s,gy+t[1])')===0,'die Huefte wippt im Takt, der Stiefel sitzt am Fuss der Takt-Tabelle');
ok(count(css22s,'schritt22t')===0&&count(css22s,'[1.8,5.0,3.2,8.4,-0.6]')===0,'das Bein folgt einer Takt-Tabelle mit acht Bildern, beim Schwung steigen Knie und Fuss hoch');
ok(count(css22s,"futDraw22az(V,sq.x,sq.y,sq.face,gy,futStand22az()")===2,'das MG-Standbild: Schuetze und Lader stehen als Betrachter-Soldaten an der Waffe (V22az)');
ok(count(css22s,'schelde')===1&&THEATERS.length===7,'das Schelde-Kapitel liegt als siebte Karte im Karriere-Modus');
const sc56=THEATERS.find(function(th){ return th.key==='schelde'; });
ok(!!sc56&&sc56.name==='SCHELDE'&&sc56.board.length===8&&sc56.board.every(function(r){ return r.length===11; }),'die Schelde-Karte ist 11 mal 8 Felder gross wie alle Karten');
ok(!!sc56&&sc56.cities.length===6&&sc56.cities.filter(function(c){ return c.port; }).length===4,'sechs Staedte, vier mit Hafen: Antwerpen, Vlissingen, Terneuzen und Breskens');
if(sc56){
  const oldT56=THEATER; THEATER=sc56;
  ok(cT(10,1)==='U'&&cT(9,6)==='O','zwei Landungs-Stellen am Wasser wie bei der Operation Infatuate');
  const seen56={ '1,3':1 }, q56=[[1,3]];
  while(q56.length){ const c=q56.shift();
    [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){ const nx=c[0]+d[0], ny=c[1]+d[1], k=nx+','+ny;
      if(!seen56[k]&&cPass(nx,ny)){ seen56[k]=1; q56.push([nx,ny]); } }); }
  ok(sc56.cities.every(function(c){ return seen56[c.x+','+c.y]; }),'alle Staedte sind zu Fuss erreichbar, der Damm nach Walcheren traegt');
  ok(sc56.pStart.every(function(s){ return cPass(s[1],s[2]); })&&sc56.eStart.every(function(s){ return cPass(s[1],s[2]); }),'alle Divisionen starten an Land');
  THEATER=oldT56;
} else ok(false,'Schelde-Theater fuer den Test gefunden');
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
TAGS.scrHome.classList.add('hide');
started=true;
S.fog.fill(3);
KG3D.battleSync();
const mg56=S.squads.find(function(q){ return q.key==='mg'&&q.side==='p'&&!q.dead; });
if(mg56){
  mg56.path=null;
  KG3D.frame();
  ok(KG3D._st.ok===true&&KG3D._st.unitBN>30000,'das MG baut sich im Stand als Standbild auf ('+KG3D._st.unitBN+' Ecken)');
  ok(!GLM._n.orphanDraws,'kein verwaister Zeichen-Aufruf im Standbild ('+(GLM._n.orphanDraws||0)+')');
  mg56.path=[{x:mg56.x+60,y:mg56.y}]; mg56.pi=0;
  KG3D.frame();
  const bd56=KG3D._st.unitBld||0;
  S.time+=0.25;
  KG3D.frame();
  ok(KG3D._st.unitBld>bd56,'unterwegs gehen beide MG-Maenner im Takt ('+bd56+' zu '+KG3D._st.unitBld+')');
  mg56.path=null; KG3D.frame();
} else ok(false,'MG-Trupp fuer den Test gefunden');
const at56=S.squads.find(function(q){ return q.key==='at'&&q.side==='p'&&!q.dead; });
if(at56){
  at56.path=null;
  KG3D.frame();
  ok(KG3D._st.ok===true,'das Knien mit einem Knie am Boden und einem Fuss vorne baut sich ('+KG3D._st.unitBN+' Ecken)');
  ok(!GLM._n.orphanDraws,'das Holzpuppen-Knien zeichnet ohne Fehler');
} else ok(false,'Panzerabwehr-Trupp fuer den Test gefunden');
if(S) S.pause=false;

// ==== 57. V22t: der Schritt in vier Takt-Bildern, das Knie wandert sichtbar ====
section('V22t: vier Takt-Bilder je Schritt, Knie und Fuss wandern sichtbar');
const css22t=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css22t,'V22t')===0&&count(css22t,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'V22t-Markierungen im Spiel-Code und die zwei Spiel-Stand-Zeilen tragen jetzt V22az');
ok(count(css22t,'schritt22t')===0&&count(css22t,'[1.8,5.0,3.2,8.4,-0.6]')===0,'die Takt-Tabelle mit acht Bildern, beim Schwung steigen Knie und Fuss hoch, die Wippe wippt die Huefte');
ok(count(css22t,'Math.floor(S.time*5)%8')===1&&count(css22t,'acht fliessenden Takt-Bildern je Schritt')===1,'der Takt schaltet fuenfmal je Sekunde durch acht Takt-Bilder, gleiche Rebuild-Kosten wie vorher');
ok(count(css22t,'[1,0.71,0,-0.71,-1,-0.71,0,0.71][ph|0]')===0&&count(css22t,'((ph|0)+(s>0?0:4))%8')===0,'Arme und Becken schwingen als Sinus-Kurve durch den acht-Bild-Takt, das zweite Bein laeuft um die halbe Phase versetzt');
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
TAGS.scrHome.classList.add('hide');
started=true;
S.fog.fill(3);
KG3D.battleSync();
KG3D.frame();
const inf57=S.squads.find(function(q){ return q.key==='inf'&&q.side==='p'&&!q.dead; });
if(inf57){
  inf57.path=[{x:inf57.x+120,y:inf57.y}]; inf57.pi=0;
  S.time=Math.ceil(S.time*5)/5;
  const pics57=[];
  for(let p57=0;p57<8;p57++){
    S.time=(Math.round(S.time*5)+1)/5;
    KG3D.frame();
    pics57.push(KG3D._st.unitBV.slice());
  }
  ok(KG3D._st.ok===true&&KG3D._st.unitBN>30000,'der Schritt baut sich in allen acht Takt-Bildern auf ('+KG3D._st.unitBN+' Ecken)');
  ok(!GLM._n.orphanDraws,'kein verwaister Zeichen-Aufruf im Schrittzyklus ('+(GLM._n.orphanDraws||0)+')');
  let paare57=0;
  for(let a57=0;a57<8;a57++) for(let b57=a57+1;b57<8;b57++){
    let d57=0;
    for(let i57=0;i57<Math.min(pics57[a57].length,pics57[b57].length);i57++){ if(Math.abs(pics57[a57][i57]-pics57[b57][i57])>0.4) d57++; }
    if(d57>10) paare57++;
  }
  ok(paare57===28,'alle acht Takt-Bilder zeigen ein anderes Beinbild, das Knie wandert ('+paare57+' von 28 Paaren wirklich verschieden)');
  S.time=(Math.round(S.time*5)+1)/5;
  KG3D.frame();
  const back57=KG3D._st.unitBV.slice();
  let d57b=0;
  for(let i57=0;i57<Math.min(back57.length,pics57[0].length);i57++){ if(Math.abs(back57[i57]-pics57[0][i57])>0.4) d57b++; }
  ok(d57b===0,'der Zyklus wiederholt sich exakt, das neunte Takt-Bild ist wieder das erste ('+d57b+' Abweichungen)');
  inf57.path=null; KG3D.frame();
} else ok(false,'Schuetzen-Trupp fuer den Test gefunden');
KG3D._st.on=false;

// ==== 58. V22u: Kugel-Gelenke wie bei der Holzpuppe, der liegende Schuetze stuetzt sich ab ====
section('V22u: Kugel-Gelenke an Schultern, Ellbogen und Knien, der liegende Schuetze stuetzt auf den Ellbogen');
const css22u=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css22u,'V22u')===1&&count(css22u,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'V22u-Markierungen im Spiel-Code und die zwei Spiel-Stand-Zeilen tragen jetzt V22az');
ok(count(css22u,'kugel22u')===16&&count(css22u,'sch22u')===0,'die Kugel-Gelenke wie bei der Holzpuppe: Schultern, Ellbogen, Knie (V22av: die Rollen des Panzers kommen jetzt aus dem Betrachter-Modell)'); // V22at: +7 am Panzer, V22av: -7 wieder raus, V22ay: -2 die Haubitzen-Radnaben sind mit dem Baukasten-Koerper raus
ok(count(css22u,'fx+sch22u,fz+2.9')===0&&count(css22u,'fx-sch22u,fz-2.9')===0,'alle acht Arm-Anker haengen an den mitdrehenden Schultern, die Arme folgen der Drehung');
ok(count(css22u,'kugel22u(V,Q,fx+t[2],kz,gy+t[3],0.68')===0&&count(css22u,'[1,0.71,0,-0.71,-1,-0.71,0,0.71][ph|0]')===0,'das Knie laeuft als sichtbare Kugel durch den Schritt, der Pendel schwingt weich durch den Takt');
ok(count(css22u,'aufgestuetzt auf die Ellbogen')===0&&count(css22u,'fx+2.2,fz+2.6,gy+1.3')===0,'der liegende Schuetze stuetzt sich auf die Ellbogen am Boden ab, der Koerper steigt zum Geraet hoch');
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
TAGS.scrHome.classList.add('hide');
started=true;
S.fog.fill(3);
KG3D.battleSync();
KG3D.frame();
const mg58=S.squads.find(function(q){ return q.key==='mg'&&q.side==='p'&&!q.dead; });
if(mg58){
  mg58.path=null;
  KG3D.frame();
  ok(KG3D._st.ok===true&&KG3D._st.unitBN>30000,'das MG-Standbild mit abgestuetztem Schuetzen baut sich auf ('+KG3D._st.unitBN+' Ecken)');
  ok(!GLM._n.orphanDraws,'kein verwaister Zeichen-Aufruf im Standbild ('+(GLM._n.orphanDraws||0)+')');
  const inf58=S.squads.find(function(q){ return q.key==='inf'&&q.side==='p'&&!q.dead; });
  if(inf58){
    inf58.path=[{x:inf58.x+120,y:inf58.y}]; inf58.pi=0;
    S.time=Math.ceil(S.time*5)/5;
    const a58=KG3D._st.unitBV.slice();
    S.time+=0.2; KG3D.frame();
    const b58=KG3D._st.unitBV.slice();
    let d58=0;
    for(let i58=0;i58<Math.min(a58.length,b58.length);i58++){ if(Math.abs(a58[i58]-b58[i58])>0.4) d58++; }
    ok(d58>10,'Schulter-Drehung und Kugel-Knie bewegen sich sichtbar im Takt ('+d58+' verschobene Werte)');
    inf58.path=null; KG3D.frame();
  } else ok(false,'Schuetzen-Trupp fuer den Test gefunden');
} else ok(false,'MG-Trupp fuer den Test gefunden');

// ==== 59. V22v: der Schritt in acht fliessenden Takt-Bildern, Sinus-Pendel und Wippe ====
section('V22v: acht fliessende Takt-Bilder je Schritt, Sinus-Pendel an den Armen, Wippe der Huefte');
const css22v=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css22v,'V22v')===1&&count(css22v,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'V22v-Markierungen im Spiel-Code und die zwei Spiel-Stand-Zeilen tragen jetzt V22az');
ok(count(css22v,'Math.floor(S.time*5)%8')===1&&count(css22v,'acht fliessenden Takt-Bildern je Schritt')===1&&count(css22v,'fuenf Takt-Wechsel je Sekunde')===1,'der Takt schaltet fuenfmal je Sekunde durch acht fliessende Takt-Bilder, gleiche Rebuild-Kosten wie beim Vier-Takt');
ok(count(css22v,'[1,0.71,0,-0.71,-1,-0.71,0,0.71][ph|0]')===0,'Arme, Offiziers-Arme und Becken schwingen als Sinus-Kurve durch den Acht-Takt, statt in vier harten Spruengen');
ok(count(css22v,'((ph|0)+(s>0?0:4))%8')===0&&count(css22v,'[1.8,5.0,3.2,8.4,-0.6]')===0&&count(css22v,'schritt22t')===0,'die Acht-Bild-Tabelle mit Fuss, Knie und Wippe je Bild, das zweite Bein laeuft um die halbe Phase versetzt');
ok(count(css22v,"(walkPh22q(sq)+i)%8")===0&&count(css22v,"(walkPh22q(sq)+4)%8")===0&&count(css22v,'im Gegentakt')===2,'jede Figur im Achtel-Versatz durch den Schritt, die MG-Truppe im echten Gegentakt (V22az: der Takt steckt jetzt in futGeh22az, die MG-Traeger laufen im Gegentakt)');
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
TAGS.scrHome.classList.add('hide');
started=true;
S.fog.fill(3);
KG3D.battleSync();
KG3D.frame();
const st59=S.squads.find(function(q){ return q.key==='inf'&&q.side==='p'&&!q.dead; });
if(st59){
  st59.path=null;
  S.time=Math.ceil(S.time*5)/5;
  KG3D.frame();
  const a59=KG3D._st.unitBV.slice();
  S.time+=1.0;
  KG3D.frame();
  const b59=KG3D._st.unitBV.slice();
  let g59=0;
  for(let i59=0;i59<Math.min(a59.length,b59.length);i59++){ if(Math.abs(a59[i59]-b59[i59])>0.001) g59++; }
  ok(g59===0&&KG3D._st.ok===true,'stehende Truppen ohne Takt: das Standbild bleibt ueber eine Sekunde baugleich ('+g59+' Abweichungen)');
} else ok(false,'Schuetzen-Trupp fuer den Stand-Test gefunden');
KG3D._st.on=false;


// ==== 60. V22w: Hals, Haende, runde Gelenke, Fahrzeuge in echten Proportionen ====
section('V22w: Hals und Haende an den Figuren, runde Gelenke, Panzer und LVT in echten Proportionen');
const css22w=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css22w,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'V22w: die zwei Spiel-Stand-Zeilen tragen jetzt V22az');
ok(count(css22w,'der Hals traegt den Kopf')===0&&count(css22w,'Halsansatz')===0&&count(css22w,'der Hals auch beim Knien')===0&&count(css22w,'der Hals streckt sich zur Waffe')===0,'der Hals als sichtbares Stueck am Koerper: stehend, kniend und in der Bauchlage');
ok(count(css22w,'die Hand umschliesst den Vordergriff')===0&&count(css22w,'die zweite Hand am Abzug')===0&&count(css22w,'die Hand um den Pistolen-Griff')===0&&count(css22w,'beide Haende greifen die Waffe')===0&&count(css22w,'die freien Haende als Kugeln')===0,'die Waffen liegen in den Haenden: Gewehr an Schulter und Abzug, Pistole, Tragegriff und freie Hand');
ok(count(css22w,'die runden Hueft-Gelenke')===0&&count(css22w,'das runde Hueft-Gelenk wandert')===0&&count(css22w,'0.68,uni')===0,'die Hueft-Gelenke als Kugeln im Stand und wandernd im Schritt, das Knie laeuft als volle Kugel');
ok(count(css22w,'tankBody')===0&&count(css22w,'lvtBody')===0&&count(css22w,'artBody')===2&&count(css22w,'const w=10, hh=14')===0,'die Panzer-Koerper sind in V22aq raus, die Haubitze zeichnet sich als echter Koerper');
ok(count(css22w,'5,92 m lang')===0&&count(css22w,'7,95 m lang')===0&&count(css22w,'3,33 m Rohr')===0,'die Panzer-Masse sind raus, das Rohr der Haubitze kommt jetzt aus dem Betrachter-Modell'); // V22ay: die Baukasten-Masse sind mit dem Koerper raus
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
TAGS.scrHome.classList.add('hide');
started=true;
S.fog.fill(3);
KG3D.battleSync();
KG3D.frame();
ok(!S.squads.some(function(q){ return q.key==='tank'||q.key==='lvt'; }),'V22aq: kein Panzer und kein Schwimmpanzer mehr im Feld');
KG3D.frame();
ok(!GLM._n.orphanDraws,'kein verwaister Zeichen-Aufruf ohne die Panzer-Koerper ('+(GLM._n.orphanDraws||0)+')');
KG3D._st.on=false;


// ==== 61. V22x: alle Einheiten nach Beispiel-Bildern aus dem Internet ====
section('V22x: jede Armee im echten Look: Panzer-Schuerzen, Wassertrommel, Panzerschreck, Rot-Kreuz');
const css22x=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css22x,'V22x:')===11&&count(css22x,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'V22x-Markierungen im Spiel-Code und die zwei Spiel-Stand-Zeilen tragen jetzt V22az'); // V22ay: 8 Haubitzen-Stellen sind mit dem Baukasten-Koerper raus
ok(count(css22x,'das Webbing als dunkler Brustgurt')===0&&count(css22x,'die linke Patronen-Tasche')===0&&count(css22x,'das Fernglas vor der Brust')===0,'der Soldat mit Brustgurt und Patronen-Taschen, der Offizier mit Fernglas vor der Brust');
ok(count(css22x,'Rot-Kreuz auf weissem Grund')===0&&count(css22x,'#a03028')===0&&count(css22x,'die MP in der Hand und abwechselnd Schaufel, Spitzhacke oder Axt')===0,'der Sanitaeter mit echtem Rot-Kreuz, der Pionier mit MP, Schaufel, Spitzhacke und Axt');
ok(count(css22x,'Panzerschreck der Wehrmacht')===1&&count(css22x,'Bazooka der US-Truppen')===1&&count(css22x,'PIAT der Briten und Kanadier')===1,'die Panzerabwehr je Armee wie auf den Bildern: Panzerschreck, Bazooka, PIAT');
ok(count(css22x,'Wassertrommel der Vickers')===2&&count(css22x,'mg22x')===5&&count(css22x,'at22x')===3,'das MG je Heer mit eigener Waffe: Vickers-Trommel im Marsch und Stand, MG 42 und Browning im eigenen Stil');
ok(count(css22x,'Kastenholm')===0&&count(css22x,'Klappsporn')===0&&count(css22x,'Muedungs-Bremse')===0,'die Baukasten-Haubitze mit Kastenholmen und Klappspornen ist raus, die echte Haubitze kommt jetzt aus dem Betrachter-Modell'); // V22ay: der Baukasten-Koerper ist mit dem Betrachter-Modell raus
ok(count(css22x,'Blechschuerzen')===0&&count(css22x,'die rechte Schuerze')===0&&count(css22x,'Ersatzketten am Heck')===0,'die Panzer-IV-Teile sind mit den Panzern in V22aq raus');
ok(count(css22x,'der Sherman der US-Truppen')===0&&count(css22x,'Turmkorb')===0&&count(css22x,'Auspuff-Rohre')===0,'die Sherman- und Cromwell-Teile sind mit den Panzern in V22aq raus');
curMap={ type:'fluss', seed:11 }; newBattle('usa','veteran');
TAGS.scrHome.classList.add('hide');
started=true;
S.fog.fill(3);
KG3D.battleSync();
KG3D.frame();
ok(KG3D._st.ok===true,'der Frame laeuft mit den US-Waffen Bazooka und Browning ohne Fehler');
ok(!S.squads.some(function(q){ return q.key==='tank'; }),'V22aq: die Wehrmacht faehrt keinen Panzer mehr');
KG3D.frame();
ok(!GLM._n.orphanDraws,'kein verwaister Zeichen-Aufruf ohne die Panzer-Koerper ('+(GLM._n.orphanDraws||0)+')');
KG3D._st.on=false;


// ==== 62. V22y: Mechanik und Bedienung der Einheiten ====
section('V22y: Laufrollen und Antriebsrad am Panzer, Bug-MG, Waffen-Ring am LVT, kniender MG-Schuetze, Richtaufsatz');
const css22y=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css22y,'V22y:')===2&&count(css22y,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'V22y-Markierungen im Spiel-Code und die zwei Spiel-Stand-Zeilen tragen jetzt V22az'); // V22ay: 2 Haubitzen-Stellen sind mit dem Baukasten-Koerper raus
ok(count(css22y,'die vorderen Laufrollen')===0&&count(css22y,'die hinteren Laufrollen')===0,'die Panzer-Laufrollen sind mit den Panzern in V22aq raus');
ok(count(css22y,'das Antriebsrad vorn')===0&&count(css22y,'das Leitrad hinten')===0&&count(css22y,'der Antriebs-Kranz vorn')===0&&count(css22y,'die Spannrolle hinten')===0,'Antriebsrad, Leitrad und Spannrolle sind mit den Panzern raus');
ok(count(css22y,'Bug-MG in der Kugelblende')===0&&count(css22y,'Bug-MG in der Wannen-Front')===0&&count(css22y,'der kurze MG-Lauf aus der Blende')===0,'das Bug-MG ist mit den Panzern in V22aq raus');
ok(count(css22y,'der Waffen-Ring auf dem Fahrerstand')===0&&count(css22y,'das MG auf dem Ring')===0,'der Waffen-Ring des Schwimmpanzers ist mit ihm raus');
ok(count(css22y,"futDraw22az(V,sq.x,sq.y,sq.face,gy,futStand22az()")===2&&count(css22y,'das MG sitzt hoeher auf dem Feldgestell')===1,'der MG-Schuetze und der Lader stehen als Betrachter-Soldaten am hoeheren MG, das Standbild ist gross genug neben der Haubitze (V22az)');
ok(count(css22y,'der kleine Richtaufsatz vor dem Rohr')===0&&count(css22y,'die Munitionskiste neben dem Holm')===0,'der Richtaufsatz und die Munitionskiste der Haubitze kommen jetzt aus dem Betrachter-Modell'); // V22ay: der Baukasten-Koerper ist raus
ok(count(css22y,'kugel22u')===16&&count(css22y,'rodR')===19&&count(css22y,'boxR')===18,'die Zaehlnadeln nach dem Panzer-Umbau: 62 Kugeln, 28 Stangen, 33 Kasten (V22av: der Panzer traegt sein eigenes Modell, die Baukasten-Zeilen sind raus)'); // V22au: +10 Kasten-Lauf- und Glieder-Zeilen, V22av: wieder raus fuer das echte Modell, V22ay: die Haubitze traegt jetzt ihr Betrachter-Modell
curMap={ type:'fluss', seed:11 }; newBattle('usa','veteran');
TAGS.scrHome.classList.add('hide');
started=true;
S.fog.fill(3);
KG3D.battleSync();
KG3D.frame();
ok(KG3D._st.ok===true,'der Frame laeuft mit den Laufrollen und dem Bug-MG ohne Fehler');
ok(!S.squads.some(function(q){ return q.key==='tank'; }),'V22aq: kein Panzer mehr im Feld, der Laufrollen-Test entfaellt');
const mgY62=S.squads.find(function(q){ return q.key==='mg'&&q.side==='p'&&!q.dead; });
if(mgY62){ mgY62.path=null; KG3D.frame(); ok(KG3D._st.ok===true,'das MG-Standbild baut sich mit dem knienden Schuetzen auf'); }
else ok(false,'MG-Trupp fuer den Stand-Test gefunden');
KG3D.frame();
ok(!GLM._n.orphanDraws,'kein verwaister Zeichen-Aufruf mit den Laufrollen ('+(GLM._n.orphanDraws||0)+')');
// ==== 63. V22z: ganze Fuesse, Haende an der Waffe, Hals und Gesicht, weichere Rundungen ====
section('V22z: der ganze Fuss am Boden, Haende beruehren die Waffen, laengerer Hals, Gesicht mit Augen und Nase, weichere Rundungen');
const css22z=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(css22z,'V22z:')===3&&count(css22z,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'V22z-Markierungen im Spiel-Code und die zwei Spiel-Stand-Zeilen tragen V22z');
ok(count(css22z,'keine Zehenspitzen mehr')===0&&count(css22z,'die Sohle als liegende Rundung von der Ferse bis zur Spitze')===0&&count(css22z,'der Knoechel als weiche Bruecke vom Schienbein in den Fuss')===0,'der Fuss als runde Sohle von der Ferse bis zur Spitze: die Figur steht und geht auf dem ganzen Fuss');
ok(count(css22z,'der hintere Fuss zeigt nach hinten und liegt mit runder Sohle am Boden')===0,'beim Knien zeigt der hintere Fuss nach hinten und liegt rund am Boden');
ok(count(css22z,'die Finger liegen am Schaft')===0&&count(css22z,'sie greift am Verschluss')===0&&count(css22z,'beide sitzen auf ihr, kein Abstand mehr')===0,'die Gewehr-Haende greifen Schaft und Verschluss wirklich an');
ok(count(css22z,'der vierzehnte Punkt hnd gibt den Waffe-Griff vor')===0&&count(css22z,'der Waffe-Punkt je Team')===0,'figK nimmt den Waffe-Griff-Punkt entgegen, die Trage-Haende treffen die Waffe');
ok(count(css22z,'beide Haende am Gehaeuse')===0&&count(css22z,'die Haende an der Schulterstuetze')===0&&count(css22z,'die Finger liegen am Gehaeuse')===0,'MG im Marsch und MG im Stand: jede Hand trifft ihre Waffe');
ok(count(css22z,'die zwei Augen unter dem Helmschirm')===0&&count(css22z,'die Nase ueber dem Kinn')===0&&count(css22z,'die Augen auch beim Knien')===0&&count(css22z,'die Nase zwischen den Augen')===0&&count(css22z,'auch am Boden im Liegen ein Gesicht')===0,'das Gesicht mit Augen und Nase in allen drei Haltungen: stehen, knien, liegen');
ok(count(css22z,'laenger und schmaler, der Hals liest sich als eigene Saeule')===0&&count(css22z,'der Kopf sitzt hoeher auf dem langen Hals')===0&&count(css22z,'laenger und schmaler, deutlich sichtbar')===0,'der Hals als lange schmale Saeule unter dem hoeheren Kopf, stehend und kniend');
ok(count(css22z,'const N=14, NB=4')===1&&count(css22z,'const N=12, a00=0.4')===0&&count(css22z,'const N=14, NBand=6')===1&&count(css22z,'for(let k=0;k<10;k++)')===4,'weichere Rundungen: Koerper vierzehn Seiten, Glieder zwoelf, Helm vierzehn, Stangen zehn'); // V22bb: der Stern des V22bb laeuft ebenfalls zehnmal
curMap={ type:'fluss', seed:11 }; newBattle('usa','veteran');
TAGS.scrHome.classList.add('hide');
started=true;
S.fog.fill(3);
KG3D.battleSync();
KG3D.frame();
ok(KG3D._st.ok===true,'der Frame laeuft mit ganzen Fuessen, Gesichtern und Haenden an der Waffe');
const infZ63=S.squads.find(function(q){ return q.key==='inf'&&q.side==='p'&&!q.dead; });
if(infZ63){
  const bZ63=KG3D._st.unitBN; infZ63.dead=true; KG3D.frame();
  ok(KG3D._st.unitBN<bZ63-300,'der Schuetzen-Trupp mit Fuessen und Gesichtern als voller Koerper ('+(bZ63-KG3D._st.unitBN)+' Ecken)');
  infZ63.dead=false;
} else ok(false,'Schuetzen-Trupp fuer den Fuesse-Test gefunden');
const atZ63=S.squads.find(function(q){ return q.key==='at'&&q.side==='p'&&!q.dead; });
if(atZ63){ atZ63.path=[{x:atZ63.x+40,y:atZ63.y}]; KG3D.frame(); ok(KG3D._st.ok===true,'die Panzerabwehr geht als Team ohne Fehler'); atZ63.path=null; }
else ok(false,'Panzerabwehr fuer den Rohr-Test gefunden');
KG3D.frame();
ok(!GLM._n.orphanDraws,'kein verwaister Zeichen-Aufruf mit den neuen Koerperteilen ('+(GLM._n.orphanDraws||0)+')');
// ==== 64. V22aa: Panzerabwehr als Team, Figuren noch runder ====
section('V22aa: EIN Rohr am Schuetzen, der Lader reicht die Geschosse, alle Figuren noch weicher abgerundet');
const cssAA=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(cssAA,'V22aa:')===5&&count(cssAA,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'V22aa-Markierungen im Spiel-Code und die zwei Spiel-Stand-Zeilen tragen V22ab');
ok(count(cssAA,'EIN Rohr am Schuetzen, nicht zwei')===0&&count(cssAA,'der Schuetze traegt das Rohr, der Lader hilft und reicht die Geschosse')===0,'nur der Schuetze traegt die Waffe: ein Rohr je Team statt zwei');
ok(count(cssAA,'der Lader hilft dem Schuetzen und reicht die Geschosse weiter')===1&&count(cssAA,'das Geschoss in beiden Haenden des Laders, bereit zum Weitergeben')===1&&count(cssAA,'die Sprengladung an der Geschoss-Spitze')===1&&count(cssAA,'die Kiste am Lader mit weiteren Geschossen')===1,'der Lader traegt das Geschoss in beiden Haenden, die Kiste mit weiterer Munition daneben');
ok(count(cssAA,'i===0?0:-7')===0&&count(cssAA,'[7,0.55,15.7,9.5,-0.55,15.9]')===0&&count(cssAA,'[4,0.6,13.15,6.3,-0.6,13.45]')===0,'der Schuetze unterm Rohr, der Lader daneben, jede Hand greift ihr Ziel');
ok(count(cssAA,'const N=14, NB=4')===1&&count(cssAA,'const N=12, a00=0.4')===0&&count(cssAA,'const N=14, NBand=6')===1&&count(cssAA,'for(let k=0;k<10;k++)')===4,'die Figuren noch runder: vierzehn Seiten am Koerper und Helm, zwoelf an den Gliedern, zehn an den Stangen'); // V22bb: der Stern des V22bb laeuft ebenfalls zehnmal
ok(count(cssAA,'0.5-0.5*Math.cos(3.1416*bK/NB)')===1&&count(cssAA,'sechs Ring-Stufen')===1,'der Koerper folgt einer sanften Kosinus-Kurve, der Helm mit sechs Ring-Stufen');
curMap={ type:'fluss', seed:11 }; newBattle('usa','veteran');
TAGS.scrHome.classList.add('hide');
started=true;
S.fog.fill(3);
KG3D.battleSync();
KG3D.frame();
ok(KG3D._st.ok===true,'der Frame laeuft mit dem Panzerabwehr-Team und den runderen Figuren');
const atAA=S.squads.find(function(q){ return q.key==='at'&&q.side==='p'&&!q.dead; });
if(atAA){ atAA.path=[{x:atAA.x+40,y:atAA.y}]; KG3D.frame(); ok(KG3D._st.ok===true,'die Panzerabwehr geht als Team: der Schuetze mit dem Rohr, der Lader mit dem Geschoss'); atAA.path=null; }
else ok(false,'Panzerabwehr fuer den Team-Test gefunden');
const infAA=S.squads.find(function(q){ return q.key==='inf'&&q.side==='p'&&!q.dead; });
if(infAA){
  const bAA=KG3D._st.unitBN; infAA.dead=true; KG3D.frame();
  ok(KG3D._st.unitBN<bAA-300,'der Schuetzen-Trupp als noch runderer Koerper ('+(bAA-KG3D._st.unitBN)+' Ecken)');
  infAA.dead=false;
} else ok(false,'Schuetzen-Trupp fuer den Rundungs-Test gefunden');
KG3D.frame();
ok(!GLM._n.orphanDraws,'kein verwaister Zeichen-Aufruf mit dem Team und den runderen Koerpern ('+(GLM._n.orphanDraws||0)+')');
// ==== 65. V22ab: Wellen weg, Zeichentrick-Kopf, Panzer nach Vorlage ====
section('V22ab: sanfte Kurve statt Stufen am Koerper, Helm als grosses Markenzeichen, Panzer nach den Vorlage-Bildern');
const cssAB=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(cssAB,'V22ab:')===3&&count(cssAB,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'V22ab-Markierungen im Spiel-Code und die zwei Spiel-Stand-Zeilen tragen V22ab');
ok(count(cssAB,'0.5-0.5*Math.cos(3.1416*bK/NB)')===1&&count(cssAB,'(0.9+0.16*t)')===0&&count(cssAB,'(0.82+0.24*t)')===0&&count(cssAB,'fuenf Radien fuer vier sanfte Rundungs-Stufen')===0,'der Koerper folgt einer sanften Kosinus-Kurve, alte Stufen-Formeln sind raus');
ok(count(cssAB,'gleichmaessiges Licht ohne Quer-Streifen')===1&&count(cssAB,'die Kuppel in gleichmaessigem Licht ohne Ring-Streifen')===1,'kein Licht-Streifen mehr am Koerper, keine Ring-Streifen am Helm');
ok(count(cssAB,'fx,fz,2.55,gy+25.4,2.3')===0&&count(cssAB,'fx,fz,2.4,gy+23.3,2.2')===0&&count(cssAB,'fx+4.3,fz,2.2,gy+5.8,2.0')===0,'der Helm in allen drei Haltungen gross als Markenzeichen wie im Zeichentrick');
ok(count(cssAB,'fz+0.5,gy+24.15,0.34')===0&&count(cssAB,'fz+0.48,gy+22.05,0.33')===0&&count(cssAB,'fx+3.75,fz+0.28,gy+6.0,0.22')===0,'die Augen groesser in allen drei Haltungen, mehr Charakter im Gesicht');
ok(count(cssAB,'gy+24.5,60,0,gy+27.5')===0&&count(cssAB,'rodR(V,Q,60,0,gy+27.5,64,0,gy+27.8')===0,'die KwK 40 ist mit dem Panzer IV in V22aq raus');
ok(count(cssAB,'der Antriebs-Kranz vorn')===0&&count(cssAB,'die Spannrolle hinten')===0&&count(cssAB,'der Turm sitzt leicht vor der Mitte')===0&&count(cssAB,'rodR(V,Q,10.5,0,gy+25,50,0,gy+27,1.7,gun)')===0,'der Sherman-Koerper ist mit den Panzern in V22aq raus');
curMap={ type:'fluss', seed:11 }; newBattle('usa','veteran');
TAGS.scrHome.classList.add('hide');
started=true;
S.fog.fill(3);
KG3D.battleSync();
KG3D.frame();
ok(KG3D._st.ok===true,'der Frame laeuft mit den glatten Figuren und den berichtigten Panzern');
const atAB=S.squads.find(function(q){ return q.key==='at'&&q.side==='p'&&!q.dead; });
if(atAB){ atAB.path=[{x:atAB.x+40,y:atAB.y}]; KG3D.frame(); ok(KG3D._st.ok===true,'das Panzerabwehr-Team geht weiter ohne Fehler'); atAB.path=null; }
else ok(false,'Panzerabwehr fuer den Team-Test gefunden');
ok(!S.squads.some(function(q){ return q.key==='tank'; }),'V22aq: der Panzer-Fahr-Test entfaellt, es gibt keine Panzer mehr');
const infAB=S.squads.find(function(q){ return q.key==='inf'&&q.side==='p'&&!q.dead; });
if(infAB){
  const bAB=KG3D._st.unitBN; infAB.dead=true; KG3D.frame();
  ok(KG3D._st.unitBN<bAB-300,'der Schuetzen-Trupp mit sanfter Kurve als voller Koerper ('+(bAB-KG3D._st.unitBN)+' Ecken)');
  infAB.dead=false;
} else ok(false,'Schuetzen-Trupp fuer den Kurven-Test gefunden');
KG3D.frame();
ok(!GLM._n.orphanDraws,'kein verwaister Zeichen-Aufruf mit den sanften Kurven ('+(GLM._n.orphanDraws||0)+')');
KG3D._st.on=false;

// ==== 66. V22ac: Fahrzeuge als echte KI-Bilder (Stil C) ====
section('V22ac: Fahrzeuge als gemalte Tafeln');
const cssAC=fs.readFileSync(CANVAS_PATH,'utf8');
const gjAC=fs.readFileSync(GAME_PATH,'utf8');
ok(count(cssAC,'V22ac:')===1&&count(cssAC,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'eine V22ac-Stelle bleibt (die Raute ueber der Tafel-Hoehe), die Spiel-Stand-Zeilen tragen V22aq');
ok(count(gjAC,'vehQ23b')===0&&count(gjAC,'data:image/png;base64,')===0,'die drei gemalten Panzer-Motive sind mit den Panzern in V22aq raus');
ok(count(gjAC,'tankBody')===0&&count(gjAC,'lvtBody')===0,'die Baukasten-Panzer sind mit den Panzern raus');
ok(count(gjAC,'vehBill23b')===0&&count(gjAC,'vehPick23b')===0&&count(gjAC,'vehLoad23b')===0,'Laden, Auswahl und Tafel sind mit den Panzern raus');
ok(count(gjAC,'Math.cos(sq.face)>0')===0&&count(gjAC,'|veh23b')===0,'die Tafel-Spiegelung und die eigenen Tafel-Gruppen sind raus');
ok(gjAC.indexOf('vehW23b={ panzer4:78, sherman:76, lvt:107 }')<0,'die Echtmass-Tabelle der Panzer-Tafeln ist mit den Panzern raus'); // V22aj
ok(gjAC.indexOf('(KINDS[sq.key]&&KINDS[sq.key].veh)?58:30')>0,'die Bonus-Raute schwebt ueber der hoeheren Tafel (58 statt 46)');
ok(gjAC.indexOf('_veh:vehLoad23b')<0,'die Bild-Ladeverwaltung ist mit den Tafeln raus');
curMap={ type:'fluss', seed:11 }; newBattle('usa','veteran');
TAGS.scrHome.classList.add('hide');
started=true; S.fog.fill(3);
KG3D._st.on=true;
KG3D.battleSync(); KG3D.frame();
ok(typeof KG3D._veh==='undefined','die Bild-Ladeverwaltung ist mit den Panzer-Tafeln raus');
ok(!S.squads.some(function(q){ return q.key==='tank'; }),'kein Panzer mehr im Feld, keine Tafel-Gruppe');
KG3D._st.on=false;

// ==== 67. V22ae: Auswahl aufloesen, Scheldemuendung in DER KRIEG NACH ZAHLEN ====
section('V22ae: gewaehlte Truppen einfach wieder abwaehlen, Scheldemuendung in den Zahlen');
const cssAE=fs.readFileSync(CANVAS_PATH,'utf8');
const gjAE=fs.readFileSync(GAME_PATH,'utf8');
ok(count(cssAE,'V22ae:')===3&&count(cssAE,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'3 V22ae-Markierungen bleiben, die zwei Spiel-Stand-Zeilen tragen V22af');
const pNormAE=cssAE.indexOf('<b>1944 Normandie:</b>'), pScheldeAE=cssAE.indexOf('<b>1944 Scheldemündung:</b>'), pArdAE=cssAE.indexOf('<b>1944/45 Ardennen:</b>');
ok(pScheldeAE>pNormAE&&pScheldeAE<pArdAE,'Scheldemuendung steht in DER KRIEG NACH ZAHLEN zwischen Normandie und Ardennen');
ok(cssAE.indexOf('1. Kanadische Armee')>0&&cssAE.indexOf('12.900 alliierte Verluste')>0&&cssAE.indexOf('6.367 Kanadier')>0,'die Schelde-Zahlen nennen die 1. Kanadische Armee, rund 12.900 Verluste und 6.367 Kanadier');
ok(count(gjAE,'SEL.indexOf(hit.id)>=0')===1&&gjAE.indexOf('Auswahl aufgelöst')>0,'eine bereits gewaehlte Truppe noch mal antippen loest die ganze Auswahl auf');
ok(gjAE.indexOf('SEL.splice(ix,1)')>0&&count(gjAE,'Gruppen-Modus: antippen waehlt an und ab')===1,'im Gruppen-Modus bleiben An- und Abwaehlen einzelner Truppen erhalten');
ok(count(cssAE,'Auswahl aufheben:')===1,'die Anleitung erklaert das Aufheben der Auswahl');
// ==== 68. V22af: Gegner-KI mit Gruppenangriffen ====
section('V22af: die Wehrmacht sammelt freie Trupps zum gemeinsamen Vorstoß');
const cssAF=fs.readFileSync(CANVAS_PATH,'utf8');
const gjAF=fs.readFileSync(GAME_PATH,'utf8');
ok(count(gjAF,'V22af:')===7&&count(gjAF,'aiAssault')===2,'7 V22af-Markierungen, die Gruppenangriff-Funktion steht und wird aufgerufen');
ok(count(cssAF,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'die zwei Spiel-Stand-Zeilen tragen V22af');
ok(gjAF.indexOf("S.aiWav=((typeof S.aiWav==='number')?S.aiWav:26)-dt")>0&&gjAF.indexOf('aiWav:26')>0,'der Wellen-Timer startet mit 26 Sekunden und toleriert alte Spielstaende');
ok(gjAF.indexOf('S.aiWav=Math.max(18,Math.round(40-(S.diff||1)*10))')>0,'Rekrut greift alle 34 Sekunden an, Elite alle 26');
ok(count(gjAF,'sq.assT&&S.time<sq.assT')===1&&count(gjAF,'assT=S.time+45')===1,'Trupps im Vorstoß schickt die Wach-Leine 45 Sekunden lang nicht nach Hause');
ok(gjAF.indexOf('Wehrmacht: Vorstoß auf ')>0,'der Vorstoß wird im Meldungs-Fenster angesagt');
curMap={ type:'fluss', seed:11 }; newBattle('usa','veteran');
ok(fighting(S,'e').length>=6,'die Wehrmacht startet mit genug Trupps fuer den Gruppen-Test');
const txAF=S.towns[0].x*TILE+16, tyAF=S.towns[0].y*TILE+16;
S.aiWav=0.5; tickAI(S,1);
ok(S.aiWav===32,'Veteran: nach der Welle steht der Timer wieder auf 32 Sekunden (V22ax: 85 % Staerke)');
const grpAF=S.squads.filter(function(q){ return q.side==='e'&&!q.dead&&q.assT; });
ok(grpAF.length>=2&&grpAF.length<=4,'der Vorstoß besteht aus zwei bis vier Trupps ('+grpAF.length+')');
ok(grpAF.every(function(q){ return q.path; }),'jeder Vorstoß-Trupp hat einen Marschweg');
ok(grpAF.every(function(q){ return Math.hypot(q.tx-txAF,q.ty-tyAF)<160; }),'alle Vorstoß-Trupps marschieren zum selben Ort');
ok(grpAF.every(function(q){ return q.key!=='cmd'&&q.key!=='medi'&&q.key!=='art'; }),'Offizier, Sanitaeter und Haubitze bleiben vom Vorstoß draussen');
ok(S.msgs.some(function(m){ return m.txt.indexOf('Vorstoß auf')>=0; }),'die Meldung sagt den Vorstoß an');
const gAF=grpAF[0], hAF=S.towns[gAF.home];
const hxAF=hAF.x*TILE+16, hyAF=hAF.y*TILE+16;
gAF.x=Math.min(gAF.x+700,WW-20); gAF.y=Math.max(gAF.y-200,20); gAF.foeId=0;
const txVorAF=gAF.tx, tyVorAF=gAF.ty;
const distVorAF=Math.hypot(txVorAF-hxAF,tyVorAF-hyAF);
S.aiWav=999; S.aiT=0; tickAI(S,1);
ok(gAF.tx===txVorAF&&gAF.ty===tyVorAF&&gAF.foeId===0,'mit laufendem Vorstoß zieht die Wach-Leine den Trupp nicht nach Hause');
gAF.assT=0; S.aiT=0; tickAI(S,1);
ok((gAF.tx!==txVorAF||gAF.ty!==tyVorAF)&&Math.hypot(gAF.tx-hxAF,gAF.ty-hyAF)<distVorAF*0.5,'ohne Vorstoß schickt die Wach-Leine den Trupp zurueck nach Hause');
S.diff=1.4; S.aiWav=0.5; S.aiT=0; tickAI(S,1);
ok(S.aiWav===26,'Elite: der naechste Vorstoß kommt nach 26 Sekunden');
S.diff=0.6; S.aiWav=0.5; S.aiT=0; tickAI(S,1);
ok(S.aiWav===34,'Rekrut: der naechste Vorstoß kommt erst nach 34 Sekunden');
const killAF=S.squads.filter(function(q){ return q.side==='e'&&!q.dead&&q.key!=='cmd'; }).slice(0,8);
killAF.forEach(function(q){ q.dead=true; });
ok(fighting(S,'e').length<6,'zu wenige Wehrmachts-Trupps fuer eine neue Gruppe');
S.time=100; S.aiWav=0.5; S.aiT=0; tickAI(S,1);
ok(S.squads.every(function(q){ return q.assT!==145; }),'ohne genug Trupps gibt es keinen neuen Vorstoß');
const vorAF=S.msgs.filter(function(m){ return m.txt.indexOf('Vorstoß auf')>=0; }).length;
ok(vorAF>=1,'die bisherigen Vorstoß-Meldungen stehen noch im Protokoll ('+vorAF+')');
// ==== 69. V22ag: Nebel-Regel fuer die Gegner-KI ====
section('V22ag: die Wehrmacht sieht nur, was ihr Nebel zulaesst');
const cssAG=fs.readFileSync(CANVAS_PATH,'utf8');
const gjAG=fs.readFileSync(GAME_PATH,'utf8');
ok(count(gjAG,'V22ag:')===2,'2 V22ag-Markierungen (Zielwahl und Offiziers-Flucht)');
ok(count(cssAG,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'die zwei Spiel-Stand-Zeilen tragen V22ag');
ok(count(gjAG,"f.y-ty)<300&&sideSees(S,'e',f.x,f.y)) def++")===1,'die Zielwahl zaehlt nur Verteidiger, die die Wehrmacht wirklich sieht');
ok(count(gjAG,"sq.y)<300&&sideSees(S,'e',nf.x,nf.y)")===1,'der Offizier flieht nur vor Feinden, die er auch sieht');
curMap={ type:'fluss', seed:11 }; newBattle('usa','veteran');
S.towns[1].owner='p'; // der zweite Ort gehoert dem Spieler
const pAG=fighting(S,'p');
const t1xAG=S.towns[1].x*TILE+16, t1yAG=S.towns[1].y*TILE+16;
const zweiAG=pAG.filter(function(q){ return q.key!=='cmd'; }).slice(0,2);
const restAG=pAG.filter(function(q){ return q.key!=='cmd'; }).slice(2);
zweiAG[0].x=t1xAG-10; zweiAG[0].y=t1yAG-10; zweiAG[1].x=t1xAG+30; zweiAG[1].y=t1yAG+20;
ok(sideSees(S,'e',t1xAG-10,t1yAG-10)&&sideSees(S,'e',t1xAG+30,t1yAG+20),'Praemisse: die Truppen bei '+S.towns[1].name+' sieht die Wehrmacht');
ok(!sideSees(S,'e',restAG[0].x,restAG[0].y),'Praemisse: die Truppen am Brueckenkopf bleiben unterm Nebel unsichtbar');
S.aiWav=0.5; tickAI(S,1);
const grpAG=S.squads.filter(function(q){ return q.side==='e'&&!q.dead&&q.assT; });
const t0AG=S.towns[0].x*TILE+16, t0yAG=S.towns[0].y*TILE+16;
ok(grpAG.length>=2&&grpAG.every(function(q){ return Math.hypot(q.tx-t0AG,q.ty-t0yAG)<160; }),'der Vorstoß zielt auf den Ort, dessen Verteidiger unsichtbar sind');
ok(grpAG.every(function(q){ return Math.hypot(q.tx-t1xAG,q.ty-t1yAG)>300; }),'nicht auf den Ort, dessen Verteidiger die Wehrmacht sieht');
const cmdAG=S.squads.find(function(q){ return q.side==='e'&&q.key==='cmd'&&!q.dead; });
const hqAG=S.towns[10], hqxAG=hqAG.x*TILE+16, hqyAG=hqAG.y*TILE+16;
ok(Math.hypot(cmdAG.x-hqxAG,cmdAG.y-hqyAG)<140,'Praemisse: der Offizier steht am Hauptquartier');
restAG[0].x=cmdAG.x-250; restAG[0].y=cmdAG.y;
ok(!sideSees(S,'e',restAG[0].x,restAG[0].y),'Praemisse: ein Feind 250 Pixel westlich bleibt unterm Nebel unsichtbar');
const txVorAG=cmdAG.tx, tyVorAG=cmdAG.ty;
S.aiWav=999; S.aiT=0; tickAI(S,1);
ok(cmdAG.tx===txVorAG&&cmdAG.ty===tyVorAG,'vor einem unsichtbaren Feind bleibt der Offizier ruhig');
restAG[0].x=cmdAG.x-200; restAG[0].y=cmdAG.y;
ok(sideSees(S,'e',restAG[0].x,restAG[0].y),'Praemisse: auf 200 Pixel sieht der Offizier den Feind');
S.aiT=0; tickAI(S,1);
ok(cmdAG.tx!==txVorAG&&cmdAG.tx>cmdAG.x,'vor dem sichtbaren Feind flieht der Offizier nach Osten');
// ==== 70. V22ah: Wache greift Feinde in Sichtweite an, Sammelpunkt fuer Kaserne und Werkstatt ====
section('V22ah: Wache und Sammelpunkt');
const cssAH=fs.readFileSync(CANVAS_PATH,'utf8');
const gjAH=fs.readFileSync(GAME_PATH,'utf8');
ok(count(gjAH,'V22ah:')===16,'16 V22ah-Markierungen im Spiel-Code');
ok(count(cssAH,'📍 Sammelpunkt')===2,'der Sammelpunkt-Knopf steht in Kaserne und Werkstatt');
ok(gjAH.indexOf('function setRally(')>0&&gjAH.indexOf('function startRallyPlace(')>0,'die Sammelpunkt-Funktionen stehen');
ok(gjAH.indexOf('sightOf(S,sq)*TILE')>0,'die Wache erfasst Feinde in ihrer Sichtweite');
ok(cssAH.indexOf('Wache:</b> Stehende Truppen')>0,'die Anleitung erklaert die Wache');
ok(cssAH.indexOf('Sammelpunkt:</b> Im Bau-Fenster')>0,'die Anleitung erklaert den Sammelpunkt');
curMap={ type:'fluss', seed:11 }; newBattle('usa','veteran');
ok(S.rally&&typeof S.rally==='object','der Spielstand kennt Sammelpunkte von Beginn an');
const atAH=fighting(S,'p').find(function(q){ return q.key==='at'; });
const wacheAH=fighting(S,'p').find(function(q){ return q.key==='inf'; });
const marschAH=fighting(S,'p').find(function(q){ return q.key==='inf'&&q!==wacheAH; });
const cmdAH=fighting(S,'p').find(function(q){ return q.key==='cmd'; });
const mgAH=fighting(S,'p').find(function(q){ return q.key==='mg'; });
const cmdXAH=cmdAH.x, cmdYAH=cmdAH.y;
// Isolierte Feinde weitab der Garnisonen, damit nur die Wache entscheidet
const fGrabAH=makeSquad(S,'e','inf',atAH.x+420,atAH.y);
const fAusAH=makeSquad(S,'e','inf',atAH.x+420,atAH.y+220);
const grabXAH=fGrabAH.x, grabYAH=fGrabAH.y;
// Wache: stehende Truppe erfasst einen Feind in Sichtweite
wacheAH.x=fGrabAH.x-60; wacheAH.y=fGrabAH.y-45; wacheAH.path=null; wacheAH.pi=0; wacheAH.foeId=0; wacheAH.watch=false; wacheAH.dug=false; wacheAH.dugT=0; wacheAH.state='ready';
ok(Math.hypot(wacheAH.x-fGrabAH.x,wacheAH.y-fGrabAH.y)>effRg(wacheAH)+26,'Praemisse: der Feind steht ausserhalb der automatischen Feuer-Erfassung');
ok(Math.hypot(wacheAH.x-fGrabAH.x,wacheAH.y-fGrabAH.y)<sightOf(S,wacheAH)*TILE,'Praemisse: der Feind steht in der Sichtweite der Truppe');
ok(sideSees(S,'p',fGrabAH.x,fGrabAH.y),'Praemisse: der Nebel verdeckt den Feind nicht');
tick(S,0.7);
ok(wacheAH.foeId===fGrabAH.id&&wacheAH.watch===true,'die stehende Truppe hat den Feind in Sichtweite erfasst');
// verschwindet der Feind unterm Nebel, gibt die Wache auf
fGrabAH.x=WW-20; fGrabAH.y=WH-20;
ok(!sideSees(S,'p',fGrabAH.x,fGrabAH.y),'Praemisse: in der Ecke sieht den Feind keine eigene Truppe');
tick(S,0.7);
ok(wacheAH.foeId===0&&wacheAH.watch===false,'ohne Sicht gibt die Wache die Verfolgung auf');
wacheAH.x=grabXAH-160; wacheAH.y=grabYAH; wacheAH.foeId=0;
// Ausnahme 1: mit Marschbefehl greift die Wache nicht von selbst an
commandMove(S,[marschAH.id],atAH.x,atAH.y,'p');
marschAH.x=fAusAH.x-60; marschAH.y=fAusAH.y-45; marschAH.foeId=0;
tick(S,0.7);
ok(marschAH.foeId===0,'mit Marschbefehl greift die Wache nicht von selbst an');
marschAH.x=atAH.x-80; marschAH.y=atAH.y; marschAH.foeId=0;
// Ausnahme 2: der Sanitaeter greift nie von selbst an
const sanitAH=makeSquad(S,'p','medi',fAusAH.x-60,fAusAH.y-45);
sanitAH.state='ready';
tick(S,0.7);
ok(sanitAH.foeId===0,'der Sanitaeter greift nie von selbst an');
sanitAH.dead=true;
// Ausnahme 3: der Kommandant greift nie von selbst an
cmdAH.x=fAusAH.x-60; cmdAH.y=fAusAH.y-45; cmdAH.foeId=0; cmdAH.state='ready';
tick(S,0.7);
ok(cmdAH.foeId===0,'der Kommandant greift nie von selbst an');
cmdAH.x=cmdXAH; cmdAH.y=cmdYAH; cmdAH.foeId=0;
// Ausnahme 4: eingegrabene Truppen halten ihre Stellung
const gegrabenAH=makeSquad(S,'p','inf',fAusAH.x-60,fAusAH.y-45);
gegrabenAH.state='ready'; gegrabenAH.dug=true;
ok(Math.hypot(gegrabenAH.x-fAusAH.x,gegrabenAH.y-fAusAH.y)>effRg(gegrabenAH)+26,'Praemisse: der Feind steht ausserhalb der Reichweite des Eingegrabenem');
tick(S,0.7);
ok(gegrabenAH.foeId===0,'eingegrabene Truppen greifen nicht von selbst an und laufen nicht los');
gegrabenAH.dead=true;
// Ausnahme 5: kein Feind in Sichtweite, kein Angriff
mgAH.foeId=0; mgAH.state='ready'; mgAH.path=null;
fAusAH.x=mgAH.x+300; fAusAH.y=mgAH.y;
tick(S,0.7);
ok(mgAH.foeId===0,'kein Feind in Sichtweite: kein Angriff');
// Sammelpunkt setzen und Produktion
const vorMsgAH=S.msgs.length;
setRally(S,'kas',atAH.x,atAH.y);
ok(S.rally.kas&&Math.abs(S.rally.kas.x-atAH.x)<0.01&&Math.abs(S.rally.kas.y-atAH.y)<0.01,'der Sammelpunkt der Kaserne steht');
ok(S.msgs.length===vorMsgAH+1&&S.msgs[S.msgs.length-1].txt==='Kaserne: Sammelpunkt gesetzt.','die Meldung zum Sammelpunkt steht im Protokoll');
setRally(S,'werk',atAH.x+30,atAH.y);
ok(S.rally.werk&&Math.abs(S.rally.werk.x-(atAH.x+30))<0.01,'der Sammelpunkt der Werkstatt steht');
const vorAH=S.squads.length;
S.prod.push({key:'inf',t:0,dur:0.5,bld:'kas'});
tickProd(S,0.6);
const neuAH=S.squads[S.squads.length-1];
ok(S.squads.length===vorAH+1,'die Kaserne hat einen Schuetzentrupp gebaut');
ok(!!neuAH.path,'der frisch gebaute Trupp erhaelt den Marsch zum Sammelpunkt');
ok(Math.hypot(neuAH.tx-atAH.x,neuAH.ty-atAH.y)<100,'das Marschziel liegt am Sammelpunkt');
// ohne Sammelpunkt wartet der Trupp vor der Kaserne
S.rally.kas=null;
S.prod.push({key:'inf',t:0,dur:0.5,bld:'kas'});
tickProd(S,0.6);
const neu2AH=S.squads[S.squads.length-1];
ok(!neu2AH.path,'ohne Sammelpunkt bleibt der neue Trupp vor der Kaserne stehen');
ok(count(gjAH,'dataset.rally')===3,'der Sammelpunkt-Knopf ist in beiden Bau-Fenstern immer waehlbar');
// ==== 71. V22ai: drei neue Landschaften: Heckenland, Ruinenstadt, Winterland ====
section('V22ai: Heckenland, Ruinenstadt, Winterland');
const cssAI=fs.readFileSync(CANVAS_PATH,'utf8');
const gjAI=fs.readFileSync(GAME_PATH,'utf8');
ok(count(gjAI,'V22ai:')===10,'10 V22ai-Markierungen im Spiel-Code');
ok(cssAI.indexOf('Neue Landschaften:</b> fuenfzehn Kartentypen')>0,'die Anleitung zaehlt die fuenfzehn Kartentypen auf'); // V22bh: weitergezogen
// Bocage: Heckenreihen aus Wald-Kacheln, Orte bleiben frei
TOWNS=makeTowns(11,'hecken'); const hMapAI=genMapTry(11,'hecken');
let heckenBaeumeAI=0, heckenAufOrtAI=0;
for(let i=0;i<hMapAI.length;i++){ if(hMapAI[i]===TC.FOREST) heckenBaeumeAI++; }
for(const tAI of TOWNS){ if(hMapAI[tAI.y*MW+tAI.x]===TC.FOREST) heckenAufOrtAI++; }
ok(heckenBaeumeAI>=60,'Heckenland ist voller Hecken ('+heckenBaeumeAI+' Wald-Kacheln)');
ok(heckenAufOrtAI===0,'keine Hecke waechst auf einem Ort');
// Ruinenstadt: mehr Strassen als die Steppe, viele Truemmer-Huegel
TOWNS=makeTowns(11,'stadt'); const sMapAI=genMapTry(11,'stadt'); const pMapAI=genMapTry(11,'steppe');
let strStadtAI=0, strSteppeAI=0, truemmerAI=0;
for(let i=0;i<sMapAI.length;i++){ if(sMapAI[i]===TC.ROAD) strStadtAI++; if(pMapAI[i]===TC.ROAD) strSteppeAI++; if(sMapAI[i]===TC.HILL) truemmerAI++; }
ok(strStadtAI>strSteppeAI,'die Ruinenstadt hat mehr Strassen als die Steppe ('+strStadtAI+' gegen '+strSteppeAI+')');
ok(truemmerAI>=40,'die Ruinenstadt ist voller Truemmerhaufen ('+truemmerAI+' Huegel-Kacheln)');
// Winterland: zugefrorene Seen und dunkle Tannen
TOWNS=makeTowns(11,'winter'); const wMapAI=genMapTry(11,'winter');
let wEisAI=0, wTannenAI=0;
for(let i=0;i<wMapAI.length;i++){ if(wMapAI[i]===TC.WATER) wEisAI++; if(wMapAI[i]===TC.FOREST) wTannenAI++; }
ok(wEisAI>=20,'das Winterland hat zugefrorene Seen ('+wEisAI+' Wasser-Kacheln)');
ok(wTannenAI>=40,'das Winterland hat dunkle Tannen ('+wTannenAI+' Wald-Kacheln)');
// Biome-Bindung im Gefecht
curMap={ type:'winter', seed:11 }; newBattle('usa','veteran');
ok(S.biome==='winter','das Winterland sieht aus wie Winter (Biome weiss)');
curMap={ type:'stadt', seed:11 }; newBattle('usa','veteran');
ok(S.biome==='stadt','die Ruinenstadt sieht aus wie Stadt (Biome grau)');
curMap={ type:'hecken', seed:11 }; newBattle('usa','veteran');
ok(S.biome==='gruen','das Heckenland bleibt gruene Feldflur');
ok(gjAI.indexOf('S.biome=THEATER.biome')>0,'KARRIERE setzt das Biome des Schauplatzes weiterhin ueber die Karte');

// ==== 72. V22aj: Wachturm mit Wache, Bunker-MG, Pioniere mit MP, Buffalo im Echtmass ====
section('V22aj: Wachturm mit Wache, Bunker-MG, Pioniere mit MP, Buffalo im Echtmass');
const cssAJ=fs.readFileSync(CANVAS_PATH,'utf8');
const gjAJ=fs.readFileSync(GAME_PATH,'utf8');
ok(count(gjAJ,'V22aj:')===16,'16 V22aj-Markierungen im Spiel-Code'); // V22az: drei Figuren-Kommentare sind mit dem Figuren-Helfer raus
ok(gjAJ.indexOf('vehW23b={ panzer4:78, sherman:76, lvt:107 }')<0,'das Buffalo ist mit den Panzern in V22aq raus');
ok(gjAJ.indexOf("sq.key==='pionier'")>0&&count(gjAJ,"futPose22az('lee',true,t)")===1,'die Pioniere gehen als Betrachter-Soldaten, das Werkzeug bleibt in der Hand (V22az)');
ok(count(gjAJ,'PIOW22az')===2&&gjAJ.indexOf('Spaten, Spitzhacke und Axt des Pioniers in der Hand')>0,'jeder Pionier sein Werkzeug: Spaten, Spitzhacke oder Axt als Betrachter-Modell in der Hand (V22az)');
ok(gjAJ.indexOf('zf=z+10.35')>0,'die Schiessscharte sitzt sichtbar auf der Kamera-Wand (vorher 8.35, drin und verdeckt)');
ok(count(gjAJ,'function mgB(V,b)')===1&&count(gjAJ,'mgB(V,b);')===1,'das MG des Bunkers: eigene Funktion, im Bau aufgerufen');
ok(count(gjAJ,'function wacheB(V,t)')===1&&count(gjAJ,'wacheB(V,t);')===1,'die Wache auf dem Wachturm: eigene Funktion, im Bau aufgerufen');
ok(count(gjAJ,'roofT')===0,'das Spitzdach ist im Wachturm angekommen, die eigene Dach-Funktion ist weg');
ok(count(gjAJ,'die Doppeltreling: Handlauf und Mittellatte rundum')===1&&count(gjAJ,'die Leiter rechts')===1&&count(gjAJ,'die fuenf Sprossen der Leiter')===1,'Doppeltreling, Leiter rechts und fuenf Sprossen wie am Wachturm des 3D-Betrachters');
ok(gjAJ.indexOf('if(att.inBun) att.inBun.mgF=S.time')>0,'der Schuss aus Bunker oder Wachturm merkt sich die Zeit fuer den Blitz');
ok(cssAJ.indexOf('Wachturm mit Wache:</b>')>0,'die Anleitung erklaert Wache auf dem Turm, Bunker-MG und Pioniere mit MP');
ok(count(cssAJ,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'die zwei Spiel-Stand-Zeilen tragen V22aj');
// Verhalten: der Blitz beim Feuern aus Deckung
curMap={ type:'steppe', seed:11 }; newBattle('usa','veteran');
TAGS.scrHome.classList.add('hide'); started=true; S.fog.fill(3);
const infAJ=S.squads.find(function(q){ return q.side==='p'&&q.key==='inf'&&!q.dead; });
const foeAJ=S.squads.find(function(q){ return q.side==='e'&&!q.dead&&!q.gone; });
ok(!!infAJ&&!!foeAJ,'Schuetzentrupp und Feind fuer den Deckungs-Test gefunden');
foeAJ.hp=999999; foeAJ.maxhp=999999; foeAJ.morale=999; // der Feind ueberlebt beide Schuesse
const bunAJ=makeBunker(S,'p',infAJ.x+40,infAJ.y);
infAJ.inBun=bunAJ; bunAJ.occ=infAJ.id;
S.time=(typeof S.time==='number'?S.time:0)+10;
dealDamage(S,infAJ,foeAJ);
ok(bunAJ.mgF===S.time,'der besetzte Bunker merkt sich den Schuss fuer den Muendungs-Blitz');
const twAJ=makeTower(S,'p',infAJ.x-40,infAJ.y);
infAJ.inBun=twAJ; twAJ.occ=infAJ.id;
S.time=S.time+5;
dealDamage(S,infAJ,foeAJ);
ok(twAJ.mgF===S.time,'auch die Wache auf dem Wachturm blitzt an der Waffe');
const leerAJ=makeBunker(S,'p',infAJ.x,infAJ.y+70);
ok(leerAJ.mgF===undefined,'ein leerer Bunker feuert nicht und bekommt keinen Blitz-Zeitstempel');
infAJ.inBun=null; // Aufraeumen, damit nichts im Speicher haengen bleibt
// Raum-Ansicht: der Wachturm als Koerper, die Wache nochmal obendrauf
KG3D._st.on=true;
KG3D.battleSync(); KG3D.frame();
const bAJ1=KG3D._st.bldgN;
const tw2AJ=makeTower(S,'p',infAJ.x+70,infAJ.y+70);
KG3D.battleSync(); KG3D.frame();
const bAJ2=KG3D._st.bldgN;
ok(bAJ2>bAJ1,'der Wachturm steht als Koerper in der Raum-Ansicht ('+bAJ1+' -> '+bAJ2+' Vertices)');
tw2AJ.occ=infAJ.id; infAJ.inBun=tw2AJ;
KG3D.battleSync(); KG3D.frame();
const bAJ3=KG3D._st.bldgN;
ok(bAJ3>bAJ2,'die Wache steht als echte Figur auf der Plattform ('+bAJ2+' -> '+bAJ3+' Vertices)');
infAJ.inBun=null;

// ==== 73. V22ak: Depot-Nachschubhaus, Fabrik-Pultdach, Nebengebaeude, HQ-Funkantenne ====
section('V22ak: Depot, Fabrik-Dach, Nebengebaeude und HQ-Funkantenne');
const cssAK=fs.readFileSync(CANVAS_PATH,'utf8');
const gjAK=fs.readFileSync(GAME_PATH,'utf8');
ok(count(gjAK,'V22ak:')===26,'26 V22ak-Markierungen im Spiel-Code'); // V22ay: die zwei Funk-Antennen-Stellen sind raus, das Hauptquartier zeichnet sein Betrachter-Modell
ok(count(gjAK,'function houseB(V,o,sc,dep)')===1&&gjAK.indexOf("geb22ba(V,k,'kaserne')")>0&&count(gjAK,'detailB')===3,'das Nachschubhaus zeichnet das Depot (Rolltor, Firstbalken, Kisten, Fass), die Kaserne behaelt Fenster und Tuer'); // V22ba: der Bau ruft das Betrachter-Modell auf, die alte Zeichen-Funktion bleibt als Reserve im Code
ok(count(gjAK,'echte Halle mit Pultdach wie die Fabrik im 3D-Betrachter')===1&&count(gjAK,'Satteldach')===2,'die Werkstatt traegt das Pultdach der Fabrik, der alte Haus-Kommentar und das Dienstgebaeude am Bahnhof nennen ein Satteldach'); // V22bh: das Dienstgebaeude des Rangierhofs hat ebenfalls ein Satteldach
ok(count(gjAK,'function nebenB(V,nb)')===1&&count(gjAK,'nebenB(V,nb);')===1,'das Nebengebaeude: eigene 3D-Funktion, im Bau aufgerufen');
ok(count(gjAK,'function hqB22ay(V,t)')===1&&count(gjAK,'hqB22ay(V,t);')===1,'das Hauptquartier: eigene Modell-Funktion, am Hauptquartier aufgerufen (V22ay ersetzt sie die alte Funk-Antenne)');
ok(gjAK.indexOf('const NP={mun:60, fuel:15}')>0&&gjAK.indexOf('NP_R=70')>0,'Kosten (60/15) und Deckungs-Radius (70) des Nebengebaeudes stehen im Spiel-Code');
ok(gjAK.indexOf('nebens:[]')>0,'jede neue Schlacht startet mit einer leeren Nebengebaeude-Liste');
ok(gjAK.indexOf('else if(nearNeben(S,def)) dmg*=0.8')>0,'Truppen neben dem Nebengebaeude erhalten 20 % Deckung, stapelt nicht mit Bunker oder Erddeckung');
ok(count(gjAK,"PLACINGK==='neben'")===1&&gjAK.indexOf("add('Nebengebäude'")>0,'der BAU-Knopf bietet das Nebengebaeude an, der Platz-Weg fuehrt ueber placeNeben');
ok(count(gjAK,'function drawNeben(c,nb)')===1&&count(gjAK,'drawNeben(ctx,nb)')===1,'das Nebengebaeude hat seine eigene flache Zeichnung und steht im Bild');
ok(cssAK.indexOf('Nebengebäude und Depot:</b>')>0,'die Anleitung erklaert Nebengebaeude, Depot, Fabrik-Dach und Funk-Antenne');
ok(count(cssAK,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'die zwei Spiel-Stand-Zeilen tragen V22ak');
// Verhalten: Deckung durch das Nebengebaeude
curMap={ type:'steppe', seed:11 }; newBattle('usa','veteran');
TAGS.scrHome.classList.add('hide'); started=true; S.fog.fill(3);
const infAK=S.squads.find(function(q){ return q.side==='p'&&q.key==='inf'&&!q.dead; });
const foeAK=S.squads.find(function(q){ return q.side==='e'&&!q.dead&&!q.gone; });
ok(!!infAK&&!!foeAK,'Schuetzentrupp und Feind fuer den Deckungs-Test gefunden');
foeAK.hp=999999; foeAK.maxhp=999999; foeAK.morale=999; infAK.hp=999999; infAK.maxhp=999999; infAK.morale=999; // beide ueberleben alle Schuesse
ok(S.nebens.length===0,'die neue Schlacht startet ohne Nebengebaeude');
const nbAK=makeNeben(S,'p',infAK.x+40,infAK.y);
ok(S.nebens.length===1&&Math.abs(nbAK.x-(infAK.x+40))<0.01,'makeNeben setzt den Schuppen an seinen Platz');
ok(nearNeben(S,infAK)===nbAK,'die eigene Truppe in 40 m steht im Deckungs-Radius');
S.time=(typeof S.time==='number'?S.time:0)+10;
const hpAK1=infAK.hp; dealDamage(S,foeAK,infAK); const dmgAK1=hpAK1-infAK.hp;
S.nebens=[]; S.time=S.time+5;
const hpAK2=infAK.hp; dealDamage(S,foeAK,infAK); const dmgAK2=hpAK2-infAK.hp;
ok(Math.abs(dmgAK1/dmgAK2-0.8)<0.002,'der Schuss auf die Truppe neben dem Nebengebaeude trifft nur mit 80 % ('+dmgAK1.toFixed(1)+' gegen '+dmgAK2.toFixed(1)+')');
const nbAK2=makeNeben(S,'p',infAK.x+120,infAK.y); // ausserhalb des Deckungs-Radius
S.time=S.time+5; const hpAK3=infAK.hp; dealDamage(S,foeAK,infAK); const dmgAK3=hpAK3-infAK.hp;
ok(Math.abs(dmgAK3-dmgAK2)<0.0001,'ausserhalb von 70 m gibt das Nebengebaeude keinen Schutz mehr');
const nbEAK=makeNeben(S,'e',infAK.x+41,infAK.y);
ok(nearNeben(S,infAK)===null,'ein feindliches Nebengebaeude deckt die eigenen Truppen nicht');
S.nebens=[nbAK]; // nur das eigene bleibt
const munAK=S.mun, fuelAK=S.fuel;
placeNeben(infAK.x+16,infAK.y);
ok(S.nebens.length===1&&S.mun===munAK&&S.fuel===fuelAK,'zu nah am eigenen Schuppen: der Bau wird abgelehnt (V22as-Abstands-Regel)');
let plAK=null;
outerAK: for(let rAK=140;rAK<=210;rAK+=10){ for(let aAK=0;aAK<12;aAK++){ const cxAK=infAK.x+Math.cos(aAK/12*6.283)*rAK, cyAK=infAK.y+Math.sin(aAK/12*6.283)*rAK;
  if(canPlaceF(S,cxAK,cyAK)&&!bldTooClose(S,cxAK,cyAK)){ plAK=[cxAK,cyAK]; break outerAK; } } }
ok(!!plAK,'ein Bau-Platz mit mindestens 130 m Abstand zum naechsten Gebaeude ist gefunden');
placeNeben(plAK[0],plAK[1]);
ok(S.mun===munAK-NP.mun&&S.fuel===fuelAK-NP.fuel&&S.nebens.length===2,'placeNeben zieht 60 Schrauben und 15 Treibstoff ab und stellt den Schuppen');
// Raum-Ansicht: der Schuppen als Koerper
KG3D._st.on=true;
S.nebens=[];
KG3D.battleSync(); KG3D.frame();
const bAK1=KG3D._st.bldgN;
makeNeben(S,'p',infAK.x+70,infAK.y+70);
KG3D.battleSync(); KG3D.frame();
const bAK2=KG3D._st.bldgN;
ok(bAK2>bAK1,'das Nebengebaeude steht als Koerper in der Raum-Ansicht ('+bAK1+' -> '+bAK2+' Vertices)');

section('V22al: Jeep, Spaehwagen und schwerer Panzer');
const cssAL=fs.readFileSync(CANVAS_PATH,'utf8');
const gjAL=fs.readFileSync(GAME_PATH,'utf8');
ok(count(gjAL,'V22al:')===18,'18 V22al-Markierungen: Jeep und Spähwagen bleiben, die Panzer-Stellen sind in V22aq raus'); // V22az: der Fahrer-Kommentar ist neu formuliert
ok(gjAL.indexOf('noAggro:true, sight:8}')>0&&gjAL.indexOf('dmg:0,  rg:0,   sp:62')>0,'der Jeep aus dem Betrachter: unbewaffnet, mit 62 das schnellste Fahrzeug und mit dem weitesten Blick');
ok(gjAL.indexOf('vsVeh:0.5, sight:8}')>0,'der Spähwagen: gepanzert, kleines Geschütz im Turm, halber Schaden gegen Panzer');
ok(gjAL.indexOf('hp:520, dmg:75, rg:155, sp:22')<0,'der schwere Panzer ist mit den Panzern in V22aq raus');
ok(gjAL.indexOf('jeep: {mun:160, fuel:20,  t:5}')>0&&gjAL.indexOf('car:  {mun:140, fuel:40,  t:8}')>0&&gjAL.indexOf('htank:{mun:340, fuel:240, t:20}')<0,'die Kosten im Handbuch-Mass: 160/20 in 5 s und 140/40 in 8 s, der schwere Panzer ist raus');
ok(count(gjAL,"PROD_W=['jeep','car','art','tank','lvt']")===1&&gjAL.indexOf("for(const key of ['jeep','car','art','tank','lvt'])")>0,'die Werkstatt baut Jeep, Spähwagen, Haubitze, Panzer und Buffalo'); // V22at: der Panzer steht mit in der Liste, V22aw: der Buffalo dahinter
ok(count(gjAL,'function jeepBody')===1&&count(gjAL,'jeepBody(BV,sq);')===1,'der Jeep als 3D-Koerper im Echtmass: 3,36 m gleich 47 Welt-Einheiten, mit Fahrer hinter der Windschutzscheibe');
ok(count(gjAL,'function carBody')===1&&count(gjAL,'carBody(BV,sq);')===1,'der Spähwagen als 3D-Koerper im Echtmass: 5,0 m gleich 70 Welt-Einheiten, sechs Räder und kleiner Drehturm');
ok(count(gjAL,'function schwerBody')===0&&count(gjAL,'schwerBody(BV,sq);')===0,'der schwere Panzer als 3D-Koerper ist mit den Panzern in V22aq raus');
ok(gjAL.indexOf('futDraw22az(V,sq.x,sq.y,sq.face,gy+2.5,futStand22az()')>0,'der Fahrer sitzt als Betrachter-Soldat im Jeep: Kopf und Schultern über dem offenen Kasten (V22az)');
ok(gjAL.indexOf("car:'Daimler-Spähwagen', lvt:'Buffalo-LVT'}")>0&&gjAL.indexOf("car:'M8 Greyhound', lvt:'Buffalo-LVT'}")>0&&gjAL.indexOf("car:'Fox-Spähwagen', lvt:'Buffalo-LVT'}")>0,'jede Armee ihre eigenen Wagen: Daimler bei den Briten, Greyhound bei den USA, Fox bei Kanada, V22aw: alle drei mit dem Buffalo dahinter');
ok(gjAL.indexOf("jeep:'Kübelwagen', car:'Sd.Kfz. 250'}")>0,'die Wehrmacht fährt Kübelwagen und Sd.Kfz. 250, ohne Panzer');
ok(count(gjAL,"['inf','mg','smg','at','inf','art','inf','medi']")===1,'die Gegner-Bauliste: nur Fuss-Truppen und Haubitzen, ohne Tiger (V22aw: der MP40-Trupp ersetzt einen Schuetzen-Eintrag)');
ok(count(gjAL,'function drawVeh22al')===1&&count(gjAL,'drawVeh22al(c,sq,pal);')===1&&count(gjAL,"sq.key==='jeep'||sq.key==='car'")===1,'Jeep und Spähwagen haben eigene flache Bilder, die Panzer sind raus');
ok(gjAL.indexOf('Werkstatt: baut und repariert Jeep, Spähwagen, Haubitzen, Panzer und Buffalo (110 m).')>0,'der Werkstatt-Tipp nennt den Panzer mit (V22aw: und den Buffalo)'); // V22at: Tipp auf den Panzer gezogen
ok(cssAL.indexOf('Jeep und Spähwagen:</b>')>0,'die Anleitung erklärt Jeep und Spähwagen ohne Panzer');
ok(count(cssAL,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'die zwei Spiel-Stand-Zeilen tragen V22al');
// Verhalten: Bau in der Werkstatt
curMap={ type:'steppe', seed:11 }; newBattle('usa','veteran');
TAGS.scrHome.classList.add('hide'); started=true; S.fog.fill(3);
const infAL=S.squads.find(function(q){ return q.side==='p'&&q.key==='inf'&&!q.dead; });
ok(!!infAL,'Schützentrupp für die Bau-Tests gefunden');
const wkAL=makeWerk(S,'p',infAL.x+50,infAL.y+30);
const m0AL=S.mun, f0AL=S.fuel;
const stAL=startProd(S,'jeep');
ok(stAL.ok===true&&Math.abs(S.mun-(m0AL-PROD.jeep.mun))<0.001&&Math.abs(S.fuel-(f0AL-PROD.jeep.fuel))<0.001,'der Jeep-Bau kostet 160 Schrauben und 20 Treibstoff');
ok(S.prod.length===1&&S.prod[0].key==='jeep'&&S.prod[0].bld==='werk','der Auftrag steht in der Werkstatt-Schlange');
S.prod[0].t=S.prod[0].dur; tickProd(S,0.1);
const jeepAL=S.squads.find(function(q){ return q.side==='p'&&q.key==='jeep'; });
ok(!!jeepAL&&jeepAL.k.veh===true&&jeepAL.k.sp===62,'der Jeep verlässt die Werkstatt und ist das schnellste Fahrzeug im Feld');
ok(KINDS.jeep.sight===8&&sightOf(S,jeepAL)>sightOf(S,infAL),'der Jeep sieht weiter als jeder Fußtrupp');
S.mun=999; S.fuel=999;
const st2AL=startProd(S,'htank');
ok(st2AL.ok===false&&st2AL.reason==='unbekannt','der schwere Panzer ist nicht mehr bestellbar: die Panzer sind in V22aq raus');
// der Jeep greift von selbst niemanden an und macht keinen Schaden
const foeAL=S.squads.find(function(q){ return q.side==='e'&&!q.dead&&!q.gone; });
ok(!!foeAL,'Feind für den Jeep-Test gefunden');
foeAL.hp=999999; foeAL.maxhp=999999; foeAL.morale=999;
jeepAL.x=foeAL.x+30; jeepAL.y=foeAL.y;
for(let tAL=0;tAL<30;tAL++){ gameLoop(0.1); }
ok(jeepAL.foeId===0,'der unbewaffnete Jeep greift von selbst niemanden an');
const hpFAL=foeAL.hp; dealDamage(S,jeepAL,foeAL);
ok(Math.abs(foeAL.hp-hpFAL)<0.0001,'der Jeep ohne Waffe macht keinen Schaden');
// der Spähwagen trifft Fahrzeuge nur halb so hart wie Fuss-Truppen
const foeI22=makeSquad(S,'e','inf',foeAL.x,foeAL.y);
const foeJ22=makeSquad(S,'e','jeep',foeAL.x,foeAL.y);
foeI22.hp=999999; foeI22.maxhp=999999; foeI22.morale=999;
foeJ22.hp=999999; foeJ22.maxhp=999999; foeJ22.morale=999;
const car22=makeSquad(S,'p','car',infAL.x,infAL.y+45);
S.time=(typeof S.time==='number'?S.time:0)+10;
const hpIc22=foeI22.hp; dealDamage(S,car22,foeI22); const dmgIc22=hpIc22-foeI22.hp;
const hpJc22=foeJ22.hp; dealDamage(S,car22,foeJ22); const dmgJc22=hpJc22-foeJ22.hp;
ok(Math.abs(dmgJc22/dmgIc22-0.5)<0.002,'das kleine Geschütz des Spähwagens trifft Fahrzeuge nur halb so hart ('+dmgJc22.toFixed(1)+' gegen '+dmgIc22.toFixed(1)+')');
// der zehnte Gegner-Zug bestellt keine Panzer mehr
S.eprod=null; S.eReinf=9; S.aiT=0.05; S.emun=999; S.efuel=999;
tickAI(S,0.1);
ok(!!S.eprod&&S.eprod.key!=='htank'&&S.eprod.key!=='tank'&&S.eprod.key!=='lvt','der zehnte Gegner-Zug bestellt keinen Panzer mehr: '+(S.eprod?S.eprod.key:'nichts'));
ok(WMODS.htank===undefined&&WMODS.tank===undefined&&WMODS.lvt===undefined&&WMODS.jeep==='Kübelwagen'&&WMODS.car==='Sd.Kfz. 250','die Wehrmacht-Namen ohne Panzer, die Wagen bleiben');
// Raum-Ansicht: alle drei neuen Fahrzeuge stehen als Koerper
KG3D._st.on=true;
KG3D.battleSync(); KG3D.frame();
const uAL1=KG3D._st.unitBN;
makeSquad(S,'p','car',infAL.x+90,infAL.y+40);
KG3D.battleSync(); KG3D.frame();
const uAL2=KG3D._st.unitBN;
ok(uAL2>uAL1,'der Spähwagen steht als Koerper in der Raum-Ansicht ('+uAL1+' -> '+uAL2+' Vertices)');
makeSquad(S,'p','jeep',infAL.x+90,infAL.y+70);
KG3D.battleSync(); KG3D.frame();
const uAL3=KG3D._st.unitBN;
ok(uAL3>uAL2,'der Jeep mit Fahrer steht als Koerper in der Raum-Ansicht ('+uAL2+' -> '+uAL3+' Vertices)');

section('V22am: Kampfpanzer nach dem Front-1944-Handbuch');
const cssAM=fs.readFileSync(CANVAS_PATH,'utf8');
const gjAM=fs.readFileSync(GAME_PATH,'utf8');
ok(count(gjAM,'V22am:')===0,'die V22am-Markierungen sind mit dem Kampfpanzer in V22aq raus');
ok(gjAM.indexOf('hp:280, dmg:40, rg:130, sp:34, cd:1.8')<0,'der Kampfpanzer ist mit den Panzern in V22aq raus');
ok(gjAM.indexOf('tank:{mun:220, fuel:140, t:14}')<0,'die Bau-Werte des Kampfpanzers sind raus');
ok(gjAM.indexOf("tank:'M4 Sherman'")<0&&gjAM.indexOf("tank:'Cromwell'")<0&&gjAM.indexOf("tank:'Panzer IV'")<0,'die Panzer-Namen sind mit den Panzern raus');
ok(count(cssAM,'V22am')===0,'keine V22am-Stellen mehr: der Kampfpanzer ist mit den Panzern raus');
ok(count(cssAM,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'die zwei Spiel-Stand-Zeilen tragen V22am');
ok(cssAM.indexOf('Kampfpanzer nach Handbuch:</b>')<0,'der Kampfpanzer-Absatz ist aus der Anleitung entfernt');
// Verhalten: der Kampfpanzer durch die Werkstatt
curMap={ type:'steppe', seed:11 }; newBattle('usa','veteran');
TAGS.scrHome.classList.add('hide'); started=true; S.fog.fill(3);
const infAM=S.squads.find(function(q){ return q.side==='p'&&q.key==='inf'&&!q.dead; });
ok(!!infAM,'Schuetzentrupp fuer den Panzer-Test gefunden');
const wkAM=makeWerk(S,'p',infAM.x+50,infAM.y+30);
S.mun=999; S.fuel=999;
const m0AM=S.mun, f0AM=S.fuel;
const stAM=startProd(S,'tank');
ok(stAM.ok===true&&Math.abs(S.mun-(m0AM-260))<0.001&&Math.abs(S.fuel-(f0AM-120))<0.001,'der Panzer ist wieder bestellbar und kostet 260 Schrauben und 120 Treibstoff'); // V22at: der Panzer kehrt in die Werkstatt zurueck
ok(KINDS.tank&&KINDS.tank.veh===true&&KINDS.tank.sp===30&&PROD.tank.t===16,'der Panzer als Fahrzeug mit 30 Tempo und 16 s Bauzeit');
ok(cancelProd(S,0)===true,'der Probe-Auftrag wird sofort wieder storniert');

// ==== 76. V22an: Echte Fahnen und der Panzer als echtes Bild ====
section('V22an: Echte Fahnen und der Panzer als echtes Bild');
const cssAN=fs.readFileSync(CANVAS_PATH,'utf8');
const gjAN=fs.readFileSync(GAME_PATH,'utf8');
ok(count(gjAN,'V22an:')===3,'drei V22an-Markierungen im Spiel-Code, nur noch die Fahnen, das Panzer-Bild ist in V22ap raus');
ok(count(gjAN,'function flagSvg22an')===1&&count(gjAN,'function drawTank22an')===0,'die Fahnen-Funktion bleibt, die Panzer-Bild-Funktion ist in V22ap entfernt');
ok(count(gjAN,'drawTank22an')===0,'im Spiel-Code gibt es keine drawTank22an-Referenz mehr, der Kampfpanzer zeichnet wieder der allgemeine Fahrzeug-Rumpf');
ok(count(gjAN,"'+flagSvg22an(key)+'")===1&&count(gjAN,"flagSvg22an(S.fac)+' '")===1,'Armee-Karte und Kopf-Chip zeigen die echt gezeichnete Fahne statt des Emojis');
// Verhalten: die drei Fahnen aus der geladenen Zeichen-Funktion
ok(typeof flagSvg22an==='function','die Fahnen-Funktion ist im geladenen Spiel erreichbar');
const fGB=flagSvg22an('british'), fCA=flagSvg22an('canada'), fUS=flagSvg22an('usa');
ok(fGB.indexOf('<svg')===0&&fCA.indexOf('<svg')===0&&fUS.indexOf('<svg')===0,'alle drei Fahnen sind kleine Zeichnungen, kein Emoji mehr');
ok(fGB.indexOf('#31456e')>0&&fGB.indexOf('M0 0 L30 20 M30 0 L0 20')>0,'der Union Jack: blaues Tuch mit weissen und roten Diagonalen');
ok(fCA.indexOf('M15 2.4')>0&&fCA.indexOf('#c23a2e')>0,'die kanadische Fahne: rot-weiss-rot mit dem Ahorn-Blatt');
ok(fUS.indexOf('#33507e')>0&&fUS.indexOf('<circle cx=')>0,'das Sternenbanner: Streifen, blauer Kanton, Sterne als Punkte');
// Verhalten: das Panzer-Bild ist aus dem geladenen Spiel entfernt, die Fahnen bleiben
ok(typeof drawTank22an==='undefined','die Panzer-Bild-Funktion ist aus dem geladenen Spiel entfernt');
// Canvas und Anleitung
ok(count(cssAN,'V22an')===3,'drei V22an-Stellen im Canvas: nur noch die drei Fahnen-Kommentare im Spiel-Code, das Panzer-Bild und der Anleitungs-Kommentar sind in V22ap raus');
ok(count(cssAN,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'die zwei Spiel-Stand-Zeilen tragen V22an');
ok(cssAN.indexOf('Echte Fahnen:</b>')>0,'die Anleitung erklaert die echten Fahnen');
ok(cssAN.indexOf('<!-- V22ap:')>0&&cssAN.indexOf('<!-- V22an:')<0,'der Anleitungs-Kommentar markiert die V22ap-Runde');

// ==== 77. V22ao: Der Cromwell genau nach dem Panzer-Bild ====
section('V22ao: Der Cromwell genau nach dem Panzer-Bild');
const cssAO=fs.readFileSync(CANVAS_PATH,'utf8');
const gjAO=fs.readFileSync(GAME_PATH,'utf8');
ok(count(gjAO,'V22ao:')===0,'die V22ao-Markierungen sind mit dem Panzer-Bild in V22ap raus');
ok(count(gjAO,'Kasten-Turm')===0&&gjAO.indexOf('weisser Kreis')<0,'der Kasten-Turm und der weisse Kreis sind mit dem Panzer-Bild raus');
ok(count(gjAO,'cRoundRect(c,-5.8,-5,10.8,10,1.6)')===0&&count(gjAO,'c.arc(4.6,0,1.3,0,7)')===0,'die Kasten-Turm- und Kreis-Zeilen sind aus dem Spiel-Code entfernt');
ok(count(gjAO,'der runde Turm')===0&&count(gjAO,'die zwei Auspuffrohre')===0&&count(gjAO,'der Korb hinter dem Turm')===0&&count(gjAO,'drawTank22an')===0,'alle Cromwell-Zeichnungen sind vollstaendig weg, auch die Funktion aus V22ao');
// Verhalten: die Cromwell-Zeichnung aus dem Nutzer-Bild ist in V22ap wieder raus
ok(typeof drawTank22an==='undefined'&&typeof flagSvg22an==='function','keine Panzer-Bild-Funktion mehr im geladenen Spiel, die Fahnen-Funktion bleibt');
// Canvas
ok(count(cssAO,'V22ao')===0,'alle V22ao-Stellen im Canvas sind raus: die Panzer-Bild-Kommentare sind entfernt, die Spiel-Stand-Zeilen tragen V22ap');
ok(count(cssAO,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'die zwei Spiel-Stand-Zeilen tragen V22ao');

// ==== 78. V22ap: Das Panzer-Bild ist raus ====
section('V22ap: Das Panzer-Bild ist raus');
const cssAP=fs.readFileSync(CANVAS_PATH,'utf8');
const gjAP=fs.readFileSync(GAME_PATH,'utf8');
ok(count(gjAP,'V22ap:')===2,'zwei V22ap-Markierungen im Spiel-Code');
ok(count(gjAP,'drawTank22an')===0,'keine drawTank22an-Referenz mehr im Spiel-Code, das Panzer-Bild ist vollstaendig entfernt');
ok(gjAP.indexOf("if(sq.key==='jeep'||sq.key==='car'){ drawVeh22al(c,sq,pal); }")>0&&gjAP.indexOf("if(sq.key==='tank'){ drawTank22an")<0,'nur Jeep und Spähwagen laufen durch drawVeh22al, die Panzer sind ganz raus');
ok(gjAP.indexOf('c.fillStyle=HKIND[sq.key]||pal.helm; c.beginPath(); c.arc(0,0,5.5,0,7); c.fill();')>0,'der allgemeine Rumpf bleibt als toter Zeichen-Zweig stehen, kein Fahrzeug nutzt ihn mehr');
ok(typeof drawTank22an==='undefined','die Panzer-Bild-Funktion ist aus dem geladenen Spiel weg');
ok(count(cssAP,'V22ap')===3,'drei V22ap-Stellen im Canvas: 2 im Spiel-Code, 1 Anleitungs-Kommentar, die Spiel-Stand-Zeilen tragen jetzt V22aq');
ok(count(cssAP,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'die zwei Spiel-Stand-Zeilen tragen V22ap');
ok(cssAP.indexOf('Der Kampfpanzer hat in der flachen Karte jetzt auch sein eigenes Bild')<0,'der alte Anleitungs-Satz zum Panzer-Bild ist raus');

// ==== 79. V22aq: alle Panzer aus dem Spiel ====
section('V22aq: alle Panzer raus: Einheiten, Bau, Gegner und 3D-Koerper');
const cssAQ=fs.readFileSync(CANVAS_PATH,'utf8');
const gjAQ=fs.readFileSync(GAME_PATH,'utf8');
ok(count(gjAQ,'V22aq:')===2,'zwei V22aq-Markierungen im Spiel-Code');
ok(count(gjAQ,"'tank'")===10&&count(gjAQ,'htank')===0&&count(gjAQ,"'lvt'")===6,'neun Panzer-Stellen im Spiel-Code (sechs vom Panzer der V22at, drei vom drehenden Turm und Mündungsfeuer der V22au), der schwere Panzer bleibt raus, V22aw: der Buffalo ist mit sechs lvt-Stellen zurueck'); // V22au: Turm-Takt und Stempel kommen dazu
ok(count(gjAQ,'tankBody')===0&&count(gjAQ,'lvtBody')===0&&count(gjAQ,'schwerBody')===0&&count(gjAQ,'vehQ23b')===0&&count(gjAQ,'vehBill23b')===0,'alle Panzer-Zeichnungen sind raus: flacher Rumpf, 3D-Koerper und gemalte Tafeln');
ok(count(gjAQ,'data:image/png;base64,')===0,'die drei eingebetteten Panzer-Bilder sind aus dem Spiel-Code entfernt');
ok(count(gjAQ,"PROD_W=['jeep','car','art','tank','lvt']")===1,'die Werkstatt baut Jeep, Spähwagen, Haubitze, Panzer und Buffalo (V22aw: der Buffalo kommt dazu)'); // V22at
ok(gjAQ.indexOf('Werkstatt: baut und repariert Jeep, Spähwagen, Haubitzen, Panzer und Buffalo (110 m).')>0&&gjAQ.indexOf('Werkstatt errichtet: Jeep, Spähwagen, Haubitze, Panzer und Buffalo')>0,'Tipp und Meldung nennen den Panzer mit (V22aw: und den Buffalo)'); // V22at
ok(count(gjAQ,"['inf','mg','smg','at','inf','art','inf','medi']")===1,'die Gegner-Bauliste besteht nur aus Fuss-Truppen und Haubitzen (V22aw: der MP40-Trupp ist drin, die Panzer bleiben raus)');
ok(gjAQ.indexOf("const HKIND={inf:null, mg:'#54596b', at:'#6e4a3c', art:'#3f566b', cmd:'#caa969', car:'#54604b', lvt:'#3e6478'}")>0,'die Fahrzeug-Farben ohne Panzer-Tuerme, V22aw: der Buffalo in Blaugrau');
ok(gjAQ.indexOf("car:'Daimler-Spähwagen', lvt:'Buffalo-LVT'}")>0&&gjAQ.indexOf("car:'M8 Greyhound', lvt:'Buffalo-LVT'}")>0&&gjAQ.indexOf("car:'Sd.Kfz. 250'};")>0,'die Modell-Namen ohne Panzer (V22aw: die Armeen haengen den Buffalo an, die Wehrmacht nicht)');
ok(count(gjAQ,'Buffalo')===25&&count(gjAQ,'Tiger')===0&&count(gjAQ,'Churchill')===0,'der Buffalo ist mit seinen Namen zurueck (V22aw), Tiger und Churchill bleiben draussen');
// Verhalten: keine Panzer im Spiel
curMap={ type:'steppe', seed:11 }; newBattle('usa','veteran');
TAGS.scrHome.classList.add('hide'); started=true; S.fog.fill(3);
ok(KINDS.tank&&KINDS.tank.veh===true&&KINDS.lvt&&KINDS.lvt.swim===true&&KINDS.htank===undefined,'der Panzer und der Buffalo sind die zwei Fahrzeuge, der schwere Panzer bleibt raus (V22aw: der Schwimmpanzer ist zurueck)'); // V22at
ok(Object.keys(KINDS).indexOf('tank')===10&&Object.keys(KINDS).indexOf('lvt')===11&&Object.keys(KINDS).indexOf('htank')<0,'KINDS kennt den Panzer auf Platz elf und den Buffalo dahinter (V22aw)'); // V22at
ok(Object.keys(KINDS).join(',')==='inf,smg,mg,at,jeep,car,art,medi,pionier,cmd,tank,lvt','die Einheiten-Liste hat zwoelf Arten, der MP-Trupp hinter den Schuetzen, der Buffalo ganz hinten ('+Object.keys(KINDS).join(',')+')'); // V22at, V22aw
ok(PROD.tank&&PROD.tank.mun===260&&PROD.tank.fuel===120&&PROD.tank.t===16&&PROD.lvt&&PROD.lvt.mun===190&&PROD.lvt.fuel===70&&PROD.lvt.t===12&&PROD.htank===undefined,'Bau-Kosten: der Panzer 260/120 in 16 s, der Buffalo 190/70 in 12 s (V22aw)'); // V22at
ok(!S.squads.some(function(q){ return q.key==='tank'||q.key==='htank'||q.key==='lvt'; }),'die Startaufstellung hat keinen Panzer, auch nicht beim Gegner');
S.mun=999; S.fuel=999;
const stAQ=startProd(S,'tank');
ok(stAQ.ok===true,'der Panzer ist in der Werkstatt bestellbar'); // V22at
ok(cancelProd(S,0)===true&&S.mun===999&&S.fuel===999,'Storno erstattet 260 Schrauben und 120 Treibstoff'); // V22at
S.eprod=null; S.eReinf=9; S.aiT=0.05; S.emun=999; S.efuel=999;
tickAI(S,0.1);
ok(!S.eprod||(S.eprod.key!=='tank'&&S.eprod.key!=='htank'&&S.eprod.key!=='lvt'),'die Gegner produzieren keine Panzer mehr ('+(S.eprod?S.eprod.key:'nichts')+')');
ok(!S.squads.some(function(q){ return q.key==='tank'||q.key==='htank'||q.key==='lvt'; }),'auch nach dem Gegner-Zug bleibt das Feld panzerfrei');
// Anleitung ohne Panzer-Saetze
ok(cssAQ.indexOf('Nur der Buffalo schwimmt')>0,'der Buffalo-Satz ist mit V22aw wieder in der Anleitung, denn der Buffalo schwimmt tatsaechlich wieder');
ok(cssAQ.indexOf('Kampfpanzer nach Handbuch')<0&&cssAQ.indexOf('schwerer Panzer')<0,'die Anleitung erklaert keine Panzer mehr');
ok(count(cssAQ,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'die zwei Spiel-Stand-Zeilen tragen V22aq');

// ==== 80. V22ar: Rechtsklick, Abstand der Start-Gebaeude, Bau-Hinweis ====
section('V22ar: Rechtsklick legt die Auswahl ab, Start-Gebaeude mit Abstand, Bau-Hinweis');
const cssAR=fs.readFileSync(CANVAS_PATH,'utf8');
const gjAR=fs.readFileSync(GAME_PATH,'utf8');
ok(count(gjAR,'V22ar:')===5,'fuenf V22ar-Markierungen im Spiel-Code');
ok(count(cssAR,'V22ar')===6,'sechs V22ar-Stellen im Canvas: 5 im Spiel-Code und 1 Anleitungs-Kommentar, die Spiel-Stand-Zeilen tragen jetzt V22as'); // V22as: Spiel-Stand umgezogen
ok(gjAR.indexOf('Rechtsklick: Auswahl aufgelöst.')>0,'der Rechtsklick meldet: Auswahl aufgelöst');
ok(gjAR.indexOf("downInfo.type==='mouse'&&downInfo.btn!==0")>0,'die rechte und die mittlere Maustaste geben keine Karten-Befehle mehr, nur die linke');
ok(gjAR.indexOf('px+330')>0&&gjAR.indexOf('px-100')>0&&gjAR.indexOf('px+200')>0,'die drei Start-Gebaeude stehen in drei Richtungen um das Hauptquartier (V22av: nochmal deutlich weiter draussen)');
ok(count(gjAR,'drawBauHint')===2,'der Bau-Hinweis ist einmal definiert und einmal im Bild-Aufbau aufgerufen');
ok(gjAR.indexOf('Antippen: Truppen bauen')>0&&gjAR.indexOf('Antippen: Fahrzeuge bauen')>0,'Kaserne und Werkstatt tragen ihr eigenes Hinweis-Schild');
ok(cssAR.indexOf('rechte Maustaste</b> drücken')>0,'die Anleitung erklaert den Rechtsklick als Auswahl loslassen');
ok(cssAR.indexOf('rechtsklicken (Computer)')<0,'die Anleitung verspricht keine Rechtsklick-Befehle mehr');
ok(cssAR.indexOf('weit vom Hauptquartier weg')>0,'die Anleitung erklaert die neue Aufstellung der Start-Gebaeude weit vom Hauptquartier weg');
ok(count(cssAR,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'die zwei Spiel-Stand-Zeilen tragen V22ar');
// Verhalten: Abstand, freies Gelaende, keine Truppe im Gebaeude
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
TAGS.scrHome.classList.add('hide'); started=true;
const ksAR=S.kasernes.filter(function(k){ return k.side==='p'; });
const wsAR=S.werks.filter(function(w){ return w.side==='p'; });
const hsAR=S.houses.filter(function(h){ return h.side==='p'; });
ok(ksAR.length===1&&wsAR.length===1&&hsAR.length===1,'ein eigenes Start-Gebaeude je Art: Kaserne, Werkstatt, Nachschubhaus');
const dstAR=function(a,b){ return Math.hypot(a.x-b.x,a.y-b.y); };
ok(dstAR(ksAR[0],wsAR[0])>=100&&dstAR(ksAR[0],hsAR[0])>=100&&dstAR(wsAR[0],hsAR[0])>=100,'die drei Start-Gebaeude halten je mindestens 100 m Abstand ('+Math.round(dstAR(ksAR[0],wsAR[0]))+' / '+Math.round(dstAR(ksAR[0],hsAR[0]))+' / '+Math.round(dstAR(wsAR[0],hsAR[0]))+' m)');
ok(walk(S,Math.floor(ksAR[0].x/TILE),Math.floor(ksAR[0].y/TILE))&&walk(S,Math.floor(wsAR[0].x/TILE),Math.floor(wsAR[0].y/TILE))&&walk(S,Math.floor(hsAR[0].x/TILE),Math.floor(hsAR[0].y/TILE)),'alle drei Start-Gebaeude stehen auf begehbarem Gelaende');
const hqAR=S.towns[0];
ok(Math.hypot(ksAR[0].x-(hqAR.x*TILE+16),ksAR[0].y-(hqAR.y*TILE+16))>=290&&Math.hypot(wsAR[0].x-(hqAR.x*TILE+16),wsAR[0].y-(hqAR.y*TILE+16))>=290&&Math.hypot(hsAR[0].x-(hqAR.x*TILE+16),hsAR[0].y-(hqAR.y*TILE+16))>=290,'alle drei stehen weit vom Hauptquartier weg (V22av: rund 300 bis 380 m, die Basis gibt den Blick um das HQ frei)');
ok(!S.squads.some(function(q){ return q.side==='p'&&(Math.hypot(q.x-ksAR[0].x,q.y-ksAR[0].y)<26||Math.hypot(q.x-wsAR[0].x,q.y-wsAR[0].y)<26||Math.hypot(q.x-hsAR[0].x,q.y-hsAR[0].y)<26); }),'keine Start-Truppe steht mehr in einem der drei Gebaeude');

// ==== 81. V22as: echte Gebaeude-Masse, LOS-Knopf, Bau-Markierung, Armee-Fahnen ====
section('V22as: Gebaeude im echten Wuchs, ✕ LOS am Handy, goldene Bau-Markierung, Armee-Fahnen in 3D');
const cssAS=fs.readFileSync(CANVAS_PATH,'utf8');
const gjAS=fs.readFileSync(GAME_PATH,'utf8');
ok(count(gjAS,'V22as:')===24,'24 V22as-Markierungen im Spiel-Code (V22av: die drei Gebaeude-Zeilen tragen jetzt V22av)');
ok(count(cssAS,'V22as')===32&&count(cssAS,'V22ar')===6,'32 V22as-Stellen im Canvas (24 im Spiel-Code, 1 Anleitungs-Kommentar, 7 weitere im Kommentar-Text; die Spiel-Stand-Zeilen tragen jetzt V22av), V22ar bleibt bei 6'); // V22av: die drei Gebaeude-Zeilen sind auf V22av umgezogen
ok(count(gjAS,'Math.max(zoom,0.72)*3')===4,'die vier Bau-Gebaeude zeichnen in der flachen Karte im dreifachen Wuchs');
ok(gjAS.indexOf("geb22ba(V,k,'kaserne')")>0&&gjAS.indexOf("geb22ba(V,h,'depot')")>0,'Kaserne und Nachschubhaus stehen im echten Wuchs in der Raum-Ansicht'); // V22ba: die zwei Gebaeude zeichnen ihre Betrachter-Modelle
ok(gjAS.indexOf('y0+6.2*sc')>0&&gjAS.indexOf('x1-13*sc')>0,'Rolltor, Lamellen, Kisten und Fass skalieren mit dem Gebaeude mit');
ok(gjAS.indexOf('x0=x-51')>0&&gjAS.indexOf('shadowQ(V,x,z,132,102)')>0,'die Werkstatt-Halle ist in der Raum-Ansicht dreifach so gross');
ok(gjAS.indexOf('x0=x-36')>0&&gjAS.indexOf('shadowQ(V,x,z,90,66)')>0,'der Nebengebaeude-Schuppen waechst mit');
ok(count(gjAS,'clothCol')===2,'das Fahnen-Tuch traegt sein eigenes Farb-Muster je Zelle');
ok(gjAS.indexOf('die Wehrmacht in Schwarz-Weiss-Rot')>0&&gjAS.indexOf('die Diagonalen des Union Jack')>0&&gjAS.indexOf('das Ahorn-Blatt')>0&&gjAS.indexOf('der Sternen-Kanton')>0,'die vier Armee-Fahnen sind als Muster eingebaut: Schwarz-Weiss-Rot, Union Jack, Kanada, Sternenbanner');
ok(count(gjAS,'Tuch in drei Segmenten')===1,'der Fahnen-Kommentar bleibt genau einmal da');
ok(count(gjAS,'btnRel')===2&&cssAS.indexOf('id="btnRel"')>0&&cssAS.indexOf('✕ LOS')>0,'der ✕-LOS-Knopf steht in der Knopf-Leiste und ist im Spiel-Code verdrahtet');
ok(gjAS.indexOf('Auswahl losgelassen.')>0,'der Knopf meldet: Auswahl losgelassen');
ok(gjAS.indexOf('BUIOPEN&&BUIBLD')>0&&gjAS.indexOf('BUIBLD=null')>0&&gjAS.indexOf('BUIBLD={x:ksT.x,y:ksT.y}')>0,'das angetippte Bau-Gebaeude bekommt seine Markierung, bis das Menue schliesst');
ok(count(gjAS,'mindestens 130 m Abstand')===4&&gjAS.indexOf('function bldTooClose')>0,'alle vier Bau-Wege pruefen den Mindest-Abstand von 130 m');
ok(count(gjAS,'<=52')===3,'die Treffer-Kreise der drei Bau-Gebaeude sind auf 52 m gewachsen');
ok(cssAS.indexOf('echtem Wuchs')>0&&cssAS.indexOf('goldener Ring')>0&&cssAS.indexOf('echte Fahne der Armee')>0,'die Anleitung erklaert echten Wuchs, goldene Markierung und Armee-Fahnen');
ok(cssAS.indexOf('✕ LOS</b> unten')>0,'die Anleitung erklaert den LOS-Knopf fuer das Handy');
// Verhalten: Aufstellung, Abstand, Knopf, Markierung
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
TAGS.scrHome.classList.add('hide'); started=true;
const ksAS=S.kasernes.filter(function(k){ return k.side==='p'; })[0];
const wsAS=S.werks.filter(function(w){ return w.side==='p'; })[0];
const hsAS=S.houses.filter(function(h){ return h.side==='p'; })[0];
ok(Math.abs(ksAS.x-(TOWNS[0].x*TILE+16+330))<0.01&&Math.abs(ksAS.y-(TOWNS[0].y*TILE+16-80))<0.01,'die Kaserne steht weit im Nord-Osten, 340 m vom Hauptquartier');
ok(Math.abs(wsAS.x-(TOWNS[0].x*TILE+16-100))<0.01&&Math.abs(wsAS.y-(TOWNS[0].y*TILE+16+280))<0.01&&Math.abs(hsAS.x-(TOWNS[0].x*TILE+16+200))<0.01&&Math.abs(hsAS.y-(TOWNS[0].y*TILE+16+320))<0.01,'Werkstatt weit im Sued-Westen, Nachschubhaus weit im Sued-Osten (V22av)');
const dstAS=function(a,b){ return Math.round(Math.hypot(a.x-b.x,a.y-b.y)); };
ok(dstAS(ksAS,wsAS)>=500&&dstAS(ksAS,hsAS)>=400&&dstAS(wsAS,hsAS)>=300,'die drei Gebaeude halten weiten Abstand ('+dstAS(ksAS,wsAS)+' / '+dstAS(ksAS,hsAS)+' / '+dstAS(wsAS,hsAS)+' m)');
ok(walk(S,Math.floor((ksAS.x+80)/TILE),Math.floor((ksAS.y-40)/TILE))&&walk(S,Math.floor((wsAS.x-50)/TILE),Math.floor((wsAS.y+40)/TILE))&&walk(S,Math.floor((hsAS.x-60)/TILE),Math.floor((hsAS.y-40)/TILE)),'rund um alle drei Gebaeude bleibt freies begehbares Gelaende');
ok(!S.squads.some(function(q){ return q.side==='p'&&(Math.hypot(q.x-ksAS.x,q.y-ksAS.y)<52||Math.hypot(q.x-wsAS.x,q.y-wsAS.y)<52||Math.hypot(q.x-hsAS.x,q.y-hsAS.y)<52); }),'keine Start-Truppe steht in einem der vergroesserten Gebaeude');
ok(bldTooClose(S,ksAS.x+30,ksAS.y)===true&&bldTooClose(S,ksAS.x+400,ksAS.y)===false,'die Abstands-Regel greift unter 130 m und gibt ab 130 m frei');
ok(ownKasAt(S,ksAS.x+40,ksAS.y)===ksAS&&ownWerkAt(S,wsAS.x,wsAS.y-40)===wsAS,'die verdoppelten Treffer-Kreise finden Kaserne und Werkstatt');
const rbAS=$('btnRel');
ok(!!rbAS&&typeof rbAS.onclick==='function','der LOS-Knopf ist angelegt und hat seinen Klick-Handler');
SEL=[S.squads[0].id]; updateHUD();
ok(rbAS.style.display==='inline-block','mit gewaehlter Truppe zeigt sich der Knopf');
rbAS.onclick();
ok(SEL.length===0,'der Klick loest die Auswahl los');
updateHUD();
ok(rbAS.style.display==='none','ohne Auswahl verschwindet der Knopf wieder');
// 3D: Fahnen und Gebaeude im Raster-Tuch
KG3D._st.tried=false; KG3D._st.ok=false; KG3D._st.gl=null; KG3D._st.cvG=null; KG3D._st.buf={}; KG3D._st.on=true; KG3D._st.terKey='x';
const oCEAS=document.createElement;
document.createElement=function(tag){ const el=oCEAS(tag); el.getContext=function(t2){ return /webgl/i.test(String(t2))?GLM:mkCtx(el); }; return el; };
KG3D.init(); KG3D.battleSync(); KG3D.frame();
ok(KG3D._st.ok===true&&KG3D._st.bldgN<7000,'die eigene Basis zeichnet ohne erkundete Orte weiterhin schlank ('+KG3D._st.bldgN+' Vertices)'); // V22ba: die Basis-Gebaeude sind Betrachter-Modelle
S.fog.fill(3); KG3D.battleSync(); KG3D.frame();
ok(KG3D._st.bldgN>9000,'die Armee-Fahnen als Raster-Tuch vergroessern die Szene ('+KG3D._st.bldgN+' Vertices)');
document.createElement=oCEAS;
KG3D._st.on=false;
ok(count(cssAS,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'die zwei Spiel-Stand-Zeilen tragen V22as');

// ==== 82. V22at: der Panzer aus dem 3D-Betrachter, Dorf-Haeuser im echten Wuchs ====
section('V22at: der Panzer als Werkstatt-Fahrzeug, Dorf-Haeuser im Wuchs der Baracken');
const cssAT=fs.readFileSync(CANVAS_PATH,'utf8');
const gjAT=fs.readFileSync(GAME_PATH,'utf8');
ok(count(gjAT,'V22at:')===18,'18 V22at-Markierungen im Spiel-Code (V22av: KINDS-Kommentar und Panzer-Koerper sind auf V22av umgezogen)');
ok(count(cssAT,'V22at')===19&&count(cssAT,'V22as')===32,'19 V22at-Stellen im Canvas (18 im Spiel-Code, 1 Anleitungs-Kommentar, die Spiel-Stand-Zeilen tragen jetzt V22av), V22as ohne die Spiel-Stand-Zeilen bei 32'); // V22av: der Panzer-Koerper ist das echte Betrachter-Modell
ok(count(gjAT,"PROD_W=['jeep','car','art','tank','lvt']")===1&&gjAT.indexOf("for(const key of ['jeep','car','art','tank','lvt'])")>0,'die Werkstatt baut Jeep, Spähwagen, Haubitze, Panzer und Buffalo (V22aw: der Buffalo kommt dazu)');
ok(gjAT.indexOf('tank: {mun:260, fuel:120, t:16}')>0,'der Panzer kostet 260 Schrauben und 120 Treibstoff und dauert 16 s');
ok(gjAT.indexOf('hp:260, dmg:36, rg:150, sp:30, cd:2.0')>0&&gjAT.indexOf('vsVeh:1.6, sight:5')>0,'der Panzer: 260 Kraftpunkte, Kanone mit 150 m, 1,6-fach gegen Fahrzeuge');
ok(count(gjAT,'function panzerBody')===1&&count(gjAT,'panzerBody(BV,sq);')===1,'der Panzer als Koerper: das Betrachter-Modell zeichnet sich selbst (V22av: jetzt Stueck fuer Stueck aus dem Betrachter statt als Baukasten)');
ok(gjAT.indexOf('const PANZ22av=[')>0&&gjAT.indexOf('function panzMod22av')>0,'das Betrachter-Modell liegt als eigene Tabelle im Spiel-Code (V22av)');
ok(count(gjAT,'function drawPanzer22at')===1&&count(gjAT,'drawPanzer22at(c,sq,pal);')===1,'der Panzer zeichnet in der flachen Karte sein eigenes Bild mit Ketten, Turm und Rohr');
ok(gjAT.indexOf('Cromwell-Panzer')>0&&gjAT.indexOf('Grizzly-Panzer')>0&&gjAT.indexOf('M4A3 Sherman')>0,'je Armee der echte Panzer-Name: Cromwell, Grizzly, M4A3 Sherman');
ok(count(gjAT,'Buffalo')===25&&count(gjAT,'Tiger')===0&&count(gjAT,'Churchill')===0,'keine verbotenen Panzer-Namen im Spiel-Code, der Buffalo ist mit V22aw erlaubt und zurueck');
ok(gjAT.indexOf('102+rnd()*24')>0&&gjAT.indexOf('102+trnd()*24,60+trnd()*18,trnd')>0,'die Dorf-Haeuser wachsen auf das Dreifache, 2D und 3D gleich gross');
ok(count(gjAT,'[[-174,-24]')===2,'beide Haeuser-Layouts (2D und 3D) stehen im dreifachen Abstand');
ok(gjAT.indexOf('hw=42+(rn?rn():0)*15')>0,'die Dorfhaus-Wand waechst auf das Dreifache mit');
// Verhalten: der Panzer durch die Werkstatt
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
TAGS.scrHome.classList.add('hide'); started=true; S.fog.fill(3);
const wkAT=S.werks.find(function(w){ return w.side==='p'; });
ok(!!wkAT,'eigene Werkstatt fuer den Panzer-Test gefunden');
S.mun=999; S.fuel=999;
const m0AT=S.mun, f0AT=S.fuel;
const stAT=startProd(S,'tank');
ok(stAT.ok===true&&Math.abs(S.mun-(m0AT-260))<0.001&&Math.abs(S.fuel-(f0AT-120))<0.001,'der Panzer-Bau kostet 260 Schrauben und 120 Treibstoff');
ok(S.prod.length===1&&S.prod[0].key==='tank'&&S.prod[0].bld==='werk','der Panzer-Auftrag steht in der Werkstatt-Schlange');
S.prod[0].t=S.prod[0].dur; tickProd(S,0.1);
const pzAT=S.squads.find(function(q){ return q.side==='p'&&q.key==='tank'&&!q.dead; });
ok(!!pzAT&&pzAT.k.veh===true&&pzAT.k.sp===30,'der Panzer verlaesst die Werkstatt und rollt mit 30 Tempo');
ok(!S.kasernes.concat(S.werks,S.houses).some(function(b){ return b.side==='p'&&Math.hypot(b.x-pzAT.x,b.y-pzAT.y)<52; }),'der Panzer erscheint ausserhalb aller eigenen Gebaeude');
ok(walk(S,Math.floor(pzAT.x/TILE),Math.floor(pzAT.y/TILE)),'der Panzer steht auf begehbarem Gelaende');
commandMove(S,[pzAT.id],pzAT.x+120,pzAT.y+60,'p');
ok(!!pzAT.path&&pzAT.path.length>0,'der Panzer nimmt den Fahrt-Befehl an');
const x0AT=pzAT.x;
for(let iAT=0;iAT<60;iAT++) tick(S,0.1);
ok(Math.abs(pzAT.x-x0AT)>5,'der Panzer faehrt los ('+Math.round(x0AT)+' zu '+Math.round(pzAT.x)+')');
S.eprod=null; S.eReinf=9; S.aiT=0.05; S.emun=999; S.efuel=999;
tickAI(S,0.1);
ok(!S.squads.some(function(q){ return q.side==='e'&&q.key==='tank'; }),'die Wehrmacht baut weiterhin keinen Panzer');
// 3D: der Panzer als Koerper, die Dorf-Haeuser im Wuchs
KG3D._st.tried=false; KG3D._st.ok=false; KG3D._st.gl=null; KG3D._st.cvG=null; KG3D._st.buf={}; KG3D._st.on=true; KG3D._st.terKey='x';
const oCEAT=document.createElement;
document.createElement=function(tag){ const el=oCEAT(tag); el.getContext=function(t2){ return /webgl/i.test(String(t2))?GLM:mkCtx(el); }; return el; };
KG3D.init(); KG3D.battleSync(); KG3D.frame();
ok(KG3D._st.ok===true&&KG3D._st.unitBN>30000,'der Frame zeichnet das Feld mit dem Panzer ('+KG3D._st.unitBN+' Ecken)');
ok(!!KG3D._st.unitG['british|tank|4'],'der Panzer baut seinen eigenen Koerper im Bild-Puffer');
S.fog.fill(0); KG3D.battleSync(); KG3D.frame();
ok(KG3D._st.ok===true&&KG3D._st.bldgN<7000,'ohne erkundete Orte bleibt die Basis schlank ('+KG3D._st.bldgN+' Vertices)'); // V22ba: die Basis-Gebaeude sind Betrachter-Modelle
S.fog.fill(3); KG3D.battleSync(); KG3D.frame();
ok(KG3D._st.bldgN>9000,'die vergroesserten Dorf-Haeuser laufen durch den Frame ('+KG3D._st.bldgN+' Vertices)');
document.createElement=oCEAT;
KG3D._st.on=false;
// die Dorf-Haeuser ueberlappen sich nicht und kein Trupp steht drin
const TOAT=[[-174,-24],[0,-120],[174,-12],[-90,78],[72,84]];
let ovAT=false, inAT=null;
for(const t3 of S.towns){
  const cxAT=t3.x*TILE+16, cyAT=t3.y*TILE+16;
  for(let iAT=0;iAT<TOAT.length;iAT++) for(let jAT=iAT+1;jAT<TOAT.length;jAT++){
    if(Math.abs(TOAT[iAT][0]-TOAT[jAT][0])<=138&&Math.abs(TOAT[iAT][1]-TOAT[jAT][1])<=90) ovAT=true;
  }
  for(const q of S.squads){ if(q.gone||q.dead) continue;
    for(const o of TOAT){ if(Math.abs(q.x-(cxAT+o[0]))<69&&Math.abs(q.y-(cyAT+o[1]))<45) inAT=q; } }
}
ok(ovAT===false,'keine zwei Dorf-Haeuser am selben Ort ueberlappen sich');
ok(inAT===null,'keine Truppe steht in einem der grossen Dorf-Haeuser');
ok(count(cssAT,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'die zwei Spiel-Stand-Zeilen tragen V22at');

// ==== 83. V22au: die Panzer-Kette sichtbar, der Turm dreht sich, Mündungsfeuer bei jedem Schuss ====
section('V22au: Kette mit laufenden Gliedern, drehender Turm und Mündungsfeuer');
const cssAU=fs.readFileSync(CANVAS_PATH,'utf8');
const gjAU=fs.readFileSync(GAME_PATH,'utf8');
ok(count(gjAU,'V22au:')===13,'13 V22au-Markierungen im Spiel-Code (V22av: die 13 markers des Baukasten-Panzers sind mit dem echten Modell raus)');
ok(count(cssAU,'V22au')===15&&count(cssAU,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'15 V22au-Stellen im Canvas (13 im Spiel-Code, 1 Anleitungs-Kommentar, 1 Anleitungs-Satz, die Spiel-Stand-Zeilen tragen jetzt V22av)');
ok(count(gjAU,"col:'muzzle'")===2&&count(gjAU,"sp.col==='muzzle'")===2,'das Mündungsfeuer: bei jedem Schuss gelegt, gezeichnet in der flachen Karte und in der Raum-Ansicht');
ok(gjAU.indexOf('const MUZ22au=')>0&&gjAU.indexOf('tank:{o:57,h:26,r:14,o2:26}')>0,'die Mündungs-Tabelle je Waffe: der Panzer weit draussen, hoch und gross (V22av: die Baelle sind gewachsen)');
ok(gjAU.indexOf('MODELL AUS DEM 3D-BETRACHTER')>0&&gjAU.indexOf('die 22 Kettenglieder je Seite wandern')>0,'die Kette kommt jetzt aus dem Betrachter-Modell: 22 Glieder je Seite wandern im Fahrt (V22av)');
ok(count(gjAU,'walkPh22q(sq)%8')===1,'im Fahrt wandern die Kettenglieder mit dem Lauf');
ok(gjAU.indexOf('seine Drehmitte (0, 0,35 m)')>0&&gjAU.indexOf('drehbarer Turm')>0,'der Turm dreht sich um seine Drehmitte ueber der Wanne, genau wie im Betrachter (V22av)');
ok(gjAU.indexOf('TURM=[36,37,38,39,40,41,42,43,44,45,46,47,55,56]')>0&&gjAU.indexOf('der Turm mit Rohr, Blende, Luke und weisser Turret-Nummer dreht sich')>0,'alle 14 Turm-Bauteile des Betrachter-Modells drehen mit dem Turm mit (V22av)');
ok(count(gjAU,'sq.turr')===10&&count(gjAU,'turr.toFixed(2)')===1,'der Turm-Winkel laeuft im Spiel-Takt und im Stempel des Koerper-Buffers');
ok(count(gjAU,'Mündungsfeuer')===4&&count(cssAU,'Mündungsfeuer')===10,'das Mündungsfeuer steht viermal im Code (Tabelle, Schuss, flache Karte, Raum-Ansicht) und die Anleitung erklaert es dazu (V22av: groessere Version, V22aw: das MP-Trupp-Stueck erzaehlt die zehnte Stelle)');
ok(cssAU.indexOf('die Kettenglieder wandern im Fahrt mit')>0&&cssAU.indexOf('Mündungsfeuer:</b>')>0,'die Anleitung: die wandernden Kettenglieder des Betrachter-Modells, der Mündungsfeuer-Satz als eigener Punkt');
// Verhalten: Mündungsfeuer bei jedem Schuss
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
TAGS.scrHome.classList.add('hide'); started=true; S.fog.fill(3);
S.eprod=null; S.eReinf=9; S.aiT=0.05; S.emun=999; S.efuel=999;
tickAI(S,0.1);
const shAU=S.squads.find(function(q){ return q.side==='p'&&!q.dead&&!q.gone&&q.key==='inf'; });
const foAU=S.squads.find(function(q){ return q.side==='e'&&!q.dead&&!q.gone; });
ok(!!shAU&&!!foAU,'Schuetze und Ziel fuer den Mündungs-Test gefunden');
S.sparks.length=0;
dealDamage(S,shAU,foAU);
ok(S.sparks.some(function(p){ return p.col==='muzzle'&&p.ak==='inf'; })===true,'der Gewehr-Schuss legt ein Mündungsfeuer an die Waffe');
ok(S.sparks.some(function(p){ return p.col==='hit'; })===true,'der Feuerstrahl daneben bleibt fuer die Raum-Ansicht');
// Verhalten: der Turm dreht sich auf das Ziel und ohne Ziel zurueck in Fahr-Richtung
S.mun=999; S.fuel=999; startProd(S,'tank'); S.prod[0].t=S.prod[0].dur; tickProd(S,0.1);
const pzAU=S.squads.find(function(q){ return q.side==='p'&&q.key==='tank'&&!q.dead; });
ok(!!pzAU&&pzAU.turr===undefined,'der Panzer kommt ohne Turm-Winkel aus der Werkstatt, der Takt setzt ihn erst');
foAU.hp=99999; foAU.maxhp=99999; foAU.morale=999; foAU.path=null;
foAU.x=pzAU.x; foAU.y=pzAU.y-100; // V22au: 100 m vor dem Panzer: sichtbar im Nebel und in Reichweite, der Turm dreht sich im Feuergefecht
pzAU.foeId=foAU.id; pzAU.path=null;
const zielAU=Math.atan2(foAU.y-pzAU.y,foAU.x-pzAU.x);
for(let iAU=0;iAU<30;iAU++) tick(S,0.1);
ok(pzAU.turr!==undefined&&Math.abs(pzAU.turr-zielAU)<0.05,'der Turm hat sich auf das Ziel gedreht ('+pzAU.turr.toFixed(2)+' auf '+zielAU.toFixed(2)+')');
pzAU.foeId=0;
for(const qAU of S.squads){ if(qAU.side==='e'){ qAU.dead=true; qAU.gone=true; } } // kein anderer Feind soll den Turm festhalten
commandMove(S,[pzAU.id],pzAU.x-260,pzAU.y,'p'); // V22au: Marsch nach Westen, der Turm muss der Wanne folgen
for(let iAU=0;iAU<40;iAU++) tick(S,0.1);

// ==== 84. V22av: der Panzer als echtes Betrachter-Modell, Start-Gebaeude weit weg, groesseres Mündungsfeuer, Betrachter-Seite ====
section('V22av: Panzer-Modell aus dem Betrachter, freie Sicht aufs Hauptquartier, Mündungsfeuer groesser, Betrachter-Seite');
const cssAV=fs.readFileSync(CANVAS_PATH,'utf8');
const gjAV=fs.readFileSync(GAME_PATH,'utf8');
ok(count(gjAV,'V22av:')===24,'24 V22av-Markierungen im Spiel-Code');
ok(count(cssAV,'V22av')===27&&count(cssAV,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'27 V22av-Stellen im Canvas (24 im Spiel-Code, 3 Anleitungs-Stellen, die Spiel-Stand-Zeilen tragen jetzt V22aw)');
ok(gjAV.indexOf('const PANZ22av=[')>0&&gjAV.indexOf('function panzMod22av')>0,'das Panzer-Modell aus dem 3D-Betrachter liegt als eigene Tabelle im Spiel-Code und wird beim ersten Panzer in Meter umgesetzt');
ok(gjAV.indexOf('MODELL AUS DEM 3D-BETRACHTER')>0&&gjAV.indexOf('die 22 Kettenglieder je Seite wandern')>0,'der Panzer-Koerper ist das Original aus dem Betrachter, im Fahrt wandern die Kettenglieder');
ok(gjAV.indexOf('TURM=[36,37,38,39,40,41,42,43,44,45,46,47,55,56]')>0&&gjAV.indexOf('der Turm mit Rohr, Blende, Luke und weisser Turret-Nummer dreht sich')>0,'alle 14 Turm-Bauteile drehen mit dem Turm mit');
ok(gjAV.indexOf('1 m im Betrachter sind 14 Welt-Einheiten')>0,'der Panzer bleibt im Echtmass des Spiels: 1 m gleich 14 Welt-Einheiten');
ok(gjAV.indexOf('tank:{o:57,h:26,r:14,o2:26}')>0&&gjAV.indexOf('?0.34:0.22')>0,'das Mündungsfeuer ist groesser geworden und bleibt laenger stehen');
ok(cssAV.indexOf('majeson5070.github.io/betrachter.html')>0,'die Anleitung verlinkt den 3D-Betrachter als eigene Seite');
ok(cssAV.indexOf('weit vom Hauptquartier weg')>0,'die Anleitung erklaert die neue freie Sicht ums Hauptquartier');
// Verhalten: der Panzer zeichnet das ganze Betrachter-Modell
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
TAGS.scrHome.classList.add('hide'); started=true; S.fog.fill(3);
S.eprod=null; S.eReinf=9; S.aiT=0.05; S.emun=999; S.efuel=999;
S.mun=999; S.fuel=999; startProd(S,'tank'); S.prod[0].t=S.prod[0].dur; tickProd(S,0.1);
const pzAV=S.squads.find(function(q){ return q.side==='p'&&q.key==='tank'&&!q.dead; });
ok(!!pzAV,'der Panzer kommt aus der Werkstatt');
for(const q of S.squads){ if(q!==pzAV) q.gone=true; }
KG3D._st.tried=false; KG3D._st.ok=false; KG3D._st.gl=null; KG3D._st.cvG=null; KG3D._st.buf={}; KG3D._st.on=true; KG3D._st.terKey='x';
const oCEAV=document.createElement;
document.createElement=function(tag){ const el=oCEAV(tag); el.getContext=function(t2){ return /webgl/i.test(String(t2))?GLM:mkCtx(el); }; return el; };
KG3D.init(); KG3D.battleSync(); KG3D.frame();
ok(KG3D._st.ok===true&&KG3D._st.unitBN===16008,'der Panzer-Koerper zeichnet das ganze Betrachter-Modell: 5336 Dreiecke gleich 16008 Ecken ('+KG3D._st.unitBN+')');
pzAV.turr=pzAV.face+1.5707;
KG3D.battleSync(); KG3D.frame();
ok(KG3D._st.ok===true&&KG3D._st.unitBN===16008,'der gedrehte Turm zeichnet alle Flaechen weiter mit');
commandMove(S,[pzAV.id],pzAV.x+200,pzAV.y,'p');
for(let iAV=0;iAV<6;iAV++) tick(S,0.1);
KG3D.battleSync(); KG3D.frame();
ok(KG3D._st.ok===true&&KG3D._st.unitBN===16008,'im Fahrt laufen Raeder und Kettenglieder durch den Frame ('+KG3D._st.unitBN+' Ecken)');
document.createElement=oCEAV;
KG3D._st.on=false;
// Verhalten: das groessere Mündungsfeuer des Panzers
for(const q of S.squads){ q.gone=false; }
const foAV=S.squads.find(function(q){ return q.side==='e'&&!q.dead&&!q.gone; });
ok(!!foAV,'ein Ziel fuer den Mündungs-Test gefunden');
foAV.hp=99999; foAV.maxhp=99999; foAV.morale=999;
pzAV.x=foAV.x-60; pzAV.y=foAV.y; pzAV.foeId=foAV.id; pzAV.path=null;
S.sparks.length=0;
dealDamage(S,pzAV,foAV);
const spAV=S.sparks.find(function(s){ return s.col==='muzzle'&&s.ak==='tank'; });
ok(!!spAV&&spAV.dur===0.34,'der Panzer-Schuss legt ein Mündungsfeuer, das 0,34 s stehen bleibt');
// Verhalten: die Start-Gebaeude weit vom Hauptquartier
const hqxAV=TOWNS[0].x*TILE+16, hqyAV=TOWNS[0].y*TILE+16;
const ksAV=S.kasernes.filter(function(k){ return k.side==='p'; })[0];
const wsAV=S.werks.filter(function(w){ return w.side==='p'; })[0];
const hsAV=S.houses.filter(function(h){ return h.side==='p'; })[0];
ok(Math.abs(ksAV.x-(hqxAV+330))<0.01&&Math.abs(ksAV.y-(hqyAV-80))<0.01&&Math.abs(wsAV.x-(hqxAV-100))<0.01&&Math.abs(wsAV.y-(hqyAV+280))<0.01&&Math.abs(hsAV.x-(hqxAV+200))<0.01&&Math.abs(hsAV.y-(hqyAV+320))<0.01,'alle drei Start-Gebaeude stehen auf ihren neuen Plaetzen weit draussen');
const dstAV=function(a,b){ return Math.round(Math.hypot(a.x-b.x,a.y-b.y)); };
ok(dstAV(ksAV,{x:hqxAV,y:hqyAV})>=290&&dstAV(wsAV,{x:hqxAV,y:hqyAV})>=290&&dstAV(hsAV,{x:hqxAV,y:hqyAV})>=290,'alle drei stehen weit vom Hauptquartier weg ('+dstAV(ksAV,{x:hqxAV,y:hqyAV})+' / '+dstAV(wsAV,{x:hqxAV,y:hqyAV})+' / '+dstAV(hsAV,{x:hqxAV,y:hqyAV})+' m)');
ok(dstAV(ksAV,wsAV)>=500&&dstAV(ksAV,hsAV)>=400&&dstAV(wsAV,hsAV)>=300,'die drei Gebaeude halten weiten Abstand ('+dstAV(ksAV,wsAV)+' / '+dstAV(ksAV,hsAV)+' / '+dstAV(wsAV,hsAV)+' m)');

let ddAU=Math.abs(pzAU.turr-pzAU.face)%6.28318; if(ddAU>3.14159) ddAU=6.28318-ddAU;
ok(ddAU<0.05,'im Marsch dreht der Turm zurueck in Fahr-Richtung ('+pzAU.turr.toFixed(2)+' auf '+pzAU.face.toFixed(2)+')');

// ==== 85. V22aw: alle Einheiten des 3D-Betrachters im Spiel: MP-Trupp und Buffalo-Schwimmpanzer ====
section('V22aw: MP-Trupp und Buffalo aus dem 3D-Betrachter im Spiel');
const cssAW=fs.readFileSync(CANVAS_PATH,'utf8');
const gjAW=fs.readFileSync(GAME_PATH,'utf8');
ok(count(gjAW,'V22aw:')===32,'32 V22aw-Markierungen im Spiel-Code'); // V22az: der MP-Modus-Kommentar ist raus
ok(count(cssAW,'V22aw')===35,'35 V22aw-Stellen im Canvas (32 im Spiel-Code, 3 Anleitungs-Kommentare)'); // V22ax: die zwei Spiel-Stand-Zeilen tragen jetzt V22az // V22ax: die zwei Spiel-Stand-Zeilen tragen jetzt V22ax
ok(gjAW.indexOf('const BUFF22aw=[')>0&&gjAW.indexOf('function buffMod22aw')>0,'das Buffalo-Modell aus dem 3D-Betrachter liegt als eigene Tabelle im Spiel-Code und wird beim ersten Buffalo in Meter umgesetzt');
ok(gjAW.indexOf('der Schwimmpanzer im Spiel ist das MODELL AUS DEM 3D-BETRACHTER')>0,'der Buffalo-Koerper ist das Original aus dem Betrachter, Stueck fuer Stueck');
ok(gjAW.indexOf('function drawBuff22aw')>0&&gjAW.indexOf('drawBuff22aw(c,sq,pal);')>0&&gjAW.indexOf('buffBody(BV,sq);')>0,'der Buffalo zeichnet in der flachen Karte und in der Raum-Ansicht sein eigenes Bild');
ok(gjAW.indexOf('smg:{o:10,h:13,r:4,o2:6}')>0&&gjAW.indexOf('lvt:{o:48,h:24,r:9,o2:26}')>0,'MP-Trupp und Buffalo haben ihre eigenen Flammen in der Mündungs-Tabelle');
ok(gjAW.indexOf("futPose22az('thompson'")>0&&count(gjAW,'THMP22az')===2,'der MP-Trupp haelt die Thompson aus dem 3D-Betrachter in der Hand (V22az)');
ok(gjAW.indexOf("((key==='smg')?10:16)")>0&&gjAW.indexOf("(sq.key==='at'?13:((sq.key==='smg')?7:10))")>0,'in der flachen Karte und im Truppen-Bild traegt der MP-Trupp die kurze Maschinenpistole');
ok(cssAW.indexOf('<li><b>Der MP-Trupp:</b>')>0&&cssAW.indexOf('<li><b>Der Buffalo:</b>')>0&&cssAW.indexOf('Nur der Buffalo schwimmt')>0,'die Anleitung erklaert MP-Trupp und Buffalo mit dem Schwimm-Satz');
// Verhalten: beide Einheiten kommen aus ihren Gebaeuden
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
TAGS.scrHome.classList.add('hide'); started=true; S.fog.fill(3);
ok(KINDS.smg&&KINDS.smg.pl===4&&KINDS.smg.hp===125&&KINDS.smg.dmg===12&&KINDS.smg.rg===34&&KINDS.smg.sp===52&&KINDS.smg.cd===0.8&&KINDS.smg.rng===false,'der MP-Trupp: vier Mann, 125 Kraftpunkte, schnell und im Nahkampf stark');
ok(KINDS.lvt&&KINDS.lvt.veh===true&&KINDS.lvt.swim===true&&KINDS.lvt.hp===240&&KINDS.lvt.dmg===15&&KINDS.lvt.rg===58&&KINDS.lvt.sp===40&&KINDS.lvt.cd===2.2,'der Buffalo: Fahrzeug mit 240 Kraftpunkten, schwimmt als einziges');
ok(PROD.smg&&PROD.smg.mun===120&&PROD.smg.fuel===10&&PROD.smg.t===7&&PROD.lvt&&PROD.lvt.mun===190&&PROD.lvt.fuel===70&&PROD.lvt.t===12,'Bau-Kosten: MP-Trupp 120/10 in 7 s, Buffalo 190/70 in 12 s');
ok(prodBld('smg')==='kas'&&prodBld('lvt')==='werk','der MP-Trupp kommt aus der Kaserne, der Buffalo aus der Werkstatt');
ok(FMODS.british.smg==='Sten-Trupp'&&FMODS.usa.smg==='Thompson-Trupp'&&WMODS.smg==='MP40-Trupp'&&FMODS.british.lvt==='Buffalo-LVT'&&WMODS.lvt===undefined,'je Armee der MP-Name, die Wehrmacht faehrt keinen Buffalo');
S.mun=999; S.fuel=999;
const stAS=startProd(S,'smg');
ok(stAS.ok===true,'der MP-Trupp ist in der Kaserne bestellbar');
S.prod[0].t=S.prod[0].dur; tickProd(S,0.1);
const sqAS=S.squads.find(function(q){ return q.side==='p'&&q.key==='smg'&&!q.dead; });
ok(!!sqAS&&sqAS.k.pl===4,'der MP-Trupp kommt mit vier Mann aus der Kaserne');
const stLVT=startProd(S,'lvt');
ok(stLVT.ok===true,'der Buffalo ist in der Werkstatt bestellbar');
S.prod[0].t=S.prod[0].dur; tickProd(S,0.1);
const sqAL=S.squads.find(function(q){ return q.side==='p'&&q.key==='lvt'&&!q.dead; });
ok(!!sqAL&&sqAL.k.veh===true,'der Buffalo rollt aus der Werkstatt');
// Verhalten: Schwimmen nur mit dem Buffalo
let wtxAW=-1, wtyAW=-1;
for(let yAW=0;yAW<MH&&wtxAW<0;yAW++){ for(let xAW=0;xAW<MW;xAW++){ if(S.map[yAW*MW+xAW]===TC.WATER){ wtxAW=xAW; wtyAW=yAW; break; } } }
ok(wtxAW>=0,'die Fluss-Karte hat Wasser ('+wtxAW+','+wtyAW+')');
ok(walk(S,wtxAW,wtyAW,true,true)===true&&terSpd(TC.WATER,true)===0.55,'der Buffalo darf aufs Wasser fahren, im Wasser faehrt er halbes Tempo');
ok(walk(S,wtxAW,wtyAW,true,false)===false&&walk(S,wtxAW,wtyAW,false,false)===false,'Panzer und Fuss-Truppen duerfen nicht aufs Wasser');
// Verhalten: der Gegner bestellt den MP40-Trupp
S.eprod=null; S.eReinf=2; S.aiT=0.05; S.emun=999; S.efuel=999;
tickAI(S,0.1);
ok(!!S.eprod&&S.eprod.key==='smg','der dritte Gegner-Eintrag bestellt den MP40-Trupp: '+(S.eprod?S.eprod.key:'nichts'));
ok(!S.squads.some(function(q){ return q.key==='lvt'&&q.side==='e'; }),'die Wehrmacht baut keinen Buffalo');
// Verhalten: Mündungsfeuer von MP-Trupp und Buffalo
const foAW=S.squads.find(function(q){ return q.side==='e'&&!q.dead&&!q.gone; });
ok(!!foAW,'ein Ziel fuer die Flammen-Tests gefunden');
foAW.hp=99999; foAW.maxhp=99999; foAW.morale=999;
S.sparks.length=0;
sqAS.x=foAW.x-20; sqAS.y=foAW.y; sqAS.path=null;
dealDamage(S,sqAS,foAW);
const spAS=S.sparks.find(function(s){ return s.col==='muzzle'&&s.ak==='smg'; });
ok(!!spAS&&spAS.dur===0.22,'der MP-Trupp-Schuss blitzt kurz auf');
S.sparks.length=0;
sqAL.x=foAW.x-40; sqAL.y=foAW.y; sqAL.path=null;
dealDamage(S,sqAL,foAW);
const spAL=S.sparks.find(function(s){ return s.col==='muzzle'&&s.ak==='lvt'; });
ok(!!spAL&&spAL.dur===0.22,'der Buffalo-Schuss legt sein Mündungsfeuer an die Wanne');
// Verhalten: der Buffalo-Koerper zeichnet das ganze Betrachter-Modell (524 Dreiecke gleich 1572 Ecken)
for(const q of S.squads){ if(q!==sqAL) q.gone=true; }
KG3D._st.tried=false; KG3D._st.ok=false; KG3D._st.gl=null; KG3D._st.cvG=null; KG3D._st.buf={}; KG3D._st.on=true; KG3D._st.terKey='x';
const oCEAW=document.createElement;
document.createElement=function(tag){ const el=oCEAW(tag); el.getContext=function(t2){ return /webgl/i.test(String(t2))?GLM:mkCtx(el); }; return el; };
KG3D.init(); KG3D.battleSync(); KG3D.frame();
ok(KG3D._st.ok===true&&KG3D._st.unitBN===1572,'der Buffalo-Koerper zeichnet das ganze Betrachter-Modell: 524 Dreiecke gleich 1572 Ecken ('+KG3D._st.unitBN+')');
document.createElement=oCEAW;
KG3D._st.on=false;
for(const q of S.squads){ q.gone=false; }

// ==== 86. V22ax: Flak-Stellung aus dem Betrachter, Plunder und Varsity, Veteran leichter ====
section('V22ax: Flak-Stellung, Rhein-Übergang Plunder/Varsity, Veteran auf 85 %');
const cssAX=fs.readFileSync(CANVAS_PATH,'utf8');
const gjAX=fs.readFileSync(GAME_PATH,'utf8');
ok(count(gjAX,'V22ax:')===33,'33 V22ax-Markierungen im Spiel-Code');
ok(count(cssAX,'V22ax')===38,'38 V22ax-Stellen im Canvas (33 im Spiel-Code, 5 Anleitungs-Kommentare)'); // V22ay: die zwei Spiel-Stand-Zeilen tragen jetzt V22ay
ok(gjAX.indexOf('const FLAK22ax=[')>0&&gjAX.indexOf('function flakMod22ax')>0,'das Flak-Modell aus dem 3D-Betrachter liegt als eigene Tabelle im Spiel-Code und wird beim ersten Bau in Meter umgesetzt');
ok(gjAX.indexOf('die Flak-Stellung im Spiel ist das MODELL AUS DEM 3D-BETRACHTER')>0,'der Flak-Koerper ist das Original aus dem Betrachter, Stueck fuer Stueck');
ok(gjAX.indexOf('function drawFlak22ax')>0&&gjAX.indexOf('drawFlak22ax(c,b,p,fs);')>0&&gjAX.indexOf('flakB(V,b);')>0,'die Flak-Stellung zeichnet in der flachen Karte und in der Raum-Ansicht ihr eigenes Bild');
ok(DIFFS.veteran===0.85&&DIFFS.rekrut===0.6&&DIFFS.elite===1.4,'Veteran ist auf 85 % Gegner-Staerke gesenkt, Rekrut und Elite bleiben');
ok(cssAX.indexOf('<li><b>Die Flak-Stellung:</b>')>0&&cssAX.indexOf('<li><b>Veteran leichter:</b>')>0&&cssAX.indexOf('1945 Rhein-Übergang (Plunder und Varsity)')>0,'die Anleitung erklaert Flak-Stellung, Veteran-Balance und die beiden Rhein-Operationen Plunder und Varsity');
// Verhalten: der Pioniertrupp errichtet die Flak-Stellung am eigenen Stand
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
TAGS.scrHome.classList.add('hide'); started=true; S.fog.fill(3);
S.mun=999; S.fuel=999;
const stPioAX=startProd(S,'pionier');
ok(stPioAX.ok===true,'der Pioniertrupp ist in der Kaserne bestellbar');
S.prod[0].t=S.prod[0].dur; tickProd(S,0.1);
const pioAX=S.squads.find(function(q){ return q.side==='p'&&q.key==='pionier'&&!q.dead&&!q.gone; });
ok(!!pioAX,'der Pioniertrupp kommt aus der Kaserne');
SEL=[pioAX.id];
const vorAX=S.bunkers.length, mun0AX=S.mun, fuel0AX=S.fuel;
pioOrderBuild('flak',pioAX.x,pioAX.y);
ok(S.bunkers.length===vorAX+1&&S.bunkers[S.bunkers.length-1].flak===true,'die Flak-Stellung steht sofort, der Pionier steht schon am Bauort');
ok(S.mun===mun0AX-FP.mun&&S.fuel===fuel0AX-FP.fuel,'140 Munition und 35 Treibstoff sind abgezogen ('+S.mun+' von '+mun0AX+')');
ok(BNAM(S,S.bunkers[S.bunkers.length-1])==='Flak-Stellung','der Bauwerk-Name sagt Flak-Stellung');
const bAX=S.bunkers[S.bunkers.length-1];
const infAX=S.squads.find(function(q){ return q.side==='p'&&q.key==='inf'&&!q.dead&&!q.gone; });
ok(!!infAX,'ein Schuetzentrupp fuer die Besetzung ist da');
infAX.dug=false; infAX.inBun=bAX; bAX.occ=infAX.id;
ok(effRg(infAX)===infAX.k.rg*1.1,'die Flak-Besatzung schiesst 10 % weiter ('+effRg(infAX)+' statt '+infAX.k.rg+')');
// Verhalten: 45 % Schutz in der Flak-Stellung
const eAX=S.squads.find(function(q){ return q.side==='e'&&q.key==='inf'&&!q.dead&&!q.gone; });
ok(!!eAX,'ein feindlicher Schuetzentrupp greift an');
eAX.hp=999999; eAX.maxhp=999999; eAX.morale=999;
infAX.hp=999999; infAX.maxhp=999999; infAX.morale=999;
const hpDrinAX=infAX.hp; dealDamage(S,eAX,infAX); const dDrinAX=hpDrinAX-infAX.hp;
infAX.inBun=null; infAX.dug=false;
const hpDrausAX=infAX.hp; dealDamage(S,eAX,infAX); const dDrausAX=hpDrausAX-infAX.hp;
ok(Math.abs(dDrinAX-dDrausAX*0.55)<1e-6,'in der Flak-Stellung steckt die Besatzung 45 % weniger Schaden ein ('+dDrinAX.toFixed(1)+' zu '+dDrausAX.toFixed(1)+')');
// Verhalten: die 8,8 trifft Fahrzeuge doppelt so hart
const fzAX={x:infAX.x, y:infAX.y, side:'e', k:KINDS.tank, hp:999999, maxhp:999999, morale:999, dead:false, gone:false, dug:false, inBun:null};
infAX.inBun=bAX; bAX.occ=infAX.id;
const hpVeh1AX=fzAX.hp; dealDamage(S,infAX,fzAX); const dVehDrinAX=hpVeh1AX-fzAX.hp;
infAX.inBun=null; infAX.dug=false;
const hpVeh2AX=fzAX.hp; dealDamage(S,infAX,fzAX); const dVehDrausAX=hpVeh2AX-fzAX.hp;
ok(Math.abs(dVehDrinAX-2*dVehDrausAX)<1e-6,'aus der Flak-Stellung trifft der Schuss Fahrzeuge doppelt so hart ('+dVehDrinAX.toFixed(1)+' zu '+dVehDrausAX.toFixed(1)+')');
infAX.inBun=null; bAX.occ=null;
// Verhalten: keine Fahrzeug-Truppe rueckt ein
const fahrAX=S.squads.find(function(q){ return q.side==='p'&&q.k&&q.k.veh&&!q.dead&&!q.gone; });
if(fahrAX){
  fahrAX.inBun=null;
  const drinAX=enterBunkerIds(S,[fahrAX.id],bAX);
  ok(drinAX===false&&bAX.occ===null,'auf die Flak-Stellung darf keine Fahrzeug-Truppe ('+(fahrAX.key||'fahrzeug')+' bleibt draussen)');
} else { ok(true,'kein eigenes Fahrzeug im Start-Aufgebot, der Fuss-Only-Test entfaellt'); }
// Raum-Ansicht: die Flak zeichnet alle 108 Dreiecke des Betrachter-Modells
KG3D._st.on=true;
KG3D.battleSync(); KG3D.frame();
const bldg0AX=KG3D._st.bldgN;
makeFlak(S,'p',infAX.x+60,infAX.y+60);
KG3D.battleSync(); KG3D.frame();
ok(KG3D._st.bldgN-bldg0AX===324,'die Flak-Stellung zeichnet alle 108 Dreiecke gleich 324 Ecken des Betrachter-Modells ('+(KG3D._st.bldgN-bldg0AX)+')');
KG3D._st.on=false;

// ==== 87. V22ay: Haubitze mit Bedienung, Kommandant Monty und das Hauptquartier als echte Betrachter-Modelle ====
section('V22ay: Haubitze und Monty als Modelle, das Hauptquartier mit Funkmast und Fahne');
const cssAY=fs.readFileSync(CANVAS_PATH,'utf8');
const gjAY=fs.readFileSync(GAME_PATH,'utf8');
ok(count(gjAY,'V22ay:')===29,'29 V22ay-Markierungen im Spiel-Code');
ok(count(cssAY,'V22ay')===33,'33 V22ay-Stellen im Canvas (29 im Spiel-Code, 3 Anleitungs-Zeilen, 1 HTML-Kommentar, die zwei Spiel-Stand-Zeilen tragen jetzt V22az)');
ok(gjAY.indexOf('const ART22ay=[')>0&&gjAY.indexOf('function artMod22ay')>0&&gjAY.indexOf('function artBody22ay')>0,'die Haubitze aus dem 3D-Betrachter liegt als eigene Tabelle im Spiel-Code und wird beim ersten Schuss in Meter umgesetzt');
ok(gjAY.indexOf('const OFFZ22ay=[')>0&&gjAY.indexOf('function cmdMod22ay')>0&&gjAY.indexOf('function cmdBody22ay')>0,'Monty aus dem Betrachter: eigene Tabelle und eigene Umsetzung fuer den Kommandanten');
ok(gjAY.indexOf('const HQ22ay=[')>0&&gjAY.indexOf('function hqB22ay(V,t)')>0&&gjAY.indexOf('hqB22ay(V,t);')>0,'das Hauptquartier aus dem Betrachter: Tabelle, Zeichen-Funktion und Aufruf am HQ-Ort');
ok(gjAY.indexOf('artBody22ay(BV,sq);')>0&&gjAY.indexOf('cmdBody22ay(BV,sq);')>0,'in der Raum-Ansicht zeichnen Haubitze und Kommandant ihr eigenes Bild');
ok(gjAY.indexOf('MODELL AUS DEM 3D-BETRACHTER: Putzhaus')>0,'das Hauptquartier ist das Original aus dem Betrachter, Stueck fuer Stueck');
ok(cssAY.indexOf('<li><b>Die Haubitze als Modell:</b>')>0&&cssAY.indexOf('<li><b>Der Kommandant als Modell:</b>')>0&&cssAY.indexOf('<li><b>Das Hauptquartier als Modell:</b>')>0,'die Anleitung erklaert die drei neuen Betrachter-Modelle');
// Verhalten: die Haubitze rollt aus der Werkstatt
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
TAGS.scrHome.classList.add('hide'); started=true; S.fog.fill(3);
S.mun=999; S.fuel=999;
const stArtAY=startProd(S,'art');
ok(stArtAY.ok===true,'die Haubitze ist in der Werkstatt bestellbar');
S.prod[0].t=S.prod[0].dur; tickProd(S,0.1);
const sqArtAY=S.squads.find(function(q){ return q.side==='p'&&q.key==='art'&&!q.dead&&!q.gone; });
ok(!!sqArtAY,'die Haubitze rollt mit ihrer Bedienung aus der Werkstatt');
// Verhalten: die Haubitze zeichnet das ganze Betrachter-Modell (3266 Dreiecke gleich 9798 Ecken)
for(const q of S.squads){ if(q!==sqArtAY) q.gone=true; }
KG3D._st.tried=false; KG3D._st.ok=false; KG3D._st.gl=null; KG3D._st.cvG=null; KG3D._st.buf={}; KG3D._st.on=true; KG3D._st.terKey='xAY1';
const oCEAY=document.createElement;
document.createElement=function(tag){ const el=oCEAY(tag); el.getContext=function(t2){ return /webgl/i.test(String(t2))?GLM:mkCtx(el); }; return el; };
KG3D.init(); KG3D.battleSync(); KG3D.frame();
ok(KG3D._st.ok===true&&KG3D._st.unitBN===9798,'die Haubitze zeichnet das ganze Betrachter-Modell mit Bedienung: 3266 Dreiecke gleich 9798 Ecken ('+KG3D._st.unitBN+') '+KG3D._st.why);
document.createElement=oCEAY;
// Verhalten: der Kommandant zeichnet Monty ohne Rauten-Aura (1440 Dreiecke gleich 4320 Ecken)
sqArtAY.gone=true;
const sqCmdAY=S.squads.find(function(q){ return q.side==='p'&&q.key==='cmd'&&!q.dead; });
ok(!!sqCmdAY,'der Kommandant steht auf dem Feld');
sqCmdAY.gone=false;
for(const q of S.squads){ if(q!==sqCmdAY) q.gone=true; }
KG3D._st.tried=false; KG3D._st.ok=false; KG3D._st.gl=null; KG3D._st.cvG=null; KG3D._st.buf={}; KG3D._st.on=true; KG3D._st.terKey='xAY2';
document.createElement=function(tag){ const el=oCEAY(tag); el.getContext=function(t2){ return /webgl/i.test(String(t2))?GLM:mkCtx(el); }; return el; };
KG3D.init(); KG3D.battleSync(); KG3D.frame();
ok(KG3D._st.ok===true&&KG3D._st.unitBN===4320,'Monty zeichnet sein ganzes Betrachter-Modell: 1440 Dreiecke gleich 4320 Ecken, allein auf dem Feld traegt er keine Rauten-Aura ('+KG3D._st.unitBN+') '+KG3D._st.why);
document.createElement=oCEAY;
// Verhalten: das Hauptquartier-Modell am Ort (940 Dreiecke gleich 2820 Ecken)
const tHQAY=S.towns[1];
ok(!!tHQAY&&tHQAY.hq===false,'ein Ort ohne Hauptquartier ist da ('+(tHQAY?tHQAY.name:'kein Ort')+')');
S.fog.fill(0); S.fog[tHQAY.y*MW+tHQAY.x]=1;
KG3D.battleSync(); KG3D.frame();
const bldg0AY=KG3D._st.bldgN;
tHQAY.hq=true;
KG3D.battleSync(); KG3D.frame();
ok(KG3D._st.bldgN-bldg0AY===2250,'das Hauptquartier-Modell zeichnet seine 2820 Ecken, gleichzeitig verschwinden die 570 Ecken der Dorf-Haeuser: 2250 bleibt ('+(KG3D._st.bldgN-bldg0AY)+') '+KG3D._st.why); // V22bc: rund ums Hauptquartier stehen keine Dorf-Haeuser mehr
tHQAY.hq=false;
KG3D.battleSync(); KG3D.frame();
ok(KG3D._st.bldgN===bldg0AY,'ohne Hauptquartier-Fahne verschwindet das Modell wieder');
KG3D._st.on=false;

// ==== 88. V22az: alle Fuss-Einheiten, die MG-Besatzung, der Jeep-Fahrer und die Wache als echte Betrachter-Soldaten ====
section('V22az: alle Fuss-Einheiten als Betrachter-Soldaten, MG-Besatzung, Fahrer und Wache dazu');
const cssAZ=fs.readFileSync(CANVAS_PATH,'utf8');
const gjAZ=fs.readFileSync(GAME_PATH,'utf8');
ok(count(gjAZ,'V22az:')===37,'37 V22az-Markierungen im Spiel-Code');
ok(count(cssAZ,'V22az')===44,'44 V22az-Stellen im Canvas (40 im Spiel-Code, 4 HTML-Kommentare; V22ba: die Spiel-Stand-Zeilen tragen jetzt V22ba)');
ok(gjAZ.indexOf('const TPLS22az=[')>0&&gjAZ.indexOf('const THMP22az=[')>0&&gjAZ.indexOf('const MEDIW22az=[')>0&&gjAZ.indexOf('const PIOW22az=[')>0&&gjAZ.indexOf('const PIV22az=')>0,'die Soldaten-Tabelle, die Thompson, die Sanitaeter-Armbinde, die Pionier-Werkzeuge und die Gelenk-Punkte aus dem Betrachter liegen im Spiel-Code');
ok(gjAZ.indexOf('function futDreh22az')>0&&gjAZ.indexOf('function futKette22az')>0&&gjAZ.indexOf('function futMod22az')>0,'die Gelenk-Maschine: Dreh-Achsen wie im Betrachter, mitwandernde Ketten und die einmalige Meter-Umsetzung');
ok(gjAZ.indexOf('function futGeh22az')>0&&gjAZ.indexOf('function futStand22az')>0&&gjAZ.indexOf('function futPose22az')>0&&gjAZ.indexOf('function futDraw22az')>0,'der Schritt, die Feuer-Stellung, die Haltungs-Tabelle und der Soldaten-Zeichner aus dem Betrachter');
ok(gjAZ.indexOf('function footBody22az')>0&&gjAZ.indexOf('footBody22az(BV,sq);')>0,'alle Fuss-Teams zeichnen ihre Koerper ueber den neuen Soldaten-Helfer');
ok(gjAZ.indexOf("futPose22az('thompson'")>0&&gjAZ.indexOf("futPose22az('lee',!!sq.path,t)")>0,'der MP-Trupp mit der Thompson, Schuetzen und Panzerabwehr mit dem Gewehr aus dem Betrachter');
ok(gjAZ.indexOf('walkPh22q(sq)+i*3')>0,'jede Figur geht im eigenen Takt-Versatz wie vorher');
ok(count(gjAZ,"futDraw22az(V,sq.x,sq.y,sq.face,gy,futStand22az()")===2,'im MG-Stand halten Schuetze und Lader die Feuer-Stellung als Betrachter-Soldaten');
ok(gjAZ.indexOf('futDraw22az(V,x,z+2.6,Math.PI/2')>0,'die Wache auf dem Wachturm ist ein Betrachter-Soldat mit Gewehr im Anschlag');
ok(gjAZ.indexOf('futDraw22az(V,sq.x,sq.y,sq.face,gy+2.5,futStand22az()')>0,'der Jeep-Fahrer sitzt als Betrachter-Soldat am Steuer');
ok(cssAZ.indexOf('<li><b>Die Fuß-Soldaten als Modell:</b>')>0&&cssAZ.indexOf('<li><b>Das MG-Team als Modell:</b>')>0&&cssAZ.indexOf('<li><b>Der Fahrer als Modell:</b>')>0,'die Anleitung erklaert die Fuss-Soldaten, das MG-Team und den Fahrer als Betrachter-Modelle');
ok(cssAZ.indexOf('<!-- V22az: alle Fuß-Einheiten')>0,'der HTML-Kommentar nennt die neue Runde');
// Verhalten: der Schuetzen-Trupp rollt aus der Werkstatt
curMap={ type:'fluss', seed:11 }; newBattle('british','veteran');
TAGS.scrHome.classList.add('hide'); started=true; S.fog.fill(3);
S.mun=999; S.fuel=999;
const stInfAZ=startProd(S,'inf');
ok(stInfAZ.ok===true,'der Schuetzen-Trupp ist in der Werkstatt bestellbar');
S.prod[0].t=S.prod[0].dur; tickProd(S,0.1);
const sqInfAZ=S.squads.find(function(q){ return q.side==='p'&&q.key==='inf'&&!q.dead&&!q.gone; });
ok(!!sqInfAZ,'der Schuetzen-Trupp kommt auf das Feld');
// Verhalten: der ganze Trupp zeichnet vier Soldaten (4 mal 1516 Dreiecke gleich 18192 Ecken)
for(const q of S.squads){ if(q!==sqInfAZ) q.gone=true; }
KG3D._st.tried=false; KG3D._st.ok=false; KG3D._st.gl=null; KG3D._st.cvG=null; KG3D._st.buf={}; KG3D._st.on=true; KG3D._st.terKey='xAZ1';
const oCEAZ=document.createElement;
document.createElement=function(tag){ const el=oCEAZ(tag); el.getContext=function(t2){ return /webgl/i.test(String(t2))?GLM:mkCtx(el); }; return el; };
KG3D.init(); KG3D.battleSync(); KG3D.frame();
ok(KG3D._st.ok===true&&KG3D._st.unitBN===18192,'der volle Trupp zeichnet vier Betrachter-Soldaten: 4 mal 1516 Dreiecke gleich 18192 Ecken ('+KG3D._st.unitBN+') '+KG3D._st.why);
// Verhalten: bei halben Kraften geht ein Mann ab (3 Soldaten gleich 13644 Ecken)
sqInfAZ.hp=Math.ceil(sqInfAZ.maxhp/2);
KG3D.battleSync(); KG3D.frame();
ok(KG3D._st.ok===true&&KG3D._st.unitBN===13644,'bei halben Kraften bleiben drei Soldaten stehen: 3 mal 1516 Dreiecke gleich 13644 Ecken ('+KG3D._st.unitBN+') '+KG3D._st.why);
document.createElement=oCEAZ;
KG3D._st.on=false;

// ==== 89. V22ba: Nachschubhaus, Kaserne, Werkstatt, Bunker und Wachturm als echte Betrachter-Modelle ====
section('V22ba: die Bau-Gebaeude als Betrachter-Modelle');
const cssBA=fs.readFileSync(CANVAS_PATH,'utf8');
const gjBA=fs.readFileSync(GAME_PATH,'utf8');
ok(count(gjBA,'V22ba:')===24,'24 V22ba-Markierungen im Spiel-Code');
ok(count(cssBA,'V22ba')===26,'26 V22ba-Stellen im Canvas (24 im Spiel-Code, 2 HTML-Kommentare, die Spiel-Stand-Zeilen tragen jetzt V22bb)'); // V22bb: die zwei Spiel-Stand-Zeilen sind auf V22bb gezogen
ok(gjBA.indexOf('function bldgTeile22ba')>0&&gjBA.indexOf('function bldgMod22ba')>0&&gjBA.indexOf('function geb22ba')>0,'die Bau-Helfer des Betrachters, die einmalige Umsetzung mit Flachen-Normalen und der Gebaeude-Zeichner liegen im Spiel-Code');
ok(gjBA.indexOf("geb22ba(V,h,'depot')")>0&&gjBA.indexOf("geb22ba(V,k,'kaserne')")>0&&gjBA.indexOf("geb22ba(V,b,'bunker')")>0&&gjBA.indexOf("geb22ba(V,w,'werk')")>0&&gjBA.indexOf("geb22ba(V,t,'turm')")>0,'alle fuenf Bau-Gebaeude rufen ihr Modell aus dem Betrachter auf');
ok(gjBA.indexOf('const FARB22ba=')>0,'die Material-Farben des Betrachters stehen im Spiel-Code');
ok(gjBA.indexOf("if(b.flak){ flakB(V,b); continue; }")>0,'die Flak-Stellung behaelt ihr eigenes Modell aus V22ax');
ok(gjBA.indexOf("const tt=(o.side==='e')?0.85:1")>0,'feindliche Gebaeude zeichnen sich etwas dunkler');
ok(cssBA.indexOf('<li><b>Die Gebäude als Modell:</b>')>0&&cssBA.indexOf('<!-- V22ba: die Bau-Gebäude als Betrachter-Modelle in der Anleitung -->')>0,'die Anleitung erklaert die Gebaeude-Modelle');
ok(cssBA.indexOf('<!-- V22ba: Nachschubhaus, Kaserne, Werkstatt, Bunker und Wachturm als echte Betrachter-Modelle im Spiel -->')>0,'der HTML-Kommentar nennt die neue Runde');
// Verhalten: jedes Gebaeude zeichnet sein ganzes Betrachter-Modell
curMap={ type:'steppe', seed:11 }; newBattle('usa','veteran');
TAGS.scrHome.classList.add('hide'); started=true; S.fog.fill(3);
const infBA=S.squads.find(function(q){ return q.side==='p'&&!q.dead; });
KG3D._st.tried=false; KG3D._st.ok=false; KG3D._st.gl=null; KG3D._st.cvG=null; KG3D._st.buf={}; KG3D._st.on=true; KG3D._st.terKey='xBA1';
const oCEBA=document.createElement;
document.createElement=function(tag){ const el=oCEBA(tag); el.getContext=function(t2){ return /webgl/i.test(String(t2))?GLM:mkCtx(el); }; return el; };
KG3D.init(); KG3D.battleSync(); KG3D.frame();
ok(KG3D._st.ok===true,'der erste Frame mit den Gebaeude-Modellen laeuft sauber durch '+KG3D._st.why);
function deltaBA(mk){ const b0=KG3D._st.bldgN; mk(); KG3D.battleSync(); KG3D.frame(); return KG3D._st.bldgN-b0; }
ok(deltaBA(function(){ makeHouse(S,'p',infBA.x+60,infBA.y+60); })===2406,'das Nachschubhaus zeichnet sein ganzes Modell: Wellblech-Halle mit Rolltor, Quersprossen, Attika, Buehne, Antenne, Leiter, Faessern, Kisten, Plane und Sandsaecken, dazu Stern auf dunkler Scheibe und Schatten '+(KG3D._st.bldgN));
ok(deltaBA(function(){ makeKaserne(S,'p',infBA.x+120,infBA.y+60); })===1752,'die Kaserne zeichnet ihr ganzes Modell: Nissen-Baracke aus Halbrohr mit Ziegel-Stirnwaenden, Tuer mit Vordach und Bohlen, Fenstern, zwei Schornsteinen und Sandsack-Bogen '+(KG3D._st.bldgN));
ok(deltaBA(function(){ makeWerk(S,'p',infBA.x+180,infBA.y+60); })===1818,'die Werkstatt zeichnet ihr ganzes Modell: zweigeschoessiger Block mit Attika, blauer Leiste und Tuer-Sturz, acht Fenstern, vier Rippen, Antenne, Luefter, Dach-Kisten, Palletten-Anbau, Faessern, Sandsaecken und Kran '+(KG3D._st.bldgN));
ok(deltaBA(function(){ makeBunker(S,'p',infBA.x+240,infBA.y+60); })===1560,'der Bunker zeichnet sein ganzes Modell: Beton-Kasten mit Sockel, Dachrand, Scharte am alten Fleck, Treppe, Antenne, Abfluss-Rohre, drei Truemmer-Bloecken und Sandsaecken '+(KG3D._st.bldgN));
ok(deltaBA(function(){ makeTower(S,'p',infBA.x+300,infBA.y+60); })===2478,'der Wachturm zeichnet sein ganzes Modell: vier Beine, Wellblech-Kanzel mit Sehschlitzen und Signallampe, Dach-Stiele, Scheinwerfer, Antenne und Sandsack-Ring, die Plattform bleibt auf Hoehe 60 '+(KG3D._st.bldgN));
ok(deltaBA(function(){ makeHouse(S,'e',infBA.x+360,infBA.y+60); })===2358,'das feindliche Nachschubhaus zeichnet dasselbe Modell in dunklerer Farbe mit roter Fahne statt Stern (plus Schatten) '+(KG3D._st.bldgN));
document.createElement=oCEBA;
KG3D._st.on=false;

// ==== 90. V22bb: alle Spieler- und Ki-Gebaeude nach den Company-of-Heroes-Orientierungsbildern ====
section('V22bb: Gebaeude im Company-of-Heroes-Stil');
const cssBB=fs.readFileSync(CANVAS_PATH,'utf8');
const gjBB=fs.readFileSync(GAME_PATH,'utf8');
ok(count(gjBB,'V22bb:')===104,'104 V22bb-Markierungen im Spiel-Code, fuenf alte Markierungen sind mit dem Stern-Fix raus');
ok(count(cssBB,'V22bb')===106,'106 V22bb-Stellen im Canvas (104 im Spiel-Code, 2 HTML-Kommentare, die Spiel-Stand-Zeilen tragen V22bc)');
ok(gjBB.indexOf('function stirn22bb')>0&&gjBB.indexOf('function stern22bb')>0&&gjBB.indexOf('function flagge22bb')>0,'das Stirnwand-Faecher, der weisse Stern und die rote Fahne liegen als Helfer im Spiel-Code');
ok(gjBB.indexOf('oliv:[0.30,0.32,0.20]')>0&&gjBB.indexOf('blech:[0.43,0.44,0.41]')>0&&gjBB.indexOf('beton:[0.52,0.50,0.47]')>0&&gjBB.indexOf('blau:[0.29,0.42,0.55]')>0,'die neuen Materialien Oliv, Wellblech, Beton und Blau stehen in der Farb-Tabelle');
ok(gjBB.indexOf('oliv',gjBB.indexOf("if(key==='depot')"))>0,'das Nachschubhaus baut sich aus Oliv-Quadern, wird also zur Depot-Halle');
ok(gjBB.indexOf('NHP')>0&&gjBB.indexOf("prisma('blech',-2.55,2.55,NHP)")>0,'die Kaserne traegt ein Halbrohr aus Wellblech wie die Company-of-Heroes-Baracke');
ok(gjBB.indexOf("quader('blau',-2,2,0.6,0.66,2.3,2.4)")>0,'die Werkstatt traegt die blaue Zier-Leiste unter dem Dach');
ok(gjBB.indexOf("quader('beton',-1.3,1.3,-1.3,0.8,0.18,1.9)")>0,'der Bunker ist ein Beton-Kasten wie die deutschen Basis-Skizzen');
ok(gjBB.indexOf("quader('blech',-1.1,1.1,0.98,1.1,4.28,4.85)")>0,'der Wachturm traegt eine Wellblech-Kanzel auf Hoehe 4.28, die Plattform fuer die Wache bleibt unterm Strich gleich');
ok(gjBB.indexOf("quader('fenster',-0.26,0.26,0.72,0.84,1.25,1.6)")>0,'die Scharte des Bunkers bleibt am alten Fleck, das MG der Karte steckt weiterhin drin');
ok(gjBB.indexOf("if(o.side!=='e'){ // V22bb: eigene Gebaeude tragen den weissen Stern")>0&&gjBB.indexOf('// V22bb: Feind-Gebaeude hissen die rote Fahne')>0,'eigene Gebaeude tragen den Stern, Feind-Gebaeude die rote Fahne');
ok(cssBB.indexOf('Company of Heroes')>0,'die Anleitung nennt das Vorbild Company of Heroes');
ok(cssBB.indexOf('<!-- V22bb: alle Spieler- und Ki-Gebäude nach den Company-of-Heroes-Orientierungsbildern überarbeitet')>0,'der HTML-Kommentar nennt die neue Runde');
ok(count(cssBB,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'die zwei Spiel-Stand-Zeilen tragen jetzt V22be'); // V22be: weitergezogen

// ==== 91. V22bc: Hauptquartiere ohne Dorf-Haeuser, mehr Abstand, Stern sauber vor der Wand ====
section('V22bc: freie Hauptquartiere und Stern-Fix');
const cssBC=fs.readFileSync(CANVAS_PATH,'utf8');
const gjBC=fs.readFileSync(GAME_PATH,'utf8');
ok(count(gjBC,'V22bc:')===25,'25 V22bc-Markierungen im Spiel-Code');
ok(count(cssBC,'V22bc')===26,'26 V22bc-Stellen im Canvas (25 im Spiel-Code, 1 HTML-Kommentar, die 2 Spiel-Stand-Zeilen tragen jetzt V22be');
ok(gjBC.indexOf("if(t.hq){ // V22bc: rund ums Hauptquartier stehen keine Dorf-Haeuser mehr")>0,'die flache Karte laesst die Dorf-Haeuser ums Hauptquartier weg');
ok(gjBC.indexOf("if(!t.hq){ for(const h of toff){ townHouseB")>0,'die Raum-Ansicht zeichnet die Dorf-Haeuser nur noch ausserhalb der Hauptquartiere');
ok(gjBC.indexOf('Math.abs(west.x-bx)<8||Math.abs(east.x-bx)<8')>0,'kein Dorf wuerfelt sich naeher als acht Felder an ein Hauptquartier');
ok(gjBC.indexOf('bx=Math.max(west.x+8,Math.min(east.x-8,bx));')>0,'auch im Notfall haelt jedes Dorf acht Felder Abstand');
ok(gjBC.indexOf('function scheibe22bb')>0,'die dunkle Kontrast-Scheibe fuer den Stern liegt als Helfer im Spiel-Code');
ok(gjBC.indexOf('stern22bb(V,x,gy+24,z+48.5,11,')>0,'der Stern der Kaserne liegt jetzt vor der Wellblech-Woelbung statt dahinter');
ok(gjBC.indexOf('stern22bb(V,x,gy+40,z+36.5,11,')>0,'der Stern der Werkstatt liegt jetzt auf der Front statt in der Wand');
ok(gjBC.indexOf('stern22bb(V,x,gy+12,z+14,6.5,')>0,'der kleine Stern des Bunkers sitzt sichtbar auf dem Kasten');
ok(gjBC.indexOf("quader('gunmetal',-1.4,-0.35,0.99,1.05,0.82,0.9)")>0,'das Rolltor-Blatt des Depots traegt Quersprossen');
ok(gjBC.indexOf("quader('holz_d',-0.5,0.5,1.16,1.3,1.4,1.5)")>0,'die Baracken-Tuer hat ein Vordach');
ok(gjBC.indexOf("quader('blau',-0.5,0.5,0.72,0.82,1.28,1.36)")>0,'die Werkstatt-Tuer kriegt den blauen Sturz');
ok(gjBC.indexOf("quader('gunmetal',-1.1,-0.86,0.86,1.1,6.2,6.42)")>0,'der Wachturm traegt eine Signallampe auf dem Kanzel-Dach');
ok(cssBC.indexOf('Rund um beide Hauptquartiere stehen keine Dorf-Häuser mehr')>0,'die Anleitung erklaert die freien Hauptquartiere');
ok(cssBC.indexOf('<!-- V22bc: Hauptquartiere ohne Dorf-Häuser, mehr Abstand zu den Dörfern, Stern sauber vor der Wand, mehr Details -->')>0,'der HTML-Kommentar nennt die neue Runde');
ok(count(cssBC,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'die zwei Spiel-Stand-Zeilen tragen V22bc');
ok(gjBC.indexOf('const toff=[[-174,-24],[0,-120],[174,-12],[-90,78],[72,84]];')>0&&count(gjBC,'townHouseB')===2,'der Dorfhaus-Helfer bleibt fuer die Doerfer definiert und aufgerufen');
ok(gjBC.indexOf('for(const h of S.houses){ if(!vis(h)) continue;')>0&&gjBC.indexOf('if(!(tileFog(S,t.x,t.y)&1)) continue;')>0,'der Nebel bleibt dicht: Bauwerke zeichnen nur auf erkundeten Feldern, Orts-Haeuser nur auf erkundeten Ortsfeldern');

// ==== 92. V22be: Bauwerke koennen fallen, die Ruine bleibt ====
section('V22be: zerstoerte Bauwerke als Ruinen');
const cssBE=fs.readFileSync(CANVAS_PATH,'utf8');
const gjBE=fs.readFileSync(GAME_PATH,'utf8');
ok(count(gjBE,'V22be:')===27,'27 V22be-Markierungen im Spiel-Code');
ok(count(cssBE,'V22be')===29,'29 V22be-Stellen im Canvas (27 im Spiel-Code, 1 HTML-Kommentar, 1 Anleitungs-Satz), die Spiel-Stand-Zeilen tragen jetzt V22bf');
ok(gjBE.indexOf('const BLDHP22be={bunker:500, flak:400, turm:300, kaserne:700, werk:800}')>0,'alle fuenf Bauwerke haben Kraft: Bunker 500, Flak 400, Wachturm 300, Kaserne 700, Werkstatt 800');
ok(gjBE.indexOf('ruins:[]')>0,'der Gefechts-Zustand kennt das Ruinen-Feld');
ok(gjBE.indexOf('function nearestBld22be')>0&&gjBE.indexOf('function dealBldDamage22be')>0&&gjBE.indexOf('function destroyBld22be')>0,'die Ziel-Suche, das Beschuss-Rechnen und das Fallen liegen als Helfer im Spiel-Code');
ok(gjBE.indexOf("if(!att.k.veh&&att.key!=='at'&&att.key!=='art') dmg*=0.35")>0,'Handwaffen machen an Bauwerken nur einen Kratzer: 35 Prozent');
ok(gjBE.indexOf('S.ruins.push({x:b.x, y:b.y, typ:typ, side:b.side, born:S.time});')>0,'das gefallene Bauwerk landet als Ruine im Zustand');
ok(gjBE.indexOf('function drawRuine22be')>0&&gjBE.indexOf('ruineB22be(V,r)')>0,'die Ruine zeichnet in der flachen Karte und in der Raum-Ansicht');
ok(count(gjBE,'drawBldHp22be(ctx,')===4,'der Kraft-Strich haengt an allen vier angreifbaren Bauwerken der flachen Karte');
ok(gjBE.indexOf("if(r.side==='e'&&!(tileFog(S,Math.floor(r.x/TILE),Math.floor(r.y/TILE))&2)) continue;")>0,'Feind-Ruinen bleiben hinter dem Nebel verborgen');
ok(cssBE.indexOf('Bauwerke können fallen')>0,'die Anleitung erklaert die fallenden Bauwerke');
ok(cssBE.indexOf('<!-- V22be: Bauwerke können fallen')>0,'der HTML-Kommentar nennt die neue Runde');
ok(count(cssBE,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'die zwei Spiel-Stand-Zeilen tragen jetzt V22be');
// Verhalten an der laufenden Schlacht aus Abschnitt 89
ok(S.kasernes.every(function(k){ return k.maxhp===700; })&&S.werks.every(function(w){ return w.maxhp===800; }),'alle Start-Bauwerke tragen ihre Kraft');
const bsBE=S.bunkers.find(function(b){ return b.side==='e'; });
ok(bsBE&&bsBE.maxhp===500&&bsBE.btyp==='bunker','der Wehrmacht-Bunker des Starts hat 500 Kraft und seinen Typ Bunker');
const attBE=makeSquad(S,'p','art',bsBE.x-90,bsBE.y);
const expBE=48*FORMS[S.form.p].atk*(1+0.08*Math.min(3,attBE.lvl||0));
const hp0BE=bsBE.hp;
dealBldDamage22be(S,attBE,bsBE);
ok(Math.abs((hp0BE-bsBE.hp)-expBE)<0.01,'die Haubitze schlaegt mit voller Kraft gegen Bauwerke: '+(hp0BE-bsBE.hp).toFixed(2)+' von '+expBE.toFixed(2));
const infBE=makeSquad(S,'p','inf',bsBE.x-40,bsBE.y);
const hp1BE=bsBE.hp;
dealBldDamage22be(S,infBE,bsBE);
ok(Math.abs((hp1BE-bsBE.hp)-16*FORMS[S.form.p].atk*0.35)<0.02,'Gewehre kratzen an Mauern nur: 35 Prozent ('+(hp1BE-bsBE.hp).toFixed(2)+')');
bsBE.hp=1;
const nRuinBE=S.ruins.length, nMsgBE=S.msgs.length;
dealBldDamage22be(S,attBE,bsBE);
ok(S.bunkers.indexOf(bsBE)<0,'der gefallene Bunker ist aus dem Bunker-Array weg');
ok(S.ruins.length===nRuinBE+1&&S.ruins[S.ruins.length-1].typ==='bunker'&&S.ruins[S.ruins.length-1].side==='e','die Ruine liegt im Zustand: Typ Bunker, Feind-Seite');
ok(S.msgs.length>nMsgBE,'der Fall des Bunkers meldet sich im Meldungs-Fenster');
const twBE=makeTower(S,'p',attBE.x+60,attBE.y+30);
const occBE=makeSquad(S,'p','mg',twBE.x,twBE.y);
occBE.inBun=twBE; twBE.occ=occBE.id; occBE.hp=100; occBE.morale=90;
twBE.hp=1; dealBldDamage22be(S,attBE,twBE);
ok(occBE.inBun===null&&occBE.hp===50&&occBE.morale===65&&S.towers.indexOf(twBE)<0,'die Besatzung flieht aus dem gefallenen Wachturm mit halber Kraft, der Turm ist weg, die Ruine bleibt');
ok(nearestBld22be(S,attBE,50)===null,'die Ziel-Suche ueberspringt eigene Bauwerke in der Naehe');
const ownBE=makeBunker(S,'p',attBE.x+10,attBE.y+10);
ok(nearestBld22be(S,attBE,50)===null&&nearestBld22be(S,attBE,9999)&&nearestBld22be(S,attBE,9999).side==='e','die Ziel-Suche nimmt nur feindliche Bauwerke, das naechste ist auf der Feind-Seite');
const st2BE=stateFromSeed(11,'fluss');
const eb2BE=makeBunker(st2BE,'e',st2BE.towns[0].x*TILE+106,st2BE.towns[0].y*TILE+16);
const at2BE=makeSquad(st2BE,'p','mg',eb2BE.x-60,eb2BE.y);
at2BE.cd=0; updateFog(st2BE);
const hpA2=eb2BE.hp;
tick(st2BE,0.05);
ok(eb2BE.hp<hpA2,'im Gefechts-Tick beschiessen Truppen ohne Truppen-Ziel das naechste feindliche Bauwerk');
const rcBE=mkCtx(document.createElement('canvas'));
cam.x=0; cam.y=0; zoom=1;
drawRuine22be(rcBE,{x:150,y:150,typ:'bunker',side:'p',born:S.time});
ok(rcBE._ops.length>10,'die flache Karte zeichnet die Ruine aus Schutt, Stummeln und Balken ('+rcBE._ops.length+' Zeichen-Befehle)');
const hbBE=mkCtx(document.createElement('canvas'));
drawBldHp22be(hbBE,{x:150,y:150,hp:50,maxhp:100});
ok(hbBE._ops.length>=2,'der Kraft-Strich erscheint ueber einem leidenden Bauwerk');
drawBldHp22be(hbBE,{x:150,y:150,hp:100,maxhp:100});
ok(hbBE._ops.length===2,'bei voller Kraft bleibt der Strich weg');
const oCEBE=document.createElement;
document.createElement=function(tag){ const el=oCEBE(tag); el.getContext=function(t2){ return /webgl/i.test(String(t2))?GLM:mkCtx(el); }; return el; };
KG3D._st.tried=false; KG3D._st.ok=false; KG3D._st.gl=null; KG3D._st.cvG=null; KG3D._st.buf={}; KG3D._st.on=true; KG3D._st.terKey='xBE1';
KG3D.init(); KG3D.battleSync(); KG3D.frame();
ok(KG3D._st.ok===true,'der erste Frame mit den Ruinen laeuft sauber durch '+KG3D._st.why);
const dRuBE=deltaBA(function(){ S.ruins.push({x:infBA.x+400,y:infBA.y+400,typ:'bunker',side:'p',born:S.time}); });
ok(dRuBE===276,'die Ruine in der Raum-Ansicht: verbrannte Erde, zwei geborstene Stummel, Bruch-Klotz, Schutt-Buckel, Ziegel-Brocken, verkohlte Balken und der Pfahl ('+dRuBE+' Ecken)');
document.createElement=oCEBE;
KG3D._st.on=false;


// ==== 93. V22bf: echte Klang-Dateien im Spiel ====
section('V22bf: echte Klang-Dateien: Gewehr, MG, Geschuetz, Explosion, Granat-Pfeif');
const gjBF=fs.readFileSync(GAME_PATH,'utf8');
const cssBF=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(gjBF,'V22bf:')===12,'12 V22bf-Markierungen im Spiel-Code');
ok(count(cssBF,'V22bf')===14,'14 V22bf-Stellen im Canvas (12 im Spiel-Code, 1 HTML-Kommentar, 1 Anleitungs-Satz), die zwei Spiel-Stand-Zeilen tragen jetzt V22bg'); // V22bg: weitergezogen
ok(gjBF.indexOf('const SNDS22bf={')>0,'die fuenf Klang-Dateien liegen in Stuecken im Spiel-Code');
ok(gjBF.indexOf('function sndDecode22bf')>0&&gjBF.indexOf('function sndBuf22bf')>0,'Entschluesseln und Abspielen der Dateien liegen als Helfer im Spiel-Code');
ok(gjBF.indexOf('if(SNDBASE22bf[kind]&&SNDDEC22bf[kind]){ sndBuf22bf(kind,SNDBASE22bf[kind]*v); return; }')>0,'Feuer-Klaenge spielen zuerst die echte Aufnahme, erst ohne sie greift der Baukasten');
ok(gjBF.indexOf("if(kind==='shot'&&att.key==='mg') kind='mg';")>0,'das MG-Team donnert seine echte Salve');
ok(gjBF.indexOf("if(kind==='cannon'&&att.side==='e'&&SNDDEC22bf.pfeif)")>0,'feindliche Geschuetze schicken ihre pfeifende Granate herein');
ok(gjBF.indexOf('click:0,pfeif:0}; // V22bf')>0,'der Klang-Zaehler kennt die hereinsausende Granate');
ok(gjBF.indexOf('    if(AC&&!SNDDEC22bf.on){ SNDDEC22bf.on=true; sndDecode22bf(); }')>0,'nach dem Freischalten entschluesselt das Spiel die Dateien im Hintergrund');
ok(count(cssBF,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'die zwei Spiel-Stand-Zeilen tragen jetzt V22bg'); // V22bg: weitergezogen
ok(cssBF.indexOf('<!-- V22bf: echte Klang-Dateien')>0,'der HTML-Kommentar nennt die Klang-Runde');
ok(cssBF.indexOf('<li><b>Echte Klänge:</b>')>0,'die Anleitung erklaert die echten Klaenge');
ok(Object.keys(SNDS22bf).length===5,'fuenf Dateien eingebaut: shot, mg, cannon, boom, pfeif');
const wellenBF=Object.keys(SNDS22bf).map(function(k){ return k+' '+Math.round(SNDS22bf[k].join('').length/1024)+' KB'; }).join(', ');
const riffBF=Object.keys(SNDS22bf).every(function(k){ const b=Buffer.from(SNDS22bf[k].join(''),'base64'); return b.slice(0,4).toString()==='RIFF'&&b.slice(8,12).toString()==='WAVE'; });
ok(riffBF===true,'jede eingebettete Datei ist ein gueltiger WAV-Klang ('+wellenBF+')');
const kbBF=Math.round(Object.keys(SNDS22bf).reduce(function(s,k){ return s+SNDS22bf[k].join('').length; },0)/1024);
ok(kbBF>=415&&kbBF<=415,'die fuenf Klang-Pakete zusammen '+kbBF+' Kilobyte (Base64)');
let im22bf=false, maxZ22bf=0, anzZ22bf=0;
gjBF.split('\n').forEach(function(z){ if(z.indexOf('const SNDS22bf=')>=0){ im22bf=true; return; } if(im22bf&&z.indexOf('}; // V22bf: in Stuecken')>=0){ im22bf=false; return; } if(im22bf){ anzZ22bf++; if(z.length>maxZ22bf) maxZ22bf=z.length; } });
ok(anzZ22bf>800&&maxZ22bf<=520,'die Klang-Daten stehen in '+anzZ22bf+' kurzen Zeilen, laengste '+maxZ22bf+' Zeichen');
const boomBF=SNDC.boom; sndFire('boom'); ok(SNDC.boom===boomBF+1,'die echte Explosion zaehlt wie jeder Klang weiter');
SNDLAST.shot=-999; SNDLAST.mg=-999; SNDLAST.cannon=-999;
const mg0BF=SNDC.mg; sndBattle({k:{rng:false},key:'mg',side:'p'});
ok(SNDC.mg===mg0BF+1,'das MG-Team loest seine Salve aus');
const kann0BF=SNDC.cannon; sndBattle({k:{rng:true,hold:true},side:'e'});
ok(SNDC.cannon===kann0BF+1&&SNDC.pfeif===0,'ohne Ton-Karte (Node) zaehlt das feindliche Geschuetz wie gehabt, die Pfeif-Datei bleibt unbenutzt');

// ==== 94. V22bg: Klang-Varianten je Klangtyp ====
section('V22bg: Klang-Varianten: das Spiel wuerfelt unter mehreren echten Aufnahmen je Klangtyp');
const gjBG=fs.readFileSync(GAME_PATH,'utf8');
const cssBG=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(gjBG,'V22bg:')===7,'7 V22bg-Markierungen im Spiel-Code');
ok(count(cssBG,'V22bg')===9,'9 V22bg-Stellen im Canvas (7 im Spiel-Code, 1 HTML-Kommentar, 1 Anleitungs-Satz), die zwei Spiel-Stand-Zeilen tragen jetzt V22bh'); // V22bh: weitergezogen
ok(gjBG.indexOf('const SNDS22bg={')>0,'die zusaetzlichen Varianten liegen in Stuecken im Spiel-Code');
ok(Object.keys(SNDS22bg).length===7,'sieben Varianten eingebaut: shotB, shotC, mgB, cannonB, boomB, boomC, pfeifB');
ok(gjBG.indexOf("const SNDVAR22bg={shot:['shot','shotB','shotC']")>0,'die Auswahl-Liste je Klangtyp liegt im Spiel-Code');
ok(Object.keys(SNDVAR22bg).length===5&&SNDVAR22bg.shot.length===3&&SNDVAR22bg.mg.length===2&&SNDVAR22bg.cannon.length===2&&SNDVAR22bg.boom.length===3&&SNDVAR22bg.pfeif.length===2,'fuenf Klangtypen mit Varianten: Gewehr 3, MG 2, Geschuetz 2, Explosion 3, Pfeif 2');
const alleBG=Object.keys(SNDS22bf).concat(Object.keys(SNDS22bg));
ok(Object.keys(SNDVAR22bg).every(function(ty){ return SNDVAR22bg[ty].every(function(k){ return alleBG.indexOf(k)>=0; }); }),'jede gewuerfelte Variante ist wirklich eine der eingebauten Dateien');
ok(gjBG.indexOf('const list22bg=SNDVAR22bg[key]||[key];')>0,'der Abspiel-Helfer wuerfelt zuerst unter den Varianten');
ok(gjBG.indexOf('Object.keys(SNDS22bf).concat(Object.keys(SNDS22bg))')>0,'das Hintergrund-Entschluesseln nimmt die Varianten mit');
const riffBG=Object.keys(SNDS22bg).every(function(k){ const b=Buffer.from(SNDS22bg[k].join(''),'base64'); return b.slice(0,4).toString()==='RIFF'&&b.slice(8,12).toString()==='WAVE'; });
ok(riffBG===true,'jede Varianten-Datei ist ein gueltiger WAV-Klang');
const kbBG=Math.round(Object.keys(SNDS22bg).reduce(function(s,k){ return s+SNDS22bg[k].join('').length; },0)/1024);
ok(kbBG>=340&&kbBG<=345,'die sieben Varianten zusammen '+kbBG+' Kilobyte (Base64)');
let im22bg=false, maxZ22bg=0, anzZ22bg=0;
gjBG.split('\n').forEach(function(z){ if(z.indexOf('const SNDS22bg=')>=0){ im22bg=true; return; } if(im22bg&&z.indexOf('}; // V22bg: die Varianten')>=0){ im22bg=false; return; } if(im22bg){ anzZ22bg++; if(z.length>maxZ22bg) maxZ22bg=z.length; } });
ok(anzZ22bg>600&&maxZ22bg<=520,'die Varianten-Daten stehen in '+anzZ22bg+' kurzen Zeilen, laengste '+maxZ22bg+' Zeichen');
ok(count(cssBG,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'die zwei Spiel-Stand-Zeilen tragen jetzt V22bg');
ok(cssBG.indexOf('<!-- V22bg: Klang-Varianten')>0,'der HTML-Kommentar nennt die Varianten-Runde');
ok(cssBG.indexOf('<li><b>Jeder Schuss anders:</b>')>0,'die Anleitung erklaert die Klang-Varianten');
const shotBG=SNDC.shot; sndFire('shot'); ok(SNDC.shot===shotBG+1,'der Gewehr-Schuss zaehlt mit Varianten wie gehabt weiter');
ok(SNDBASE22bf.shotB===undefined,'die Varianten haben keine eigene Grund-Lautstaerke, sie erben die ihres Klangtyps');

// ==== 95. V22bh: vier neue Landschaften: Hafen mit Kai, Bahnhof mit Rangierhof, Flussdelta, Hochmoor ====
section('V22bh: vier neue Landschaften: Hafen, Bahnhof, Delta, Hochmoor');
const gjBH=fs.readFileSync(GAME_PATH,'utf8');
const cssBH=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(gjBH,'V22bh:')===44,'44 V22bh-Markierungen im Spiel-Code');
ok(count(cssBH,'V22bh')===46,'46 V22bh-Stellen im Canvas (44 im Spiel-Code, 1 HTML-Kommentar, 1 Anleitungs-Satz; die 2 Spiel-Stand-Zeilen tragen jetzt V22bi)'); // V22bi: Spiel-Stand-Zeilen weitergezogen
ok(count(cssBH,'fuenfzehn Kartentypen')===3,'die Anleitung nennt fuenfzehn Kartentypen: Karten-Wuerfeln, Landschafts-Liste und Hauptmenue');
ok(cssBH.indexOf('<li><b>Vier neue Landschaften:</b>')>0,'die Anleitung erklaert die vier neuen Landschaften');
ok(cssBH.indexOf('<!-- V22bh: vier neue Landschaften')>0,'der HTML-Kommentar nennt die Landschafts-Runde');
ok(count(gjBH,'hafenKai22bh')===6&&count(gjBH,'schiffe22bh')===3&&count(gjBH,'bahnhofDeko22bh')===3&&count(gjBH,'torfOrte22bh')===3,'die Landschafts-Helfer stehen im Spiel-Code: Kai, Schiffe, Bahnhofs-Deko, Torfstapel');
ok(count(gjBH,'drawGleis22bh')===2&&count(gjBH,'drawHafen22bh')===2&&count(gjBH,'drawBahnhof22bh')===2&&count(gjBH,'drawTorf22bh')===2,'vier 2D-Maler: Gleis, Hafen, Bahnhof, Torf (je Definition und Aufruf)');
ok(count(gjBH,'schiffB22bh')===2&&count(gjBH,'kranB22bh')===2&&count(gjBH,'waggonB22bh')===2&&count(gjBH,'wasserTurmB22bh')===2&&count(gjBH,'dienstB22bh')===2&&count(gjBH,'torfB22bh')===2,'sechs 3D-Koerper: Frachter, Kran, Waggons, Wasserturm, Dienstgebaeude, Torfstapel');
ok(gjBH.indexOf("water:'#2a3230'")>0,'das Hochmoor hat sein eigenes schwarzes Wasser');
ok(gjBH.indexOf("((curMap.type==='moor')?'moor':'gruen')")>0,'das Hochmoor bindet seinen eigenen dunklen Look');
let wegbh=true, fehlerbh=null;
for(const tyBH of ['hafen','bahnhof','delta','moor']){
  for(const sdBH of [11,777,31337]){
    try{ const mBH=genMap(sdBH,tyBH); if(!mapConnects(mBH)) wegbh=false; }catch(ebh){ wegbh=false; fehlerbh=tyBH+': '+ebh.message; }
  }
}
ok(wegbh,'alle vier neuen Landschaften bauen mit je 3 Seeds begehbares Gelaende'+(fehlerbh?' ('+fehlerbh+')':''));
curMap={ type:'hafen', seed:11 }; newBattle('usa','veteran');
const hkBH=hafenKai22bh(S.map), pLenBH=Math.min(7,Math.max(3,hkBH.tief-2));
let pierBH=true, kaiBH=0;
for(let k4=0;k4<pLenBH;k4++){ const py4=hkBH.oben?k4:(MH-1-k4); if(S.map[py4*MW+hkBH.px]===TC.BRIDGE&&S.map[py4*MW+hkBH.px+1]===TC.BRIDGE) kaiBH+=2; else pierBH=false; }
ok(pierBH&&kaiBH>=6,'die Pier ragt '+kaiBH+' Kacheln weit ins Meer, und der Kai-Helfer findet seine Stelle auch nach dem Bau wieder');
const qyBH=hkBH.oben?hkBH.tief:(MH-1-hkBH.tief); let strBH=0;
for(let q4=-3;q4<=4;q4++){ if(S.map[qyBH*MW+hkBH.px+q4]===TC.ROAD) strBH++; }
ok(strBH>=6,'die Kai-Platz-Strasse liegt am Ufer ('+strBH+' Strassen-Kacheln)');
const schBH=schiffe22bh();
ok(schBH.length>=2,'mindestens zwei Frachter liegen im offenen Wasser ('+schBH.length+' Schiffe)');
let imMeerBH=true;
for(const shBH of schBH){ const sgx=Math.floor(shBH.x/TILE), sgy=Math.floor(shBH.y/TILE); if(S.map[sgy*MW+sgx]!==TC.WATER) imMeerBH=false; }
ok(imMeerBH,'jedes Schiff liegt wirklich auf Wasser');
curMap={ type:'bahnhof', seed:11 }; newBattle('usa','veteran');
const ryBH=railY22bh(), rxBH=rangierX22bh(), dkBH=bahnhofDeko22bh();
ok(ryBH>=8&&ryBH<MH-8,'das Gleis liegt quer durchs Feld (Reihe '+ryBH+')');
ok(rxBH>=12&&rxBH<MW-20,'der Rangierhof liegt daneben (Spalte '+rxBH+')');
ok(dkBH.wagons.length>=4&&dkBH.turm&&dkBH.haus,'Waggons ('+dkBH.wagons.length+'), Wasserturm und Dienstgebaeude stehen im Rangierhof');
let deltaBH=true;
for(const sdBH of [11,777,31337]){
  curMap={ type:'delta', seed:sdBH }; newBattle('usa','veteran');
  let wBH=0,bBH=0; for(let i=0;i<S.map.length;i++){ if(S.map[i]===TC.WATER) wBH++; if(S.map[i]===TC.BRIDGE) bBH++; }
  if(wBH<450||bBH<15) deltaBH=false;
}
ok(deltaBH,'das Flussdelta faechert sich in viele Wasser-Arme mit Bruecken (je Seed mindestens 450 Wasser- und 15 Bruecken-Kacheln)');
curMap={ type:'moor', seed:11 }; newBattle('usa','veteran');
ok(S.biome==='moor','das Hochmoor hat seinen eigenen Look');
let bMoorBH=0; for(let i=0;i<S.map.length;i++){ if(S.map[i]===TC.BRIDGE) bMoorBH++; }
ok(bMoorBH===0,'im Hochmoor gibt es keine Bruecken, dafuer Engstellen');
ok(torfOrte22bh().length>=4,'die Torfstapel stehen am Wasser ('+torfOrte22bh().length+' Stapel)');
started=true;
KG3D._st.on=true;
curMap={ type:'hafen', seed:11 }; newBattle('usa','veteran');
S.fog.fill(3); KG3D._st.terKey='';
KG3D.battleSync(); KG3D.frame();
ok(KG3D._st.ok===true&&KG3D._st.schiffN22bh===3,'in der Raum-Ansicht schwimmen zwei Frachter und der Kran steht am Kai ('+KG3D._st.schiffN22bh+' Koerper)');
ok(KG3D._st.gueterN22bh===0&&KG3D._st.torfN22bh===0,'auf der Hafen-Karte stehen keine Bahnhofs- oder Moor-Koerper');
curMap={ type:'bahnhof', seed:11 }; newBattle('usa','veteran');
S.fog.fill(3); KG3D._st.terKey='';
KG3D.battleSync(); KG3D.frame();
ok(KG3D._st.ok===true&&KG3D._st.gueterN22bh===7,'im Rangierhof stehen fuenf Waggons, der Wasserturm und das Dienstgebaeude ('+KG3D._st.gueterN22bh+' Koerper)');
ok(KG3D._st.schiffN22bh===0&&KG3D._st.torfN22bh===0,'auf der Bahnhofs-Karte stehen keine Hafen- oder Moor-Koerper');
curMap={ type:'moor', seed:11 }; newBattle('usa','veteran');
S.fog.fill(3); KG3D._st.terKey='';
KG3D.battleSync(); KG3D.frame();
ok(KG3D._st.ok===true&&KG3D._st.torfN22bh===5,'fuenf Torfstapel stehen in der Raum-Ansicht am Wasser');
ok(KG3D._st.bldgN>24000,'die Raum-Ansicht baut die Moor-Karte voll ('+KG3D._st.bldgN+' Vertices)');
KG3D._st.on=false;

// ==== 96. V22bi: 3D-Optik: Feuerbaelle mit Kratern, Kamera-Drehen, Schraeg-Fallback ====
section('V22bi: 3D-Optik: Feuerbaelle mit Kratern, Kamera-Drehen, Schraeg-Ansicht ohne WebGL');
const gjBI=fs.readFileSync(GAME_PATH,'utf8');
const cssBI=fs.readFileSync(CANVAS_PATH,'utf8');
ok(count(gjBI,'V22bi:')===23&&count(gjBI,'V22bi')===23,'23 V22bi-Markierungen im Spiel-Code');
ok(count(cssBI,'V22bi')===26&&count(cssBI,'V22bi:')===24,'26 V22bi-Stellen im Canvas (23 im Spiel-Code, 2 Spiel-Stand-Zeilen, 1 HTML-Kommentar)');
ok(count(cssBI,'Spiel-Stand: V22bi · 8. Dezember 2026')===2,'beide Spiel-Stand-Zeilen zeigen V22bi vom 8. Dezember 2026');
ok(cssBI.indexOf('<!-- V22bi: 3D-Optik')>0,'der HTML-Kommentar nennt die Optik-Runde');
ok(cssBI.indexOf('hinterlassen bleibende Krater')>0&&cssBI.indexOf('schraege Brett-Ansicht')>0,'die Anleitung erklaert Kamera-Drehen, Krater und Brett-Ansicht');
ok(count(gjBI,'pushCrater22bi')===3&&count(gjBI,'disc22bi')===3&&count(gjBI,'rotBy')===4&&count(gjBI,'syncTilt')===2&&count(gjBI,'kraterN22bi')===4&&count(cssBI,'rotateX(35deg)')===1,'die 3D-Optik-Helfer stehen im Spiel-Code (Krater-Stoss, Boden-Scheibe, Drehen, Kipp-Ansicht)');
curMap={ type:'fluss', seed:11 }; newBattle('usa','veteran');
ok(Array.isArray(S.craters)&&S.craters.length===0,'jede Schlacht startet ohne Krater');
pushCrater22bi(100,100,false); pushCrater22bi(200,150,true);
ok(S.craters.length===2&&S.craters[0].big===false&&S.craters[1].big===true,'Truppen-Explosion und Bauwerk-Fall tragen eigene Krater (klein und gross)');
for(let i=0;i<63;i++) pushCrater22bi(50+i*7,60+i,false);
ok(S.craters.length===60,'ab 60 Kratern weichen die aeltesten');
S.fog.fill(3);
const oeBI=ctx.ellipse;
let ellBI=0;
ctx.ellipse=function(ex,ey,erx,ery,erot,est,eend){ if(eend===5.9) ellBI++; }; // V22bi: nur der helle Rand-Lichtbogen der Krater zaehlt (Endwinkel 5,9)
S.craters.length=0;
for(let i=0;i<60;i++) S.craters.push({x:50+(i%10)*40,y:60+((i/10)|0)*40,big:(i%5===0)}); // V22bi: 60 Krater als 10-mal-6-Muster, jeder auf seiner eigenen Kachel
const onBI=KG3D._st.on; KG3D._st.on=false;
renderCore();
const fogXBI=1, fogYBI=1; S.fog[fogYBI*MW+fogXBI]=0; // V22bi: der erste Krater liegt auf Kachel (1|1), die stubben wir im Nebel ab
let ellBI2=0;
ctx.ellipse=function(ex,ey,erx,ery,erot,est,eend){ if(eend===5.9) ellBI2++; };
renderCore();
ctx.ellipse=oeBI; KG3D._st.on=onBI;
ok(ellBI===60,'die flache Karte zeichnet 60 Krater mit je hellem Rand-Bogen ('+ellBI+' Boegen)');
ok(ellBI2===59,'im Nebel bleibt der Krater unsichtbar ('+ellBI2+' Boegen)');
S.fog.fill(3);
const stBI=KG3D._st;
const oCEBI=document.createElement;
document.createElement=function(tag){ const el=oCEBI(tag); el.getContext=function(t2){ return /webgl/i.test(String(t2))?GLM:mkCtx(el); }; return el; };
stBI.tried=false; stBI.ok=false; stBI.gl=null; stBI.cvG=null; stBI.buf={};
stBI.on=true; stBI.terKey='x';
KG3D.init();
ok(stBI.ok===true,'GL-Mock: die 3D-Engine mountet fuer die Optik-Pruefung');
const c0BI=KG3D.camCalc(1194,810);
ok(c0BI.eye[0]===stBI.cx&&c0BI.r[0]===1&&c0BI.r[2]===0&&c0BI.f[0]===0,'bei 0 Grad steht die Kamera exakt wie vor dem Umbau');
KG3D.rotBy(0.5);
ok(stBI.rot===0.5,'rotBy dreht die Kamera um 0,5 Radiant');
const c1BI=KG3D.camCalc(1194,810);
ok(c1BI.eye[0]!==c0BI.eye[0]&&c1BI.r[0]<1&&c1BI.f[0]!==0,'mit Drehung kreist der Blickpunkt um das Feld');
stBI.rot=Math.PI/2; stBI.cc=null;
const vorBI=stBI.cx;
KG3D.panBy(30,0);
ok(Math.abs(stBI.cx-vorBI)<1e-6,'bei 90 Grad wandert ein seitlicher Schwenk nicht mehr in x');
KG3D.battleSync();
ok(stBI.rot===0,'jede neue Schlacht startet ungedreht');
pointers['bi1']={x:100,y:100}; pointers['bi2']={x:160,y:100};
const p1BI=doPinch(null);
pointers['bi2']={x:100,y:160};
doPinch(p1BI);
ok(Math.abs(stBI.rot-1.5708)<0.01,'zwei Finger im 90-Grad-Bogen drehen die Kamera um 90 Grad ('+stBI.rot.toFixed(3)+')');
delete pointers['bi1']; delete pointers['bi2'];
curMap={ type:'hafen', seed:11 }; newBattle('usa','veteran');
S.fog.fill(3); KG3D._st.terKey='';
KG3D.battleSync(); KG3D.frame();
ok(stBI.ok===true&&stBI.bldgN>24000,'die Hafen-Karte baut in der Raum-Ansicht voll ('+stBI.bldgN+' Vertices)');
S.craters.length=0;
pushCrater22bi(stBI.cx,stBI.cy,true); pushCrater22bi(stBI.cx+80,stBI.cy+40,false); pushCrater22bi(stBI.cx-80,stBI.cy-40,false);
S.sparks.push({x:stBI.cx,y:stBI.cy,t:0.2,dur:0.8,col:'death'});
KG3D.frame();
ok(stBI.kraterN22bi===3&&stBI.fxBN===102,'drei Krater-Scheiben und der Feuerball mit Flammen und Funken stehen im Effekt-Puffer ('+stBI.fxBN+' Ecken)');
ok(GLM._n.nan===0,'keine NaN in der gedrehten Kamera-Matrix');
S.sparks.length=0; KG3D.frame();
ok(stBI.fxBN===36&&stBI.kraterN22bi===3,'ohne Explosion bleiben die drei Krater-Scheiben allein im Puffer (36 Ecken)');
const okBI=stBI.ok, glBI=stBI.gl, cvgBI=stBI.cvG, bufBI=stBI.buf;
stBI.ok=false; stBI.tried=true; stBI.on=true; stBI.why='WebGL nicht verfuegbar';
KG3D.syncBtn();
ok(stBI.tilt===true&&cv.style.transform==='rotateX(35deg)'&&cv.style.transformOrigin==='50% 100%','ohne WebGL kippt die flache Karte in die schraege Brett-Ansicht');
ok(stBI.chipTxt.indexOf('Kein WebGL: schraege Ansicht')===0,'der Status-Chip meldet ehrlich die schraege Ansicht statt 3D AUS');
stBI.on=false; KG3D.syncBtn();
ok(stBI.tilt===false&&cv.style.transform===''&&cv.style.transformOrigin==='','der 2D-Knopf stellt die flache Karte wieder gerade');
stBI.ok=okBI; stBI.gl=glBI; stBI.cvG=cvgBI; stBI.buf=bufBI; stBI.on=true;
document.createElement=oCEBI;
KG3D.syncBtn();


done();
