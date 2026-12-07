---
name: "kriegskunst"
title: "Kriegskunst 1944 – Feldzug in Echtzeit"
type: "text/html"
---
!doctype html>
<html lang="de">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, user-scalable=no">
<title>Kriegskunst 1944 – Feldzug in Echtzeit</title>
<style>
  :root{
    --panel: rgba(16,19,14,0.87);
    --line: rgba(255,255,255,0.09);
    --amber: #e8b46a;
    --blue: #8fb2d9;
    --red: #c97a68;
    --text: #efe8d8;
    --dim: #b8ae97;
    font-family: "Nunito", "Poppins", "Segoe UI", system-ui, sans-serif;
  }
  *{ box-sizing:border-box; -webkit-tap-highlight-color:transparent; }
  html,body{ margin:0; padding:0; height:100%; overflow:hidden; background:#12150f; color:var(--text); }
  #wrap{ position:fixed; inset:0; }
  canvas#cv{ position:absolute; inset:0; width:100%; height:100%; display:block; touch-action:none; cursor:crosshair; }
  #err{ display:none; position:absolute; left:10px; top:10px; z-index:99; max-width:75%;
    background:#3a1410; color:#ffd9cf; border:1px solid #a33; border-radius:8px; padding:8px 10px; font-size:13px; }
  .panel{ background:var(--panel); border:1px solid var(--line); border-radius:14px;
    backdrop-filter:blur(6px); -webkit-backdrop-filter:blur(6px); box-shadow:0 6px 24px rgba(0,0,0,0.35); }
  #top{ position:absolute; top:10px; left:50%; transform:translateX(-50%); z-index:5;
    display:flex; align-items:center; gap:8px; padding:7px 12px; font-size:13.5px; flex-wrap:wrap; justify-content:center;
    max-width:calc(100% - 20px); }
  #top .title{ font-weight:800; letter-spacing:0.10em; color:var(--amber); font-size:12.5px; }
  .chip{ display:inline-flex; align-items:center; gap:5px; padding:2px 9px; border-radius:999px;
    background:rgba(255,255,255,0.06); border:1px solid var(--line); font-size:12.5px; }
  .sq{ display:inline-block; width:9px; height:9px; border-radius:2px; }
  button{ font-family:inherit; }
  .btn{ color:var(--text); background:rgba(255,255,255,0.07); border:1px solid var(--line);
    border-radius:10px; padding:5px 10px; font-size:13px; cursor:pointer; transition:all .18s ease; }
  .btn:hover{ background:rgba(232,180,106,0.18); border-color:rgba(232,180,106,0.5); transform:translateY(-1px); }
  .btn.on{ background:rgba(232,180,106,0.28); border-color:var(--amber); color:#ffe9c4; box-shadow:0 0 12px rgba(232,180,106,0.35); }
  #log{ position:absolute; left:12px; top:54px; z-index:4; font-size:12.5px; max-width:340px; pointer-events:none; }
  #log div{ margin-top:4px; padding:4px 10px; border-radius:9px; background:rgba(14,16,12,0.75);
    border:1px solid var(--line); display:inline-block; }
  #bottom{ position:absolute; left:8px; right:8px; bottom:8px; z-index:6; display:flex; gap:6px; align-items:flex-end; flex-wrap:wrap; }
  #bottom.slim > *{ display:none !important; }
  #bottom.slim > #btnBar{ display:inline-flex !important; }
  #sel{ padding:6px 10px; font-size:12px; flex:1 1 170px; min-width:0; }
  #sel .name{ font-weight:800; font-size:13px; margin-bottom:2px; }
  #forms{ padding:5px; display:flex; gap:4px; flex-wrap:wrap; }
  #prodcol{ padding:5px; display:flex; gap:6px; align-items:center; flex-wrap:wrap; }
  #zoomcol{ display:flex; gap:5px; }
  #zoomcol button{ width:36px; height:36px; font-size:16px; }
  #btnBar{ width:34px; height:34px; font-size:14px; align-self:center; }
  #miniwrap{ padding:4px; }
  #mini{ display:block; border-radius:6px; cursor:pointer; touch-action:none; width:150px; height:85px; }
  #buildPop{ position:absolute; left:0; bottom:calc(100% + 10px); padding:9px 11px; max-width:344px; }
  #buildPop .cap{ display:block; font-size:11px; color:var(--dim); letter-spacing:0.06em; margin-bottom:0; }
  #buiHead{ display:flex; align-items:center; justify-content:space-between; gap:10px; margin-bottom:4px; }
  #buiClose{ padding:2px 10px; font-size:14px; line-height:1.2; }
  /* Karriere-Modus: Strategie-Karte Normandie */
  #carCv{ display:block; border-radius:12px; border:1px solid var(--line);
    background:#151b12; touch-action:none; width:auto; height:auto; max-width:100%; margin:6px auto 0 auto;
    max-height:max(200px, calc(100vh - 420px)); max-height:max(200px, calc(100dvh - 420px)); }
  #carMore{ display:flex; gap:8px; margin-top:10px; }
  #carMore .bigbtn{ flex:1 1 0; min-width:0; margin-top:0; padding:11px 6px; font-size:12.5px;
    background:linear-gradient(180deg,#9aa3ad,#6a7580); color:#12150f; }
  #carZoomBtns{ display:flex; gap:8px; margin-top:6px; }
  #carZoomBtns button{ padding:7px 18px; font-size:16px; border-radius:12px; border:1px solid var(--line);
    background:rgba(255,255,255,0.07); color:var(--ink); }
  #carInfo{ margin:10px 0 0 0; line-height:1.5; }
  .thr{ display:block; width:100%; text-align:left; padding:10px 14px; margin-top:10px; border-radius:14px;
    border:1px solid var(--line); background:rgba(255,255,255,0.05); cursor:pointer; transition:all .18s ease; }
  .thr:hover{ background:rgba(232,180,106,0.12); border-color:rgba(232,180,106,0.5); }
  .thr .ty{ font-weight:800; color:var(--amber); letter-spacing:0.08em; font-size:12px; }
  .thr .nm{ font-weight:800; font-size:15px; margin:2px 0 3px 0; }
  .thr .nums{ font-size:12px; color:var(--dim); line-height:1.5; }
  .thr .st{ font-size:11.5px; margin-top:4px; color:var(--blue); font-weight:700; }
  .zahlen li{ font-size:12.5px; line-height:1.55; margin-bottom:5px; color:var(--dim); }
  .zahlen b{ color:var(--text); }
  #homeDocs{ display:flex; flex-wrap:wrap; gap:10px; }
  #homeDocs .bigbtn{ flex:1 1 150px; min-width:0; margin-top:0; padding:13px 8px; font-size:13px; border-radius:16px; }

  .bar{ height:6px; border-radius:4px; background:rgba(0,0,0,0.45); margin:4px 0; overflow:hidden; border:1px solid rgba(255,255,255,0.06); }
  .bar i{ display:block; height:100%; border-radius:4px; transition:width .3s ease; }
  .lbl{ color:var(--dim); font-size:11.5px; letter-spacing:0.04em; }
  #forms .cap{ display:none; }
  #heroInp{ background:rgba(255,255,255,0.07); border:1px solid var(--line); color:var(--text);
    border-radius:10px; padding:7px 10px; font-size:13.5px; width:250px; font-family:inherit; outline:none; }
  #heroInp:focus{ border-color:rgba(232,180,106,0.6); box-shadow:0 0 10px rgba(232,180,106,0.2); }
  #buildBtns{ display:flex; gap:6px; margin-top:6px; flex-wrap:wrap; }
  #buildBtns button{ display:flex; flex-direction:column; align-items:center; gap:1px; padding:4px 9px; font-size:12px; line-height:1.25; }
  #buildBtns button small{ font-size:10.5px; color:var(--dim); }
  .btn.dis{ opacity:0.42; }
  .ovl{ position:absolute; inset:0; z-index:20; display:flex; align-items:flex-start; justify-content:center;
    overflow-y:auto; -webkit-overflow-scrolling:touch; transform:translateZ(0);
    background:radial-gradient(ellipse at center, rgba(10,12,9,0.84) 0%, rgba(6,7,5,0.97) 100%); }
  .ovl.hide{ display:none; }
  .ovl>.card{ margin:auto; }
  .card{ max-width:680px; width:calc(100% - 36px); padding:24px 28px; }
  .card h1{ margin:0 0 2px; font-size:28px; letter-spacing:0.10em; color:var(--amber);
    text-shadow:0 2px 22px rgba(232,180,106,0.35); }
  .card .sub{ color:var(--dim); font-size:13.5px; margin-bottom:14px; }
  .card h2{ font-size:13px; letter-spacing:0.08em; color:var(--amber); margin:14px 0 8px; }
  .card p, .card li{ font-size:13.5px; line-height:1.55; }
  .card ul{ margin:0; padding-left:18px; }
  .army{ display:grid; grid-template-columns:repeat(3, 1fr); gap:10px; }
  .chips{ display:flex; flex-wrap:wrap; gap:8px; margin-bottom:8px; }
  .acard{ border:1px solid var(--line); border-radius:14px; padding:12px 10px; cursor:pointer; text-align:center;
    background:rgba(255,255,255,0.04); transition:all .18s ease; }
  .acard:hover{ transform:translateY(-3px); background:rgba(232,180,106,0.10); }
  .acard.sel{ border-color:var(--amber); background:rgba(232,180,106,0.16); box-shadow:0 0 18px rgba(232,180,106,0.25); }
  .acard .flag{ font-size:30px; filter:drop-shadow(0 3px 5px rgba(0,0,0,0.5)); }
  .acard .nm{ font-weight:800; font-size:13px; margin-top:4px; }
  .acard .ds{ font-size:11.5px; color:var(--dim); margin-top:2px; }
  .diffs{ display:flex; gap:8px; }
  .seal{ margin-top:16px; font-size:11px; color:#877d64; letter-spacing:0.14em; }
  .bigbtn{ display:block; width:100%; margin-top:16px; padding:13px; font-size:16px; font-weight:800;
    letter-spacing:0.06em; color:#1c1508; background:linear-gradient(180deg,#f3c887,#dfa752);
    border:none; border-radius:12px; cursor:pointer; box-shadow:0 6px 24px rgba(232,180,106,0.35); transition:transform .15s ease, box-shadow .2s ease; }
  .bigbtn:hover{ transform:translateY(-2px); box-shadow:0 10px 30px rgba(232,180,106,0.5); }
  #stats{ display:grid; grid-template-columns:1fr 1fr; gap:5px 18px; margin-top:6px; font-size:13.5px; }
  /* V21e/V21f: iPad und grosse Bildschirme: Menues, Texte und Karten in voller Groesse (768 px deckt iPad-Hochformat ab) */
  @media (min-width:768px){
    .card{ max-width:900px; padding:30px 36px; }
    .card h1{ font-size:34px; }
    .card .sub{ font-size:15px; }
    .card h2{ font-size:14.5px; margin:18px 0 10px; }
    .card p, .card li{ font-size:15px; line-height:1.6; }
    .zahlen li{ font-size:14px; }
    #homeDocs .bigbtn{ font-size:15px; padding:15px 10px; }
    .army{ gap:14px; }
    .acard{ padding:16px 12px; }
    .acard .flag{ font-size:42px; }
    .acard .nm{ font-size:15px; }
    .acard .ds{ font-size:13px; }
    .diffs .btn{ padding:8px 14px; font-size:15px; }
    #heroInp{ font-size:15px; width:320px; padding:10px 12px; }
    .bigbtn{ font-size:18px; padding:16px; }
    .seal{ font-size:12.5px; }
    .thr{ padding:14px 18px; }
    .thr .nm{ font-size:17px; }
    .thr .nums{ font-size:13.5px; }
    #carZoomBtns button{ padding:9px 24px; font-size:18px; }
    #carInfo{ font-size:14px; }
    /* Strategie-Karte: doppelte Pixelzahl (carSfInit) fuellt den Rahmen, bewaehrte proportionale Grenzen mit weniger Reserve */
    #carCv{ max-height:max(200px, calc(100vh - 300px)); max-height:max(200px, calc(100dvh - 300px)); }
    /* Gefecht: groessere Leisten, Chips und Minimap */
    #top{ font-size:15px; gap:10px; padding:9px 14px; }
    .chip{ font-size:14px; padding:4px 12px; }
    .btn{ font-size:14.5px; padding:7px 13px; }
    #mini{ width:190px; height:108px; }
    #sel{ font-size:13.5px; }
    #sel .name{ font-size:14.5px; }
    #zoomcol button{ width:44px; height:44px; font-size:18px; }
    #log{ font-size:14px; max-width:420px; }
  }
  @media (max-width:720px){
    .army{ grid-template-columns:1fr; }
    #top{ font-size:11.5px; gap:4px; padding:6px 8px; } #top .title{ display:none; }
    .card{ padding:18px 16px; }
    #mini{ width:120px; height:68px; }
    #forms .btn, #prodcol .btn{ padding:3px 7px; font-size:11.5px; }
    #sel{ font-size:11px; } #sel .name{ font-size:12px; }
    #zoomcol button{ width:32px; height:32px; font-size:14px; }
  }
</style>
</head>
<body>
<div id="wrap">
  <canvas id="cv"></canvas>
  <div id="top" class="panel" style="display:none">
    <span class="title">KRIEGSKUNST 1944</span>
    <span class="chip" id="armyChip"></span>
    <span class="chip"><span class="sq" id="sqP" style="background:var(--blue)"></span><span id="cntP">0</span></span>
    <span class="chip"><span class="sq" id="sqE" style="background:var(--red)"></span><span id="cntE">0</span></span>
    <span class="chip">🏘 <span id="twnP">0</span> : <span id="twnE">11</span></span>
    <span class="chip" title="Munition: wächst langsam, jeder eigene Ort hilft">🔩 <b id="mun">0</b></span>
    <span class="chip" title="Treibstoff: wächst langsam, jeder eigene Ort hilft">⛽ <b id="fuel">0</b></span>
    <span class="chip" id="eProd" style="display:none" title="Was die Wehrmacht gerade baut">⚙ <span id="eProdTxt"></span></span>
    <span class="chip"><span id="tTime">0:00</span></span>
    <button class="btn" id="btnPause" title="Pause (Leertaste)">⏸</button>
    <button class="btn" id="btnSpeed" title="Tempo">1×</button>
    <button class="btn" id="btnSnd" title="Ton an/aus">🔊</button>
    <button class="btn" id="btnHome" title="Hauptmenü">⌂</button>
    <button class="btn" id="btnHelp" title="Anleitung">?</button>
    <button class="btn" id="btnTopFold" title="Spielübersicht verkleinern (mehr Karte, z. B. wenn du oben startest)">▾</button>
  </div>
  <button class="btn" id="btnTopOpen" style="display:none;position:absolute;top:6px;right:6px;z-index:26" title="Spielübersicht wieder öffnen">▲</button>
  <div id="log"></div>
  <div id="bottom" style="display:none">
    <button class="btn" id="btnBar" title="Leiste verstecken (mehr Karte)">▾</button>
    <div id="sel" class="panel">
      <div class="name" id="selName">Keine Auswahl</div>
      <div class="lbl" id="selState">Truppe antippen, um sie zu wählen</div>
      <div class="lbl" id="selHpL" style="display:none">Stärke</div>
      <div class="bar" id="selHpB" style="display:none"><i id="selHp" style="width:100%;background:#7fbf7f"></i></div>
      <div class="lbl" id="selMoL" style="display:none">Moral</div>
      <div class="bar" id="selMoB" style="display:none"><i id="selMo" style="width:100%;background:#7fb2d9"></i></div>
      <div class="lbl" id="selTer"></div>
      <div id="pioActs" style="display:none;gap:6px;margin-top:6px"></div>
    </div>
    <div id="forms" class="panel">
      <button class="btn" id="btnGrp" title="Mehrere Truppen zusammen wählen">GRUPPE</button>
      <button class="btn" id="btnRel" title="Auswahl loslassen (Handy: statt rechter Maustaste)" style="display:none">✕ LOS</button>
    </div>
    <div id="prodcol" class="panel">
      <div class="bar" id="prodB" style="display:none;width:110px;cursor:pointer" title="Baufortschritt: antippen bricht ab"><i id="prodI" style="width:0%;background:#e8b46a"></i></div>
      <button class="btn" id="btnBui" title="Truppen im Hauptquartier bauen">BAU ▴</button>
    </div>
    <div id="zoomcol" style="display:flex;gap:5px">
      <button class="btn" id="zin" title="Näher zoomen">+</button>
      <button class="btn" id="zout" title="Weiter weg zoomen">−</button>
    </div>
    <div id="miniwrap" class="panel"><canvas id="mini" width="220" height="125"></canvas></div>
    <div id="buildPop" class="panel" style="display:none">
      <div id="buiHead"><span class="cap" id="buiCap">GEBAEUDE · das Hauptquartier baut:</span><button class="btn" id="buiClose" title="Fenster schließen">✕</button></div>
      <div id="buildBtns"></div>
      <div class="lbl" id="prodHint" style="display:none;cursor:pointer;margin-top:5px"></div>
    </div>
  </div>
  <div id="err"></div>

  <div id="scrHome" class="ovl">
    <div class="card panel">
      <h1>KRIEGSKUNST 1944</h1>
      <div class="sub">Echtzeit-Feldzug nach dem Vorbild von «The Ancient Art of War» (1984): eine große Karte, einzelne Truppen, Basen des Gegners erobern.</div>
      <h2>ARMEE WÄHLEN</h2>
      <div class="army" id="armyRow"></div>
      <h2>SCHWIERIGKEIT</h2>
      <div class="diffs" id="diffRow"></div>
      <h2>DEIN OFFIZIER</h2>
      <input id="heroInp" maxlength="14" autocomplete="off" placeholder="Name deines Offiziers (z. B. Montgomery)">
      <h2>SPIEL STARTEN</h2>
      <button class="bigbtn" id="btnStart">⚔ EINZELSCHLACHT BEGINNEN</button>
      <button class="bigbtn" id="btnCareer" style="background:linear-gradient(180deg,#8fb2d9,#4b6d94);color:#10131f">🗺 KARRIERE 1942 – 1945</button>
      <h2>AUFGABE &amp; GESCHICHTE</h2>
      <div id="homeDocs">
        <button class="bigbtn" id="btnTask">📜 AUFGABE ANSEHEN</button>
        <button class="bigbtn" id="btnNums">📈 DER KRIEG NACH ZAHLEN</button>
      </div>
      <div class="sub" style="margin-top:10px;margin-bottom:0">Feldzug = ein einzelnes Gefecht. Karriere = rundenweise Divisionen auf sieben Strategie-Karten, jedes Gefecht darin läuft wie im Feldzug ab.</div>
      <div class="seal">KRIEGSKUNST 1944 · VERSION 28.11.2026 · V21</div>
      <div class="sub" style="margin-top:8px;margin-bottom:0;font-size:11px">Spiel-Stand: V22ba · 7. Dezember 2026</div>
    </div>
  </div>

    <div id="ovTask" class="ovl hide">
    <div class="card panel">
      <h1>AUFGABE</h1>
      <div class="sub">Dein Weg zum Sieg: alles, was du für die Schlacht wissen musst.</div>
<ul>
        <li>Dein Verband startet im <b>Brückenkopf</b>, je nach Angriffsrichtung am linken, unteren oder oberen Rand. Die Wehrmacht hält alle Orte am gegenüberliegenden Rand.</li>
        <li>Nimm <b>alle Orte</b> ein, auch das <b>Wehrmacht-HQ</b> am anderen Ende der Karte. Der Ort gehört dir, sobald deine Truppen ihn halten und kein Verteidiger mehr in der Nähe ist.</li>
        <li>Jeder eroberte Ort schickt dir <b>Verstärkung</b> ins Hauptquartier.</li>
        <li><b>Baue selbst Truppen:</b> Unten den Knopf <b>BAU</b> antippen: Schützen, MG, Panzerabwehr, Sanitäter, Jeep, Spähwagen, Haubitze, <b>Bunker</b> und <b>Werkstatt</b> bestellen. Das Fenster ist sofort wieder weg: einfach die Karte antippen oder <b>✕</b> drücken. <b>🔩 Munition</b> und <b>⛽ Treibstoff</b> füllen sich langsam von selbst, jeder eigene Ort lässt sie schneller wachsen; eroberte Orte bringen zusätzlich Beute. Die Wehrmacht baut ebenfalls in ihrem Hauptquartier!</li>
        <li><b>Bunker besetzen:</b> Truppe anwählen, eigenen Bunker antippen. Sie rückt ein, feuert daraus mit <b>50 % Schutz</b>. Ein Marschbefehl holt sie wieder heraus. Noch mal antippen wählt eine einzelne Truppe ab.</li>
        <li><b>Werkstatt:</b> Wie der Bunker nahe eigener Truppen oder Orte baubar (100 🔩, 30 ⛽). Sie repariert beschädigte <b>Jeep, Spähwagen, Haubitzen, Panzer und Buffalo</b> im Umkreis von 110 m mit <b>8 Kraftpunkten pro Sekunde</b>. Fusstruppen heilt weiterhin der Sanitäter.</li>
        <li><b>Karte neu würfeln:</b> Nach <b>EINZELSCHLACHT BEGINNEN</b> stellst du im <b>Karten-Generator</b> dein Spielfeld ein: Die Knöpfe wählen den Kartentyp (elf Kartentypen vom Flussland bis zum Winterland), mit <b>KARTE WÜRFELN</b> würfelst du <b>Typ, Nummer und Angriffsrichtung komplett neu</b>. Bei <b>ANGRIFFSRICHTUNG</b> kannst du die gewürfelte Richtung noch von Hand ändern: West nach Ost (Standard), oder gedreht (du unten gegen oben, oder du oben gegen unten). Jede Karte ist garantiert begehbar.</li>
        <li><b>Dein Offizier:</b> Er ist dein Kommandant mit eigenem Namen, stärkt nahe Truppen im Kampf (+20 %) und sammelt Geflüchtete. Fällt er, verlieren die Truppen ihren Halt.</li>
        <li><b>Sichtnebel:</b> Deine Truppen sehen nur ihre Umgebung. Alles andere erkundest du erst. Feinde sind nur in Sichtweite sichtbar. <b>Eigene Orte und eigene Bunker halten ihre Umgebung immer klar</b>, auch wenn keine Truppe dort steht. <b>Was einmal aufgeklärt ist, bleibt aufgedeckt:</b> Bei Rekrut bleibt es taghell, bei Veteran kaum getrübt, nur bei Elite dunkelt es wieder ein.</li>
        <li><b>Mehrere Truppen wählen:</b> Finger auf die Karte legen, kurz ruhig halten, bis der gestrichelte Ring erscheint, dann einen Rahmen um die Truppen ziehen. Kurzes Ziehen ohne Halten bewegt die Karte. Ein Verband marschiert in <b>Dreier-Reihen</b>: immer drei Truppen nebeneinander, Reihe hinter Reihe (drei, dann drei, dann drei und so weiter). Fuss-Truppen laufen vorne, Fahrzeuge folgen dahinter. Das Ziel direkt antippen: Die gewählte Gruppe marschiert sofort los, ohne den Auswahl-Modus vorher zu beenden. <b>Auswahl aufheben:</b> Eine bereits gewählte Truppe noch mal antippen: Die ganze Auswahl löst sich auf.<!-- V22ae: Auswahl-Aufloesung in der Anleitung erklaert --></li>
        <li><b>Eingraben:</b> Truppen in eigenen Orten oder neben Bunkern graben sich ein und stecken 35 % weniger Schaden weg. Alle Truppen brauchen fuer Fluesse und Seen die Bruecken.</li>
        <li><b>Sanitäter:</b> Der <b>Sanitätertrupp</b> heilt laufend die verwundetste eigene Truppe in seiner Nähe und kratzt auch die Moral hoch. Panzer repariert er nicht. Er greift niemals von selbst an und bekommt auch keinen Angriffsbefehl. Briten: Feldsanitäter (RAMC), Kanada: Feldsanitäter, USA: Medic-Trupp.</li>
        <li><b>Wache:</b> Stehende Truppen ohne Marschbefehl greifen von selbst an, sobald ein Feind in ihre Sichtweite kommt. Die Verfolgung endet, sobald der Feind unterm Nebel verschwindet. Eingegrabene Truppen und Bunker-Besatzungen halten ihre Stellung, Sanitäter, Haubitzen und der Kommandant greifen nie von selbst an.<!-- V22ah: Wache in der Anleitung erklaert --></li>
        <li><b>Sammelpunkt:</b> Im Bau-Fenster der Kaserne oder Werkstatt den Knopf <b>Sammelpunkt</b> antippen und einen Ort auf der Karte wählen. Frisch gebaute Truppen laufen zuerst dorthin. Der gestrichelte Kreis zeigt den Punkt an.<!-- V22ah: Sammelpunkt in der Anleitung erklaert --></li>
        <li><b>Neue Landschaften:</b> elf Kartentypen: Flussland, Seenplatte, Waldland, Bergland, Steppe, Küstenland, Polderland, Heide und Moor, <b>Heckenland</b> (Bocage: Heckenreihen als Deckung, Bäche zwischen den Feldern), <b>Ruinenstadt</b> (Straßengitter und Trümmerhaufen, Häuserkampf) und <b>Winterland</b> (Schnee und zugefrorene Seen). Jede Karte bleibt garantiert begehbar.<!-- V22ai: neue Landschaften in der Anleitung erklaert --></li>

        <li><b>Wachturm mit Wache:</b> Eine Truppe im Wachturm steht oben als Wache auf der Plattform, der Bunker zeigt sein MG in der Scharte und die Pioniere tragen die Maschinenpistole.<!-- V22aj: Wache, Bunker-MG und Pioniere mit MP in der Anleitung erklaert --></li>
        <li><b>Nebengebäude und Depot:</b> Das <b>Nebengebäude</b> ist ein kleiner Schuppen (BAU-Knopf): eigene Truppen in 70 m erhalten 20 % Deckung. Das <b>Nachschubhaus</b> sieht jetzt als Depot aus (Rolltor, Kisten, Fass), die <b>Werkstatt</b> trägt das Pultdach der Fabrik und am Hauptquartier steht eine Funk-Antenne.<!-- V22ak: Nebengebaeude, Depot, Fabrik-Dach und HQ-Antenne in der Anleitung erklaert --></li><li><b>Jeep und Spähwagen:</b> Die <b>Werkstatt</b> baut zwei schnelle Fahrzeuge aus dem 3D-Betrachter: den <b>Jeep</b> (160 🔩 · 20 ⛽ · 5 s) ist unbewaffnet, aber am schnellsten und sieht am weitesten, der <b>Spähwagen</b> (140 🔩 · 40 ⛽ · 8 s) trägt ein kleines Geschütz im Drehturm.<!-- V22aq: Jeep und Spähwagen ohne die Panzer in der Anleitung erklaert --></li><li><b>Der Panzer:</b> Die <b>Werkstatt</b> baut ihn (260 🔩 · 120 ⛽ · 16 s): Er rollt auf Ketten, hält viel aus und seine Kanone trifft Fahrzeuge besonders hart. Die Briten fahren den <b>Cromwell-Panzer</b>, Kanada den <b>Grizzly-Panzer</b>, die USA den <b>M4A3 Sherman</b>. In der 3D-Ansicht ist er jetzt Stück für Stück das Modell aus dem 3D-Betrachter: Wanne, fünf Rollen und Kette je Seite, die Kettenglieder wandern im Fahrt mit, der Turm dreht sich auf sein Ziel, und an der langen Rohr-Spitze blitzt das Mündungsfeuer.</li><li><b>Mündungsfeuer:</b> Jede Waffe blitzt beim Schuss: Gewehre und MGs, Panzerabwehr, Haubitzen und die Panzer-Kanone, in der flachen Karte und in der 3D-Ansicht, jetzt größer und länger zu sehen.<!-- V22au: Mündungsfeuer aller Einheiten in der Anleitung erklaert, V22av: groesser und laenger --></li><li><b>Der 3D-Betrachter:</b> Du willst die Modelle in Ruhe drehen und ansehen? Der 3D-Betrachter ist jetzt eine eigene Seite: <b>majeson5070.github.io/betrachter.html</b>. Dort drehen sich Panzer, Hauptquartier, Soldaten und Haubitze mit der Maus oder dem Finger.<!-- V22av: der 3D-Betrachter als eigene Seite in der Anleitung verlinkt --></li><li><b>Der MP-Trupp:</b> Die <b>Kaserne</b> baut ihn (120 🔩 · 10 ⛽ · 7 s): vier Soldaten mit Maschinenpistolen, schnell und im Nahkampf stark. Briten und Kanada: <b>Sten-Trupp</b>, die USA: <b>Thompson-Trupp</b>, die Wehrmacht: <b>MP40-Trupp</b>. In der 3D-Ansicht halten alle vier die Maschinenpistole mit Stangen-Magazin, und beim Schuss blitzt auch hier das Mündungsfeuer.<!-- V22aw: der MP-Trupp aus dem 3D-Betrachter im Spiel --></li><li><b>Der Buffalo:</b> Die <b>Werkstatt</b> baut ihn (190 🔩 · 70 ⛽ · 12 s): ein Schwimmpanzer mit breiter Wanne, Bug-Keil und Laderampe, in der 3D-Ansicht Stück für Stück das Modell aus dem 3D-Betrachter. <b>Nur der Buffalo schwimmt</b>: als einziges Fahrzeug fährt er über Flüsse und Seen.<!-- V22aw: der Buffalo-Schwimmpanzer aus dem 3D-Betrachter zurueck im Spiel -->
        <li><b>Die Flak-Stellung:</b> Der <b>Pioniertrupp</b> baut sie (140 🔩 · 35 ⛽): Bettung, Sockel und das geneigte Rohr mit Mündungsbremse, in der 3D-Ansicht Stück für Stück das Modell aus dem 3D-Betrachter. Eine Fuß-Truppe rückt ein: 45 % Schutz, 10 % mehr Reichweite und gegen Fahrzeuge doppelt so hart.<!-- V22ax: die Flak-Stellung in der Anleitung erklaert --></li>
        <li><b>Veteran leichter:</b> Der Gegner im Schwierigkeitsgrad <b>Veteran</b> ist jetzt auf 85 % Stärke gesenkt (vorher 100 %): sein Einkommen und sein Schaden sind kleiner, seine Angriffe kommen seltener.<!-- V22ax: die Veteran-Balance in der Anleitung erklaert --></li>
        <li><b>Die Haubitze als Modell:</b> In der 3D-Ansicht steht die <b>Feldhaubitze</b> jetzt Stück für Stück als Modell aus dem 3D-Betrachter: Geschütz mit Schild, Rädern und Holmen, dazu die Bedienungsmannschaft mit Helmen und Tornistern rund um das Rohr.<!-- V22ay: die Haubitze mit Bedienung aus dem Betrachter in der Anleitung --></li>
        <li><b>Der Kommandant als Modell:</b> Der Offizier trägt in der 3D-Ansicht das Monty-Modell aus dem 3D-Betrachter: Baret, Feldstecher vor der Brust, Koppel und Pistole am Gürtel.<!-- V22ay: der Kommandant als Monty-Modell in der Anleitung --></li>
        <li><b>Das Hauptquartier als Modell:</b> Am HQ-Ort steht in der 3D-Ansicht das Modell aus dem 3D-Betrachter: Haus mit Putz-Wänden, Fensterreihen und Dach, Schornstein, Funkmast mit Querstreben, Fahnenmast mit Fahne und zwei Fässern am Giebel. Beim Gegner weht die Fahne in Schwarz-Weiß-Rot.<!-- V22ay: das Hauptquartier-Modell in der Anleitung --></li>
        <li><b>Die Fuß-Soldaten als Modell:</b> Schützen, Panzerabwehr, Sanitäter und Pioniere sind jetzt die echten Soldaten aus dem 3D-Betrachter. Sie gehen mit pendelnden Armen und Beinen, und bei Verlusten gehen außen Männer ab. Der Sanitäter trägt die weiße Armbinde am Arm, der Pionier Spaten, Spitzhacke oder Axt in der Hand.<!-- V22az: die Fuß-Soldaten als Modelle in der Anleitung --></li>
        <li><b>Das MG-Team als Modell:</b> Die beiden Träger unterwegs und die Besatzung im Stand sind echte Soldaten. Das MG selbst bleibt das detaillierte Gerät aus dem Spiel, unterwegs zwischen den Männern und im Stand auf dem Feldgestell.<!-- V22az: das MG-Team als Modelle in der Anleitung --></li>
        <li><b>Der Fahrer als Modell:</b> Im Jeep sitzt ein echter Soldat am Steuer, und auch die Wache auf dem Wachturm ist jetzt ein echter Soldat aus dem 3D-Betrachter.<!-- V22az: Fahrer und Wache als Modelle in der Anleitung --></li>
        <li><b>Die Gebäude als Modell:</b> Nachschubhaus, Kaserne, Werkstatt, Bunker und Wachturm stehen in der 3D-Ansicht als die echten Modelle aus dem 3D-Betrachter: Holzlager mit Fässern, Putzbau mit Ziegeldach und Kamin, Halle mit Anbau und Kran, Stahlbunker mit Kuppel und Schießscharte, Holzturm mit Plattform, Geländer und Spitzdach. Feindliche Gebäude zeichnen sich etwas dunkler.<!-- V22ba: die Bau-Gebäude als Betrachter-Modelle in der Anleitung --></li>
        <li><b>Echte Fahnen:</b> Manche Geraete wie das iPhone zeigen Fahnen-Emojis nur als GB, CA und US. Deshalb sind die Fahnen echte kleine Zeichnungen: Union Jack, Ahorn-Blatt und Sternenbanner.<!-- V22ap: Echte Fahnen in der Anleitung erklaert, das Panzer-Bild ist wieder raus --></li>        <li><b>Artillerie braucht Zielsicht:</b> Die <b>Feldhaubitze</b> feuert sehr weit (300 m), sieht selbst aber nur 2 Felder weit. Feuern kann sie nur auf Ziele, die eigene Truppen sehen. Schick die Infanterie als Vortrupp vor, dann feuert die Artillerie aus der Deckung. Sie folgt Feinden nicht, sondern hält ihre Stellung.</li>
        <li><b>Häufiger Fehler:</b> Die Haubitze schießt nicht? Wähle sie an: Der <b>goldene Ring</b> zeigt, was sie selbst sieht, der <b>blasse Ring</b> ihre Schussweite. Steht das Ziel außerhalb der Sicht, führe eigene Truppen nach, bis sie es sehen.</li>
        <li>Moral und Gelände entscheiden die Gefechte: Wald deckt, Wege und Straßen sorgen für Tempo, Panzer meiden Wald und Hügel.</li>
        <li><b>Erfahrung:</b> Jeder Abschuss macht eine Truppe stärker. Nach 3 Abschüssen wird sie <b>Veteran</b>, dann <b>Sturmtrupp</b>, dann <b>Elite</b>: je Stufe +8 % Schaden. Goldene Winkel zeigen die Stufe.</li>
      </ul>

      <button class="bigbtn" id="btnTaskBack" style="background:linear-gradient(180deg,#9aa3ad,#6a7580);color:#12150f">← ZURÜCK</button>
    </div>
  </div>

  <div id="ovNums" class="ovl hide">
    <div class="card panel">
      <h1>DER KRIEG NACH ZAHLEN</h1>
      <div class="sub">Die Historie des Krieges, Jahr für Jahr in Zahlen.</div>
<ul class="zahlen">
        <li><b>1942 El Alamein:</b> Rund 195.000 Mann der 8. Armee mit 1.029 Panzern gegen rund 116.000 Mann der Panzerarmee Afrika mit etwa 550 Panzern.</li>
        <li><b>1943 Sizilien:</b> Rund 183.000 alliierte Soldaten in der ersten Welle, über 3.000 Schiffe und Boote. Gegen sie: rund 70.000 Deutsche und rund 200.000 Italiener, von denen viele das Kämpfen aufgaben.</li>
        <li><b>1944 Normandie:</b> 156.000 Soldaten am ersten Tag mit fast 7.000 Schiffen und Booten und über 11.000 Flugzeugen. Die Wehrmacht hatte etwa 380.000 Soldaten in der Normandie.</li>
        <!-- V22ae: Scheldemuendung zwischen Normandie und Ardennen nachgetragen -->
        <li><b>1944 Scheldemündung:</b> Vom 2. Oktober bis 8. November 1944 räumt die 1. Kanadische Armee mit britischen und polnischen Verbänden die Schelde-Mündung. Rund 12.900 alliierte Verluste, davon 6.367 Kanadier. Der erste Nachschub-Konvoi läuft erst am 28. November 1944 in Antwerpen ein.</li>
        <li><b>1944/45 Ardennen:</b> Deutschlands letzte Offensive: rund 200.000 Soldaten mit über 400 Panzern gegen zuerst 83.000 US-Soldaten, später über 600.000.</li>
        <li><b>1945 Rhein-Übergang (Plunder und Varsity):</b> Am 23. März 1945 überschreitet die 21st Army Group unter Montgomery bei Wesel, Rees und Xanten den Rhein (Operation Plunder). Am 24. März 1945 folgen am gleichen Tag über 16.000 Fallschirmjäger der 6th Airborne und der 17th US Airborne aus der Luft: Operation Varsity, die größte Luftlandeoperation eines einzelnen Tages.<!-- V22ax: Plunder und Varsity in der Zeitleiste nachgetragen --></li>
        <li><b>1945 Rhein:</b> Die Brücke von Remagen wird am 7. März 1945 erobert. Im Ruhrkessel gehen im April 325.000 Soldaten in Gefangenschaft.</li>
        <li><b>1945 Berlin:</b> Rund 2,3 Millionen sowjetische Soldaten mit über 6.000 Panzern nehmen die Stadt bis zum 2. Mai 1945. Etwa 766.000 Verteidiger, darunter Volkssturm, stehen gegen sie.</li>
      </ul>

      <button class="bigbtn" id="btnNumsBack" style="background:linear-gradient(180deg,#9aa3ad,#6a7580);color:#12150f">← ZURÜCK</button>
    </div>
  </div>

  <div id="scrMapGen" class="ovl hide">
    <div class="card panel">
      <h1>KRIEGSKUNST 1944</h1>
      <div class="sub">Stelle dein Spielfeld ein und beginne dann die Einzelschlacht.</div>
      <h2>KARTEN-GENERATOR</h2>
      <div class="chips" id="mapChips"></div>
      <div class="lbl" id="mapName" style="margin:0 0 8px 0"></div>
      <button class="btn" id="btnMap" style="width:100%;margin-bottom:10px">KARTE WÜRFELN (TYP, NR. UND RICHTUNG NEU)</button>
      <h2>ANGRIFFSRICHTUNG</h2>
      <div class="chips" id="dirChips"></div>
      <h2>SPIEL STARTEN</h2>
      <button class="bigbtn" id="btnGenStart">⚔ SCHLACHT BEGINNEN</button>
      <button class="bigbtn" id="btnGenBack" style="margin-top:10px;background:linear-gradient(180deg,#9aa3ad,#6a7580);color:#12150f">← ZURÜCK ZUM HAUPTMENÜ</button>
    </div>
  </div>

  <div id="ovEnd" class="ovl hide">
    <div class="card panel">
      <h1 id="endTitle">SIEG</h1>
      <div class="sub" id="endSub"></div>
      <div id="stats"></div>
      <button class="bigbtn" id="btnCarBack" style="display:none">ZUR KARTE</button>
      <button class="bigbtn" id="btnAgain">Neuer Feldzug</button>
      <button class="bigbtn" id="btnMenu" style="margin-top:10px;background:linear-gradient(180deg,#9aa3ad,#6a7580);color:#12150f">Hauptmenü</button>
    </div>
  </div>

  <div id="scrCareer" class="ovl hide">
    <div class="card panel" style="max-width:1020px">
      <h1 id="carTitle">KARRIERE</h1>
      <div class="sub" id="carSub">Runde 1</div>
      <canvas id="carCv" width="704" height="512"></canvas>
      <div id="carZoomBtns"><button id="carZout">− Kleiner</button><button id="carZin">+ Größer</button></div>
      <div class="sub" id="carInfo">Division antippen, dann ein Nachbarfeld antippen (gerade oder schräg): leer bedeutet Vormarsch, deutsche Division bedeutet Gefecht. Ein Zug pro Division und Runde. Die Züge der Wehrmacht laufen sichtbar über die Karte: Jede deutsche Division marschiert dir live vor Augen. Mit zwei Fingern zoomen, mit einem Finger ziehen verschiebt die Karte.</div>
      <button class="bigbtn" id="carEnd">RUNDE BEENDEN: WEHRMACHT ZIEHT</button>
      <div id="carMore">
        <button class="bigbtn" id="carNew">FELDZUG NEU STARTEN</button>
        <button class="bigbtn" id="carHard">⚡ SCHWERE VARIANTE</button>
        <button class="bigbtn" id="carMenu">HAUPTMENÜ</button>
      </div>
    </div>
  </div>

  <div id="scrTheater" class="ovl hide">
    <div class="card panel" style="max-width:1020px">
      <h1>KARRIERE 1942 – 1945</h1>
      <div class="sub">Sieben Kriegsschauplätze, von der Wüste bis nach Berlin. Jeder Feldzug wird getrennt gespeichert und kann später fortgesetzt werden.</div>
      <div id="theaterRow"></div>
      <button class="bigbtn" id="btnTheaterBack" style="background:linear-gradient(180deg,#9aa3ad,#6a7580);color:#12150f">ZURÜCK INS HAUPTMENÜ</button>
    </div>
  </div>

  <div id="ovHelp" class="ovl hide">
    <div class="card panel">
      <h1>ANLEITUNG</h1>
      <div class="sub">Kriegskunst 1944</div>
      <h2>STEUERUNG</h2>
        <!-- V22ar: Rechtsklick legt die Auswahl ab, die Start-Gebaeude stehen mit Abstand, Kaserne und Werkstatt tragen einen Bau-Hinweis -->
        <!-- V22as: Gebaeude im echten Wuchs mit Abstand, ✕ LOS am Handy, goldene Markierung fuer Bau-Gebaeude, echte Armee-Fahnen in 3D -->
        <!-- V22at: der Panzer aus dem 3D-Betrachter als Werkstatt-Fahrzeug, die Dorf-Haeuser im selben Wuchs wie die Baracken -->
        <!-- V22au: die Panzer-Kette sichtbar mit laufenden Gliedern, der Turm dreht sich auf das Ziel, Mündungsfeuer bei jedem Schuss -->
        <!-- V22av: der Panzer als echtes Betrachter-Modell im Spiel, die Start-Gebäude weit vom Hauptquartier weg, das Mündungsfeuer größer und länger, der 3D-Betrachter als eigene Seite -->
        <!-- V22aw: alle Einheiten des 3D-Betrachters im Spiel: der MP-Trupp in der Kaserne, der Buffalo-Schwimmpanzer in der Werkstatt -->
        <!-- V22ax: die Flak-Stellung aus dem Betrachter dazu, Plunder und Varsity in der Zeitleiste, Veteran leichter -->
        <!-- V22ay: Haubitze mit Bedienung, Kommandant Monty und das Hauptquartier als echte Betrachter-Modelle im Spiel -->
        <!-- V22az: alle Fuß-Einheiten, die MG-Besatzung, der Jeep-Fahrer und die Wache als echte Betrachter-Soldaten im Spiel -->
        <!-- V22ba: Nachschubhaus, Kaserne, Werkstatt, Bunker und Wachturm als echte Betrachter-Modelle im Spiel -->
      <ul>
        <li><b>Truppe wählen:</b> antippen. Am Computer: Shift-Klick fügt hinzu, Ziehen wählt mehrere, Taste A wählt alles.</li>
        <li><b>Befehl geben:</b> Ziel antippen. Auf den Feind tippen = angreifen.</li>
        <li><b>Auswahl loslassen:</b> die gewählte Truppe noch mal antippen oder <b>ESC</b>. Am Computer zusätzlich: <b>rechte Maustaste</b> drücken, dann ist die Auswahl sofort frei. Auf dem Handy: Knopf <b>✕ LOS</b> unten, er erscheint nur, solange eine Truppe gewählt ist.</li>
        <li><b>Kamera:</b> ein Finger ziehen (bzw. Pfeiltasten), <b>zwei Finger: Zoom</b>, jetzt bis <b>240 %</b> ran. Am Computer: Mausrad, Tasten + / − oder die Knöpfe rechts. Der Zoom hält die Karte immer im Bild. Minimap antippen = Ansprung.</li>
        <li>Leertaste = Pause.</li>
        <li><b>🔊 Ton:</b> Der Knopf oben schaltet alle Klänge an oder aus. Es gibt Schüsse, Kanonen, Explosionen, den Marsch der Wehrmacht und eine Melodie bei Sieg oder Niederlage. Am iPad startet der Ton mit der ersten Finger-Berührung. Hörst du nichts? Prüfe den Stumm-Modus (Kontrollzentrum) und die Lautstärke des iPads: Ist der iPad stumm, bleibt auch das Spiel stumm.</li>
        <li><b>Leisten:</b> Die <b>Spielübersicht oben</b> kannst du mit ihrem <b>▾-Knopf</b> verkleinern (sinnvoll, wenn du oben im Norden startest und mehr Karte sehen willst). Mit dem kleinen <b>▲-Knopf</b> rechts oben holst du sie zurück. Die untere Leiste wird über ihren eigenen <b>▾-Knopf</b> schlank.</li>
      </ul>
      <h2>NACHSCHUB</h2>
      <ul>
        <li><b>🔩 Munition</b> und <b>⛽ Treibstoff</b> wachsen langsam von selbst: 2 🔩 + 0,5 ⛽ pro Sekunde, je eigenem Ort +3,5 🔩 und +1,0 ⛽.</li>
        <li>Knopf <b>BAU</b> unten: Das Hauptquartier baut <b>Gebäude</b> auf freiem Platz nahe eigener Truppen oder Orte (220 m): <b>Nachschubhaus</b> (120🔩/40⛽, liefert +2,0 🔩 und +0,7 ⛽ pro Sekunde), <b>Kaserne</b> (150🔩/50⛽, baut Einheiten), <b>Werkstatt</b> (100🔩/30⛽, baut und repariert Fahrzeuge). Das Fenster schließt sich, sobald du die Karte antippst (oder ✕).</li>
<li><b>Gebäude antippen</b> (ohne ausgewählte Truppe): Die <b>Kaserne</b> baut Schützen (100🔩/10⛽), MP-Trupps (120🔩/10⛽), MG (150🔩/15⛽), Panzerabwehr (130🔩/25⛽), Sanitäter (120🔩/15⛽), Pioniertrupp (110🔩/15⛽). Die <b>Werkstatt</b> baut Jeep (160🔩/20⛽), Spähwagen (140🔩/40⛽), Haubitze (210🔩/30⛽, weitreichendes Feuer, langsam) und Panzer (260🔩/120⛽, rollt auf Ketten, harte Kanone gegen Fahrzeuge) und Buffalo (190🔩/70⛽, Schwimmpanzer, fährt als einziges übers Wasser) und repariert eigene Fahrzeuge im Umkreis 110 m (8 HP pro Sekunde). Antippen der Bauzeile bricht ab und erstattet die Kosten. Über deiner Kaserne und Werkstatt leuchtet ein gelber Hinweis: <b>Antippen: Truppen bauen</b> bzw. <b>Antippen: Fahrzeuge bauen</b>. Sobald du ein Bau-Gebäude antippst, leuchtet ein goldener Ring um es: sein Menü ist offen, ✕ oder die Karte schließt es.</li>
<li><b>Pioniertrupp</b> (in der Kaserne): wähle ihn an und stelle damit <b>Bunker</b> (120🔩/40⛽, 50 % Schutz), <b>Wachturm</b> (90🔩/25⛽) oder <b>Flak-Stellung</b> (140🔩/35⛽) in Auftrag. Er läuft erst zur Baustelle (🔨) und errichtet das Bauwerk, sobald er höchstens 2 Felder davon entfernt steht. Auf den Wachturm kann eine Fuß-Truppe: sie sieht und schießt 35 % weiter und hat 40 % Schutz. Auf die Flak-Stellung passt ebenfalls nur eine Fuß-Truppe: sie schießt 10 % weiter und trifft Fahrzeuge doppelt so hart.<!-- V22ax: die Flak-Stellung beim Pionier in der Anleitung --></li>
        <li>Eroberte Orte bringen einmalig <b>150 🔩 und 40 ⛽ Beute</b>.</li>
        <li>Für den Truppenbau brauchst du eine eigene <b>Kaserne</b> (Einheiten) und eine <b>Werkstatt</b> (Fahrzeuge). Am Anfang stehen die drei Gebäude weit vom Hauptquartier weg und gut verteilt: die Werkstatt im Süd-Westen, die Kaserne im Nord-Osten, das Nachschubhaus im Süd-Osten. So behältst du um das Hauptquartier den Überblick. Die Wehrmacht baut weiterhin in ihrem Hauptquartier (nur sichtbar, wenn du es erkundet hast).</li>
        <li>Die Gebäude stehen in <b>echtem Wuchs</b> wie ihre Vorbilder: die Baracken-Kaserne rund 6 auf 24 Meter, die Werkstatt-Halle rund 15 auf 30 Meter, das Nachschubhaus wie eine Baracke. Sie sind jetzt deutlich größer als Soldaten und Fahrzeuge, in der flachen Karte und in der 3D-Ansicht. Auch die <b>Dorf-Häuser</b> wachsen mit: rund 9 auf 5 Meter, so groß wie die Baracken daneben. Beim Bauen gilt: mindestens <b>130 m Abstand</b> zwischen den Gebäuden.</li>
        <li>In der <b>3D-Ansicht</b> weht an jedem Ort die <b>echte Fahne der Armee</b>: Union Jack bei den Briten, Ahorn-Blatt bei Kanada, Sternenbanner bei den USA, Schwarz-Weiß-Rot bei der Wehrmacht.</li>
        <li>Gehst du aller Truppen UND des Brückenkopfs verlustig, ist der Feldzug verloren.</li>
        <li><b>Wetter:</b> Jedes Gefecht hat ein eigenes Wetter: klar, Dämmerung, bedeckt, Herbstlicht, Regen oder Nacht. Bei Regen siehst du Striche fallen. Bei Nacht liegt ein dunkler Schleier auf dem Feld, und in den Orten leuchten warme Fenster. Bei <b>Regen und Nacht sehen alle Truppen ein Feld weniger</b>.</li>
      </ul>
      <h2>KARRIERE: FÜNF KRIEGSSCHAUPLÄTZE</h2>
      <ul>
        <li>Im Hauptmenü <b>KARRIERE</b> wählen: sieben Strategie-Karten von 1942 bis 1945 (El Alamein, Sizilien, Normandie, Schelde, Ardennen, Rhein, Berlin) mit eigenen und deutschen Divisionen. Jeder Feldzug wird getrennt gespeichert.</li>
        <li><b>Jeder Schauplatz sieht passend aus:</b> El Alamein und Sizilien sind Wüste (Sand und Dünen, auch im Gefecht), die Ardennen liegen im Winter (Schnee und dunkle Tannen): <b>zugefrorene Seen</b> mit Rissen im Eis, verschneite Tannen, <b>Blockhütten</b> mit warm erleuchteten Fenstern, <b>Lagerfeuer</b> mit Funken und Rauch, Brücken mit Schneekappe und Eiszapfen. Normandie und Rhein sind grünes Feld- und Flussland.</li>
        <li><b>Strategie-Karte zoomen:</b> zwei Finger kneifen = Zoom (bis dreifach), ein Finger ziehen = verschieben. Hebst du beim Kneifen einen Finger ab, schiebt der andere sofort weiter. Am Computer: Knöpfe <b>− / +</b> unter der Karte. Tippen wählt weiterhin die Division.</li>
        <li><b>Antippen</b> wählt eine eigene Division. Nachbarfeld antippen, gerade oder schräg: leer = Vormarsch, deutsche Division = Gefecht auf der Gefechtskarte. Ein Zug pro Division und Runde. Nach RUNDE BEENDEN siehst du die Züge der Wehrmacht live: Jede deutsche Division marschiert sichtbar über die Karte, erst danach beginnen die Gefechte.</li>
        <li>Der <b>Sieger</b> hält das Feld, die unterlegene Division ist zerstört. Die Stärke (Prozent) zeigt nach dem Gefecht die Verluste.</li>
        <li><b>Runde beenden:</b> Die Wehrmacht zieht und greift eigene Divisionen an. Dabei verteidigst du im Gefecht. Danach erholen sich alle Divisionen um 10 Stärke.</li>
        <li><b>Verstärkung:</b> Regelmäßig landet eine neue eigene Division an einem freien Strand. In der Normandie trifft der Nachschub alle <b>2 Runden</b> ein, die Wehrmacht dort nur alle <b>3 Runden</b>. So wächst die Landung gegen die deutsche Überzahl.</li>
        <li><b>Feldzug-Ereignisse:</b> Manche Runden bringen ein Ereignis: <b>Nachschub</b> (+5 Stärke für alle eigenen Divisionen), <b>Sanitäts-Team</b> (+8 Stärke), <b>Partisanen</b> (eine Wehrmacht-Division verliert 10 Stärke) oder ein <b>Regenfront/Störschlag</b>, der das nächste Gefecht ins Regen- oder Nacht-Wetter verlegt. Die Meldung steht im Karten-Text.</li>
        <li>In der <b>Normandie</b> sind die 82. und 101. US-Luftlande sowie die 6. Britische Luftlande bereits im Hinterland gesprungen, die 6. Britische östlich der Orne. Flüsse laufen <b>durchgehend</b> von der Küste bis zur Karte und sind nur über Brücken-Städte zu überqueren (Orne über Caen, Our über Diekirch, Rhein über Remagen). Ziel: <b>alle Städte</b> des Schauplatzes nehmen. Verloren ist die Karriere, wenn alle eigenen Divisionen zerstört sind.</li>
        <li>Gefecht abbrechen (Hauptmenü): die eigene angreifende Division zieht sich zurück und verliert 15 Stärke.</li>
        <li>Der Karriere-Feldzug <b>wird gespeichert</b> und kann fortgesetzt werden.</li>
        <li><b>Divisionen wachsen:</b> Jedes gewonnene Gefecht gibt der Division +5 Stärke und einen goldenen Stern auf der Strategie-Karte. Ihre Truppen starten im nächsten Gefecht eine Erfahrungs-Stufe besser (1 Stern = Veteran, 2 = Sturmtrupp, 3 = Elite).</li>
      </ul>
      <h2>ERFAHRUNG UND UNIFORMEN</h2>
      <ul>
        <li><b>Abschüsse bringen Erfahrung:</b> Pro vernichtetem Feind zählt die Truppe einen Abschuss. Bei 3 Abschüssen wird sie <b>Veteran</b>, bei 6 <b>Sturmtrupp</b>, bei 9 <b>Elite</b>. Je Stufe +8 % Schaden. Goldene Winkel unter der Truppe zeigen die Stufe.</li>
        <li><b>Armee-Farben:</b> Briten kämpfen in Wüstenbraun (passt zu Alamein), Kanadier in Graugrün, US-Soldaten in Olivgrün. Die Wehrmacht trägt dunkles Feldgrau mit Tarnflecken: so siehst du auf den ersten Blick, wer wer ist.</li>
        <li><b>Waffenfarben je Gattung:</b> Kragenspiegel und Helme zeigen die Truppengattung: MG (dunkelblau), Panzerabwehr (braun), Haubitze (blaugrau), Kommandant (gold).</li>
        <li><b>Echte Modellnamen je Armee:</b> Im Auswahlfenster und im Bau-Menü stehen die echten Modelle: Briten haben <b>Vickers-MG</b> und <b>PIAT</b>, Kanadier ebenfalls, die USA <b>Browning-MG</b> und <b>Bazooka</b>. Die Wehrmacht hat <b>MG 42</b> und <b>Panzerschreck</b>.</li>
        <li><b>Kleine Lebensanzeige:</b> Die Lebens- und Moral-Leiste über den Truppen ist jetzt schmal und stempelt nicht mehr die Sicht auf die Truppen.</li>
        <li><b>Karriere-Divisionen wachsen:</b> Jeder Gefechtssieg gibt +5 Stärke und einen Stern, und ihre Truppen starten im nächsten Gefecht eine Erfahrungs-Stufe besser (1 Stern = Veteran, 2 = Sturmtrupp, 3 = Elite).</li>
        <li><b>Sterne und Bonus-Ziele:</b> Jedes Gefecht wird mit <b>1 bis 3 Sternen</b> bewertet: 1 Stern für den Sieg, 2 Sterne, wenn du höchstens ein Viertel deiner Trupps verlierst, 3 Sterne ohne Fahrzeug-Verlust und in unter 10 Minuten. Dazu stellt jedes Gefecht <b>3 Bonus-Ziele</b> (zum Beispiel kein Fahrzeug verloren, keine Truppe flieht, Sieg unter 10 Minuten oder Karte zu 40 % aufklären). In der Karriere gibt jedes erfüllte Bonus-Ziel <b>+2 extra Stärke</b> für die Division. In der Einzelschlacht merkt sich das Spiel deine <b>Bestleistung</b> je Kartentyp, sie steht beim Kartennamen im Karten-Generator.</li>
        <li><b>Belohnungen auf der Karriere-Karte:</b> Das <b>Feldzug-Ziel</b> steht oben: Alle Städte des Schauplatzes in alliierter Hand. Jede <b>eroberte Stadt</b> gibt der erobernden Division sofort <b>+5 Stärke</b>. Gewinnst du den Feldzug, gibt es eine <b>Beförderung</b>. Der Rang steigt mit jedem gewonnenen Feldzug, Wiederholungen zählen mit, Einzelschlachten nicht: <b>Hauptmann nach 2 Siegen</b>, <b>Major nach 4</b>, <b>Oberstleutnant nach 7</b>, <b>Oberst nach 11</b>, <b>Brigadegeneral nach 16</b>. Die <b>Einzelschlacht</b> hat zusätzlich einen eigenen <b>Einsatz-Rang</b> (getrennt vom Karriere-Rang und mit Deckel unter dem Karriere-Höchstrang): <b>Hauptmann nach 5 Siegen</b>, <b>Major nach 12</b>, <b>Oberstleutnant nach 20</b>. Er steht am Knopf EINZELSCHLACHT BEGINNEN und in der Einsatz-Tabelle. Sechs Orden sind zusätzlich drin: <b>⚡ Blitz-Orden</b> (Sieg in höchstens 12 Runden), <b>🛡 Ehren-Orden</b> (keine eigene Division verloren), <b>🔥 Sturm-Orden</b> (3 Städte in einer Runde erobert), <b>🧹 Säuberungs-Orden</b> (am Ende keine Wehrmacht-Division übrig), <b>⏱ Härte-Orden</b> (schwere Variante mit Zeitlimit gewonnen, Knopf ⚡ SCHWERE VARIANTE startet den Feldzug neu, der Sieg muss bis Runde 15 gelingen) und <b>🎖 Wiederholungs-Orden</b> (derselbe Schauplatz zum zweiten Mal gewonnen). Errungene Orden bleiben für immer bei den Kriegsschauplätzen stehen, auch über neue Feldzüge hinweg.</li>
      </ul>
      <h2>MEHRERE TRUPPEN WÄHLEN</h2>
      <ul>
        <li><b>Ohne Knopf:</b> Finger auf freie Karte legen und ruhig halten. Nach einem kurzen Moment erscheint ein gestrichelter Ring. Jetzt ziehen: Der Rahmen wählt alle Truppen darin.</li>
        <li>Kurzes Ziehen (ohne Halten) bewegt die Karte. Mit zwei Fingern zoomen und schieben wie gewohnt.</li>
        <li><b>GRUPPE-Knopf</b> (unten): Dauer-Ein. Ziehen wählt, Antippen fügt hinzu oder entfernt.</li>
        <li>Weitere Truppen antippen fügt sie hinzu. In der Gruppe das <b>Ziel antippen</b>: Die gewählten Truppen marschieren sofort los, der Auswahl-Modus endet von selbst. Noch mal GRUPPE (oder ESC) beendet die Auswahl auch ohne Befehl.</li>
        <li>Danach Ziel antippen = Marschbefehl, Feind antippen = Angriff.</li>
        <li>Mit Maus: Rahmen aufziehen oder mit Umschalt-Taste + Klick mehrere wählen.</li>
      </ul>
      <h2>SICHTNEBEL</h2>
      <ul>
        <li>Nur um deine Truppen herum siehst du klar. Erkundetes bleibt als Erinnerung, Unerforschtes bleibt dunkel.</li>
        <li>Feind-Truppen und -Bunker siehst du nur, wenn eine deiner Einheiten sie sieht. Auf der Minimap dasselbe.</li>
      </ul>
      <h2>OFFIZIER</h2>
      <ul>
        <li>Im Hauptmenü gibst du dem Offizier einen eigenen Namen. Er kämpft als Kommandant mit.</li>
        <li>Nahe Truppen (230 m) kämpfen +20 % stärker; nach der Flucht sammeln sie sich bei ihm.</li>
      </ul>
      <h2>BUNKER & VERSCHANZEN</h2>
      <ul>
        <li>Bunker errichtest du nahe eigener Truppen oder eigener Orte (bis 220 m), nicht im Fluss oder Wald.</li>
        <li>Die <b>Werkstatt</b> (100 🔩, 30 ⛽) steht wie ein Bunker am Rand deiner Stellung. Sie repariert <b>Fahrzeuge</b>: Jeep, Spähwagen und Haubitzen im Umkreis 110 m bekommen 8 Kraftpunkte pro Sekunde zurück, ein Schraubenschlüssel-Schild zeigt den Ort.</li>
        <li><b>Bunker besetzen:</b> Truppe anwählen und den eigenen Bunker antippen. Nur eine Truppe passt hinein. Sie feuert daraus und steckt <b>50 % weniger Schaden</b> ein, verfolgt aber niemanden. Ein Marsch- oder Flucht-Befehl holt sie heraus.</li>
        <li>Truppen neben einem Bunker (110 m) oder in einem eigenen Ort (80 m) graben sich nach 3,5 s Ruhe ein: <b>35 % weniger Schaden</b>.</li>
        <li>Beim Marsch gibt sich die Deckung auf. Bewegung/Angriff hebt das Eingraben wieder auf.</li>
      </ul>
      <h2>KARTE WÜRFELN</h2>
      <ul>
        <li>Im Hauptmenü erzeugt <b>NEUE KARTE WÜRFELN</b> einen neuen Kartentyp mit neuer Zufallskarte: elf Kartentypen vom Flussland bis zum Winterland, siehe Neue Landschaften.</li>
        <li>Flüsse und Brücken bleiben immer. Die Prüfroutine garantiert: Jeder Ort ist zu Fuß und mit Panzern erreichbar, sonst wird neu gewürfelt.</li>
      </ul>
      <h2>FLÜSSE</h2>
      <ul>
        <li>Keine Truppe geht über Wasser, alle Überquerungen laufen über <b>Brücken</b>. Gibt es keinen Weg dorthin, bleibt die Truppe stehen.</li>
      </ul>
      <h2>GELÄNDE</h2>
      <ul>
        <li><b>Wald:</b> bremst, +25% Deckung, für Panzer unpassierbar. <b>Hügel:</b> +35% Deckung, bremsen alle Truppen. Panzer und Fahrzeuge können jetzt ebenfalls auf Hügel hinauffahren.</li>
        <li><b>Weg/Straße:</b> +35% Tempo. <b>Fluss:</b> nur über Brücken. Panzerabwehr ist stark gegen Panzer.</li>
      </ul>
      <h2>MORAL</h2>
      <ul>
        <li>Moral sinkt durch Verluste und Übermacht. Unter 12% bricht die Truppe und flieht zum eigenen Rand.</li>
        <li>Nahe beim <b>Kommandanten</b> sammelt sich Geflüchtete wieder. Fällt er, gibt es kein Sammeln mehr.</li>
      </ul>
      <h2>AUFBAU</h2>
      <ul>
        <li>Du startest mit einem kleinen Brueckenkopf: Kommandant, zwei Schuetzentrupps, ein MG und eine Panzerabwehr.</li>
        <li>Die Kaserne baut Schuetzen, MG, Panzerabwehr und Sanitaeter. Die Werkstatt baut Panzer, Artillerie und Transporter.</li>
        <li>Die Wehrmacht baut ebenfalls nach: Neue Verbaende ruecken aus ihrem Hauptquartier aus und greifen deine Orte an.</li>
        <li>Eroberte Orte bringen einmalig Beute und staendig Munition und Treibstoff. Wer zuerst erobert, haelt den Ort.</li>
      </ul>
      <h2>ORTE EROBERN</h2>
      <ul>
        <li>Halte eine Truppe im Ort, bis der Eroberungsring voll ist (kein Verteidiger in der Nähe).</li>
        <li>Klappt die Eroberung nicht: Steht ein Feind zu nahe an der Stadtmitte, stockt der Ring. Besiege oder vertreibe ihn. Deine Truppe muss außerdem ganz bis zur Stadtmitte vorrücken. Das Spiel sagt dir im Meldungs-Log, was gerade im Weg steht.</li>
        <li>Nach der Eroberung weht die Fahne deiner Armee über dem Ort: Union Jack (Briten), Kanada-Flagge oder US-Flagge. In der 3D-Ansicht steht sie als echte Fahne mit Mast am Ort.</li>
        <li>Verstärkung kommt für jeden eroberten Ort. Verlierst du den Ort wieder, holt sich die Wehrmacht alles zurück.</li>
      </ul>
      <h2>3D-ANSICHT</h2>
      <ul>
        <li>Jedes Gefecht startet direkt in der echten 3D-Landschaft: Haeuser, Baeume und Bruecken stehen als Koerper im Feld. Mit zwei Fingern zoomst du ganz nah heran, mit einem Finger schiebst du die Karte.</li>
        <li>Der Knopf <b>2D</b> oben in der Leiste (direkt neben dem Ton-Knopf) wechselt auf die flache Karten-Ansicht. Der Knopf leuchtet, solange die 3D-Ansicht laeuft, und zeigt dann 2D. Tippe ihn an, um zu wechseln. Auf der Feldzug-Karte bleibt die Ansicht immer 2D.</li>
      </ul>
      <div class="sub" style="margin-top:8px;margin-bottom:10px;font-size:11px">Spiel-Stand: V22ba · 7. Dezember 2026</div>
      <button class="bigbtn" id="btnHelpClose">Weiter kämpfen</button>
    </div>
  </div>
</div>
<script>
var ERRN=0;
function errShowTxt(t){ var b=document.getElementById('err'); b.style.display='block'; b.textContent='Fehler: '+t; }
function errShow(err){ if(ERRN) return; ERRN=1; var t=(err&&err.message)?String(err.message):String(err); if(err&&err.stack){ var z=String(err.stack).split('\n'); if(z[1]) t+=' | '+z[1].trim().slice(0,90); } errShowTxt(t); }
window.addEventListener('error',function(e){ if(!ERRN) errShowTxt((e.message||e.type)+(e.filename?(' @ '+String(e.filename).split('/').pop()+':'+e.lineno):'')); });
window.addEventListener('unhandledrejection',function(e){ if(!ERRN) errShowTxt('Versprechen: '+((e.reason&&e.reason.message)?e.reason.message:String(e.reason))); });

</script>
<script>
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
  smg:{key:'smg', name:'MP-Trupp',       pl:4, hp:125, dmg:12, rg:34,  sp:52, cd:0.8, rng:false, sight:6}, // V22aw: der MP-Trupp aus dem 3D-Betrachter: vier Soldaten mit Maschinenpistolen, schnell und im Nahkampf stark
  mg:{key:'mg',  name:'MG-Team',       pl:3, hp:72,  dmg:9,  rg:160, sp:42, cd:2.2, rng:true, sight:6},
  at:{key:'at',  name:'Panzerabwehr',  pl:2, hp:90,  dmg:34, rg:60,  sp:38, cd:2.4, rng:true, vsVeh:2.2, sight:5},
  // V22aq: die drei alten Panzer-Arten sind geloescht; V22at: der eine Panzer kehrt als Werkstatt-Fahrzeug zurueck
  jeep:{key:'jeep',name:'Jeep',        pl:1, hp:110, dmg:0,  rg:0,   sp:62, cd:2.0, rng:false, veh:true, noAggro:true, sight:8}, // V22al: der geländegängige Aufklärer aus dem 3D-Betrachter, unbewaffnet, am schnellsten und mit dem weitesten Blick
  car:{key:'car',  name:'Spähwagen',   pl:1, hp:150, dmg:12, rg:110, sp:48, cd:1.8, rng:true, veh:true, vsVeh:0.5, sight:8}, // V22al: der gepanzerte Späher mit kleinem Drehturm, nach dem Vorbild M8 Greyhound, Daimler und Fox
  art:{key:'art', name:'Feldhaubitze',  pl:4, hp:100, dmg:48, rg:300, sp:18, cd:5.0, rng:true, vsVeh:1.4, sight:2, hold:true},
  medi:{key:'medi', name:'Sanitätertrupp', pl:3, hp:95, dmg:4, rg:34, sp:50, cd:1.6, rng:false, heal:9, healR:100, noAggro:true, sight:6},
  pionier:{key:'pionier', name:'Pioniertrupp', pl:4, hp:150, dmg:10, rg:42, sp:46, cd:1.3, rng:false, pio:true, sight:6},
  cmd:{key:'cmd', name:'Kommandant',    pl:1, hp:150, dmg:12, rg:38,  sp:50, cd:1.2, rng:false, aura:170, rally:260, vsVeh:0.35, sight:7},
  tank:{key:'tank', name:'Panzer',      pl:1, hp:260, dmg:36, rg:150, sp:30, cd:2.0, rng:true, veh:true, vsVeh:1.6, sight:5}, // V22av: der Cromwell aus dem 3D-Betrachter, jetzt als echtes Modell mit 77 Bauteilen im Spiel, als Fahrzeug der Werkstatt
  lvt:{key:'lvt', name:'Buffalo-LVT', pl:1, hp:240, dmg:15, rg:58, sp:40, cd:2.2, rng:true, veh:true, swim:true, sight:5} // V22aw: der Schwimmpanzer aus dem 3D-Betrachter kehrt zurueck, als Fahrzeug der Werkstatt, als einziger faehrt er uebers Wasser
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
const STIL22AN=' width="30" height="20" style="display:inline-block;vertical-align:-4px;border-radius:3px;box-shadow:0 1px 3px rgba(0,0,0,0.35)"';
function flagSvg22an(key){ // V22an: echt gezeichnete Fahnen statt Flaggen-Emojis, denn manche Geraete (iPhone) zeigen Emojis von Laender-Fahnen nur als GB/CA/US-Buchstaben
  if(key==='british'){ // der Union Jack: blaues Tuch, weisse und rote Diagonalen, Kreuz darueber
    return '<svg viewBox="0 0 30 20"'+STIL22AN+' aria-label="Union Jack"><rect width="30" height="20" fill="#31456e"/><path d="M0 0 L30 20 M30 0 L0 20" stroke="#f2f2ec" stroke-width="4"/><path d="M0 0 L30 20 M30 0 L0 20" stroke="#c23a2e" stroke-width="1.6"/><path d="M15 0 V20 M0 10 H30" stroke="#f2f2ec" stroke-width="6.4"/><path d="M15 0 V20 M0 10 H30" stroke="#c23a2e" stroke-width="3.2"/></svg>';
  }
  if(key==='canada'){ // die kanadische Fahne: rot-weiss-rot mit dem roten Ahorn-Blatt
    return '<svg viewBox="0 0 30 20"'+STIL22AN+' aria-label="Kanada"><rect width="30" height="20" fill="#f2f2ec"/><rect width="7.5" height="20" fill="#c23a2e"/><rect x="22.5" y="0" width="7.5" height="20" fill="#c23a2e"/><path d="M15 2.4 L15.8 4.6 L17.8 3.9 L17.1 6.1 L19.4 6.4 L17.6 7.9 L19.1 9.7 L16.7 9.5 L16.8 12 L15 10.7 L13.2 12 L13.3 9.5 L10.9 9.7 L12.4 7.9 L10.6 6.4 L12.9 6.1 L12.2 3.9 L14.2 4.6 Z" fill="#c23a2e"/></svg>';
  }
  if(key==='usa'){ // das US-Sternenbanner: Streifen, blauer Kanton, weisse Sterne als Punkte
    let h22an='<svg viewBox="0 0 30 20"'+STIL22AN+' aria-label="USA"><rect width="30" height="20" fill="#f2f2ec"/>';
    for(let i22an=0;i22an<7;i22an+=2){ h22an+='<rect y="'+(i22an*20/7).toFixed(2)+'" width="30" height="'+(20/7).toFixed(2)+'" fill="#c23a2e"/>'; }
    h22an+='<rect width="14" height="10.8" fill="#33507e"/>';
    for(let r22an=0;r22an<3;r22an++){ for(let k22an=0;k22an<4;k22an++){ h22an+='<circle cx="'+(3.2+k22an*2.6).toFixed(1)+'" cy="'+(2.4+r22an*3).toFixed(1)+'" r="0.9" fill="#f2f2ec"/>'; } }
    return h22an+'</svg>';
  }
  return (FACTIONS[key]&&FACTIONS[key].flag)||'';
}

const DIFFS={rekrut:0.6, veteran:0.85, elite:1.4}; // V22ax: Veteran bekommt 85 % Gegner-Staerke, der Sprung von Rekrut ist sanfter
const STATE_NAMES={ready:'Bereit', march:'Unterwegs', fight:'Kaempft', flee:'Flieht', dead:'Aufgerieben'};
const RANK_NAMES=['Frisch', 'Veteran', 'Sturmtrupp', 'Elite']; // Stufe 0 bis 3
const CAPTURE_R=80, CONTEST_R=220, CAP_RATE=100/6; // V22a: Hinweis-Reichweite vergroessert, der Chip erscheint frueher
const FOG_R=6; // Sichtweite in Kacheln
// Nachschub: Kosten (Munition/Treibstoff) und Bauzeit neuer Truppen
const PROD={
  inf: {mun:100, fuel:10,  t:6},
  smg: {mun:120, fuel:10,  t:7}, // V22aw: der MP-Trupp kostet kaum Treibstoff
  mg:  {mun:150, fuel:15,  t:8},
  at:  {mun:130, fuel:25,  t:9},
  art: {mun:210, fuel:30,  t:14},
  jeep: {mun:160, fuel:20,  t:5}, // V22al: Handbuch: 160 Munition, 20 Treibstoff, 5 Sekunden
  car:  {mun:140, fuel:40,  t:8}, // V22al: Handbuch: 140 Munition, 40 Treibstoff, 8 Sekunden
  tank: {mun:260, fuel:120, t:16}, // V22at: der Panzer kostet viel Treibstoff und dauert am laengsten von allen Fahrzeugen
  lvt:  {mun:190, fuel:70,  t:12}, // V22aw: der Buffalo aus dem 3D-Betrachter zurueck im Spiel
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
