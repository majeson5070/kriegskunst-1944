'use strict';
// ============================================================
// career_tail.js: V19-Testsuite fuer KRIEGSKUNST 1944
// (iPad-Querbild + prozedurale Karten + Gefechts-Grafik + Regression V18f/g/h/i/j)
// ============================================================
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
  ok(cvx.indexOf('KRIEGSKUNST 1944 · VERSION 27.11.2026 · V19')>=0,'Versionssiegel vorhanden');
  ok(count(cvx,'· V19')===1,"Siegel '· V19' genau 1x");
  ok(count(cvx,'· V18')===0,"kein '· V18' Rest");
  ok(cvx.indexOf('overflow-y:auto; -webkit-overflow-scrolling:touch')>=0,'iPad-Fix: Overlays scrollen (Quer-Modus)');
  ok(cvx.indexOf('.ovl>.card{ margin:auto; }')>=0,'iPad-Fix: Karte bleibt mittig, nichts wird abgeklipst');
  ok(cvx.indexOf('max-height:max(200px, calc(100vh - 420px))')>=0,'iPad-Fix: Strategie-Karte passt in die Bildschirmhoehe');
  ok(count(cvx,'id="carMore"')===1,'iPad-Fix: drei Neben-Knoepfe in einer Zeile (carMore)');
  ok(count(cvx,'⚡ SCHWERE VARIANTE')===2&&cvx.indexOf('id="carHard">⚡ SCHWERE VARIANTE<')>=0,'schwere Variante bleibt erreichbar (carHard-Knopf)');
  ok(count(cvx,'<script>')===2&&count(cvx,'</script>')===2,'2 Script-Bloecke');
  ok(cvx.endsWith('</html>\n'),'endet mit </html>');
  ok(Buffer.byteLength(cvx,'utf8')<1048576,'kleiner 1 MB');
  ok(count(cvx,'CAR.movesE')===7,"'CAR.movesE' 7x");
  ok(count(cvx,'rote Pfeile')===2,"'rote Pfeile' 2x");
  ok(count(cvx,'Rote Pfeile')===1,"'Rote Pfeile' 1x");
  ok(count(cvx,' · RANG: ')===3,"' · RANG: ' 3x (Titel, Karriere-Knopf, Einsatz-Knopf)");
  ok(count(cvx,'Städte: dir')===0,"Tippfehler 'Städte: dir' beseitigt");
  ok(count(cvx,'Brigadeggeneral')===0,"kein doppeltes g im hoechsten Rang");
  ok(count(cvx,'Belohnungen auf der Karriere-Karte')===1,'Hilfe-Punkt Belohnungen 1x');
  ok(gj.endsWith('goHomeMenu();\ngameLoop(0);\nrender();\n'),'game.js-Extraktion vollstaendig');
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

// ==== 8. Wehrmacht-Zuege sichtbar (V18j: movesE + Pfeile) ====
section('Sichtbare Wehrmacht-Bewegungen');
THEATER=THEATERS[0]; CAR=null; carNew();
CAR.divs=CAR.divs.filter(function(d){ return d.side==='p'||d.name==='15. Panzer'; });
const fpm2=divByName('15. Panzer');
ok(fpm2.x===9&&fpm2.y===3,'15. Panzer allein auf der Karte bei (9,3)');
infoLog.length=0;
carEnemyPhase();
ok(CAR.movesE.length===1,'ein Wehrmacht-Zug gemerkt');
const mv=CAR.movesE[0];
ok(mv.name==='15. Panzer'&&mv.fx===9&&mv.fy===3,'Zug-Herkunft stimmt');
ok(Math.max(Math.abs(mv.tx-9),Math.abs(mv.ty-3))===1&&cPass(mv.tx,mv.ty),'Ziel ist ein freies Nachbartfeld');
ok(fpm2.x===mv.tx&&fpm2.y===mv.ty,'Division steht auf dem Ziel');
ok(CAR.own[mv.tx+','+mv.ty]==='e','Feld auf der Karte ist deutsch');
ok(infoLog.some(function(m){ return m.indexOf('Wehrmacht marschiert: 15. Panzer')===0; }),'Meldung: Wehrmacht marschiert (Verstaerkungs-Meldungen duerfen spaeter kommen)');
ok(CAR.round===2,'Runde weitergezaehlt');
carZoom=1; carPanX=0; carPanY=0;
const cctx=TAGS.carCv._ctx;
const opStart=cctx._ops.length;
drawCareer();
let arrow=false, startDot=false;
for(let i=opStart;i<cctx._ops.length-1;i++){
  const o=cctx._ops[i], o2=cctx._ops[i+1];
  if(o[0]==='moveTo'&&o[1]===mv.fx*64+32&&o[2]===mv.fy*64+32&&
     o2[0]==='lineTo'&&o2[1]===mv.tx*64+32&&o2[2]===mv.ty*64+32) arrow=true;
  if(o[0]==='arc'&&o[1]===mv.fx*64+32&&o[2]===mv.fy*64+32&&o[3]===5) startDot=true;
}
ok(arrow,'roter Pfeil vom alten zum neuen Feld gezeichnet');
ok(startDot,'Start-Kreis des Pfeils gezeichnet');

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
  ok(CAR.movesE.length>=1&&CAR.round===2,'Wehrmacht-Runde im Rauch-Test');
  drawCareer();
  ok(true,'Strategie-Karte zeichnet ohne Fehler');
}catch(e){ smokeErr=e; ok(false,'Rauch-Test: '+ (smokeErr&&smokeErr.message)); }

// ==== 13. V19: Prozedurale Karten und zwei neue Kartentypen ====
section('V19: Karten-Vielfalt');
ok(MAPKEYS.length===7&&MAPKEYS.indexOf('kueste')>=0&&MAPKEYS.indexOf('polder')>=0,'7 Kartentypen mit Kuestenland und Polderland');
let conAll=true;
for(const ty of MAPKEYS){
  for(const sd of [11,777,31337]){
    const mm=genMap(sd,ty);
    if(!mapConnects(mm)) conAll=false;
  }
}
ok(conAll,'alle 7 Kartentypen mit je 3 Seeds begehbar (Fuss und Fahrzeug)');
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
section('V19: Rauch-Test je Kartentyp');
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

done();
