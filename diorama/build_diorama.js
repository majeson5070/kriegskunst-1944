// ==== build_diorama.js: baut diorama.html als EIGENE App ====
// Schneidet aus game.js NUR die Figuren-Teile heraus (Einheiten-Daten,
// Farb-Paletten, kleine Helfer und das 3D-Figuren-Modul KG3D) und setzt sie
// mit dem eigenen App-Code (diorama_app.js) zu einer separat lauffaehigen
// HTML-App zusammen. Kein Gefecht, keine Wirtschaft, keine Menues, kein
// Spiel im Hintergrund: nur der Figuren-Zeichner.
// Nach jeder Figuren-Verbesserung im Spiel neu ausfuehren: node build_diorama.js
const fs=require('fs');
const game=fs.readFileSync('/home/user/work/game.js','utf8');
const app=fs.readFileSync('/home/user/work/diorama_app.js','utf8');

function eindeutig(m){ // Marker muss genau 1x vorkommen, sonst stoppen
  const n=game.split(m).length-1;
  if(n!==1) throw new Error('Marker nicht eindeutig ('+n+'x): '+m);
}
function zeile(m){ eindeutig(m);
  const i=game.indexOf(m);
  const e=game.indexOf('\n',i);
  return game.slice(i,e);
}
function obj(m){ // Objekt vom Marker bis zur schliessenden Klammer (Zaehlen), plus ';'
  eindeutig(m);
  const i=game.indexOf(m);
  let tiefe=0, begonnen=false;
  for(let k=i;k<game.length;k++){
    const ch=game[k];
    if(ch==='{'){ tiefe++; begonnen=true; }
    else if(ch==='}'){ tiefe--; if(begonnen&&tiefe===0){
      let e=k+1; if(game[e]===';') e++;
      return game.slice(i,e);
    } }
  }
  throw new Error('Objekt nicht geschlossen: '+m);
}
function block(m,ende){ // vom Marker bis zur ersten Zeile, die mit ende beginnt (Spalte 0)
  eindeutig(m);
  const i=game.indexOf(m);
  const rest=game.slice(i);
  const zeilen=rest.split('\n');
  let out=[];
  for(let k=0;k<zeilen.length;k++){
    out.push(zeilen[k]);
    if(k>0&&zeilen[k].indexOf(ende)===0) return out.join('\n');
  }
  throw new Error('Block-Ende nicht gefunden: '+m);
}

const teile=[];
teile.push('// ==== Diorama D3: Figuren-Schau, automatisch gebaut aus dem Spiel-Stand V22bi ===='); // V22bj: mit jedem Spiel-Stand mitgezogen
teile.push('// Nur der Figuren-Zeichner und die Einheiten-Daten. Diese App ist ein eigenes');
teile.push('// Programm ohne Spiel-Logik: kein Gefecht, keine Wirtschaft, kein Gegner-Computer.');
// --- Daten und Helfer aus dem Spiel (Reihenfolge: erst Daten, dann Funktionen) ---
teile.push(zeile('const TILE='));
teile.push(zeile('let MW='));
teile.push(zeile('const TC='));
teile.push(obj('const KINDS={'));
teile.push(obj('const FACTIONS={'));
teile.push(obj('const PAL={'));
teile.push(obj('const FPAL={'));
teile.push(zeile('const EPAL='));
teile.push(zeile('const HKIND='));
teile.push(obj('const FMODS={'));
teile.push(zeile('const WMODS='));
teile.push(obj('const BIO={'));
teile.push(zeile('function mulberry32('));
teile.push(zeile('function clamp('));
teile.push(zeile('function squadPal('));
teile.push(zeile('function vwpx('));
teile.push(zeile('function vhpx('));
teile.push(zeile('function byId('));
teile.push(block('function tileFog(','}'));
teile.push(block('function squadVisibleF(','}'));
teile.push(block('function cmdNear(','}'));
teile.push(block('function cRoundRect(','}'));
teile.push(zeile('const memStore='));
teile.push(zeile('function storeGet('));
teile.push(zeile('function storeSet('));
teile.push(zeile('const cv=document.getElementById'));
teile.push(zeile('const DPR='));
// --- das 3D-Figuren-Modul, vollstaendig und unveraendert (Quelle der Wahrheit) ---
teile.push(block('const KG3D=(function(){','})();'));
// --- eigener App-Code ---
teile.push(app.trim());

const js=teile.join('\n');

const html='<'+''+'!DOCTYPE html>\n'+
'<html lang="de">\n<head>\n<meta charset="utf-8">\n'+
'<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, user-scalable=no">\n'+
'<title>Diorama · Kriegskunst 1944</title>\n'+
'<style>\n'+
':root{ --gold:#caa969; --hell:#e6e0c8; }\n'+
'*{ box-sizing:border-box; -webkit-tap-highlight-color:transparent; }\n'+
'html,body{ margin:0; padding:0; height:100%; overflow:hidden; background:#141a10; color:var(--hell);\n'+
'  font:15px/1.35 -apple-system,system-ui,"Segoe UI",Roboto,sans-serif; }\n'+
'#stage{ position:fixed; inset:0; }\n'+
'#cv{ position:absolute; inset:0; width:100%; height:100%; touch-action:none; display:block; }\n'+
'#diaTop{ position:fixed; top:0; left:0; right:0; z-index:20; display:flex; align-items:center; gap:8px;\n'+
'  padding:calc(env(safe-area-inset-top,0px) + 8px) 10px 8px; background:rgba(14,18,10,0.78);\n'+
'  backdrop-filter:blur(6px); -webkit-backdrop-filter:blur(6px); border-bottom:1px solid rgba(214,203,166,0.18); }\n'+
'#diaName{ font-weight:700; font-size:16px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }\n'+
'#diaInfo{ font-size:12px; opacity:0.85; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }\n'+
'#diaTopSpitz{ flex:1; }\n'+
'#diaBar{ position:fixed; left:0; right:0; bottom:0; z-index:20; padding:8px 10px calc(env(safe-area-inset-bottom,0px) + 10px);\n'+
'  background:rgba(14,18,10,0.82); backdrop-filter:blur(6px); -webkit-backdrop-filter:blur(6px);\n'+
'  border-top:1px solid rgba(214,203,166,0.18); max-height:62dvh; overflow-y:auto; -webkit-overflow-scrolling:touch; }\n'+
'.dbtn{ display:inline-block; background:rgba(30,38,22,0.92); color:var(--hell); border:1px solid rgba(214,203,166,0.3);\n'+
'  border-radius:10px; padding:8px 11px; font:600 13px -apple-system,system-ui,sans-serif; cursor:pointer; }\n'+
'.dbtn:active{ background:rgba(64,74,44,0.95); }\n'+
'#diaArmy{ background:rgba(48,42,20,0.95); border-color:var(--gold); color:#f2e6c4; font-weight:700; }\n'+
'#diaUnits{ display:flex; flex-wrap:wrap; gap:6px; margin-bottom:7px; }\n'+
'#diaUnits .dtyp{ background:rgba(38,48,26,0.95); }\n'+
'.drow{ display:flex; flex-wrap:wrap; align-items:center; gap:6px; margin-bottom:7px; }\n'+
'.drow:last-child{ margin-bottom:0; }\n'+
'.df{ display:flex; align-items:center; gap:4px; font-size:12px; }\n'+
'input[type=color]{ width:36px; height:30px; border:1px solid rgba(214,203,166,0.3); border-radius:8px;\n'+
'  background:rgba(30,38,22,0.9); padding:1px; }\n'+
'#diaSpiel{ display:inline-block; text-decoration:none; }\n'+
'#diaStd{ background:rgba(60,34,22,0.95); border-color:#b3854d; }\n'+
'#diaSub{ font-size:11px; opacity:0.6; }\n'+
'#diaErr{ display:none; position:fixed; left:50%; top:44%; transform:translateX(-50%); z-index:40; max-width:86vw;\n'+
'  background:rgba(60,18,12,0.94); border:1px solid #b06a4d; border-radius:12px; padding:12px 14px; font-size:14px; }\n'+
'</style>\n</head>\n<body>\n'+
'<div id="stage"><canvas id="cv"></canvas></div>\n'+
'<div id="diaTop">\n'+
'  <div>\n    <div id="diaName">Einheit antippen</div>\n    <div id="diaInfo"></div>\n  </div>\n'+
'  <div id="diaTopSpitz"></div>\n'+
'  <button id="diaArmy" class="dbtn">Armee</button>\n'+
'</div>\n'+
'<div id="diaBar">\n'+
'  <div id="diaUnits"></div>\n'+
'  <div class="drow">\n'+
'    <button id="diaMarch" class="dbtn">Bild: MARSCH</button>\n'+
'    <button id="diaTurn" class="dbtn">Drehen</button>\n'+
'    <button id="diaDreh" class="dbtn">Ansicht drehen</button>\n'+ // V22bj: die Kamera um 45 Grad ums Feld drehen
'    <button id="diaBoom" class="dbtn">Explosion</button>\n'+ // V22bj: Vorzeige-Feuerball mit bleibendem Krater

'    <button id="diaZin" class="dbtn">＋</button>\n'+
'    <button id="diaZout" class="dbtn">－</button>\n'+
'    <button id="diaReset" class="dbtn">Übersicht</button>\n'+
'  </div>\n'+
'  <div class="drow">\n'+
'    <label class="df">Uniform <input type="color" id="diaCloth"></label>\n'+
'    <label class="df">Dunkel <input type="color" id="diaCloth2"></label>\n'+
'    <label class="df">Helm <input type="color" id="diaHelm"></label>\n'+
'    <label class="df">Haut <input type="color" id="diaSkin"></label>\n'+
'    <button id="diaStd" class="dbtn">Standard-Farben</button>\n'+
'  </div>\n'+
'  <div class="drow">\n'+
'    <a id="diaSpiel" class="dbtn" href="https://majeson5070.github.io/">⚔ ZUM SPIEL</a>\n'+
'    <span id="diaSub">Diorama D3 · Spiel-Stand: V22bi</span>\n'+ // V22bj: der Zeichner kommt aus dem V22bi-Spiel, mit Kamera-Drehen und Kratern

'  </div>\n'+
'</div>\n'+
'<div id="diaErr"></div>\n'+
'<script>\n'+js+'\n</'+'script>\n'+
'</body>\n</html>\n';

fs.writeFileSync('/home/user/work/diorama.html',html);
const {execSync}=require('child_process');
const b=fs.statSync('/home/user/work/diorama.html').size;
console.log('diorama.html gebaut: '+b+' Bytes, Figuren-Teile: '+js.length+' Zeichen');
