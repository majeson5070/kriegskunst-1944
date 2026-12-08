// ==== dio_test.js: kopflose Pruefung der Diorama-App (D3) ====
// Laedt diorama.html ohne Browser: DOM-Mock, 2D-Recorder, WebGL-Mock (wie in der
// Spiel-Test-Umgebung) und prueft Aufbau, Zeichnen, Takt, Drehen, Armee,
// Farben und Antippen. Alles ohne echtes Bild.
const fs=require('fs');
const vm=require('vm');
let P=0,F=0,SEKT=0;
function abschnitt(n){ SEKT++; console.log('--- '+n); }
function ok(bedeutung,txt){ if(bedeutung){P++;} else {F++; console.log('FAIL: '+txt);} }
function fertig(){ console.log('CHECKS '+P+' PASS, '+F+' FAIL ('+SEKT+' Abschnitte)');
  if(F>0){ process.exit(1); } }
function G(aus){ return vm.runInThisContext(aus); }

// ---- WebGL-Mock (wie in der Spiel-Suite, career_tail.js) ----
function mkGL(){
  const g={};
  g._n={buf:0,data:0,draw:0,tex:0,nan:0,floats:0,verts:0};
  ['ARRAY_BUFFER','STATIC_DRAW','DYNAMIC_DRAW','TRIANGLES','DEPTH_TEST','CULL_FACE','BLEND','SRC_ALPHA','ONE_MINUS_SRC_ALPHA','COLOR_BUFFER_BIT','DEPTH_BUFFER_BIT','TEXTURE_2D','RGBA','UNSIGNED_BYTE','TEXTURE_WRAP_S','TEXTURE_WRAP_T','CLAMP_TO_EDGE','TEXTURE_MIN_FILTER','TEXTURE_MAG_FILTER','LINEAR','VERTEX_SHADER','FRAGMENT_SHADER','COMPILE_STATUS','LINK_STATUS','TEXTURE0','UNPACK_FLIP_Y_WEBGL','FLOAT'].forEach(function(k){ g[k]=k; });
  g.createBuffer=function(){ g._n.buf++; return {b:1}; };
  g._cur=null; g._ptr=null;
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
  g.enableVertexAttribArray=function(){}; g.vertexAttribPointer=function(){ g._ptr=g._cur; };
  g.uniformMatrix4fv=function(l,tr,v){ for(let i=0;i<v.length;i++){ if(v[i]!==v[i]) g._n.nan++; } };
  g.uniform1i=function(){}; g.uniform3f=function(){};
  g.disableVertexAttribArray=function(){};
  g.createTexture=function(){ return {t:1}; };
  g.bindTexture=function(){}; g.texParameteri=function(){};
  g.texImage2D=function(){ g._n.tex++; };
  g.pixelStorei=function(){}; g.activeTexture=function(){};
  g.viewport=function(){}; g.clearColor=function(){}; g.clear=function(){};
  g.enable=function(){}; g.disable=function(){}; g.blendFunc=function(){};
  g.depthMask=function(){};
  g.drawArrays=function(m,f,cnt){ g._n.draw++; g._n.verts+=cnt; if(g._ptr!==g._cur){ g._n.orphanDraws=(g._n.orphanDraws||0)+1; } };
  return g;
}
const GLM=mkGL();

// ---- 2D-Recorder ----
function mkCtx(){
  return { _ops:0,
    fillStyle:'', strokeStyle:'', lineWidth:1, font:'', globalAlpha:1, textAlign:'', textBaseline:'',
    save(){}, restore(){}, beginPath(){}, closePath(){},
    moveTo(){}, lineTo(){}, arc(){}, ellipse(){}, rect(){},
    fill(){ this._ops++; }, stroke(){ this._ops++; }, fillRect(){ this._ops++; }, strokeRect(){},
    clearRect(){}, fillText(){}, strokeText(){},
    translate(){}, rotate(){}, scale(){}, setTransform(){},
    quadraticCurveTo(){}, bezierCurveTo(){},
    createLinearGradient(){ return { addColorStop(){} }; },
    createRadialGradient(){ return { addColorStop(){} }; },
    measureText(){ return { width:10 }; },
    drawImage(){ this._ops++; }
  };
}

// ---- DOM-Mock ----
function mkEl(id,tag){
  const el={ id:id, tag:tag, className:'', textContent:'', value:'', title:'',
    style:{}, children:[], clientWidth:390, clientHeight:740, width:0, height:0,
    parentNode:null, href:'', onclick:null, oninput:null,
    classList:{ _s:{}, add(c){ this._s[c]=1; el.className=Object.keys(this._s).join(' '); },
                remove(c){ delete this._s[c]; el.className=Object.keys(this._s).join(' '); },
                contains(c){ return !!this._s[c]; } },
    appendChild(ch){ el.children.push(ch); ch.parentNode=el; return ch; },
    insertBefore(ch,ref){ el.children.push(ch); ch.parentNode=el; return ch; },
    addEventListener(){},
    getContext(t){ return /webgl/i.test(String(t))?GLM:mkCtx(); }
  };
  return el;
}
const REG={};
['cv','stage','diaTop','diaName','diaInfo','diaTopSpitz','diaArmy','diaBar','diaUnits','diaMarch','diaTurn',
 'diaZin','diaZout','diaReset','diaDreh','diaBoom','diaCloth','diaCloth2','diaHelm','diaSkin','diaStd','diaSpiel','diaSub','diaErr'] // V22bj: Ansicht-Drehknopf und Explosions-Knopf dazu
.forEach(function(id){ REG[id]=mkEl(id, id==='cv'?'canvas':'div'); });
REG.stage.appendChild(REG.cv);
REG.diaSpiel.href='https://majeson5070.github.io/';

global.document={ createElement:function(tag){ const el=mkEl('',tag); return el; },
  getElementById:function(id){ return REG[id]||null; },
  body:{ appendChild(){}, insertBefore(){} } };
const winListeners={};
global.window={ innerWidth:390, innerHeight:740, devicePixelRatio:2,
  addEventListener(t,fn){ winListeners[t]=winListeners[t]||[]; winListeners[t].push(fn); },
  localStorage:(function(){ const s={}; return { getItem(k){ return (k in s)?s[k]:null; },
    setItem(k,v){ s[k]=String(v); }, _s:s }; })()
};
let rafCB=null;
global.requestAnimationFrame=function(cb){ rafCB=cb; return 0; };

// ---- App laden ----
const html=fs.readFileSync('/home/user/work/diorama.html','utf8');
const i0=html.indexOf('<script>')+8, i1=html.indexOf('</script>');
const js=html.slice(i0,i1);
abschnitt('App laedt ohne Fehler');
try{ vm.runInThisContext(js); ok(true,'App-Code ausgefuehrt'); }
catch(e){ ok(false,'App-Code wirft: '+e.message); fertig(); }
const KG3D=G('KG3D'), FPAL=G('FPAL'), TILE=G('TILE'), TC=G('TC'), mulberry32=G('mulberry32');
const MW=G('MW'), MH=G('MH'), WW=G('WW'), WH=G('WH');
const S=G('S');
function SELv(){ return G('SEL'); }
ok(typeof KG3D==='object','KG3D-Modul existiert');
ok(KG3D._st.ok===true,'3D-Engine gemountet (Probe, Shader, Puffer): '+(KG3D._st.why||'ok'));
ok(KG3D.active()===true,'Raum-Ansicht aktiv');
ok(typeof S==='object'&&S.squads.length===18,'18 Truppen in der Schau, ohne Panzer (ist '+(S&&S.squads?S.squads.length:'?')+')');
(function(){ var p=0,e=0; S.squads.forEach(function(q){ if(q.side==='p')p++; else e++; });
  ok(p===9&&e===9,'neun Typen je Seite ('+p+'/'+e+')'); })();
ok(S.squads.every(function(q){ return q.hp===q.maxhp&&q.hp>0; }),'alle Truppen bei voller Staerke (hp gleich maxhp)');
ok(S.fog.every(function(f){ return f===3; }),'alles frei sichtbar (Nebel offen)');
ok(MW===24&&MH===20,'eigene kleine Welt 24x20 (ist '+MW+'x'+MH+')');
const terrC=G('terrC');
ok(terrC&&terrC.width===WW&&terrC.height===WH,'Boden-Textur in Welt-Groesse gebacken');

// ---- erster Frame ----
abschnitt('Zeichnen im Mock');
rafCB(16); // ein Schleifen-Schritt
ok(GLM._n.buf>=6,'alle Puffer angelegt ('+GLM._n.buf+')');
ok(GLM._n.floats>100000,'Gelaende-Mesh voll ('+GLM._n.floats+' Floats)');
ok(GLM._n.draw>=3&&GLM._n.verts>20000,'Gelaende, Baeume, Figuren gezeichnet ('+GLM._n.draw+' Aufrufe, '+GLM._n.verts+' Ecken)');
ok(GLM._n.nan===0,'keine NaN in der Kamera-Matrix');
ok(!GLM._n.orphanDraws,'kein Zeichnen ohne Zeiger (orphanDraws '+(GLM._n.orphanDraws||0)+')');
ok(GLM._n.tex>=2,'Boden- und Figuren-Texturen hochgeladen ('+GLM._n.tex+')');
ok(KG3D._st.unitBld>=1,'Figuren mindestens einmal gebaut ('+KG3D._st.unitBld+')');

// ---- Takt: Marsch baut staendig neu, Ruhe steht still ----
abschnitt('Marsch und Ruhe');
var bld0=KG3D._st.unitBld;
for(var t=200;t<=900;t+=200){ S.time+=0.2; rafCB(t); }
ok(KG3D._st.unitBld>bld0,'Marsch-Takt aendert das Figuren-Bild ('+bld0+' -> '+KG3D._st.unitBld+')');
ok(S.squads.filter(function(q){ return q.path; }).length===14,'14 Fuss-Truppen laufen an Ort und Stelle');
REG.diaMarch.onclick();
ok(S.squads.every(function(q){ return !q.path; }),'Ruhe: keine Truppe hat mehr einen Weg');
rafCB(999); S.time+=0.05; var bldR=KG3D._st.unitBld; // ein Bild abwarten: der Ruhe-Wechsel baut genau einmal neu
for(var t2=1000;t2<=1300;t2+=100){ S.time+=0.1; rafCB(t2); }
ok(KG3D._st.unitBld===bldR,'Ruhe-Bild steht still ('+bldR+' Bauten gleich)');
REG.diaMarch.onclick(); // wieder Marsch

// ---- Typ-Knoepfe ----
abschnitt('Typ-Knoepfe');
ok(REG.diaUnits.children.length===9,'neun Typ-Knoepfe in der Leiste');
REG.diaUnits.children[0].onclick();
ok(SELv().length===1&&SELv()[0].key==='inf','Typ-Knopf waehlt Schuetzentrupp');
ok(KG3D._st.zf>=2.4,'Kamera zoomt heran (zf '+KG3D._st.zf.toFixed(2)+')');
ok(REG.diaName.textContent.indexOf('Schützen')===0,'Name der Einheit steht oben');
ok(String(REG.diaInfo.textContent).indexOf('Treffer')>0,'Werte der Einheit stehen oben');

// ---- Drehen ----
abschnitt('Drehen');
var q0=SELv()[0], f0=q0.face;
REG.diaTurn.onclick();
ok(Math.abs(q0.face-f0-Math.PI/4)<0.01,'Drehen stellt die Truppe um 45 Grad ('+f0.toFixed(2)+' -> '+q0.face.toFixed(2)+')');
rafCB(1400); S.time+=0.05;
ok(KG3D._st.unitBld>bldR,'nach dem Drehen baut der Zeichner neu');

// ---- Antippen: Projektion und Treffer ----
abschnitt('Antippen');
var pt=KG3D.project(q0.x,q0.y);
ok(pt.x>-999&&pt.x>=0&&pt.x<=390&&pt.y>=0&&pt.y<=740,'Projektion liegt im Bild ('+pt.x.toFixed(0)+','+pt.y.toFixed(0)+')');
var wp=KG3D.pick(pt.x,pt.y);
ok(Math.hypot(wp.x-q0.x,wp.y-q0.y)<140,'Antippen trifft die Truppe (Abstand '+Math.hypot(wp.x-q0.x,wp.y-q0.y).toFixed(0)+' px)');

// ---- Zoom und Uebersicht ----
abschnitt('Zoom und Uebersicht');
var zf0=KG3D._st.zf;
REG.diaZin.onclick(); ok(KG3D._st.zf>zf0,'Zoom naeher');
REG.diaZout.onclick(); REG.diaZout.onclick(); ok(KG3D._st.zf<zf0,'Zoom weiter');
REG.diaReset.onclick();
(function(){ var zfE=KG3D._st.zf;
  ok(zfE>=0.55&&zfE<=1.2,'Uebersicht-Zoom im Rahmen (zf '+zfE.toFixed(2)+')');
  // Rechnung wie in der App: Blick-Breite muss die Parade (rund 60 % der Welt) fassen
  var asp=Math.max(0.3,390/740), tanF=Math.tan(0.82/2);
  var breite=2*(Math.max(WH*0.85,WW*0.40)/zfE)*tanF*asp;
  ok(breite>=WW*0.58,'im Handy-Hochformat steht die ganze Parade im Bild (Blick '+breite.toFixed(0)+' von '+WW+' px)');
  ok(Math.abs(KG3D._st.cx-WW/2)<1,'Kamera in der Mitte');
})();
ok(SELv().length===0,'Uebersicht hebt die Wahl auf');

// ---- Armee wechseln ----
abschnitt('Armee');
REG.diaArmy.onclick();
ok(S.fac==='canada','Armee-Knopf schaltet auf Kanada');
ok(REG.diaArmy.textContent.indexOf('Kanada')>0,'Knopf zeigt Kanada');
var camx0=KG3D._st.cx, camy0=KG3D._st.cy, camz0=KG3D._st.zf;
REG.diaArmy.onclick();
ok(S.fac==='usa'&&Math.abs(KG3D._st.cx-camx0)<0.01&&Math.abs(KG3D._st.zf-camz0)<0.01,'Armee-Wechsel laesst die Kamera stehen');
REG.diaArmy.onclick();
ok(S.fac==='british','Ring: wieder bei den Briten');

// ---- Farben ----
abschnitt('Uniform-Farben');
var alt=FPAL.british.cloth;
REG.diaCloth.value='#314159';
REG.diaCloth.oninput();
ok(FPAL.british.cloth==='#314159','Farb-Waehler schreibt die Uniform-Farbe');
ok(window.localStorage._s['diorama-farbe-british']!==undefined,'Farbe ist gespeichert');
var bldF=KG3D._st.unitBld; rafCB(1500); S.time+=0.05;
ok(KG3D._st.unitBld>bldF,'nach Farb-Wechsel baut der Zeichner neu');
REG.diaStd.onclick();
ok(FPAL.british.cloth===alt,'Standard-Farben stellen das Original zurueck');
ok(FPAL.canada.cloth!==FPAL.british.cloth,'die Armeen behalten eigene Farben');

// ---- V22bj: Ansicht drehen und Explosion ----
abschnitt('V22bj: Ansicht drehen und Explosion');
KG3D._st.rot=0; KG3D._st.cc=null;
ok(Array.isArray(S.craters)&&S.craters.length===0,'die Schau startet ohne Krater');
REG.diaDreh.onclick();
ok(Math.abs(KG3D._st.rot-Math.PI/4)<0.001,'Ansicht-Knopf dreht die Kamera um 45 Grad (rot '+KG3D._st.rot.toFixed(3)+')');
REG.diaDreh.onclick(); REG.diaDreh.onclick(); REG.diaDreh.onclick(); // V22bj: vier Klicks zusammen sind 180 Grad
ok(Math.abs(KG3D._st.rot-Math.PI)<0.01,'dreimal weiter bringt die Kamera auf die Rueckseite (rot '+KG3D._st.rot.toFixed(3)+')');
var nanD22=0; rafCB(1600); S.time+=0.05;
ok(GLM._n.nan===0,'die gedrehte Kamera zeichnet ohne NaN');
REG.diaArmy.onclick(); // V22bj: der Armee-Wechsel darf die Drehung nicht wegwerfen
ok(S.fac!=='british'&&Math.abs(KG3D._st.rot-Math.PI)<0.01,'Armee-Wechsel haelt die Kamera-Drehung (rot '+KG3D._st.rot.toFixed(3)+')');
REG.diaArmy.onclick(); REG.diaArmy.onclick(); // V22bj: dritter Klick im Ring, wieder bei den Briten
ok(S.fac==='british','Ring: wieder bei den Briten');
REG.diaBoom.onclick();
ok(S.sparks.length===1&&S.sparks[0].col==='death'&&S.craters.length===1,'Explosions-Knopf legt Feuerball und Krater an');
rafCB(1650); S.time+=0.05;
ok(KG3D._st.kraterN22bi===1&&KG3D._st.fxBN>60,'Feuerball mit Flammen, Funken und Krater-Scheibe im Puffer ('+KG3D._st.fxBN+' Ecken)');
for(var tE=1700;tE<=3600;tE+=50){ rafCB(tE); S.time+=0.05; }
ok(S.sparks.length===0&&S.craters.length===1,'der Feuerball klingt ab, der Krater bleibt');
rafCB(3650); S.time+=0.05;
ok(KG3D._st.kraterN22bi===1&&KG3D._st.fxBN===12,'der Krater steht allein im Puffer (12 Ecken)');
REG.diaReset.onclick();
ok(KG3D._st.rot===0,'Uebersicht stellt die ungedrehte Ansicht wieder her');
ok(html.indexOf('Ansicht drehen')>0&&html.indexOf('Explosion')>0,'die neuen Knoepfe stehen in der Leiste');

// ---- Wracks: kein ausgebrannter Panzer mitten in der Parade ----
abschnitt('Rand-Bedingungen');
(function(){
  const wr=mulberry32(((S.seed||11)*57+11)>>>0);
  const nW=2+Math.floor(wr()*3); let schlecht=0, info=[];
  for(let i=0;i<nW;i++){
    let gx=Math.floor(wr()*MW), gy=Math.floor(wr()*MH), guard=0;
    while(guard<30){ const tt=S.map[gy*MW+gx]; if(tt===TC.GRASS) break; gx=Math.floor(wr()*MW); gy=Math.floor(wr()*MH); guard++; }
    const wx=gx*TILE+8+wr()*14, wy=gy*TILE+8+wr()*14; wr()*3.14;
    let bd=1e9; S.squads.forEach(function(q){ bd=Math.min(bd,Math.hypot(q.x-wx,q.y-wy)); });
    info.push(bd.toFixed(0));
    if(bd<70) schlecht++;
  }
  ok(schlecht===0,'kein Wrack in der Parade (Abstaende '+info.join('/')+' px)');
})();
ok(REG.diaSpiel.href==='https://majeson5070.github.io/','Link zum Spiel zeigt auf die Live-Seite');
ok(html.indexOf('Diorama D3 · Spiel-Stand: V22bi')>0,'Fusszeile nennt den App-Stand'); // V22bj: das Diorama steht auf dem Spiel-Stand V22bi

// ---- Spiel-Logik darf NICHT drin sein ----
abschnitt('Wirklich separat');
const quell=js;
['tickAI','dealDamage','carBattle','newBattle(','sndFire','commandAttack','gameLoopCore','buildMenu','career','startProd','commandMove','nearestFoe']
.forEach(function(name){ ok(quell.indexOf(name)<0,'Quelle ohne Spiel-Logik-Baustein: '+name); });

fertig();
