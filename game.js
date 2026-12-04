'use strict';
// LOGIC-BEGIN (reine Spielregeln, kein DOM - wird automatisch getestet)
const TILE=32; // V18c: Spielfeld drehbar: MW/MH veraenderlich (Standard 88 x 50 quer, gedreht 50 x 88 hochkant)
let MW=88, MH=50, WW=MW*TILE, WH=MH*TILE;
const TC={GRASS:0,FOREST:1,HILL:2,WATER:3,BRIDGE:4,ROAD:5};
const TER=[
  {name:'Wiese',   spd:1.00, def:0.00, block:false, noVeh:false},
  {name:'Wald',    spd:0.55, def:0.25, block:false, noVeh:true },
  {name:'Huegel',  spd:0.72, def:0.35, block:false, noVeh:false}, // V21q: Panzer und Fahrzeuge koennen Huegel erklimmen
  {name:'Fluss',   spd:0.00, def:0.00, block:true , noVeh:false},
  {name:'Bruecke', spd:1.00, def:-0.05,block:false, noVeh:false},
  {name:'Strasse', spd:1.35, def:-0.08,block:false, noVeh:false}
];
// V19: Die Orte liegen nicht mehr fest. makeTowns() wuerfelt sie je Karte neu.
// Index 0 ist immer das eigene Hauptquartier, Index 10 immer das Wehrmacht-HQ (GARR-Besatzung zaehlt darauf).
const TOWNPOOL=['Colombelle','Saint-Aubin','Dournon','Ferme du Bois','Vieux-Pré','Colline','Bayewald',
  'Weidenburg','Steinbach','Roncevaux','Montclair','Aubeterre','Brévannes','Fleurival','Longvillers',
  'Steinhain','Wolfsfeld','Hochwald','Grevenbruch','Mühlenbeck','Rothenfels','Eichbourg','Kaltbach','Dünental'];
let TOWNS=[
  {x:6,  y:25, name:'Brückenkopf West', owner:'p', hq:true },
  {x:13, y:13, name:'Colombelle',       owner:'e'},
  {x:13, y:37, name:'Saint-Aubin',      owner:'e'},
  {x:24, y:25, name:'Dournon',          owner:'e'},
  {x:38, y:12, name:'Ferme du Bois',   owner:'e'},
  {x:37, y:26, name:'Vieux-Pré',        owner:'e'},
  {x:38, y:39, name:'Colline',          owner:'e'},
  {x:50, y:25, name:'Bayewald',         owner:'e'},
  {x:68, y:14, name:'Weidenburg',       owner:'e'},
  {x:68, y:36, name:'Steinbach',        owner:'e'},
  {x:82, y:25, name:'Wehrmacht-HQ',     owner:'e', hq:true }
];
function makeTowns(seed,mtyp){ // V19: 11 Orte pro Karte neu wuerfeln (deterministisch je Seed)
  const rnd=mulberry32(((seed||11)^0x9e37)>>>0);
  const coast=(mtyp==='kueste'); // Kueste: Meer oben oder unten, Orte bleiben im Mittelband
  const yMin=coast?12:4, yMax=coast?(MH-12):(MH-4);
  const midY=function(){ return yMin+Math.floor(rnd()*(yMax-yMin+1)); };
  const west={x:4+Math.floor(rnd()*4), y:midY(), name:'Brückenkopf West', owner:'p', hq:true};
  const east={x:MW-8+Math.floor(rnd()*4), y:midY(), name:'Wehrmacht-HQ', owner:'e', hq:true};
  const towns=[west];
  const names=TOWNPOOL.slice();
  for(let i=0;i<9;i++){ // 9 Mittelstaedte in Bannern von West nach Ost
    const band=(MW-26)/9;
    let bx,by,guard=0,good=false;
    while(guard<80&&!good){
      bx=Math.floor(11+band*(i+0.5)+(rnd()-0.5)*band*0.8);
      by=midY(); good=true;
      for(const t of towns.concat([east])){ if(Math.abs(t.x-bx)<5&&Math.abs(t.y-by)<5){ good=false; break; } }
      if(!good) guard++;
    }
    if(!good){ bx=Math.floor(11+band*(i+0.5)); by=(yMin+yMax)>>1; } // Notfall: Band-Mitte
    const ni=Math.floor(rnd()*names.length);
    towns.push({x:bx, y:by, name:names.splice(ni,1)[0]||('Dorf '+(i+1)), owner:'e'});
  }
  towns.push(east);
  return towns;
}
const KINDS={
  inf:{key:'inf', name:'Schützentrupp', pl:4, hp:130, dmg:16, rg:38,  sp:46, cd:1.1, rng:false, sight:6},
  mg:{key:'mg',  name:'MG-Team',       pl:3, hp:72,  dmg:9,  rg:160, sp:42, cd:2.2, rng:true, sight:6},
  at:{key:'at',  name:'Panzerabwehr',  pl:2, hp:90,  dmg:34, rg:60,  sp:38, cd:2.4, rng:true, vsVeh:2.2, sight:5},
  tank:{key:'tank',name:'Panzer',       pl:1, hp:300, dmg:40, rg:95,  sp:34, cd:2.6, rng:true, veh:true, sight:5},
  art:{key:'art', name:'Feldhaubitze',  pl:4, hp:100, dmg:48, rg:300, sp:18, cd:5.0, rng:true, vsVeh:1.4, sight:2, hold:true},
  lvt:{key:'lvt', name:'Buffalo-LVT',   pl:1, hp:240, dmg:15, rg:58,  sp:40, cd:2.2, rng:true, veh:true, swim:true, sight:5},
  medi:{key:'medi', name:'Sanitätertrupp', pl:3, hp:95, dmg:4, rg:34, sp:50, cd:1.6, rng:false, heal:9, healR:100, noAggro:true, sight:6},
  pionier:{key:'pionier', name:'Pioniertrupp', pl:4, hp:150, dmg:10, rg:42, sp:46, cd:1.3, rng:false, pio:true, sight:6},
  cmd:{key:'cmd', name:'Kommandant',    pl:1, hp:150, dmg:12, rg:38,  sp:50, cd:1.2, rng:false, aura:170, rally:260, vsVeh:0.35, sight:7}
};
const FORMS={
  line:  {key:'line',  name:'Linie',   atk:1.12, defMul:0.85, spd:0.92},
  column:{key:'column',name:'Kolonne', atk:0.80, defMul:1.12, spd:1.25},
  wedge: {key:'wedge', name:'Keil',    atk:1.35, defMul:1.18, spd:1.00}
};
const FACTIONS={
  british:{key:'british', name:'8. Armee', land:'Briten', flag:'🇬🇧', tint:'#4a6b8a', desc:'Wüstenerfahrene Veteranen, ruhige Hand'},
  canada:{key:'canada', name:'1. Kanadische Armee', land:'Kanada', flag:'🇨🇦', tint:'#6a8a4a', desc:'Zäh und hart im Nahkampf'},
  usa:{key:'usa', name:'1. US-Armee', land:'USA', flag:'🇺🇸', tint:'#556b2f', desc:'Gut ausgestattet, starke Unterstützung'}
};
const DIFFS={rekrut:0.6, veteran:1.0, elite:1.4};
const STATE_NAMES={ready:'Bereit', march:'Unterwegs', fight:'Kaempft', flee:'Flieht', dead:'Aufgerieben'};
const RANK_NAMES=['Frisch', 'Veteran', 'Sturmtrupp', 'Elite']; // Stufe 0 bis 3
const CAPTURE_R=80, CONTEST_R=220, CAP_RATE=100/6; // V22a: Hinweis-Reichweite vergroessert, der Chip erscheint frueher
const FOG_R=6; // Sichtweite in Kacheln
// Nachschub: Kosten (Munition/Treibstoff) und Bauzeit neuer Truppen
const PROD={
  inf: {mun:100, fuel:10,  t:6},
  mg:  {mun:150, fuel:15,  t:8},
  at:  {mun:130, fuel:25,  t:9},
  tank:{mun:220, fuel:120, t:16},
  art: {mun:210, fuel:30,  t:14},
  lvt: {mun:190, fuel:70,  t:12},
  medi:{mun:120, fuel:15, t:8},
  pionier:{mun:110, fuel:15, t:7}
};
const RES_CAP=999;
// Einkommen: Grund Rate + Zuschlag je eigenem Ort; Wehrmacht wächst mit dem Schwierigkeitsgrad
function incomeF(S,side){
  let m=2, f=0.5;
  for(const t of S.towns){ if(t.owner===side){ m+=3.5; f+=1.0; } }
  if(side==='p'){ for(const h of (S.houses||[])){ m+=2.0; f+=0.7; } }
  if(side==='e'){ m*=Math.max(0.4,S.diff||1); f*=Math.max(0.4,S.diff||1); }
  return {m:m, f:f};
}
function tickEconomy(S,dt){
  const ip=incomeF(S,'p'), ie=incomeF(S,'e');
  S.mun=Math.min(RES_CAP,S.mun+ip.m*dt);
  S.fuel=Math.min(RES_CAP,S.fuel+ip.f*dt);
  S.emun=Math.min(RES_CAP,S.emun+ie.m*dt);
  S.efuel=Math.min(RES_CAP,S.efuel+ie.f*dt);
}
// Truppenbau: Fuss-Truppen in der Kaserne, Fahrzeuge in der Werkstatt
const PROD_W=['tank','art','lvt']; // Werkstatt baut Fahrzeuge und gezogene Geschuetze
function prodBld(key){ return PROD_W.indexOf(key)>=0?'werk':'kas'; }
function ownBld(S,typ){
  const arr=(typ==='werk')?S.werks:S.kasernes;
  if(!arr) return null;
  for(const b of arr){ if(b.side==='p') return b; }
  return null;
}
function startProd(S,key){
  const c=PROD[key];
  if(!c) return {ok:false, reason:'unbekannt'};
  if(S.over) return {ok:false, reason:'schlacht'};
  const bld=prodBld(key), b=ownBld(S,bld);
  if(!b) return {ok:false, reason:bld};
  if(S.prod.length>=3) return {ok:false, reason:'voll'};
  if(S.mun<c.mun||S.fuel<c.fuel) return {ok:false, reason:'vorrat'};
  S.mun-=c.mun; S.fuel-=c.fuel;
  S.prod.push({key:key, t:0, dur:c.t, bld:bld});
  return {ok:true};
}
function cancelProd(S,idx){
  if(!S.prod[idx]) return false;
  const it=S.prod.splice(idx,1)[0], c=PROD[it.key];
  S.mun+=c.mun; S.fuel+=c.fuel;
  return true;
}
function tickProd(S,dt){
  if(!S.prod.length) return;
  const it=S.prod[0];
  it.t+=dt;
  if(it.t<it.dur) return;
  S.prod.shift();
  const c=PROD[it.key], b=ownBld(S,it.bld);
  if(b){
    makeSquad(S,'p',it.key,b.x+36,b.y+16);
    const bn=(it.bld==='werk')?'Werkstatt':'Kaserne';
    pushMsg(S,kindLabel(S,{side:'p',key:it.key})+' verlässt die '+bn+' und ist einsatzbereit.');
  }else{
    S.mun+=c.mun; S.fuel+=c.fuel;
    pushMsg(S,'Produktion abgebrochen: Das Herstellungs-Gebäude ist verloren.');
  }
}

function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function clamp(v,a,b){return v<a?a:(v>b?b:v);}

const MAPTYPES=[
  {key:'fluss', name:'Flussland',   desc:'Zwei grosse Fluesse, Waelder und Huegel. Der Klassiker.'},
  {key:'seen',  name:'Seenplatte',  desc:'Zusaetzliche Seen und Engstellen. Vorsichtig am Ufer.'},
  {key:'wald',  name:'Dichtes Waldland', desc:'Viel Deckung, kein freies Schussfeld.'},
  {key:'berg',  name:'Bergland',    desc:'Hoehenzuege und Passe. Wer oben steht, gewinnt.'},
  {key:'steppe',name:'Offene Steppe', desc:'Kaum Deckung, schnelle Panzervorstoesse.'},
  {key:'kueste',name:'Küstenland', desc:'Meer, Strand und Landungsboote. Wer den Strand haelt, haelt den Nachschub.'}, // V19
  {key:'polder',name:'Polderland',  desc:'Grade Kanuele und viele Bruecken. Schnelle Wege, wenig Deckung.'}, // V19
  {key:'heidemoor',name:'Heide und Moor', desc:'Weite Heide, Moorseen und Baeche. Keine Bruecken, dafuer Engstellen.'} // V20
];
function mapNameF(mtyp){ for(const t of MAPTYPES){ if(t.key===mtyp) return t.name; } return MAPTYPES[0].name; }
// Pruefung: Jeder Ort muss vom Hauptquartier aus erreichbar sein (Fuss UND Fahrzeug)
function mapConnects(m){
  for(const veh of [true,false]){
    for(const tt of TOWNS){
      const want=tt.y*MW+tt.x, start=TOWNS[0].y*MW+TOWNS[0].x;
      if(want===start) continue;
      const seen=new Uint8Array(MW*MH), q=[start]; seen[start]=1;
      let ok=false;
      while(q.length){
        const c=q.shift(), cx=c%MW, cy=(c/MW)|0;
        if(c===want){ ok=true; break; }
        const nb=[[1,0],[-1,0],[0,1],[0,-1]];
        for(const dd of nb){
          const nx2=cx+dd[0], ny2=cy+dd[1];
          if(nx2<0||ny2<0||nx2>=MW||ny2>=MH) continue;
          const t=m[ny2*MW+nx2], ter=TER[t];
          if(ter.block||(veh&&ter.noVeh)) continue;
          const id=ny2*MW+nx2;
          if(!seen[id]){ seen[id]=1; q.push(id); }
        }
      }
      if(!ok) return false;
    }
  }
  return true;
}
function genMapTry(seed,mtyp){
  const rnd=mulberry32(seed||11);
  const m=new Array(MW*MH).fill(TC.GRASS);
  const put=function(x,y,t){ if(x>=0&&y>=0&&x<MW&&y<MH) m[y*MW+x]=t; };
  const at=function(x,y){ return (x>=0&&y>=0&&x<MW&&y<MH)?m[y*MW+x]:-1; };
  const blob=function(cx,cy,r,t){ /* nur Wiese ueberschreiben */
    for(let y=Math.floor(cy-r);y<=Math.ceil(cy+r);y++)
      for(let x=Math.floor(cx-r);x<=Math.ceil(cx+r);x++){
        const d=Math.hypot(x-cx,y-cy);
        if(d<=r*(0.72+0.5*rnd()) && at(x,y)===TC.GRASS) put(x,y,t);
      }
  };
  const rpos=function(){ return [3+Math.floor(rnd()*(MW-6)), 3+Math.floor(rnd()*(MH-6))]; };
  const scatter=function(count,t,rmin,rmax){
    for(let i=0;i<count;i++){ const p=rpos(); blob(p[0],p[1],rmin+rnd()*(rmax-rmin),t); }
  };
  // V20: Nicht jede Gegend hat Bruecken. Einige Karten kommen ganz ohne aus,
  // dafuer mit Baechen, die in einem See oder Moor versickern.
  const nbrP={ fluss:0.38, seen:0.7, wald:0.5, berg:0.5, steppe:0.8, kueste:0.45, polder:0.0, heidemoor:1.0 };
  const noBridges=rnd()<(nbrP[mtyp]!==undefined?nbrP[mtyp]:0.4);
  // V19: Kueste: Meeresband oben oder unten mit welliger Kuestenlinie
  const sea=(mtyp==='kueste'), seaTop=sea?rnd()<0.5:false;
  if(sea){
    const sw=2+Math.floor(rnd()*2), ph=rnd()*6.283;
    for(let x=0;x<MW;x++){
      const d=Math.max(0,Math.round(sw+1.6*Math.sin(x*0.17+ph)+rnd()*1.2));
      for(let y=0;y<d;y++) put(x,(seaTop?y:(MH-1-y)),TC.WATER);
    }
  }
  // V19: Strassen: L-foermige Verbindungen von West nach Ost durch alle Orte, plus Querverbindung
  const sorted=TOWNS.slice().sort(function(a,b){ return a.x-b.x; });
  const roadTo=function(from,t){
    const my=rnd()<0.5?from.y:t.y;
    for(let x=Math.min(from.x,t.x);x<=Math.max(from.x,t.x);x++) put(x,my,TC.ROAD);
    for(let y=Math.min(my,t.y);y<=Math.max(my,t.y);y++) put(t.x,y,TC.ROAD);
  };
  let pv=sorted[0];
  for(let i=1;i<sorted.length;i++){ roadTo(pv,sorted[i]); pv=sorted[i]; }
  { // eine zufaellige Querverbindung fuer Umleitungen
    const a=sorted[1+Math.floor(rnd()*(sorted.length-2))], b=sorted[1+Math.floor(rnd()*(sorted.length-2))];
    if(a&&b&&a!==b) roadTo(a,b);
  }
  // V20: Fluesse und Baeche. side: 0 = beide Kanten zufaellig, 1 = von Kante 0, 2 = von der Gegenkante
  const RIVERS=[];
  const addRiver=function(vert,ampMax,partial,side){
    const w=1+Math.floor(rnd()*2);
    const amp=Math.floor(rnd()*(ampMax+1));
    const freq=0.5+rnd()*1.3, ph=rnd()*6.283;
    const base=vert?(10+Math.floor(rnd()*(MW-20))):(6+Math.floor(rnd()*(MH-12)));
    const L=vert?MH:MW;
    let i0=0, i1=L-1;
    if(partial){
      const len=Math.floor(L*(0.45+0.35*rnd()));
      const swap=(side===2)||((side!==1)&&(rnd()<0.5));
      if(swap){ i0=Math.max(0,L-1-len); i1=L-1; } else { i0=0; i1=Math.min(L-1,len); }
    }
    const c=[];
    for(let i=0;i<L;i++) c.push((i>=i0&&i<=i1)?Math.round(base+amp*Math.sin((i/L)*freq*6.283+ph)):-9999);
    RIVERS.push({vert:!!vert,w:w,c:c,i0:i0,i1:i1,partial:!!partial,kanal:false});
  };
  if(mtyp==='polder'){ // grade Kanuele, aber nie direkt durch Ort-Reihen
    const tY=TOWNS.map(function(t){ return t.y; }), tX=TOWNS.map(function(t){ return t.x; });
    const free=function(v,arr){ for(const q of arr){ if(Math.abs(q-v)<3) return false; } return true; };
    const canal=function(vert,pos){ const c=[], L=vert?MH:MW; for(let i=0;i<L;i++) c.push(pos); RIVERS.push({vert:!!vert,w:1,c:c,i0:0,i1:L-1,partial:false,kanal:true}); };
    let nH=2+Math.floor(rnd()*2), nV=2+Math.floor(rnd()*2), guard=0;
    while(nH>0&&guard<200){ const yy=4+Math.floor(rnd()*(MH-8)); guard++; if(free(yy,tY)){ canal(false,yy); nH--; } }
    guard=0;
    while(nV>0&&guard<200){ const xx=6+Math.floor(rnd()*(MW-12)); guard++; if(free(xx,tX)){ canal(true,xx); nV--; } }
  }
  else if(mtyp==='fluss'){
    if(noBridges){ addRiver(true,7,true,0); if(rnd()<0.5) addRiver(rnd()<0.4,5,true,0); } // Bachlandschaft ohne Bruecken
    else { addRiver(true,7); if(rnd()<0.7) addRiver(true,7); else addRiver(false,5); }
  }
  else if(mtyp==='seen'){ if(rnd()<0.75) addRiver(rnd()<0.4,5,noBridges,0); }
  else if(mtyp==='wald'){ if(rnd()<0.6) addRiver(rnd()<0.5,5,noBridges,0); }
  else if(mtyp==='berg'){ if(rnd()<0.6) addRiver(rnd()<0.5,5,noBridges,0); }
  else if(mtyp==='steppe'){ if(rnd()<0.4) addRiver(rnd()<0.5,4,noBridges,0); }
  else if(mtyp==='kueste'){ addRiver(true,5,noBridges,seaTop?1:2); } // vom Meer ins Land
  else if(mtyp==='heidemoor'){ addRiver(rnd()<0.5,4,true,0); if(rnd()<0.5) addRiver(rnd()<0.4,4,true,0); }
  // Wasser legen: nur auf bruecken-reichen Karten werden Strassen-Kreuzungen zu Bruecken
  for(const rr of RIVERS){
    for(let i=rr.i0;i<=rr.i1;i++) for(let k=0;k<rr.w;k++){
      const x=rr.vert?rr.c[i]+k:i, y=rr.vert?i:rr.c[i]+k;
      put(x,y, (!noBridges&&at(x,y)===TC.ROAD)?TC.BRIDGE:TC.WATER);
    }
    if(rr.partial){ // V20: der Bach versickert in einem kleinen See oder Moor
      const ex=rr.vert?rr.c[rr.i1]:rr.i1, ey=rr.vert?rr.i1:rr.c[rr.i1];
      blob(ex,ey,1.8+rnd()*1.4,TC.WATER);
    }
  }
  // zusaetzliche Bruecken an Zufallsstellen (Polder: dichte Bruecken-Gitter)
  if(!noBridges){
    for(const rr of RIVERS){
      const L=rr.vert?MH:MW;
      const n=rr.kanal?(2+Math.floor(L/7)):(1+(rnd()<0.3?1:0)); // V22b: hoechstens zwei Zufalls-Bruecken je Fluss
      for(let b=0;b<n;b++){
        const i=rr.kanal?(3+b*Math.max(4,Math.floor((L-6)/n))+Math.floor(rnd()*3)):(2+Math.floor(rnd()*(L-4)));
        if(i<1||i>=L-1) continue;
        for(let k=0;k<rr.w;k++){ const x=rr.vert?rr.c[i]+k:i, y=rr.vert?i:rr.c[i]+k; put(x,y,TC.BRIDGE); }
      }
    }
  }
  // Gelaende-Streuung je Kartentyp (blob ueberschreibt nur Wiese, Wasser und Strassen bleiben)
  if(mtyp==='seen'){ scatter(9,TC.WATER,1.8,4.6); scatter(6,TC.FOREST,1.6,2.8); }
  else if(mtyp==='wald'){ scatter(14,TC.FOREST,2.2,4.6); scatter(3,TC.HILL,1.6,2.4); }
  else if(mtyp==='berg'){ scatter(13,TC.HILL,2.2,4.6); scatter(4,TC.FOREST,1.6,2.6); }
  else if(mtyp==='steppe'){ scatter(3,TC.FOREST,1.2,2.0); scatter(2,TC.HILL,1.2,2.0); }
  else if(mtyp==='kueste'){ scatter(7,TC.FOREST,1.8,3.4); scatter(4,TC.HILL,1.6,2.6); scatter(4,TC.WATER,1.4,2.6); }
  else if(mtyp==='polder'){ scatter(5,TC.FOREST,1.2,2.0); }
  else if(mtyp==='heidemoor'){ scatter(6,TC.WATER,1.6,3.4); scatter(6,TC.FOREST,1.2,2.2); scatter(2,TC.HILL,1.4,2.0); } // V20: Moor-Flecken und Heidegestruelp
  else { /* fluss */ scatter(9,TC.FOREST,1.8,3.6); scatter(6,TC.HILL,1.6,2.8); }
  // V19: Ort-Freiraeumung: 5x5 um jeden Ort, Aufmarsch-Zone um die Hauptquartiere
  const clear=function(x,y){ const t2=at(x,y); if(t2===TC.WATER||t2===TC.BRIDGE) return; put(x,y,TC.GRASS); };
  for(const t of TOWNS){
    for(let y=t.y-2;y<=t.y+2;y++) for(let x=t.x-2;x<=t.x+2;x++) clear(x,y);
    put(t.x,t.y,TC.GRASS); // der Ort selbst ist immer begehbar
    if(t.hq){ for(let y=t.y-4;y<=t.y+4;y++) for(let x=t.x-6;x<=t.x+6;x++) clear(x,y); }
  }
  return m;
}
function genMap(seed,mtyp){
  const sd=seed||11;
  let candidate=null;
  for(let tries=0;tries<80;tries++){
    TOWNS=makeTowns(sd+tries*131,mtyp); // V19: Orte gehoeren zur Karte, gleicher Wurf wie das Gelaende
    const m=genMapTry(sd+tries*131,mtyp);
    if(mapConnects(m)){ candidate=m; break; }
  }
  if(!candidate){ // Garantie-Fallback: klassisches Flussland ohne Zufalls-Extras
    TOWNS=makeTowns(11,'fluss');
    const save=genMapTry(11,'fluss');
    if(mapConnects(save)) candidate=save;
    else { TOWNS=makeTowns(11,'steppe'); candidate=genMapTry(11,'steppe'); }
  }
  return candidate;
}
const WEATHERS=['klar','daemmerung','bedeckt','herbst','regen','nacht']; // V21: Wetter je Gefecht
function stateFromSeed(seed,mtyp){
  return { seed:(seed||11), mapType:(mtyp||'fluss'), map:genMap(seed||11,mtyp||'fluss'),
    towns:TOWNS.map(function(t){ return {x:t.x,y:t.y,name:t.name,hq:!!t.hq,owner:t.owner,cap:100}; }),
    squads:[], arrows:[], sparks:[], msgs:[], form:{p:'column',e:'line'},
    time:0, sid:1, speed:1, pause:false, over:null, aiT:0,
    routed:{p:0,e:0}, pReinf:0, eReinf:0, fac:'british', diff:1.0, weather:WEATHERS[Math.floor(mulberry32(((seed||11)*2654435761)>>>0)()*WEATHERS.length)],
    mun:300, fuel:80, emun:260, efuel:70, prod:[], eprod:null,
    fog:new Uint8Array(MW*MH), bunkers:[], werks:[], houses:[], kasernes:[], towers:[], hero:'' };
}
function walk(S,tx,ty,veh,swim){
  if(tx<0||ty<0||tx>=MW||ty>=MH) return false;
  const t=S.map[ty*MW+tx], ter=TER[t];
  if(ter.block){ if(swim&&t===TC.WATER) return true; return false; }
  if(veh&&ter.noVeh) return false;
  return true;
}
// Tempo auf einem Feld; schwimmende Fahrzeuge (Buffalo) durchqueren auch Wasser
function terSpd(t,swim){ if(swim&&t===TC.WATER) return 0.55; return TER[t].spd; }
function tileIdxW(S,x,y){
  const tx=clamp(Math.floor(x/TILE),0,MW-1), ty=clamp(Math.floor(y/TILE),0,MH-1);
  return ty*MW+tx;
}
function losWalk(S,x0,y0,x1,y1,veh,swim){
  const d=Math.hypot(x1-x0,y1-y0), steps=Math.max(1,Math.ceil(d/10));
  for(let i=0;i<=steps;i++){
    const t=i/steps, x=x0+(x1-x0)*t, y=y0+(y1-y0)*t;
    if(!walk(S,Math.floor(x/TILE),Math.floor(y/TILE),veh,swim)) return false;
  }
  return true;
}
function nearestWalk(S,tx,ty,r,veh,swim){
  for(let rad=0;rad<=r;rad++){
    for(let dy=-rad;dy<=rad;dy++) for(let dx=-rad;dx<=rad;dx++){
      if(Math.max(Math.abs(dx),Math.abs(dy))!==rad) continue;
      if(walk(S,tx+dx,ty+dy,veh,swim)) return {x:tx+dx,y:ty+dy};
    }
  }
  return null;
}
function findPath(S,x0,y0,x1,y1,veh,swim){
  let stx=Math.floor(x0/TILE), sty=Math.floor(y0/TILE);
  let gtx=Math.floor(x1/TILE), gty=Math.floor(y1/TILE);
  let adjusted=false;
  if(!walk(S,stx,sty,veh,swim)){ const n=nearestWalk(S,stx,sty,4,veh,swim); if(!n) return null; stx=n.x; sty=n.y; }
  if(!walk(S,gtx,gty,veh,swim)){ const n=nearestWalk(S,gtx,gty,10,veh,swim); if(!n) return null; gtx=n.x; gty=n.y; adjusted=true; }
  if(stx===gtx&&sty===gty) return [{x:(adjusted?gtx*TILE+TILE/2:x1),y:(adjusted?gty*TILE+TILE/2:y1)}];
  const N=MW*MH, gScore=new Float64Array(N).fill(Infinity), came=new Int32Array(N).fill(-1), closed=new Uint8Array(N);
  const open=[{i:sty*MW+stx,f:0}]; gScore[sty*MW+stx]=0;
  const h=function(x,y){ return Math.hypot(gtx-x,gty-y); };
  const si=sty*MW+stx, gi=gty*MW+gtx;
  let iter=0, found=false;
  while(open.length&&iter++<40000){
    let bi=0; for(let j=1;j<open.length;j++) if(open[j].f<open[bi].f) bi=j;
    const ci=open.splice(bi,1)[0].i;
    if(closed[ci]) continue; closed[ci]=1;
    if(ci===gi){ found=true; break; }
    const cx=ci%MW, cy=(ci/MW)|0;
    for(let dy=-1;dy<=1;dy++) for(let dx=-1;dx<=1;dx++){
      if(!dx&&!dy) continue;
      const nx=cx+dx, ny=cy+dy;
      if(!walk(S,nx,ny,veh,swim)) continue;
      if(dx&&dy&&(!walk(S,cx+dx,cy,veh,swim)||!walk(S,cx,cy+dy,veh,swim))) continue;
      const ni=ny*MW+nx;
      if(closed[ni]) continue;
      const spd=Math.max(terSpd(S.map[ni],swim),0.3);
      const cost=(dx&&dy?1.414:1)/spd;
      const g=gScore[ci]+cost;
      if(g<gScore[ni]){ gScore[ni]=g; came[ni]=ci; open.push({i:ni,f:g+h(nx,ny)}); }
    }
  }
  if(!found) return null;
  let i=gi; const tiles=[];
  while(i!==-1&&i!==si){ tiles.push(i); i=came[i]; }
  tiles.reverse();
  const pts=[];
  for(const idx of tiles){
    const wx=(idx%MW)*TILE+TILE/2, wy=((idx/MW)|0)*TILE+TILE/2;
    if(idx===gi) pts.push({x:(adjusted?gtx*TILE+TILE/2:x1),y:(adjusted?gty*TILE+TILE/2:y1)}); else pts.push({x:wx,y:wy});
  }
  const sm=[]; let cur={x:x0,y:y0}, k=0;
  while(k<pts.length){
    let j=pts.length-1;
    for(;j>k;j--){ if(losWalk(S,cur.x,cur.y,pts[j].x,pts[j].y,veh,swim)) break; }
    cur=pts[j]; sm.push({x:cur.x,y:cur.y}); k=j+1;
  }
  return sm.length?sm:[pts[pts.length-1]];
}
function freeSpot(S,x,y,veh,swim){
  const tx=Math.floor(x/TILE), ty=Math.floor(y/TILE);
  const n=nearestWalk(S,tx,ty,4,veh,swim);
  return n?{x:n.x*TILE+TILE/2,y:n.y*TILE+TILE/2}:{x:x,y:y};
}
function makeSquad(S,side,key,x,y){
  const k=KINDS[key], fs=freeSpot(S,x,y,!!k.veh,!!k.swim);
  const sq={ id:S.sid++, side:side, key:key, k:k, x:fs.x, y:fs.y, hp:k.hp, maxhp:k.hp, morale:100,
    state:'ready', cd:0, chaseT:0, foeId:0, path:null, pi:0, tx:fs.x, ty:fs.y, xp:0, lvl:0,
    face:(side==='p'?0:Math.PI), dead:false, gone:false, fdT:0, home:-1, dug:false, dugT:0, inBun:null, gBun:null };
  S.squads.push(sq); return sq;
}
function setupArmies(S){
  const px=TOWNS[0].x*TILE+16, py=TOWNS[0].y*TILE+16;
  makeSquad(S,'p','cmd',px,py-24).home=0;
  makeSquad(S,'p','inf',px-44,py+24);
  makeSquad(S,'p','inf',px+44,py+30);
  makeSquad(S,'p','mg',px-12,py+58);
  makeSquad(S,'p','at',px+58,py-28);
  // V22c: kleiner Brueckenkopf wie in den klassischen Strategie-Spielen: Panzer, Geschuetze und Sanitaeter
  // kommen aus Kaserne und Werkstatt, beide Seiten bauen im Gefecht weiter auf
  const GARR=[[1,'inf'],[2,'inf'],[3,'mg'],[4,'art'],[5,'inf'],[6,'at'],[8,'inf'],[9,'mg']];
  let flip=false;
  for(const g of GARR){
    const t=TOWNS[g[0]];
    const sq=makeSquad(S,'e',g[1],t.x*TILE+16+(flip?30:-30), t.y*TILE+16+(flip?20:-16));
    sq.home=g[0]; flip=!flip;
  }
  const hq=TOWNS[10];
  makeSquad(S,'e','cmd',hq.x*TILE+16,hq.y*TILE+16).home=10;
  makeSquad(S,'e','tank',hq.x*TILE-40,hq.y*TILE+44).home=10;
  makeSquad(S,'e','mg',hq.x*TILE-40,hq.y*TILE-44).home=10;
  // Wehrmachts-Bunker an zwei Vororten
  for(const bi of [4,7]){ const bt=TOWNS[bi]; makeBunker(S,'e',bt.x*TILE+16,bt.y*TILE+16); }
  makeWerk(S,'e',TOWNS[7].x*TILE-38,TOWNS[7].y*TILE+20); // Wehrmacht-Werkstatt
  makeKaserne(S,'p',TOWNS[0].x*TILE+42,TOWNS[0].y*TILE+56); // eigene Kaserne am Brueckenkopf
  makeWerk(S,'p',TOWNS[0].x*TILE-42,TOWNS[0].y*TILE+54); // eigene Werkstatt am Brueckenkopf
  makeHouse(S,'p',TOWNS[0].x*TILE+2,TOWNS[0].y*TILE+66); // Nachschubhaus am Brueckenkopf
}
function byId(S,id){ for(const q of S.squads) if(q.id===id) return q; return null; }
function alive(S,side){ return S.squads.filter(function(q){ return q.side===side&&!q.dead&&!q.gone; }); }
function fighting(S,side){ return S.squads.filter(function(q){ return q.side===side&&!q.dead&&!q.gone&&q.state!=='flee'; }); }
function counts(S){ return {p:fighting(S,'p').length, e:fighting(S,'e').length}; }
function townCounts(S){ let p=0,e=0; for(const t of S.towns){ if(t.owner==='p')p++; else if(t.owner==='e')e++; } return {p:p,e:e}; }
function centroid(list){
  if(!list.length) return {x:WW/2,y:WH/2};
  let x=0,y=0; for(const q of list){x+=q.x;y+=q.y;}
  return {x:x/list.length,y:y/list.length};
}
function pushMsg(S,txt){ S.msgs.push({txt:txt,t:S.time}); if(S.msgs.length>6) S.msgs.shift(); }

function formOffsets(n,form,dx,dy){
  const px=-dy, py=dx, out=[];
  if(form==='column'){ for(let i=0;i<n;i++) out.push({x:-dx*56*i, y:-dy*56*i}); }
  else if(form==='wedge'){
    for(let i=0;i<n;i++){
      const step=Math.ceil(i/2), s=(i===0)?0:((i%2===1)?-1:1);
      out.push({x:px*46*s*step - dx*46*step, y:py*46*s*step - dy*46*step});
    }
  } else { for(let i=0;i<n;i++) out.push({x:px*58*(i-(n-1)/2), y:py*58*(i-(n-1)/2)}); }
  return out;
}
// V21p: Gruppenmarsch in Dreier-Reihen (Nutzer-Wunsch: immer drei nebeneinander):
// Fuss-Truppen (Infanterie) fuellen die vorderen Reihen (drei nebeneinander, Reihe hinter Reihe),
// Fahrzeuge (Panzer, Haubitzen, Buffalo) folgen in eigenen Dreier-Reihen dahinter.
// Ohne Infanterie ruecken die Fahrzeuge selbst als vorderste Reihen vor.
function threeRowOffsets(sqs,dx,dy){ // V21p: Gruppe marschiert in Dreier-Reihen, Reihe hinter Reihe (Fuss vorne, Fahrzeuge dahinter)
  const px=-dy, py=dx, res=[], rowGap=64, spread=58;
  let nF=0; for(const q of sqs){ if(!q.k.veh) nF++; }
  const rowsF=Math.ceil(nF/3); // Fahrzeuge starten immer in einer eigenen Reihe hinter der Fuss-Front
  let fi=0, vi=0;
  for(const q of sqs){
    const foot=!q.k.veh;
    const i=foot?fi++:vi++;
    const row=foot?Math.floor(i/3):(rowsF+Math.floor(i/3));
    const lat=(i%3-1)*spread; // drei nebeneinander: links, Mitte, rechts
    const back=row*rowGap;
    res.push({x:px*lat-dx*back, y:py*lat-dy*back});
  }
  return res;
}
function commandMove(S,ids,x,y,side){
  const sqs=[];
  for(const id of ids){ const q=byId(S,id); if(q&&!q.dead&&!q.gone&&q.state!=='flee') sqs.push(q); }
  if(!sqs.length) return {ok:false, reason:'flieht'};
  for(const sq of sqs){ if(sq.inBun) exitBunker(S,sq); sq.gBun=null; } // Marsch verlaesst den Bunker
  x=clamp(x,10,WW-10); y=clamp(y,10,WH-10);
  const c=centroid(sqs);
  let dx=x-c.x, dy=y-c.y, L=Math.hypot(dx,dy);
  if(L<1){ dx=1; dy=0; L=1; } dx/=L; dy/=L;
  const pxl=-dy, pyl=dx;
  sqs.sort(function(a,b){ return ((a.x-c.x)*pxl+(a.y-c.y)*pyl)-((b.x-c.x)*pxl+(b.y-c.y)*pyl); });
  const offs=threeRowOffsets(sqs,dx,dy); // V21p: drei nebeneinander je Reihe
  for(let i=0;i<sqs.length;i++){
    const sq=sqs[i];
    const gx=clamp(x+offs[i].x,12,WW-12), gy=clamp(y+offs[i].y,12,WH-12);
    const g=safeGoal(S,gx,gy,!!sq.k.veh,!!sq.k.swim);
    if(!g) continue; // diese Formationsecke hat kein begehbares Ziel
    sq.path=findPath(S,sq.x,sq.y,g.x,g.y,!!sq.k.veh,!!sq.k.swim);
    if(!sq.path){
      const n=nearestWalk(S,Math.floor(g.x/TILE),Math.floor(g.y/TILE),6,!!sq.k.veh,!!sq.k.swim);
      const g2=n?{x:n.x*TILE+16,y:n.y*TILE+16}:null;
      sq.path=g2?findPath(S,sq.x,sq.y,g2.x,g2.y,!!sq.k.veh,!!sq.k.swim):null;
    }
    sq.pi=0; sq.foeId=0;
    if(sq.path){ sq.tx=g.x; sq.ty=g.y; }
  }
  return {ok:true};
}
function commandAttack(S,ids,foeId){
  const foe=byId(S,foeId); let n=0;
  if(!foe||foe.dead||foe.gone) return {ok:false};
  for(const id of ids){
    const q=byId(S,id);
    if(q&&q.side!==foe.side&&!q.dead&&!q.gone&&q.state!=='flee'&&!q.k.noAggro){ q.foeId=foeId; q.chaseT=0; n++; }
  }
  return {ok:n>0};
}
function nearestFoe(S,sq,maxD){
  let best=null, bd=maxD;
  for(const q of S.squads){
    if(q.side===sq.side||q.dead||q.gone) continue;
    const d=Math.hypot(q.x-sq.x,q.y-sq.y);
    if(d<bd){ bd=d; best=q; }
  }
  return best;
}
function effRg(sq){ // auf dem Wachturm: +35 % Reichweite
  return (sq.inBun&&sq.inBun.tower)?sq.k.rg*1.35:sq.k.rg;
}
// ==== V21g: Sound-Kulisse II (Rausch-Klaenge statt leiser Piepser, Sammel-Lautstaerke) ====
let AC=null, SNDON=(storeGet('k1944-sound')!=='0'); // Klang ist an, bis der Knopf ihn abstellt
const SNDC={shot:0,mg:0,cannon:0,boom:0,move:0,win:0,lose:0,click:0};
const SNDLAST={};
let SNG=null, SNDBUF=null, SNDBR=null, SNCMP=null; // V21g: Sammel-Lautstaerke und Rausch-Rohstoff; V21i: braunes Rauschen und Sanfter
function sndMakeNoise(braun){ // V21g: 1 Sekunde weisses Rauschen als Basis; V21i: braunes Rauschen fuer weiches, weites Rollen
  const len=Math.max(1,Math.floor(AC.sampleRate*1));
  const b=AC.createBuffer(1,len,AC.sampleRate);
  const d=b.getChannelData(0);
  let akk=0;
  for(let i=0;i<len;i++){
    const w=Math.random()*2-1;
    if(braun){ akk=(akk+w*0.02)*0.996; d[i]=akk*22; } else { d[i]=w; } // V21i: braun = viele Tiefton-Anteile, klingt wie Donner
  }
  let mx=0; for(let i=0;i<len;i++){ mx=Math.max(mx,Math.abs(d[i])); }
  if(mx>1) for(let i=0;i<len;i++){ d[i]=d[i]/mx; } // V21i: auf Hoechstwert zurueckregeln, nichts uebersteuert
  return b;
}
function sndUnlock(){ // iOS gibt den Klang erst nach der ersten Finger-Beruehrung frei
  try{
    if(!AC){ const A=(typeof AudioContext!=='undefined')?AudioContext:((typeof webkitAudioContext!=='undefined')?webkitAudioContext:null); if(A) AC=new A(); }
    if(AC&&(AC.state==='suspended'||AC.state==='interrupted')){ const pr=AC.resume(); if(pr&&pr.catch) pr.catch(function(){}); } // V21c+V21g: auch nach Rueckkehr aus einer anderen App
    if(AC&&!SNG){ SNG=AC.createGain(); SNG.gain.value=0.9;
      SNCMP=AC.createDynamicsCompressor(); // V21i: Sanfter faengt laute Kurz-Klaenge ab, der Ton bleibt angenehm
      SNCMP.threshold.value=-16; SNCMP.knee.value=14; SNCMP.ratio.value=5; SNCMP.attack.value=0.004; SNCMP.release.value=0.22;
      SNG.connect(SNCMP); SNCMP.connect(AC.destination); } // V21g: alle Klaenge laufen ueber die Sammel-Lautstaerke
    if(AC&&!SNDBUF){ SNDBUF=sndMakeNoise(false); }
    if(AC&&!SNDBR){ SNDBR=sndMakeNoise(true); } // V21i: brauner Rausch-Puffer fuer Rollen und Druckwellen
  }catch(e){}
}
function sndNoise(t,dur,gain,f0,f1,type,braun){ // V21g: Rausch-Burst mit wanderndem Filter; V21i: weicher Anfang, Braun-Rauschen, Zufalls-Ausschnitt
  const s=AC.createBufferSource(); s.buffer=braun?(SNDBR||SNDBUF):SNDBUF; s.loop=true;
  const f=AC.createBiquadFilter(); f.type=type||'bandpass'; f.Q.value=0.8;
  f.frequency.setValueAtTime(f0,t); f.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t+dur);
  const g=AC.createGain();
  g.gain.setValueAtTime(0.0001,t); g.gain.linearRampToValueAtTime(gain,t+0.004); g.gain.exponentialRampToValueAtTime(0.001,t+dur); // V21i: sanfter Anfang statt hartem Knacks
  s.connect(f); f.connect(g); g.connect(SNG);
  s.start(t,Math.random()*0.7); s.stop(t+dur+0.02); // V21i: nie derselbe Ausschnitt, jeder Schuss klingt ein wenig anders
}
function sndTone(t,dur,gain,f0,f1,type){ // V21g: Ton-Baustein; V21i: weich angeschlagen statt ploetzlich
  const o=AC.createOscillator(), g=AC.createGain();
  o.type=type||'sine';
  o.frequency.setValueAtTime(f0,t); if(f1) o.frequency.exponentialRampToValueAtTime(f1,t+dur);
  g.gain.setValueAtTime(0.0001,t); g.gain.linearRampToValueAtTime(gain,t+0.012); g.gain.exponentialRampToValueAtTime(0.001,t+dur); // V21i: kein hartes Anschlagen
  o.connect(g); g.connect(SNG); o.start(t); o.stop(t+dur+0.02);
}
function sndFire(kind){ // kraeftige Klaenge; ohne Tonkarte nur Zaehler
  if(!SNDON) return;
  SNDC[kind]=(SNDC[kind]||0)+1;
  if(!AC||!SNG||!SNDBUF) return;
  try{
    const t=AC.currentTime, v=0.85+Math.random()*0.3; // V21i: jeder Schuss etwas anders, wie in echt
    if(kind==='shot'){ // V21i: Gewehr in Schichten: heller Riss, kurzer Koerper, dumpfer Schlag
      sndNoise(t,0.05,0.34*v,3400,1100,'highpass');
      sndNoise(t,0.12,0.22*v,1000,260,'bandpass');
      sndTone(t,0.09,0.13*v,190,62,'square');
    }
    else if(kind==='mg'){ // V21i: MG-Salve mit leichtem Zittern in den Abstanden
      for(let i=0;i<5;i++) sndNoise(t+i*0.062+Math.random()*0.012,0.04,(0.3-i*0.03)*v,3200,900,'highpass');
    }
    else if(kind==='cannon'){ // V21i: Geschuetz: Riss plus weites Rollen aus braunem Rauschen
      sndNoise(t,0.06,0.4*v,2400,700,'highpass');
      sndNoise(t,1.0,0.5*v,320,45,'lowpass',1);
      sndTone(t,0.55,0.3*v,115,36,'triangle');
    }
    else if(kind==='boom'){ // V21i: Explosion: Knall, lange Druckwelle, tiefster Bass, Nachhall-Echo wie im Freien
      sndNoise(t,0.08,0.45*v,1800,300,'highpass');
      sndNoise(t,1.4,0.6*v,360,38,'lowpass',1);
      sndTone(t,1.0,0.35*v,72,23,'sawtooth');
      sndNoise(t+0.22,0.9,0.22*v,220,36,'lowpass',1);
    }
    else if(kind==='move'){ // V21i: Marsch: Trommel-Fell plus feines Schnarr-Rauschen je Schlag
      for(let i=0;i<4;i++){ sndTone(t+i*0.16,0.1,0.26*v,96,74,'sine'); sndNoise(t+i*0.16,0.08,0.18*v,1500,1100,'bandpass'); }
    }
    else if(kind==='win'||kind==='lose'){ const tones=(kind==='win')?[392,494,587]:[392,330,262];
      for(let i=0;i<tones.length;i++){ sndTone(t+i*0.18,0.3,0.24,tones[i],0,'triangle'); sndTone(t+i*0.18,0.3,0.10,tones[i]/2,0,'sine'); } } // V21i: weiche Unterstimme dazu
    else if(kind==='click'){ sndTone(t,0.05,0.12,740,0,'sine'); }
  }catch(e){}
}
function sndBattle(att){ // Feuer-Geraeusch je Waffengattung, hoechstens alle 0,12 s je Art
  if(!SNDON) return;
  const now=(S&&S.time)||0;
  const kind=(att.k&&att.k.rng&&(att.k.veh||att.k.hold))?'cannon':'shot';
  if(SNDLAST[kind]!==undefined&&now-SNDLAST[kind]<0.12) return;
  SNDLAST[kind]=now;
  sndFire(kind);
}
function sightOf(S,sq){ // V21: bei Nacht und Regen sehen alle Truppen ein Feld weniger
  const base=sq.k.sight||FOG_R;
  if(S&&(S.weather==='nacht'||S.weather==='regen')) return Math.max(2,base-1);
  return base;
}
function dealDamage(S,att,def){
  if(def.dead||def.gone||att.dead||att.gone) return;
  let dmg=att.k.dmg*(1+0.08*Math.min(3,att.lvl||0))*FORMS[S.form[att.side]].atk;
  let vehMul=1;
  if(att.k.vsVeh&&def.k.veh) vehMul=att.k.vsVeh;
  if(!att.k.vsVeh&&!att.k.veh&&def.k.veh) vehMul=0.35;
  if(att.side==='e') dmg*=(0.25+0.75*S.diff);
  dmg*=vehMul*FORMS[S.form[def.side]].defMul;
  const tdef=TER[S.map[tileIdxW(S,def.x,def.y)]].def;
  dmg*=(1-tdef);
  if(def.inBun) dmg*=(def.inBun.tower?0.6:0.5); // Deckung: Bunker 50 %, Wachturm 40 % Schutz
  else if(def.dug) dmg*=0.65; // eingegraben: Sandsaecke und Erddeckung
  const H=(att.side==='p'&&att.key!=='cmd')?heroOf(S):null;
  if(H&&Math.hypot(att.x-H.x,att.y-H.y)<=230) dmg*=1.2; // Offiziers-Bonus
  let mord=dmg/def.maxhp*46;
  if(S.form[att.side]==='wedge') mord*=1.3;
  def.hp-=dmg; def.morale-=mord;
  sndBattle(att); // V21: Feuer-Klang
  if(att.k.rng) S.arrows.push({x0:att.x,y0:att.y,x1:def.x,y1:def.y,t:0,dur:0.4});
  else S.sparks.push({x:(att.x+def.x)/2,y:(att.y+def.y)/2,t:0,dur:0.28,col:'hit',x0:att.x,y0:att.y,x1:def.x,y1:def.y}); // V22n: Schuetze und Ziel fuer den Feuerstrahl in der Raum-Ansicht
  if(def.hp<=0){
    def.hp=0; def.dead=true; def.state='dead'; def.path=null; def.foeId=0;
    if(def.inBun){ if(def.inBun.occ===def.id) def.inBun.occ=null; def.inBun=null; }
    S.sparks.push({x:def.x,y:def.y,t:0,dur:0.8,col:'death'});
    sndFire('boom'); // V21: Explosion
    // Abschuesse: Erfahrung fuer die angreifende Truppe
    const oldLvl=att.lvl||0;
    att.xp=(att.xp||0)+1;
    att.lvl=Math.min(3,Math.floor(att.xp/3));
    if(att.lvl>oldLvl){
      pushMsg(S,(att.side==='p'?'Alliierte':'Wehrmacht')+': '+kindLabel(S,att)+' steigt auf: '+RANK_NAMES[att.lvl]+' (+8 % Schaden je Stufe).');
      S.sparks.push({x:att.x,y:att.y,t:0,dur:0.9,col:'bonus'});
    }
    for(const q of S.squads){
      if(q.dead||q.gone) continue;
      const d=Math.hypot(q.x-def.x,q.y-def.y);
      if(q.side===att.side&&d<260){ q.morale=Math.min(100,q.morale+7); }
      if(q.side===def.side&&d<240){ q.morale=Math.max(0,q.morale-(def.key==='cmd'?24:12)); }
    }
    pushMsg(S,(att.side==='p'?'Alliierte':'Wehrmacht')+': Truppe aufgerieben ('+kindLabel(S,def)+')');
    if(def.side==='p'&&def.key==='cmd') pushMsg(S,'Oberst '+S.hero+' ist gefallen! Die Truppen verlieren ihren Halt.');
  }
}
function homeX(side){ return side==='p' ? -TILE*3 : WW+TILE*3; }
function breakSquad(S,sq){
  sq.state='flee'; sq.foeId=0; sq.cd=0; sq.dug=false; sq.dugT=0; sq.path=null;
  const g=safeGoal(S,(sq.side==='p'?TILE*1.5:WW-TILE*1.5),sq.y,!!sq.k.veh,!!sq.k.swim);
  sq.path=g?findPath(S,sq.x,sq.y,g.x,g.y,!!sq.k.veh,!!sq.k.swim):null;
  sq.pi=0;
  pushMsg(S,(sq.side==='p'?'Alliierte':'Wehrmacht')+': '+kindLabel(S,sq)+' flieht!');
}
function followPath(S,sq,dt,speed){
  if(!sq.path||sq.pi>=sq.path.length){ sq.path=null; return false; }
  const wp=sq.path[sq.pi];
  const dx=wp.x-sq.x, dy=wp.y-sq.y, d=Math.hypot(dx,dy);
  if(d<7){ sq.pi++; if(sq.pi>=sq.path.length){ sq.path=null; return false; } return true; }
  const spd=speed*Math.max(terSpd(S.map[tileIdxW(S,sq.x,sq.y)],!!sq.k.swim),0.3);
  const step=Math.min(spd*dt,d);
  sq.x+=dx/d*step; sq.y+=dy/d*step; sq.face=Math.atan2(dy,dx);
  return true;
}
function sqSpeed(S,sq){ return sq.k.sp*FORMS[S.form[sq.side]].spd*(sq.state==='flee'?1.3:1); }

function tickTowns(S,dt){
  for(const t of S.towns){
    const cx=t.x*TILE+16, cy=t.y*TILE+16;
    let p=false, e=false, pD=1e9;
    for(const q of S.squads){
      if(q.dead||q.gone||q.state==='flee') continue;
      const d=Math.hypot(q.x-cx,q.y-cy);
      if(d<=CAPTURE_R){ if(q.side==='p') p=true; else e=true; }
      if(q.side==='p'&&d<pD) pD=d;
    }
    const attacker=(p&&!e&&t.owner!=='p')?'p':((e&&!p&&t.owner!=='e')?'e':null);
    if(attacker){
      t.blkMsg=null; // V21q: Eroberung läuft, alter Hinweis ist erledigt
      t.cap-=CAP_RATE*dt;
      if(t.cap<=0){
        t.cap=50; const was=t.owner; t.owner=attacker;
        pushMsg(S,(attacker==='p'?'Alliierte':'Wehrmacht')+' erobern '+t.name+'!');
        if(attacker==='p'&&fighting(S,'p').length<12){
          const kinds=['inf','mg','medi'];
          makeSquad(S,'p',kinds[S.pReinf%2],TOWNS[0].x*TILE+16,TOWNS[0].y*TILE+60);
          S.pReinf++;
          pushMsg(S,'Verstärkung trifft im '+S.towns[0].name+' ein.');
        }
        if(attacker==='p'&&was==='e'){ S.mun=Math.min(RES_CAP,S.mun+150); S.fuel=Math.min(RES_CAP,S.fuel+40);
          pushMsg(S,'Beute aus '+t.name+': +150 Munition, +40 Treibstoff.'); }
        if(t.hq&&was==='e'&&attacker==='p'){ pushMsg(S,'Das Wehrmacht-HQ ist gefallen!'); }
      }
    } else if(t.owner!=='p'&&pD<=CONTEST_R){ // V21q: dem Spieler sagen, warum die Eroberung stockt; V21s: Grund bleibt live aktuell
      const nb=e?'feind':'weg'; // V21s: Chip am Ort zeigt immer den echten Grund
      if(!t.blkMsg) pushMsg(S,'Eroberung von '+t.name+' stockt: '+(e?'Ein Feind hält die Stadtmitte. Besiege oder vertreibe ihn.':'Rücke mit einer Truppe ganz bis zur Stadtmitte vor.'));
      t.blkMsg=nb;
    } else if(t.owner==='p'&&p&&!e){ t.cap=Math.min(100,t.cap+14*dt); }
    else if(t.owner==='e'&&e&&!p){ t.cap=Math.min(100,t.cap+14*dt); }
  }
}
function tick(S,dt){
  S.time+=dt;
  tickEconomy(S,dt);
  tickProd(S,dt);
  updateFog(S);
  const list=S.squads;
  for(const sq of list){
    if(sq.gone) continue;
    if(sq.dead){ sq.fdT+=dt; if(sq.fdT>8) sq.gone=true; continue; }
    if(sq.state==='flee'){
      sq.morale=Math.min(100,sq.morale+5*dt);
      const lead=list.find(function(q){ return q.side===sq.side&&q.key==='cmd'&&!q.dead&&!q.gone&&q.state!=='flee'; });
      if(lead&&sq.morale>50&&Math.hypot(lead.x-sq.x,lead.y-sq.y)<KINDS.cmd.rally){
        sq.state='ready'; sq.morale=58; sq.path=null;
        pushMsg(S,(sq.side==='p'?'Alliierte':'Wehrmacht')+': '+kindLabel(S,sq)+' sammelt sich beim Kommandanten');
        continue;
      }
      if(sq.path) followPath(S,sq,dt,sqSpeed(S,sq));
      else { sq.gone=true; S.routed[sq.side]++; continue; } // kein Weg mehr: Truppe loest sich auf
      if(sq.x<-TILE*2||sq.x>WW+TILE*2||sq.y<-TILE*2||sq.y>WH+TILE*2){
        sq.gone=true; S.routed[sq.side]++;
      }
      continue;
    }
    let foe=(sq.foeId?byId(S,sq.foeId):null);
    if(foe&&(foe.dead||foe.gone)) foe=null;
    if(foe) sq.foeId=foe.id; else sq.foeId=0;
    let inCombat=false;
    if(foe){
      const d=Math.hypot(foe.x-sq.x,foe.y-sq.y);
      if(d<=effRg(sq)+6&&sideSees(S,sq.side,foe.x,foe.y)){ // V17: Ziel muss gesehen werden
        inCombat=true; sq.state='fight'; sq.path=null;
        sq.face=Math.atan2(foe.y-sq.y,foe.x-sq.x);
        sq.cd-=dt;
        if(sq.cd<=0){ sq.cd=sq.k.cd; dealDamage(S,sq,foe); }
      } else if(sq.inBun){
        sq.state='ready'; // Besatzung bleibt im Bunker und verfolgt niemanden
      } else if(sq.k.hold){
        sq.state='ready'; sq.path=null; // V17: Haubitze haelt Stellung, sie verfolgt niemanden
      } else {
        sq.chaseT-=dt;
        if(sq.chaseT<=0||!sq.path){
          sq.chaseT=0.55;
          const g3=safeGoal(S,foe.x,foe.y,!!sq.k.veh,!!sq.k.swim);
          sq.path=g3?findPath(S,sq.x,sq.y,g3.x,g3.y,!!sq.k.veh,!!sq.k.swim):null;
          sq.pi=0;
        }
        followPath(S,sq,dt,sqSpeed(S,sq));
        sq.state='march';
      }
    }
    if(!foe&&!inCombat){
      const ar=sq.k.rng?effRg(sq):(effRg(sq)+26);
      const near=sq.k.noAggro?null:nearestFoe(S,sq,ar);
      if(near&&Math.hypot(near.x-sq.x,near.y-sq.y)<=effRg(sq)+6&&sideSees(S,sq.side,near.x,near.y)){
        foe=near; inCombat=true; sq.state='fight'; sq.face=Math.atan2(near.y-sq.y,near.x-sq.x);
        sq.cd-=dt; if(sq.cd<=0){ sq.cd=sq.k.cd; dealDamage(S,sq,near); }
      } else {
        if(followPath(S,sq,dt,sqSpeed(S,sq))) sq.state='march'; else sq.state='ready';
      }
    }
    const lead=list.find(function(q){ return q.side===sq.side&&q.key==='cmd'&&!q.dead&&!q.gone&&q.state!=='flee'; });
    let reg=inCombat?0.5:2.2;
    if(lead&&Math.hypot(lead.x-sq.x,lead.y-sq.y)<KINDS.cmd.aura) reg+=3.0;
    sq.morale=Math.min(100,sq.morale+reg*dt);
    // Sanitäter: heilt die verwundetste eigene Fuss-Truppe im Umkreis (keine Panzer)
    if(sq.k.heal){
      let best=null,bb=0;
      for(const q of list){
        if(q===sq||q.side!==sq.side||q.dead||q.gone||q.k.veh||q.hp>=q.maxhp) continue;
        const d2=Math.hypot(q.x-sq.x,q.y-sq.y);
        if(d2<=sq.k.healR){ const need=(q.maxhp-q.hp)/q.maxhp; if(need>bb){bb=need;best=q;} }
      }
      if(best){
        best.hp=Math.min(best.maxhp,best.hp+sq.k.heal*dt);
        best.morale=Math.min(100,best.morale+2.5*dt);
        sq.healTG=best.id;
        sq.healF=(sq.healF||0)-dt;
        if(sq.healF<=0){ sq.healF=0.55; S.sparks.push({x:best.x,y:best.y,t:0,dur:0.55,col:'heal'}); }
      } else sq.healTG=0;
    }

    // Werkstatt: repariert eigene Fahrzeuge im Umkreis (Panzer, Haubitze, Buffalo)
    if(sq.k.veh&&sq.hp<sq.maxhp&&S.werks.length){
      let wf=null;
      for(const w of S.werks){ if(w.side===sq.side&&Math.hypot(w.x-sq.x,w.y-sq.y)<=WP_R){ wf=w; break; } }
      if(wf){
        sq.hp=Math.min(sq.maxhp,sq.hp+WP_REP*dt);
        if(sq.repF===undefined) sq.repF=0; // erster Funke sofort, danach alle 0,7 s
        sq.repF-=dt;
        if(sq.repF<=0){ sq.repF=0.7; S.sparks.push({x:sq.x,y:sq.y,t:0,dur:0.7,col:'rep'}); }
      }
    }
    let allies=0, foes=0;
    for(const q of list){
      if(q.dead||q.gone) continue;
      const d=Math.hypot(q.x-sq.x,q.y-sq.y);
      if(d>240) continue;
      if(q.side===sq.side) allies++; else foes++;
    }
    if(foes>allies) sq.morale=Math.max(0,sq.morale-(foes-allies)*1.6*dt);
    // Verschanzen: Ruhe neben Bunker oder im eigenen Ort
    // Bunker-Besatzung: ankommen, einruecken, Position halten
    if(sq.gBun){
      const b2=sq.gBun;
      if(b2.occ){ if(b2.occ!==sq.id){ sq.gBun=null; pushMsg(S,BNAM(S,b2)+' ist bereits besetzt.'); } }
      else if(Math.hypot(b2.x-sq.x,b2.y-sq.y)<=34){
        b2.occ=sq.id; sq.inBun=b2; sq.gBun=null;
        sq.state='ready'; sq.path=null; sq.x=b2.x; sq.y=b2.y; sq.dug=false; sq.dugT=0;
        pushMsg(S,kindLabel(S,sq)+' besetzt den '+BNAM(S,b2)+'.'+(b2.tower?' Hohe Warte: +35 % Reichweite, 40 % Schutz.':' Feuert aus Deckung (50 % Schutz), kein Verfolgen.'));
      }
      else if(sq.state!=='march'){ sq.gBun=null; } // Marsch abgebrochen
    }
    if(sq.inBun){
      sq.x=sq.inBun.x; sq.y=sq.inBun.y;
      if(sq.state==='march') sq.state='ready'; // Besatzung draengt nicht weg
    }
    const stationary=(sq.state==='ready'||sq.state==='fight');
    let cover=false;
    if(stationary&&!sq.inBun){
      for(const b of S.bunkers){ if(b.side===sq.side&&Math.hypot(b.x-sq.x,b.y-sq.y)<=110){ cover=true; break; } }
      if(!cover) for(const tw of (S.towers||[])){ if(tw.side===sq.side&&Math.hypot(tw.x-sq.x,tw.y-sq.y)<=90){ cover=true; break; } }
      if(!cover) for(const t of S.towns){ if(t.owner===sq.side&&Math.hypot(t.x*TILE+16-sq.x,t.y*TILE+16-sq.y)<=CAPTURE_R){ cover=true; break; } }
    }
    if(cover){ sq.dugT+=dt; if(sq.dugT>=3.5) sq.dug=true; }
    else { sq.dugT=0; sq.dug=false; }
    if(sq.morale<12&&sq.state!=='flee') breakSquad(S,sq);
  }
  for(let i=0;i<list.length;i++) for(let j=i+1;j<list.length;j++){
    const a=list[i], b=list[j];
    if(a.dead||a.gone||b.dead||b.gone) continue;
    if(a.inBun||b.inBun) continue; // Bunker-Besatzung wird nicht weggeschoben
    const dxx=a.x-b.x, dyy=a.y-b.y, d=Math.hypot(dxx,dyy);
    if(d>0.01&&d<28){
      const push=(28-d)*2.4*dt;
      a.x+=dxx/d*push; a.y+=dyy/d*push; b.x-=dxx/d*push; b.y-=dyy/d*push;
    }
  }
  for(let i=S.arrows.length-1;i>=0;i--){ S.arrows[i].t+=dt; if(S.arrows[i].t>S.arrows[i].dur) S.arrows.splice(i,1); }
  for(let i=S.sparks.length-1;i>=0;i--){ S.sparks[i].t+=dt; if(S.sparks[i].t>S.sparks[i].dur) S.sparks.splice(i,1); }
  tickTowns(S,dt);
  tickAI(S,dt);
  if(!S.over){
    const o=outcome(S);
    if(o){
      S.over=o;
      pushMsg(S,o==='win'?'Sieg! Alle Orte sind in alliierter Hand.':(o==='lose'?'Niederlage. Der Verband ist aufgerieben und der Brückenkopf gefallen.':'Unentschieden.'));
    }
  }
}
function tickAI(S,dt){
  S.aiT-=dt; if(S.aiT>0) return; S.aiT=0.7;
  const foes=fighting(S,'p'); const own=fighting(S,'e');
  // Wehrmacht baut eigene Truppen im Hauptquartier (Ort 10)
  const hq=S.towns[10];
  if(S.eprod){
    const c=PROD[S.eprod.key];
    if(!hq||hq.owner!=='e'){ S.emun+=c.mun; S.efuel+=c.fuel; S.eprod=null; }
    else{
      S.eprod.t+=0.7;
      if(S.eprod.t*Math.max(0.4,S.diff||1)>=c.t){
        const sq=makeSquad(S,'e',S.eprod.key,hq.x*TILE+16,hq.y*TILE+16); sq.home=10;
        const pT=S.towns.filter(function(t){ return t.owner==='p'; });
        if(pT.length){ // Vorstoß auf den nächsten Ort des Spielers
          let tg=pT[0], bd=1e9;
          for(const t of pT){ const d=Math.hypot(t.x*TILE+16-sq.x,t.y*TILE+16-sq.y); if(d<bd){bd=d;tg=t;} }
          commandMove(S,[sq.id],tg.x*TILE+16,tg.y*TILE+16,'e');
        }
        pushMsg(S,'Wehrmacht: '+WMODS[S.eprod.key]+' rückt aus dem Hauptquartier aus.');
        S.eprod=null;
      }
    }
  }else if(hq&&hq.owner==='e'&&own.length<18){
    const kinds=['inf','mg','inf','at','tank','inf','art','inf','lvt','medi'];
    const key=kinds[S.eReinf%kinds.length], c=PROD[key];
    if(S.emun>=c.mun&&S.efuel>=c.fuel){
      S.emun-=c.mun; S.efuel-=c.fuel;
      S.eprod={key:key, t:0};
      S.eReinf++;
    }
  }
  if(!foes.length) return;
  const sight=340*(0.75+0.35*S.diff);
  for(const sq of own){
    if(sq.key==='cmd'){
      const hq=S.towns[10], hx=hq.x*TILE+16, hy=hq.y*TILE+16;
      const nf=nearestFoe(S,sq,1e9);
      if(nf&&Math.hypot(nf.x-sq.x,nf.y-sq.y)<300){
        const d=Math.hypot(sq.x-nf.x,sq.y-nf.y)||1;
        commandMove(S,[sq.id],clamp(sq.x+(sq.x-nf.x)/d*140,10,WW-10),clamp(sq.y+(sq.y-nf.y)/d*140,10,WH-10),'e');
      } else if(Math.hypot(sq.x-hx,sq.y-hy)>140&&hq.owner==='e'){
        commandMove(S,[sq.id],hx,hy,'e');
      }
      continue;
    }
    if(sq.home>=0){
      const homeT=S.towns[sq.home], hx=homeT.x*TILE+16, hy=homeT.y*TILE+16;
      const nf=nearestFoe(S,sq,1e9);
      if(sq.foeId){
        const f=byId(S,sq.foeId);
        if(f&&!f.dead&&!f.gone&&Math.hypot(f.x-hx,f.y-hy)>520) sq.foeId=0; // Leine: nicht ewig jagen
        else continue;
      }
      if(!sq.k.noAggro&&nf&&Math.hypot(nf.x-sq.x,nf.y-sq.y)<sight&&sideSees(S,'e',nf.x,nf.y)){ sq.foeId=nf.id; sq.chaseT=0; continue; }
      const dh=Math.hypot(sq.x-hx,sq.y-hy);
      if(homeT.owner!=='e'){ // Ort verloren: zurückerobern
        if(dh>90) commandMove(S,[sq.id],hx+(sq.id*17)%40-20,hy+(sq.id*29)%40-20,'e');
      } else if(dh>170){
        commandMove(S,[sq.id],hx+(sq.id*17)%50-25,hy+(sq.id*29)%50-25,'e');
      }
    }
  }
}
function outcome(S){
  const p=fighting(S,'p').length, e=fighting(S,'e').length;
  if(p===0&&S.towns[0].owner!=='p') return e===0?'draw':'lose';
  const tc=townCounts(S);
  if(tc.p===S.towns.length) return 'win';
  return null;
}

// Kamera-Mathematik (rein, wird getestet)
function clampCamF(cx,cy,z,vw,vh){
  const mx=WW-vw/z, my=WH-vh/z;
  return { x:(mx<=0)?mx/2:clamp(cx,0,mx), y:(my<=0)?my/2:clamp(cy,0,my) };
}
function zoomAtF(cx,cy,z,factor,px,py,minZ,maxZ){
  const nz=clamp(z*factor,minZ,maxZ);
  const wx=cx+px/z, wy=cy+py/z;
  return { x:wx-px/Math.max(nz,0.02), y:wy-py/Math.max(nz,0.02), z:nz };
}
// Terrain-Bildausschnitt: Terrain-Bitmap ist 1:1 in Welt-Pixeln (ts Faktor).
// Ein Weltpunkt w erscheint daraus exakt bei (w-cam)*zoom auf dem Schirm.
function terrainRectF(cx,cy,z,vw,vh,ts){
  return { sx:cx*ts, sy:cy*ts, sw:vw/z*ts, sh:vh/z*ts };
}
// Sichtnebel: 0 = unerforscht, Bit 1 = erkundet, Bit 2 = aktuell sichtbar
function tileFog(S,tx,ty){
  if(tx<0||ty<0||tx>=MW||ty>=MH) return 0;
  return S.fog[ty*MW+tx];
}
function squadVisibleF(S,sq){
  if(sq.side==='p') return true;
  const f=tileFog(S,Math.floor(sq.x/TILE),Math.floor(sq.y/TILE));
  return (f&2)!==0;
}
// V17: Gemeinsame Zielsicht. Eine Seite sieht ein Ziel, wenn irgendeine eigene
// Einheit es sieht (Sicht in Kacheln je Typ). Wachturm sieht 6, Bunker 3 Felder.
function sideSees(S,side,x,y){
  const dx=x, dy=y;
  for(const sq of S.squads){
    if(sq.side!==side||sq.dead||sq.gone||sq.state==='flee') continue;
    const r=sightOf(S,sq)*TILE;
    const ax=sq.x-dx, ay=sq.y-dy;
    if(ax*ax+ay*ay<=r*r) return true;
  }
  for(const t of S.towers){
    if(t.side!==side) continue;
    const r=6*TILE, ax=t.x-dx, ay=t.y-dy;
    if(ax*ax+ay*ay<=r*r) return true;
  }
  for(const b of S.bunkers){
    if(b.side!==side) continue;
    const r=3*TILE, ax=b.x-dx, ay=b.y-dy;
    if(ax*ax+ay*ay<=r*r) return true;
  }
  return false;
}
function updateFog(S){
  const f=S.fog;
  for(let i=0;i<f.length;i++) f[i]&=1;
  const clearAt=function(cx,cy,r){
    const RR=r*r;
    for(let dy=-r;dy<=r;dy++){
      const ty=cy+dy; if(ty<0||ty>=MH) continue;
      const w2=Math.floor(Math.sqrt(Math.max(0,RR-dy*dy))+0.001);
      for(let tx=cx-w2;tx<=cx+w2;tx++){
        if(tx<0||tx>=MW) continue;
        f[ty*MW+tx]=3;
      }
    }
  };
  for(const sq of S.squads){
    if(sq.side!=='p'||sq.dead||sq.gone||sq.state==='flee') continue;
    const cx=Math.floor(sq.x/TILE), cy=Math.floor(sq.y/TILE);
    clearAt(cx,cy,sightOf(S,sq));
  }
  // Eigene Orte und eigene Bunker: die Umgebung bleibt immer klar (kein Nebel)
  for(const t of S.towns){ if(t.owner==='p') clearAt(t.x,t.y,4); }
  for(const b of S.bunkers){ if(b.side==='p') clearAt(Math.floor(b.x/TILE),Math.floor(b.y/TILE),3); }
  for(const w of S.werks){ if(w.side==='p') clearAt(Math.floor(w.x/TILE),Math.floor(w.y/TILE),3); }
  for(const h of S.houses){ if(h.side==='p') clearAt(Math.floor(h.x/TILE),Math.floor(h.y/TILE),3); }
  for(const k of S.kasernes){ if(k.side==='p') clearAt(Math.floor(k.x/TILE),Math.floor(k.y/TILE),3); }
  for(const t2 of S.towers){ if(t2.side==='p') clearAt(Math.floor(t2.x/TILE),Math.floor(t2.y/TILE),6); }
}
// Offizier (Held): Namensbereinigung + Bonus-Aura
function heroNameF(raw){
  const s=String(raw||'').replace(/[^A-Za-zÄÖÜäöüß .-]/g,'').trim().slice(0,14);
  return s||'Montgomery';
}
function heroOf(S){
  for(const q of S.squads){ if(q.side==='p'&&q.key==='cmd'&&!q.dead&&!q.gone) return q; }
  return null;
}
// V22p: Offiziers-Naehe: 230 px wie der Schadens-Bonus, solche Truppen tragen die goldene Raute
function cmdNear(S,sq){
  if(!sq||sq.key==='cmd'||sq.dead||sq.gone) return false;
  for(const q of S.squads){ if(q.side===sq.side&&q.key==='cmd'&&!q.dead&&!q.gone){ return Math.hypot(sq.x-q.x,sq.y-q.y)<=230; } }
  return false;
}
// Begehbares Ziel suchen: obstruction-Freie Ecke, nie im Fluss
function safeGoal(S,x,y,veh,swim){
  const tx=Math.floor(x/TILE), ty=Math.floor(y/TILE);
  if(walk(S,tx,ty,veh,swim)) return {x:x,y:y};
  const n=nearestWalk(S,tx,ty,5,veh,swim);
  return n? {x:n.x*TILE+16, y:n.y*TILE+16} : null;
}
// Bunker
const BP={mun:120, fuel:40};
function makeBunker(S,side,x,y){
  const b={x:x, y:y, side:side, occ:null}; // occ: id der Besatzung
  S.bunkers.push(b); return b;
}

// Werkstatt
const WP={mun:100, fuel:30}, WP_R=110, WP_REP=8; // Kosten, Reparatur-Radius, HP pro Sekunde
function makeWerk(S,side,x,y){
  const w={x:x, y:y, side:side, repF:0};
  S.werks.push(w); return w;
}
// Nachschubhaus (Einkommen), Kaserne (Fuss-Truppen), Wachturm (Aussicht, Pionier-Bauwerk)
const HP_={mun:120, fuel:40}; // Nachschubhaus
const KP={mun:150, fuel:50};  // Kaserne
const TP={mun:90, fuel:25};   // Wachturm
function makeHouse(S,side,x,y){ const h={x:x,y:y,side:side}; S.houses.push(h); return h; }
function makeKaserne(S,side,x,y){ const k={x:x,y:y,side:side}; S.kasernes.push(k); return k; }
function makeTower(S,side,x,y){ const t={x:x,y:y,side:side,occ:null,tower:true}; S.towers.push(t); return t; }
function BNAM(S,b){ return (b&&b.tower)?'Wachturm':'Bunker'; }
// Bunker besetzen / verlassen (reine Logik, testbar)
function enterBunkerIds(S,ids,b){
  for(const id of ids){
    const sq=byId(S,id);
    if(!sq||sq.side!=='p'||sq.dead||sq.gone||sq.state==='flee'||(sq.inBun&&sq.inBun===b)) continue;
    if(b.occ) return false; // schon besetzt
    if(b.tower&&sq.k.veh) continue; // auf den Wachturm darf keine Fahrzeug-Truppe
    const r=commandMove(S,[sq.id],b.x+12,b.y+12,'p');
    if(!r.ok) return false;
    sq.gBun=b;
    return true;
  }
  return false;
}
function exitBunker(S,sq){
  const b=sq.inBun; if(!b) return;
  if(b.occ===sq.id) b.occ=null;
  sq.inBun=null; sq.dug=false; sq.dugT=0;
  sq.x=b.x+20; sq.y=b.y+12;
}
function ownBunkerAt(S,x,y){
  for(const b of S.bunkers){ if(b.side==='p'&&Math.hypot(b.x-x,b.y-y)<=28) return b; }
  return null;
}
function canPlaceF(S,x,y){
  if(x<36||y<36||x>WW-36||y>WH-36) return false;
  if(!walk(S,Math.floor(x/TILE),Math.floor(y/TILE),true)) return false;
  for(const q of fighting(S,'p')){ if(Math.hypot(q.x-x,q.y-y)<=220) return true; }
  for(const t of S.towns){ if(t.owner==='p'&&Math.hypot(t.x*TILE+16-x,t.y*TILE+16-y)<=220) return true; }
  return false;
}
// LOGIC-END

// ============ Darstellung (DOM, Canvas, Eingabe) ============
const cv=document.getElementById('cv'), ctx=cv.getContext('2d');
const mini=document.getElementById('mini'), mctx=mini.getContext('2d');
const DPR=Math.min(window.devicePixelRatio||1,2);
let S=null, SEL=[], cam={x:0,y:0}, zoom=0.62, terrC=null, terrMini=null, terrC3=null;
let LABELS=(storeGet('k1944-labels')!=='0'); // V21u: Beschriftung an/aus, Knopf Aa neben Ton und 3D
let started=false, curFac='british', curDiff='veteran';
const MAPKEYS=MAPTYPES.map(function(t){ return t.key; });
let curMap={ type:'fluss', seed:11 };
// V18c: Angriffsrichtung (wird im Karten-Generator gewaehlt)
const WORLDDIRS=[ {key:'west', name:'West nach Ost (Standard)' },
                 {key:'sued', name:'Süden nach Norden (du unten)'},
                 {key:'nord', name:'Norden nach Süden (du oben)'} ];
let curDir='west';
const pointers={}; let pinchPrev=null, downInfo=null;
const MINIZ=0.28, MAXIZ=4; // V21l: Gefechtskarte bis 400 % heranzoomen (vorher 240 %)

const PAL={
  p:{cloth:'#55603f', cloth2:'#74805a', helm:'#8a8f6a', weapon:'#d8d2be', skin:'#e0c9a8'},
  e:{cloth:'#595c52', cloth2:'#75786c', helm:'#4c4f46', weapon:'#d8d2be', skin:'#e0c9a8'}
};
// Farbsaetze je Armee: Briten wuestenbraun, Kanada graugruen, USA oliv; Wehrmacht dunkles Feldgrau
const FPAL={
  british:{cloth:'#7a6543', cloth2:'#937a50', helm:'#7d6a45', weapon:'#d8d2be', skin:'#e0c9a8'},
  canada: {cloth:'#4c5c4a', cloth2:'#67785f', helm:'#59685a', weapon:'#d8d2be', skin:'#e0c9a8'},
  usa:    {cloth:'#5c6a3e', cloth2:'#7d8a55', helm:'#68733f', weapon:'#d8d2be', skin:'#e0c9a8'}
};
const EPAL={cloth:'#4a5348', cloth2:'#636e5d', helm:'#414a41', weapon:'#cfc9b5', skin:'#e0c9a8'};
function squadPal(S,sq){ return (sq.side==='p') ? (FPAL[S.fac]||PAL.p) : EPAL; }
// Waffenfarben der Truppengattung: zeigen sich am Kragen und Helm der Truppe
const HKIND={inf:null, mg:'#54596b', at:'#6e4a3c', art:'#3f566b', lvt:'#3e6478', cmd:'#caa969'};
// Modellnamen je Armee: zeigen sich im Auswahlfenster, im Bau-Menue und in Meldungen
const FMODS={
  british:{inf:'Schützentrupp', mg:'Vickers-MG', at:'PIAT-Trupp', tank:'Cromwell', art:'25-Pfünder-Haubitze', lvt:'Buffalo-LVT', medi:'Feldsanitäter (RAMC)', pionier:'Pioniertrupp', cmd:'Kommandant'},
  canada: {inf:'Schützentrupp', mg:'Vickers-MG', at:'PIAT-Trupp', tank:'Ram-Panzer', art:'25-Pfünder-Haubitze', lvt:'Buffalo-LVT', medi:'Feldsanitäter', pionier:'Pioniertrupp', cmd:'Kommandant'},
  usa:    {inf:'Schützentrupp', mg:'Browning-MG', at:'Bazooka-Trupp', tank:'Sherman', art:'105-mm-Haubitze', lvt:'Buffalo-LVT', medi:'Medic-Trupp', pionier:'Pioniertrupp', cmd:'Kommandant'}
};
const WMODS={inf:'Schützentrupp', mg:'MG 42', at:'Panzerschreck', tank:'Panzer IV', art:'10,5-cm-leFH', lvt:'LVT (Beute)', medi:'Krankenträger', pionier:'Piopatrulle', cmd:'Kommandant'};
function kindLabel(S,sq){
  if(!sq) return '';
  if(sq.side==='e') return WMODS[sq.key]||KINDS[sq.key].name;
  return (FMODS[S.fac]&&FMODS[S.fac][sq.key])||KINDS[sq.key].name;
}

function resize(){
  const w=Math.max(1,Math.floor((cv.clientWidth||window.innerWidth)*DPR));
  const h=Math.max(1,Math.floor((cv.clientHeight||window.innerHeight)*DPR));
  if(cv.width!==w||cv.height!==h){ cv.width=w; cv.height=h; }
}
window.addEventListener('resize',resize);
window.addEventListener('orientationchange',function(){ resize(); requestAnimationFrame(resize); });
resize(); requestAnimationFrame(resize); requestAnimationFrame(function(){ resize(); });

function sz(v){ return v.length/DPR; }
function vwpx(){ return cv.clientWidth||window.innerWidth; }
function vhpx(){ return cv.clientHeight||window.innerHeight; }
// Die Vorschau darf das Canvas gestaucht zeigen. Finger- und Mauszeiger-Koordinaten
// deshalb immer in echte Canvas-Pixel übersetzen, sonst verrutscht der Zoom-Anker.
function canK(){
  const r=cv.getBoundingClientRect(), w=cv.clientWidth||0, h=cv.clientHeight||0;
  return { x:(r.width>0.5&&w>0? w/r.width : 1), y:(r.height>0.5&&h>0? h/r.height : 1) };
}
function canPt(e){
  const r=cv.getBoundingClientRect(), k=canK();
  return { x:(e.clientX-r.left)*k.x, y:(e.clientY-r.top)*k.y };
}

// Landschafts-Paletten je Kriegsschauplatz (Gefechtskarten)
const BIO={
  gruen:{ g:['#93a168','#8a9a60','#7e8f58'], fsh:'rgba(20,30,14,0.30)', trunk:'#3a3325', tree:'#4d6b3f', treeHi:'#6d8a52',
    hA:'rgba(255,240,200,0.28)', hB:'rgba(180,170,120,0.16)', hE:'rgba(50,60,30,0.35)',
    water:'#33566b', foam:'rgba(210,235,245,0.16)', road:'#b39c72', rN:'rgba(60,50,30,0.14)',
    pA:'rgba(255,250,220,0.05)', pB:'rgba(20,30,10,0.05)', snow:false },
  wueste:{ g:['#c8b07c','#bfa66f','#b39a63'], fsh:'rgba(60,45,20,0.28)', trunk:'#4a3d28', tree:'#5c7a3a', treeHi:'#7d9a54',
    hA:'rgba(255,236,180,0.30)', hB:'rgba(200,170,100,0.18)', hE:'rgba(120,95,45,0.35)',
    water:'#2e5a72', foam:'rgba(225,240,240,0.18)', road:'#c9b58a', rN:'rgba(90,70,40,0.12)',
    pA:'rgba(255,245,210,0.06)', pB:'rgba(120,90,40,0.06)', snow:false },
  winter:{ g:['#cdd3d0','#c2c9c6','#b7c0c0'], fsh:'rgba(35,45,40,0.25)', trunk:'#33301f', tree:'#33503a', treeHi:'#88a08e',
    hA:'rgba(255,255,255,0.34)', hB:'rgba(200,210,215,0.20)', hE:'rgba(90,105,110,0.40)',
    water:'#4d7288', foam:'rgba(235,245,250,0.30)', road:'#9aa09b', rN:'rgba(70,75,72,0.14)',
    pA:'rgba(255,255,255,0.07)', pB:'rgba(150,165,168,0.06)', snow:true },
  stadt:{ g:['#6e6a5e','#646154','#575447'], fsh:'rgba(25,25,20,0.32)', trunk:'#3c382e', tree:'#4a5238', treeHi:'#6b7555',
    hA:'rgba(230,225,210,0.20)', hB:'rgba(120,115,100,0.18)', hE:'rgba(35,35,30,0.45)',
    water:'#41586e', foam:'rgba(210,225,230,0.20)', road:'#8f8a78', rN:'rgba(45,42,36,0.16)',
    pA:'rgba(235,230,215,0.05)', pB:'rgba(20,20,16,0.07)', snow:false }
};
function drawForestStatic(c){ // V21x: gemalte 2D-Baeume nur fuer die flache Karte, die 3D-Ansicht zeigt echte Kegel-Baeume
  const P=BIO[S.biome]||BIO.gruen;
  const rnd=mulberry32(99);
  for(let y=0;y<MH;y++) for(let x=0;x<MW;x++){
    if(S.map[y*MW+x]!==TC.FOREST) continue;
    const wx=x*TILE, wy=y*TILE;

    for(let i=0;i<3;i++){
      const ox=wx+6+rnd()*(TILE-14), oy=wy+8+rnd()*(TILE-16);
      if(P.snow){ // V17: Schneetanne, drei gestapelte Etagen mit Schneelast
        c.fillStyle=P.fsh; c.beginPath(); c.ellipse(ox+3,oy+11,8,4,0,0,7); c.fill();
        c.fillStyle=P.trunk; c.fillRect(ox-1.5,oy+6,3,6);
        for(let e=0;e<3;e++){
          const w2=11-e*3.2, yy=oy+4-e*6;
          c.fillStyle=P.tree; c.beginPath();
          c.moveTo(ox-w2,yy+6); c.lineTo(ox,yy-4-e*1.5); c.lineTo(ox+w2,yy+6); c.closePath(); c.fill();
          c.fillStyle='rgba(238,246,248,'+(0.85-e*0.18).toFixed(2)+')'; c.beginPath();
          c.moveTo(ox-w2*0.8,yy+4); c.lineTo(ox,yy-4-e*1.5); c.lineTo(ox+w2*0.8,yy+4); c.closePath(); c.fill();
        }
        c.fillStyle=P.treeHi; c.beginPath(); c.arc(ox-2,oy-8,2.2,0,7); c.fill();
      } else {
        c.fillStyle=P.fsh; c.beginPath(); c.ellipse(ox+3.5,oy+10,8.5,4,0,0,7); c.fill(); // V21j: Schatten noch etwas nach Suedost
        c.fillStyle=P.trunk; c.fillRect(ox-1,oy+2,2,7);
        c.fillStyle=P.tree; // V21j: Krone aus drei Kreisen, wie ein echter Laubbaum geformt
        c.beginPath(); c.arc(ox-3.4,oy+1.6,4.6,0,7); c.fill();
        c.beginPath(); c.arc(ox+3.6,oy+1.2,4.2,0,7); c.fill();
        c.beginPath(); c.arc(ox,oy-2.6,5.4,0,7); c.fill();
        c.fillStyle='rgba(255,246,214,0.16)'; c.beginPath(); c.arc(ox-2.4,oy-4.2,3.4,0,7); c.fill(); // V21j: Lichtflecken von Nordwest
        c.fillStyle=P.treeHi; c.beginPath(); c.arc(ox-2.2,oy-3.4,2.6,0,7); c.fill();
        c.fillStyle='rgba(20,26,12,0.18)'; c.beginPath(); c.arc(ox+3,oy+2.2,3,0,7); c.fill(); // V21j: dunkle Unterseite der Krone
      }
    }
  }
}
function drawBridgeStatic(c){ // V21z: gemaltes Gelaender nur fuer die flache Karte, die 3D-Ansicht hat echte Pfosten
  const P=BIO[S.biome]||BIO.gruen;
  const rnd=mulberry32(77);
  for(let y=0;y<MH;y++) for(let x=0;x<MW;x++){
    if(S.map[y*MW+x]!==TC.BRIDGE) continue;
    const wx=x*TILE, wy=y*TILE;
    c.fillStyle='#5f4630'; c.fillRect(wx,wy,TILE,3); c.fillRect(wx,wy+TILE-3,TILE,3);
    c.fillStyle='#7a5c3e'; // V19: Gelaender-Pfosten
    for(let i=0;i<4;i++){ c.fillRect(wx+3+i*8,wy,2.4,4); c.fillRect(wx+3+i*8,wy+TILE-4,2.4,4); }
    if(P.snow){ // V17: Eiszapfen unten am Deck
      c.fillStyle='rgba(198,222,230,0.9)';
      for(let i=0;i<3;i++){ const ix=wx+5+rnd()*(TILE-10), ln=4+rnd()*7;
        c.beginPath(); c.moveTo(ix,wy+TILE-3); c.lineTo(ix+1.2,wy+TILE-3+ln); c.lineTo(ix+2.4,wy+TILE-3); c.closePath(); c.fill(); }
    }
  }
}
function drawWrackStatic(c){ // V21z: Panzer-Wracks nur in die flache Karte, in 3D bleibt der Boden sauber
  // V20: ausgebrannte Panzer-Wracks aus den Kaempfen der Vorwochen
  {
    const wr=mulberry32(((S.seed||11)*57+11)>>>0);
    const nW=2+Math.floor(wr()*3);
    for(let i=0;i<nW;i++){
      let gx=Math.floor(wr()*MW), gy=Math.floor(wr()*MH), guard=0;
      while(guard<30){ const tt=S.map[gy*MW+gx]; if(tt===TC.GRASS) break; gx=Math.floor(wr()*MW); gy=Math.floor(wr()*MH); guard++; }
      const wx=gx*TILE+8+wr()*14, wy=gy*TILE+8+wr()*14, rot=wr()*3.14;
      c.save(); c.translate(wx,wy); c.rotate(rot);
