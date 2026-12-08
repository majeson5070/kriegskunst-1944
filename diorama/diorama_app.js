// ==== Diorama D3: die Figuren-Schau als EIGENE App ====
// In dieser Datei steckt NUR die App-Logik: eigene kleine Welt, Parade,
// Kamera-Steuerung und Knöpfe. Der Figuren-Zeichner (KG3D-Modul) und die
// Einheiten-Daten (KINDS, FARben) kommen aus dem Spiel-Bestand, damit die
// Figuren EXAKT so aussehen wie im Spiel und mit jedem Spiel-Stand
// mitgehen. Kein Gefecht, keine Wirtschaft, kein Gegner-Computer,
// keine Spiel-Menues: die App ist wirklich separat.
// V22bj: Ansicht-Drehknopf und Zwei-Finger-Drehen (KG3D.rotBy aus dem Spiel),
// Vorzeige-Explosion mit Feuerball, Funken und bleibendem Krater.
// WICHTIG: S, SEL, started, terrC, terrC3, TOWNS sind globale Zustaende,
// der Figuren-Zeichner liest sie von aussen.
var S=null, SEL=[], started=false, terrC=null, terrC3=null, TOWNS=[{x:0,y:0}];
(function(){
  var gI=function(id){ return document.getElementById(id); };
  var MARSCH=true, SEED=134; // Seed 134: die Panzer-Ruinen liegen weit abseits der Parade
  var REIHEN=['inf','mg','at','art','medi','pionier','cmd','jeep','car']; // V22aq: neun Typen, die Panzer sind raus, Jeep und Spaehwagen bleiben
  var STD={}; // die Original-Farben der Armeen, fuer den Standard-Knopf
  if(typeof FPAL==='object'){ Object.keys(FPAL).forEach(function(k){ STD[k]=Object.assign({},FPAL[k]); }); }

  // 1) Eigene kleine Welt: Wiese mit Baum-Rand, alles frei sichtbar.
  //    Kompakt gewaehlt, damit die Parade auch auf dem Handy im Hochformat passt.
  MW=24; MH=20; WW=MW*TILE; WH=MH*TILE;
  TOWNS=[{x:(MW-1)/2, y:(MH-1)/2}]; // Anker: die Kamera startet in der Mitte
  var BODEN=new Array(MW*MH);
  (function(){ for(var i2=0;i2<BODEN.length;i2++) BODEN[i2]=TC.GRASS;
    for(var y2=0;y2<MH;y2++) for(var x2=0;x2<MW;x2++){
      if(x2===0||y2===0||x2===MW-1||y2===MH-1) BODEN[y2*MW+x2]=TC.FOREST; } })();
  var NEBEL=new Array(MW*MH);
  (function(){ for(var i3=0;i3<NEBEL.length;i3++) NEBEL[i3]=3; })();

  // 2) Eigenen Boden backen: weiche Wiese als Textur fuer den 3D-Boden.
  function bodenBacken(){
    try{
      var c=document.createElement('canvas'); c.width=WW; c.height=WH;
      var g=c.getContext('2d');
      g.fillStyle=BIO.gruen.g[0]; g.fillRect(0,0,WW,WH);
      var rr=mulberry32(7);
      for(var i4=0;i4<200;i4++){ // sanfte helle und dunkle Flecken, keine Platten-Optik
        var px=rr()*WW, py=rr()*WH, pr=30+rr()*90;
        g.fillStyle=(i4%2)?'rgba(255,250,210,0.05)':'rgba(30,45,15,0.06)';
        g.beginPath(); g.arc(px,py,pr,0,7); g.fill();
      }
      g.fillStyle='rgba(60,50,30,0.10)';
      g.fillRect(WW*0.5-280,WH*0.5-240,560,480); // der Parade-Platz, leicht gestampfter Boden
      terrC=c;
      var c3=document.createElement('canvas'); c3.width=WW; c3.height=WH; // ohne Extra-Zeichen, sauber wie terrC3 im Spiel
      c3.getContext('2d').drawImage(c,0,0);
      terrC3=c3;
    }catch(e){}
  }

  // 3) Die Truppen der Schau: alle neun Typen, eigene Armee oben, Wehrmacht unten.
  var naechsteId=1;
  function trupp(side,key,x,y){
    var k=KINDS[key];
    return { id:naechsteId++, side:side, key:key, x:x, y:y, hp:k.hp, maxhp:k.hp,
             face:Math.PI/2, path:null, pi:0, dead:false, gone:false };
  }
  function wegeSetzen(){ // Takt an: Fuss-Truppen laufen an Ort und Stelle
    S.squads.forEach(function(q){ q.path=(MARSCH&&!KINDS[q.key].veh)?[{x:q.x+50,y:q.y}]:null; q.pi=0; });
  }
  function nameVon(q){
    if(!q) return '';
    if(q.side==='e') return WMODS[q.key]||KINDS[q.key].name;
    return (FMODS[S.fac]&&FMODS[S.fac][q.key])||KINDS[q.key].name;
  }
  function infoZeigen(q){
    var nm=gI('diaName'), ifo=gI('diaInfo');
    if(nm) nm.textContent=q?nameVon(q):'Einheit antippen';
    if(ifo&&q){ var k=KINDS[q.key];
      ifo.textContent=k.pl+(k.veh?' Fahrzeug':' Mann')+' · Treffer '+k.hp+' · Schaden '+k.dmg+' · Reichweite '+k.rg+' · Sicht '+k.sight;
    } else if(ifo) ifo.textContent='';
  }
  function farbenLaden(){ // gespeicherte Uniform-Farben der Armee holen
    try{
      var raw=storeGet('diorama-farbe-'+S.fac);
      if(raw) Object.assign(FPAL[S.fac],JSON.parse(raw));
    }catch(e){}
  }
  function farbenSichern(){
    try{ storeSet('diorama-farbe-'+S.fac,JSON.stringify(FPAL[S.fac])); }catch(e){}
  }
  function farbenZeigen(){
    [['diaCloth','cloth'],['diaCloth2','cloth2'],['diaHelm','helm'],['diaSkin','skin']].forEach(function(par){
      var e=gI(par[0]); if(e) e.value=FPAL[S.fac][par[1]];
    });
  }
  function leiste(){
    var e=gI('diaArmy'); if(e) e.textContent=FACTIONS[S.fac].flag+' '+FACTIONS[S.fac].land;
    var m=gI('diaMarch'); if(m) m.textContent=MARSCH?'Bild: RUHEN':'Bild: MARSCH';
  }
  function uebersicht(){ SEL=[]; infoZeigen(null);
    // Zoom so rechnen, dass die ganze Parade ins Bild passt, auch im Handy-Hochformat
    var vw=vwpx(), vh=vhpx();
    var asp=Math.max(0.3,vw/Math.max(1,vh));
    var tanF=Math.tan(KG3D._st.fov/2);
    var dist0=Math.max(WH*0.85,WW*0.40); // die Kamera-Distanz bei Zoom 1, wie im Zeichner
    var se=Math.sin(KG3D._st.el);
    var brauch=Math.max((WW*0.72)/(2*tanF*asp),(WH*1.04*se)/(2*tanF));
    KG3D._st.zf=Math.max(0.55,Math.min(1.2,dist0/brauch));
    KG3D._st.rot=0; KG3D._st.cc=null; // V22bj: Uebersicht zeigt die Parade wieder ungedreht
    KG3D.centerAt(WW/2,WH/2);
  }
  function schauBauen(fac){
    S={ fac:(fac||'british'), biome:'gruen', weather:'klar', seed:SEED, rot:'',
        time:0, squads:[], towns:[], houses:[], kasernes:[], bunkers:[], werks:[],
        towers:[], sparks:[], arrows:[], craters:[], map:BODEN, fog:NEBEL }; // V22bj: Krater der Vorzeige-Explosionen bleiben stehen
    var cx=WW/2, cy=WH/2, fi=0, ei=0, vi=0, vi2=0;
    REIHEN.forEach(function(kk){ // eigene Armee oben, alle schauen zum Betrachter
      var veh=!!KINDS[kk].veh;
      S.squads.push(trupp('p',kk,cx+(veh?(vi-2)*115:(fi-3)*64),cy+(veh?-215:-130)));
      if(veh) vi++; else fi++;
    });
    REIHEN.forEach(function(kk){ // Wehrmacht unten, dieselben neun Typen
      var veh=!!KINDS[kk].veh;
      S.squads.push(trupp('e',kk,cx+(veh?(vi2-2)*115:(ei-3)*64),cy+(veh?215:130)));
      if(veh) vi2++; else ei++;
    });
    wegeSetzen();
    farbenLaden(); farbenZeigen(); leiste();
    KG3D.battleSync();
    uebersicht();
  }
  function neuBauen(){ // Farben oder Armee gewechselt: Figuren neu backen, Kamera stehen lassen
    var ax=KG3D._st.cx, ay=KG3D._st.cy, az=KG3D._st.zf, ar22bj=KG3D._st.rot, tk22bj=KG3D._st.terKey;
    KG3D.battleSync();
    KG3D._st.cx=ax; KG3D._st.cy=ay; KG3D._st.zf=az; KG3D._st.rot=ar22bj; KG3D._st.cc=null; // V22bj: die Drehung bleibt beim Armee-Wechsel stehen
    KG3D._st.terKey=tk22bj; // V22bj: die Schau-Welt bleibt dieselbe, sonst setzt der naechste Bild-Aufruf die Kamera doch wieder zurueck
  }

  function explosion22bj(){ // V22bj: eine Vorzeige-Explosion zwischen den Reihen, der Krater bleibt
    if(!S) return;
    var ex=WW/2, ey=WH/2;
    S.sparks.push({x:ex,y:ey,t:0,dur:0.9,col:'death'});
    S.craters.push({x:ex,y:ey,big:false});
    if(S.craters.length>24) S.craters.shift(); // V22bj: hoechstens 24 Krater, die aeltesten weichen
  }
  // 4) Knöpfe der Schau-Leiste
  var ur=gI('diaUnits');
  if(ur&&ur.appendChild){
    REIHEN.forEach(function(kk){
      var b=document.createElement('button');
      b.className='dbtn dtyp'; b.textContent=KINDS[kk].name;
      b.onclick=function(){
        var q=null;
        S.squads.forEach(function(t){ if(!q&&t.side==='p'&&t.key===kk) q=t; });
        if(q){ SEL=[q]; infoZeigen(q);
          KG3D._st.zf=Math.max(KG3D._st.zf,2.4); KG3D.centerAt(q.x,q.y); }
      };
      ur.appendChild(b);
    });
  }
  var a=gI('diaArmy'); if(a) a.onclick=function(){
    var ks=Object.keys(FACTIONS);
    S.fac=ks[(ks.indexOf(S.fac)+1)%ks.length];
    farbenLaden(); farbenZeigen(); leiste(); neuBauen();
  };
  var m=gI('diaMarch'); if(m) m.onclick=function(){ MARSCH=!MARSCH; wegeSetzen(); leiste(); };
  var d=gI('diaTurn'); if(d) d.onclick=function(){
    var q=SEL[0];
    if(!q){ infoZeigen(null); var nm=gI('diaName'); if(nm) nm.textContent='Erst eine Einheit antippen'; return; }
    q.face+=Math.PI/4; // der Stempel im Zeichner baut die Figur im naechsten Bild neu
  };
  var dr22=gI('diaDreh'); if(dr22) dr22.onclick=function(){ KG3D.rotBy(Math.PI/4); }; // V22bj: Ansicht-Knopf dreht die Kamera um 45 Grad
  var bo22=gI('diaBoom'); if(bo22) bo22.onclick=function(){ explosion22bj(); }; // V22bj: Explosions-Knopf
  var zi=gI('diaZin'); if(zi) zi.onclick=function(){ KG3D.zoomBy(1.35); };
  var zo=gI('diaZout'); if(zo) zo.onclick=function(){ KG3D.zoomBy(1/1.35); };
  var r=gI('diaReset'); if(r) r.onclick=function(){ uebersicht(); };
  var st=gI('diaStd'); if(st) st.onclick=function(){
    Object.assign(FPAL[S.fac],STD[S.fac]); farbenZeigen(); farbenSichern(); neuBauen();
  };
  [['diaCloth','cloth'],['diaCloth2','cloth2'],['diaHelm','helm'],['diaSkin','skin']].forEach(function(par){
    var e=gI(par[0]); if(e) e.oninput=function(){ FPAL[S.fac][par[1]]=e.value; farbenSichern(); neuBauen(); };
  });

  // 5) Finger und Maus: schieben, zwei Finger fuer Zoom, Antippen waehlt eine Einheit.
  var P={}, pinchD=0, pinchA=null, downT=0, bewegt=0, einzel=true; // V22bj: pinchA = Finger-Winkel der Zwei-Finger-Drehung
  function anzahl(){ var n=0; for(var k in P) n++; return n; }
  function onDown(e){
    P[e.pointerId]={x:e.clientX,y:e.clientY};
    if(anzahl()===1){ downT=Date.now(); bewegt=0; einzel=true; }
    if(anzahl()===2){ einzel=false; var ks=Object.keys(P);
      pinchD=Math.hypot(P[ks[0]].x-P[ks[1]].x,P[ks[0]].y-P[ks[1]].y);
      pinchA=Math.atan2(P[ks[1]].y-P[ks[0]].y,P[ks[1]].x-P[ks[0]].x); } // V22bj: Finger-Winkel fuer das Kamera-Drehen
    if(e.preventDefault) e.preventDefault();
  }
  function onMove(e){
    var p=P[e.pointerId]; if(!p) return;
    if(anzahl()===1&&KG3D.active()){
      bewegt+=Math.abs(e.clientX-p.x)+Math.abs(e.clientY-p.y);
      if(bewegt>6) KG3D.panBy(p.x-e.clientX,p.y-e.clientY);
    } else if(anzahl()===2){
      p.x=e.clientX; p.y=e.clientY;
      var ks=Object.keys(P);
      var nd=Math.hypot(P[ks[0]].x-P[ks[1]].x,P[ks[0]].y-P[ks[1]].y);
      if(pinchD>0&&nd>0) KG3D.zoomBy(nd/pinchD);
      pinchD=nd;
      var na22bj=Math.atan2(P[ks[1]].y-P[ks[0]].y,P[ks[1]].x-P[ks[0]].x); // V22bj: zwei Finger drehen die Kamera ums Feld
      if(pinchA!==null){ var dA22bj=na22bj-pinchA;
        while(dA22bj>Math.PI) dA22bj-=Math.PI*2; while(dA22bj<-Math.PI) dA22bj+=Math.PI*2;
        if(dA22bj>0.02||dA22bj<-0.02) KG3D.rotBy(dA22bj); }
      pinchA=na22bj;
      return;
    }
    p.x=e.clientX; p.y=e.clientY;
  }
  function onUp(e){
    var warEinzel=(anzahl()===1&&einzel);
    var px=P[e.pointerId]?P[e.pointerId].x:e.clientX, py=P[e.pointerId]?P[e.pointerId].y:e.clientY;
    delete P[e.pointerId]; if(anzahl()===0){ pinchD=0; pinchA=null; } // V22bj: Finger-Winkel mit dem Griff zuruecksetzen
    if(warEinzel&&bewegt<10&&Date.now()-downT<450){ // Tipp: naechste Einheit suchen
      var w=KG3D.pick(px,py), q=null, bd=60;
      S.squads.forEach(function(t){ var dd=Math.hypot(t.x-w.x,t.y-w.y); if(dd<bd){ bd=dd; q=t; } });
      SEL=q?[q]:[]; infoZeigen(q||null);
    }
  }
  function eingabe(){ // Desktop: Maus-Rad zoomt
    try{
      cv.addEventListener('pointerdown',onDown);
      cv.addEventListener('pointermove',onMove);
      cv.addEventListener('pointerup',onUp);
      cv.addEventListener('pointercancel',function(e){ delete P[e.pointerId]; pinchD=0; pinchA=null; }); // V22bj
      cv.addEventListener('wheel',function(e){ if(e.preventDefault) e.preventDefault(); KG3D.zoomBy(e.deltaY<0?1.18:1/1.18); },{passive:false});
    }catch(e){}
  }

  // 6) Groesse und Lauf-Loop: nur die Uhr, der Zeichner und die Kamera.
  function groesse(){
    var vw=vwpx(), vh=vhpx();
    cv.width=Math.max(1,Math.round(vw*DPR)); cv.height=Math.max(1,Math.round(vh*DPR));
  }
  var lastT=0, raf=(typeof requestAnimationFrame==='function')?requestAnimationFrame:(window.requestAnimationFrame||function(){});
  function schleife(t){
    try{
      var dt=lastT?Math.min(0.1,Math.max(0,(t-lastT))/1000):0.016; lastT=t;
      if(S) S.time+=dt; // nur die Uhr fuer den Schritt-Takt, nichts weiter
      if(S&&S.sparks&&S.sparks.length){ // V22bj: die Vorzeige-Explosion lebt: Feuerball und Funken laufen ab, der Krater bleibt
        for(var si22=0;si22<S.sparks.length;si22++) S.sparks[si22].t+=dt;
        S.sparks=S.sparks.filter(function(sp22){ return sp22.t<sp22.dur; });
      }
      if(KG3D.active()) KG3D.frame();
    }catch(e){ fehler(e); return; }
    raf(schleife);
  }
  function fehler(e){
    var el=gI('diaErr'); if(!el) return;
    el.style.display='block';
    el.textContent='Fehler: '+String(e&&e.message||e).slice(0,120);
  }

  // 7) Start: direkt in die Schau, ohne Hauptseite und ohne Gefecht.
  KG3D._st.on=true; // die App zeigt immer die Raum-Ansicht
  bodenBacken();
  started=true;
  schauBauen('british');
  eingabe(); groesse();
  try{ window.addEventListener('resize',groesse); window.addEventListener('orientationchange',groesse); }catch(e){}
  if(!KG3D._st.ok){
    var el=gI('diaErr');
    if(el){ el.style.display='block'; el.textContent='Dieses Geraet kann kein 3D (WebGL fehlt). Das Diorama braucht die Raum-Ansicht.'; }
  }
  raf(schleife);
})();
