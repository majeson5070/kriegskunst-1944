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
      <div class="sub" style="margin-top:8px;margin-bottom:0;font-size:11px">Spiel-Stand: V22be · 7. Dezember 2026</div>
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
        <li><b>Die Gebäude als Modell:</b> Nachschubhaus, Kaserne, Werkstatt, Bunker und Wachturm stehen in der 3D-Ansicht als echte Modelle im Stil der Basis-Gebäude von Company of Heroes: das Depot ist eine Wellblech-Halle mit breitem Rolltor, Dach-Bühne und Fass-Reihe, die Kaserne eine Nissen-Baracke aus Halbrohr mit Ziegel-Stirnwänden, die Werkstatt ein zweigeschossiger Block mit Antenne und blauer Zier-Leiste, der Bunker ein grauer Beton-Kasten mit Schießscharte und Trümmern, der Wachturm eine Kanzel aus Wellblech auf Holzbeinen. Eigene Gebäude tragen den weißen Stern auf dunkler Scheibe, Feind-Gebäude die rote Fahne und zeichnen sich dunkler. Rund um beide Hauptquartiere stehen keine Dorf-Häuser mehr, und die Dörfer halten deutlich mehr Abstand.<!-- V22ba: die Bau-Gebäude als Betrachter-Modelle in der Anleitung --><!-- V22bb: die Gebäude im Stil der Company-of-Heroes-Basis in der Anleitung --></li>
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
        <!-- V22bb: alle Spieler- und Ki-Gebäude nach den Company-of-Heroes-Orientierungsbildern überarbeitet: Stern für die eigene, rote Fahne für die feindliche Basis -->
        <!-- V22bc: Hauptquartiere ohne Dorf-Häuser, mehr Abstand zu den Dörfern, Stern sauber vor der Wand, mehr Details -->
        <!-- V22be: Bauwerke können fallen: Bunker, Flak-Stellung, Wachturm, Kaserne und Werkstatt haben Kraft, nach dem Fall bleibt die Ruine stehen -->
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
        <li><b>Bauwerke können fallen:</b> <b>Bunker</b> (500 Kraft), <b>Flak-Stellung</b> (400), <b>Wachturm</b> (300), <b>Kaserne</b> (700) und <b>Werkstatt</b> (800) halten Beschuss aus. Truppen greifen ein feindliches Bauwerk an, wenn keine feindliche Truppe in Reichweite steht. Handwaffen kratzen nur, Haubitze, Panzerabwehr, Fahrzeuge und die 8,8-cm-Flak schlagen richtig zu. Ist die Kraft am Ende, bleibt nur die <b>Ruine</b> stehen: Schutt, geborstene Stummel und verkohlte Balken mit Rauch. Die Besatzung flieht mit halber Kraft heraus. Auf einer Ruine kann neu gebaut werden, die zerstörte Werkstatt repariert aber keine Fahrzeuge mehr.<!-- V22be: die Ruinen in der Anleitung --></li>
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
      <div class="sub" style="margin-top:8px;margin-bottom:10px;font-size:11px">Spiel-Stand: V22be · 7. Dezember 2026</div>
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
      if(Math.abs(west.x-bx)<8||Math.abs(east.x-bx)<8){ good=false; } // V22bc: rund acht Felder freie Ebene zwischen Hauptquartier und dem naechsten Dorf
      if(!good) guard++;
    }
    if(!good){ bx=Math.floor(11+band*(i+0.5)); by=(yMin+yMax)>>1; } // Notfall: Band-Mitte
    bx=Math.max(west.x+8,Math.min(east.x-8,bx)); // V22bc: auch im Notfall bleibt das Hauptquartier frei von Dorf-Haeusern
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
  S.mun=Math.min(RES_CAP,S.mun+ip.m*dt);
  S.fuel=Math.min(RES_CAP,S.fuel+ip.f*dt);
  S.emun=Math.min(RES_CAP,S.emun+ie.m*dt);
  S.efuel=Math.min(RES_CAP,S.efuel+ie.f*dt);
}
// Truppenbau: Fuss-Truppen in der Kaserne, Fahrzeuge in der Werkstatt
const PROD_W=['jeep','car','art','tank','lvt']; // V22at: die Werkstatt baut Jeep, Spähwagen, Haubitze und den Panzer, V22aw: der Buffalo kommt dazu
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
    const nq=makeSquad(S,'p',it.key,b.x+76,b.y+56); // V22as: der Ausgang liegt vor der grossen Front der Kaserne und Werkstatt
    const rp=S.rally&&S.rally[it.bld]; // V22ah: Sammelpunkt: frisch gebaute Truppen laufen zuerst dorthin
    if(rp){ commandMove(S,[nq.id],rp.x,rp.y,'p'); }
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
  {key:'heidemoor',name:'Heide und Moor', desc:'Weite Heide, Moorseen und Baeche. Keine Bruecken, dafuer Engstellen.'}, // V20
  {key:'hecken',name:'Heckenland', desc:'Bocage: Heckenreihen und Feldflur, Deckung hinter jeder Knick. Bauche zwischen den Feldern.'}, // V22ai: wie die Normandie-Karten in Company of Heroes
  {key:'stadt',name:'Ruinenstadt', desc:'Strassen-Gitter und Truemmerhaufen, kaum Gruen. Haeuserkampf in zerschossenen Vierteln.'}, // V22ai: Stadtkampf wie in Company of Heroes (Saint-Lo, Caen)
  {key:'winter',name:'Winterland', desc:'Schnee, zugefrorene Seen und dunkele Tannen. Wer im Weiss steht, ist leicht zu sehen.'} // V22ai: Winterkarten wie in Company of Heroes 2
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
  const nbrP={ fluss:0.38, seen:0.7, wald:0.5, berg:0.5, steppe:0.8, kueste:0.45, polder:0.0, heidemoor:1.0, hecken:0.6, stadt:0.3, winter:0.55 }; // V22ai: Bruecken-Chancen der neuen Landschaften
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
  if(mtyp==='stadt'){ // V22ai: Ruinenstadt: zusaetzliche Quer-Strassen, ein Gitter zwischen den Vierteln
    for(let g2=0;g2<3;g2++){
      const a=sorted[1+Math.floor(rnd()*(sorted.length-2))], b=sorted[1+Math.floor(rnd()*(sorted.length-2))];
      if(a&&b&&a!==b) roadTo(a,b);
    }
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
  // V22ai: Fluesse der neuen Landschaften
  else if(mtyp==='hecken'){ if(rnd()<0.7) addRiver(rnd()<0.5,4,true,0); } // Bauche zwischen den Hecken
  else if(mtyp==='stadt'){ if(rnd()<0.5) addRiver(true,6,false,0); } // ein Fluss durch die Stadt, oft mit Bruecken
  else if(mtyp==='winter'){ if(rnd()<0.6) addRiver(rnd()<0.5,5,true,0); } // ein zugefrorener Bach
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
  else if(mtyp==='hecken'){ // V22ai: Bocage: Heckenreihen mit Luecken, dazwischen Feldflur
    const hedges=9+Math.floor(rnd()*5);
    for(let h=0;h<hedges;h++){
      const horiz=rnd()<0.65, len=9+Math.floor(rnd()*15), gap=3+Math.floor(rnd()*3);
      const x0=3+Math.floor(rnd()*(MW-6)), y0=3+Math.floor(rnd()*(MH-6));
      for(let s2=0;s2<len;s2++){
        if(s2%gap===gap-1) continue; // Luecke fuer Durchfahrten
        const hx=x0+(horiz?s2:0), hy=y0+(horiz?0:s2);
        if(at(hx,hy)===TC.GRASS) put(hx,hy,TC.FOREST);
      }
    }
    scatter(3,TC.FOREST,1.6,2.6); scatter(2,TC.HILL,1.4,2.0); // Feldgehoelz und Knick-Kuppen
  }
  else if(mtyp==='stadt'){ scatter(10,TC.HILL,1.8,3.2); scatter(3,TC.FOREST,1.2,1.8); } // V22ai: Truemmerhaufen, wenig Park
  else if(mtyp==='winter'){ scatter(9,TC.FOREST,2.0,3.8); scatter(4,TC.HILL,1.6,2.6); scatter(5,TC.WATER,1.8,3.6); } // V22ai: Schneewald, Huegel, zugefrorene Seen
  else { /* fluss */ scatter(9,TC.FOREST,1.8,3.6); scatter(6,TC.HILL,1.6,2.8); }
  // V19: Ort-Freiraeumung: 5x5 um jeden Ort, Aufmarsch-Zone um die Hauptquartiere
  const clear=function(x,y){ const t2=at(x,y); if(t2===TC.WATER||t2===TC.BRIDGE) return; put(x,y,TC.GRASS); };
  for(const t of TOWNS){
    for(let y=t.y-2;y<=t.y+2;y++) for(let x=t.x-2;x<=t.x+2;x++) clear(x,y);
    put(t.x,t.y,TC.GRASS); // der Ort selbst ist immer begehbar
    if(t.hq){ for(let y=t.y-7;y<=t.y+7;y++) for(let x=t.x-8;x<=t.x+8;x++) clear(x,y); } // V22as: rund ums Hauptquartier mehr freie Ebene fuer die grossen Gebaeude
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
    time:0, sid:1, speed:1, pause:false, over:null, aiT:0, aiWav:26, // V22af: erste Wehrmacht-Gruppe kommt nach 26 Sekunden
    routed:{p:0,e:0}, pReinf:0, eReinf:0, fac:'british', diff:1.0, weather:WEATHERS[Math.floor(mulberry32(((seed||11)*2654435761)>>>0)()*WEATHERS.length)],
    mun:300, fuel:80, emun:260, efuel:70, prod:[], eprod:null, rally:{}, // V22ah: Sammelpunkte je Gebaeude (kas/werk)
    fog:new Uint8Array(MW*MH), bunkers:[], werks:[], houses:[], kasernes:[], towers:[], nebens:[], ruins:[], hero:'' }; // V22be: die Ruinen zerstoerter Bauwerke bleiben bis zum Gefechts-Ende stehen
}
function walk(S,tx,ty,veh,swim){
  if(tx<0||ty<0||tx>=MW||ty>=MH) return false;
  const t=S.map[ty*MW+tx], ter=TER[t];
  if(ter.block){ if(swim&&t===TC.WATER) return true; return false; }
  if(veh&&ter.noVeh) return false;
  return true;
}
// Tempo auf einem Feld; Wasser bleibt fuer alle unpassierbar, die Panzer sind raus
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
  makeSquad(S,'p','inf',px-66,py-8);
  makeSquad(S,'p','inf',px-66,py-76);
  makeSquad(S,'p','mg',px-30,py-46);
  makeSquad(S,'p','at',px+60,py-64); // V22as: die Start-Truppen ruecken nach Nord-West, die Gebaeude wachsen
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
  makeSquad(S,'e','mg',hq.x*TILE-40,hq.y*TILE-44).home=10;
  // Wehrmachts-Bunker an zwei Vororten
  for(const bi of [4,7]){ const bt=TOWNS[bi]; makeBunker(S,'e',bt.x*TILE+16,bt.y*TILE+16); }
  makeWerk(S,'e',TOWNS[7].x*TILE-100,TOWNS[7].y*TILE+110); // V22as: Wehrmacht-Werkstatt weiter draussen, die Halle waechst
  // V22ar: die drei Start-Gebaeude stehen jetzt weit auseinander: Werkstatt im Westen, Kaserne im Osten, Nachschubhaus im Sueden
  // V22av: nochmal deutlich weiter draussen: alle drei ruecken auf rund 300 bis 380 m vom Hauptquartier weg, die Basis gibt den Blick um das HQ frei
  const rand22av=function(x,y){ return [Math.max(70,Math.min(x,WW-70)), Math.max(70,Math.min(y,WH-70))]; }; // V22av: kein Start-Gebaeude verlaeuft je aus der Karte, auch nicht am aeussersten Rand
  const pk22av=rand22av(px+330,py-80); makeKaserne(S,'p',pk22av[0],pk22av[1]); // V22av: eigene Kaserne weit im Nord-Osten, echte Baracken-Groesse
  const pw22av=rand22av(px-100,py+280); makeWerk(S,'p',pw22av[0],pw22av[1]); // V22av: eigene Werkstatt weit im Sued-Westen, echte Hallen-Groesse
  const ph22av=rand22av(px+200,py+320); makeHouse(S,'p',ph22av[0],ph22av[1]); // V22av: Nachschubhaus weit im Sued-Osten, das Hauptquartier behaelt freie Sicht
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
// Fahrzeuge (Jeep, Spähwagen, Haubitzen) folgen in eigenen Dreier-Reihen dahinter.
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
    if(q&&q.side!==foe.side&&!q.dead&&!q.gone&&q.state!=='flee'&&!q.k.noAggro){ q.foeId=foeId; q.chaseT=0; q.watch=false; n++; } // V22ah: ein angeordneter Angriff ist keine Wache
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
  return (sq.inBun&&sq.inBun.tower)?sq.k.rg*1.35:((sq.inBun&&sq.inBun.flak)?sq.k.rg*1.1:sq.k.rg); // V22ax: die Flak-Stellung gibt 10 % mehr Reichweite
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
const MUZ22au={ tank:{o:57,h:26,r:14,o2:26}, art:{o:30,h:15,r:10,o2:16}, at:{o:24,h:9,r:7,o2:13}, mg:{o:20,h:11,r:6,o2:11}, inf:{o:10,h:13,r:4,o2:6}, cmd:{o:8,h:14,r:3.5,o2:5}, smg:{o:10,h:13,r:4,o2:6}, lvt:{o:48,h:24,r:9,o2:26} }; // V22au: Mündungsfeuer je Waffe: Welt-Abstand vom Zentrum, Hoehe in der Raum-Ansicht, Groesse und Abstand in der flachen Karte, V22av: die Baelle sind deutlich groesser geworden und hoeher am Rohr, V22aw: MP-Trupp und Buffalo bekommen ihre Flammen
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
  if(def.inBun) dmg*=(def.inBun.tower?0.6:(def.inBun.flak?0.55:0.5)); // V22ax: Deckung: Bunker 50 %, Wachturm 40 %, Flak-Stellung 45 % Schutz
  else if(def.dug) dmg*=0.65; // eingegraben: Sandsaecke und Erddeckung
  else if(nearNeben(S,def)) dmg*=0.8; // V22ak: 20 % Deckung neben dem eigenen Nebengebaeude, stapelt nicht mit Bunker oder Erddeckung
  if(att.inBun&&att.inBun.flak&&def.k.veh) dmg*=2; // V22ax: die 8,8-cm-Flak trifft Fahrzeuge doppelt so hart
  const H=(att.side==='p'&&att.key!=='cmd')?heroOf(S):null;
  if(H&&Math.hypot(att.x-H.x,att.y-H.y)<=230) dmg*=1.2; // Offiziers-Bonus
  let mord=dmg/def.maxhp*46;
  if(S.form[att.side]==='wedge') mord*=1.3;
  def.hp-=dmg; def.morale-=mord;
  sndBattle(att); // V21: Feuer-Klang
  if(att.k.rng) S.arrows.push({x0:att.x,y0:att.y,x1:def.x,y1:def.y,t:0,dur:0.4});
  else S.sparks.push({x:(att.x+def.x)/2,y:(att.y+def.y)/2,t:0,dur:0.28,col:'hit',x0:att.x,y0:att.y,x1:def.x,y1:def.y}); // V22n: Schuetze und Ziel fuer den Feuerstrahl in der Raum-Ansicht
  S.sparks.push({x:att.x,y:att.y,t:0,dur:(att.key==='tank')?0.34:0.22,col:'muzzle',x1:def.x,y1:def.y,ak:att.key}); // V22au: das Mündungsfeuer an der Waffe wie im Betrachter, bei jedem Schuss jeder Einheit, V22av: und bleibt jetzt viel laenger zu sehen
  if(att.inBun) att.inBun.mgF=S.time; // V22aj: Bunker und Wachturm blitzen an der Waffe, der Schuss ist von draussen sichtbar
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
    if(foe) sq.foeId=foe.id; else { sq.foeId=0; sq.watch=false; } // V22ah: Wache-Flagge endet mit dem Ziel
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
      } else if(sq.watch&&!sideSees(S,sq.side,foe.x,foe.y)){ // V22ah: die Wache verfolgt nur, solange sie den Feind sieht
        sq.foeId=0; sq.watch=false; sq.state='ready';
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
        const bb22be=(!sq.k.noAggro&&sq.key!=='cmd')?nearestBld22be(S,sq,ar):null; // V22be: kein Truppen-Ziel in Reichweite: das naechste feindliche Bauwerk nehmen, es kann fallen und bleibt als Ruine liegen
        if(bb22be&&sideSees(S,sq.side,bb22be.x,bb22be.y)){
          inCombat=true; sq.state='fight'; sq.path=null; sq.face=Math.atan2(bb22be.y-sq.y,bb22be.x-sq.x);
          sq.cd-=dt; if(sq.cd<=0){ sq.cd=sq.k.cd; dealBldDamage22be(S,sq,bb22be); }
        } else
        if(!sq.k.noAggro&&!sq.k.hold&&!sq.inBun&&!sq.path&&!sq.dug&&sq.key!=='cmd'){ // V22ah: Wache: stehende Truppen ohne Marschbefehl greifen Feinde in Sichtweite von selbst an
          const wn=nearestFoe(S,sq,sightOf(S,sq)*TILE); // V22ah: Sichtweite ist der Angriffs-Radius, der Nebel bleibt erhalten
          if(wn&&sideSees(S,sq.side,wn.x,wn.y)){ sq.foeId=wn.id; sq.chaseT=0; sq.watch=true; }
        }
        if(followPath(S,sq,dt,sqSpeed(S,sq))) sq.state='march'; else sq.state='ready';
      }
    }
    if(sq.key==='tank'){ // V22au: der Panzer-Turm dreht sich auf sein Ziel und im Marsch wieder nach vorn
      const tr22au=(foe&&!foe.dead&&!foe.gone&&sideSees(S,sq.side,foe.x,foe.y))?Math.atan2(foe.y-sq.y,foe.x-sq.x):sq.face;
      if(sq.turr===undefined) sq.turr=sq.face;
      let d22au=tr22au-sq.turr; while(d22au>Math.PI) d22au-=2*Math.PI; while(d22au<-Math.PI) d22au+=2*Math.PI;
      const m22au=2.2*dt; sq.turr+=(Math.abs(d22au)<=m22au)?d22au:Math.sign(d22au)*m22au; // V22au: sanft wie der Turm im Betrachter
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

    // Werkstatt: repariert eigene Fahrzeuge im Umkreis (Jeep, Spähwagen, Haubitze, Panzer, Buffalo); V22at: der Panzer zaehlt mit, V22aw: der Buffalo auch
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
// V22af: Gruppenangriff. Die Wehrmacht sammelt freie Trupps und stoesst mit
// ihnen gemeinsam auf den duennst bewachten Ort des Spielers vor. Offizier,
// Sanitaeter und Haubitzen bleiben draussen, Trupps im Gefecht auch.
function aiAssault(S,own,foes){
  if(own.length<6) return;
  const cand=[];
  for(const sq of own){
    if(sq.key==='cmd'||sq.key==='medi') continue;
    if(sq.k.hold||sq.foeId) continue;
    if(sq.state==='flee') continue;
    cand.push(sq);
  }
  if(cand.length<2) return;
  const pT=S.towns.filter(function(t){ return t.owner==='p'; });
  if(!pT.length) return;
  const hq=S.towns[10];
  let tg=null, best=1e9;
  for(const t of pT){ // V22af: der Ort mit den wenigsten Verteidigern im Umkreis 300 gewinnt
    const tx=t.x*TILE+16, ty=t.y*TILE+16;
    let def=0;
    for(const f of foes){ if(Math.hypot(f.x-tx,f.y-ty)<300&&sideSees(S,'e',f.x,f.y)) def++; } // V22ag: Verteidiger zaehlen nur, wenn die Wehrmacht sie wirklich sieht
    const dHome=hq&&hq.owner==='e'?Math.hypot(tx-(hq.x*TILE+16),ty-(hq.y*TILE+16)):0;
    const score=def*100+dHome*0.02;
    if(score<best){ best=score; tg={x:tx,y:ty,name:t.name}; }
  }
  if(!tg) return;
  cand.sort(function(a,b){ return Math.hypot(a.x-tg.x,a.y-tg.y)-Math.hypot(b.x-tg.x,b.y-tg.y); });
  const grp=cand.slice(0,4);
  commandMove(S,grp.map(function(q){ return q.id; }),tg.x,tg.y,'e');
  const moved=grp.filter(function(q){ return q.path; });
  if(!moved.length) return;
  for(const q of moved){ q.assT=S.time+45; } // V22af: waehrend des Vorstosses gilt die Wach-Leine nicht
  pushMsg(S,'Wehrmacht: Vorstoß auf '+tg.name+' mit '+moved.length+' Trupps!');
}
function tickAI(S,dt){
  S.aiT-=dt; S.aiWav=((typeof S.aiWav==='number')?S.aiWav:26)-dt; // V22af: eigener Timer fuer die Gruppen-Vorstoesse
  if(S.aiT>0) return; S.aiT=0.7;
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
    const kinds=['inf','mg','smg','at','inf','art','inf','medi']; // die Gegner bauen nur Fuss-Truppen und Haubitzen, die Panzer sind raus, V22aw: der MP40-Trupp kommt in die Liste
    const key=kinds[S.eReinf%kinds.length], c=PROD[key];
    if(S.emun>=c.mun&&S.efuel>=c.fuel){
      S.emun-=c.mun; S.efuel-=c.fuel;
      S.eprod={key:key, t:0};
      S.eReinf++;
    }
  }
  if(!foes.length) return;
  if(S.aiWav<=0){ S.aiWav=Math.max(18,Math.round(40-(S.diff||1)*10)); aiAssault(S,own,foes); } // V22af: Rekrut alle 34 Sekunden, Elite alle 26
  const sight=340*(0.75+0.35*S.diff);
  for(const sq of own){
    if(sq.key==='cmd'){
      const hq=S.towns[10], hx=hq.x*TILE+16, hy=hq.y*TILE+16;
      const nf=nearestFoe(S,sq,1e9);
      if(nf&&Math.hypot(nf.x-sq.x,nf.y-sq.y)<300&&sideSees(S,'e',nf.x,nf.y)){ // V22ag: unter dem Nebel sieht der Offizier keine Zuege
        const d=Math.hypot(sq.x-nf.x,sq.y-nf.y)||1;
        commandMove(S,[sq.id],clamp(sq.x+(sq.x-nf.x)/d*140,10,WW-10),clamp(sq.y+(sq.y-nf.y)/d*140,10,WH-10),'e');
      } else if(Math.hypot(sq.x-hx,sq.y-hy)>140&&hq.owner==='e'){
        commandMove(S,[sq.id],hx,hy,'e');
      }
      continue;
    }
    if(sq.home>=0){
      if(sq.assT&&S.time<sq.assT) continue; // V22af: Trupps im Vorstoß schickt die Wach-Leine nicht nach Hause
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
  for(const nb of (S.nebens||[])){ if(nb.side==='p') clearAt(Math.floor(nb.x/TILE),Math.floor(nb.y/TILE),2); } // V22ak: um das Nebengebaeude bleibt der Nebel draussen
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
const BLDHP22be={bunker:500, flak:400, turm:300, kaserne:700, werk:800}; // V22be: jedes Bauwerk haelt Beschuss aus, dann faellt es und die Ruine bleibt
const BLDNAMES22be={bunker:'Bunker', flak:'Flak-Stellung', turm:'Wachturm', kaserne:'Kaserne', werk:'Werkstatt'}; // V22be: der Name fuer die Meldungen
function makeBunker(S,side,x,y){
  const b={x:x, y:y, side:side, occ:null, btyp:'bunker', hp:BLDHP22be.bunker, maxhp:BLDHP22be.bunker}; // occ: id der Besatzung
  S.bunkers.push(b); return b;
}
function makeFlak(S,side,x,y){ // V22ax: die Flak-Stellung aus dem 3D-Betrachter lebt im Bunker-Array: Besetzung, Nebel und Deckung laufen automatisch mit
  const b={x:x, y:y, side:side, occ:null, flak:true, btyp:'flak', hp:BLDHP22be.flak, maxhp:BLDHP22be.flak}; // V22be: auch die Flak-Stellung kann fallen
  S.bunkers.push(b); return b;
}

// Werkstatt
const WP={mun:100, fuel:30}, WP_R=110, WP_REP=8; // Kosten, Reparatur-Radius, HP pro Sekunde
function makeWerk(S,side,x,y){
  const w={x:x, y:y, side:side, repF:0, btyp:'werk', hp:BLDHP22be.werk, maxhp:BLDHP22be.werk}; // V22be: die Werkstatt kann fallen, dann repariert sie nichts mehr
  S.werks.push(w); return w;
}
// Nachschubhaus (Einkommen), Kaserne (Fuss-Truppen), Wachturm (Aussicht, Pionier-Bauwerk)
const HP_={mun:120, fuel:40}; // Nachschubhaus
const KP={mun:150, fuel:50};  // Kaserne
const TP={mun:90, fuel:25};   // Wachturm
const FP={mun:140, fuel:35};  // V22ax: Flak-Stellung (8,8-cm-Geschuetz aus dem 3D-Betrachter)
const NP={mun:60, fuel:15};   // V22ak: Nebengebaeude (Deckungs-Schuppen)
const NP_R=70;                // V22ak: Deckungs-Radius des Nebengebaeudes in Welt-Einheiten
function makeHouse(S,side,x,y){ const h={x:x,y:y,side:side}; S.houses.push(h); return h; }
function makeKaserne(S,side,x,y){ const k={x:x,y:y,side:side, btyp:'kaserne', hp:BLDHP22be.kaserne, maxhp:BLDHP22be.kaserne}; S.kasernes.push(k); return k; } // V22be: die Kaserne kann fallen
function makeTower(S,side,x,y){ const t={x:x,y:y,side:side,occ:null,tower:true, btyp:'turm', hp:BLDHP22be.turm, maxhp:BLDHP22be.turm}; S.towers.push(t); return t; } // V22be: der Wachturm kann fallen
function makeNeben(S,side,x,y){ const nb={x:x,y:y,side:side}; S.nebens.push(nb); return nb; } // V22ak: der Schuppen entsteht und gibt nebenan 20 % Deckung
function nearNeben(S,sq){ // V22ak: deckt nur die eigene Seite, nur im Deckungs-Radius
  for(const nb of (S.nebens||[])){ if(nb.side===sq.side&&!sq.dead&&!sq.gone&&Math.hypot(nb.x-sq.x,nb.y-sq.y)<=NP_R) return nb; }
  return null;
}
function nearestBld22be(S,sq,maxD){ // V22be: das naechste feindliche Bauwerk in Schussweite, Truppen haben immer Vorrang
  let best=null, bd=maxD;
  const pools=[S.bunkers, S.werks, S.kasernes, S.towers];
  for(const arr of pools){
    for(const b of arr){
      if(b.side===sq.side) continue;
      const d=Math.hypot(b.x-sq.x,b.y-sq.y);
      if(d<bd){ bd=d; best=b; }
    }
  }
  return best;
}
function dealBldDamage22be(S,att,b){ // V22be: Beschuss auf Bauwerke: keine Deckung, kein Gelaende-Bonus, Handwaffen kratzen nur
  if(!b||b.hp<=0) return;
  let dmg=att.k.dmg*(1+0.08*Math.min(3,att.lvl||0))*FORMS[S.form[att.side]].atk;
  if(att.side==='e') dmg*=(0.25+0.75*S.diff);
  if(!att.k.veh&&att.key!=='at'&&att.key!=='art') dmg*=0.35; // V22be: Gewehre und MGs machen an Mauern nur einen Kratzer
  if(att.inBun&&att.inBun.flak) dmg*=2; // V22be: die 8,8-cm-Flak schlaegt auch Beton
  b.hp-=dmg;
  sndBattle(att);
  if(att.k.rng) S.arrows.push({x0:att.x,y0:att.y,x1:b.x,y1:b.y,t:0,dur:0.4});
  else S.sparks.push({x:(att.x+b.x)/2,y:(att.y+b.y)/2,t:0,dur:0.28,col:'hit',x0:att.x,y0:att.y,x1:b.x,y1:b.y});
  S.sparks.push({x:att.x,y:att.y,t:0,dur:(att.key==='tank')?0.34:0.22,col:'muzzle',x1:b.x,y1:b.y,ak:att.key}); // V22be: das Muendungsfeuer zeigt auch auf Bauwerke
  if(b.hp<=0) destroyBld22be(S,att,b);
}
function destroyBld22be(S,att,b){ // V22be: das Bauwerk faellt: raus aus dem Array, die Ruine bleibt am Platz
  const typ=b.btyp||'bunker', nm=BLDNAMES22be[typ]||'Bauwerk';
  if(b.occ!=null){ // V22be: die Besatzung fliegt heraus und verliert die Haelfte ihrer Kraft
    const o=byId(S,b.occ);
    if(o&&!o.dead&&!o.gone){ o.inBun=null; o.hp=Math.max(1,Math.round(o.hp*0.5)); o.morale=Math.max(0,(o.morale||100)-25);
      pushMsg(S,(b.side==='p'?'Alliierte':'Wehrmacht')+': Die Besatzung flieht aus dem '+nm+', halbe Kraft.'); }
  }
  const arr=(typ==='turm')?S.towers:((typ==='werk')?S.werks:((typ==='kaserne')?S.kasernes:S.bunkers));
  const ix=arr.indexOf(b); if(ix>=0) arr.splice(ix,1);
  S.ruins.push({x:b.x, y:b.y, typ:typ, side:b.side, born:S.time}); // V22be: die Ruine bleibt bis zum Gefechts-Ende stehen
  S.sparks.push({x:b.x,y:b.y,t:0,dur:1.1,col:'death'});
  sndFire('boom');
  pushMsg(S,(att.side==='p'?'Alliierte':'Wehrmacht')+': '+nm+' zerstoert! Zurueck bleibt nur die Ruine.');
  if(typeof BUIBLD!=='undefined'&&BUIBLD&&Math.hypot(BUIBLD.x-b.x,BUIBLD.y-b.y)<10&&typeof closeBuildPop==='function'){ BUIBLD=null; closeBuildPop(); } // V22be: das offene Bau-Menue schliesst, das Bauwerk gibt es nicht mehr
}
function BNAM(S,b){ return (b&&b.tower)?'Wachturm':((b&&b.flak)?'Flak-Stellung':'Bunker'); } // V22ax: die Flak-Stellung mit eigenem Namen
// Bunker besetzen / verlassen (reine Logik, testbar)
function enterBunkerIds(S,ids,b){
  for(const id of ids){
    const sq=byId(S,id);
    if(!sq||sq.side!=='p'||sq.dead||sq.gone||sq.state==='flee'||(sq.inBun&&sq.inBun===b)) continue;
    if(b.occ) return false; // schon besetzt
    if((b.tower||b.flak)&&sq.k.veh) continue; // V22ax: auf Wachturm und Flak-Stellung darf keine Fahrzeug-Truppe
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
const HKIND={inf:null, mg:'#54596b', at:'#6e4a3c', art:'#3f566b', cmd:'#caa969', car:'#54604b', lvt:'#3e6478'}; // die Fahrzeug-Farben ohne Panzer, der kleine Drehturm des Spähwagens bleibt, V22aw: der Buffalo in Blaugrau
// Modellnamen je Armee: zeigen sich im Auswahlfenster, im Bau-Menue und in Meldungen
const FMODS={
  british:{inf:'Schützentrupp', smg:'Sten-Trupp', mg:'Vickers-MG', at:'PIAT-Trupp', art:'25-Pfünder-Haubitze', medi:'Feldsanitäter (RAMC)', pionier:'Pioniertrupp', cmd:'Kommandant', jeep:'Jeep', tank:'Cromwell-Panzer', car:'Daimler-Spähwagen', lvt:'Buffalo-LVT'}, // V22at: je Armee der echte Panzer-Name, V22aw: MP-Trupp und Buffalo dazu
  canada: {inf:'Schützentrupp', smg:'Sten-Trupp', mg:'Vickers-MG', at:'PIAT-Trupp', art:'25-Pfünder-Haubitze', medi:'Feldsanitäter', pionier:'Pioniertrupp', cmd:'Kommandant', jeep:'Jeep', tank:'Grizzly-Panzer', car:'Fox-Spähwagen', lvt:'Buffalo-LVT'}, // V22aw: MP-Trupp und Buffalo dazu
  usa:    {inf:'Schützentrupp', smg:'Thompson-Trupp', mg:'Browning-MG', at:'Bazooka-Trupp', art:'105-mm-Haubitze', medi:'Medic-Trupp', pionier:'Pioniertrupp', cmd:'Kommandant', jeep:'Willys Jeep', tank:'M4A3 Sherman', car:'M8 Greyhound', lvt:'Buffalo-LVT'} // V22aw: MP-Trupp und Buffalo dazu
};
const WMODS={inf:'Schützentrupp', smg:'MP40-Trupp', mg:'MG 42', at:'Panzerschreck', art:'10,5-cm-leFH', medi:'Krankenträger', pionier:'Piopatrulle', cmd:'Kommandant', jeep:'Kübelwagen', car:'Sd.Kfz. 250'}; // die Modellnamen ohne Panzer, V22aw: die Wehrmacht bekommt den MP40-Trupp, aber keinen Buffalo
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
      c.fillStyle='rgba(20,18,14,0.30)'; c.beginPath(); c.ellipse(2,5,21,10,0.2,0,7); c.fill(); // Brandschatten
      c.fillStyle='#3a352c'; c.fillRect(-13,-8,26,16); // verbrannter Rumpf
      c.fillStyle='rgba(0,0,0,0.35)'; c.fillRect(-13,-2,26,4);
      c.fillStyle='#464035'; c.fillRect(-6,-11,12,10); // abgewinkelter Turm
      c.strokeStyle='#2e2a22'; c.lineWidth=2.4; c.beginPath(); c.moveTo(2,-6); c.lineTo(19,-14); c.stroke(); // gebogenes Rohr
      c.fillStyle='#262219'; c.fillRect(-13,-9,26,2);
      c.restore();
      c.fillStyle='rgba(30,26,20,0.22)'; c.beginPath(); c.ellipse(wx+5,wy+3,26,13,0,0,7); c.fill(); // Oelfleck
    }
  }
}
function buildTerrain(){
  const P=BIO[S.biome]||BIO.gruen;
  terrC=document.createElement('canvas'); terrC.width=WW; terrC.height=WH;
  const c=terrC.getContext('2d');
  const rnd=mulberry32(99);
  const g=c.createLinearGradient(0,0,0,WH); g.addColorStop(0,P.g[0]); g.addColorStop(0.5,P.g[1]); g.addColorStop(1,P.g[2]);
  c.fillStyle=g; c.fillRect(0,0,WW,WH);
  for(let y=0;y<MH;y++) for(let x=0;x<MW;x++){
    const t=S.map[y*MW+x], wx=x*TILE, wy=y*TILE;
    if(t===TC.FOREST){
      c.fillStyle='rgba(24,38,18,0.16)'; c.fillRect(wx,wy,TILE,TILE); // V21x: Waldboden als dunkler Grund, die Baeume zeichnet drawForestStatic nur in die 2D-Karte
        } else if(t===TC.HILL){
      const r=TILE*0.85;
      const hg=c.createRadialGradient(wx+5,wy+4,2,wx+16,wy+16,r);
      hg.addColorStop(0,P.hA); hg.addColorStop(0.5,P.hB); hg.addColorStop(1,'rgba(40,50,25,0)');
      c.fillStyle=hg; c.beginPath(); c.arc(wx+16,wy+16,r,0,7); c.fill();
      c.strokeStyle=P.hE; c.lineWidth=1.4;
      c.beginPath(); c.arc(wx+16,wy+16,r*0.55,0.3,2.4); c.stroke();
      c.beginPath(); c.arc(wx+16,wy+16,r*0.3,0.3,2.4); c.stroke();
      c.fillStyle='rgba(20,26,12,0.16)'; c.beginPath(); c.moveTo(wx+16,wy+16); c.arc(wx+16,wy+16,r*0.86,0.45,1.95); c.closePath(); c.fill(); // V21j: Ab-Schatten suedostwaerts
      c.fillStyle='rgba(255,246,214,0.14)'; c.beginPath(); c.moveTo(wx+16,wy+16); c.arc(wx+16,wy+16,r*0.82,3.55,5.35); c.closePath(); c.fill(); // V21j: Licht-Hang nordwestlich
      if(rnd()<0.45){ // V21j: ein paar Steine im Hang, mit eigenem Licht und Schatten
        for(let s2=0;s2<3;s2++){
          const sx=wx+8+rnd()*(TILE-16), sy=wy+8+rnd()*(TILE-16);
          c.fillStyle='rgba(96,92,80,0.75)'; c.beginPath(); c.ellipse(sx,sy,2.6,1.8,rnd()*3,0,7); c.fill();
          c.fillStyle='rgba(255,246,214,0.28)'; c.beginPath(); c.ellipse(sx-0.7,sy-0.6,1.1,0.8,0,0,7); c.fill();
          c.fillStyle='rgba(20,26,12,0.20)'; c.beginPath(); c.ellipse(sx+1, sy+0.8,1.4,0.9,0,0,7); c.fill();
        }
      }
    } else if(t===TC.WATER){
      if(P.snow){ // V17: zugefrorener See: Eis-Flaeche mit Rissen und Schneerand
        const og=c.createLinearGradient(wx,wy,wx+TILE,wy+TILE);
        og.addColorStop(0,'#cbdee6'); og.addColorStop(0.55,'#b9d3dd'); og.addColorStop(1,'#a2c1cf');
        c.fillStyle=og; c.fillRect(wx,wy,TILE,TILE);
        c.strokeStyle='rgba(122,146,158,0.55)'; c.lineWidth=1;
        for(let i=0;i<3;i++){ const kx=wx+4+rnd()*(TILE-8), ky=wy+4+rnd()*(TILE-8);
          c.beginPath(); c.moveTo(kx,ky);
          c.lineTo(kx+6+rnd()*10,ky+(rnd()<0.5?-1:1)*(2+rnd()*6)); c.stroke(); }
        if(rnd()<0.6){ c.fillStyle='rgba(238,246,248,0.8)';
          c.beginPath(); c.ellipse(wx+TILE*0.5,wy+TILE*0.5,10+rnd()*8,4+rnd()*3,rnd()*3,0,7); c.fill(); }
      } else {
        c.fillStyle=P.water; c.fillRect(wx,wy,TILE,TILE);
        c.strokeStyle=P.foam; c.lineWidth=1.4; // V21j: Wellen als Bogenlinie, wie Wasser wirklich aussieht
        for(let i=0;i<3;i++){ const yb=wy+6+rnd()*(TILE-10), xb=wx+3+rnd()*(TILE-12), wb=6+rnd()*8;
          c.beginPath(); c.arc(xb+wb/2,yb+2.5,wb/2,3.35,6.05); c.stroke(); }
        // V19: Uferzone: Sandrand und Schilf am angrenzenden Land
        const bank=function(x,y,horizontal,side){
          c.fillStyle='rgba(150,132,84,0.28)';
          if(horizontal){ c.fillRect(x,side<0?y:y+TILE-3,TILE,3); }
          else { c.fillRect(side<0?x:x+TILE-3,y,3,TILE); }
          c.strokeStyle='rgba(84,102,48,0.55)'; c.lineWidth=1;
          for(let r2=0;r2<3;r2++){
            const rx=x+4+rnd()*(TILE-8), ry=y+4+rnd()*(TILE-8);
            c.beginPath();
            if(horizontal){ if(side<0){ c.moveTo(rx,y+3); c.lineTo(rx+1,y-2); } else { c.moveTo(rx,y+TILE-3); c.lineTo(rx+1,y+TILE+2); } }
            else { if(side<0){ c.moveTo(x+3,ry); c.lineTo(x-2,ry+1); } else { c.moveTo(x+TILE-3,ry); c.lineTo(x+TILE+2,ry+1); } }
            c.stroke();
          }
        };
        const land=function(xx,yy){ const t2=(xx>=0&&yy>=0&&xx<MW&&yy<MH)?S.map[yy*MW+xx]:TC.WATER; return t2!==TC.WATER; };
        if(land(x,y-1)) bank(wx,wy,true,-1);
        if(land(x,y+1)) bank(wx,wy,true,1);
        if(land(x-1,y)) bank(wx,wy,false,-1);
        if(land(x+1,y)) bank(wx,wy,false,1);
        let nl=0; // V21j: Tiefen-Abstufung, offenes Wasser laeuft dunkler
        for(let dy2=-1;dy2<=1;dy2++) for(let dx2=-1;dx2<=1;dx2++){ if(dx2||dy2){ if(!land(x+dx2,y+dy2)) nl++; } }
        if(nl===0){
          const dg=c.createRadialGradient(wx+TILE/2,wy+TILE/2,2,wx+TILE/2,wy+TILE/2,TILE*0.7);
          dg.addColorStop(0,'rgba(4,12,24,0.26)'); dg.addColorStop(1,'rgba(4,12,24,0)');
          c.fillStyle=dg; c.fillRect(wx,wy,TILE,TILE);
        } else if(nl<=4){
          c.fillStyle='rgba(4,12,24,0.08)'; c.fillRect(wx,wy,TILE,TILE);
        }
      }
    } else if(t===TC.BRIDGE){
      const bl=function(dx2,dy2){ const nx=x+dx2, ny=y+dy2; return (nx<0||ny<0||nx>=MW||ny>=MH)?TC.WATER:S.map[ny*MW+nx]; };
      const ws2=function(tt){ return tt===TC.WATER||tt===TC.BRIDGE; };
      const ew=((ws2(bl(0,-1))?1:0)+(ws2(bl(0,1))?1:0))>=((ws2(bl(-1,0))?1:0)+(ws2(bl(1,0))?1:0)); // V22b: Deck quer zum Wasser, lueckenlos von Kachel zu Kachel
      c.fillStyle=P.snow?'#b9d3dd':P.water; c.fillRect(wx,wy,TILE,TILE);
      c.fillStyle='#8a6b4a';
      if(ew){ c.fillRect(wx,wy+3,TILE,TILE-6); } else { c.fillRect(wx+3,wy,TILE-6,TILE); }
      c.strokeStyle='rgba(45,30,18,0.5)'; c.lineWidth=1;
      for(let i=0;i<4;i++){ c.beginPath();
        if(ew){ c.moveTo(wx+4+i*8,wy+3); c.lineTo(wx+4+i*8,wy+TILE-3); }
        else { c.moveTo(wx+3,wy+4+i*8); c.lineTo(wx+TILE-3,wy+4+i*8); }
        c.stroke(); }
      if(P.snow){ // V17: Schneekappe auf dem Bruecken-Deck
        c.fillStyle='rgba(240,247,249,0.9)';
        if(ew){ c.fillRect(wx,wy+3,TILE,4); c.fillRect(wx+2,wy+TILE-6,TILE-4,3); }
        else { c.fillRect(wx+3,wy,4,TILE); c.fillRect(wx+TILE-6,wy+2,3,TILE-4); }
      }
    } else if(t===TC.ROAD){
      c.fillStyle=P.road; c.fillRect(wx,wy,TILE,TILE);
      c.fillStyle=P.rN;
      for(let i=0;i<4;i++) c.fillRect(wx+rnd()*TILE,wy+rnd()*TILE,3,2);
      // V19: verschlissene Strasse: Randsteine, Fahrrillen, Schlagloecher
      c.fillStyle='rgba(54,44,26,0.16)';
      c.fillRect(wx,wy,TILE,2); c.fillRect(wx,wy+TILE-2,TILE,2);
      c.fillRect(wx+TILE*0.3,wy+2,1.6,TILE-4); c.fillRect(wx+TILE*0.62,wy+2,1.6,TILE-4);
      if(rnd()<0.3){ c.fillStyle='rgba(40,32,20,0.28)'; c.beginPath(); c.ellipse(wx+rnd()*TILE,wy+rnd()*TILE,3.5,2.2,rnd()*3,0,7); c.fill(); }
    } else {
      if(rnd()<0.5){ c.fillStyle=rnd()<0.5?P.pA:P.pB; c.fillRect(wx,wy,TILE,TILE); }
      // V19: Normannie-Feldflur: Parzellen mit Pflugstreifen und Heckenrauch
      if(!P.snow){
        const fz=rnd();
        if(fz<0.20){ // Feldparzelle mit Pflugstreifen
          c.strokeStyle='rgba(58,68,34,0.22)'; c.lineWidth=1;
          c.strokeRect(wx+1.5,wy+1.5,TILE-3,TILE-3);
          c.fillStyle=rnd()<0.5?'rgba(122,116,60,0.10)':'rgba(86,102,48,0.10)';
          c.fillRect(wx+2,wy+2,TILE-4,TILE-4);
          const vert=rnd()<0.5;
          c.strokeStyle='rgba(60,64,30,0.16)';
          for(let l=6;l<TILE-3;l+=6){ c.beginPath();
            if(vert){ c.moveTo(wx+l,wy+3); c.lineTo(wx+l,wy+TILE-3); } else { c.moveTo(wx+3,wy+l); c.lineTo(wx+TILE-3,wy+l); }
            c.stroke(); }
        } else if(fz<0.27){ // Knickhecke am Feldrand
          c.fillStyle='#3d5426'; c.fillRect(wx,wy,TILE,4);
          c.fillStyle='rgba(96,122,60,0.8)'; c.fillRect(wx,wy+1,TILE,2);
          if(rnd()<0.5){ c.fillStyle='#3d5426'; c.fillRect(wx,wy,4,TILE); }
        }
      }
      if(!P.snow){ // V21j: Gras-Bueschel im Weidegras, mit kleinen Blueten dazwischen
        const tuf=(S.biome==='wueste'||S.biome==='stadt')?'rgba(112,96,58,0.55)':'rgba(52,70,32,0.55)';
        for(let g2=0;g2<3;g2++){
          const gx2=wx+4+rnd()*(TILE-8), gy2=wy+6+rnd()*(TILE-10);
          c.strokeStyle=tuf; c.lineWidth=1;
          c.beginPath();
          c.moveTo(gx2,gy2+3); c.lineTo(gx2-1.6,gy2-1.4);
          c.moveTo(gx2,gy2+3); c.lineTo(gx2+0.4,gy2-2.4);
          c.moveTo(gx2,gy2+3); c.lineTo(gx2+2,gy2-0.8);
          c.stroke();
          if(rnd()<0.16){
            c.fillStyle=['rgba(228,216,122,0.9)','rgba(198,162,172,0.85)','rgba(232,240,246,0.9)'][Math.floor(rnd()*3)];
            c.beginPath(); c.arc(gx2+1,gy2-2.8,1.1,0,7); c.fill();
          }
        }
      }
    }
  }
  // V21j: Makro-Wechsel: grosse weiche Farb-Flecken ueber die Karte, keine Kachel wirkt wie die andere
  {
    const mr=mulberry32(((S.seed||11)*31+7)>>>0);
    for(let i=0;i<7;i++){
      const mx=mr()*WW, my=mr()*WH, mrr=90+mr()*170;
      const mg=c.createRadialGradient(mx,my,6,mx,my,mrr);
      mg.addColorStop(0,mr()<0.5?'rgba(216,208,152,0.07)':'rgba(34,48,24,0.07)');
      mg.addColorStop(1,'rgba(0,0,0,0)');
      c.fillStyle=mg; c.beginPath(); c.arc(mx,my,mrr,0,7); c.fill();
    }
  }
  // V19: Einschusskrater vom vorangegangenen Bombardement
  {
    const cr=mulberry32(((S.seed||11)*97+5)>>>0);
    const nCr=8+Math.floor(cr()*9);
    for(let i=0;i<nCr;i++){
      let gx=Math.floor(cr()*MW), gy=Math.floor(cr()*MH), guard=0;
      while(guard<30){ const tt=S.map[gy*MW+gx]; if(tt===TC.GRASS||tt===TC.ROAD) break; gx=Math.floor(cr()*MW); gy=Math.floor(cr()*MH); guard++; }
      const cx2=gx*TILE+8+cr()*16, cy2=gy*TILE+8+cr()*16, r2=4+cr()*6;
      c.fillStyle='rgba(38,32,22,0.55)'; c.beginPath(); c.ellipse(cx2,cy2,r2,r2*0.72,cr()*3,0,7); c.fill();
      c.fillStyle='rgba(24,20,14,0.5)'; c.beginPath(); c.ellipse(cx2,cy2,r2*0.5,r2*0.34,0,0,7); c.fill();
      c.strokeStyle='rgba(210,196,150,0.30)'; c.lineWidth=1.2;
      c.beginPath(); c.ellipse(cx2,cy2,r2*1.1,r2*0.8,0,3.4,5.9); c.stroke();
      if(cr()<0.35){ c.fillStyle='rgba(28,24,18,0.30)'; c.beginPath(); c.ellipse(cx2+r2+4,cy2+3,r2*0.8,r2*0.5,0.5,0,7); c.fill(); }
    }
  }
  const terrBase=document.createElement('canvas'); terrBase.width=WW; terrBase.height=WH; // V21w: Stand VOR den gemalten 2D-Haeusern, Basis fuer die saubere 3D-Textur
  terrBase.getContext('2d').drawImage(terrC,0,0);
  drawForestStatic(c); // V21x: Baeume malen, bevor die Atmosphaere kommt, aber nur ins 2D-Bitmap
  drawBridgeStatic(c); // V21z: Bruecken-Gelaender nur in die flache Karte
  drawWrackStatic(c); // V21z: Panzer-Wracks nur in die flache Karte
  for(const t of S.towns) drawTownStatic(c,t);
  function atmoPass(c2,withTowns){ // V21w: Atmosphaere einmal fuer die 2D-Karte, einmal fuer die 3D-Textur ohne die gemalten Haeuser
  // V21h: Tiefen-Pass: weiche Schattenkanten suedoestlich und Lichtkanten nordwestlich von Wald und Huegeln
  {
    const flat=function(x,y){ return x>=0&&y>=0&&x<MW&&y<MH&&S.map[y*MW+x]!==TC.FOREST&&S.map[y*MW+x]!==TC.HILL; };
    c2.fillStyle='rgba(20,24,12,0.22)';
    for(let y=0;y<MH;y++) for(let x=0;x<MW;x++){
      const t=S.map[y*MW+x]; if(t!==TC.FOREST&&t!==TC.HILL) continue;
      const wx=x*TILE, wy=y*TILE;
      if(flat(x+1,y)) c2.fillRect(wx+TILE-1,wy+2,4,TILE-4); // Schattenkante nach Suedost
      if(flat(x,y+1)) c2.fillRect(wx+2,wy+TILE-1,TILE-4,4);
      if(flat(x+1,y+1)) c2.fillRect(wx+TILE-1,wy+TILE-1,4,4);
    }
    c2.fillStyle='rgba(255,246,214,0.13)';
    for(let y=0;y<MH;y++) for(let x=0;x<MW;x++){
      const t=S.map[y*MW+x]; if(t!==TC.FOREST&&t!==TC.HILL) continue;
      const wx=x*TILE, wy=y*TILE;
      if(flat(x-1,y)) c2.fillRect(wx,wy+2,2,TILE-4); // Lichtkante nach Nordwest
      if(flat(x,y-1)) c2.fillRect(wx+2,wy,TILE-4,2);
    }
    const lg=c2.createLinearGradient(0,0,WW,WH); // V21h: globales Licht, Sonne steht links oben
    lg.addColorStop(0,'rgba(255,240,200,0.10)');
    lg.addColorStop(0.5,'rgba(255,240,200,0)');
    lg.addColorStop(1,'rgba(20,26,40,0.10)');
    c2.fillStyle=lg; c2.fillRect(0,0,WW,WH);
  }
  // V21j: Rand-Abdunklung (Vignette): die Karte wirkt gerahmt und tiefer wie in modernen Spielen
  {
    const vg=c2.createRadialGradient(WW/2,WH/2,Math.min(WW,WH)*0.42,WW/2,WH/2,Math.max(WW,WH)*0.74);
    vg.addColorStop(0,'rgba(10,14,20,0)'); vg.addColorStop(1,'rgba(10,14,20,0.17)');
    c2.fillStyle=vg; c2.fillRect(0,0,WW,WH);
  }
  // V21: Wetter-Stimmung aus S.weather: klar, Daemmerung, bedeckt, Herbst, Regen, Nacht
  {
    const w=S.weather||'klar';
    if(w==='daemmerung'){ // Abenddaemmerung: kuehles Blau plus warmes Restlicht am Horizont
      c2.fillStyle='rgba(64,74,108,0.15)'; c2.fillRect(0,0,WW,WH);
      const wg=c2.createLinearGradient(0,0,0,WH*0.4); wg.addColorStop(0,'rgba(214,150,96,0.13)'); wg.addColorStop(1,'rgba(214,150,96,0)');
      c2.fillStyle=wg; c2.fillRect(0,0,WW,WH*0.4);
    } else if(w==='bedeckt'){ c2.fillStyle='rgba(96,100,104,0.10)'; c2.fillRect(0,0,WW,WH); } // bedeckter Himmel
    else if(w==='herbst'){ c2.fillStyle='rgba(186,126,44,0.08)'; c2.fillRect(0,0,WW,WH); } // Herbstlicht
    else if(w==='regen'){ // Regen: kuehles Grau, der Boden wirkt dunkler und nass
      c2.fillStyle='rgba(88,100,112,0.15)'; c2.fillRect(0,0,WW,WH);
      c2.fillStyle='rgba(30,40,52,0.09)'; c2.fillRect(0,0,WW,WH);
    } else if(w==='nacht'){ // Nacht: dunkelblauer Schleier, in den Orten leuchten warme Fenster
      const ng=c2.createLinearGradient(0,0,0,WH);
      ng.addColorStop(0,'rgba(14,22,52,0.44)'); ng.addColorStop(0.5,'rgba(10,16,40,0.38)'); ng.addColorStop(1,'rgba(16,24,54,0.44)');
      c2.fillStyle=ng; c2.fillRect(0,0,WW,WH);
      if(withTowns){ // V21w: gemalte Fenster-Punkte nur im 2D-Bitmap, die 3D-Haeuser haben eigene
      for(const t of S.towns){
        if(t.hq) continue; // Hauptquartiere bleiben dunkel
        const nr=mulberry32((t.x*97+t.y*31)>>>0);
        for(let i=0;i<3;i++){
          const fx=t.x*TILE+6+nr()*(TILE-16), fy=t.y*TILE+6+nr()*(TILE-16);
          c2.fillStyle='rgba(255,186,96,'+(0.30+nr()*0.30).toFixed(2)+')';
          c2.fillRect(fx,fy,3.5,3);
        }
      }
      }
    }
  }
  }
  atmoPass(c,true);
  terrC3=document.createElement('canvas'); terrC3.width=WW; terrC3.height=WH;
  const c3=terrC3.getContext('2d'); c3.drawImage(terrBase,0,0); atmoPass(c3,false); // V21w: die 3D-Textur zeigt den Boden ganz ohne die gemalten 2D-Haeuser
  terrMini=document.createElement('canvas'); terrMini.width=220; terrMini.height=125;
  const m=terrMini.getContext('2d');
  m.drawImage(terrC,0,0,220,125);
}
function drawTownStatic(c,t){
  const cx=t.x*TILE+16, cy=t.y*TILE+16;
  const rnd=mulberry32(t.x*31+t.y);
  const isW=!!(BIO[S.biome]&&BIO[S.biome].snow);
  c.fillStyle=isW?'rgba(30,38,40,0.25)':'rgba(15,18,10,0.22)';
  c.beginPath(); c.ellipse(cx,cy+16,76,18,0,0,7); c.fill();
  const houses=[[-174,-24],[0,-120],[174,-12],[-90,78],[72,84]]; // V22a: grosser Grundriss; V22at: die Haeuser wachsen auf das Dreifache, die Abstaende mit
  if(t.hq){ // V22bc: rund ums Hauptquartier stehen keine Dorf-Haeuser mehr, wirklich nur Hauptquartier, Werkstatt und Kaserne
    const qh=mulberry32(t.x*17+t.y*7); qh(); qh(); qh(); // V22bc: der Zufalls-Strom bleibt gleich lang, damit keine folgenden Zeichnungen verrutschen
    return; }
  for(const h of houses){
    const hx=cx+h[0], hy=cy+h[1], w=102+rnd()*24, hh=60+rnd()*18; // V22a: Haeuser deutlich groesser als die Figuren; V22at: im Wuchs der grossen Baracken
    if(isW){ // V17: Blockhuette: Holz-Balken, warmes Fenster, Schneedach
      c.fillStyle='rgba(15,20,22,0.35)'; c.fillRect(hx-6,hy+hh-9,w+12,18)
      c.fillStyle='#9a7648'; c.fillRect(hx,hy,w,hh);
      c.strokeStyle='rgba(70,52,30,0.6)'; c.lineWidth=1;
      for(let b2=1;b2<4;b2++){ c.beginPath(); c.moveTo(hx,hy+b2*hh/4); c.lineTo(hx+w,hy+b2*hh/4); c.stroke(); }
      const rg=c.createLinearGradient(hx,hy-22,hx,hy);
      rg.addColorStop(0,'#e8eef2'); rg.addColorStop(1,'#c6d2d8');
      c.fillStyle=rg;
      c.beginPath(); c.moveTo(hx-6,hy); c.lineTo(hx+w/2,hy-24); c.lineTo(hx+w+6,hy); c.closePath(); c.fill();
      c.fillStyle='rgba(255,245,250,0.95)'; c.fillRect(hx-6,hy-4,w+12,4);
      if(((hx*3+hy*7)|0)&1){ c.fillStyle='#ffd58c'; c.fillRect(hx+w*0.3,hy+10,8,10);
        c.strokeStyle='rgba(60,45,25,0.7)'; c.lineWidth=1; c.strokeRect(hx+w*0.3,hy+10,8,10); }
    } else {
      c.fillStyle='rgba(20,24,14,0.35)'; c.fillRect(hx-6,hy+hh-9,w+12,18)
      c.fillStyle='#c9b592'; c.fillRect(hx,hy,w,hh);
      const rg=c.createLinearGradient(hx,hy-22,hx,hy);
      rg.addColorStop(0, t.hq?'#8d6b4f':'#a1523d'); rg.addColorStop(1,'#6e3f30');
      c.fillStyle=rg;
      c.beginPath(); c.moveTo(hx-6,hy); c.lineTo(hx+w/2,hy-24); c.lineTo(hx+w+6,hy); c.closePath(); c.fill();
      c.fillStyle='rgba(255,220,150,0.5)'; c.fillRect(hx+w*0.3,hy+10,8,10); // V22at: das warme Fenster im dreifachen Mass
      // V19: Truember und Brandflecken um das Haus
      c.fillStyle='rgba(90,84,72,0.6)';
      for(let r2=0;r2<3;r2++){ c.fillRect(hx-8+rnd()*(w+16),hy+hh-2+rnd()*8,5,4); }
      if(rnd()<0.4){ c.fillStyle='rgba(30,26,20,0.30)'; c.beginPath(); c.ellipse(hx+w*0.5,hy+hh+6,w*0.7,8,0,0,7); c.fill(); }
    }
  }
  c.fillStyle='rgba(118,110,94,0.5)'; // V22a: sichtbare Stadt-Mitte, der Brunnen zeigt das Eroberungs-Ziel
  c.beginPath(); c.ellipse(cx,cy,16,9,0,0,7); c.fill();
  c.fillStyle='rgba(86,78,66,0.6)'; c.beginPath(); c.ellipse(cx,cy,7,4,0,0,7); c.fill();
  c.fillStyle='#a89a80'; c.fillRect(cx-10,cy-2,20,2); c.fillRect(cx-10,cy+2,20,2);
  c.fillStyle='#5d5344'; c.fillRect(cx-1.5,cy-8,3,16);
  if(t.hq){ c.fillStyle='#8d6b4f'; c.fillRect(cx-12,cy-8,24,16); c.fillStyle='#6e4f35'; c.fillRect(cx-15,cy-13,30,6);
    c.fillStyle='#4a3f2e'; c.fillRect(cx+21.5,cy-34,1.6,40); // V22ak: die Funk-Antenne des HQ wie im 3D-Betrachter
    c.fillRect(cx+18,cy-30,8.6,1.2); c.fillRect(cx+18,cy-22,8.6,1.2); c.fillRect(cx+18,cy-14,8.6,1.2); // die drei Querstreben
    c.fillStyle='#d8c89a'; c.fillRect(cx+21.5,cy-36.8,1.6,3); // die helle Spitze
  }
  if(isW){ // V17: Feuerstelle eingebrannt: Holzscheite im Schneering
    const fx=cx+34, fy=cy+20;
    c.fillStyle='rgba(215,228,232,0.9)';
    c.beginPath(); c.ellipse(fx,fy+3,11,5,0,0,7); c.fill();
    c.fillStyle='rgba(40,32,24,0.55)'; c.beginPath(); c.ellipse(fx,fy+2,8,3.6,0,0,7); c.fill();
    c.strokeStyle='#5a4632'; c.lineWidth=2.4;
    c.beginPath(); c.moveTo(fx-5,fy+2); c.lineTo(fx+5,fy-1); c.stroke();
    c.beginPath(); c.moveTo(fx-5,fy-1); c.lineTo(fx+5,fy+2); c.stroke();
    c.fillStyle='#7a603f'; c.fillRect(fx-4,fy+1,8,2);
  }
}
function worldToScreen(x,y){ if(KG3D.active()) return KG3D.project(x,y); return {x:(x-cam.x)*zoom, y:(y-cam.y)*zoom}; } // V21k: in 3D-Ansicht projiziert die Kamera
function screenToWorld(px,py){ if(KG3D.active()) return KG3D.pick(px,py); return {x:cam.x+px/zoom, y:cam.y+py/zoom}; } // V21k: Antippen durch den Strahl aufs Gelände

function drawCmdAura22p(c,list){ // V22p: die kleine goldene Raute ueber jeder Truppe mit Offiziers-Bonus, in der flachen Karte
  for(const sq of list){
    if(!cmdNear(S,sq)) continue;
    const sc22p=worldToScreen(sq.x,sq.y), fs22p=Math.max(zoom,0.72);
    c.fillStyle='#caa969';
    c.beginPath(); c.moveTo(sc22p.x,sc22p.y-24*fs22p); c.lineTo(sc22p.x+3.2*fs22p,sc22p.y-20*fs22p); c.lineTo(sc22p.x,sc22p.y-16*fs22p); c.lineTo(sc22p.x-3.2*fs22p,sc22p.y-20*fs22p); c.closePath(); c.fill();
  }
}
function drawVeh22al(c,sq,pal){ // V22al: die flachen Bilder der drei neuen Fahrzeuge aus dem 3D-Betrachter: der offene Jeep ohne Rohr, der Spähwagen mit kleinem Drehturm, der schwere Panzer gross und breit
  c.fillStyle='rgba(15,18,10,0.32)'; c.beginPath(); c.ellipse(3,8,15,6,0,0,7); c.fill(); // der Schatten am Boden wie bei allen Fahrzeugen
  const hg=c.createLinearGradient(0,-6,0,6);
  hg.addColorStop(0,pal.cloth2); hg.addColorStop(1,pal.cloth);
  if(sq.key==='jeep'){ // V22al: der offene Geländewagen: vier einzelne Räder, Windschutzscheibe, Sitzbank und das Ersatzrad hinten
    c.fillStyle='#2e2b24';
    c.fillRect(-10,-8.4,7,3.4); c.fillRect(2,-8.4,7,3.4); c.fillRect(-10,5,7,3.4); c.fillRect(2,5,7,3.4); // die vier offenen Räder, keine Ketten
    c.fillStyle=hg; cRoundRect(c,-12,-5.5,24,11,2.5); c.fill(); // der flache Wagenkasten
    c.fillStyle='rgba(215,235,240,0.55)'; c.fillRect(6.5,-5,2.6,10); // die Windschutzscheibe vor dem Fahrer
    c.fillStyle='rgba(30,26,18,0.85)'; c.fillRect(-10.5,-3.2,8,6.4); // die Sitzbank
    c.strokeStyle='rgba(40,36,26,0.9)'; c.lineWidth=1.6; c.beginPath(); c.arc(-16.4,0,3.2,0,7); c.stroke(); // das Ersatzrad hinten am Heck
    c.strokeStyle='rgba(255,246,214,0.25)'; c.lineWidth=1; c.beginPath(); c.moveTo(-12,-5.5); c.lineTo(12,-5.5); c.stroke(); // der helle Schein auf der Kante
  } else if(sq.key==='car'){ // V22al: der Spähwagen mit sechs Rädern und kleinem Drehturm
    c.fillStyle='#2e2b24';
    c.fillRect(-13,-9.4,6,3.6); c.fillRect(-3,-9.4,6,3.6); c.fillRect(7,-9.4,6,3.6); // die vordere, mittlere und hintere Achse
    c.fillRect(-13,5.8,6,3.6); c.fillRect(-3,5.8,6,3.6); c.fillRect(7,5.8,6,3.6);
    c.fillStyle=hg; cRoundRect(c,-14,-6.5,28,13,3); c.fill(); // die achtkantige Wanne
    c.fillStyle=HKIND.car; c.beginPath(); c.arc(0,0,5,0,7); c.fill(); // der kleine Drehturm
    c.strokeStyle=pal.weapon; c.lineWidth=2; c.beginPath(); c.moveTo(3.5,0); c.lineTo(13,0); c.stroke(); // das kurze Rohr
    c.strokeStyle='rgba(255,246,214,0.25)'; c.lineWidth=1; c.beginPath(); c.moveTo(-14,-6.5); c.lineTo(14,-6.5); c.stroke(); // der helle Schein auf der Kante
  }
}
function drawPanzer22at(c,sq,pal){ // V22at: der Panzer in der flachen Karte nach dem Cromwell aus dem 3D-Betrachter: Ketten, breite Wanne, rundlicher Drehturm und langes Rohr
  c.fillStyle='rgba(15,18,10,0.32)'; c.beginPath(); c.ellipse(3,10,24,9,0,0,7); c.fill(); // der Schatten am Boden wie bei allen Fahrzeugen
  c.fillStyle='#2e2b24';
  c.fillRect(-21,-16,42,7); c.fillRect(-21,9,42,7); // die beiden Ketten links und rechts
  c.strokeStyle='rgba(255,255,255,0.12)'; c.lineWidth=1;
  for(let i=-20;i<22;i+=5){ c.beginPath(); c.moveTo(i,-16); c.lineTo(i,-9); c.stroke(); c.beginPath(); c.moveTo(i,9); c.lineTo(i,16); c.stroke(); } // die Ketten-Glieder
  const hg=c.createLinearGradient(0,-10,0,10);
  hg.addColorStop(0,pal.cloth2); hg.addColorStop(1,pal.cloth);
  c.fillStyle=hg; cRoundRect(c,-19,-12,38,24,5); c.fill(); // die breite Wanne zwischen den Ketten
  c.save(); c.rotate((sq.turr===undefined)?0:(sq.turr-sq.face)); // V22au: der Turm dreht sich in der flachen Karte auf sein Ziel
  c.beginPath(); c.arc(-2,0,8,0,7); c.fill(); // der rundliche Drehturm
  c.strokeStyle=pal.weapon; c.lineWidth=2.6; c.beginPath(); c.moveTo(5,0); c.lineTo(26,0); c.stroke(); // das lange Rohr nach vorn
  c.fillStyle=pal.weapon; c.fillRect(25,-1.6,3.2,3.2); // die Rohr-Bremse an der Spitze
  c.restore(); // V22au: der Turm endet hier, Wanne und Antenne bleiben gerade
  c.fillStyle='rgba(255,246,214,0.25)'; c.fillRect(-19,-12,38,1.6); // der helle Schein auf der Kante
  c.strokeStyle='rgba(200,195,180,0.6)'; c.lineWidth=0.9; c.beginPath(); c.moveTo(-8,-12); c.lineTo(-8,-18); c.stroke(); // die Antenne auf dem Turm
}
function drawBuff22aw(c,sq,pal){ // V22aw: der Buffalo in der flachen Karte nach dem LVT aus dem 3D-Betrachter: breite Wanne, Bug-Keil, hoher Fahrerstand, Ketten, ohne Drehturm
  c.fillStyle='rgba(15,18,10,0.32)'; c.beginPath(); c.ellipse(3,11,26,10,0,0,7); c.fill(); // der Schatten am Boden wie bei allen Fahrzeugen
  c.fillStyle='#2e2b24';
  c.fillRect(-23,-17,46,7); c.fillRect(-23,10,46,7); // die beiden Ketten links und rechts
  c.strokeStyle='rgba(255,255,255,0.12)'; c.lineWidth=1;
  for(let i=-22;i<24;i+=5){ c.beginPath(); c.moveTo(i,-17); c.lineTo(i,-10); c.stroke(); c.beginPath(); c.moveTo(i,10); c.lineTo(i,17); c.stroke(); } // die Ketten-Glieder
  const hg=c.createLinearGradient(0,-10,0,10);
  hg.addColorStop(0,pal.cloth2); hg.addColorStop(1,pal.cloth);
  c.fillStyle=hg; cRoundRect(c,-21,-13,42,26,4); c.fill(); // die breite Wanne zwischen den Ketten
  c.fillStyle=HKIND[sq.key]||pal.helm; c.beginPath(); c.moveTo(21,-13); c.lineTo(27,-6); c.lineTo(27,7); c.lineTo(21,13); c.closePath(); c.fill(); // der Bug-Keil vorn, im Wasser schneidet er die Wellen
  c.fillStyle=pal.cloth2; cRoundRect(c,-19,-9,14,18,2); c.fill(); // der hohe Fahrerstand hinter dem Bug
  c.fillStyle='rgba(85,120,135,0.85)'; c.fillRect(-17,-7,10,4); c.fillRect(-17,0,10,4); // die Sichtscheiben des Fahrers
  c.strokeStyle=pal.weapon; c.lineWidth=2; c.beginPath(); c.moveTo(21,-5); c.lineTo(26,-3.5); c.stroke(); // das Bug-MG in der Kugel-Lafette
  c.fillStyle='rgba(255,246,214,0.25)'; c.fillRect(-21,-13,42,1.6); // der helle Schein auf der Kante
}
// V22ap: das Panzer-Bild mit Cromwell, Sherman und Panzer IV ist vollstaendig entfernt, der Nutzer will es nicht
function drawSquad(c,sq){
  const sc0=worldToScreen(sq.x,sq.y);
  if(sc0.x<-80||sc0.y<-80||sc0.x>vwpx()+80||sc0.y>vhpx()+80) return;
  const fs=Math.max(zoom,0.72);
  c.save(); c.translate(sc0.x,sc0.y); c.scale(fs,fs); c.rotate(0);
  const pal=squadPal(S,sq);
  if(sq.dead){
    const p=1-Math.min(1,sq.fdT/3);
    c.globalAlpha=0.5*p; c.fillStyle='#3a342a';
    c.beginPath(); c.ellipse(0,2,12,5,0.3,0,7); c.fill();
    c.globalAlpha=1; c.restore(); return;
  }
  if(SEL.indexOf(sq.id)>=0){
    c.strokeStyle='rgba(232,180,106,0.85)'; c.lineWidth=1.6/zoom*fs;
    c.shadowColor='rgba(232,180,106,0.8)'; c.shadowBlur=10;
    c.beginPath(); c.arc(0,0,17,0,7); c.stroke(); c.shadowBlur=0;
  }
  if(sq.key==='medi'){ // Sanitäter: leiser pulsierender Heilkreis
    const pu=0.5+0.5*Math.sin(S.time*3+sq.id*1.7);
    c.strokeStyle='rgba(140,215,150,'+(0.20+0.20*pu).toFixed(2)+')'; c.lineWidth=1.3;
    c.beginPath(); c.arc(0,0,15+3*pu,0,7); c.stroke();
  }
  if(sq.k.veh){
    c.save(); c.rotate(sq.face);
    // V22ap: das Panzer-Bild ist raus, jetzt zeichnen nur Jeep und Spähwagen ihr eigenes Bild
    if(sq.key==='jeep'||sq.key==='car'){ drawVeh22al(c,sq,pal); } // Jeep und Spähwagen zeichnen ihr eigenes Bild, die Panzer sind raus
    else if(sq.key==='tank'){ drawPanzer22at(c,sq,pal); } // V22at: der Panzer zeichnet sein eigenes Bild mit Ketten, Turm und Rohr
    else if(sq.key==='lvt'){ drawBuff22aw(c,sq,pal); } // V22aw: der Schwimmpanzer zeichnet sein eigenes Bild mit Bug-Keil und Ketten
    else{
    c.fillStyle='rgba(15,18,10,0.32)'; c.beginPath(); c.ellipse(3,8,15,6,0,0,7); c.fill(); // V21h: Fahrzeug-Schatten nach Suedost versetzt
    c.fillStyle='#2e2b24'; c.fillRect(-13,-9,26,4); c.fillRect(-13,5,26,4);
    c.strokeStyle='rgba(255,255,255,0.12)'; c.lineWidth=1;
    for(let i=-12;i<14;i+=5){ c.beginPath(); c.moveTo(i,-9); c.lineTo(i,-5); c.stroke(); c.beginPath(); c.moveTo(i,5); c.lineTo(i,9); c.stroke(); }
    const hg=c.createLinearGradient(0,-6,0,6);
    hg.addColorStop(0,pal.cloth2); hg.addColorStop(1,pal.cloth);
    c.fillStyle=hg;
    cRoundRect(c,-13,-6,26,12,4); c.fill();
    c.fillStyle=HKIND[sq.key]||pal.helm; c.beginPath(); c.arc(0,0,5.5,0,7); c.fill();
    c.strokeStyle=pal.weapon; c.lineWidth=2.2; c.beginPath(); c.moveTo(4,0); c.lineTo(17,0); c.stroke();
    c.fillStyle=pal.weapon; c.fillRect(16.4,-1.3,2.6,2.6); // V22b: Muendungsbremsse
    c.fillStyle='rgba(255,246,214,0.25)'; c.fillRect(-13,-6,26,1.6); // V22b: Lichtkante auf der Wanne
    c.strokeStyle='rgba(200,195,180,0.6)'; c.lineWidth=0.9; c.beginPath(); c.moveTo(-11,-6); c.lineTo(-11,-10); c.stroke(); // V22b: Antenne
    }
    c.restore();
  } else {
    const alive=Math.max(1,Math.ceil(sq.hp/sq.maxhp*sq.k.pl));
    const space=kSpace(sq).slice(0,alive);
    const shake=(sq.state==='flee')?Math.sin(S.time*22+sq.id)*1.8:0;
    c.translate(shake,0);
    for(const sp of space){
      if(sq.key==='mg') break; // V22f: das MG-Team zeichnet sich unten als echte WW2-Soldaten selbst
      const fx=sp[0], fy=sp[1];
      c.fillStyle='rgba(15,18,10,0.30)'; c.beginPath(); c.ellipse(fx+3,fy+4,6.4,3,0,0,7); c.fill(); // V21h: Schatten weiter nach Suedost, Licht kommt von Nordwest
      const bd=c.createLinearGradient(fx-4,fy-6,fx+4,fy+5);
      bd.addColorStop(0,pal.cloth2); bd.addColorStop(1,pal.cloth);
      c.fillStyle=bd; c.beginPath(); c.arc(fx,fy,4.6,0,7); c.fill();
      c.strokeStyle='rgba(0,0,0,0.28)'; c.lineWidth=0.8; c.beginPath(); c.moveTo(fx-3.4,fy+1.4); c.lineTo(fx+3.4,fy+1.4); c.stroke(); // V22b: Guertel
      c.fillStyle='#26221c'; c.fillRect(fx-1.9,fy+3.2,1.5,1.7); c.fillRect(fx+0.4,fy+3.2,1.5,1.7); // V22b: Stiefel
      if(sq.side==='e'){ // Tarnflecken der Wehrmacht auf dem Feldgrau
        c.fillStyle='rgba(30,42,30,0.45)';
        c.beginPath(); c.arc(fx-2.2,fy+1.5,1.1,0,7); c.arc(fx+2.4,fy-0.6,0.9,0,7); c.arc(fx+1.2,fy+2.4,0.8,0,7); c.fill();
      } else if(sq.key==='medi'){ // Sanitäter: weisser Kragenfleck mit rotem Kreuz
        c.fillStyle='#eceada'; c.fillRect(fx-1.7,fy+0.9,3.4,1.5);
        c.fillStyle='#c8413a'; c.fillRect(fx-0.9,fy+1.0,0.8,1.3);
      } else { // Kragenspiegel in der Waffenfarbe der Gattung
        const hk=HKIND[sq.key];
        if(hk){ c.fillStyle=hk; c.fillRect(fx-1.7,fy+0.9,3.4,1.5); }
      }
      c.fillStyle=(sq.key==='medi')?'#eceada':(HKIND[sq.key]||pal.helm); c.beginPath(); c.arc(fx-0.5,fy-1.6,2.5,0,7); c.fill();
      if(sq.key==='medi'){ c.fillStyle='#c8413a'; c.fillRect(fx-1.9,fy-1.85,2.7,0.55); c.fillRect(fx-0.8,fy-2.95,0.55,2.7); }
      c.strokeStyle='rgba(0,0,0,0.35)'; c.lineWidth=1; c.beginPath(); c.arc(fx-0.5,fy-1.6,2.5,1.0,2.2); c.stroke();
      c.beginPath(); c.moveTo(fx-3.4,fy-0.6); c.lineTo(fx+2.4,fy-0.9); c.stroke(); // V22b: Helmschild
      if(sq.key!=='mg'){ // V22e: das MG-Team fuehrt eine gemeinsame Waffe, die Schuetzen tragen kein Gewehr
        const a2=sq.face;
        c.strokeStyle=pal.weapon; c.lineWidth=1.4;
        c.beginPath(); c.moveTo(fx+Math.cos(a2)*3, fy+Math.sin(a2)*3);
        c.lineTo(fx+Math.cos(a2)*(sq.key==='at'?13:((sq.key==='smg')?7:10)), fy+Math.sin(a2)*(sq.key==='at'?13:((sq.key==='smg')?7:10))); c.stroke();
        if(sq.key==='smg'){ c.strokeStyle='#2c261e'; c.lineWidth=1.2; c.beginPath(); c.moveTo(fx+Math.cos(a2)*4.2,fy+Math.sin(a2)*4.2); c.lineTo(fx+Math.cos(a2)*2.2-Math.sin(a2)*1.6, fy+Math.sin(a2)*2.2+Math.cos(a2)*1.6); c.stroke(); } // V22aw: das Stangen-Magazin der Maschinenpistole
      }
    }
    if(sq.key==='mg'){ // V22e: das MG als echte Waffe: Dreibein, Lauf mit Kuehlrippen und Endkappe, Munitionskette aus Messing
      const aF22f=sq.face, cF22f=Math.cos(aF22f), sF22f=Math.sin(aF22f);
      const pt22f=function(lx,ly){ return [lx*cF22f-ly*sF22f, lx*sF22f+ly*cF22f]; };
      const helm22f=function(hx,hy,rotH){ // V22f: Helm je Seite: Wehrmacht mit Stahlhelm-Silhouette, Alliierte mit weitem Tellerhelm
        if(sq.side==='e'){
          c.fillStyle=pal.helm; c.beginPath(); c.ellipse(hx,hy,2.75,2.45,rotH,0,7); c.fill();
          c.strokeStyle='rgba(0,0,0,0.42)'; c.lineWidth=0.7; c.beginPath(); c.ellipse(hx,hy,2.75,2.45,rotH,0,7); c.stroke();
        } else {
          c.fillStyle=pal.helm; c.beginPath(); c.ellipse(hx,hy,3.3,2.85,rotH,0,7); c.fill();
          c.fillStyle='rgba(255,246,214,0.18)'; c.beginPath(); c.ellipse(hx,hy,2.1,1.8,rotH,0,7); c.fill();
          c.strokeStyle='rgba(0,0,0,0.42)'; c.lineWidth=0.7; c.beginPath(); c.ellipse(hx,hy,3.3,2.85,rotH,0,7); c.stroke();
        }
      };
      // V22f: der Schuetze liegt hinter der Waffe, laengs zur Feuer-Richtung
      const gn22f=pt22f(-5,0);
      c.fillStyle='rgba(15,18,10,0.30)'; c.beginPath(); c.ellipse(gn22f[0]+1.4,gn22f[1]+1.4,6,2.8,aF22f,0,7); c.fill();
      const bdP22f=c.createLinearGradient(gn22f[0]-2,gn22f[1]-3,gn22f[0]+2,gn22f[1]+3); bdP22f.addColorStop(0,pal.cloth2); bdP22f.addColorStop(1,pal.cloth);
      c.fillStyle=bdP22f; c.beginPath(); c.ellipse(gn22f[0],gn22f[1],4.5,2.2,aF22f,0,7); c.fill();
      if(sq.side==='e'){ c.fillStyle='rgba(30,42,30,0.5)'; c.beginPath(); c.arc(gn22f[0]-0.6,gn22f[1]+0.8,0.8,0,7); c.arc(gn22f[0]+0.8,gn22f[1]-0.7,0.7,0,7); c.fill(); }
      const ft22f=pt22f(-8.6,1.1), ft2f=pt22f(-8.6,-1.1);
      c.fillStyle='#26221c'; c.beginPath(); c.arc(ft22f[0],ft22f[1],1.05,0,7); c.fill();
      c.beginPath(); c.arc(ft2f[0],ft2f[1],1.05,0,7); c.fill();
      const hd22f=pt22f(-2.4,0);
      helm22f(hd22f[0],hd22f[1],aF22f);
      if(space.length>=2){ // V22f: der Lader kniet an der Kette, Patronenkiste daneben
        const ld22f=pt22f(-6.5,-5.2);
        c.fillStyle='rgba(15,18,10,0.30)'; c.beginPath(); c.ellipse(ld22f[0]+1.5,ld22f[1]+2,5,2.6,0,0,7); c.fill();
        const bdL22f=c.createLinearGradient(ld22f[0]-4,ld22f[1]-5,ld22f[0]+4,ld22f[1]+4); bdL22f.addColorStop(0,pal.cloth2); bdL22f.addColorStop(1,pal.cloth);
        c.fillStyle=bdL22f; c.beginPath(); c.arc(ld22f[0],ld22f[1],4.4,0,7); c.fill();
        c.strokeStyle='rgba(0,0,0,0.3)'; c.lineWidth=0.8; c.beginPath(); c.moveTo(ld22f[0]-3.4,ld22f[1]+1.8); c.lineTo(ld22f[0]+3.4,ld22f[1]+1.8); c.stroke();
        c.fillStyle='#26221c'; c.beginPath(); c.arc(ld22f[0]-1.8,ld22f[1]+4.4,1,0,7); c.arc(ld22f[0]+1.8,ld22f[1]+4.4,1,0,7); c.fill();
        const hdL22f=pt22f(-7.1,-8.6);
        helm22f(hdL22f[0],hdL22f[1],aF22f);
        c.fillStyle='#4a3d2b'; c.fillRect(ld22f[0]+2.5,ld22f[1]+0.5,4.6,3.2); // Patronenkiste
        c.strokeStyle='rgba(0,0,0,0.45)'; c.lineWidth=0.6; c.strokeRect(ld22f[0]+2.5,ld22f[1]+0.5,4.6,3.2);
      }
      if(space.length>=3){ // V22f: Beobachter mit Fernglas deckt die Flanke
        const ob22f=pt22f(-1.5,8);
        c.fillStyle='rgba(15,18,10,0.30)'; c.beginPath(); c.ellipse(ob22f[0]+1.5,ob22f[1]+2,5,2.6,0,0,7); c.fill();
        const bdB22f=c.createLinearGradient(ob22f[0]-4,ob22f[1]-5,ob22f[0]+4,ob22f[1]+4); bdB22f.addColorStop(0,pal.cloth2); bdB22f.addColorStop(1,pal.cloth);
        c.fillStyle=bdB22f; c.beginPath(); c.arc(ob22f[0],ob22f[1],4.2,0,7); c.fill();
        c.fillStyle='#26221c'; c.beginPath(); c.arc(ob22f[0]-1.8,ob22f[1]+4.2,1,0,7); c.arc(ob22f[0]+1.8,ob22f[1]+4.2,1,0,7); c.fill();
        const hdO22f=pt22f(-2.1,4.6);
        helm22f(hdO22f[0],hdO22f[1],aF22f);
        c.fillStyle='#2b2b2b'; c.beginPath(); c.arc(ob22f[0]+1.4,ob22f[1]-1.6,0.85,0,7); c.arc(ob22f[0]+2.8,ob22f[1]-1.3,0.85,0,7); c.fill(); // Fernglas
      }
      c.save(); c.rotate(sq.face);
      c.strokeStyle='rgba(230,220,190,0.9)'; c.lineWidth=1.5;
      c.beginPath(); // Lafette mit drei Beinen
      c.moveTo(5,0); c.lineTo(1.5,4.5);
      c.moveTo(5,0); c.lineTo(1.5,-4.5);
      c.moveTo(5,0); c.lineTo(-3.5,0);
      c.stroke();
      // V22g: Sandsack-Stellung wie bei Company of Heroes: das MG feuert ueber die Deckung
      for(let i22g=0;i22g<4;i22g++){
        const sy22g=-4.7+i22g*3.15;
        c.fillStyle=(i22g%2)?'#8a7c5c':'#95876a';
        cRoundRect(c,7.6,sy22g-1.35,4.2,2.7,1.2); c.fill();
        c.fillStyle='rgba(255,246,214,0.22)'; c.fillRect(7.9,sy22g-1.15,3.6,0.75);
        c.fillStyle='rgba(0,0,0,0.25)'; c.fillRect(7.9,sy22g+0.65,3.6,0.6);
      }
      c.strokeStyle=pal.weapon; c.lineWidth=2.1;
      c.beginPath(); c.moveTo(1.5,0); c.lineTo(13.5,0); c.stroke(); // Lauf
      c.strokeStyle='rgba(0,0,0,0.4)'; c.lineWidth=0.7;
      for(let i22e=0;i22e<4;i22e++){ c.beginPath(); c.moveTo(6.5+i22e*1.9,-1.4); c.lineTo(6.5+i22e*1.9,1.4); c.stroke(); } // Kuehlrippen
      c.fillStyle=pal.weapon; c.fillRect(-1,-1.7,4,3.4); // Gehaeuse
      c.fillRect(13,-1.15,1.8,2.3); // Endkappe
      c.strokeStyle='rgba(255,246,214,0.4)'; c.lineWidth=0.8;
      c.beginPath(); c.moveTo(2,-0.8); c.lineTo(12.5,-0.8); c.stroke(); // Glanzlinie auf dem Rohr
      c.strokeStyle='rgba(200,180,120,0.7)'; c.lineWidth=0.6;
      c.beginPath(); c.moveTo(0,-1.6); c.quadraticCurveTo(-3,-4,-6,-4.8); c.stroke(); // Munitionskette zum Lader
      c.fillStyle='#c9a54a'; // Messing-Patronen
      c.beginPath(); c.arc(-1.7,-2.3,0.95,0,7); c.fill();
      c.beginPath(); c.arc(-3.6,-3.7,0.95,0,7); c.fill();
      c.beginPath(); c.arc(-5.7,-4.5,0.95,0,7); c.fill();
      c.restore();
    }
    if(sq.key==='at'){
      c.strokeStyle='rgba(40,40,35,0.9)'; c.lineWidth=2.4;
      const a2=sq.face;
      c.beginPath(); c.moveTo(Math.cos(a2)*4,Math.sin(a2)*4); c.lineTo(Math.cos(a2)*16,Math.sin(a2)*16); c.stroke();
      c.fillStyle='rgba(230,220,190,0.6)'; c.fillRect(-3,4,8,3);
    }
    if(sq.key==='art'){
      const a2=sq.face;
      c.strokeStyle='rgba(30,30,26,0.95)'; c.lineWidth=3;
      c.beginPath(); c.moveTo(Math.cos(a2)*4,Math.sin(a2)*4); c.lineTo(Math.cos(a2)*18,Math.sin(a2)*18); c.stroke();
      c.fillStyle='rgba(60,45,28,0.85)'; c.beginPath(); c.arc(0,0,4.5,0,7); c.fill();
      c.fillStyle='rgba(230,220,190,0.5)'; c.fillRect(-7,-7,14,3);
      c.strokeStyle='rgba(40,32,22,0.9)'; c.lineWidth=1.6; // V22b: Raeder an der Haubitze
      c.beginPath(); c.arc(-4,4,3,0,7); c.stroke(); c.beginPath(); c.arc(4,4,3,0,7); c.stroke();
    }
    if(sq.key==='cmd'){
      c.strokeStyle='#e8d9b0'; c.lineWidth=1.2;
      c.beginPath(); c.moveTo(3,-5); c.lineTo(3,-20); c.stroke();
      const fw=Math.sin(S.time*3+sq.id)*1.5;
      c.fillStyle=sq.side==='p'?FACTIONS[S.fac].tint:'#a33c2e';
      c.beginPath(); c.moveTo(3,-20); c.lineTo(15+fw,-17); c.lineTo(3,-14); c.closePath(); c.fill();
    }
  }
  if(sq.lvl>0){ // Dienstwinkel: ein Winkel je Erfahrungs-Stufe
    c.strokeStyle='rgba(255,214,110,0.95)'; c.lineWidth=1.3;
    for(let i=0;i<sq.lvl;i++){
      c.beginPath();
      c.moveTo(-6+i*6,16); c.lineTo(-3+i*6,12.5); c.lineTo(0+i*6,16);
      c.stroke();
    }
  }
  const bw=20; // schmale Lebens- und Moral-Leiste
  c.fillStyle='rgba(8,10,6,0.5)'; c.fillRect(-bw/2,-18.5,bw,2.8); c.fillRect(-bw/2,-15,bw,2.4);
  const hp=sq.hp/sq.maxhp;
  c.fillStyle=hp>0.5?'#7fbf7f':(hp>0.25?'#d9a441':'#c4574a');
  c.fillRect(-bw/2+0.5,-18,(bw-1)*hp,1.9);
  const blink=(sq.state==='flee'&&Math.sin(S.time*10)>0)?0.35:1;
  c.globalAlpha=blink;
  c.fillStyle=sq.morale>55?'#8fb2d9':(sq.morale>30?'#d9a441':'#c4574a');
  c.fillRect(-bw/2+0.5,-14.5,(bw-1)*(sq.morale/100),1.5);
  c.globalAlpha=1;
  if(sq.state==='flee'){
    c.strokeStyle='rgba(245,245,240,0.9)'; c.lineWidth=1;
    c.beginPath(); c.moveTo(-2,5); c.lineTo(-2,-5); c.stroke();
    c.fillStyle='rgba(245,245,240,0.9)'; c.fillRect(-2,-5,6,4);
  }
  c.restore();
}
function kSpace(sq){
  if(sq.k.pl===1) return [[0,0]];
  if(sq.k.pl===2) return [[-7,3],[7,-3]];
  if(sq.k.pl===3) return [[-11,5],[11,5],[0,-7]];
  return [[-9,-8],[9,-8],[-9,8],[9,8]];
}
function drawFlag(c,x,y,side,fac){ // V21q: echte Landesfahne hissen: Briten, Kanada oder USA
  const w=15,h=10;
  if(side!=='p'){ c.fillStyle='#a33c2e'; c.fillRect(x,y,w,h); c.fillStyle='rgba(20,20,20,0.8)'; c.fillRect(x,y+3,w,1.5); c.fillRect(x,y+6,w,1.5); return; }
  if(fac==='usa'){
    c.fillStyle='#b22234'; c.fillRect(x,y,w,h);
    c.fillStyle='#f2f2f2';
    for(let i=1;i<7;i+=2) c.fillRect(x,y+i*h/7,w,h/7);
    c.fillStyle='#3c3b6e'; c.fillRect(x,y,w*0.42,h*0.55);
    return;
  }
  if(fac==='canada'){
    c.fillStyle='#d52b1e'; c.fillRect(x,y,w,h);
    c.fillStyle='#f2f2f2'; c.fillRect(x+w*0.25,y,w*0.5,h);
    c.fillStyle='#d52b1e'; c.fillRect(x+w*0.42,y+h*0.26,w*0.16,h*0.48);
    return;
  }
  c.fillStyle='#00247d'; c.fillRect(x,y,w,h);
  c.strokeStyle='#f2f2f2'; c.lineWidth=1.6;
  c.beginPath(); c.moveTo(x,y); c.lineTo(x+w,y+h); c.moveTo(x+w,y); c.lineTo(x,y+h); c.stroke();
  c.fillStyle='#f2f2f2'; c.fillRect(x+w*0.38,y,w*0.24,h); c.fillRect(x,y+h*0.36,w,h*0.28);
  c.fillStyle='#cf142b'; c.fillRect(x+w*0.45,y,w*0.10,h); c.fillRect(x,y+h*0.43,w,h*0.14);
}
function drawTownOverlay(c,t){
  const cx=t.x*TILE+16, cy=t.y*TILE+16;
  const sc=worldToScreen(cx,cy-30);
  if(sc.x<-100||sc.x>vwpx()+100||sc.y<-60||sc.y>vhpx()+60) return;
  // Fahne // V22c: in der Raum-Ansicht weht die Fahne als echter Koerper, das flache Bild bleibt der Karte vorbehalten
  if(!KG3D.active()){
  const pole=worldToScreen(cx-50,cy-26);
  c.strokeStyle='#3a342a'; c.lineWidth=1.5;
  c.beginPath(); c.moveTo(pole.x,pole.y); c.lineTo(pole.x,pole.y-20); c.stroke();
  const fw=Math.sin(S.time*2.4+t.x)*1.5;
  c.save(); c.translate(fw*0.5,0); // V21q: Fahne weht leicht im Wind
  drawFlag(c,pole.x,pole.y-20,t.owner,S.fac);
  c.restore();
  }
  // Eroberungsring
  if(t.cap<99.5){
    const rc=worldToScreen(cx,cy);
    c.strokeStyle='rgba(232,180,106,0.25)'; c.lineWidth=4;
    c.beginPath(); c.arc(rc.x,rc.y,64,0,7); c.stroke();
    let attacker=null;
    let p=false,e=false;
    for(const q of S.squads){
      if(q.dead||q.gone||q.state==='flee') continue;
      if(Math.hypot(q.x-cx,q.y-cy)<=CAPTURE_R){ if(q.side==='p')p=true; else e=true; }
    }
    if(p&&!e&&t.owner!=='p') attacker='p'; else if(e&&!p&&t.owner!=='e') attacker='e';
    if(attacker){
      c.strokeStyle=attacker==='p'?FACTIONS[S.fac].tint:'#d95f4a';
      c.lineWidth=4; c.shadowColor=c.strokeStyle; c.shadowBlur=8;
      c.beginPath(); c.arc(rc.x,rc.y,64,-Math.PI/2,-Math.PI/2+(1-t.cap/100)*Math.PI*2); c.stroke();
      c.shadowBlur=0;
    }
  }
  // Eroberungs-Zone: gestrichelter Kreis um das Ziel
  let nearOwn2=false;
  for(const q of S.squads){ if(q.side==='p'&&!q.dead&&!q.gone&&Math.hypot(q.x-cx,q.y-cy)<=220){ nearOwn2=true; break; } }
  if(t.owner!=='p'&&nearOwn2){ // V22a: der Kreis zeigt in beiden Ansichten, wie weit man muss
    c.save(); c.strokeStyle='rgba(232,180,106,0.55)'; c.lineWidth=2; c.setLineDash([7,7]);
    c.beginPath();
    for(let i=0;i<=32;i++){ const a2=i/32*Math.PI*2; const pz=worldToScreen(cx+Math.cos(a2)*CAPTURE_R,cy+Math.sin(a2)*CAPTURE_R); if(i===0) c.moveTo(pz.x,pz.y); else c.lineTo(pz.x,pz.y); }
    c.stroke(); c.setLineDash([]); c.restore();
  }
  // V21s: Blockade-Grund direkt am Ort als Chip anzeigen, nicht nur im Log
  if(t.owner!=='p'&&t.blkMsg){
    const bc=worldToScreen(cx,cy-70);
    if(bc.x>-160&&bc.x<vwpx()+160&&bc.y>-40&&bc.y<vhpx()+40){
      const txt=t.blkMsg==='feind'?'Feind hält die Mitte':'Bis zur Mitte vorrücken';
      c.save();
      c.font='600 11px system-ui,sans-serif';
      const tw=c.measureText(txt).width;
      c.fillStyle=t.blkMsg==='feind'?'rgba(122,26,18,0.92)':'rgba(96,66,14,0.92)';
      c.fillRect(bc.x-tw/2-8,bc.y-11,tw+16,22);
      c.fillStyle='#fff';
      c.textAlign='center'; c.textBaseline='middle';
      c.fillText(txt,bc.x,bc.y);
      c.textAlign='left'; c.textBaseline='alphabetic';
      c.restore();
    }
  }
}
function renderCore(){
  const vw=vwpx(), vh=vhpx();
  const k3=KG3D.active(); // V21k: 3D-Landschaft laeuft unten im GL-Canvas, Overlays bleiben 2D
  if(k3) KG3D.frame();
  ctx.setTransform(DPR,0,0,DPR,0,0);
  if(k3){ ctx.clearRect(0,0,vw,vh); } else { ctx.fillStyle='#12150f'; ctx.fillRect(0,0,vw,vh); }
  if(!S||!terrC){ requestAnimationFrame(render); return; }
  const cl=clampCamF(cam.x,cam.y,zoom,vw,vh); cam.x=cl.x; cam.y=cl.y;
  // FIX: Terrain-Bitmap ist 1:1 in Welt-Pixeln; der Ausschnitt zeigt genau den
  // Kamera-Bereich. Frueher stand hier cam.x*zoom, wodurch Figur und Karte
  // beim Scrollen auseinanderliefen.
  if(!k3){
  const ts=(terrC.width/WW)||1;
  const trs=terrainRectF(cam.x,cam.y,zoom,vw,vh,ts);
  ctx.drawImage(terrC,trs.sx,trs.sy,trs.sw,trs.sh, 0,0,vw,vh);
  }
  for(const id of SEL){
    const sq=byId(S,id);
    if(!sq||!sq.path) continue;
    ctx.strokeStyle='rgba(232,180,106,0.25)'; ctx.lineWidth=1.2; ctx.setLineDash([4,5]);
    ctx.beginPath(); const p0=worldToScreen(sq.x,sq.y); ctx.moveTo(p0.x,p0.y);
    for(let i=sq.pi;i<sq.path.length;i++){ const p=worldToScreen(sq.path[i].x,sq.path[i].y); ctx.lineTo(p.x,p.y); }
    ctx.stroke(); ctx.setLineDash([]);
  }
  // V17: Kurzsichtige Truppe gewaehlt: goldener Ring = eigene Sicht, blasser Ring = Schussweite
  for(const id of SEL){ const sq=byId(S,id);
    if(!sq||sq.side!=='p'||!(sq.key==='art'&&sightOf(S,sq)<6)) continue; // V22b: nur Artillerie zeigt Sicht und Schussweite
    const p0=worldToScreen(sq.x,sq.y);
    if(sq.k.sight){
      ctx.strokeStyle='rgba(255,214,120,0.95)'; ctx.lineWidth=1.6; ctx.setLineDash([7,5]);
      ctx.beginPath(); ctx.arc(p0.x,p0.y,sightOf(S,sq)*TILE*zoom,0,7); ctx.stroke();
      if(sq.k.rg){ ctx.strokeStyle='rgba(255,214,120,0.32)'; ctx.lineWidth=1.2; ctx.setLineDash([3,9]);
        ctx.beginPath(); ctx.arc(p0.x,p0.y,sq.k.rg*zoom,0,7); ctx.stroke(); }
      ctx.setLineDash([]);
    }
  }
  const drawList=S.squads.filter(function(q){
    if(q.gone||q.dead) return (q.side==='p'&&q.fdT<=8);
    return (q.side==='p')||squadVisibleF(S,q); // Feinde nur im Sichtfeld
  }).sort(function(a,b){ return a.y-b.y; });
  if(!k3){ // V21k: Gebaeude, Truppen und Orte zeichnet in 3D die Engine, in 2D der klassische Weg
  for(const b of S.bunkers){
    if(b.side==='e'&&!(tileFog(S,Math.floor(b.x/TILE),Math.floor(b.y/TILE))&2)) continue;
    drawBunker(ctx,b);
    drawBldHp22be(ctx,b); // V22be: der Kraft-Strich, sobald der Bunker leidet
  }
  for(const w of S.werks){
    if(w.side==='e'&&!(tileFog(S,Math.floor(w.x/TILE),Math.floor(w.y/TILE))&2)) continue;
    drawWerk(ctx,w);
    drawBldHp22be(ctx,w); // V22be: der Kraft-Strich, sobald die Werkstatt leidet
  }
  for(const h of S.houses){
    if(h.side==='e'&&!(tileFog(S,Math.floor(h.x/TILE),Math.floor(h.y/TILE))&2)) continue;
    drawHouse(ctx,h);
  }
  for(const k of S.kasernes){
    if(k.side==='e'&&!(tileFog(S,Math.floor(k.x/TILE),Math.floor(k.y/TILE))&2)) continue;
    drawKaserne(ctx,k);
    drawBldHp22be(ctx,k); // V22be: der Kraft-Strich, sobald die Kaserne leidet
  }
  for(const nb of (S.nebens||[])){ // V22ak: die Nebengebaeude in der flachen Karte
    if(nb.side==='e'&&!(tileFog(S,Math.floor(nb.x/TILE),Math.floor(nb.y/TILE))&2)) continue;
    drawNeben(ctx,nb);
  }
  for(const t of S.towers){
    if(t.side==='e'&&!(tileFog(S,Math.floor(t.x/TILE),Math.floor(t.y/TILE))&2)) continue;
    drawTower(ctx,t);
    drawBldHp22be(ctx,t); // V22be: der Kraft-Strich, sobald der Wachturm leidet
  }
  for(const r of (S.ruins||[])){ // V22be: die Ruinen gefallener Bauwerke bleiben stehen, Feind-Ruinen nur auf erkundeten Feldern
    if(r.side==='e'&&!(tileFog(S,Math.floor(r.x/TILE),Math.floor(r.y/TILE))&2)) continue;
    drawRuine22be(ctx,r);
  }
  for(const sq of drawList) drawSquad(ctx,sq);
  drawCmdAura22p(ctx,drawList); // V22p: die goldene Raute ueber der Truppe zeigt den Offiziers-Bonus auch in der flachen Karte
  drawBauHint(ctx); // V22ar: der Bau-Hinweis leuchtet ueber der eigenen Kaserne und Werkstatt
  }
  for(const t of S.towns){ // V22c: Eroberungs-Ring, Zone und Hinweis-Chip am Ort zeichnen in beiden Ansichten
    let nearOwn22=false;
    const tc22x=t.x*TILE+16, tc22y=t.y*TILE+16;
    for(const q of S.squads){ if(q.side==='p'&&!q.dead&&!q.gone&&Math.hypot(q.x-tc22x,q.y-tc22y)<=220){ nearOwn22=true; break; } }
    if(!(tileFog(S,t.x,t.y)&1)&&!nearOwn22) continue; // unerforschte Orte bleiben verborgen; V22a: eigene Truppen in der Naehe blenden den Ort auf
    drawTownOverlay(ctx,t);
  }
  for(const ar of S.arrows){
    const p=ar.t/ar.dur;
    const mid=worldToScreen(ar.x0+(ar.x1-ar.x0)*p, ar.y0+(ar.y1-ar.y0)*p);
    const lift=6*Math.sin(Math.PI*p);
    ctx.strokeStyle='rgba(245,230,200,0.85)'; ctx.lineWidth=1.4;
    ctx.beginPath(); ctx.moveTo(mid.x-lift*0.4,mid.y-lift-3); ctx.lineTo(mid.x,mid.y-lift); ctx.stroke();
  }
  for(const sp of S.sparks){
    const p=sp.t/sp.dur, pos=worldToScreen(sp.x,sp.y);
    if(sp.col==='bonus'){
      ctx.globalAlpha=1-p; ctx.strokeStyle='rgba(255,216,120,0.95)'; ctx.lineWidth=2;
      ctx.beginPath(); ctx.arc(pos.x,pos.y-8,3+p*26,0,7); ctx.stroke();
      ctx.beginPath(); ctx.arc(pos.x,pos.y-8,4+p*48,0.4,2.7); ctx.stroke(); ctx.globalAlpha=1;
    } else if(sp.col==='death'){
      ctx.globalAlpha=1-p; ctx.fillStyle='rgba(220,200,170,0.5)';
      ctx.beginPath(); ctx.arc(pos.x,pos.y,4+p*20,0,7); ctx.fill(); ctx.globalAlpha=1;
    } else if(sp.col==='heal'){ // Sanitäter: grünes Kreuz steigt auf
      ctx.globalAlpha=1-p; ctx.strokeStyle='rgba(140,220,150,0.95)'; ctx.lineWidth=1.7;
      const hy=pos.y-6-p*14;
      ctx.beginPath();
      ctx.moveTo(pos.x-3.2,hy); ctx.lineTo(pos.x+3.2,hy);
      ctx.moveTo(pos.x,hy-3.2); ctx.lineTo(pos.x,hy+3.2);
      ctx.stroke(); ctx.globalAlpha=1;
    } else if(sp.col==='rep'){ // Werkstatt: Schluessel-Emblem steigt auf
      ctx.globalAlpha=1-p; ctx.strokeStyle='rgba(255,196,110,0.95)'; ctx.lineWidth=1.6;
      const ry=pos.y-7-p*12;
      ctx.beginPath(); ctx.arc(pos.x,ry,2.6,0,7); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(pos.x,ry-4.6); ctx.lineTo(pos.x,ry-1.6);
      ctx.moveTo(pos.x-4.6,ry); ctx.lineTo(pos.x-1.6,ry);
      ctx.moveTo(pos.x+1.6,ry); ctx.lineTo(pos.x+4.6,ry);
      ctx.stroke(); ctx.globalAlpha=1;
    } else if(sp.col==='muzzle'){ // V22au: das Mündungsfeuer in der flachen Karte, an der Waffe Richtung Ziel
      const mzAu=(MUZ22au[sp.ak]||MUZ22au.inf);
      const au2=Math.atan2(sp.y1-sp.y,sp.x1-sp.x);
      const mp2=worldToScreen(sp.x+Math.cos(au2)*mzAu.o2, sp.y+Math.sin(au2)*mzAu.o2);
      const fr2=1-p, rr2=mzAu.r*(0.55+fr2)*Math.max(zoom,0.72);
      ctx.globalAlpha=Math.min(1,fr2*1.5);
      ctx.fillStyle='rgba(255,240,180,0.95)';
      ctx.beginPath(); ctx.arc(mp2.x,mp2.y,rr2,0,7); ctx.fill();
      ctx.strokeStyle='rgba(255,170,70,0.9)'; ctx.lineWidth=1.3;
      for(let s2=-1;s2<=1;s2++){ const aa2=au2+s2*0.5; ctx.beginPath(); ctx.moveTo(mp2.x,mp2.y); ctx.lineTo(mp2.x+Math.cos(aa2)*rr2*2.2,mp2.y+Math.sin(aa2)*rr2*2.2); ctx.stroke(); }
      ctx.globalAlpha=1;
    } else {
      ctx.globalAlpha=1-p; ctx.strokeStyle='rgba(255,220,150,0.9)'; ctx.lineWidth=1.4;
      const a=sp.t*22+sp.x;
      ctx.beginPath(); ctx.moveTo(pos.x+Math.cos(a)*3,pos.y+Math.sin(a)*3);
      ctx.lineTo(pos.x-Math.cos(a)*4,pos.y-Math.sin(a)*4); ctx.stroke(); ctx.globalAlpha=1;
    }
  }
  // Ortsnamen
  if(LABELS){ // V21u: mit dem Aa-Knopf bleibt die Karte vollkommen frei von Schrift
  ctx.font='700 11px system-ui,sans-serif'; ctx.textAlign='center';
  for(const t of S.towns){
    const cx=t.x*TILE+16, cy=t.y*TILE+16;
    const sc=worldToScreen(cx,cy+40);
    if(sc.x<-60||sc.x>vw+60||sc.y<-20||sc.y>vh+20) continue;
    if(!(tileFog(S,t.x,t.y)&1)) continue;
    ctx.fillStyle='rgba(10,12,8,0.55)';
    const wtxt=ctx.measureText(t.name).width;
    cRoundRect(ctx,sc.x-wtxt/2-5,sc.y-10,wtxt+10,14,5); ctx.fill();
    ctx.fillStyle=t.owner==='p'?'#cfe2f3':(t.hq?'#f3c8b0':'#e8dcc0');
    ctx.fillText(t.name,sc.x,sc.y+1);
  }
  }
  if(S.biome==='winter') drawWinterFires(vw,vh);
  if(PIOBUILD){ // V18: Baustellen-Marker, solange der Pionier unterwegs ist
    const bp=worldToScreen(PIOBUILD.x,PIOBUILD.y);
    ctx.save(); ctx.translate(bp.x,bp.y);
    ctx.strokeStyle='rgba(232,180,106,0.9)'; ctx.lineWidth=2;
    ctx.setLineDash([5,4]);
    ctx.beginPath(); ctx.arc(0,0,2*TILE*zoom,0,7); ctx.stroke();
    ctx.setLineDash([]);
    ctx.font='16px system-ui'; ctx.fillStyle='rgba(232,180,106,0.95)';
    ctx.fillText('🔨',-8,-8-2*TILE*zoom);
    ctx.restore();
  }
  if(S.rally){ // V22ah: Sammelpunkt-Markierung, gestrichelter Kreis mit Punkt
    for(const rb of ['kas','werk']){
      const rp=S.rally[rb]; if(!rp) continue;
      const rs=worldToScreen(rp.x,rp.y);
      if(rs.x<-40||rs.x>vw+40||rs.y<-40||rs.y>vh+40) continue;
      ctx.save();
      ctx.strokeStyle='rgba(233,180,106,0.9)'; ctx.lineWidth=2; ctx.setLineDash([4,4]);
      ctx.beginPath(); ctx.arc(rs.x,rs.y,14,0,7); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle='#e9b46a';
      ctx.beginPath(); ctx.arc(rs.x,rs.y,3,0,7); ctx.fill();
      ctx.restore();
    }
  }
  if(!k3) drawFog(ctx,vw,vh); // V21k: in 3D steckt der Nebel in den Gelände-Ecken
  if(S.weather==='regen') drawRain(vw,vh); // V21: Regen-Striche ueber dem Feld
  if(S.weather==='nacht'){ ctx.fillStyle='rgba(12,18,42,0.16)'; ctx.fillRect(0,0,vw,vh); } // V21: Nacht-Schleier ueber den Truppen
  // Abendlicht
  const eg=ctx.createLinearGradient(0,0,0,vh);
  eg.addColorStop(0,'rgba(255,178,98,0.10)'); eg.addColorStop(0.45,'rgba(255,178,98,0)');
  eg.addColorStop(1,'rgba(46,42,84,0.13)');
  ctx.fillStyle=eg; ctx.fillRect(0,0,vw,vh);
  const sg2=ctx.createRadialGradient(vw*0.85,vh*0.06,10,vw*0.85,vh*0.06,vh*0.8);
  sg2.addColorStop(0,'rgba(255,199,120,0.12)'); sg2.addColorStop(1,'rgba(255,199,120,0)');
  ctx.fillStyle=sg2; ctx.fillRect(0,0,vw,vh);
  const vg=ctx.createRadialGradient(vw/2,vh/2,Math.min(vw,vh)*0.5,vw/2,vh/2,Math.max(vw,vh)*0.8);
  vg.addColorStop(0,'rgba(0,0,0,0)'); vg.addColorStop(1,'rgba(8,10,6,0.28)');
  ctx.fillStyle=vg; ctx.fillRect(0,0,vw,vh);
  // Auswahl-Rahmen sichtbar machen (Touch und Maus)
  if(downInfo&&downInfo.box&&downInfo.box.w>8){
    ctx.save();
    ctx.fillStyle='rgba(159,194,236,0.14)';
    ctx.fillRect(downInfo.box.x,downInfo.box.y,downInfo.box.w,downInfo.box.h);
    ctx.strokeStyle='rgba(159,194,236,0.95)'; ctx.lineWidth=1.5; ctx.setLineDash([7,4]);
    ctx.strokeRect(downInfo.box.x,downInfo.box.y,downInfo.box.w,downInfo.box.h);
    ctx.restore();
  } else if(downInfo&&downInfo.boxing){ // Langdruck: bereit, Ring zeigt es
    ctx.save();
    ctx.strokeStyle='rgba(232,180,106,0.9)'; ctx.lineWidth=2; ctx.setLineDash([5,4]);
    ctx.beginPath(); ctx.arc(downInfo.x,downInfo.y,16,0,7); ctx.stroke();
    ctx.restore();
  }
  drawMini();
  requestAnimationFrame(render);
}
// V17: Blockhuetten-Feuer im Winter: Flammen flackern in Echtzeit, Rauch steigt, Funken spruehen
function drawWinterFires(vw,vh){
  if(!S||S.biome!=='winter') return;
  for(const t of S.towns){
    if(!(tileFog(S,t.x,t.y)&2)) continue; // nur im eigenen Nebel-Fenster sichtbar
    const fx=t.x*TILE+50, fy=t.y*TILE+36;
    const p=worldToScreen(fx,fy);
    if(p.x<-40||p.y<-40||p.x>vw+40||p.y>vh+40) continue;
    const ph=(S.time||0)*7+t.x*3+t.y;
    const fl=0.82+0.18*Math.sin(ph)+0.08*Math.sin(ph*2.7); // Flackern
    const g=ctx.createRadialGradient(p.x,p.y,1,p.x,p.y,20*fl+6);
    g.addColorStop(0,'rgba(255,186,100,0.42)'); g.addColorStop(0.55,'rgba(255,150,70,0.18)'); g.addColorStop(1,'rgba(255,150,70,0)');
    ctx.fillStyle=g; ctx.beginPath(); ctx.arc(p.x,p.y,26*fl+6,0,7); ctx.fill();
    ctx.fillStyle='rgba(255,138,52,0.9)';
    ctx.beginPath(); ctx.moveTo(p.x-5*fl,p.y+4); ctx.quadraticCurveTo(p.x-2,p.y-7*fl,p.x,p.y-13*fl);
    ctx.quadraticCurveTo(p.x+2,p.y-7*fl,p.x+5*fl,p.y+4); ctx.closePath(); ctx.fill();
    ctx.fillStyle='rgba(255,215,120,0.95)';
    ctx.beginPath(); ctx.moveTo(p.x-2.6*fl,p.y+4); ctx.quadraticCurveTo(p.x-1,p.y-3*fl,p.x,p.y-6.5*fl);
    ctx.quadraticCurveTo(p.x+1,p.y-3*fl,p.x+2.6*fl,p.y+4); ctx.closePath(); ctx.fill();
    for(let i=0;i<2;i++){ // Rauchwoelkchen
      const rp=((S.time||0)*0.22+i*0.5+t.x)%1;
      ctx.fillStyle='rgba(212,222,226,'+(0.30*(1-rp)).toFixed(3)+')';
      ctx.beginPath(); ctx.arc(p.x+Math.sin(ph*0.6+i)*3,p.y-15-rp*26,2.5+rp*4,0,7); ctx.fill();
    }
    const rp2=((S.time||0)*0.5+t.y)%1; // Funke
    ctx.fillStyle='rgba(255,205,95,'+(0.75*(1-rp2)).toFixed(3)+')';
    ctx.beginPath(); ctx.arc(p.x+Math.sin(ph*1.3)*2,p.y-7-rp2*13,1.1,0,7); ctx.fill();
  }
}
function drawRain(vw,vh){ // V21: fallender Regen, rein aus der Spielzeit berechnet
  ctx.strokeStyle='rgba(190,208,228,0.34)'; ctx.lineWidth=1;
  for(let i=0;i<46;i++){
    const x=((i*173+S.time*180)%(vw+80))-40;
    const y=((i*307+S.time*460)%(vh+140))-70;
    ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x-7,y+18); ctx.stroke();
  }
}
function drawFog(c,vw,vh){
  if(!S||!S.fog) return;
  const x0=Math.max(0,Math.floor(cam.x/TILE)), y0=Math.max(0,Math.floor(cam.y/TILE));
  const x1=Math.min(MW-1,Math.ceil((cam.x+vw/zoom)/TILE)), y1=Math.min(MH-1,Math.ceil((cam.y+vh/zoom)/TILE));
  for(let ty=y0;ty<=y1;ty++) for(let tx=x0;tx<=x1;tx++){
    const f=S.fog[ty*MW+tx];
    if(f&2) continue;
    // V18: einmal aufgeklärt bleibt aufgeklärt: Rekrut gar nicht, Veteran leicht, Elite etwas dunkler
    const dd=(S.diff||1);
    const exA=(dd<=0.7)?0:((dd<=1.1)?0.22:0.42);
    const fa=(f&1)?exA:0.93;
    if(fa<=0) continue;
    c.fillStyle='rgba(7,9,6,'+fa+')';
    const p=worldToScreen(tx*TILE,ty*TILE);
    c.fillRect(p.x-0.5,p.y-0.5,TILE*zoom+1,TILE*zoom+1);
  }
}
function drawBunker(c,b){
  const p=worldToScreen(b.x,b.y);
  if(p.x<-60||p.y<-60||p.x>vwpx()+60||p.y>vhpx()+60) return;
  const fs=Math.max(zoom,0.72);
  if(b.flak){ drawFlak22ax(c,b,p,fs); return; } // V22ax: die Flak-Stellung hat ihr eigenes Bild
  c.save(); c.translate(p.x,p.y); c.scale(fs,fs);
  c.fillStyle='rgba(15,18,12,0.4)'; c.beginPath(); c.ellipse(2,6,15,7,0,0,7); c.fill();
  c.fillStyle=b.side==='p'?'#8d857a':'#77695d';
  c.beginPath(); c.ellipse(0,0,13,8,0,0,7); c.fill();
  c.fillStyle=b.side==='p'?'#a79d8f':'#8a7a6d';
  c.beginPath(); c.ellipse(0,-2,11,6,0,0,7); c.fill();
  c.fillStyle='#6d6353';
  for(let i=-2;i<=2;i++){ c.beginPath(); c.ellipse(i*5.2,4.6,3.1,2.1,0,0,7); c.fill(); }
  c.strokeStyle=(b.side==='p')?'rgba(159,194,236,0.85)':'rgba(226,149,131,0.85)';
  c.lineWidth=1; c.beginPath(); c.ellipse(0,1,14,8.5,0,0,7); c.stroke();
  if(S&&b.occ){ // V22aj: das MG in der Scharte, sobald der Bunker besetzt ist
    c.fillStyle='#3f4348'; c.fillRect(11.2,-2.7,5.6,1.8);
    c.fillStyle='#2c2f33'; c.fillRect(16.4,-3.1,1.5,2.4);
  }
  if(b.side==='p'&&S&&b.occ){
    const o=byId(S,b.occ);
    if(o&&!o.dead&&!o.gone&&o.inBun===b){
      c.fillStyle='#9fc2ec'; c.beginPath(); c.arc(0,-7.5,3.4,0,7); c.fill();
      c.fillStyle='#e6d9ac'; c.fillRect(-1.5,-4.5,3,6);
      c.strokeStyle='rgba(159,194,236,0.9)'; c.beginPath(); c.arc(0,-6,8.5,0,7); c.stroke();
    }
  }
  c.restore();
}
function drawFlak22ax(c,b,p,fs){ // V22ax: die Flak-Stellung in der flachen Karte: Bettung, Sockel, geneigtes Rohr mit Muendungsbremse, Schild und Munitionskasten wie im 3D-Betrachter
  c.save(); c.translate(p.x,p.y); c.scale(fs,fs);
  c.fillStyle='rgba(15,18,12,0.4)'; c.beginPath(); c.ellipse(2,6,16,8,0,0,7); c.fill();
  c.fillStyle=b.side==='p'?'#6f7478':'#5c6064'; // die staeherne Bettung
  c.beginPath(); c.ellipse(0,0,14,9,0,0,7); c.fill();
  c.fillStyle=b.side==='p'?'#82878c':'#6d7176';
  c.beginPath(); c.ellipse(0,-1,12,7,0,0,7); c.fill();
  c.fillStyle='#4b4f54'; c.fillRect(-3.4,-2.6,6.8,4.6); // der Sockel
  c.strokeStyle=(b.side==='p')?'rgba(159,194,236,0.85)':'rgba(226,149,131,0.85)';
  c.lineWidth=1; c.beginPath(); c.ellipse(0,1,15,9.5,0,0,7); c.stroke();
  c.strokeStyle='#3d4147'; c.lineWidth=2.6; c.beginPath(); c.moveTo(0,-3); c.lineTo(-8.6,-12.2); c.stroke(); // V22ax: das Rohr zeigt nach Norden, 35 Grad hoch
  c.fillStyle='#b08d3c'; c.save(); c.translate(-8.6,-12.2); c.rotate(-0.61); c.fillRect(-1.7,-2.4,3.4,3.6); c.restore(); // die messingfarbene Muendungsbremse
  c.fillStyle='#5c6157'; c.fillRect(-8.6,-4.2,3.2,2.6); // das Schild
  c.fillStyle='#6b5233'; c.fillRect(-11.5,3.4,3.2,2.6); c.fillRect(8.3,3.4,3.2,2.6); // die zwei Munitionskasten
  if(b.side==='p'&&S&&b.occ){
    const o=byId(S,b.occ);
    if(o&&!o.dead&&!o.gone&&o.inBun===b){
      c.fillStyle='#9fc2ec'; c.beginPath(); c.arc(0,-7.5,3.4,0,7); c.fill();
      c.fillStyle='#e6d9ac'; c.fillRect(-1.5,-4.5,3,6);
      c.strokeStyle='rgba(159,194,236,0.9)'; c.beginPath(); c.arc(0,-6,8.5,0,7); c.stroke();
    }
  }
  c.restore();
}
function drawWerk(c,w){
  const p=worldToScreen(w.x,w.y);
  if(p.x<-170||p.y<-170||p.x>vwpx()+170||p.y>vhpx()+170) return;
  const fs=Math.max(zoom,0.72)*3; // V22as: die Werkstatt in echtem Wuchs (Recherche: Standard-Halle 15x30 m)
  c.save(); c.translate(p.x,p.y); c.scale(fs,fs);
  c.fillStyle='rgba(15,18,12,0.4)'; c.beginPath(); c.ellipse(2,7,17,8,0,0,7); c.fill();
  // V22ak: Halle mit Pultdach wie die Fabrik im 3D-Betrachter
  c.fillStyle=w.side==='p'?'#7d7466':'#6d6357';
  c.beginPath(); c.moveTo(-15,4); c.lineTo(-15,-6); c.lineTo(15,-9.5); c.lineTo(15,4); c.closePath(); c.fill();
  c.fillStyle=w.side==='p'?'#948a79':'#857a6d';
  c.beginPath(); c.moveTo(-15,-6); c.lineTo(15,-9.5); c.lineTo(15,-13.5); c.lineTo(-15,-10); c.closePath(); c.fill();
  c.strokeStyle='rgba(30,26,20,0.5)'; c.lineWidth=1;
  for(let i=0;i<3;i++){ c.beginPath(); c.moveTo(-15,-1.8+i*1.9); c.lineTo(15,-5.3+i*1.9); c.stroke(); } // V22ak: waagerechte Wand-Lamellen statt der alten Dach-Planken
  // Werkstor und beleuchtetes Fenster
  c.fillStyle='#3a352c'; c.fillRect(-4,0.5,8,3.5);
  c.fillStyle='rgba(255,214,140,0.9)'; c.fillRect(6.5,-6.5,3,4); // V22ak: das Fenster sitzt an der flacheren Wand
  // Seitenfluegel und Kranarm
  c.fillStyle='#8a7452'; c.fillRect(-22,-4,7,8);
  c.strokeStyle='rgba(50,42,30,0.85)'; c.lineWidth=1.4;
  c.beginPath(); c.moveTo(17,-4); c.lineTo(23,-13); c.lineTo(26,-13); c.stroke();
  // Team-Ring und Schluessel-Schild
  c.strokeStyle=(w.side==='p')?'rgba(159,194,236,0.9)':'rgba(226,149,131,0.9)';
  c.lineWidth=1.4; c.beginPath(); c.ellipse(0,1,19.5,11,0,0,7); c.stroke();
  c.strokeStyle=(w.side==='p')?'rgba(255,196,110,0.95)':'rgba(232,150,120,0.9)'; c.lineWidth=1.5;
  c.beginPath(); c.arc(0,-17,3,0,7); c.stroke();
  c.beginPath();
  c.moveTo(0,-21.4); c.lineTo(0,-19.6);
  c.moveTo(-4.4,-17); c.lineTo(-2.5,-17);
  c.moveTo(2.5,-17); c.lineTo(4.4,-17);
  c.stroke();
  c.restore();
}
function drawHouse(c,h){
  const p=worldToScreen(h.x,h.y);
  if(p.x<-170||p.y<-170||p.x>vwpx()+170||p.y>vhpx()+170) return;
  const fs=Math.max(zoom,0.72)*3; // V22as: das Nachschubhaus in echtem Wuchs (Recherche: Baracke rund 6x14 m)
  c.save(); c.translate(p.x,p.y); c.scale(fs,fs);
  c.fillStyle='rgba(15,18,12,0.4)'; c.beginPath(); c.ellipse(2,7,18,8,0,0,7); c.fill();
  // flaches Laengery mit Satteldach
  c.fillStyle=h.side==='p'?'#7a7263':'#6a6154';
  c.fillRect(-17,-6,34,11);
  c.fillStyle=h.side==='p'?'#948a79':'#857a6d';
  c.beginPath(); c.moveTo(-15,-6); c.lineTo(0,-13); c.lineTo(15,-6); c.closePath(); c.fill();
  c.fillStyle='#755734'; c.fillRect(-2.2,-14.6,4.4,2.2); // V22ak: der Firstbalken des Depots
  c.strokeStyle='rgba(255,246,214,0.28)'; c.lineWidth=1.4; // V21h: Lichtkante am Dach nach Nordwest
  c.beginPath(); c.moveTo(0,-13); c.lineTo(-15,-6); c.stroke();
  c.strokeStyle='rgba(20,24,14,0.30)'; c.lineWidth=1.4; // V21h: Schattenkante am Dach nach Suedost
  c.beginPath(); c.moveTo(0,-13); c.lineTo(15,-6); c.stroke();
  c.strokeStyle='rgba(28,24,18,0.5)'; c.lineWidth=0.8;
  for(let i=1;i<4;i++){ c.beginPath(); c.moveTo(-15+i*7.5,-6.4); c.lineTo(-15+i*7.5,-0.4); c.stroke(); }
  // Kistenstapel vor dem Tor
  c.fillStyle='#8a6a3f'; c.fillRect(-6,5,6,4); c.fillRect(-2,5,6,4);
  c.fillStyle='#a5824f'; c.fillRect(-7,9,7,3); c.fillRect(3,8,5,3);
  c.fillStyle='#3a352c'; c.fillRect(-7,0.5,14,4.6); // V22ak: das breite Rolltor des Depots nach Sueden
  c.fillStyle='rgba(90,76,60,0.85)';
  c.fillRect(-7,1.8,14,0.5); c.fillRect(-7,3.0,14,0.5); // V22ak: die zwei Lamellen des Rolltors
  c.fillStyle='#5c4a35'; c.beginPath(); c.ellipse(12,2.6,2.4,2.4,0,0,7); c.fill(); // V22ak: das Fass neben dem Rolltor
  // LKW andeutungsweise
  c.fillStyle=h.side==='p'?'#4c6a4c':'#5c4a3a'; c.fillRect(14,3,7,5);
  c.fillStyle='rgba(255,214,140,0.85)'; c.fillRect(15.5,0.5,4,2);
  // Team-Ring
  c.strokeStyle=(h.side==='p')?'rgba(159,194,236,0.85)':'rgba(226,149,131,0.85)';
  c.lineWidth=1.2; c.beginPath(); c.ellipse(0,3,21,11,0,0,7); c.stroke();
  c.restore();
}
function drawKaserne(c,k){
  const p=worldToScreen(k.x,k.y);
  if(p.x<-170||p.y<-170||p.x>vwpx()+170||p.y>vhpx()+170) return;
  const fs=Math.max(zoom,0.72)*3; // V22as: die Kaserne in echtem Wuchs (Recherche: Baracke 6x24 m, Nissen-Huette 9 m)
  c.save(); c.translate(p.x,p.y); c.scale(fs,fs);
  c.fillStyle='rgba(15,18,12,0.4)'; c.beginPath(); c.ellipse(2,8,21,9,0,0,7); c.fill();
  // langes Unterkunftshaus mit zwei Dachreihen
  c.fillStyle=k.side==='p'?'#6f6a5c':'#5f5a4e';
  c.fillRect(-20,-8,40,14);
  c.fillStyle=k.side==='p'?'#8b8070':'#7c7266';
  c.beginPath(); c.moveTo(-21,-8); c.lineTo(0,-15); c.lineTo(21,-8); c.closePath(); c.fill();
  c.strokeStyle='rgba(255,246,214,0.28)'; c.lineWidth=1.6; // V21h: Lichtkante am Dach nach Nordwest
  c.beginPath(); c.moveTo(0,-15); c.lineTo(-21,-8); c.stroke();
  c.strokeStyle='rgba(20,24,14,0.30)'; c.lineWidth=1.6; // V21h: Schattenkante am Dach nach Suedost
  c.beginPath(); c.moveTo(0,-15); c.lineTo(21,-8); c.stroke();
  c.strokeStyle='rgba(28,24,18,0.45)'; c.lineWidth=0.8;
  for(let i=-2;i<=2;i++){ c.beginPath(); c.moveTo(i*8,-8.5); c.lineTo(i*8,-1.5); c.stroke(); }
  // Fensterreihen
  c.fillStyle='rgba(255,224,150,0.9)';
  for(let i=-2;i<=2;i++) c.fillRect(i*7-1.5,2.5,3,3);
  // Tuer + kleine Fahne
  c.fillStyle='#3a352c'; c.fillRect(-2.5,3.5,5,4.5);
  c.strokeStyle='#5c4a35'; c.lineWidth=1.2;
  c.beginPath(); c.moveTo(12,-15); c.lineTo(12,-26); c.stroke();
  c.fillStyle=k.side==='p'?FACTIONS[S.fac].tint:'#a45240'; // V22as: die kleine Fahne an der Kaserne zeigt die Farbe der eigenen Armee
  c.beginPath(); c.moveTo(12,-26); c.lineTo(19,-23.5); c.lineTo(12,-21); c.closePath(); c.fill();
  // Team-Ring
  c.strokeStyle=(k.side==='p')?'rgba(159,194,236,0.85)':'rgba(226,149,131,0.85)';
  c.lineWidth=1.2; c.beginPath(); c.ellipse(0,4,24,12,0,0,7); c.stroke();
  c.restore();
}
function drawNeben(c,nb){ // V22ak: das Nebengebaeude in der flachen Karte: Bretterschuppen mit Pultdach, Kammertuer und Feuerholz
  const p=worldToScreen(nb.x,nb.y);
  if(p.x<-150||p.y<-150||p.x>vwpx()+150||p.y>vhpx()+150) return;
  const fs=Math.max(zoom,0.72)*3; // V22as: auch der Schuppen waechst auf sein echtes Mass
  c.save(); c.translate(p.x,p.y); c.scale(fs,fs);
  c.fillStyle='rgba(15,18,12,0.4)'; c.beginPath(); c.ellipse(1.5,5,11,5.5,0,0,7); c.fill();
  c.fillStyle=nb.side==='p'?'#7a6f5c':'#6b6152';
  c.fillRect(-9,-4,18,9);
  c.fillStyle=nb.side==='p'?'#8a7a5e':'#7c6d55';
  c.beginPath(); c.moveTo(-9,-4); c.lineTo(9,-6.5); c.lineTo(9,-9.5); c.lineTo(-9,-7); c.closePath(); c.fill(); // das Pultdach-Band
  c.fillStyle='#4a4038'; c.fillRect(-2,0.5,4.5,4.5); // die Kammertuer
  c.fillStyle='#5c4a35'; c.fillRect(-6.5,4,3.5,2); c.fillStyle='#8a6a3f'; c.fillRect(-6.2,3,2.9,1.2); // das Feuerholz
  c.strokeStyle=(nb.side==='p')?'rgba(159,194,236,0.85)':'rgba(226,149,131,0.85)';
  c.lineWidth=1.1; c.beginPath(); c.ellipse(0,2,12,7,0,0,7); c.stroke();
  c.restore();
}
function drawBauHint(c){ // V22ar: klarer Hinweis ueber der eigenen Kaserne und Werkstatt: antippen und bauen
  if(!S||!started) return;
  if(BUIOPEN&&BUIBLD){ // V22as: das angetippte Bau-Gebaeude bleibt gold leuchtend markiert, solange sein Menue offen ist
    const p=worldToScreen(BUIBLD.x,BUIBLD.y);
    if(p.x>-240&&p.y>-300&&p.x<vwpx()+240&&p.y<vhpx()+240){
      const pul=0.5+0.5*Math.sin(Date.now()*0.004);
      const fs=Math.max(zoom,0.72);
      c.save(); c.translate(p.x,p.y); c.scale(fs,fs);
      c.strokeStyle='rgba(255,196,110,'+(0.55+0.4*pul).toFixed(3)+')';
      c.lineWidth=3.2;
      c.beginPath(); c.ellipse(0,2,86,46,0,0,7); c.stroke();
      c.strokeStyle='rgba(255,226,160,0.3)';
      c.lineWidth=1.4;
      c.beginPath(); c.ellipse(0,2,96,52,0,0,7); c.stroke();
      c.restore();
    }
    return;
  }
  if(SEL.length||BUIOPEN||PLACING||RALLY) return;
  const pul=0.5+0.5*Math.sin(Date.now()*0.004);
  const one=function(b,txt,ty){
    const p=worldToScreen(b.x,b.y);
    if(p.x<-160||p.y<-160||p.x>vwpx()+160||p.y>vhpx()+160) return;
    const fs=Math.max(zoom,0.72);
    c.save(); c.translate(p.x,p.y); c.scale(fs,fs);
    c.strokeStyle='rgba(255,196,110,'+(0.3+0.5*pul).toFixed(3)+')';
    c.lineWidth=2;
    c.beginPath(); c.ellipse(0,2,80,42,0,0,7); c.stroke(); // V22as: der Hinweis-Ring waechst mit den groesseren Gebaeuden
    c.font='bold 13px sans-serif'; c.textAlign='center'; c.textBaseline='middle';
    const w2=c.measureText(txt).width/2+9;
    c.fillStyle='rgba(24,18,10,0.85)';
    c.fillRect(-w2,ty-11,w2*2,20);
    c.strokeStyle='rgba(255,196,110,0.55)'; c.lineWidth=1;
    c.strokeRect(-w2,ty-11,w2*2,20);
    c.fillStyle='rgba(255,226,160,0.97)';
    c.fillText(txt,0,ty-1);
    c.restore();
  };
  for(const k of S.kasernes){ if(k.side==='p') one(k,'Antippen: Truppen bauen',-100); }
  for(const w of S.werks){ if(w.side==='p') one(w,'Antippen: Fahrzeuge bauen',-78); }
}
function drawRuine22be(c,r){ // V22be: die Ruine eines gefallenen Bauwerks in der flachen Karte: Schutt, geborstene Stummel, verkohlte Balken, Rauch
  const p=worldToScreen(r.x,r.y);
  if(p.x<-70||p.y<-70||p.x>vwpx()+70||p.y>vhpx()+70) return;
  const fs=Math.max(zoom,0.72), sc=(r.typ==='werk')?1.3:((r.typ==='kaserne')?1.15:((r.typ==='turm')?0.6:((r.typ==='flak')?0.85:1)));
  c.save(); c.translate(p.x,p.y); c.scale(fs*sc,fs*sc);
  c.fillStyle='rgba(12,12,10,0.35)'; c.beginPath(); c.ellipse(2,5,16,8,0,0,7); c.fill(); // die Brand-Wunde im Boden
  c.fillStyle='#4a4238'; c.beginPath(); c.ellipse(0,2,13,6.5,0,0,7); c.fill(); // der Schutt-Buckel
  c.fillStyle='#3a332c'; c.beginPath(); c.ellipse(-3,3.4,7,3.6,0,0,7); c.fill();
  c.fillStyle='#6e675e'; c.fillRect(-11,-4,4.4,6.2); // der geborstene Stumpf West
  c.fillStyle='#5d564d'; c.fillRect(6.6,-2.4,4.2,4.6); // der Stumpf Ost
  c.fillStyle='#7a4a3a'; c.fillRect(-5.4,-1.8,3,2.2); c.fillRect(1.8,-0.6,2.4,1.8); // die Ziegel-Brocken
  c.strokeStyle='#2a251f'; c.lineWidth=1.6; // die verkohlten Balken
  c.beginPath(); c.moveTo(-8,1); c.lineTo(7,-2.6); c.moveTo(-6,4.4); c.lineTo(5,3.2); c.moveTo(-2,-2.8); c.lineTo(3.4,0.8); c.stroke();
  const ra22be=S?((S.time-r.born)%3):0; // V22be: Rauch steigt leise auf, immer zur gleichen Uhrzeit an der gleichen Stelle
  if(S&&S.time-r.born<45&&ra22be<2.6){ c.globalAlpha=0.32*(1-ra22be/2.6); c.fillStyle='#9a958c'; c.beginPath(); c.arc(0,-3-ra22be*7,2.2+ra22be*1.6,0,7); c.fill(); c.globalAlpha=1; }
  c.restore();
}
function drawBldHp22be(c,b){ // V22be: der Kraft-Strich ueber einem angeschossenen Bauwerk, nur solange es leidet
  if(!b||!b.maxhp||b.hp>=b.maxhp) return;
  const p=worldToScreen(b.x,b.y);
  const fs=Math.max(zoom,0.72), w=30*fs, y0=p.y-24*fs;
  c.fillStyle='rgba(20,20,18,0.55)'; c.fillRect(p.x-w/2-1,y0-1,w+2,5);
  c.fillStyle='#d8b45a'; c.fillRect(p.x-w/2,y0,w*Math.max(0,b.hp/b.maxhp),3);
}
function drawTower(c,t){
  const p=worldToScreen(t.x,t.y);
  if(p.x<-60||p.y<-80||p.x>vwpx()+60||p.y>vhpx()+60) return;
  const fs=Math.max(zoom,0.72);
  c.save(); c.translate(p.x,p.y); c.scale(fs,fs);
  c.fillStyle='rgba(15,18,12,0.38)'; c.beginPath(); c.ellipse(3,8,13,6,0,0,7); c.fill();
  // X-Beine mit Querstreben (Holzturm)
  c.strokeStyle='#6b4f33'; c.lineWidth=2.6;
  c.beginPath(); c.moveTo(-8,7); c.lineTo(-4.5,-10); c.moveTo(8,7); c.lineTo(4.5,-10); c.stroke();
  c.strokeStyle='rgba(40,28,16,0.55)'; c.lineWidth=1.3;
  for(let i=0;i<3;i++){ const yy=3-i*4.2; c.beginPath(); c.moveTo(-6.6+i*0.6,yy); c.lineTo(6.6-i*0.6,yy-0.6); c.stroke(); }
  // Plattform mit Bruestung
  c.fillStyle='#8a6b45'; c.fillRect(-12,-15,24,5);
  c.fillStyle='#a5825a'; c.fillRect(-12,-15,24,2);
  // kleines Dach
  c.fillStyle='#5d4531'; c.beginPath(); c.moveTo(-10,-15); c.lineTo(0,-23); c.lineTo(10,-15); c.closePath(); c.fill();
  // Besatzung: kleine Figur auf der Plattform
  if(t.side==='p'&&S&&t.occ){
    const o=byId(S,t.occ);
    if(o&&!o.dead&&!o.gone&&o.inBun===t){
      c.fillStyle='#9fc2ec'; c.beginPath(); c.arc(0,-18.5,3.1,0,7); c.fill();
      c.fillStyle='#e6d9ac'; c.fillRect(-1.5,-16.5,3,4.5);
      c.strokeStyle='rgba(159,194,236,0.9)'; c.lineWidth=1;
      c.beginPath(); c.arc(0,-18,7.5,0,7); c.stroke();
    }
  }
  c.strokeStyle=(t.side==='p')?'rgba(159,194,236,0.85)':'rgba(226,149,131,0.85)';
  c.lineWidth=1; c.beginPath(); c.ellipse(0,4,13,7.5,0,0,7); c.stroke();
  c.restore();
}

function cRoundRect(c,x,y,w,h,r){

  c.beginPath();
  c.moveTo(x+r,y); c.lineTo(x+w-r,y); c.quadraticCurveTo(x+w,y,x+w,y+r);
  c.lineTo(x+w,y+h-r); c.quadraticCurveTo(x+w,y+h,x+w-r,y+h);
  c.lineTo(x+r,y+h); c.quadraticCurveTo(x,y+h,x,y+h-r);
  c.lineTo(x,y+r); c.quadraticCurveTo(x,y,x+r,y); c.closePath();
}
function drawMini(){
  mctx.clearRect(0,0,220,125);
  mctx.drawImage(terrMini,0,0);
  // Sichtnebel auf der Minimap: nur Erkundetes zeigen
  if(S.fog){
    for(let ty=0;ty<MH;ty++) for(let tx=0;tx<MW;tx++){
      const f=S.fog[ty*MW+tx];
      if(f&2) continue;
      mctx.fillStyle=(f&1)?'rgba(5,6,4,0.55)':'rgba(5,6,4,0.9)';
      mctx.fillRect(tx/MW*220,ty/MH*125,220/MW+0.7,125/MH+0.7);
    }
  }
  for(const t of S.towns){
    if(!(tileFog(S,t.x,t.y)&1)) continue;
    const x=t.x/MW*220, y=t.y/MH*125;
    mctx.fillStyle=t.owner==='p'?FACTIONS[S.fac].tint:'#b04a38';
    mctx.fillRect(x-3,y-3,6,6);
    mctx.strokeStyle='rgba(20,20,15,0.8)'; mctx.lineWidth=1; mctx.strokeRect(x-3,y-3,6,6);
    if(t.cap<99.5){ mctx.strokeStyle='#e8b46a'; mctx.strokeRect(x-4.5,y-4.5,9,9); }
  }
  for(const b of S.bunkers){
    if(b.side==='e'&&!(tileFog(S,Math.floor(b.x/TILE),Math.floor(b.y/TILE))&1)) continue;
    mctx.fillStyle=b.side==='p'?'#cfc3ad':'#a58571';
    mctx.fillRect(b.x/WW*220-2,b.y/WH*125-2,4,4);
  }
  for(const w of S.werks){
    if(w.side==='e'&&!(tileFog(S,Math.floor(w.x/TILE),Math.floor(w.y/TILE))&1)) continue;
    mctx.fillStyle=w.side==='p'?'#e6c78a':'#c2a46f';
    mctx.fillRect(w.x/WW*220-2,w.y/WH*125-2,4,4);
  }
  for(const h of S.houses){
    if(h.side==='e'&&!(tileFog(S,Math.floor(h.x/TILE),Math.floor(h.y/TILE))&1)) continue;
    mctx.fillStyle=h.side==='p'?'#d9b06c':'#b8975d';
    mctx.fillRect(h.x/WW*220-2,h.y/WH*125-2,4,4);
  }
  for(const k of S.kasernes){
    if(k.side==='e'&&!(tileFog(S,Math.floor(k.x/TILE),Math.floor(k.y/TILE))&1)) continue;
    mctx.fillStyle=k.side==='p'?'#8fae7c':'#7d9a6c';
    mctx.fillRect(k.x/WW*220-2,k.y/WH*125-2,4,4);
  }
  for(const t of S.towers){
    if(t.side==='e'&&!(tileFog(S,Math.floor(t.x/TILE),Math.floor(t.y/TILE))&1)) continue;
    mctx.fillStyle=t.side==='p'?'#cfd8e3':'#d9b0a2';
    mctx.fillRect(t.x/WW*220-1.5,t.y/WH*125-1.5,3,3);
  }
  for(const nb of (S.nebens||[])){ // V22ak: die Nebengebaeude auf der Minimap
    if(nb.side==='e'&&!(tileFog(S,Math.floor(nb.x/TILE),Math.floor(nb.y/TILE))&1)) continue;
    mctx.fillStyle=nb.side==='p'?'#b39a72':'#c2a884';
    mctx.fillRect(nb.x/WW*220-1.5,nb.y/WH*125-1.5,3,3);
  }
  for(const sq of S.squads){
    if(sq.dead||sq.gone) continue;
    if(sq.side==='e'&&!squadVisibleF(S,sq)) continue;
    const x=sq.x/WW*220, y=sq.y/WH*125;
    mctx.fillStyle=sq.side==='p'?'#9fc2ec':'#e29583';
    mctx.beginPath(); mctx.arc(x,y,sq.key==='cmd'?3.4:2.2,0,7); mctx.fill();
  }
  mctx.strokeStyle='rgba(255,235,200,0.75)'; mctx.lineWidth=1;
  mctx.strokeRect(cam.x/WW*220,cam.y/WH*125,(vwpx()/zoom)/WW*220,(vhpx()/zoom)/WH*125);
}

// ============ Eingabe ============
function hitSquad(wx,wy){
  let best=null, bd=26/Math.max(zoom,0.72);
  for(const sq of S.squads){
    if(sq.dead||sq.gone) continue;
    if(sq.side==='e'&&!squadVisibleF(S,sq)) continue; // Nebel: Unsichtbares nicht antreffbar
    const d=Math.hypot(sq.x-wx,sq.y-wy);
    if(d<bd){ bd=d; best=sq; }
  }
  return best;
}
function mySquads(){ return fighting(S,'p').map(function(q){ return q.id; }); }
function issueMove(wx,wy){
  const res=commandMove(S,SEL,wx,wy,'p');
  if(!res.ok) pushMsg(S,'Diese Truppe gehorcht nicht: Sie ist aufgerieben oder flieht.');
}
function applyZoom(factor,px,py){
  if(KG3D.active()){ KG3D.zoomBy(factor); return; } // V21k: Zoom greift in 3D auf die Kamera-Distanz
  const vw=vwpx(), vh=vhpx();
  const minZ=Math.max(0.24,(vw/WW)*0.92,(vh/WH)*0.92);
  const nz=zoomAtF(cam.x,cam.y,zoom,factor,(px===undefined?vw/2:px),(py===undefined?vh/2:py),minZ,MAXIZ);
  zoom=nz.z; cam.x=nz.x; cam.y=nz.y;
  const cl=clampCamF(cam.x,cam.y,zoom,vw,vh); cam.x=cl.x; cam.y=cl.y;
}
cv.addEventListener('contextmenu',function(e){ // V22ar: die rechte Maustaste loest die gewaehlte Einheit wieder los
  e.preventDefault();
  if(!S||!started) return;
  if(SEL.length){ SEL=[]; if(GROUP) groupOff(); pushMsg(S,'Rechtsklick: Auswahl aufgelöst.'); }
});
cv.addEventListener('pointerdown',function(e){
  if(!S||!started) return;
  if(BUIOPEN) closeBuildPop(); // Karte antippen: Bau-Fenster ist sofort weg
  if(e.pointerType!=='mouse') pointers[e.pointerId]=canPt(e);
  if(Object.keys(pointers).length>=2){ pinchPrev=null; downInfo=null; return; }
  const pd=canPt(e);
  downInfo={ id:e.pointerId, x:pd.x, y:pd.y, lx:pd.x, ly:pd.y,
             btn:e.button, type:e.pointerType, moved:false, box:null, shift:e.shiftKey,
             t0:Date.now(), boxing:false };
  try{ cv.setPointerCapture(e.pointerId); }catch(err){}
});
function countTouch(){ let n=0; for(const k in pointers) n++; return n; }
cv.addEventListener('pointermove',function(e){
  if(!S||!started) return;
  if(pointers[e.pointerId]) pointers[e.pointerId]=canPt(e);
  if(Object.keys(pointers).length>=2){ pinchPrev=doPinch(pinchPrev); return; }
  if(!downInfo) return;
  const p=canPt(e);
  const dxx=p.x-downInfo.x, dyy=p.y-downInfo.y;
  if(Math.hypot(dxx,dyy)>9) downInfo.moved=true;
  // LANGDRUCK: Finger ruhig halten (0,35 s) -> Auswahl-Rahmen ohne Knopf
  if(downInfo.type==='touch'&&!downInfo.moved&&!downInfo.boxing&&(Date.now()-downInfo.t0)>=350){
    downInfo.boxing=true; downInfo.x=p.x; downInfo.y=p.y; downInfo.lx=p.x; downInfo.ly=p.y;
  }
  if(downInfo.boxing){ // Rahmen zeichnen
    downInfo.box={x:Math.min(downInfo.x,p.x),y:Math.min(downInfo.y,p.y),w:Math.abs(p.x-downInfo.x),h:Math.abs(p.y-downInfo.y)};
    return;
  }
  if(!downInfo.moved) return;
  if((downInfo.type==='touch'&&!GROUP)||downInfo.btn===1){
    if(KG3D.active()){ KG3D.panBy(downInfo.lx-p.x,downInfo.ly-p.y); } // V21k: Finger schiebt die 3D-Kamera
    else { cam.x-=(p.x-downInfo.lx)/zoom; cam.y-=(p.y-downInfo.ly)/zoom; }
    downInfo.lx=p.x; downInfo.ly=p.y;
  } else if(downInfo.btn===0||(downInfo.type==='touch'&&GROUP)){
    downInfo.box={x:Math.min(downInfo.x,p.x),y:Math.min(downInfo.y,p.y),w:Math.abs(dxx),h:Math.abs(dyy)};
  }
});
function doPinch(prev){
  const ids=Object.keys(pointers);
  if(ids.length<2) return null;
  const a=pointers[ids[0]], b=pointers[ids[1]];
  const mx=(a.x+b.x)/2, my=(a.y+b.y)/2;
  const dist=Math.hypot(a.x-b.x,a.y-b.y);
  if(prev&&prev.dist>8&&dist>8){
    const factor=dist/prev.dist;
    applyZoom(factor, mx, my);
    if(KG3D.active()){ KG3D.panBy(prev.mx-mx,prev.my-my); } // V21k: Zwei-Finger-Schwenken in 3D
    else { cam.x-=(mx-prev.mx)/zoom; cam.y-=(my-prev.my)/zoom; }
  }
  return {mx:mx,my:my,dist:dist};
}
window.addEventListener('pointerup',function(e){ delete pointers[e.pointerId]; pinchPrev=null; });
window.addEventListener('pointercancel',function(e){ delete pointers[e.pointerId]; pinchPrev=null; });
cv.addEventListener('pointerup',function(e){
  delete pointers[e.pointerId]; pinchPrev=null;
  if(!downInfo||!S||!started){ downInfo=null; return; }
  if(downInfo.id!==e.pointerId){ return; }
  if(downInfo.type==='mouse'&&downInfo.btn!==0){ downInfo=null; return; } // V22ar: rechte und mittlere Maustaste geben keine Befehle, nur die linke
  const pp=canPt(e), px=pp.x, py=pp.y;
  if(downInfo.box&&downInfo.box.w>8){
    const ids=[];
    for(const sq of fighting(S,'p')){
      const s2=worldToScreen(sq.x,sq.y); // V21k: Bildschirm-Position der Truppe, in 2D und 3D gleich
      if(s2.x>=downInfo.box.x&&s2.x<=downInfo.box.x+downInfo.box.w&&s2.y>=downInfo.box.y&&s2.y<=downInfo.box.y+downInfo.box.h) ids.push(sq.id);
    }
    if(GROUP){ for(const id of ids){ if(SEL.indexOf(id)<0) SEL.push(id); } }
    else SEL=ids.length?ids:[];
    downInfo=null; return;
  }
  if(downInfo.boxing){ downInfo=null; return; } // Langdruck ohne Zug: kein Befehl
  if(!downInfo.moved){
    const w=screenToWorld(px,py);
    if(RALLY){ setRally(S,RALLYK,w.x,w.y); RALLY=false; downInfo=null; return; } // V22ah: Sammelpunkt auf der Karte angetippt
    if(PLACING){
      if(PLACINGK==='werk') placeWerk(w.x,w.y);
      else if(PLACINGK==='house') placeHouse(w.x,w.y);
      else if(PLACINGK==='kas') placeKaserne(w.x,w.y);
      else if(PLACINGK==='neben') placeNeben(w.x,w.y); // V22ak: das Nebengebaeude am getippten Platz
      else pioOrderBuild(PLACINGK==='tower'?'tower':(PLACINGK==='flak'?'flak':'bunker'),w.x,w.y); // V18: Pionier läuft erst hin, V22ax: auch zur Flak-Stellung
      downInfo=null; return;
    }
    const hit=hitSquad(w.x,w.y);
    if(!SEL.length){ // Gebaeude-Prioritaet: Kaserne/Werkstatt/Nachschubhaus ohne Auswahl oeffnen ihr Menue
      const ksT=ownKasAt(S,w.x,w.y), wsT=ownWerkAt(S,w.x,w.y), hsT=ownHouseAt(S,w.x,w.y);
      if(ksT){ BUIBLD={x:ksT.x,y:ksT.y}; openBuildPop('kas'); downInfo=null; return; } // V22as: das angetippte Gebaeude bekommt seine goldene Markierung
      if(wsT){ BUIBLD={x:wsT.x,y:wsT.y}; openBuildPop('werk'); downInfo=null; return; }
      if(hsT){ pushMsg(S,'Nachschubhaus: +2,0 🔩 und +0,7 ⛽ pro Sekunde, solange es steht.'); downInfo=null; return; }
    }
    if(hit&&hit.side==='p'&&hit.state!=='flee'){
      if(downInfo.shift||GROUP){
        const ix=SEL.indexOf(hit.id);
        if(ix>=0) SEL.splice(ix,1); else SEL.push(hit.id); // Gruppen-Modus: antippen waehlt an und ab
      } else if(SEL.indexOf(hit.id)>=0){
        SEL=[]; // V22ae: eine gewaehlte Truppe noch mal antippen: die ganze Auswahl loest sich auf
        pushMsg(S,'Auswahl aufgelöst.');
      } else SEL=[hit.id];
    } else if(hit&&hit.side==='e'){
      if(SEL.length&&fighting(S,'p').some(function(q){ return SEL.indexOf(q.id)>=0; })){
        commandAttack(S,SEL,hit.id);
        pushMsg(S,'Angriffsbefehl auf '+kindLabel(S,hit)+' erteilt.');
        if(GROUP){ groupOff(); } // V18e: Befehl gegeben, Auswahl-Modus endet von selbst
      } else SEL=[hit.id];
    } else if(hit&&hit.side==='p'&&hit.state==='flee'){
      SEL=[hit.id]; pushMsg(S,'Diese Truppe flieht und hört auf keine Befehle.');
    } else {
      // Freies Feld oder Bunker
      const bn=(!hit&&SEL.length)?(ownBunkerAt(S,w.x,w.y)||ownTowerAt(S,w.x,w.y)):null;
      if(bn){
        const occ=bn.occ?byId(S,bn.occ):null;
        if(occ&&SEL.length===1&&SEL[0]===occ.id){ exitBunker(S,occ); SEL=[occ.id]; pushMsg(S,kindLabel(S,occ)+' verlässt den '+BNAM(S,bn)+'.'); if(GROUP){ groupOff(); } }
        else if(!occ&&enterBunkerIds(S,SEL,bn)){ pushMsg(S,'Truppe rückt in den '+BNAM(S,bn)+' ein.'+(bn.tower?' Hohe Warte: +35 % Reichweite, 40 % Schutz.':' Feuer aus Deckung (50 % Schutz).')); if(GROUP){ groupOff(); } } // V18e: Befehl endet den Auswahl-Modus
      } else if(SEL.length){
        // V18e: In der Gruppe das Ziel antippen: Die Gruppe marschiert sofort los
        if(GROUP){ groupOff(); pushMsg(S,'Gruppe losgeschickt: '+SEL.length+(SEL.length===1?' Trupp':' Trupps')+' marschiert zum Ziel.'); }
        issueMove(w.x,w.y);
      } else SEL=[];
    }
  }
  downInfo=null;
});
cv.addEventListener('wheel',function(e){
  if(!S||!started) return;
  e.preventDefault();
  const wp=canPt(e);
  applyZoom((e.deltaY<0?1.15:0.87), wp.x, wp.y);
},{passive:false});
window.addEventListener('keydown',function(e){
  keys[e.key]=true;
  if(e.key===' '){ togglePause(); e.preventDefault(); }
  if(e.key==='+'||e.key==='='){ if(S&&started){ applyZoom(1.25); e.preventDefault(); } }
  if(e.key==='-'||e.key==='_'){ if(S&&started){ applyZoom(1/1.25); e.preventDefault(); } }
  // V18: Tasten 1/2/3 ohne Formation
  if((e.key==='a'||e.key==='A')&&S&&started){ SEL=mySquads(); }
  if(e.key==='Escape'){ SEL=[]; if(BUIOPEN) closeBuildPop(); if(PLACING){ PLACING=false; pushMsg(S,'Bau abgebrochen.'); } if(RALLY){ RALLY=false; pushMsg(S,'Sammelpunkt-Wahl abgebrochen.'); } if(PIOBUILD){ pioRefund(S); pushMsg(S,'Bauauftrag abgebrochen: Kosten zurückerstattet.'); } if(GROUP){ groupOff(); } }
  if(e.key==='m'||e.key==='M'){ if(S&&started) goHomeMenu(); }
});
window.addEventListener('keyup',function(e){ keys[e.key]=false; });
let keys={};
let miniDown=false;function miniNav(e){
  const r=mini.getBoundingClientRect();
  const mx=clamp((e.clientX-r.left)/r.width,0,1), my2=clamp((e.clientY-r.top)/r.height,0,1);
  if(KG3D.active()){ KG3D.centerAt(mx*WW,my2*WH); return; } // V21k: Mini-Karte steuert die 3D-Kamera
  cam.x=mx*WW-vwpx()/zoom/2; cam.y=my2*WH-vhpx()/zoom/2;
}
mini.addEventListener('pointerdown',function(e){ miniDown=true; miniNav(e); });
mini.addEventListener('pointermove',function(e){ if(miniDown) miniNav(e); });
window.addEventListener('pointerup',function(){ miniDown=false; });

// ============ HUD ============
const $=function(id){ return document.getElementById(id); };
// V18: Formation entfaellt als Bedienung, S.form bleibt intern auf Standard (Kolonne/Linie).
function setFormIfAny(){ /* Knopfzeile entfernt */ }
function togglePause(){
  if(!S||!started) return;
  S.pause=!S.pause;
  $('btnPause').textContent=S.pause?'▶':'⏸';
}
$('btnPause').onclick=togglePause;
$('btnSnd').onclick=function(){ sndUnlock(); SNDON=!SNDON; storeSet('k1944-sound',SNDON?'1':'0'); $('btnSnd').textContent=SNDON?'🔊':'🔇'; sndFire('click'); }; // V21: Klang an/aus
$('btnSnd').textContent=SNDON?'🔊':'🔇';
window.addEventListener('pointerdown',sndUnlock,{passive:true}); // V21: iOS gibt den Klang erst nach einer Beruehrung frei
$('btnSpeed').onclick=function(){
  if(!S) return;
  S.speed=(S.speed===1?2:1);
  $('btnSpeed').textContent=S.speed+'×';
};
$('btnHelp').onclick=function(){ $('ovHelp').classList.remove('hide'); if(S) S.pause=true; };
$('btnHelpClose').onclick=function(){ $('ovHelp').classList.add('hide'); if(S&&!S.over) S.pause=false; };
// V22r: Aufgabe und Zahlen liegen hinter eigenen Knöpfen, die Hauptseite bleibt kurz und ruhig
$('btnTask').onclick=function(){ $('ovTask').classList.remove('hide'); if(S) S.pause=true; };
$('btnTaskBack').onclick=function(){ $('ovTask').classList.add('hide'); };
$('btnNums').onclick=function(){ $('ovNums').classList.remove('hide'); if(S) S.pause=true; };
$('btnNumsBack').onclick=function(){ $('ovNums').classList.add('hide'); };
$('btnHome').onclick=function(){ goHomeMenu(); };
$('btnGrp').onclick=function(){ toggleGroup(); };
$('btnMap').onclick=function(){ // V18d: Gelände, Nummer UND Angriffsrichtung komplett neu würfeln
  curMap.type=MAPKEYS[(Math.random()*MAPKEYS.length)|0];
  curMap.seed=11+((Math.random()*1000000)|0);
  curDir=WORLDDIRS[(Math.random()*WORLDDIRS.length)|0].key; // V18d: Zufallsgenerator waehlt auch die Richtung
  storeSet('k1944-maptype',curMap.type); storeSet('k1944-mapseed',String(curMap.seed)); storeSet('k1944-dir',curDir);
  buildMenu();
};
// ==== Leiste und Bau-Popup ====
let BUIOPEN=false, BARSLIM=false, BUIBLD=null; // V22as: das angetippte Bau-Gebaeude, das seine goldene Markierung behaelt
let TOPMIN=false; // V18d: Spielübersicht (obere Leiste) verkleinert?
$('btnTopFold').onclick=function(){ // V18d: Uebersicht zu, kleiner Oeffnen-Knopf bleibt
  TOPMIN=true; $('top').style.display='none'; $('btnTopOpen').style.display='block';
};
$('btnTopOpen').onclick=function(){ // V18d: Uebersicht zurueckholen
  TOPMIN=false; $('top').style.display='flex'; $('btnTopOpen').style.display='none';
};
function closeBuildPop(){ BUIOPEN=false; BUILDMODE='hq'; BUIBLD=null; $('buildPop').style.display='none'; $('btnBui').classList.remove('on'); }
$('buiClose').onclick=function(){ closeBuildPop(); }; // ✕ im Fenster
$('btnBui').onclick=function(){
  if(BARSLIM) return; // schmale Leiste: kein Popup
  if(BUIOPEN&&BUILDMODE==='hq'){ closeBuildPop(); return; }
  openBuildPop('hq');
};
$('btnBar').onclick=function(){
  BARSLIM=!BARSLIM;
  $('bottom').classList[BARSLIM?'add':'remove']('slim');
  $('btnBar').textContent=BARSLIM?'▴':'▾';
  if(BARSLIM) closeBuildPop();
};
$('prodB').onclick=function(){
  if(S&&S.prod&&cancelProd(S,0)) pushMsg(S,'Produktion abgebrochen, Munition und Treibstoff zurückerstattet.');
};
{ const rbH=$('btnRel'); if(rbH) rbH.onclick=function(){ // V22as: am Handy die Auswahl loslassen, wo es keine rechte Maustaste gibt
  if(!S||!started) return;
  if(SEL.length){ SEL=[]; if(GROUP) groupOff(); pushMsg(S,'Auswahl losgelassen.'); }
}; }
$('zin').onclick=function(){ applyZoom(1.3); };
$('zout').onclick=function(){ applyZoom(1/1.3); };
// ==== Nachschub: Truppen im Hauptquartier bauen ====
const BNAMES={inf:'Schützen', smg:'MP', mg:'MG', at:'Panzerabw.', art:'Haubitze', medi:'Sanitäter', pionier:'Pioniere', jeep:'Jeep', car:'Spähwagen', tank:'Panzer', lvt:'Buffalo'}; // V22at: der Kurz-Name des Panzers kommt dazu, V22aw: MP-Trupp und Buffalo dazu
let BUILDMODE='hq'; // 'hq' = Gebäude, 'kas' = Kaserne, 'werk' = Werkstatt
function openBuildPop(mode){
  if(!S||!started) return;
  BUILDMODE=mode||'hq';
  const cap=$('buiCap');
  if(cap) cap.textContent=(BUILDMODE==='kas')?'KASERNE · baut Einheiten:':(BUILDMODE==='werk')?'WERKSTATT · baut Fahrzeuge:':'GEBAEUDE · das Hauptquartier baut:';
  BUIOPEN=true;
  $('buildPop').style.display='block';
  if(BUILDMODE==='hq') $('btnBui').classList.add('on');
  buildBuildBtns();
  refreshBuild();
}
function buildBuildBtns(){
  const bm=$('buildBtns'); bm.innerHTML='';
  const add=function(label,sub,tip,mun,fuel,fn){
    const b=document.createElement('button');
    b.className='btn';
    b.innerHTML=label+'<small>'+sub+'</small>';
    b.dataset.mun=String(mun); b.dataset.fuel=String(fuel); b.dataset.tip=tip;
    b.onclick=fn; bm.appendChild(b); return b;
  };
  if(BUILDMODE==='hq'){
    add('Nachschubhaus',HP_.mun+' 🔩 · '+HP_.fuel+' ⛽ · Platz wählen','Nachschubhaus: +2,0 🔩 und +0,7 ⛽ pro Sekunde.',HP_.mun,HP_.fuel,startHousePlace);
    add('Kaserne',KP.mun+' 🔩 · '+KP.fuel+' ⛽ · Platz wählen','Kaserne: baut Schützen, MP-Trupps, MG, Panzerabwehr, Sanitäter, Pioniere.',KP.mun,KP.fuel,startKasPlace);
    add('Werkstatt',WP.mun+' 🔩 · '+WP.fuel+' ⛽ · Platz wählen','Werkstatt: baut und repariert Jeep, Spähwagen, Haubitzen, Panzer und Buffalo (110 m).',WP.mun,WP.fuel,startWerkPlace);
    add('Nebengebäude',NP.mun+' 🔩 · '+NP.fuel+' ⛽ · Platz wählen','Nebengebäude: kleiner Schuppen, eigene Truppen daneben erhalten 20 % Deckung (70 m).',NP.mun,NP.fuel,startNebenPlace); // V22ak
  } else if(BUILDMODE==='kas'){
    for(const key of ['inf','smg','mg','at','medi','pionier']){ // V22aw: der MP-Trupp steht in der Kaserne hinter den Schuetzen

      const c=PROD[key];
      add(((FMODS[curFac]&&FMODS[curFac][key])||BNAMES[key]),c.mun+' 🔩 · '+c.fuel+' ⛽ · '+c.t+' s','Wird in der Kaserne gebaut.',c.mun,c.fuel,function(){ tryBuild(key); });
    }
    add('📍 Sammelpunkt','Punkt auf der Karte wählen','Frisch gebaute Truppen laufen zuerst dorthin.',0,0,function(){ startRallyPlace(); }).dataset.rally='1'; // V22ah: Sammelpunkt-Knopf der Kaserne
  } else if(BUILDMODE==='werk'){
    for(const key of ['jeep','car','art','tank','lvt']){ // V22at: der Panzer steht in der Werkstatt-Liste hinter der Haubitze, V22aw: der Buffalo dahinter
      const c=PROD[key];
      add(((FMODS[curFac]&&FMODS[curFac][key])||BNAMES[key]),c.mun+' 🔩 · '+c.fuel+' ⛽ · '+c.t+' s','Wird in der Werkstatt gebaut. Reparatur im Umkreis inklusive.',c.mun,c.fuel,function(){ tryBuild(key); });
    }
    add('📍 Sammelpunkt','Punkt auf der Karte wählen','Frisch gebaute Truppen laufen zuerst dorthin.',0,0,function(){ startRallyPlace(); }).dataset.rally='1'; // V22ah: Sammelpunkt-Knopf der Werkstatt
  }
}
let PLACING=false, PLACINGK='';
let RALLY=false, RALLYK=''; // V22ah: Sammelpunkt-Wahl laeuft
function startRallyPlace(){ // V22ah: Sammelpunkt fuer Kaserne oder Werkstatt setzen
  if(!S||!started) return;
  RALLYK=BUILDMODE; RALLY=true;
  closeBuildPop();
  pushMsg(S,'Sammelpunkt auf der Karte antippen … ESC bricht ab.');
}
function setRally(st,bld,x,y){ // V22ah: Sammelpunkt merken, Markierung erscheint auf der Karte
  if(!st.rally) st.rally={};
  st.rally[bld]={x:clamp(x,10,WW-10),y:clamp(y,10,WH-10)};
  pushMsg(st,(bld==='kas'?'Kaserne':'Werkstatt')+': Sammelpunkt gesetzt.');
}
let GROUP=false;
function groupOff(){
  GROUP=false;
  const gb=$('btnGrp'); if(gb) gb.classList.remove('on');
}
function toggleGroup(){
  if(!S||!started||S.over) return;
  if(GROUP){ groupOff(); pushMsg(S,'Gruppen-Auswahl beendet. Tippe ein Ziel, um den Befehl zu geben.'); return; }
  if(PLACING){ PLACING=false; pushMsg(S,'Bau abgebrochen.'); }
  SEL=[]; GROUP=true;
  const gb=$('btnGrp'); if(gb) gb.classList.add('on');
  pushMsg(S,'Gruppe: Rahmen um Truppen ziehen, dann Ziel antippen.'); // V21t: kurzer Hinweis, der alte Langtext füllte das Spielfeld mit Schrift
}
// V18: Bunker/Wachturm entstehen nur noch über den Pioniertrupp (siehe unten).
// Pioniertrupp: baut Bunker und Wachturm vor Ort
function pioSel(){
  for(const id of SEL){ const q=byId(S,id); if(q&&q.side==='p'&&q.key==='pionier'&&!q.dead&&!q.gone&&q.state!=='flee') return q; }
  return null;
}
function startPioBunker(){ startPioBuild('bunker'); }
function startPioTower(){ startPioBuild('tower'); }
function startPioFlak(){ startPioBuild('flak'); } // V22ax: die Flak-Stellung bestellt der Pioniertrupp
function startPioBuild(kind){
  if(!S||!started) return;
  if(S.over){ pushMsg(S,'Die Schlacht ist entschieden.'); return; }
  const p=pioSel();
  if(!p){ pushMsg(S,'Wähle einen Pioniertrupp, um Bunker oder Wachturm zu bauen.'); return; }
  const cost=(kind==='tower')?TP:(kind==='flak')?FP:BP; // V22ax: die Flak-Stellung kostet ihr eigenes Geld
  if(S.mun<cost.mun||S.fuel<cost.fuel){ pushMsg(S,'Nicht genug Munition oder Treibstoff für das Bauwerk.'); return; }
  PLACING=true; PLACINGK=kind;
  closeBuildPop();
  pushMsg(S,'Bauplatz antippen: der Pioniertrupp baut den '+((kind==='tower')?'Wachturm (hohe Sicht, +35 % Reichweite)':(kind==='flak')?'Flak-Stellung (45 % Schutz, trifft Fahrzeuge doppelt)':'Bunker (50 % Schutz)')+' vor Ort (220 m um eigene Truppen oder Orte). ESC bricht ab.'); // V22ax: die Flak-Stellung im Bestell-Hinweis
}
// V18: Pionier-Bauaufträge: Der Pioniertrupp läuft erst zur Baustelle und errichtet
// das Bauwerk, sobald er höchstens 2 Felder (Umkreis 2) davon entfernt steht.
let PIOBUILD=null; // {kind:'bunker'/'tower', x, y, id}: laufender Bauauftrag
function pioRefund(st){
  if(!PIOBUILD) return;
  const c=(PIOBUILD.kind==='tower')?TP:(PIOBUILD.kind==='flak')?FP:BP; // V22ax: auch bei der Erstattung
  if(st){ st.mun+=c.mun; st.fuel+=c.fuel; }
  PIOBUILD=null;
}
function pioOrderBuild(kind,wx,wy){
  PLACING=false;
  const p=pioSel();
  if(!p){ pushMsg(S,'Wähle einen Pioniertrupp, um Bunker oder Wachturm zu bauen.'); return; }
  if(!canPlaceF(S,wx,wy)){ pushMsg(S,'Hier nicht möglich: zu weit weg oder unpassierbares Gelände.'); return; }
  const cost=(kind==='tower')?TP:(kind==='flak')?FP:BP; // V22ax: die Flak-Stellung kostet ihr eigenes Geld
  if(S.mun<cost.mun||S.fuel<cost.fuel){ pushMsg(S,'Nicht genug Munition oder Treibstoff für das Bauwerk.'); return; }
  if(Math.hypot(p.x-wx,p.y-wy)<=2*TILE){ // Pionier steht schon am Bauort: sofort errichten
    S.mun-=cost.mun; S.fuel-=cost.fuel;
    if(kind==='tower') makeTower(S,'p',wx,wy); else if(kind==='flak') makeFlak(S,'p',wx,wy); else makeBunker(S,'p',wx,wy); // V22ax: die Flak-Stellung entsteht am Bauort
    pushMsg(S,(kind==='tower')?'Wachturm errichtet. Eine Fuß-Truppe kann ihn besetzen: sieht und schiesst 35 % weiter, 40 % Schutz.':(kind==='flak')?'Flak-Stellung errichtet. Eine Fuß-Truppe kann sie besetzen: 45 % Schutz, gegen Fahrzeuge doppelt so hart.':'Bunker errichtet. Truppen daneben graben sich bald ein.'); // V22ax: die Flak-Meldung
    return;
  }
  pioRefund(S); // alten Auftrag erstatten
  S.mun-=cost.mun; S.fuel-=cost.fuel;
  PIOBUILD={kind:kind,x:wx,y:wy,id:p.id};
  commandMove(S,[p.id],wx,wy,'p'); // Pionier läuft zur Baustelle
  pushMsg(S,'Der Pioniertrupp rückt zur Baustelle und errichtet den '+((kind==='tower')?'Wachturm':(kind==='flak')?'Flak-Stellung':'Bunker')+', sobald er 2 Felder entfernt steht.'); // V22ax: auch die Flak-Stellung
}
function pioTick(){ // jede Frame: angekommen? dann Bauwerk hinsetzen
  if(!PIOBUILD||!S) return;
  const p=byId(S,PIOBUILD.id);
  if(!p||p.dead||p.gone||p.state==='flee'){
    pioRefund(S);
    pushMsg(S,'Bauauftrag abgebrochen: Der Pioniertrupp ist ausgefallen. Kosten zurückerstattet.');
    return;
  }
  if(Math.hypot(p.x-PIOBUILD.x,p.y-PIOBUILD.y)<=2*TILE){
    if(PIOBUILD.kind==='tower'){ makeTower(S,'p',PIOBUILD.x,PIOBUILD.y); pushMsg(S,'Wachturm errichtet. Eine Fuß-Truppe kann ihn besetzen: sieht und schiesst 35 % weiter, 40 % Schutz.'); }
    else if(PIOBUILD.kind==='flak'){ makeFlak(S,'p',PIOBUILD.x,PIOBUILD.y); pushMsg(S,'Flak-Stellung errichtet. Eine Fuß-Truppe kann sie besetzen: 45 % Schutz, gegen Fahrzeuge doppelt so hart.'); } // V22ax: die Flak nach der Ankunft des Pioniertrupps
    else { makeBunker(S,'p',PIOBUILD.x,PIOBUILD.y); pushMsg(S,'Bunker errichtet. Truppen daneben graben sich bald ein.'); }
    PIOBUILD=null;
  }
}

function startWerkPlace(){
  if(!S||!started) return;
  if(S.over){ pushMsg(S,'Die Schlacht ist entschieden.'); return; }
  if(S.mun<WP.mun||S.fuel<WP.fuel){ pushMsg(S,'Nicht genug Munition oder Treibstoff für die Werkstatt.'); return; }
  PLACING=true; PLACINGK='werk'; SEL=[];
  closeBuildPop();
  pushMsg(S,'Bauplatz für die Werkstatt antippen: nahe eigener Truppen oder eines eigenen Ortes (220 m). ESC bricht ab.');
}
function bldTooClose(S,wx,wy){ // V22as: Bau-Gebaeude brauchen im echten Wuchs Abstand, kein Gestapel
  const all=(S.kasernes||[]).concat(S.werks||[],S.houses||[],S.nebens||[]);
  for(const b of all){ if(Math.hypot(b.x-wx,b.y-wy)<130) return true; }
  return false;
}
function placeWerk(wx,wy){
  PLACING=false;
  if(!canPlaceF(S,wx,wy)){ pushMsg(S,'Hier nicht möglich: zu weit weg oder unpassierbares Gelände.'); return; }
  if(bldTooClose(S,wx,wy)){ pushMsg(S,'Zu nah an einem anderen Gebäude: mindestens 130 m Abstand.'); return; } // V22as
  if(S.mun<WP.mun||S.fuel<WP.fuel){ pushMsg(S,'Nicht genug Munition oder Treibstoff.'); return; }
  S.mun-=WP.mun; S.fuel-=WP.fuel;
  makeWerk(S,'p',wx,wy);
  pushMsg(S,'Werkstatt errichtet: Jeep, Spähwagen, Haubitze, Panzer und Buffalo in '+WP_R+' m werden mit '+WP_REP+' HP/s repariert.'); // V22at: der Panzer wird mit repariert
}
function ownWerkAt(S,x,y){
  for(const w of S.werks){ if(w.side==='p'&&Math.hypot(w.x-x,w.y-y)<=52) return w; } // V22as: der Treffer-Kreis waechst mit dem Gebaeude
  return null;
}
function ownHouseAt(S,x,y){ for(const h of S.houses){ if(h.side==='p'&&Math.hypot(h.x-x,h.y-y)<=52) return h; } return null; } // V22as: der Treffer-Kreis waechst mit dem Gebaeude
function ownKasAt(S,x,y){ for(const k of S.kasernes){ if(k.side==='p'&&Math.hypot(k.x-x,k.y-y)<=52) return k; } return null; } // V22as: der Treffer-Kreis waechst mit dem Gebaeude
function ownTowerAt(S,x,y){ for(const t of S.towers){ if(t.side==='p'&&Math.hypot(t.x-x,t.y-y)<=26) return t; } return null; }
function startHousePlace(){
  if(!S||!started) return;
  if(S.over){ pushMsg(S,'Die Schlacht ist entschieden.'); return; }
  if(S.mun<HP_.mun||S.fuel<HP_.fuel){ pushMsg(S,'Nicht genug Munition oder Treibstoff für das Nachschubhaus.'); return; }
  PLACING=true; PLACINGK='house'; SEL=[];
  closeBuildPop();
  pushMsg(S,'Bauplatz für das Nachschubhaus antippen: nahe eigener Truppen oder eines eigenen Ortes (220 m). ESC bricht ab.');
}
function placeHouse(wx,wy){
  PLACING=false;
  if(!canPlaceF(S,wx,wy)){ pushMsg(S,'Hier nicht möglich: zu weit weg oder unpassierbares Gelände.'); return; }
  if(bldTooClose(S,wx,wy)){ pushMsg(S,'Zu nah an einem anderen Gebäude: mindestens 130 m Abstand.'); return; } // V22as
  if(S.mun<HP_.mun||S.fuel<HP_.fuel){ pushMsg(S,'Nicht genug Munition oder Treibstoff.'); return; }
  S.mun-=HP_.mun; S.fuel-=HP_.fuel;
  makeHouse(S,'p',wx,wy);
  pushMsg(S,'Nachschubhaus errichtet: +2,0 🔩 und +0,7 ⛽ pro Sekunde, solange es steht.');
}
function startKasPlace(){
  if(!S||!started) return;
  if(S.over){ pushMsg(S,'Die Schlacht ist entschieden.'); return; }
  if(S.mun<KP.mun||S.fuel<KP.fuel){ pushMsg(S,'Nicht genug Munition oder Treibstoff für die Kaserne.'); return; }
  PLACING=true; PLACINGK='kas'; SEL=[];
  closeBuildPop();
  pushMsg(S,'Bauplatz für die Kaserne antippen: nahe eigener Truppen oder eines eigenen Ortes (220 m). ESC bricht ab.');
}
function placeKaserne(wx,wy){
  PLACING=false;
  if(!canPlaceF(S,wx,wy)){ pushMsg(S,'Hier nicht möglich: zu weit weg oder unpassierbares Gelände.'); return; }
  if(bldTooClose(S,wx,wy)){ pushMsg(S,'Zu nah an einem anderen Gebäude: mindestens 130 m Abstand.'); return; } // V22as
  if(S.mun<KP.mun||S.fuel<KP.fuel){ pushMsg(S,'Nicht genug Munition oder Treibstoff.'); return; }
  S.mun-=KP.mun; S.fuel-=KP.fuel;
  makeKaserne(S,'p',wx,wy);
  pushMsg(S,'Kaserne errichtet: Karte ohne Auswahl antippen, um Einheiten zu bauen.');
}
function startNebenPlace(){ // V22ak: das Nebengebaeude aus dem 3D-Betrachter, bauen wie Haus und Kaserne
  if(!S||!started) return;
  if(S.over){ pushMsg(S,'Die Schlacht ist entschieden.'); return; }
  if(S.mun<NP.mun||S.fuel<NP.fuel){ pushMsg(S,'Nicht genug Munition oder Treibstoff für das Nebengebäude.'); return; }
  PLACING=true; PLACINGK='neben'; SEL=[];
  closeBuildPop();
  pushMsg(S,'Bauplatz für das Nebengebäude antippen: nahe eigener Truppen oder eines eigenen Ortes (220 m). ESC bricht ab.');
}
function placeNeben(wx,wy){
  PLACING=false;
  if(!canPlaceF(S,wx,wy)){ pushMsg(S,'Hier nicht möglich: zu weit weg oder unpassierbares Gelände.'); return; }
  if(bldTooClose(S,wx,wy)){ pushMsg(S,'Zu nah an einem anderen Gebäude: mindestens 130 m Abstand.'); return; } // V22as
  if(S.mun<NP.mun||S.fuel<NP.fuel){ pushMsg(S,'Nicht genug Munition oder Treibstoff.'); return; }
  S.mun-=NP.mun; S.fuel-=NP.fuel;
  makeNeben(S,'p',wx,wy);
  pushMsg(S,'Nebengebäude errichtet: eigene Truppen in '+NP_R+' m erhalten 20 % Deckung.');
}
function tryBuild(key){
  if(!S||!started) return;
  const r=startProd(S,key);
  if(!r.ok){
    const txt={ unbekannt:'Diese Truppe gibt es nicht.', schlacht:'Die Schlacht ist entschieden.',
      kas:'Du brauchst eine eigene Kaserne. Baue zuerst eine (Knopf BAU).',
      werk:'Du brauchst eine eigene Werkstatt. Baue zuerst eine (Knopf BAU).',
      voll:'Warteschlange voll (3 Bauaufträge).',
      vorrat:'Nicht genug Munition oder Treibstoff.' };
    pushMsg(S,txt[r.reason]||'Bauen zurzeit nicht möglich.');
  } else pushMsg(S,((FMODS[curFac]&&FMODS[curFac][key])||KINDS[key].name)+' wird gebaut ('+PROD[key].t+' s).');
}
$('prodHint').onclick=function(){
  if(S&&S.prod&&cancelProd(S,0)) pushMsg(S,'Produktion abgebrochen, Munition und Treibstoff zurückerstattet.');
};
$('btnStart').onclick=function(){ // V18b: erst Karten-Generator, dann Schlacht
  groupOff(); SEL=[]; PLACING=false;
  storeSet('kriegskunst1944-held', heroNameF($('heroInp').value));
  buildMenu(); // Chips und Kartenname im Generator auffrischen
  $('scrHome').classList.add('hide');
  $('scrMapGen').classList.remove('hide');
};
$('btnGenStart').onclick=function(){ // V18b: Spielfeld steht, Schlacht beginnt
  groupOff(); SEL=[]; PLACING=false;
  $('scrMapGen').classList.add('hide');
  newBattle(curFac,curDiff,curDir); // V18c: gewaehlte Angriffsrichtung mitgeben
  started=true;
  if(S) S.pause=false;
};
$('btnGenBack').onclick=function(){ // V18b: zurueck ins Hauptmenue
  $('scrMapGen').classList.add('hide');
  $('scrHome').classList.remove('hide');
};
$('btnAgain').onclick=function(){
  groupOff(); SEL=[]; PLACING=false;
  $('ovEnd').classList.add('hide');
  newBattle(curFac,curDiff,curDir); // V18c: gleiche Richtung wie beim Start
  started=true; if(S) S.pause=false;
};
$('btnMenu').onclick=function(){ $('ovEnd').classList.add('hide'); goHomeMenu(); };
function goHomeMenu(){
  groupOff(); SEL=[]; if(PLACING) PLACING=false;
  if(PIOBUILD){ pioRefund(S); } // V18: laufenden Bauauftrag erstatten
  BARSLIM=false;
  if(CAREER){ // Karriere-Gefecht abgebrochen: Angreifer zieht sich zurueck
    const C2=CAREER; CAREER=null;
    if(C2.playerAtt&&CAR&&CAR.divs.indexOf(C2.att)>=0){ C2.att.str=Math.max(20,C2.att.str-15); C2.att.moved=true; carSave(); }
  }
  $('scrCareer').classList.add('hide'); $('scrTheater').classList.add('hide'); $('scrMapGen').classList.add('hide');
  closeBuildPop();
  $('bottom').classList.remove('slim'); $('btnBar').textContent='▾';
  $('ovTask').classList.add('hide'); $('ovNums').classList.add('hide');
  $('scrHome').classList.remove('hide');
  $('top').style.display='none'; $('btnTopOpen').style.display='none'; $('bottom').style.display='none';
  $('ovEnd').classList.add('hide'); $('ovHelp').classList.add('hide');
  started=false;
  if(S&&S.weather&&S.weather!=='klar'){ S.weather='klar'; buildTerrain(); } // V21b: Menue-Hintergrund immer taghell, Wetter nur im Gefecht
  updateBtnCareerTxt(); // V18g: Rang im Karriere-Knopf nach Feldzug-Ende aktualisieren
  updateBtnStartTxt(); // V18i: Einsatz-Rang am Einzelschlacht-Knopf aktualisieren
}
function fmtTime(t){ const m=Math.floor(t/60), s=Math.floor(t%60); return m+':'+(s<10?'0':'')+s; }
function refreshBuild(){
  const bm=$('buildBtns'); if(!bm||!bm.children.length) return;
  const hasK=ownBld(S,'kas')!==null, hasW=ownBld(S,'werk')!==null;
  for(const b of bm.children){
    const mun=Number(b.dataset&&b.dataset.mun)||0, fuel=Number(b.dataset&&b.dataset.fuel)||0;
    let dis=S.mun<mun||S.fuel<fuel;
    let why='Nicht genug Munition/Treibstoff';
    if(BUILDMODE!=='hq'&&!b.dataset.rally){ // V22ah: der Sammelpunkt-Knopf bleibt immer waehlbar
      const full=S.prod.length>=3;
      const has=(BUILDMODE==='kas')?hasK:hasW;
      if(!has){ dis=true; why='Gebäude fehlt: erst '+((BUILDMODE==='kas')?'Kaserne':'Werkstatt')+' bauen (Knopf BAU)'; }
      if(full){ dis=true; why='Warteschlange voll (3 Bauaufträge)'; }
    }
    if(dis&&!b.classList.contains('dis')) b.classList.add('dis');
    if(!dis&&b.classList.contains('dis')) b.classList.remove('dis');
    b.title=dis?why:(b.dataset.tip||'');
  }
  const it=S.prod[0];
  const ph=$('prodHint');
  const bu=$('btnBui');
  if(PLACING){
    $('prodB').style.display='none';
    if(bu){ bu.textContent='PLATZ ⛨'; bu.classList.add('on'); }
    ph.style.display='block'; ph.textContent='Bauplatz auf der Karte antippen …'; return;
  }
  if(RALLY){ // V22ah: Hinweis waehrend der Sammelpunkt-Wahl
    $('prodB').style.display='none';
    if(bu){ bu.textContent='ZIEL ⌖'; bu.classList.add('on'); }
    ph.style.display='block'; ph.textContent='Sammelpunkt auf der Karte antippen …'; return;
  }
  if(bu){ bu.textContent='BAU ▴'; bu.classList[BUIOPEN?'add':'remove']('on'); }
  if(it){
    $('prodB').style.display='block';
    $('prodI').style.width=(Math.min(1,it.t/it.dur)*100)+'%';
    ph.style.display='block';
    ph.textContent='Baut: '+kindLabel(S,{side:'p',key:it.key})+' · Ort: '+((it.bld==='werk')?'Werkstatt':'Kaserne')+' · noch '+Math.ceil(it.dur-it.t)+' s (zum Abbrechen antippen)';
  } else {
    $('prodB').style.display='none';
    ph.style.display='none'; ph.textContent='';
  }
}
function updateHUD(){
  if(!S||!started) return;
  KG3D.syncBtn(); // V21k: Status-Chip der 3D-Ansicht aktuell halten
  $('cntP').textContent=counts(S).p;
  $('cntE').textContent=counts(S).e;
  const tc=townCounts(S);
  $('twnP').textContent=tc.p; $('twnE').textContent=tc.e;
  $('tTime').textContent=fmtTime(S.time);
  $('mun').textContent=Math.floor(S.mun);
  $('fuel').textContent=Math.floor(S.fuel);
  const epc=$('eProd');
  if(S.eprod&&(tileFog(S,S.towns[10].x,S.towns[10].y)&1)){
    epc.style.display='inline-flex';
    const pct=Math.min(99,Math.round(S.eprod.t*Math.max(0.4,S.diff||1)/PROD[S.eprod.key].t*100));
    $('eProdTxt').textContent='Wehrmacht baut: '+WMODS[S.eprod.key]+' '+pct+'%';
  } else epc.style.display='none';
  refreshBuild();
  const chosen=SEL.map(function(id){ return byId(S,id); }).filter(function(q){ return q&&!q.gone; });
  { const rbV22as=$('btnRel'); if(rbV22as) rbV22as.style.display=chosen.length?'inline-block':'none'; } // V22as: der Los-Knopf erscheint nur, wenn eine Truppe gewaehlt ist
  { const pa0=$('pioActs'); if(pa0) pa0.style.display='none'; }
  if(!chosen.length){
    $('selName').textContent='Keine Auswahl';
    $('selName').style.color='';
    $('selState').textContent=GROUP?'GRUPPE: Truppen wählen, dann Ziel antippen':'Truppe antippen, um sie zu wählen';
    $('selHpL').style.display='none'; $('selHpB').style.display='none';
    $('selMoL').style.display='none'; $('selMoB').style.display='none';
    $('selTer').textContent='';
  } else if(chosen.length===1){
    const sq=chosen[0];
    const fname=(S.fac==='usa')?'USA':((S.fac==='canada')?'Kanada':'Briten');
    $('selName').textContent=(sq.key==='cmd'&&sq.side==='p')?('Oberst '+S.hero):(kindLabel(S,sq)+(sq.side==='p'?' ('+fname+')':' (Wehrmacht)')+(((sq.lvl||0)>0)?' · '+RANK_NAMES[sq.lvl]:''));
    $('selName').style.color=sq.side==='p'?'var(--blue)':'var(--red)';
    $('selState').textContent=(STATE_NAMES[sq.state]||sq.state)+(sq.inBun?' · IM BUNKER':'')+(sq.dug?' · EINGEGRABEN':'');
    $('selHpL').style.display='block'; $('selHpB').style.display='block';
    $('selMoL').style.display='block'; $('selMoB').style.display='block';
    const hp=sq.hp/sq.maxhp;
    $('selHp').style.width=(hp*100)+'%';
    $('selHp').style.background=hp>0.5?'#7fbf7f':(hp>0.25?'#d9a441':'#c4574a');
    $('selMo').style.width=(Math.max(0,sq.morale))+'%';
    $('selMo').style.background=sq.morale>55?'#8fb2d9':(sq.morale>30?'#d9a441':'#c4574a');
    const ter=TER[S.map[tileIdxW(S,sq.x,sq.y)]];
    $('selTer').textContent='Gelände: '+ter.name+(ter.def>0?' (+'+Math.round(ter.def*100)+'% Deckung)':'')+(ter.noVeh?' · für Panzer gesperrt':'');
    const pa=$('pioActs');
    if(pa){
      if(sq.side==='p'&&sq.key==='pionier'&&sq.state!=='flee'){
        if(!pa.dataset.built){
          pa.innerHTML='';
          const mkb=function(txt,sub,fn){ const b2=document.createElement('button'); b2.className='btn'; b2.innerHTML=txt+'<small>'+sub+'</small>'; b2.onclick=fn; pa.appendChild(b2); };
          mkb('⛨ BUNKER',BP.mun+' 🔩 · '+BP.fuel+' ⛽',startPioBunker);
          mkb('🗼 WACHTURM',TP.mun+' 🔩 · '+TP.fuel+' ⛽',startPioTower);
          mkb('🎯 FLAK-STELLUNG',FP.mun+' 🔩 · '+FP.fuel+' ⛽',startPioFlak); // V22ax: die Flak-Stellung im Pionier-Menue
          pa.dataset.built='1';
        }
        pa.style.display='flex';
      } else pa.style.display='none';
    }
  } else {
    $('selName').textContent=chosen.length+' Trupps gewählt';
    $('selName').style.color='';
    $('selState').textContent='Verband bereit'; // V18: ohne Formation
    $('selHpL').style.display='none'; $('selHpB').style.display='none';
    $('selMoL').style.display='none'; $('selMoB').style.display='none';
    $('selTer').textContent='';
  }
  const logEl=$('log');
  logEl.innerHTML='';
  if(LABELS){ // V21u: der Aa-Knopf stellt die Meldungen ganz ab
  for(const m of S.msgs.slice(-2)){ // V21t: nur die zwei neuesten Meldungen, das Spielfeld bleibt frei von Schrift
    const age=S.time-m.t;
    if(age>10) continue; // V21t: nach 10 Sekunden ist die Meldung ganz weg statt halb sichtbar zu bleiben
    const d=document.createElement('div');
    d.textContent=m.txt; d.style.opacity=String(clamp(1.2-age/10,0,1));
    logEl.appendChild(d);
  }
  }
}
function showEnd(){
  $('ovEnd').classList.remove('hide');
  sndFire(S.over==='win'?'win':'lose'); // V21: Sieg- oder Niederlage-Klang
  const t={win:['SIEG','Dein Verband hat die Wehrmacht geschlagen und alle Orte genommen.'],
           lose:['NIEDERLAGE','Der Verband ist vernichtet. Die Wehrmacht hält das Feld.'],
           draw:['UNENTSCHIEDEN','Keine Seite hält das Feld.']}[S.over]||['ENDE',''];
  $('endTitle').textContent=t[0]; $('endSub').textContent=t[1];
  if(CAREER){
    const C=CAREER;
    $('endSub').textContent=(C.playerAtt?(C.att.name+' gegen '+C.def.name+' im Gefecht.'):(C.def.name+' verteidigt gegen '+C.att.name+'.'));
    $('btnAgain').style.display='none'; $('btnMenu').style.display='none';
    $('btnCarBack').style.display='block';
  } else {
    $('btnAgain').style.display='block'; $('btnMenu').style.display='block';
    $('btnCarBack').style.display='none';
  }
  const dead=function(side){ return S.squads.filter(function(q){ return q.side===side&&(q.dead||q.gone); }).length; };
  const tc=townCounts(S);
  // V18f: Sterne ueber den Zahlen + Bonus-Ziele mit Hacken
  let n=starCount(S), sRows='';
  if(S.over==='win'){
    sRows+='<div>Einsatz-Bewertung</div><div>'+'⭐'.repeat(n)+'☆'.repeat(3-n)+'</div>';
  }
  for(const g of (S.bonus||[])){
    const ok=bonusOK(S,g);
    sRows+='<div>'+g.label+': '+g.txt+'</div><div>'+(ok?'✅ erfüllt'+(CAREER?' (+2 Stärke)':''):'❌ offen')+'</div>';
  }
  if(!CAREER&&S.over==='win'){ // V18f: beste Stern-Zahl je Kartentyp speichern (Einzelschlacht)
    const kBest='k1944-best-'+curMap.type, prev=Number(storeGet(kBest))||0;
    if(n>prev) storeSet(kBest,String(n));
    const vorS=sbRankNow(); // V18i: Einsatz-Rang vor dem Sieg
    storeSet('k1944-sb-siege',String(sbSiegeCount()+1));
    if(sbRankNow()!==vorS){ const es=$('endSub'); es.textContent=es.textContent+' Beförderung zum '+sbRankNow()+'!'; } // V18i
  }
  $('stats').innerHTML=
    sRows+
    '<div>Einsatzzeit</div><div>'+fmtTime(S.time)+'</div>'+
    '<div>Eigene Verluste</div><div>'+dead('p')+' Trupps</div>'+
    '<div>Eigene in Flucht</div><div>'+S.routed.p+' Trupps</div>'+
    '<div>Feindliche Verluste</div><div>'+dead('e')+' Trupps</div>'+
    '<div>Orte in alliierter Hand</div><div>'+tc.p+' von '+S.towns.length+'</div>'+
    (!CAREER?'<div>Einsatz-Rang</div><div>'+sbRankNow()+'</div>':''); // V18i: Rang der Einzelschlacht

}
// ==== KARRIERE-MODUS: FÜNF KRIEGSSCHAUPLOTZE 1942 – 1945 (Strategie-Karten, rundenweise) ====
// Felder-Zeichen: ~ Meer/Senke (unpassierbar), r Fluss (unpassierbar), b Berg/Wald/Gelände,
// c Stadt, k Hafen-Stadt, . Land, U/O/G/J/S Strände (Landungszone der Alliierten)
// Die Stärken und Divisionen orientieren sich an den historischen Zahlen des jeweiligen Jahres.
const THEATERS=[
 {key:'alamein', tlabel:'1942', name:'EL ALAMEIN', land:'Nordafrika', seaLabel:'MITTELMEER',
  biome:'wueste', deco:'duenen', bahn:true, wadis:true, delta:true,
  strassen:[{nr:'27',pts:[[0.2,1.8],[4.2,2.05],[10.3,1.6]],badge:[3.4,2.55]},
           {nr:'261',pts:[[2.6,2.8],[5,4.4],[8.4,5.4]],badge:[5.6,4.75]}],
  labels:[[5.5,7.3,'QATTARA-SENKE'],[8.6,0.6,'DELTA DES NIL']],
  pal:{sea:'#2b5f74', river:'#7fa3ab', land:'#b7a375', hoch:'#8f7c55', stadt:'#98876a', strand:'#d8c393'},
  nums:'8. Armee: rund 195.000 Mann, 1.029 Panzer, über 2.000 Geschütze. Panzerarmee Afrika: rund 116.000 Mann (deutsche und italienische Divisionen), etwa 550 Panzer, kaum Treibstoff.',
  board:[
    "~~.~~~~~~.~",
    ".S.~~.S...c",
    "..c..b.c...",
    "b...b...b..",
    ".b...c.b...",
    "..b..b..c..",
    "b..b..b....",
    "rrrrrrrrrrr" ],
  cities:[{x:10,y:1,name:'ALEXANDRIEN',port:true,big:true},{x:7,y:2,name:'EL HAMAM'},
          {x:2,y:2,name:'EL ALAMEIN'},{x:5,y:4,name:'RUWEISAT'},{x:8,y:5,name:'SIDI ABD EL RAHMAN'}],
  pStart:[['9. Australier',1,2],['51. Highland',1,3],['2. Neuseeland',2,3],['1. Südafrika',1,4],['10. Panzer',2,5]],
  eStart:[['15. Panzer',9,3],['21. Panzer',8,4],['90. leichte',9,5],['Ariete',8,2]],
  pStr:100, eStr:85,
  pRein:['44. Britische','1. Panzer','4. Indische','50. NRD.'],
  eRein:['Trieste','Littorio','164. leichte','Pz.-Abt. 190'],
  pEntry:[[0,2],[0,3],[0,4]], types:{'.':'steppe','b':'berg'}},
 {key:'sizilien', tlabel:'1943', name:'SIZILIEN', land:'Operation Husky', seaLabel:'MITTELMEER',
  biome:'wueste', deco:'duenen', labels:[[7.4,6.4,'ÄTNA']],
  pal:{sea:'#265e78', river:'#3f6d94', land:'#a8a266', hoch:'#7c7440', stadt:'#8a8272', strand:'#c9b787'},
  nums:'Rund 183.000 alliierte Soldaten in der ersten Welle mit über 3.000 Schiffen und Booten. Gegen sie: rund 70.000 Deutsche und rund 200.000 Italiener, von denen viele das Kämpfen aufgaben.',
  board:[
    "~~~~~~~~~~~",
    "UO.GJ.S....",
    ".c......b..",
    "..c........",
    ".b...b.....",
    ".....c.....",
    "....b..b...",
    "b.....c.c.." ],
  cities:[{x:1,y:2,name:'GELA'},{x:2,y:3,name:'SYRAKUS',port:true},{x:5,y:5,name:'TROINA'},
          {x:6,y:7,name:'CATANIA',port:true},{x:8,y:7,name:'MESSINA',port:true}],
  pStart:[['45. US-Inf.',0,1],['1. Kanadische',1,1],['1. US-Inf.',3,1],['5. Britische',4,1],['82. Luftlande',6,1]],
  eStart:[['Hermann Göring',6,4],['15. PzGren',7,5],['1. Fschjäger',5,6],['29. PzGren',9,6]],
  pStr:90, eStr:80,
  pRein:['7. US-Pz.','78. US-Inf.','8. Britische','46. Britische'],
  eRein:['Sizilien-Verb.','Panzer-Abt.','Livorno','211. VGD'],
  pEntry:[], types:{'b':'berg'}},
 {key:'normandie', tlabel:'1944', name:'NORMANDIE', land:'Overlord', seaLabel:'ÄRMELKANAL',
  biome:'gruen', deco:'hecken', labels:[[0.5,0.9,'COTENTIN'],[9.5,1.9,'SEINE-BUSCHT']],
  pal:{sea:'#1d2d3b', river:'#3f6d94', land:'#5b6d45', hoch:'#3c5231', stadt:'#7d7463', strand:'#b0a06f'},
  nums:'D-Day: 156.000 Soldaten in 24 Stunden mit fast 7.000 Schiffen und Booten und über 11.000 Flugzeugen. Die Wehrmacht hatte etwa 380.000 Soldaten in der Normandie.',
  board:[
    "~~~~~~~~~~~",
    "kU~O.G.JSr~",
    ".b~.c.b..r.",
    "......bb.c.",
    "....b...br.",
    "..b.c..b.r.",
    ".....b.c.r.",
    "b..b..b..r." ],
  cities:[{x:0,y:1,name:'CHERBOURG',port:true},{x:4,y:2,name:'BAYEUX'},{x:4,y:5,name:'ST.-LÔ'},
          {x:9,y:3,name:'CAEN',bridge:true},{x:7,y:6,name:'FALAISE'}],
  pStart:[['1. US-Inf.',3,1],['50. Britische',5,1],
          ['82. US-Luftlande',2,3],['101. US-Luftlande',5,3],['6. Brit. Luftlande',10,2]], // D-Day: Strand + Luftlande im Hinterland
  eStart:[['91. Luftlande',0,2],['352. Inf.',4,3],['Panzerlehr',5,4],['12. SS-Pz.',7,5],['21. Panzer',10,3]],
  pStr:100, eStr:95,
  pReinR:2, eReinR:3, // allierte Nachschubwellen alle 2 Runden, Wehrmacht nur alle 3
  pRein:['4. US-Inf.','6. Britische','3. Kanadische','2. US-Panzer'],
  eRein:['716. Inf.','2. Panzer','77. Inf.','9. SS-Pz.'],
  pEntry:[], types:{}},
 {key:'schelde', tlabel:'1944', name:'SCHELDE', land:'Mündung der Schelde', seaLabel:'NORDSEE',
  biome:'gruen', deco:'hecken', labels:[[1.6,4.55,'WESTERSCHELDE'],[6.6,0.5,'ZUID-BEVELAND']],
  pal:{sea:'#1d3a4a', river:'#3f6d94', land:'#5b6d45', hoch:'#3c5231', stadt:'#7d7463', strand:'#b0a06f'},
  nums:'Vom 2. Oktober bis 8. November 1944 räumte die 1. Kanadische Armee mit britischen und polnischen Verbänden die Schelde-Mündung: Polder, Schlamm, der Leopold-Kanal und die überflutete Insel Walcheren. Rund 12.900 alliierte Verluste, davon 6.367 Kanadier. Der erste Nachschub-Konvoi lief erst am 28. November 1944 in Antwerpen ein.',
  board:[
    "..b.b...~~~",
    ".c......~.U",
    "......c.~c.",
    "..b..b....c",
    ".~~~~~~~~~~",
    "..b.....c.~",
    ".......b.O~",
    "...cb.....~" ],
  cities:[{x:1,y:1,name:'ANTWERPEN',port:true,big:true},{x:6,y:2,name:'GOES'},
          {x:9,y:2,name:'MIDDELBURG'},{x:10,y:3,name:'VLISSINGEN',port:true},
          {x:8,y:5,name:'TERNEUZEN',port:true},{x:3,y:7,name:'BRESKENS',port:true}],
  pStart:[['2. Kanadische',1,3],['3. Kanadische',0,5],['4. Kan. Panzer',2,1],['52. Britische',0,2],['49. Britische',1,6]],
  eStart:[['64. Inf.',8,6],['245. Inf.',7,2],['346. Inf.',4,1],['70. Inf.',9,1],['Festungstruppen',10,2]],
  pStr:100, eStr:80,
  pRein:['1. Polnische Pz.','51. Highland','4. Britische','53. Welsh'],
  eRein:['711. Inf.','Fallschirmjäger','Marine-Festung','Volkssturm'],
  pEntry:[[0,2],[0,5],[1,6]], types:{'.':'polder','b':'heidemoor'}},
 {key:'ardennen', tlabel:'1944/45', name:'ARDENNEN', land:'Wacht am Rhein', seaLabel:'SCHNEEIF',
  biome:'winter', deco:'wald', labels:[[5.2,2.2,'HOHE VENN']],
  pal:{sea:'#9aa5ab', river:'#6d8ea6', land:'#c2c8c4', hoch:'#3f5244', stadt:'#9a948a', strand:'#c2c8c4'},
  nums:'Deutsche letzte Offensive: rund 200.000 Soldaten mit über 400 Panzern und 1.900 Geschützen gegen zuerst 83.000 US-Soldaten, später über 600.000. Rund 19.000 US-Soldaten fielen.',
  board:[
    "b..br.b..b.",
    ".c..r....c.",
    "..b.r.b....",
    "....c......",
    "..b.r...c..",
    "..b.r.b....",
    ".c..b......",
    "b...b.....b" ],
  cities:[{x:1,y:1,name:'ST. VITH'},{x:9,y:1,name:'BASTOGNE'},{x:4,y:3,name:'DIEKIRCH',bridge:true},
          {x:8,y:4,name:'HOUFFALIZE'},{x:1,y:6,name:'MALMÉDY'}],
  pStart:[['106. US-Inf.',2,2],['28. US-Inf.',6,3],['4. US-Inf.',8,3],['9. US-Pz.',7,4],['101. Luftlande',9,2]],
  eStart:[['1. SS-Pz.',9,0],['12. SS-Pz.',10,2],['2. Panzer',9,4],['116. Pz.',8,6],['3. Fschjäger',6,1]],
  pStr:90, eStr:100,
  pRein:['82. Luftlande','4. US-Pz.','11. US-Pz.','87. US-Inf.'],
  eRein:['Führer-Begl.','340. VGD','9. VGD','167. VGD'],
  pEntry:[[0,2],[0,4],[0,5]], types:{'b':'wald'}},
 {key:'rhein45', tlabel:'1945', name:'RHEIN', land:'Ruhrkessel', seaLabel:'WESTERWALD',
  biome:'gruen', deco:'berge', labels:[[2.0,0.6,'RUHR'],[2.9,6.3,'TAUNUS']],
  pal:{sea:'#2a5977', river:'#3f6d94', land:'#61754a', hoch:'#42522f', stadt:'#8a8272', strand:'#b0a06f'},
  nums:'Alliierte Streitkräfte in Westeuropa: rund 4 Millionen Soldaten. Die Brücke von Remagen wird am 7. März 1945 erobert. Im Ruhrkessel gehen im April 325.000 Soldaten in Gefangenschaft.',
  board:[
    "b..b.rb..b.",
    ".c...r...b.",
    "..c..r.....",
    "b.c..r..b..",
    ".....c.....",
    ".b...r..c..",
    "..b..r.....",
    "b....r...b." ],
  cities:[{x:1,y:1,name:'ESSEN'},{x:2,y:2,name:'KÖLN'},{x:2,y:3,name:'DORTMUND'},
          {x:5,y:4,name:'REMAGEN',bridge:true},{x:8,y:5,name:'FRANKFURT'}],
  pStart:[['1. US-Inf.',0,2],['3. US-Pz.',1,3],['30. US-Inf.',4,2],['2. Britische',3,4],['9. US-Verb.',0,5]],
  eStart:[['176. Inf.',7,1],['Pz.-Brig. 106',8,3],['512. Jäger',7,6],['62. VGD',8,5],['129. Inf.',9,2]],
  pStr:100, eStr:60,
  pRein:['5. US-Pz.','97. US-Inf.','4. Kanadische','52. Britische'],
  eRein:['Volkssturm','Werfer-Abt.','Schul-Verb.','SS-Brig.'],
  pEntry:[[0,3],[0,4],[0,6]], types:{'b':'berg'}},
 {key:'berlin45', tlabel:'1945', name:'BERLIN', land:'Endkampf an der Spree', seaLabel:'HAVEL UND SPREE',
  biome:'stadt', deco:'berge', labels:[[6.7,4.7,'SPREE'],[2.6,6.4,'GRUNEWALD']],
  pal:{sea:'#39434c', river:'#41586e', land:'#5d5d51', hoch:'#42413a', stadt:'#75695a', strand:'#75695a'},
  nums:'Kampf um Berlin: rund 2,3 Millionen sowjetische Soldaten mit über 6.000 Panzern gegen etwa 766.000 Verteidiger, darunter Volkssturm und Jugend. Von Mitte April bis zum 2. Mai 1945 fiel die Stadt. Rund 81.000 sowjetische Soldaten fielen dabei.',
  board:[
    "b..b..r.b..",
    ".c....r....",
    "....b.r..c.",
    "....b.c....",
    "..c...r..b.",
    ".c....r....",
    "..b...r..c.",
    "b..b..r..b." ],
  cities:[{x:1,y:1,name:'RATHENOW'},{x:9,y:2,name:'SPANDAU'},
          {x:6,y:3,name:'TIERGARTEN',bridge:true},{x:2,y:4,name:'TEMPELHOF'},
          {x:1,y:5,name:'POTSDAM'},{x:9,y:6,name:'KÖPENICK'}],
  pStart:[['2. US-Pz.',0,2],['84. US-Inf.',3,0],['5. US-Pz.',0,5],['104. US-Inf.',5,7],['78. US-Inf.',0,6]],
  eStart:[['Münchberg-Div.',9,1],['20. Pz.-Gren.',9,5],['9. Fallschirm',10,3],['Volkssturm Berlin',8,6],['56. Inf.',10,0]],
  pStr:100, eStr:55,
  pRein:['3. US-Pz.','7. US-Pz.','52. Britische','116. US-Inf.'],
  eRein:['Volkssturm','Pz.-Schule','Werfer-Abt.','SS-Brig.'],
  pEntry:[[0,1],[0,4],[0,6]], types:{'b':'steppe'}}
];
let THEATER=THEATERS[2], CAR=null, CAREER=null;
const CW=11, CH=8;
function theaterById(key){ for(const t of THEATERS){ if(t.key===key) return t; } return null; }
function cT(x,y){ if(!THEATER||x<0||y<0||x>=CW||y>=CH) return '~'; return THEATER.board[y][x]; }
function cPass(x,y){ const t=cT(x,y); return t!=='~'&&t!=='r'; }
function cCityAt(x,y){ if(!THEATER) return null;
  for(const c of THEATER.cities){ if(c.x===x&&c.y===y) return c; } return null; }
function cIsBeach(t){ return t==='U'||t==='O'||t==='G'||t==='J'||t==='S'; }
function carDivAt(x,y){ if(!CAR) return null;
  for(const d of CAR.divs){ if(d.x===x&&d.y===y) return d; } return null; }
function carDivById(id){ if(!CAR) return null;
  for(const d of CAR.divs){ if(d.id===id) return d; } return null; }
function carMapType(x,y){
  const t=cT(x,y), c=cCityAt(x,y), o=(THEATER&&THEATER.types)||{};
  if(c&&c.bridge) return ((c.x+c.y)&1)?'polder':'fluss'; // V19: Bruecken-Staedte wechseln Flussland/Polder
  if(c&&c.port) return ((c.x+c.y)&1)?'kueste':'seen';   // V19: Hafen-Staedte wechseln Kueste/Seen
  if(c) return 'steppe';
  if(o[t]) return o[t];
  if(t==='b') return 'wald';
  if(cIsBeach(t)) return ((x*3+y*7)&1)?'kueste':'seen'; // V19: Strandfelder abwechselnd Kueste
  if(cT(x,y-1)==='~'&&t==='.') return 'seen';
  return 'steppe';
}// ==== V18g: Karriere-Karten-Belohnungen (Stadt-Bonus, Rang, Orden) ====
const RANKS=['Leutnant','Hauptmann','Major','Oberstleutnant','Oberst','Brigadegeneral'];
const RANKTH=[0,2,4,7,11,16]; // V18h: noetige Feldzug-Siege je Rang: die ersten beiden Ränge je 2 Siege, dann laenger
const HARDR=15; // V18h: Zeitlimit der schweren Variante in Runden
function siegeCount(){ // V18h: Gesamtzahl der gewonnenen Karriere-Feldzuege
  let a=[]; try{ a=JSON.parse(storeGet('k1944-siege')||'[]'); }catch(e){}
  if(!Array.isArray(a)) a=[];
  return a.length;
}
function rankNow(){
  const n=siegeCount();
  for(let i=RANKS.length-1;i>=0;i--){ if(n>=RANKTH[i]) return RANKS[i]; }
  return RANKS[0];
}
// ==== V18i: Einsatz-Rang der Einzelschlacht (eigene kleine Leiter, Deckel unter dem Karriere-Hoechstrang) ====
const SBRANKS=['Leutnant','Hauptmann','Major','Oberstleutnant'];
const SBRTH=[0,5,12,20]; // V18i: noetige Siege in der Einzelschlacht je Rang
function sbSiegeCount(){
  const n=parseInt(storeGet('k1944-sb-siege'),10);
  return (n>0)?n:0;
}
function sbRankNow(){
  const n=sbSiegeCount();
  for(let i=SBRANKS.length-1;i>=0;i--){ if(n>=SBRTH[i]) return SBRANKS[i]; }
  return SBRANKS[0];
}
function updateBtnStartTxt(){ // V18i: Einsatz-Rang am Einzelschlacht-Knopf
  $('btnStart').textContent='⚔ EINZELSCHLACHT BEGINNEN · RANG: '+sbRankNow().toUpperCase();
}
function cityAt(x,y){ return THEATER.cities.find(function(q){ return q.x===x&&q.y===y; })||null; }
function cityBonus(d,msg,cap){ // V18g: Division steht auf einer Stadt: +5 Stärke Stadt-Bonus
  const c=cityAt(d.x,d.y);
  if(!c) return msg;
  d.str=Math.min(100,d.str+5);
  if(CAR&&cap){ // V18h: neu genommene Stadt zaehlt fuer den Sturm-Orden (3 in einer Runde)
    if(CAR.lastCapR===CAR.round){ CAR.cityRun=(CAR.cityRun||1)+1; } else { CAR.cityRun=1; CAR.lastCapR=CAR.round; }
    if(CAR.cityRun>=3){ CAR.sturm=true; }
  }
  return msg+' '+c.name+' genommen: +5 Stärke Stadt-Bonus!';
}
function carNew(){
  CAR={ tkey:THEATER.key, round:1, seq:0, own:{}, divs:[], queue:[], sel:null, final:null };
  THEATER.pStart.forEach((p,i)=>CAR.divs.push({id:'p'+i,side:'p',name:p[0],x:p[1],y:p[2],str:THEATER.pStr,moved:false}));
  THEATER.eStart.forEach((p,i)=>CAR.divs.push({id:'e'+i,side:'e',name:p[0],x:p[1],y:p[2],str:THEATER.eStr,moved:false}));
  for(let y=0;y<CH;y++) for(let x=0;x<CW;x++){
    const t=cT(x,y); if(t==='~'||t==='r') continue;
    CAR.own[x+','+y]=cIsBeach(t)?'p':'e';
  }
  carSave();
}
function carSave(){ if(CAR) storeSet('k1944-career-'+THEATER.key, JSON.stringify(CAR)); }
function carLoad(key){ key=key||THEATER.key;
  let s=storeGet('k1944-career-'+key);
  if(!s&&key==='normandie') s=storeGet('k1944-career'); // aelterer Spielstand
  if(!s) return null;
  try{ const j=JSON.parse(s); if(j&&j.divs&&j.round) return j; }catch(e){} return null; }
function carCInfo(txt){ const el=$('carInfo'); if(el) el.textContent=txt; }
function updateBtnCareerTxt(){
  $('btnCareer').textContent='🗺 KARRIERE 1942 – 1945 · RANG: '+rankNow().toUpperCase(); // V18g: Rang im Menue-Knopf
}
// ==== Schauplatz-Auswahl ====
function theaterStatus(t){
  const c=carLoad(t.key);
  let o={}; try{ o=JSON.parse(storeGet('k1944-orden-'+t.key)||'{}'); }catch(e){} // V18g: Orden je Feldzug
  const ot=(o.blitz?' ⚡':'')+(o.ehren?' 🛡':'')+(o.sturm?' 🔥':'')+(o.sauber?' 🧹':'')+(o.hart?' ⏱':'')+(o.wieder?' 🎖':''); // V18h: alle Orden
  if(c&&c.final==='win'){
    return '<div class="st">VOLLENDET: SIEG · '+c.round+' Runden'+ot+'</div>';
  }
  if(c&&c.final==='lose') return '<div class="st">VOLLENDET: NIEDERLAGE · Runde '+c.round+'</div>';
  if(c) return '<div class="st">Gespeichert: Runde '+c.round+' · '+c.divs.filter(function(d){return d.side==='p';}).length+' eigene Divisionen</div>';
  if(o.runden) return '<div class="st">VOLLENDET: SIEG · '+o.runden+' Runden'+ot+'</div>'; // V18h: Orden ueberdauern einen Neustart
  return '<div class="st">Noch nicht begonnen.</div>';
}
function buildTheaters(){
  const row=$('theaterRow'); row.innerHTML='';
  for(const t of THEATERS){
    const d=document.createElement('div'); d.className='thr';
    d.innerHTML='<div class="ty">'+t.tlabel+' · '+t.land+'</div>'+
      '<div class="nm">'+t.name+'</div>'+
      '<div class="nums">'+t.nums+'</div>'+theaterStatus(t);
    d.onclick=function(){ THEATER=t; CAR=null; carShow(); };
    row.appendChild(d);
  }
}
function showTheater(){
  groupOff(); SEL=[]; if(PLACING) PLACING=false; closeBuildPop();
  $('scrHome').classList.add('hide'); $('ovEnd').classList.add('hide'); $('ovHelp').classList.add('hide');
  $('scrCareer').classList.add('hide');
  $('top').style.display='none'; $('bottom').style.display='none';
  buildTheaters();
  $('scrTheater').classList.remove('hide');
  started=false; if(S) S.pause=true;
}
$('btnTheaterBack').onclick=function(){ $('scrTheater').classList.add('hide'); goHomeMenu(); };
function carShow(){
  if(!CAR) CAR=carLoad(THEATER.key);
  if(CAR&&CAR.final){ CAR=null; }
  if(CAR){ CAR.anims=[]; CAR.pending=null; } // V20: Animation ueberlebt kein Neu-Laden
  if(!CAR) carNew();
  if(CAR.tkey){ const t=theaterById(CAR.tkey); if(t) THEATER=t; }
  groupOff(); SEL=[]; if(PLACING) PLACING=false;
  closeBuildPop();
  $('scrHome').classList.add('hide'); $('ovEnd').classList.add('hide'); $('ovHelp').classList.add('hide');
  $('scrTheater').classList.add('hide');
  $('top').style.display='none'; $('bottom').style.display='none';
  CAR.sel=null;
  carZoom=carStartZoom(); carPanX=0; carPanY=0; // V21f: grosse Bildschirme starten herangezoomt, Pan/Zoom wirken sofort
  $('carTitle').textContent='KARRIERE: '+THEATER.name+' '+THEATER.tlabel+' · RANG: '+rankNow().toUpperCase(); // V18g: Rang im Titel
  $('scrCareer').classList.remove('hide');
  started=false; if(S) S.pause=true;
  updateBtnCareerTxt();
  if(CAR.queue&&CAR.queue.length&&started===false&&(!S||!S.over)){ carNext(); return; }
  drawCareer();
}
// ==== Gefecht aus der Karriere starten ====
function carScale(S,pStr,eStr){
  const prune=function(side,str){
    const list=S.squads.filter(function(q){ return q.side===side; });
    const keep=Math.max(2,Math.round(list.length*clamp(str,20,100)/100));
    for(let i=0;i<list.length-keep;i++) list[list.length-1-i].gone=true;
  };
  prune('p',pStr); prune('e',eStr);
}
function carBattle(att,def,fromQueue){
  CAR.seq=(CAR.seq||0)+1;
  const playerAtt=att.side==='p';
  curMap={ type:carMapType(def.x,def.y), seed:101+(def.x*13+def.y*89)*31+CAR.round*7+CAR.seq*211 };
  CAREER={ att:att, def:def, playerAtt:playerAtt, fromQueue:!!fromQueue, p0:0, e0:0 };
  groupOff(); SEL=[]; if(PLACING) PLACING=false; closeBuildPop();
  $('scrCareer').classList.add('hide'); $('scrHome').classList.add('hide');
  newBattle(curFac,curDiff);
  S.biome=THEATER.biome||'gruen';
  if(CAR&&CAR.nextWeather){ S.weather=CAR.nextWeather; CAR.nextWeather=null; } // V21: Feldzug-Ereignis bestimmt das Wetter
  buildTerrain();
  carScale(S, playerAtt?att.str:def.str, playerAtt?def.str:att.str);
  // Erfahrung der Division: gewonnene Gefechte geben den Truppen Start-Stufen
  const pwDiv=playerAtt?att:def, ewDiv=playerAtt?def:att;
  const pv=Math.min(3,pwDiv.wins||0), ev=Math.min(3,ewDiv.wins||0);
  for(const q of S.squads){ if(q.dead||q.gone) continue; q.lvl=(q.side==='p')?pv:ev; }
  CAREER.p0=fighting(S,'p').length; CAREER.e0=fighting(S,'e').length;
  pushMsg(S,'KARRIERE: '+(playerAtt?(att.name+' greift '+def.name+' an.'):('Wehrmacht greift an: '+def.name+' verteidigt!')));
  S.pause=false;
}
// ==== Gefechts-Ergebnis anwenden (Knopf ZUR KARTE) ====
function carApplyResult(){
  if(!CAREER) return;
  const C=CAREER; CAREER=null;
  const o=S.over;
  const pRatio=(C.p0>0)?fighting(S,'p').length/C.p0:1;
  const eRatio=(C.e0>0)?fighting(S,'e').length/C.e0:1;
  const att=C.att, def=C.def;
  const attAlive=CAR.divs.indexOf(att)>=0, defAlive=CAR.divs.indexOf(def)>=0;
  const kill=function(d){ CAR.divs=CAR.divs.filter(function(q){ return q!==d; }); };
  const wStr=function(d,r){ d.str=Math.max(25,Math.round(100*r)); };
  const bN=(o==='win'&&S&&S.bonus)?S.bonus.filter(function(g){ return bonusOK(S,g); }).length:0; // V18f: erfuellte Bonus-Ziele
  const bonusTxt=(bN>0)?', +'+(bN*2)+' Bonus-Stärke für '+(bN===1?'1 Bonus-Ziel':bN+' Bonus-Ziele'):'';
  if(o==='win'||o==='lose'){
    const pWon=(o==='win');
    if(C.playerAtt){
      if(pWon){ kill(def); att.x=def.x; att.y=def.y; att.moved=true; wStr(att,pRatio);
        att.wins=(att.wins||0)+1; att.str=Math.min(100,att.str+5+bN*2); // V18f: +2 je Bonus-Ziel
        CAR.own[att.x+','+att.y]='p';
        carCInfo(cityBonus(att,'Gefecht gewonnen: '+att.name+' nimmt das Feld, '+def.name+' ist zerstört. Division wächst (+5 Stärke, 1 Stern'+bonusTxt+').',true)); // V18g: Stadt-Bonus, V18h: cap (Feld war feindlich, zaehlt als Stadtnahme)
      } else { kill(att); wStr(def,eRatio); CAR.lostP=(CAR.lostP||0)+1; // V18g: eigene Division verloren
        carCInfo('Gefecht verloren: '+att.name+' ist zerstört, '+def.name+' hält das Feld.');
      }
    } else {
      if(pWon){ kill(att); wStr(def,pRatio);
        def.wins=(def.wins||0)+1; def.str=Math.min(100,def.str+5+bN*2); // V18f: +2 je Bonus-Ziel
        carCInfo('Verteidigung gewonnen: '+att.name+' ist zerstört, '+def.name+' hält das Feld. Division wächst (+5 Stärke, 1 Stern'+bonusTxt+').');
      } else { kill(def); att.x=def.x; att.y=def.y; wStr(att,eRatio); CAR.lostP=(CAR.lostP||0)+1; // V18g: eigene Division verloren
        CAR.own[att.x+','+att.y]='e';
        carCInfo('Verteidigung verloren: '+def.name+' ist zerstört, '+att.name+' nimmt das Feld.');
      }
    }
  } else { // unentschieden: Angreifer zieht sich zurueck
    att.str=Math.max(20,att.str-25); def.str=Math.max(20,def.str-25); att.moved=true;
    carCInfo('Unentschieden: '+att.name+' zieht sich zurück.');
  }
  $('ovEnd').classList.add('hide'); gameLoopOverShown=null;
  CAR.sel=null;
  carSave();
  if(carFinalCheck()) return;
  if(C.fromQueue){ carNext(); return; } // Wehrmacht-Zug: weiter in der Schlange
  $('scrCareer').classList.remove('hide'); // eigener Angriff: Runde laeuft weiter
  drawCareer();
}
function carFinalCheck(){
  if(!CAR||CAR.final) return !!CAR;
  if(CAR.divs.filter(function(d){ return d.side==='p'; }).length===0){ carFinal('lose'); return true; }
  if(THEATER.cities.every(function(c){ return CAR.own[c.x+','+c.y]==='p'; })){ carFinal('win'); return true; }
  return false;
}
function carFinal(res){
  CAR.final=res;
  CAR.queue=[]; carSave();
  started=false;
  $('scrCareer').classList.add('hide');
  $('ovEnd').classList.remove('hide');
  $('endTitle').textContent=(res==='win'?'KARRIERE: SIEG':'KARRIERE: NIEDERLAGE');
  let sub;
  if(res==='win'){
    sub='Alle '+THEATER.cities.length+' Städte von '+THEATER.name+' sind in alliierter Hand. Der Karriere-Feldzug ist gewonnen.';
    // V18g+V18h: Feldzug-Belohnung: Beförderung (Rang) und Orden vergeben und dauerhaft speichern
    const vorR=rankNow(); // V18h: Rang vor dem Sieg (fuer die Befoerderungs-Meldung)
    let a=[]; try{ a=JSON.parse(storeGet('k1944-siege')||'[]'); }catch(e){}
    if(!Array.isArray(a)) a=[];
    const prior=a.filter(function(k){ return k===THEATER.key; }).length; // V18h: wie oft dieser Schauplatz schon gewonnen war
    a.push(THEATER.key); // V18h: JEDER Sieg zaehlt fuer den Rang (auch Wiederholungen spielen weiter hoch)
    storeSet('k1944-siege',JSON.stringify(a));
    let ordens={}; try{ ordens=JSON.parse(storeGet('k1944-orden-'+THEATER.key)||'{}')||{}; }catch(e){} // V18h: alte Orden bleiben erhalten
    if(CAR.round<=12){ ordens.blitz=true; }
    if(!CAR.lostP){ ordens.ehren=true; }
    if(CAR.sturm){ ordens.sturm=true; } // V18h: Sturm-Orden, 3 Staedte in einer Runde
    if(!CAR.divs.some(function(d){ return d.side==='e'; })){ ordens.sauber=true; } // V18h: Saeuberungs-Orden
    if(CAR.hard){ ordens.hart=true; } // V18h: Haerte-Orden, schwere Variante gewonnen
    if(prior>=1){ ordens.wieder=true; } // V18h: Wiederholungs-Orden, Schauplatz erneut gewonnen
    ordens.runden=CAR.round; // V18h: fuer die Schauplatz-Liste, wenn der Speicherstand ueberschrieben wird
    storeSet('k1944-orden-'+THEATER.key,JSON.stringify(ordens));
    sub+=(rankNow()!==vorR?' Feldzug-Belohnung: Beförderung zum '+rankNow()+'!':' Feldzug-Belohnung: Rang bleibt '+rankNow()+'.');
    sub+=(ordens.blitz?' ⚡ Blitz-Orden: Sieg in höchstens 12 Runden.':'');
    sub+=(ordens.ehren?' 🛡 Ehren-Orden: keine eigene Division verloren.':'');
    sub+=(ordens.sturm?' 🔥 Sturm-Orden: 3 Städte in einer Runde erobert.':'');
    sub+=(ordens.sauber?' 🧹 Säuberungs-Orden: keine Wehrmacht-Division übrig.':'');
    sub+=(ordens.hart?' ⏱ Härte-Orden: schwere Variante mit Zeitlimit gewonnen.':'');
    sub+=(ordens.wieder?' 🎖 Wiederholungs-Orden: Schauplatz erneut gewonnen.':'');
  } else {
    sub=(CAR.timedout?'Zeitlimit überschritten: '+HARDR+' Runden sind um. ':'Alle eigenen Divisionen sind zerstört. ')+THEATER.name+' bleibt in deutscher Hand.'; // V18h: Niederlage im Zeitlimit
  }
  $('endSub').textContent=sub;
  const cgew=THEATER.cities.filter(function(q){ return CAR.own[q.x+','+q.y]==='p'; }).length; // V18g
  $('stats').innerHTML='<div>Runden</div><div>'+CAR.round+'</div>'+
    '<div>Eigene Divisionen</div><div>'+CAR.divs.filter(function(d){ return d.side==='p'; }).length+'</div>'+
    '<div>Städte</div><div>'+cgew+' von '+THEATER.cities.length+'</div>'+ // V18g: Feldzug-Ziel
    '<div>Rang</div><div>'+rankNow()+'</div>'; // V18g
  $('btnAgain').style.display='none'; $('btnMenu').style.display='block'; $('btnCarBack').style.display='none';
}
// ==== Zug der Wehrmacht, dann neue Runde ====
function carStep(from,target){
  const key=function(x,y){ return x+','+y; };
  const prev={}; const seen={}; seen[key(from.x,from.y)]=1;
  const q=[[from.x,from.y]];
  while(q.length){
    const cur2=q.shift();
    if(cur2[0]===target.x&&cur2[1]===target.y){
      let cx=target.x, cy=target.y;
      while(prev[key(cx,cy)]&&prev[key(cx,cy)].key!==key(from.x,from.y)){
        const pr=prev[key(cx,cy)]; cx=pr.x; cy=pr.y;
      }
      return {x:cx,y:cy};
    }
    for(const st of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){ // V18j: auch schraeg
      const nx=cur2[0]+st[0], ny=cur2[1]+st[1];
      if(!cPass(nx,ny)&&!(nx===target.x&&ny===target.y)) continue;
      const od=carDivAt(nx,ny);
      if(od&&od!==from&&!(nx===target.x&&ny===target.y)) continue;
      if(seen[key(nx,ny)]) continue;
      seen[key(nx,ny)]=1; prev[key(nx,ny)]={key:key(cur2[0],cur2[1]),x:cur2[0],y:cur2[1]};
      q.push([nx,ny]);
    }
  }
  return null;
}
// ==== V20: Wehrmacht-Zuege live auf der Strategie-Karte (keine Pfeile mehr) ====
let carClock=0; // laufende Uhr der Strategie-Karte in Millisekunden
const CARANIM_STAG=420, CARANIM_DUR=900; // Versatz je Division, Dauer je Zug
function carAnimPos(d){ // Zeichen-Position: waehrend des Zugs zwischen Alt- und Neuzelle
  if(!CAR||!CAR.anims) return d;
  for(const a of CAR.anims){
    if(a.id!==d.id) continue;
    const e=clamp((carClock-a.t0)/CARANIM_DUR,0,1);
    if(e<=0) return {x:a.fx,y:a.fy};
    if(e>=1) return d;
    const s=e*e*(3-2*e); // sanft anlaufen und abbremsen
    return {x:a.fx+(a.tx-a.fx)*s, y:a.fy+(a.ty-a.fy)*s};
  }
  return d;
}
function carAnimTick(){ // pro Frame: Animation weiterschalten und Auftrag ausloesen
  if(!CAR||!CAR.pending||!CAR.anims||!CAR.anims.length) return;
  if(document.getElementById('scrCareer').classList.contains('hide')){ const f=CAR.pending; CAR.pending=null; CAR.anims=[]; f(); return; } // Bildschirm verlassen: sofort weiter ohne Animation
  drawCareer();
  let last=0;
  for(const a of CAR.anims){ last=Math.max(last,a.t0+CARANIM_DUR); }
  if(carClock>=last){ const f=CAR.pending; CAR.pending=null; CAR.anims=[]; f(); }
}
function carAnimFinish(){ // Tests und Absprung: Uhr ans Ende der Bewegung stellen
  if(!CAR||!CAR.anims||!CAR.anims.length) return;
  let last=0;
  for(const a of CAR.anims){ last=Math.max(last,a.t0+CARANIM_DUR); }
  carClock=Math.max(carClock,last+1);
}
function carEnemyPhase(){
  CAR.queue=[];
  CAR.anims=[]; // V20: Zuege der Wehrmacht laufen sichtbar ueber die Karte
  const es=CAR.divs.filter(function(d){ return d.side==='e'; });
  const ps=CAR.divs.filter(function(d){ return d.side==='p'; });
  let ai=0;
  for(const ed of es){
    let best=null, bd=1e9;
    for(const pd of ps){
      const m=Math.abs(pd.x-ed.x)+Math.abs(pd.y-ed.y);
      if(m<bd){ bd=m; best=pd; }
    }
    if(!best) continue;
    if(Math.max(Math.abs(best.x-ed.x),Math.abs(best.y-ed.y))===1){ CAR.queue.push({att:ed,def:best}); continue; } // V18j: angegriffen wird auch schraeg
    const st=carStep(ed,best);
    if(st){
      CAR.anims.push({id:ed.id,name:ed.name,fx:ed.x,fy:ed.y,tx:st.x,ty:st.y,t0:carClock+120+ai*CARANIM_STAG}); // V20: jeder Zug einzeln sichtbar
      ai++;
      ed.x=st.x; ed.y=st.y; CAR.own[st.x+','+st.y]='e';
    }
  }
  if(CAR.anims.length){ sndFire('move'); carCInfo('Wehrmacht marschiert: '+CAR.anims.map(function(a){ return a.name; }).join(', ')+'.'); }
  carSave();
  CAR.pending=(CAR.queue.length)?carNext:carPhaseDone; // V20: erst zusehen, dann Kaempfe und Rundenabschluss
  if(!CAR.anims.length){ CAR.pending(); } else { drawCareer(); }
}
function carNext(){
  while(CAR&&CAR.queue&&CAR.queue.length){
    const b=CAR.queue[0]; CAR.queue.shift();
    if(CAR.divs.indexOf(b.att)<0||CAR.divs.indexOf(b.def)<0) continue;
    carBattle(b.att,b.def,true); return;
  }
  carPhaseDone();
}
// ==== V21: Feldzug-Ereignisse (deterministisch je Schauplatz und Runde) ====
const CAREVENTS=[
  {key:'regen',      name:'Regenfront',     txt:'Das naechste Gefecht findet im Regen statt. Alle sehen ein Feld weniger.'}
 ,{key:'nacht',      name:'Stoerangriff',   txt:'Das naechste Gefecht findet bei Nacht statt. Alle sehen ein Feld weniger.'}
 ,{key:'nachschub',  name:'Nachschub',      txt:'Alle eigenen Divisionen bekommen 5 Staerke.'}
 ,{key:'sanitaeter', name:'Sanitaets-Team', txt:'Alle eigenen Divisionen bekommen 8 Staerke.'}
 ,{key:'partisanen', name:'Partisanen',    txt:'Eine Wehrmacht-Division verliert 10 Staerke.'}
];
function carEventRoll(){
  const h1=(((THEATER.key.length*131+CAR.round*977)^0x5f2c)>>>0);
  if(mulberry32(h1)()>=0.35) return null; // rund 1 von 3 Runden bringt ein Ereignis
  const h2=(((THEATER.key.length*173+CAR.round*1013)^0x2e9d)>>>0);
  return CAREVENTS[Math.floor(mulberry32(h2)()*CAREVENTS.length)%CAREVENTS.length];
}
function carEventApply(ev){
  if(ev.key==='regen'||ev.key==='nacht'){ CAR.nextWeather=ev.key; }
  else if(ev.key==='nachschub'||ev.key==='sanitaeter'){
    const amt=(ev.key==='nachschub')?5:8;
    CAR.divs.forEach(function(d){ if(d.side==='p') d.str=Math.min(100,d.str+amt); });
  } else if(ev.key==='partisanen'){
    const es=CAR.divs.filter(function(d){ return d.side==='e'; });
    if(es.length){ const s=es[CAR.round%es.length]; s.str=Math.max(25,s.str-10); }
  }
  carCInfo('EREIGNIS · '+ev.name+': '+ev.txt);
}
function carPhaseDone(){
  CAR.round++;
  CAR.divs.forEach(function(d){ d.moved=false; d.str=Math.min(100,d.str+10); });
  const pR=THEATER.pReinR||3; // Normandie: alliierte Wellen treffen schneller ein
  if(CAR.round%pR===0){ // alliierte Verstärkung an freiem Strand (sonst an der Anlandungs-Kante)
    const spots=[];
    for(let y=0;y<CH;y++) for(let x=0;x<CW;x++){
      if(cIsBeach(cT(x,y))&&!carDivAt(x,y)) spots.push([x,y]);
    }
    if(!spots.length) for(const pe of THEATER.pEntry){ if(!carDivAt(pe[0],pe[1])) spots.push(pe); }
    if(spots.length){
      const s=spots[(Math.random()*spots.length)|0];
      CAR.divs.push({id:'p'+CAR.round,side:'p',name:THEATER.pRein[(Math.round(CAR.round/pR)-1)%THEATER.pRein.length],
        x:s[0],y:s[1],str:70,moved:false});
      carCInfo(CAR.divs[CAR.divs.length-1].name+' ist als Verstärkung da (Stärke 70).');
    }
  }
  const eR=THEATER.eReinR||2; // Normandie: Wehrmacht kommt langsamer nach
  if(CAR.round%eR===0){ // Wehrmacht-Verstärkung in freier deutscher Stadt
    const spots=THEATER.cities.filter(function(q){ return CAR.own[q.x+','+q.y]==='e'&&!carDivAt(q.x,q.y); });
    if(spots.length){
      const s=spots[(Math.random()*spots.length)|0];
      CAR.divs.push({id:'e'+CAR.round,side:'e',name:EReinName(),
        x:s.x,y:s.y,str:70,moved:false});
      carCInfo('Wehrmacht-Verstärkung in '+s.name+'.');
    }
  }
  const ev21=carEventRoll(); // V21: Feldzug-Ereignis der neuen Runde
  if(ev21) carEventApply(ev21);
  carSave();
  if(CAR.hard&&CAR.round>HARDR){
 CAR.timedout=true; carSave(); carFinal('lose'); return; } // V18h: Zeitlimit der schweren Variante
  if(carFinalCheck()) return;
  $('scrCareer').classList.remove('hide');
  drawCareer();
}
function EReinName(){ const n=CAR.seq||0; return THEATER.eRein[(Math.round(CAR.round/(THEATER.eReinR||2))-1+n)%THEATER.eRein.length]; }
// ==== Strategie-Karte zeichnen ====
const carCtx=document.getElementById('carCv').getContext('2d');
// V21e: iPad und grosse Bildschirme: Strategie-Karte doppelt aufloesen (bleibt scharf im grossen Format)
// V21f: Schwellwert 768 deckt auch iPad-Hochformat ab (834 px breit)
function carSF(){ return ((window.innerWidth||0)>=768?2:1); }
function carSfInit(){ const f=carSF(); const el=document.getElementById('carCv'); el.width=CW*64*f; el.height=CH*64*f; }
// V21f: Auf grossen Bildschirmen startet die Karte HERANZOOMT (1.45): Verschieben und Zoom in BEIDE Richtungen
// wirken sofort. Bei Stufe 1 waere die ganze Karte sichtbar, Pan waere geklemmt und Rauszoomen ein No-Op.
function carStartZoom(){ return ((window.innerWidth||0)>=768?1.45:1); }
carSfInit();
let carZoom=carStartZoom(), carPanX=0, carPanY=0;
function carClampPan(){
  const w=CSW*carZoom, h=CSH*carZoom;
  carPanX=Math.min(0,Math.max(CSW-w,carPanX));
  carPanY=Math.min(0,Math.max(CSH-h,carPanY));
}
function carZoomAt(px,py,f){
  const nz=Math.min(3.2,Math.max(1,carZoom*f));
  carPanX=px-(px-carPanX)*(nz/carZoom);
  carPanY=py-(py-carPanY)*(nz/carZoom);
  carZoom=nz; carClampPan();
}
let carBgCv=null, carBgKey='';
function carBake(){
  if(carBgCv&&carBgKey===THEATER.key+'·a3') return carBgCv;
  const bg=document.createElement('canvas');
  bg.width=CSW; bg.height=CSH;
  const c=bg.getContext('2d');
  c.setTransform(1,0,0,1,0,0);
  c.fillStyle='#20313f'; c.fillRect(0,0,CSW,CSH);
  const cs=64;
  const P=THEATER.pal||{sea:'#1d2d3b',river:'#3f6d94',land:'#5b6d45',hoch:'#3c5231',stadt:'#7d7463',strand:'#b0a06f'};
  const deco=THEATER.deco||'berge';
  const winter=(P.land==='#c2c8c4');
  const stadtBio=(THEATER.biome==='stadt');
  const tz=function(x,y){ let h=x*374761393+y*668265263; h=(h^(h>>13))*1274126177; return (((h^(h>>16))>>>0)%1000)/1000; };
  // Farbe weich abdunkeln/aufhellen (Atlas-Schattierung)
  const colSh=function(hex,f){
    const r=parseInt(hex.slice(1,3),16), g=parseInt(hex.slice(3,5),16), b=parseInt(hex.slice(5,7),16);
    const mixc=function(v){ return Math.max(0,Math.min(255,Math.round(f>0? v+(255-v)*f : v*(1+f)))); };
    return 'rgb('+mixc(r)+','+mixc(g)+','+mixc(b)+')';
  };
  const landNb=function(x,y){ let n=0;
    for(const d of [[-1,-1],[0,-1],[1,-1],[-1,0],[1,0],[-1,1],[0,1],[1,1]]){ if(cT(x+d[0],y+d[1])!=='~') n++; }
    return n; };
  const cellCol=function(t,x,y){
    if(t==='~'){ return landNb(x,y)>0 ? colSh(P.sea,0.14) : colSh(P.sea,-0.14); }
    if(t==='r') return P.river;
    if(t==='b') return colSh(P.hoch,(tz(x+7,y+3)-0.5)*0.16);
    if(t==='c'||t==='k') return P.stadt;
    if(cIsBeach(t)) return P.strand;
    return colSh(P.land,(tz(x,y)-0.5)*0.12);
  };

  // Rauschen (deterministisch, salzt je Schauplatz)
  const sA=THEATER.key.charCodeAt(0)||3, sB=THEATER.key.charCodeAt(1)||7;
  const nHash=function(x,y){ let h=((x|0)+sA)*374761393+((y|0)+sB)*668265263; h=(h^(h>>13))*1274126177; return (((h^(h>>16))>>>0)%10000)/10000; };
  const vnoise=function(x,y){ const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi;
    const a0=nHash(xi,yi),b0=nHash(xi+1,yi),d0=nHash(xi,yi+1),e0=nHash(xi+1,yi+1);
    const sx=xf*xf*(3-2*xf), sy=yf*yf*(3-2*yf);
    return a0+(b0-a0)*sx+(d0-a0)*sy+(a0-b0-d0+e0)*sx*sy; };
  const fbm=function(x,y){ return vnoise(x,y)*0.5+vnoise(x*2.1+13,y*2.1+7)*0.26+vnoise(x*4.3+31,y*4.3+17)*0.15+vnoise(x*8.9+57,y*8.9+41)*0.09; };
  // 1) Grundflaechen mit sanfter Platten-Variation
  for(let y=0;y<CH;y++) for(let x=0;x<CW;x++){
    const t=cT(x,y), px=x*cs, py=y*cs;
    c.fillStyle=cellCol(t,x,y); c.fillRect(px,py,cs,cs);
    // Zell-Naht weich machen: keine harten Druckkanten zwischen Landfeldern
    if(t!=='~'&&t!=='r'){
      c.fillStyle='rgba(255,252,238,'+(0.03+tz(x,y+11)*0.05).toFixed(3)+')';
      c.fillRect(px,py,cs,cs*(0.35+tz(x+3,y)*0.4));
    }
  }
  // 1b) Satelliten-Grundtextur: organische Verwitterung ueber alles Land
  {
    const TS=8;
    for(let by=0;by<CSH;by+=TS) for(let bx=0;bx<CSW;bx+=TS){
      const tx=Math.floor(bx/cs), ty=Math.floor(by/cs); const t=cT(tx,ty);
      const nz=fbm(bx/41,by/41);
      if(t==='~'){ if(nz>0.9&&landNb(tx,ty)===0){ c.fillStyle='rgba(255,255,255,'+((nz-0.9)*1.4).toFixed(2)+')'; c.fillRect(bx,by,1.5,1.5); } continue; }
      if(t==='r') continue;
      if(stadtBio||t==='c'||t==='k'){
        const sh2=(nz-0.5)*0.22;
        c.fillStyle=sh2>0?('rgba(228,224,214,'+sh2.toFixed(3)+')'):('rgba(28,26,22,'+(-sh2).toFixed(3)+')');
        c.fillRect(bx,by,TS,TS);
      } else {
        const sh=(nz-0.5)*0.30;
        c.fillStyle=sh>0?('rgba(255,248,222,'+sh.toFixed(3)+')'):('rgba(54,44,26,'+(-sh).toFixed(3)+')');
        c.fillRect(bx,by,TS,TS);
        if(nz>0.94){ c.fillStyle='rgba(255,252,238,0.35)'; c.fillRect(bx+3,by+3,1.4,1.4); }
        if(nz<0.06){ c.fillStyle='rgba(40,34,18,0.28)'; c.fillRect(bx+2,by+4,1.6,1.6); }
      }
    }
  }
  // 1c) Relief-Plastizitaet: Hoehenmodell aus Noise, Licht aus Nordwest
  {
    const G=16;
    for(let sy=0;sy<CSH;sy+=G) for(let sx=0;sx<CSW;sx+=G){
      const tx2=Math.floor(sx/cs), ty2=Math.floor(sy/cs);
      const t=cT(tx2,ty2);
      if(t==='~'||t==='r') continue;
      const h0=fbm(sx/38,sy/38), hx2=fbm((sx+G)/38,sy/38), hy2=fbm(sx/38,(sy+G)/38);
      const sl=(h0-hx2)+(h0-hy2); // Hanglage: + Licht, - Schatten
      if(sl>0.02){ c.fillStyle='rgba(255,250,228,'+Math.min(0.13,sl*0.30).toFixed(3)+')'; c.fillRect(sx,sy,G,G); }
      else if(sl<-0.02){ c.fillStyle='rgba(22,18,10,'+Math.min(0.15,-sl*0.32).toFixed(3)+')'; c.fillRect(sx,sy,G,G); }
    }
  }
  // 2) Meer: 3 Wellenbaender + Kuestenschaum; Fluesse: Uferschatten + Stroemung
  for(let y=0;y<CH;y++) for(let x=0;x<CW;x++){
    const t=cT(x,y), px=x*cs, py=y*cs, r1=tz(x,y);
    if(t==='~'){
      const nb=landNb(x,y);
      const shoal=fbm(px/29,py/29);
      if(shoal>0.74){ c.fillStyle='rgba(121,192,186,'+Math.min(0.5,(shoal-0.74)*1.6).toFixed(3)+')'; c.beginPath(); c.ellipse(px+cs/2,py+cs/2,19,11,0.35,0,7); c.fill(); }
      if(shoal<0.16){ c.fillStyle='rgba(6,16,30,0.20)'; c.fillRect(px+4,py+4,cs-8,cs-8); }
      if(nb>0){ c.strokeStyle='rgba(255,255,250,0.28)'; c.lineWidth=1.2;
        const fy=py+cs*0.35+r1*18;
        c.beginPath(); c.moveTo(px+4,fy); c.quadraticCurveTo(px+cs/2,fy-3,px+cs-4,fy); c.stroke();
      }
      c.strokeStyle='rgba(255,255,255,0.10)'; c.lineWidth=1.2;
      for(let w=0;w<3;w++){
        const wy=py+8+w*19+r1*12;
        c.beginPath(); c.moveTo(px+5,wy);
        c.quadraticCurveTo(px+cs/2,wy-(3+w),px+cs-5,wy);
        c.stroke();
      }
    } else if(t==='r'){
      const hor=(cT(x-1,y)==='r'||cT(x+1,y)==='r');
      // Flufer: dunkle Bank, js Lichtkante
      c.fillStyle='rgba(18,26,22,0.22)';
      if(cT(x,y-1)!=='r'&&cT(x,y-1)!=='~') c.fillRect(px,py,cs,4);
      if(cT(x,y+1)!=='r'&&cT(x,y+1)!=='~') c.fillRect(px,py+cs-4,cs,4);
      if(cT(x-1,y)!=='r'&&cT(x-1,y)!=='~') c.fillRect(px,py,4,cs);
      if(cT(x+1,y)!=='r'&&cT(x+1,y)!=='~') c.fillRect(px+cs-4,py,4,cs);
      c.fillStyle='rgba(84,122,56,0.42)';
      if(cT(x,y-1)!=='r'&&cT(x,y-1)!=='~') c.fillRect(px,py-3.4,cs,3.4);
      if(cT(x,y+1)!=='r'&&cT(x,y+1)!=='~') c.fillRect(px,py+cs,cs,3.4);
      if(cT(x-1,y)!=='r'&&cT(x-1,y)!=='~') c.fillRect(px-3.4,py,3.4,cs);
      if(cT(x+1,y)!=='r'&&cT(x+1,y)!=='~') c.fillRect(px+cs,py,3.4,cs);
      c.strokeStyle='rgba(255,255,255,0.20)'; c.lineWidth=1.6;
      if(hor){
        const w1=py+cs*0.38, w2=py+cs*0.66;
        c.beginPath(); c.moveTo(px+4,w1); c.quadraticCurveTo(px+cs/2,w1-3,px+cs-4,w1+2); c.stroke();
        c.beginPath(); c.moveTo(px+4,w2); c.quadraticCurveTo(px+cs/2,w2+3,px+cs-4,w2-2); c.stroke();
      } else {
        const w1=px+cs*0.38, w2=px+cs*0.66;
        c.beginPath(); c.moveTo(w1,py+4); c.quadraticCurveTo(w1-3,py+cs/2,w1+2,py+cs-4); c.stroke();
        c.beginPath(); c.moveTo(w2,py+4); c.quadraticCurveTo(w2+3,py+cs/2,w2-2,py+cs-4); c.stroke();
      }
    }
  }
  // 3) Kueste: geschwungene Schaumlinie statt Streifen
  for(let y=0;y<CH;y++) for(let x=0;x<CW;x++){
    const t=cT(x,y);
    if(t==='~'||t==='r') continue;
    const px=x*cs, py=y*cs;
    if(cT(x,y-1)==='~'||cT(x,y-1)==='r'){
      c.strokeStyle='rgba(255,255,248,0.42)'; c.lineWidth=2.2;
      c.beginPath(); c.moveTo(px,py+2);
      c.quadraticCurveTo(px+cs/4,py-1,px+cs/2,py+2.5);
      c.quadraticCurveTo(px+cs*0.75,py+6,px+cs,py+2); c.stroke();
      c.strokeStyle='rgba(255,255,248,0.16)'; c.lineWidth=4;
      c.beginPath(); c.moveTo(px,py+6); c.lineTo(px+cs,py+6); c.stroke();
    }
    if(cT(x,y+1)==='~'||cT(x,y+1)==='r'){
      c.strokeStyle='rgba(255,255,248,0.42)'; c.lineWidth=2.2;
      c.beginPath(); c.moveTo(px,py+cs-2);
      c.quadraticCurveTo(px+cs/3,py+cs+1,px+cs*0.66,py+cs-3);
      c.quadraticCurveTo(px+cs*0.85,py+cs-5,px+cs,py+cs-2); c.stroke();
    }
    if(cT(x-1,y)==='~'||cT(x-1,y)==='r'){
      c.strokeStyle='rgba(255,255,248,0.42)'; c.lineWidth=2.2;
      c.beginPath(); c.moveTo(px+2,py);
      c.quadraticCurveTo(px-1,py+cs/3,px+2.5,py+cs/2);
      c.quadraticCurveTo(px+6,py+cs*0.75,px+2,py+cs); c.stroke();
    }
    if(cT(x+1,y)==='~'||cT(x+1,y)==='r'){
      c.strokeStyle='rgba(255,255,248,0.42)'; c.lineWidth=2.2;
      c.beginPath(); c.moveTo(px+cs-2,py);
      c.quadraticCurveTo(px+cs+1,py+cs/3,px+cs-2.5,py+cs/2);
      c.quadraticCurveTo(px+cs-6,py+cs*0.75,px+cs-2,py+cs); c.stroke();
    }
  }
  // 4) Vegetation und Relief im Satelliten-Stil (Licht aus Nordwest)
  const dropSh=function(x,y,r){ c.fillStyle='rgba(24,26,15,0.28)'; c.beginPath(); c.ellipse(x+1.5+r*0.12,y+1.9+r*0.1,r*1.02,Math.max(1.5,r*0.5),0,0,7); c.fill(); };
  const tree=function(x,y,r,dark,mid,lit){
    dropSh(x,y,r);
    c.fillStyle=dark; c.beginPath(); c.arc(x,y,r,0,7); c.fill();
    c.fillStyle=mid; c.beginPath(); c.arc(x-r*0.16,y-r*0.2,r*0.8,0,7); c.fill();
    c.fillStyle=lit; c.beginPath(); c.arc(x-r*0.3,y-r*0.36,r*0.5,0,7); c.fill();
  };
  const conifer=function(x,y,h2){ // Nadelbaum mit Stamm, zwei Kegeln, Licht und Schatten
    dropSh(x,y,h2*0.34);
    c.fillStyle='rgba(40,32,20,0.8)'; c.fillRect(x-0.9,y+h2*0.2,1.8,h2*0.32);
    c.fillStyle=winter?'#2c4132':'#243d2a';
    c.beginPath(); c.moveTo(x,y-h2); c.lineTo(x+h2*0.42,y+h2*0.34); c.lineTo(x-h2*0.42,y+h2*0.34); c.closePath(); c.fill();
    c.fillStyle=winter?'rgba(238,248,252,0.9)':'rgba(112,142,82,0.85)';
    c.beginPath(); c.moveTo(x,y-h2); c.lineTo(x+h2*0.15,y-h2*0.35); c.lineTo(x-h2*0.15,y-h2*0.35); c.closePath(); c.fill();
  };
  const shrub=function(x,y,r0){
    dropSh(x,y,r0);
    c.fillStyle='rgba(104,118,64,0.92)'; c.beginPath(); c.arc(x,y,r0,0,7); c.fill();
    c.fillStyle='rgba(152,166,106,0.85)'; c.beginPath(); c.arc(x-r0*0.3,y-r0*0.3,r0*0.5,0,7); c.fill();
  };
  for(let y=0;y<CH;y++) for(let x=0;x<CW;x++){
    const t=cT(x,y);
    if(t==='~'||t==='r') continue;
    const px=x*cs, py=y*cs;
    if(stadtBio){ // Stadt-Satellit: Strassenraster, Dachlandschaft, Parks, Truemmer
      c.strokeStyle='rgba(228,226,218,0.4)'; c.lineWidth=1.5;
      c.beginPath();
      c.moveTo(px,py+18.5); c.lineTo(px+cs,py+18.5);
      c.moveTo(px,py+45.5); c.lineTo(px+cs,py+45.5);
      c.moveTo(px+21.5,py); c.lineTo(px+21.5,py+cs);
      c.moveTo(px+43.5,py); c.lineTo(px+43.5,py+cs);
      c.stroke();
      for(let bi2=0;bi2<8;bi2++){
        const nzt=nHash(x*9+bi2,y*5+2);
        const hx2=px+3+((tz(x+bi2,y*3)*(cs-13))|0), hy2=py+3+((tz(x*7,y+bi2)*(cs-13))|0);
        c.fillStyle='rgba(24,22,18,0.4)'; c.fillRect(hx2-1,hy2-1,9,7);
        c.fillStyle=(nzt>0.66)?'rgba(150,144,134,0.95)':((nzt>0.33)?'rgba(128,122,113,0.95)':'rgba(110,106,98,0.95)');
        c.fillRect(hx2,hy2,8,6);
        c.fillStyle='rgba(234,230,218,0.32)'; c.fillRect(hx2,hy2,8,1.3);
      }
      if(nHash(x*11,y*13)>0.78){ tree(px+8+nHash(x,y*3)*44, py+8+nHash(x*3,y)*42, 4.2+((nHash(x,y))*2|0), 'rgba(30,48,24,0.9)','#2f4a2a','rgba(98,134,64,0.8)'); }
      if(t==='b'){ // Truemmerhuegel der Stadt mit Schuttfeld
        const hx3=px+cs/2, hy3=py+cs-10, hr=20+tz(x,y)*8;
        c.fillStyle='rgba(16,15,12,0.32)'; c.beginPath(); c.ellipse(hx3+2,hy3+3,hr*0.95,hr*0.5,0,0,7); c.fill();
        c.fillStyle=colSh(P.hoch,0.14);
        c.beginPath(); c.moveTo(hx3-hr,hy3); c.quadraticCurveTo(hx3,hy3-hr*0.9,hx3+hr,hy3); c.closePath(); c.fill();
        c.strokeStyle='rgba(225,220,205,0.3)'; c.lineWidth=1.4;
        c.beginPath(); c.moveTo(hx3-hr*0.6,hy3-6); c.quadraticCurveTo(hx3,hy3-hr*0.85,hx3+hr*0.55,hy3-8); c.stroke();
        c.fillStyle='rgba(210,204,188,0.6)';
        for(let s2=0;s2<7;s2++) c.fillRect(hx3-hr*0.6+tz(x+s2,y)*hr*0.6, hy3-3-tz(y+s2,x)*hr*0.45, 2.2, 2.2);
      }
      continue;
    }
    if(t==='b'){
      if(deco==='duenen'){ // Duenenkamm: Luv-Kamm hell, Lee-Facette dunkel
        for(let d2=0;d2<3;d2++){
          const dx0=px+10+d2*18+tz(x,d2)*5, dy0=py+24+d2*13, dr=12+tz(d2,y)*6;
          c.fillStyle=colSh(P.hoch,-0.16);
          c.beginPath(); c.moveTo(dx0,dy0);
          c.quadraticCurveTo(dx0+dr*0.45,dy0-dr*0.62,dx0+dr,dy0);
          c.quadraticCurveTo(dx0+dr*0.45,dy0+dr*0.32,dx0,dy0); c.closePath(); c.fill();
          c.fillStyle='rgba(255,248,224,0.55)';
          c.beginPath(); c.moveTo(dx0,dy0); c.quadraticCurveTo(dx0+dr*0.45,dy0-dr*0.62,dx0+dr,dy0);
          c.quadraticCurveTo(dx0+dr*0.5,dy0-dr*0.25,dx0+dr*0.12,dy0-dr*0.12); c.closePath(); c.fill();
          c.fillStyle='rgba(120,86,42,0.3)';
          c.beginPath(); c.moveTo(dx0+dr,dy0); c.quadraticCurveTo(dx0+dr*0.5,dy0+dr*0.5,dx0+dr*0.18,dy0+dr*0.28); c.closePath(); c.fill();
        }
        c.strokeStyle='rgba(158,128,72,0.26)'; c.lineWidth=1;
        for(let r2=0;r2<5;r2++){
          const ry2=py+6+r2*12+((tz(x,y+r2)*3)|0);
          c.beginPath(); c.moveTo(px+4,ry2); c.quadraticCurveTo(px+cs/2,ry2-2.5,px+cs-4,ry2-1); c.stroke();
        }
      } else if(deco==='hecken'){ // Bocage: Knickwall mit Baumreihen
        c.strokeStyle='rgba(26,46,20,0.8)'; c.lineWidth=4.5;
        c.strokeRect(px+5,py+5,cs-10,cs-10);
        c.strokeStyle='rgba(64,96,42,0.9)'; c.lineWidth=2.2;
        c.strokeRect(px+6.5,py+6.5,cs-13,cs-13);
        for(let hi=0;hi<5;hi++){
          tree(px+7+tz(x,hi+4)*(cs-14), py+7+tz(y,hi+2)*(cs-14), 4.6+tz(x+hi,y)*2.4,
               'rgba(22,42,20,0.92)','#2f4a26','rgba(104,140,66,0.8)');
        }
        shrub(px+cs-9,py+8,2.2); shrub(px+10,py+cs-10,2.4);
      } else if(deco==='wald'){ // dichter Wald: Kronen-Mosaik mit Lichtflecken
        c.fillStyle=winter?'rgba(42,58,66,0.45)':'rgba(16,42,20,0.5)';
        for(let cb=0;cb<3;cb++){ c.beginPath(); c.ellipse(px+16+nHash(x*7+cb,y*3+cb)*32,py+20+nHash(x+cb,y*9+cb)*26,20+cb*4,14+cb*3,0,0,7); c.fill(); }
        for(let i=0;i<7;i++){
          const vx=px+6+nHash(x*13+i,y*7)*50, vy=py+7+nHash(x*5,y*17+i)*46, vr=5.4+nHash(x+i*3,y+i)*5.5;
          tree(vx,vy,vr,winter?'rgba(32,46,34,0.95)':'rgba(20,40,18,0.95)',
               winter?'#33483a':'#2c4524',
               winter?'rgba(224,240,246,0.9)':'rgba(96,134,60,0.85)');
        }
      } else { // Bergrat mit zwei Facetten, Gesteinsschutt, Schattenwurf
        const mx=px+cs/2+(tz(x,y)-0.5)*10, my=py+cs-9, h1=30+tz(x,y)*12;
        const mz=px+cs*0.74, mzh=16+tz(x+5,y)*8;
        c.fillStyle='rgba(24,26,15,0.30)'; c.beginPath(); c.ellipse(mx+3,my+2,h1*0.95,7,0,0,7); c.fill();
        c.fillStyle=colSh(P.hoch,-0.24);
        c.beginPath(); c.moveTo(mx,my-h1); c.lineTo(mx+h1*0.85+7,my); c.lineTo(mx-2,my); c.lineTo(mx,my-h1); c.closePath(); c.fill();
        c.fillStyle=colSh(P.hoch,0.32);
        c.beginPath(); c.moveTo(mx,my-h1); c.lineTo(mx-h1*0.8,my); c.lineTo(mx+2,my); c.closePath(); c.fill();
        c.fillStyle=colSh(P.hoch,0.06);
        c.beginPath(); c.moveTo(mz,my-mzh); c.lineTo(mz+mzh*0.7,my); c.lineTo(mz-6,my); c.closePath(); c.fill();
        c.fillStyle='rgba(210,206,196,0.6)';
        for(let s2=0;s2<8;s2++) c.fillRect(mx-h1*0.5+tz(x+s2,y)*h1*0.7, my-2-tz(y+s2,x)*h1*0.4, 1.8,1.8);
        c.strokeStyle='rgba(255,252,240,0.5)'; c.lineWidth=1.4;
        c.beginPath(); c.moveTo(mx,my-h1); c.lineTo(mx-h1*0.35,my-h1*0.28); c.stroke();
        c.fillStyle=winter?'rgba(250,253,255,0.92)':'rgba(255,250,232,0.3)';
        c.beginPath(); c.moveTo(mx,my-h1); c.lineTo(mx-h1*0.24,my-h1*0.66); c.lineTo(mx+h1*0.2,my-h1*0.6); c.closePath(); c.fill();
      }
      continue;
    }
    // offenes Land
    if(deco==='duenen'){
      c.strokeStyle='rgba(255,255,240,0.10)'; c.lineWidth=1;
      for(let r2=0;r2<4;r2++){
        const ry2=py+8+r2*14+((tz(x,y+r2)*4)|0);
        c.beginPath(); c.moveTo(px+5,ry2); c.quadraticCurveTo(px+cs/2,ry2-2,px+cs-5,ry2+1); c.stroke();
      }
      if(fbm(x*2.1,y*1.3)>0.78){ c.fillStyle='rgba(126,98,54,0.35)';
        for(let g2=0;g2<5;g2++) c.fillRect(px+6+tz(x+g2,y)*50,py+8+tz(x,y+g2)*46,1.8,1.8); }
      if(nHash(x*5,y*9)>0.8){ shrub(px+8+nHash(x,y*3)*40, py+10+nHash(x*3,y)*38, 2.6); }
      if(nHash(x*29,y*31)>0.9){ tree(px+30,py+30,4.2,'rgba(56,66,34,0.85)','#4a5a2e','rgba(132,148,88,0.8)'); }
    } else if(deco==='hecken'){
      const fld=fbm(x*1.7+3,y*1.9+11);
      if(fld>0.46){ // Acker-Parzelle mit Knick an der Nordkante
        const fw=(cs-8)*(0.5+fld*0.4);
        c.fillStyle=(fld>0.72)?'rgba(206,192,124,0.5)':'rgba(58,94,52,0.45)';
        c.fillRect(px+4,py+4,fw,cs-8);
        c.strokeStyle='rgba(34,54,28,0.5)'; c.lineWidth=1; c.strokeRect(px+4,py+4,fw,cs-8);
        c.strokeStyle='rgba(26,44,20,0.75)'; c.lineWidth=2.6;
        c.beginPath(); c.moveTo(px+4,py+3); c.lineTo(px+4+fw,py+3); c.stroke();
        c.strokeStyle='rgba(70,102,46,0.9)'; c.lineWidth=1.6;
        c.beginPath(); c.moveTo(px+5,py+3); c.lineTo(px+5+fw,py+3); c.stroke();
      } else { // Gruenland mit Grasnarben
        c.strokeStyle='rgba(96,128,58,0.4)'; c.lineWidth=1;
        for(let g2=0;g2<8;g2++){
          const gx=px+5+tz(x*3+g2,y)*52, gy=py+6+tz(x,y*3+g2)*48;
          c.beginPath(); c.moveTo(gx,gy); c.lineTo(gx+1.4,gy-2.4); c.stroke();
        }
      }
      if(nHash(x*7,y*3)>0.62){ tree(px+10+nHash(x,y)*40, py+12+nHash(x*2,y)*36, 5+nHash(x,y*5)*3,
        'rgba(22,42,20,0.9)','#2f4a26','rgba(104,140,66,0.75)'); }
      if(nHash(x*17,y*23)>0.86){ shrub(px+8+nHash(x*9,y)*44,py+10+nHash(x,y*9)*40,2.3); }
    } else if(deco==='wald'){
      if(nHash(x*3,y*5)>0.5){ conifer(px+8+nHash(x,y*3)*44, py+10+nHash(x*3,y)*40, 11+nHash(x,y)*7); }
      if(nHash(x*13,y*19)>0.68){ tree(px+10+nHash(x*5,y)*40, py+10+nHash(x,y*7)*40, 5+nHash(x,y)*3,
        'rgba(22,42,20,0.9)','#2c4524','rgba(100,136,64,0.8)'); }
      if(winter&&nHash(x*4,y*6)>0.4){ c.fillStyle='rgba(246,250,253,0.5)';
        c.fillRect(px+6,py+6+((nHash(x,y)*40)|0),cs-12,4+((nHash(x*2,y)*6)|0)); }
    } else {
      const fld=fbm(x*1.3+7,y*1.6+5);
      if(fld>0.5){ // Feldparzellen im Mittelgebirge
        c.fillStyle=(fld>0.75)?'rgba(180,200,116,0.4)':'rgba(86,112,62,0.45)';
        c.fillRect(px+5,py+7,(cs-10)*(0.5+fld*0.42),cs-14);
        c.strokeStyle='rgba(40,56,30,0.45)'; c.lineWidth=1;
        c.strokeRect(px+5,py+7,(cs-10)*(0.5+fld*0.42),cs-14);
      }
      if(nHash(x*3+1,y*5)>0.5){ conifer(px+8+nHash(x,y*7)*42, py+10+nHash(x*7,y)*40, 8+nHash(x,y)*5); }
      if(nHash(x*5,y*11)>0.78){ tree(px+10+nHash(x*3,y)*40, py+10+nHash(x,y*3)*40, 5,
        'rgba(24,44,22,0.9)','#31492c','rgba(104,140,66,0.75)'); }
      c.strokeStyle='rgba(70,90,46,0.26)'; c.lineWidth=1;
      for(let g2=0;g2<6;g2++){
        const gx=px+6+tz(x*2+g2,y)*50, gy=py+8+tz(x,y*2+g2)*44;
        c.beginPath(); c.moveTo(gx,gy); c.lineTo(gx+1.2,gy-2); c.stroke();
      }
    }
  }
  // 4b) Verkehrswege und Landschafts-Extras (nur wo der Schauplatz sie kennt)
  if(THEATER.strassen){
    for(const st of THEATER.strassen){
      c.strokeStyle='rgba(240,230,205,0.5)'; c.lineWidth=3.4;
      c.beginPath();
      c.moveTo(st.pts[0][0]*cs,st.pts[0][1]*cs);
      for(let i=1;i<st.pts.length;i++){
        const a=st.pts[i-1], b2=st.pts[i];
        c.quadraticCurveTo((a[0]+b2[0])/2*cs+7,(a[1]+b2[1])/2*cs+3,b2[0]*cs,b2[1]*cs);
      }
      c.stroke();
      c.strokeStyle='rgba(120,98,58,0.4)'; c.lineWidth=0.9; c.setLineDash([5,7]); c.stroke(); c.setLineDash([]);
      const bad=st.badge||st.pts[st.pts.length-1];
      c.fillStyle='rgba(244,234,213,0.92)';
      c.beginPath(); c.arc(bad[0]*cs,bad[1]*cs,8.5,0,7); c.fill();
      c.strokeStyle='rgba(60,50,35,0.7)'; c.lineWidth=1; c.stroke();
      c.fillStyle='#1f2430'; c.font='bold 8px system-ui'; c.textAlign='center';
      c.fillText(String(st.nr),bad[0]*cs,bad[1]*cs+2.8); c.textAlign='left';
    }
  }
  if(THEATER.bahn){ // Bahnlinie parallel zur Kueste mit Schwellen
    const by1=1.42*cs;
    for(let x=0;x<CW;x++){
      if(cT(x,1)==='~') continue;
      const px=x*cs;
      c.strokeStyle='rgba(60,45,28,0.72)'; c.lineWidth=1.1;
      for(let k2=0;k2<5;k2++){ c.beginPath(); c.moveTo(px+4+k2*13,by1-5.5); c.lineTo(px+4+k2*13,by1+5.5); c.stroke(); }
      c.strokeStyle='rgba(40,30,18,0.85)'; c.lineWidth=1.8;
      c.beginPath(); c.moveTo(px,by1-3.6); c.lineTo(px+cs,by1-3.6); c.stroke();
      c.beginPath(); c.moveTo(px,by1+3.6); c.lineTo(px+cs,by1+3.6); c.stroke();
    }
  }
  if(THEATER.wadis){ // trockene Flussbetten (Wadis) mit Vegetationsflecken
    for(let y2=4;y2<CH;y2++) for(let x2=0;x2<CW;x2++){
      const t2=cT(x2,y2);
      if(t2==='~'||t2==='r'||t2==='c'||t2==='k') continue;
      if(tz(x2*3,y2*7)<0.6) continue;
      const px=x2*cs, py=y2*cs, wy=py+20+tz(x2,y2+5)*24;
      c.strokeStyle='rgba(112,88,52,0.42)'; c.lineWidth=1.7;
      c.beginPath(); c.moveTo(px+4,wy);
      c.quadraticCurveTo(px+cs*0.4,wy+9,px+cs*0.72,wy-3);
      c.quadraticCurveTo(px+cs*0.9,wy-8,px+cs-3,wy-1); c.stroke();
      c.fillStyle='rgba(96,74,44,0.3)'; c.fillRect(px+cs*0.35,wy+5,7,2); c.fillRect(px+cs*0.66,wy-6,7,2);
      c.fillStyle='rgba(112,134,72,0.75)';
      c.fillRect(px+cs*0.44,wy+1,4,2.5); c.fillRect(px+cs*0.62,wy-4,4,2); c.fillRect(px+cs*0.8,wy-7,4,2);
    }
  }
  if(!THEATER.strassen&&THEATER.cities&&THEATER.cities.length>1){ // Feldwege zwischen den Staedten
    for(let i=0;i<THEATER.cities.length-1;i++){
      const a2=THEATER.cities[i], b3=THEATER.cities[i+1];
      const ax2=a2.x*cs+cs/2, ay2=a2.y*cs+cs/2, bx2=b3.x*cs+cs/2, by2=b3.y*cs+cs/2;
      c.strokeStyle='rgba(206,192,160,0.26)'; c.lineWidth=2.4;
      c.beginPath(); c.moveTo(ax2,ay2);
      const mx2=(ax2+bx2)/2+10+(tz(i,7)*30-15), my2=(ay2+by2)/2+12+(tz(i,13)*30-15);
      c.quadraticCurveTo(mx2,my2,bx2,by2); c.stroke();
      c.strokeStyle='rgba(120,104,74,0.30)'; c.lineWidth=0.8; c.setLineDash([7,9]); c.stroke(); c.setLineDash([]);
    }
  }
  if(THEATER.delta){ // gruene Kulturlandschaft (Nildelta) um Alexandria
    for(let y2=1;y2<=2;y2++) for(let x2=8;x2<=10;x2++){
      const t2=cT(x2,y2);
      if(t2==='~'||t2==='r') continue;
      const px=x2*cs, py=y2*cs;
      c.fillStyle='rgba(96,120,62,0.34)'; c.fillRect(px,py,cs,cs);
      c.strokeStyle='rgba(64,86,40,0.42)'; c.lineWidth=1;
      for(let f2=0;f2<4;f2++){ c.strokeRect(px+4+f2*15,py+6+(f2%2)*9,13,26-((f2%3)*7)); }
    }
  }
  // 5) Staedte: Platz, Haeuserzeile, Kirche, Hafen, Bruecke
  for(const ci of THEATER.cities){
    const px=ci.x*cs, py=ci.y*cs, cx2=px+cs/2, cy2=py+cs/2;
    c.fillStyle=winter?'rgba(238,241,240,0.22)':'rgba(255,246,220,0.20)';
    c.beginPath(); c.ellipse(cx2-1,cy2,ci.big?36:26,ci.big?27:19,0,0,7); c.fill();
    if(ci.bridge){ // Steinbruecke mit Joch und Brückengeländer
      const hor=(cT(ci.x-1,ci.y)==='r'||cT(ci.x+1,ci.y)==='r');
      c.fillStyle='#6b4f36';
      if(hor){ c.fillRect(px+2,py+cs/2-7,cs-4,14); c.fillStyle='#523a26'; c.fillRect(px+2,py+cs/2+4,cs-4,3); }
      else { c.fillRect(px+cs/2-7,py+2,14,cs-4); c.fillStyle='#523a26'; c.fillRect(px+cs/2+4,py+2,3,cs-4); }
      c.strokeStyle='rgba(30,22,14,0.7)'; c.lineWidth=1.2;
      if(hor){ for(let i=0;i<4;i++){ c.beginPath(); c.moveTo(px+8+i*14,py+cs/2-7); c.lineTo(px+8+i*14,py+cs/2+7); c.stroke(); }
        c.beginPath(); c.moveTo(px+3,py+cs/2-9); c.lineTo(px+cs-3,py+cs/2-9); c.stroke();
      } else { for(let i=0;i<4;i++){ c.beginPath(); c.moveTo(px+cs/2-7,py+8+i*14); c.lineTo(px+cs/2+7,py+8+i*14); c.stroke(); }
        c.beginPath(); c.moveTo(px+cs/2-9,py+3); c.lineTo(px+cs/2-9,py+cs-3); c.stroke(); }
    }
    // Haeuserzeile mit zweifarbigen Daechern
    const rows=[[-17,-13,10,8],[-6,-15,10,9],[6,-11,9,7],[-12,-2,9,7],[4,-2,8,6]];
    for(let hi=0;hi<rows.length;hi++){
      const h=rows[hi], hx=cx2+h[0], hy=cy2+h[1], hw=h[2], hh=h[3];
      const lit=(tz(ci.x*5+hi,ci.y*3)>0.5);
      c.fillStyle='rgba(18,16,10,0.35)'; c.fillRect(hx-1.5,hy+hh-1.5,hw+3,4);
      c.fillStyle=lit?'#d6c5a2':'#c0ad88'; c.fillRect(hx,hy,hw,hh);
      c.fillStyle=(hi%2===0)?'#a55240':'#8a4a38';
      c.beginPath(); c.moveTo(hx-2,hy); c.lineTo(hx+hw/2,hy-6); c.lineTo(hx+hw+2,hy); c.closePath(); c.fill();
      c.fillStyle='rgba(255,214,140,0.85)'; c.fillRect(hx+1.5,hy+2.5,2,2.5);
      if(hi%2===1) c.fillRect(hx+hw-3.5,hy+3,2,2.5);
    }
    // Kirche mit Turm

    if(ci.big){ // Grossstadt: weitere Haeuser im Aussenring
      const rows2=[[-32,-6,9,7],[30,-5,9,8],[-26,12,8,6],[24,14,9,7],[-2,-30,10,6],[18,-26,9,6]];
      for(let hi2=0;hi2<rows2.length;hi2++){
        const h=rows2[hi2], hx=cx2+h[0], hy=cy2+h[1], hw=h[2], hh=h[3];
        c.fillStyle='rgba(18,16,10,0.3)'; c.fillRect(hx-1.5,hy+hh-1.5,hw+3,4);
        c.fillStyle=(tz(ci.x+hi2,ci.y*2)>0.5)?'#d6c5a2':'#c0ad88'; c.fillRect(hx,hy,hw,hh);
        c.fillStyle=(hi2%2===0)?'#a55240':'#8a4a38';
        c.beginPath(); c.moveTo(hx-2,hy); c.lineTo(hx+hw/2,hy-5); c.lineTo(hx+hw+2,hy); c.closePath(); c.fill();
        c.fillStyle='rgba(255,214,140,0.8)'; c.fillRect(hx+1.5,hy+2.5,2,2.5);
      }
      c.fillStyle='rgba(58,74,120,0.35)'; c.fillRect(cx2+27,cy2-15,7,27); // Gemaever im Hafen
      // Vorstaedte: Blocks mit Schatten plus helle Ringstrasse um die Stadt
      c.strokeStyle='rgba(206,196,172,0.5)'; c.lineWidth=3; c.strokeRect(px+2,py+2,cs-4,cs-4);
      for(let sb=0;sb<7;sb++){
        const ox2=(sb%2?cs-17:3), oy2=7+Math.floor(sb*7.2);
        if(oy2>cs-9) break;
        c.fillStyle='rgba(20,16,10,0.3)'; c.fillRect(px+ox2+3,py+oy2+7,12,4);
        c.fillStyle=(tz(ci.x+sb,ci.y*3)>0.45)?'#c3b393':'#b2a284';
        c.fillRect(px+ox2,py+oy2,12,9);
      }
    }
    const chx=cx2-20, chy=cy2+12;
    c.fillStyle='rgba(14,12,8,0.4)'; c.fillRect(chx-2,chy+6,12,3);
    c.fillStyle='#c7b28d'; c.fillRect(chx,chy-6,9,10);
    c.fillStyle='#7b4a38'; c.beginPath(); c.moveTo(chx-2,chy-6); c.lineTo(chx+4.5,chy-14); c.lineTo(chx+11,chy-6); c.closePath(); c.fill();
    c.strokeStyle='rgba(30,25,18,0.8)'; c.lineWidth=1;
    c.beginPath(); c.moveTo(chx+4.5,chy-14); c.lineTo(chx+4.5,chy-19); c.moveTo(chx+2.5,chy-17); c.lineTo(chx+6.5,chy-17); c.stroke();
    if(ci.port){ // Hafen: Pier und Anker
      const ax=cx2+17, ay=cy2+11;
      c.strokeStyle='rgba(90,70,45,0.9)'; c.lineWidth=2.4;
      c.beginPath(); c.moveTo(ax-2,ay-4); c.lineTo(ax+7,ay-1); c.stroke();
      c.fillStyle='#e8e4d0'; c.beginPath(); c.arc(ax,ay,2.6,0,7); c.fill();
      c.strokeStyle='rgba(255,255,255,0.5)'; c.lineWidth=1;
      c.beginPath(); c.arc(ax,ay,1.1,0,7); c.stroke();
    }
  }

  // weiches Atlas-Licht + Rand-Vignette über der Landschaft
  const lg=c.createLinearGradient(0,0,0,CH*cs);
  lg.addColorStop(0,'rgba(255,240,205,0.06)');
  lg.addColorStop(0.6,'rgba(255,240,205,0)');
  lg.addColorStop(1,'rgba(24,18,10,0.10)');
  c.fillStyle=lg; c.fillRect(0,0,CW*cs,CH*cs);
  carBgCv=bg; carBgKey=THEATER.key+'·a3';
  return bg;
}
function drawCareer(){
  const bg=carBake();
  const c=carCtx, cs=64, sf21e=carSF(); // V21e: Aufloesungs-Faktor fuer grosse Bildschirme
  c.setTransform(sf21e,0,0,sf21e,0,0);
  c.clearRect(0,0,CSW,CSH);
  if(!CAR){ c.drawImage(bg,0,0); return; }
  c.setTransform(carZoom*sf21e,0,0,carZoom*sf21e,carPanX*sf21e,carPanY*sf21e);
  c.drawImage(bg,0,0);
  // 6) Gebiets-Farben weicher ueber die Textur legen
  for(let y=0;y<CH;y++) for(let x=0;x<CW;x++){
    const t=cT(x,y);
    if(t==='~'||t==='r') continue;
    const px=x*cs, py=y*cs;
    const o=CAR.own[x+','+y];
    if(o==='p'){ c.fillStyle='rgba(143,178,217,0.19)'; c.fillRect(px,py,cs,cs); }
    else { c.fillStyle='rgba(163,60,46,0.12)'; c.fillRect(px,py,cs,cs); }
    // Frontlinie: Eigentumsgrenze als farbiger Strich
    for(const st of [[1,0],[0,1]]){
      const nx=x+st[0], ny=y+st[1];
      if(nx>=CW||ny>=CH) continue;
      const nt=cT(nx,ny);
      if(nt==='~'||nt==='r') continue;
      const no=CAR.own[nx+','+ny];
      if(no!==o){
        c.strokeStyle=(o==='p')?'rgba(143,178,217,0.65)':'rgba(200,90,70,0.6)';
        c.lineWidth=1.6;
        c.beginPath();
        if(st[0]===1){ c.moveTo(px+cs,py); c.lineTo(px+cs,py+cs); } else { c.moveTo(px,py+cs); c.lineTo(px+cs,py+cs); }
        c.stroke();
      }
    }
  }
  // 7) feines Punktraster (dezent, Atlas-Look)
  c.strokeStyle='rgba(0,0,0,0.10)'; c.lineWidth=1; c.setLineDash([2,7]);
  for(let y=1;y<CH;y++){ c.beginPath(); c.moveTo(0,y*cs); c.lineTo(CW*cs,y*cs); c.stroke(); }
  for(let x=1;x<CW;x++){ c.beginPath(); c.moveTo(x*cs,0); c.lineTo(x*cs,CH*cs); c.stroke(); }
  c.setLineDash([]);
  // 8) Atlas-Beschriftungen mit weissem Hofen
  if(THEATER.labels){
    c.font='italic 10px Georgia, serif';
    for(const L of THEATER.labels){
      const lx=L[0]*cs+6, ly=L[1]*cs+14;
      c.fillStyle='rgba(0,0,0,0.5)'; c.fillText(L[2],lx+1,ly+1);
      c.fillStyle='rgba(255,255,255,0.78)'; c.fillText(L[2],lx,ly);
    }
  }
  // 9) Stadt-Namen auf kleinen Schildern
  for(const ci of THEATER.cities){
    c.textAlign='center';
    c.font=ci.big?'bold 13px system-ui':'bold 9.5px system-ui';
    const tx2=ci.x*cs+cs/2, ty2=(ci.big?ci.y*cs+cs-8:ci.y*cs+cs-12);
    const wtxt=Math.max(c.measureText(ci.name).width+8,ci.big?26:22);
    c.fillStyle='rgba(18,15,10,0.55)';
    cRoundRect(c,tx2-wtxt/2,ty2-9,wtxt,12,3); c.fill();
    c.fillStyle='#f4ead5'; c.fillText(ci.name,tx2,ty2);
    c.textAlign='left';
  }
  // 10) Atlas-Rahmen, Eckticken, Kompassrose, Massstab
  c.strokeStyle='rgba(244,234,213,0.6)'; c.lineWidth=3; c.strokeRect(2,2,CSW-4,CSH-4);
  c.strokeStyle='rgba(244,234,213,0.28)'; c.lineWidth=1; c.strokeRect(6,6,CSW-12,CSH-12);
  c.strokeStyle='rgba(244,234,213,0.75)'; c.lineWidth=1.4;
  for(const crn of [[2,2,1,1],[CSW-2,2,-1,1],[2,CSH-2,1,-1],[CSW-2,CSH-2,-1,-1]]){
    c.beginPath(); c.moveTo(crn[0]+crn[2]*14,crn[1]); c.lineTo(crn[0],crn[1]); c.lineTo(crn[0],crn[1]+crn[3]*14); c.stroke();
  }
  // Kompassrose mit 8 Strahlen
  const kx2=CSW-34, ky2=52, KD='rgba(244,234,213,0.85)', KL='rgba(244,234,213,0.45)';
  c.save();
  c.translate(kx2,ky2);
  for(let i=0;i<8;i++){
    const long=(i%2===0);
    const L2=long?16:9;
    c.rotate(Math.PI/4); // jede Runde 45 Grad weiter
    c.fillStyle=long?KD:KL;
    c.beginPath();
    c.moveTo(0,-L2);
    c.lineTo(3,0);
    c.lineTo(-3,0);
    c.closePath(); c.fill();
  }
  c.strokeStyle=KL; c.lineWidth=1;
  c.beginPath(); c.arc(0,0,18,0,7); c.stroke();
  c.fillStyle=KD; c.beginPath(); c.arc(0,0,2,0,7); c.fill();
  c.restore();
  c.fillStyle='rgba(244,234,213,0.9)'; c.font='bold 11px system-ui';
  c.fillText('N',kx2-4,ky2-24);
  // Massstab mit wechselnden Segmenten (0 - 25 - 50 km)
  const mx2=CSW-104, my2=CSH-14, seg=17.5;
  c.strokeStyle='rgba(244,234,213,0.75)'; c.lineWidth=1.2;
  c.strokeRect(mx2,my2-3,seg*4,6);
  for(let i=0;i<4;i++){ if(i%2===0){ c.fillStyle='rgba(244,234,213,0.8)'; c.fillRect(mx2+i*seg+0.5,my2-2.5,seg-1,5); } }
  for(let i=0;i<=4;i++){ c.beginPath(); c.moveTo(mx2+i*seg,my2-5); c.lineTo(mx2+i*seg,my2+5); c.stroke(); }
  c.fillStyle='rgba(244,234,213,0.85)'; c.font='9.5px system-ui';
  c.fillText('0',mx2-2,my2-8); c.fillText('25',mx2+seg*2-6,my2-8); c.fillText('50 km',mx2+seg*4-14,my2-8);
  if(CAR.sel){
    const s2=carDivById(CAR.sel);
    if(s2){
      for(const st of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){ // V18j: auch schraeg
        const nx=s2.x+st[0], ny=s2.y+st[1];
        if(!cPass(nx,ny)) continue;
        const od=carDivAt(nx,ny);
        if(od&&od.side==='e'){ c.strokeStyle='rgba(220,80,60,0.95)'; c.lineWidth=3; }
        else if(!od){ c.strokeStyle='rgba(232,180,106,0.85)'; c.lineWidth=2; }
        else continue;
        c.setLineDash([7,5]); c.strokeRect(nx*cs+4,ny*cs+4,cs-11,cs-11); c.setLineDash([]);
      }
    }
  }
  // Divisionen: runde Schilde mit Schatten, Seitenstreifen, Sternen und Staerke
  for(const d of CAR.divs){
    const ap=carAnimPos(d), px=ap.x*cs, py=ap.y*cs; // V20: waehrend des Wehrmacht-Zugs sieht man den Weg
    c.save();
    if(d.side==='p'&&d.moved) c.globalAlpha=0.5;
    c.fillStyle='rgba(10,12,8,0.35)';
    cRoundRect(c,px+8,py+9,cs-15,24,5); c.fill();
    c.fillStyle=(d.side==='p')?'#41628c':'#7d3428';
    cRoundRect(c,px+6,py+7,cs-15,24,5); c.fill();
    c.strokeStyle=(d.side==='p')?'rgba(232,180,106,0.9)':'rgba(255,255,255,0.25)';
    c.lineWidth=1.5; cRoundRect(c,px+6,py+7,cs-15,24,5); c.stroke();
    c.fillStyle=(d.side==='p')?'#8fb2d9':'#c98577';
    c.fillRect(px+9,py+9,3,20);
    c.fillStyle='#f4ead5'; c.font='bold 9px system-ui'; c.textAlign='center';
    c.fillText(d.name.slice(0,10),px+cs/2+1,py+28); c.textAlign='left';
    if(d.wins>0){
      c.font='bold 10px system-ui'; c.fillStyle='#ffd66e';
      for(let s=0;s<Math.min(3,d.wins);s++) c.fillText('★',px+cs/2-9+s*8,py+18);
    }
    c.fillStyle='rgba(0,0,0,0.5)'; c.fillRect(px+7,py+35,cs-17,6);
    c.fillStyle=d.str>=60?'#7fbf7f':(d.str>=30?'#d9a441':'#c4574a');
    c.fillRect(px+7,py+36,(cs-17)*d.str/100,4);
    if(CAR.sel===d.id){ c.strokeStyle='#e8b46a'; c.lineWidth=2.5; c.strokeRect(px+3,py+4,cs-10,cs-10); }
    c.restore();
  }
  c.setTransform(sf21e,0,0,sf21e,0,0); // V21e: Rand-Vignette und Schilder fuellen die ganze Karte aus
  // Rand-Vignette der ganzen Karte
  const vg=c.createRadialGradient(CSW/2,CSH/2,CSH*0.55,CSW/2,CSH/2,CSW*0.72);
  vg.addColorStop(0,'rgba(0,0,0,0)'); vg.addColorStop(1,'rgba(5,8,12,0.30)');
  c.fillStyle=vg; c.fillRect(0,0,CSW,CSH);
  if(THEATER.seaLabel){ c.fillStyle='#cfd8e3'; c.font='bold 13px system-ui'; c.textAlign='center';
    c.save(); c.shadowColor='rgba(0,0,0,0.6)'; c.shadowBlur=3;
    c.fillText(THEATER.seaLabel,CW*cs/2,20); c.restore(); c.textAlign='left'; }
  c.fillStyle='#efe8d8'; c.font='bold 13px system-ui';
  c.save(); c.shadowColor='rgba(0,0,0,0.6)'; c.shadowBlur=3;
  c.fillText(THEATER.name+' '+THEATER.tlabel,12,cs*CH-10); c.restore();
  const pD=CAR.divs.filter(function(d){ return d.side==='p'; }).length;
  const eD=CAR.divs.filter(function(d){ return d.side==='e'; }).length;
  const gp=THEATER.cities.filter(function(q){ return CAR.own[q.x+','+q.y]==='p'; }).length;
  $('carSub').textContent='Runde '+CAR.round+' · Städte: '+gp+' von '+THEATER.cities.length+
    (CAR.hard?' · ⚡ SCHWER: Sieg bis Runde '+HARDR+' (Rest '+Math.max(0,HARDR-CAR.round+1)+')':'')+ // V18h: Zeitlimit-Anzeige
    ' · Divisionen: dir '+pD+', Wehrmacht '+eD;}
const CSW=CW*64, CSH=CH*64;;
// ==== Eingaben auf der Strategie-Karte: tippen, ziehen (verschieben), kneifen (zoomen) ====
const carPtrs={};
function carEventPoint(e){
  const el=document.getElementById('carCv'), r=el.getBoundingClientRect();
  const kx=CSW/(r.width||CSW), ky=CSH/(r.height||CSH);
  return { px:(e.clientX-r.left)*kx, py:(e.clientY-r.top)*ky };
}
function carEventCell(e){
  const p=carEventPoint(e);
  return { x:Math.floor((p.px-carPanX)/carZoom/64), y:Math.floor((p.py-carPanY)/carZoom/64) };
}
function carTap(cx,cy){
  if(!CAR||CAREER||CAR.final) return;
  if(cx<0||cy<0||cx>=CW||cy>=CH) return;
  const d=carDivAt(cx,cy);
  if(d&&d.side==='p'){
    if(d.moved){ carCInfo(d.name+' ist diese Runde schon bewegt. Runde beenden, dann geht es weiter.'); CAR.sel=null; drawCareer(); return; }
    CAR.sel=(CAR.sel===d.id)?null:d.id;
    if(CAR.sel) carCInfo(d.name+' gewählt: Nachbarfeld antippen (gerade oder schräg). Rot = Angriff.');
    drawCareer(); return;
  }
  const sel=CAR.sel?carDivById(CAR.sel):null;
  if(sel&&!sel.moved){
    const dist=Math.max(Math.abs(sel.x-cx),Math.abs(sel.y-cy)); // V18j: schraeger Zug erlaubt (gerade oder diagonal)
    if(dist===1&&cPass(cx,cy)){
      if(d&&d.side==='e'){ carBattle(sel,d,false); return; }
      if(!d){
        sel.x=cx; sel.y=cy; sel.moved=true; CAR.sel=null;
        const wasNew=CAR.own[cx+','+cy]!=='p'; // V18h: nur eine NEU genommene Stadt zaehlt fuer den Sturm-Orden
        CAR.own[cx+','+cy]='p';
        carCInfo(cityBonus(sel,sel.name+' rückt vor.',wasNew)); // V18g: Stadt-Bonus beim Vorruecken
        carSave(); drawCareer(); return;
      }
    }
  }
  CAR.sel=null; drawCareer();
}
// ==== Eingaben auf der Strategie-Karte: tippen, ziehen, kneifen (V16: kein Haken mehr nach dem Zoom) ====
// Alle Finger-Zustaende liegen offen auf Modul-Ebene, damit verlorene Events aufgeraeumt werden koennen.
let carDown=null, carPanning=false, carPinch=null; // niederer Finger / zieht gerade / Kneif-Gestik
function carDropPtr(pid){ // Finger sauber entfernen, Pinch endet, wenn weniger als zwei uebrig sind
  delete carPtrs[pid];
  if(Object.keys(carPtrs).length<2) carPinch=null;
}
function carPtrSweep(){ // Geist-Finger: liegen gebliebene Pointer nach verschlucktem Aufheben entfernen
  const cut=Date.now()-3000; // echter Kneif-Griff schickt laufend Events, still seit 3 s = Geist
  for(const k in carPtrs){ if(!carPtrs[k].t||carPtrs[k].t<cut) delete carPtrs[k]; }
  if(Object.keys(carPtrs).length<2) carPinch=null;
}
function carRearm(pid){ // nach dem Zoomen/Kneifen: der Finger, der liegen blieb, schiebt die Karte weiter
  const p=carPtrs[pid];
  if(!p){ carDown=null; return; }
  carDown={p:{px:p.px,py:p.py}, t:Date.now(), noTap:true}; // noTap: kein versehentlicher Tipp nach dem Zoom
  carPanning=false; carPinch=null;
}
(function(){
  const el=document.getElementById('carCv');
  el.addEventListener('pointerdown',function(e){
    if(!CAR||CAREER||CAR.final) return;
    carPtrSweep(); // alte Geist-Finger entfernen, sonst wird ein einzelner Finger als Kneifen missverstanden
    try{ el.setPointerCapture(e.pointerId); }catch(x){}
    const pt=carEventPoint(e); pt.t=Date.now();
    carPtrs[e.pointerId]=pt;
    const ids=Object.keys(carPtrs);
    if(ids.length===1){ carDown={p:{px:pt.px,py:pt.py}, t:Date.now()}; carPanning=false; carPinch=null; }
    else if(ids.length===2){
      const a=carPtrs[ids[0]], b=carPtrs[ids[1]];
      carPinch={ d:Math.hypot(a.px-b.px,a.py-b.py)||1, z:carZoom,
               mx:(a.px+b.px)/2, my:(a.py+b.py)/2, px:carPanX, py:carPanY };
      carDown=null;
    }
  });
  el.addEventListener('pointermove',function(e){
    if(!(e.pointerId in carPtrs)) return;
    const pt=carEventPoint(e); pt.t=Date.now();
    carPtrs[e.pointerId]=pt;
    const ids=Object.keys(carPtrs);
    if(carPinch&&ids.length>=2){
      const a=carPtrs[ids[0]], b=carPtrs[ids[1]];
      // Kneif-Partner seit 4 Sekunden stumm: das ist ein Geist-Finger, kein echter Mit-Finger
      if(Date.now()-a.t>4000){ carDropPtr(ids[0]); carRearm(ids[1]); return; }
      if(Date.now()-b.t>4000){ carDropPtr(ids[1]); carRearm(ids[0]); return; }
      const d=Math.hypot(a.px-b.px,a.py-b.py)||1;
      const nz=Math.min(3.2,Math.max(1,carPinch.z*(d/carPinch.d)));
      carPanX=carPinch.mx-(carPinch.mx-carPinch.px)*(nz/carPinch.z);
      carPanY=carPinch.my-(carPinch.my-carPinch.py)*(nz/carPinch.z);
      carZoom=nz; carClampPan(); drawCareer();
    } else if(carDown){
      const p=carPtrs[e.pointerId];
      const md=Math.hypot(p.px-carDown.p.px,p.py-carDown.p.py);
      if(md>10){ carPanning=true; }
      if(carPanning){
        carPanX+=p.px-carDown.p.px; carPanY+=p.py-carDown.p.py;
        carDown.p=p; carClampPan(); drawCareer();
      }
    }
  });
  const endPtr=function(e){
    if(!(e.pointerId in carPtrs)){ return; }
    const p=carPtrs[e.pointerId];
    carDropPtr(e.pointerId);
    const ids=Object.keys(carPtrs);
    if(ids.length===1){ carRearm(ids[0]); return; } // beim Kneifen einen Finger abgehoben: Rest-Finger schiebt sofort weiter
    if(carDown&&!carPanning&&carDown.noTap!==true&&Date.now()-carDown.t<900){
      const cx=Math.floor((p.px-carPanX)/carZoom/64), cy=Math.floor((p.py-carPanY)/carZoom/64);
      carTap(cx,cy);
    }
    carDown=null; carPanning=false;
  };
  el.addEventListener('pointerup',endPtr);
  el.addEventListener('pointercancel',endPtr);
})();
// Geist-Finger-Schutz auf Fenster-Ebene: verschluckte Aufhebe-Events nirgendwo hängen lassen
window.addEventListener('pointerup',function(e){ if(e.pointerId in carPtrs) carDropPtr(e.pointerId); });
window.addEventListener('pointercancel',function(e){ if(e.pointerId in carPtrs) carDropPtr(e.pointerId); });
window.addEventListener('blur',function(){ for(const k in carPtrs) delete carPtrs[k]; carPinch=null; carDown=null; carPanning=false; });
$('carZin').onclick=function(){ if(!CAR) return; carZoomAt(CSW/2,CSH/2,1.35); drawCareer(); };
$('carZout').onclick=function(){ if(!CAR) return; carZoomAt(CSW/2,CSH/2,1/1.35); drawCareer(); };
$('carEnd').onclick=function(){
  if(!CAR||CAREER||CAR.final||CAR.pending) return; // V20: keine zweite Runde waehrend die Wehrmacht zieht
  CAR.sel=null;
  carCInfo('Die Wehrmacht zieht …');
  carEnemyPhase();
};
$('carNew').onclick=function(){
  if(CAREER) return;
  carNew(); carCInfo('Neuer Karriere-Feldzug: frisch gelandet an den Stränden.');
  drawCareer(); updateBtnCareerTxt();
};
$('carHard').onclick=function(){ // V18h: schwere Variante mit Zeitlimit
  if(CAREER) return;
  carNew(); CAR.hard=true; carSave();
  carCInfo('Schwere Variante: Sieg in höchstens '+HARDR+' Runden, sonst Niederlage. Gewinn bringt den ⏱ Härte-Orden.');
  drawCareer(); updateBtnCareerTxt();
};
$('carMenu').onclick=function(){ goHomeMenu(); };
$('btnCarBack').onclick=function(){ carApplyResult(); };
$('btnCareer').onclick=function(){
  showTheater();
};
// Hauptmenü aufbauen
const memStore={};
function storeGet(k){ try{ return window.localStorage.getItem(k); }catch(e){ try{ return (k in memStore)?memStore[k]:null; }catch(e2){ return null; } } } // V21d: gesperrter Speicher darf niemals werfen
function storeSet(k,v){ try{ window.localStorage.setItem(k,v); }catch(e){ try{ memStore[k]=String(v); }catch(e2){} } } // V21d
(function(){ // gemerkten Kartentyp laden (mit Ersatz-Speicher)
  const t=storeGet('k1944-maptype'), s=storeGet('k1944-mapseed');
  const type=(t&&MAPKEYS.indexOf(t)>=0)?t:'fluss';
  const seed=parseInt(s,10);
  curMap={ type:type, seed:(seed>0)?seed:11 };
})();
function buildMenu(){
  const row=$('armyRow');
  row.innerHTML='';
  $('heroInp').value=storeGet('kriegskunst1944-held')||'';
  const mt=MAPTYPES.find(function(t){ return t.key===curMap.type; })||MAPTYPES[0];
  const dt=WORLDDIRS.find(function(t){ return t.key===curDir; })||WORLDDIRS[0];
  const best=Number(storeGet('k1944-best-'+curMap.type))||0; // V18f: beste Stern-Zahl dieses Kartentyps
  $('mapName').textContent=mt.name+' · Zufallskarte Nr. '+curMap.seed+' · Richtung: '+dt.name+(best>0?' · Bestleistung: '+'⭐'.repeat(best):''); // V18d/V18f
  const mc=$('mapChips');
  if(mc){
    mc.innerHTML='';
    for(const t of MAPTYPES){
      const b=document.createElement('button');
      b.className='btn chip'+(t.key===curMap.type?' on':'');
      b.textContent=t.name;
      b.onclick=function(){ curMap.type=t.key; storeSet('k1944-maptype',t.key); buildMenu(); };
      mc.appendChild(b);
    }
  }
  const dc=$('dirChips'); // V18c: Angriffsrichtung als Chips im Karten-Generator
  if(dc){
    const storedDir=storeGet('k1944-dir');
    if(storedDir&&WORLDDIRS.some(function(d){ return d.key===storedDir; })) curDir=storedDir;
    dc.innerHTML='';
    for(const d of WORLDDIRS){
      const b=document.createElement('button');
      b.className='btn chip'+(d.key===curDir?' on':'');
      b.textContent=d.name;
      b.onclick=function(){ curDir=d.key; storeSet('k1944-dir',d.key); buildMenu(); };
      dc.appendChild(b);
    }
  }
  const stored=storeGet('kriegskunst1944-army');
  if(FACTIONS[stored]) curFac=stored;
  for(const key of Object.keys(FACTIONS)){
    const f=FACTIONS[key];
    const d=document.createElement('div');
    d.className='acard'+(key===curFac?' sel':'');
    d.innerHTML='<div class="flag">'+flagSvg22an(key)+'</div><div class="nm">'+f.land+' · '+f.name+'</div><div class="ds">'+f.desc+'</div>'; // V22an: die echt gezeichnete Fahne statt des Emojis
    d.onclick=function(){ curFac=key; storeSet('kriegskunst1944-army',key); buildMenu(); };
    row.appendChild(d);
  }
  const dr=$('diffRow');
  dr.innerHTML='';
  const names={rekrut:'🟢 Rekrut', veteran:'🟡 Veteran', elite:'🔴 Elite'};
  const storedD=storeGet('kriegskunst1944-diff');
  if(DIFFS[storedD]) curDiff=storedD;
  for(const key of Object.keys(DIFFS)){
    const d=document.createElement('button');
    d.className='btn'+(key===curDiff?' on':'');
    d.textContent=names[key];
    d.onclick=function(){ curDiff=key; storeSet('kriegskunst1944-diff',key); buildMenu(); };
    dr.appendChild(d);
  }
}
// V18c: Spielfeld um 90 Grad drehen. 'sued' = Spieler unten, greift nach Norden (oben) an.
// 'nord' = Spieler oben, greift nach Sueden (unten) an. Karte, Orte, Truppen und
// Gebaeude wandern alle mit, damit bleibt alles begehbar und spielbar.
function rotateWorld(S,dir){
  const oW=MW, oH=MH, oWW=WW, oWH=WH;
  const rotT=function(x,y){ return (dir==='sued')?[y,oW-1-x]:[oH-1-y,x]; };
  const rotP=function(px,py){ return (dir==='sued')?{x:py,y:oWW-px}:{x:oWH-py,y:px}; };
  const fdA=(dir==='sued')?-Math.PI/2:Math.PI/2; // Blickrichtung mitdrehen
  const nm=new Array(oW*oH);
  for(let y=0;y<oH;y++) for(let x=0;x<oW;x++){ const r=rotT(x,y); nm[r[1]*oH+r[0]]=S.map[y*oW+x]; }
  MW=oH; MH=oW; WW=MW*TILE; WH=MH*TILE;
  S.map=nm;
  for(const t of S.towns){ const r=rotT(t.x,t.y); t.x=r[0]; t.y=r[1]; }
  if(S.towns[0]&&S.towns[0].name==='Brückenkopf West'){ S.towns[0].name=(dir==='sued')?'Brückenkopf Süd':'Brückenkopf Nord'; }
  for(const q of S.squads){ const p=rotP(q.x,q.y); q.x=p.x; q.y=p.y; q.tx=p.x; q.ty=p.y; q.face+=fdA; if(q.path){ q.path=null; } }
  for(const b of S.bunkers){ const p=rotP(b.x,b.y); b.x=p.x; b.y=p.y; }
  for(const w of S.werks){ const p=rotP(w.x,w.y); w.x=p.x; w.y=p.y; }
  for(const h of S.houses){ const p=rotP(h.x,h.y); h.x=p.x; h.y=p.y; }
  for(const k of S.kasernes){ const p=rotP(k.x,k.y); k.x=p.x; k.y=p.y; }
}
// ==== V18f: Einsatz-Bewertung (Sterne) und Bonus-Ziele je Gefecht ====
const BONUSGOALS=[ // V18f: 4 Kandidaten, je Gefecht zaehlen 3 davon (fest je Karten-Nummer)
  {key:'veh',  label:'EISERNE TRUPPE', txt:'Verliere im Gefecht kein Fahrzeug.'},
  {key:'zeit', label:'SCHNELLE HAND', txt:'Stehe siegreich, bevor 10 Minuten um sind.'},
  {key:'ruhe', label:'KEINE PANIK',    txt:'Bis zum Ende flieht keine deiner Trupps.'},
  {key:'auf',  label:'AUFKLÄRER',      txt:'Kläre mindestens 40 % der Karte auf.'}
];
function bonusPick(seed){
  const skip=(((seed||1)%4)+4)%4; // V18f: genau 1 Ziel faellt weg, deterministisch
  return BONUSGOALS.filter(function(g,i){ return i!==skip; });
}
function deadVeh(S){ // V18f: eigene verlorene Fahrzeuge
  return S.squads.filter(function(q){ return q.side==='p'&&(q.dead||q.gone)&&q.k.veh; }).length;
}
function starCount(S){ // V18f: 1 Stern=Sieg, 2=max. 25 % Verluste, 3=ohne Fahrzeug-Verlust und unter 10 Minuten
  if(!S||S.over!=='win') return 0;
  const st=S.stat||{}, surv=fighting(S,'p').length, p0=st.p0||surv||1;
  if(surv/p0<0.75) return 1;
  if(S.time>=600) return 2;
  if(deadVeh(S)>0) return 2;
  return 3;
}
function bonusOK(S,g){ // V18f: Bonus-Ziel erfuellt? (nur bei Sieg)
  if(!S||!g||S.over!=='win') return false;
  if(g.key==='veh') return deadVeh(S)===0;
  if(g.key==='zeit') return S.time<600;
  if(g.key==='ruhe') return !!(S.routed&&S.routed.p===0);
  if(g.key==='auf'){
    let ex=0; for(let i=0;i<S.fog.length;i++){ if(S.fog[i]&1) ex++; }
    return ex>=S.fog.length*0.4;
  }
  return false;
}
function newBattle(facKey,diffKey,dirKey){
  if(PIOBUILD&&S){ pioRefund(S); } else PIOBUILD=null; // V18: alten Pionier-Auftrag sauber beenden
  MW=88; MH=50; WW=MW*TILE; WH=MH*TILE; // V18c: Standard-Masse (eine gedrehte Schlacht vorher kann sie vertauscht haben)
  S=stateFromSeed(curMap.seed,curMap.type);
  S.biome=(curMap.type==='stadt')?'stadt':((curMap.type==='winter')?'winter':'gruen'); // V22ai: die Landschaft praegt den Look: Ruinenstadt grau, Winterland weiss
  S.fac=facKey||'british';
  S.diff=DIFFS[diffKey||'veteran'];
  S.hero=heroNameF(storeGet('kriegskunst1944-held'));
  setupArmies(S);
  if(dirKey==='sued'||dirKey==='nord'){ rotateWorld(S,dirKey); } // V18c: Angriffsrichtung drehen
  S.stat={p0:fighting(S,'p').length}; // V18f: Startbestand vor jeder Produktion (fuer Sterne-Bewertung)
  S.bonus=bonusPick(curMap.seed);    // V18f: 3 Bonus-Ziele je Gefecht
  SEL=[]; zoom=(vwpx()>=768?0.78:0.62); // V21e/V21f: iPad (auch hochkant) startet naeher dran
  buildBuildBtns(); // Kniffe zeigen die Modellnamen der gewaehlten Armee
  const t=S.towns[0];
  cam.x=t.x*TILE-vwpx()/zoom/2; cam.y=t.y*TILE-vhpx()/zoom/2;
  buildTerrain();
  $('top').style.display=TOPMIN?'none':'flex'; $('btnTopOpen').style.display=TOPMIN?'block':'none'; // V18d: verkleinerte Uebersicht bleibt verkleinert
  $('bottom').style.display='flex';
  $('miniwrap').style.display='block'; $('zoomcol').style.display='flex';
  $('armyChip').innerHTML=flagSvg22an(S.fac)+' '+FACTIONS[S.fac].land; // V22an: auch im Chip oben die echte Fahne statt des Emojis
  $('btnPause').textContent='⏸'; $('btnSpeed').textContent='1×';
  started=true;
  KG3D.battleSync(); // V21k: 3D-Landschaft fuer die neue Schlacht aufbauen (falls 3D an ist)
  pushMsg(S,'Karte: '+mapNameF(S.mapType)+'. Viel Erfolg, '+S.hero+'!');
  pushMsg(S,'Sterne: 1 für den Sieg, 2 bei höchstens 25 % Verlusten, 3 ohne Fahrzeug-Verlust und unter 10 Minuten.'); // V18f
  pushMsg(S,'Bonus-Ziele: '+S.bonus.map(function(g){ return g.label+': '+g.txt; }).join(' · ')); // V18f
}
let gameLoopPrev=0;
function gameLoopCore(t){
  requestAnimationFrame(gameLoop);
  const now=(t||0);
  const dtReal=Math.min(Math.max((now-gameLoopPrev)/1000,0),0.06);
  gameLoopPrev=now;
  const menuOpen=!document.getElementById('scrHome').classList.contains('hide');
  const helpOpen=!document.getElementById('ovHelp').classList.contains('hide');
  const endOpen=!document.getElementById('ovEnd').classList.contains('hide');
  if(started&&S){
    const pan=620*dtReal;
    if(keys['ArrowLeft']) cam.x-=pan;
    if(keys['ArrowRight']) cam.x+=pan;
    if(keys['ArrowUp']) cam.y-=pan;
    if(keys['ArrowDown']) cam.y+=pan;
    const active=!S.pause&&!S.over&&!menuOpen&&!helpOpen&&!endOpen;
    if(active&&dtReal>0){
      let d=dtReal*S.speed;
      while(d>0){ const step=Math.min(d,0.05); tick(S,step); d-=step; }
    }
    if(S.over&&!endOpen&&S.over!==gameLoopOverShown){
      gameLoopOverShown=S.over; showEnd();
    }
  }
  carClock=Math.max(carClock,now); // V20: Uhr der Strategie-Karte
  carAnimTick(); // V20: sichtbare Wehrmacht-Zuege weiterschalten
  pioTick(); // V18: Pionier an der Baustelle angelangt?
  updateHUD();
}
let gameLoopOverShown=null;

// ============ V21k: KG3D, echte 3D-Landschaft (WebGL1, ohne Bibliothek, offline) ============
// Fallback-Leiter: WebGL -> (Chip nennt den Grund) -> 2D wie bisher.
// Rezepte: Hexfront BG3D + Front 1944 F3D (Probe-First-Mount, GLSL ES 1.00, Strahl-Antippen).
const KG3D=(function(){
  const st={ ok:false, tried:false, why:'', on:(storeGet('k1944-view3d')!=='0'), // V21x: die 3D-Ansicht ist der Standard, gespeichert wird nur das Aus gl:null, cvG:null,
    chip:null, btn:null, chipTxt:'', terKey:'', cx:0, cy:0, zf:1, el:0.45, fov:0.82, showT:0, // V21m: Blick schräger von oben; V21t: schräger (0.58 statt 0.72); V21u: nochmal tiefer (0.45), wie ein Blick übers Feld
    progT:null, progF:null, attT:{}, attF:{}, uT:null, uF:null,
    buf:{}, terrN:0, treeN:0, bldgN:0, unitN:0, unitBN:0, ringN:0, cIdx:null, fogS:null, fogE:null, fogDirty:false, cc:null, unitTex:{}, townSt:'' };
  function active(){ return !!(st.on&&st.ok&&S&&terrC&&started); }
  function th(t){ return t===TC.WATER?-10:(t===TC.BRIDGE?1.5:(t===TC.FOREST?8:(t===TC.HILL?46:0))); } // V21o: Hügel ragen deutlich heraus; V21t: Höhe 34; V21u: Hügel 46, Wald 8, Wasser -10, das Relief trägt die Tiefe; V21y: Bruecken-Deck steht ueber dem Wasser
  function hAt(wx,wy){
    const tx=Math.floor(wx/TILE), ty=Math.floor(wy/TILE);
    if(tx<0||ty<0||tx>=MW||ty>=MH) return 0;
    return th(S.map[ty*MW+tx]);
  }
  function meshH(wx,wy){ // V22r: die geglaettete Flaechen-Hoehe genau wie im Landschafts-Netz, Truppen laufen den Hang hinauf statt im Huegel zu verschwinden
    const tx=Math.floor(wx/TILE), ty=Math.floor(wy/TILE);
    if(tx<0||ty<0||tx>=MW||ty>=MH) return 0;
    const fx=Math.max(0,Math.min(1,(wx-tx*TILE)/TILE)), fy=Math.max(0,Math.min(1,(wy-ty*TILE)/TILE));
    const a=cornerH(tx,ty), b=cornerH(tx+1,ty), c=cornerH(tx,ty+1), d=cornerH(tx+1,ty+1);
    return a+(b-a)*fx+(c-a)*fy+(d-b-c+a)*fx*fy;
  }
  function cornerH(gx,gy){
    let s=0,n=0,br=false;
    for(let dy=-1;dy<=0;dy++) for(let dx=-1;dx<=0;dx++){
      const x=gx+dx,y=gy+dy;
      if(x>=0&&y>=0&&x<MW&&y<MH){ const tt=S.map[y*MW+x]; if(tt===TC.BRIDGE) br=true; s+=th(tt); n++; }
    }
    if(br) return th(TC.BRIDGE); // V21y: Bruecken-Deck bleibt eben, die Ecken werden nicht ans Wasser gezogen
    return n? s/n : 0;
  }
  function fogF(tx,ty){
    if(tx<0||ty<0||tx>=MW||ty>=MH) return 1;
    const f=S.fog[ty*MW+tx];
    if(f&2) return 1;
    if(f&1) return 0.72;
    return 0.42; // unerforscht bleibt dunkel, ragt aber als Landschaft durch
  }
  function hx(h){ return [parseInt(h.slice(1,3),16)/255,parseInt(h.slice(3,5),16)/255,parseInt(h.slice(5,7),16)/255]; }
  // ---- Mathe (rein, ohne GL testbar) ----
  function m4persp(fov,asp,n,fa){
    const f=1/Math.tan(fov/2), m=new Float32Array(16);
    m[0]=f/asp; m[5]=f; m[10]=(fa+n)/(n-fa); m[11]=-1; m[14]=2*fa*n/(n-fa);
    return m;
  }
  function m4view(e,r,u,f){
    return new Float32Array([ r[0],u[0],-f[0],0, r[1],u[1],-f[1],0, r[2],u[2],-f[2],0,
      -(r[0]*e[0]+r[1]*e[1]+r[2]*e[2]), -(u[0]*e[0]+u[1]*e[1]+u[2]*e[2]), f[0]*e[0]+f[1]*e[1]+f[2]*e[2], 1 ]);
  }
  function m4mul(a,b){
    const o=new Float32Array(16);
    for(let c=0;c<4;c++) for(let r0=0;r0<4;r0++){
      o[c*4+r0]=a[r0]*b[c*4]+a[4+r0]*b[c*4+1]+a[8+r0]*b[c*4+2]+a[12+r0]*b[c*4+3];
    }
    return o;
  }
  function camCalc(vw,vh){
    const dist=Math.max(WH*0.85,WW*0.40)/st.zf;
    const ce=Math.cos(st.el), se=Math.sin(st.el);
    const eye=[st.cx,dist*se,st.cy+dist*ce];
    const f=[0,-se,-ce], r=[1,0,0], u=[0,ce,-se];
    const asp=Math.max(0.3,vw/Math.max(1,vh));
    const P=m4persp(st.fov,asp,10,dist*3+2600);
    return { eye:eye, r:r, u:u, f:f, tanF:Math.tan(st.fov/2), asp:asp, dist:dist, m:m4mul(P,m4view(eye,r,u,f)) };
  }
  function project(x,y){
    const vw=vwpx(), vh=vhpx(), cc=st.cc||camCalc(vw,vh);
    const gy=meshH(x,y)+1;
    const vx=x-cc.eye[0], vy=gy-cc.eye[1], vz2=y-cc.eye[2];
    const d=vx*cc.f[0]+vy*cc.f[1]+vz2*cc.f[2];
    if(d<12) return {x:-9999,y:-9999};
    const sx=(vx*cc.r[0]+vy*cc.r[1]+vz2*cc.r[2])/d;
    const sy=(vx*cc.u[0]+vy*cc.u[1]+vz2*cc.u[2])/d;
    return { x:(sx/(cc.tanF*cc.asp)*0.5+0.5)*vw, y:(0.5-sy/cc.tanF*0.5)*vh };
  }
  function pick(px,py){
    const vw=vwpx(), vh=vhpx(), cc=st.cc||camCalc(vw,vh);
    const nx=(px/Math.max(1,vw))*2-1, ny=1-(py/Math.max(1,vh))*2;
    const dx=cc.r[0]*nx*cc.tanF*cc.asp+cc.u[0]*ny*cc.tanF+cc.f[0];
    const dy=cc.r[1]*nx*cc.tanF*cc.asp+cc.u[1]*ny*cc.tanF+cc.f[1];
    const dz=cc.r[2]*nx*cc.tanF*cc.asp+cc.u[2]*ny*cc.tanF+cc.f[2];
    let hh=0, gx=st.cx, gy=st.cy;
    for(let i=0;i<3;i++){ // V21k: Strahl schneidet das Gelände, Huegel-Hoehe nachziehen
      const t2=(hh-cc.eye[1])/dy;
      gx=cc.eye[0]+dx*t2; gy=cc.eye[2]+dz*t2;
      hh=hAt(Math.max(0,Math.min(WW-1,gx)),Math.max(0,Math.min(WH-1,gy)));
    }
    return { x:Math.max(0,Math.min(WW-1,gx)), y:Math.max(0,Math.min(WH-1,gy)) };
  }
  function panBy(dpx,dpy){
    const vh=vhpx(), cc=st.cc||camCalc(vwpx(),vh);
    const wpp=2*cc.dist*cc.tanF/Math.max(1,vh);
    st.cx=Math.max(0,Math.min(WW,st.cx+dpx*wpp));
    st.cy=Math.max(0,Math.min(WH,st.cy+dpy*wpp));
  }
  function zoomBy(f){ st.zf=Math.max(0.55,Math.min(8,st.zf*f)); } // V21l: Kamera bis Faktor 8 ganz nah an die Truppen (vorher 3.2)
  function centerAt(x,y){ st.cx=Math.max(0,Math.min(WW,x)); st.cy=Math.max(0,Math.min(WH,y)); }
  function resetCam(){ const hq0=(S&&S.towns[0])||TOWNS[0]; st.cx=hq0.x*TILE+16; st.cy=hq0.y*TILE+16; st.zf=1; st.cc=null; } // V22b: Start ueber dem eigenen Hauptquartier
  // ---- Shader (GLSL ES 1.00, keine Built-Ins) ----
  // V21u: Distanz-Nebel: aZ/vZ mischen ferne Geländeteile in den Himmelston (uSky)
  const VS_T='attribute vec3 aP; attribute vec2 aT; attribute float aS; attribute float aZ; uniform mat4 uM; varying vec2 vT; varying float vS; varying float vZ;\nvoid main(){ vT=aT; vS=aS; vZ=aZ; gl_Position=uM*vec4(aP,1.0); }';
  const FS_T='precision mediump float; varying vec2 vT; varying float vS; varying float vZ; uniform sampler2D uTex; uniform vec3 uSky;\nvoid main(){ vec4 c=texture2D(uTex,vT); gl_FragColor=vec4(mix(c.rgb*vS,uSky,vZ),c.a); }';
  const VS_F='attribute vec3 aP; attribute vec4 aC; uniform mat4 uM; varying vec4 vC;\nvoid main(){ vC=aC; gl_Position=uM*vec4(aP,1.0); }';
  const FS_F='precision mediump float; varying vec4 vC;\nvoid main(){ gl_FragColor=vC; }';
  function mkProg(gl,vs,fs){
    try{
      const v=gl.createShader(gl.VERTEX_SHADER); gl.shaderSource(v,vs); gl.compileShader(v);
      if(!gl.getShaderParameter(v,gl.COMPILE_STATUS)) return null;
      const f=gl.createShader(gl.FRAGMENT_SHADER); gl.shaderSource(f,fs); gl.compileShader(f);
      if(!gl.getShaderParameter(f,gl.COMPILE_STATUS)) return null;
      const p=gl.createProgram(); gl.attachShader(p,v); gl.attachShader(p,f); gl.linkProgram(p);
      if(!gl.getProgramParameter(p,gl.LINK_STATUS)) return null;
      return p;
    }catch(e){ return null; }
  }
  function isGL(g){ return !!(g&&typeof g.createBuffer==='function'&&g.VERTEX_SHADER!==undefined&&typeof g.drawArrays==='function'); }
  function init(){
    if(st.ok||st.tried) return st.ok;
    st.tried=true;
    try{
      const probe=document.createElement('canvas'); // Probe-First-Mount: Kontext-Typ klebt fuer immer am Element
      const pg=probe.getContext('webgl',{antialias:true})||probe.getContext('experimental-webgl',{antialias:true})||probe.getContext('webgl')||probe.getContext('experimental-webgl');
      if(!isGL(pg)){ st.why='WebGL nicht verfuegbar'; syncBtn(); return false; }
      if(!mkProg(pg,VS_T,FS_T)||!mkProg(pg,VS_F,FS_F)){ st.why='Shader abgelehnt'; syncBtn(); return false; }
      const el=document.createElement('canvas');
      el.id='gl3d'; el.style.position='absolute'; el.style.inset='0'; el.style.width='100%'; el.style.height='100%';
      el.style.touchAction='none'; el.style.pointerEvents='none'; el.style.zIndex='0';
      const par=cv.parentNode||document.body;
      if(par.insertBefore){ par.insertBefore(el,cv); } else if(par.appendChild){ par.appendChild(el); }
      const gl=el.getContext('webgl',{antialias:true})||el.getContext('experimental-webgl');
      if(!isGL(gl)){ st.why='Kontext abgelehnt'; syncBtn(); return false; }
      st.cvG=el; st.gl=gl;
      st.progT=mkProg(gl,VS_T,FS_T); st.progF=mkProg(gl,VS_F,FS_F);
      if(!st.progT||!st.progF){ st.why='Programm-Compile fehlgeschlagen'; st.ok=false; syncBtn(); return false; }
      st.uT=gl.getUniformLocation(st.progT,'uM'); st.uTex=gl.getUniformLocation(st.progT,'uTex');
      st.uSky=gl.getUniformLocation(st.progT,'uSky'); // V21u: Himmelton fuer den Distanz-Nebel
      st.uF=gl.getUniformLocation(st.progF,'uM');
      st.buf={ terr:gl.createBuffer(), terrS:gl.createBuffer(), terrZ:gl.createBuffer(), trees:gl.createBuffer(), // V21u: terrZ traegt den Distanz-Nebel
        bldg:gl.createBuffer(), unit:gl.createBuffer(), unitB:gl.createBuffer(), ring:gl.createBuffer(), fx:gl.createBuffer() }; // V22n: Puffer fuer Explosionen und Feuerstrahlen
      st.ok=true; st.why='';
      if(S&&terrC){ st.terKey=''; }
      syncBtn();
      return true;
    }catch(e){ st.why='Fehler: '+String(e&&e.message||e).slice(0,50); st.ok=false; syncBtn(); return false; }
  }
  function texFor(img){
    if(img._k3tex) return img._k3tex;
    const gl=st.gl;
    const t=gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D,t);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    try{ gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img); }catch(e){}
    img._k3tex=t;
    return t;
  }
  function att(gl,p,name,sz,stride,off){
    const key=p===st.progT?('T'+name):('F'+name);
    let a=st.attT[key];
    if(a===undefined){ a=gl.getAttribLocation(p,name); st.attT[key]=a; }
    if(a<0) return;
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a,sz,gl.FLOAT,false,stride,off);
  }
  // ---- Welt bauen ----
  function buildTerr(){
    const nx=MW+1, ny=MH+1;
    const H=new Float32Array(nx*ny), F=new Float32Array(nx*ny), cIdx=[];
    for(let gy=0;gy<ny;gy++) for(let gx=0;gx<nx;gx++){
      H[gy*nx+gx]=cornerH(gx,gy);
      let s=0,n=0;
      for(let dy=-1;dy<=0;dy++) for(let dx=-1;dx<=0;dx++){
        const x=gx+dx,y=gy+dy;
        if(x>=0&&y>=0&&x<MW&&y<MH){ s+=fogF(x,y); n++; }
      }
      F[gy*nx+gx]=n? s/n : 1;
    }
    const Lig=new Float32Array(nx*ny); // V21t: Hang-Licht, Flanken zur Nordwest-Seite heller, Südost-Hänge dunkler (Licht von oben links)
    const Lx=-0.5, Ly=0.72, Lz=-0.48, Ll=Math.sqrt(Lx*Lx+Ly*Ly+Lz*Lz);
    for(let gy=0;gy<ny;gy++) for(let gx=0;gx<nx;gx++){
      const xm=Math.max(0,gx-1), xp=Math.min(nx-1,gx+1), ym=Math.max(0,gy-1), yp=Math.min(ny-1,gy+1);
      const dhx=(H[gy*nx+xp]-H[gy*nx+xm])/Math.max(1,(xp-xm)*TILE);
      const dhz=(H[yp*nx+gx]-H[ym*nx+gx])/Math.max(1,(yp-ym)*TILE);
      const nl=Math.sqrt(dhx*dhx+1+dhz*dhz);
      const dot=(0.5*dhx+Ly+0.48*dhz)/(nl*Ll);
      Lig[gy*nx+gx]=Math.min(1.28,0.62+0.52*Math.max(0,dot));
    }
    st.ligArr=Lig;
    const V=[];
    for(let gy=0;gy<MH;gy++) for(let gx=0;gx<MW;gx++){
      const i00=gy*nx+gx, i10=i00+1, i01=(gy+1)*nx+gx, i11=i01+1;
      const x0=gx*TILE, x1=x0+TILE, y0=gy*TILE, y1=y0+TILE;
      const u0=gx/MW, u1=(gx+1)/MW, v0=1-gy/MH, v1=1-(gy+1)/MH;
      V.push(x0,H[i00],y0,u0,v0, x1,H[i10],y0,u1,v0, x1,H[i11],y1,u1,v1);
      cIdx.push(i00,i10,i11, i00,i11,i01);
      V.push(x0,H[i00],y0,u0,v0, x1,H[i11],y1,u1,v1, x0,H[i01],y1,u0,v1);
    }
    st.cIdx=new Uint32Array(cIdx);
    st.terrN=V.length/5;
    const gl=st.gl;
    gl.bindBuffer(gl.ARRAY_BUFFER,st.buf.terr);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(V),gl.STATIC_DRAW);
    const sh=new Float32Array(st.terrN);
    for(let i=0;i<st.terrN;i++) sh[i]=F[st.cIdx[i]]*Lig[st.cIdx[i]];
    st.shArr=sh;
    gl.bindBuffer(gl.ARRAY_BUFFER,st.buf.terrS);
    gl.bufferData(gl.ARRAY_BUFFER,sh,gl.DYNAMIC_DRAW);
    st.hazeArr=new Float32Array(st.terrN); // V21u: Distanz-Nebel pro Gelände-Ecke, startet unsichtbar
    st.tmpHz=new Float32Array(nx*ny);
    gl.bindBuffer(gl.ARRAY_BUFFER,st.buf.terrZ);
    gl.bufferData(gl.ARRAY_BUFFER,st.hazeArr,gl.DYNAMIC_DRAW);
    st.fogArr=F; st.nx=nx;
  }
  function fogEStamp(){ let e=0; for(let i=0;i<S.fog.length;i++) e=(e*31+(S.fog[i]&1))%0x7fffffff; return e; } // V21y: Stempel der erkundeten Flaeche, unabhaengig vom Sicht-Fenster
  function updShade(){
    let s=0;
    for(let i=0;i<S.fog.length;i++) s=(s*31+S.fog[i])%0x7fffffff;
    if(s===st.fogS) return;
    st.fogS=s;
    { const e2=fogEStamp(); if(e2!==st.fogE){ st.fogE=e2; st.fogDirty=true; } } // V21y: neu erkundetes Gebiet markiert Baeume und Haeuser zum Neu-Bau
    const nx=st.nx, F=st.fogArr;
    for(let gy=0;gy<=MH;gy++) for(let gx=0;gx<=MW;gx++){
      let ss=0,n=0;
      for(let dy=-1;dy<=0;dy++) for(let dx=-1;dx<=0;dx++){
        const x=gx+dx,y=gy+dy;
        if(x>=0&&y>=0&&x<MW&&y<MH){ ss+=fogF(x,y); n++; }
      }
      F[gy*nx+gx]=n? ss/n : 1;
    }
    const sh=st.shArr;
    for(let i=0;i<st.terrN;i++) sh[i]=F[st.cIdx[i]]*st.ligArr[st.cIdx[i]]; // V21t: Hang-Licht bleibt fest, nur der Nebel zieht neu
    st.gl.bindBuffer(st.gl.ARRAY_BUFFER,st.buf.terrS);
    st.gl.bufferData(st.gl.ARRAY_BUFFER,sh,st.gl.DYNAMIC_DRAW);
  }
  function updHaze(cc,sk){ // V21u: Distanz-Nebel, ferne Geländeteile lösen sich in den Himmelston auf
    const nx=st.nx, ny=st.fogArr.length/nx, tmp=st.tmpHz;
    const d0=cc.dist*0.5, d1=cc.dist*2.1;
    for(let gy=0;gy<ny;gy++) for(let gx=0;gx<nx;gx++){
      const d=Math.hypot(gx*TILE-cc.eye[0],gy*TILE-cc.eye[2]);
      tmp[gy*nx+gx]=Math.max(0,Math.min(0.6,(d-d0)/(d1-d0)));
    }
    const hz=st.hazeArr, ci=st.cIdx;
    for(let i=0;i<hz.length;i++) hz[i]=tmp[ci[i]];
    const gl=st.gl;
    gl.uniform3f(st.uSky,sk[0],sk[1],sk[2]);
    gl.bindBuffer(gl.ARRAY_BUFFER,st.buf.terrZ);
    gl.bufferData(gl.ARRAY_BUFFER,hz,gl.DYNAMIC_DRAW);
  }
  function tri(V,ax,ay,az,ar,ag,ab,bx,by,bz,br2,bg2,bb2,cx2,cy2,cz2,cr,cg,cb){
    V.push(ax,ay,az,ar,ag,ab,1, bx,by,bz,br2,bg2,bb2,1, cx2,cy2,cz2,cr,cg,cb,1);
  }
  function cone(V,x,y,z,r,h,col,vis){
    const N=5;
    for(let i=0;i<N;i++){
      const a0=i/N*6.2832+0.4, a1=(i+1)/N*6.2832+0.4;
      const li=0.62+0.38*Math.max(0.12,Math.cos((a0+a1)/2-2.4));
      const R=col[0]*li*vis, G=col[1]*li*vis, B=col[2]*li*vis;
      const R2=Math.min(1,col[0]*(li+0.2)*vis), G2=Math.min(1,col[1]*(li+0.2)*vis), B2=Math.min(1,col[2]*(li+0.2)*vis);
      tri(V, x+Math.cos(a0)*r,y,z+Math.sin(a0)*r,R,G,B, x+Math.cos(a1)*r,y,z+Math.sin(a1)*r,R,G,B, x,y+h,z,R2,G2,B2);
    }
  }
  function trunkX(V,x,y,z,h,r,col){
    const c=[col[0]*0.8,col[1]*0.8,col[2]*0.8];
    tri(V, x-r,y,z,c[0],c[1],c[2], x+r,y,z,c[0],c[1],c[2], x+r,y+h,z,c[0],c[1],c[2]);
    tri(V, x-r,y,z,c[0],c[1],c[2], x+r,y+h,z,c[0],c[1],c[2], x-r,y+h,z,c[0],c[1],c[2]);
    tri(V, x,y,z-r,c[0],c[1],c[2], x,y,z+r,c[0],c[1],c[2], x,y+h,z+r,c[0],c[1],c[2]);
    tri(V, x,y,z-r,c[0],c[1],c[2], x,y+h,z+r,c[0],c[1],c[2], x,y+h,z-r,c[0],c[1],c[2]);
  }
  function buildTrees(){
    const P=BIO[S.biome]||BIO.gruen;
    const ct=hx(P.tree), ck=hx(P.trunk), cs=[0.93,0.96,0.98];
    const V=[];
    for(let ty=0;ty<MH;ty++) for(let tx=0;tx<MW;tx++){
      if(S.map[ty*MW+tx]!==TC.FOREST) continue;
      const fg=S.fog[ty*MW+tx];
      if(!(fg&1)) continue; // unerforschte Waelder bleiben unsichtbar
      const vis=(fg&2)?1:0.78;
      const rr=mulberry32(((tx*73856093)^(ty*19349663))>>>0);
      const h0=cornerH(tx,ty), h1=cornerH(tx+1,ty), h2=cornerH(tx,ty+1), h3=cornerH(tx+1,ty+1);
      for(let i=0;i<3;i++){
        const fx=0.22+rr()*0.56, fy=0.22+rr()*0.56;
        const x=tx*TILE+fx*TILE, z=ty*TILE+fy*TILE;
        const y=h0+(h1-h0)*fx+(h2-h0)*fy+(h3-h1-h2+h0)*fx*fy;
        const r=5.4+rr()*2, hh=14+rr()*7; // V21x: groessere Kronen, die Baeume tragen jetzt die Wald-Silhouette
        trunkX(V,x,y-1,z,6,1.5,ck);
        if(P.snow){ cone(V,x,y-1,z,r,hh*0.72,ct,vis); cone(V,x,y-1+hh*0.42,z,r*0.66,hh*0.62,cs,vis); }
        else { cone(V,x,y-1,z,r,hh*0.72,ct,vis); cone(V,x,y-1+hh*0.42,z,r*0.66,hh*0.62,mulC(ct,1.08),vis); } // V21x: zweite Etage, oben heller
      }
    }
    st.treeN=V.length/7;
    st.gl.bindBuffer(st.gl.ARRAY_BUFFER,st.buf.trees);
    st.gl.bufferData(st.gl.ARRAY_BUFFER,new Float32Array(V),st.gl.STATIC_DRAW);
  }
  function quadC(V,a,b,c,d){ // vier Ecken [x,y,z,r,g,b], zwei Dreiecke, Licht eingebacken
    V.push(a[0],a[1],a[2],a[3],a[4],a[5],1, b[0],b[1],b[2],b[3],b[4],b[5],1, c[0],c[1],c[2],c[3],c[4],c[5],1);
    V.push(a[0],a[1],a[2],a[3],a[4],a[5],1, c[0],c[1],c[2],c[3],c[4],c[5],1, d[0],d[1],d[2],d[3],d[4],d[5],1);
  }
  function mulC(c,f){ return [c[0]*f,c[1]*f,c[2]*f]; }
  function shadowQ(V,x,z,w,d){ // V21v: Bodenschatten nach Südost, das Gebäude sitzt sichtbar im Bild
    const x0=x-w/2, x1=x+w/2, z0=z-d/2, z1=z+d/2;
    const y=hAt(x,z)+0.4;
    V.push(x0+1,y,z0+1,0.03,0.05,0.03,0.26, x1+w*0.24,y,z0+1,0.03,0.05,0.03,0.26, x1+w*0.24,y,z1+d*0.24,0.03,0.05,0.03,0.26);
    V.push(x0+1,y,z0+1,0.03,0.05,0.03,0.26, x1+w*0.24,y,z1+d*0.24,0.03,0.05,0.03,0.26, x0+1,y,z1+d*0.24,0.03,0.05,0.03,0.26);
  }
  function boxB(V,x,z,w,d,h,wall){
    const x0=x-w/2,x1=x+w/2,z0=z-d/2,z1=z+d/2,y0=hAt(x,z)-1,y1=y0+h;
    const wN=mulC(wall,1.14), wS=mulC(wall,0.66);
    quadC(V,[x0,y0,z0].concat(wN),[x1,y0,z0].concat(wN),[x1,y1,z0].concat(wN),[x0,y1,z0].concat(wN));
    quadC(V,[x0,y0,z1].concat(wS),[x0,y1,z1].concat(wS),[x1,y1,z1].concat(wS),[x1,y0,z1].concat(wS));
    quadC(V,[x0,y0,z0].concat(wN),[x0,y1,z0].concat(wN),[x0,y1,z1].concat(wN),[x0,y0,z1].concat(wN));
    quadC(V,[x1,y0,z0].concat(wS),[x1,y0,z1].concat(wS),[x1,y1,z1].concat(wS),[x1,y1,z0].concat(wS));
    const top=mulC(wall,1.0);
    quadC(V,[x0,y1,z0].concat(top),[x1,y1,z0].concat(top),[x1,y1,z1].concat(top),[x0,y1,z1].concat(top));
  }
  function houseB(V,o,sc,dep){ // V22ak: dep=1 macht das Nachschubhaus zum Depot wie im 3D-Betrachter: Rolltor, Firstbalken, Kisten und Fass; dep=0 laesst die Kaserne mit Fenstern und Tuer
    const wpx=hx(o.side==='p'?'#7a7263':'#6a6154'), rpx=hx(o.side==='p'?'#948a79':'#857a6d');
    const w=(52*sc), d=(30*sc), hw=15*sc, hr=9*sc; // V22a: eigene Haeuser im selben Wuchs
    const x0=o.x-w/2, x1=o.x+w/2, z0=o.y-d/2, z1=o.y+d/2;
    const y0=hAt(o.x,o.y)-1, y1=y0+hw, yr=y1+hr, zm=o.y;
    const wN=mulC(wpx,1.18), wS=mulC(wpx,0.62), rN=mulC(rpx,1.15), rS=mulC(rpx,0.58), rW=mulC(rpx,0.85); // V21v: kräftige Flanken, Nord-West-Seiten hell, Süd-Ost-Seiten dunkel
    shadowQ(V,o.x,o.y,w*1.3,d*1.3);
    quadC(V,[x0,y0,z0].concat(wN),[x1,y0,z0].concat(wN),[x1,y1,z0].concat(wN),[x0,y1,z0].concat(wN));
    quadC(V,[x0,y0,z1].concat(wS),[x0,y1,z1].concat(wS),[x1,y1,z1].concat(wS),[x1,y0,z1].concat(wS));
    quadC(V,[x0,y0,z0].concat(wN),[x0,y1,z0].concat(wN),[x0,y1,z1].concat(wN),[x0,y0,z1].concat(wN));
    quadC(V,[x1,y0,z0].concat(wS),[x1,y0,z1].concat(wS),[x1,y1,z1].concat(wS),[x1,y1,z0].concat(wS));
    quadC(V,[x0,y1,z0].concat(rN),[x1,y1,z0].concat(rN),[x1,yr,zm].concat(rN),[x0,yr,zm].concat(rN));
    quadC(V,[x0,y1,z1].concat(rS),[x0,yr,zm].concat(rS),[x1,yr,zm].concat(rS),[x1,y1,z1].concat(rS));
    tri(V,x0,y1,z0,rW[0],rW[1],rW[2], x0,yr,zm,rW[0],rW[1],rW[2], x0,y1,z1,rW[0],rW[1],rW[2]);
    tri(V,x1,y1,z0,rW[0],rW[1],rW[2], x1,y1,z1,rW[0],rW[1],rW[2], x1,yr,zm,rW[0],rW[1],rW[2]);
    if(dep){ // V22ak: das Depot des Nachschubhauses: breites Rolltor nach Sueden, Firstbalken, Kistenstapel und Fass davor
      boxC(V,x0+2*sc,x1-2*sc,yr-1.2*sc,yr+0.4*sc,zm-1.4*sc,zm+1.4*sc,hx('#6e5230')); // der Firstbalken ueber dem Dach wie im Betrachter
      const tor=hx('#4a4038'), lam=hx('#6a563f');
      boxC(V,x0+5*sc,x1-5*sc,y0+0.4*sc,y0+6.2*sc,z1+0.15*sc,z1+0.5*sc,tor); // das breite Rolltor in der Kamera-Wand
      boxC(V,x0+5*sc,x1-5*sc,y0+2.6*sc,y0+3.0*sc,z1+0.2*sc,z1+0.55*sc,lam); boxC(V,x0+5*sc,x1-5*sc,y0+4.7*sc,y0+5.1*sc,z1+0.2*sc,z1+0.55*sc,lam); // die zwei Lamellen des Rolltors
      boxC(V,x1-13*sc,x1-7*sc,y0,y0+4.4*sc,z1+2*sc,z1+7*sc,hx('#8a6a3f')); boxC(V,x1-11*sc,x1-8*sc,y0+4.4*sc,y0+7.2*sc,z1+2.5*sc,z1+5.5*sc,hx('#a5824f')); // der Kistenstapel am Tor
      boxC(V,x0+7*sc,x0+10*sc,y0,y0+3.4*sc,z1+2.5*sc,z1+5.5*sc,hx('#5c4a35')); // das Fass vor dem Rolltor
    } else {
      detailB(V,x0,x1,z0,z1,y0,y1,yr,zm,rpx); // V21q: Firstband, Fenster, Tür, Schornstein
    }
  }
    function townHouseB(V,x,z,w,d,rn){ // V21o: Dorfhäuser, etwas breiter als der gemalte Grundriss, damit die Farbe nie durchschaut; V21v: jede Ortschaft mischt vier Paletten und Höhen
    const PAL=[['#7d7466','#8a5f4a'],['#8a8272','#6d5647'],['#6f6a5e','#96604a'],['#958a76','#5c5852']]; // V21v: vier Haus-Paletten, keine Zwillinge mehr
    const pv=PAL[Math.floor((rn?rn():0)*PAL.length)%PAL.length];
    const wpx=hx(pv[0]), rpx=hx(pv[1]);
    const w2=w+12, d2=d+12, hw=42+(rn?rn():0)*15, hr=24+(rn?rn():0)*12; // V22a: Hoehe wie ein richtiges Haus; V22at: im dreifachen Wuchs wie die Baracken
    const x0=x-w2/2, x1=x+w2/2, z0=z-d2/2, z1=z+d2/2;
    const y0=hAt(x,z)-1, y1=y0+hw, yr=y1+hr, zm=z;
    const wN=mulC(wpx,1.18), wS=mulC(wpx,0.62), rN=mulC(rpx,1.15), rS=mulC(rpx,0.58), rW=mulC(rpx,0.85); // V21v: kräftige Flanken wie bei houseB
    shadowQ(V,x,z,w2*1.3,d2*1.3);
    quadC(V,[x0,y0,z0].concat(wN),[x1,y0,z0].concat(wN),[x1,y1,z0].concat(wN),[x0,y1,z0].concat(wN));
    quadC(V,[x0,y0,z1].concat(wS),[x0,y1,z1].concat(wS),[x1,y1,z1].concat(wS),[x1,y0,z1].concat(wS));
    quadC(V,[x0,y0,z0].concat(wN),[x0,y1,z0].concat(wN),[x0,y1,z1].concat(wN),[x0,y0,z1].concat(wN));
    quadC(V,[x1,y0,z0].concat(wS),[x1,y0,z1].concat(wS),[x1,y1,z1].concat(wS),[x1,y1,z0].concat(wS));
    quadC(V,[x0,y1,z0].concat(rN),[x1,y1,z0].concat(rN),[x1,yr,zm].concat(rN),[x0,yr,zm].concat(rN));
    quadC(V,[x0,y1,z1].concat(rS),[x0,yr,zm].concat(rS),[x1,yr,zm].concat(rS),[x1,y1,z1].concat(rS));
    tri(V,x0,y1,z0,rW[0],rW[1],rW[2], x0,yr,zm,rW[0],rW[1],rW[2], x0,y1,z1,rW[0],rW[1],rW[2]);
    tri(V,x1,y1,z0,rW[0],rW[1],rW[2], x1,y1,z1,rW[0],rW[1],rW[2], x1,yr,zm,rW[0],rW[1],rW[2]);
    detailB(V,x0,x1,z0,z1,y0,y1,yr,zm,rpx); // V21q: auch Dorfhäuser mit Fenstern und Schornstein
  }
  function flagB(V,x,z,t){ // V22c: gehisste Fahne als echter Koerper am Ort, Farbe nach Besitzer, Tuch in drei Segmenten; V22as: die echte Fahne der jeweiligen Armee
    const gy=hAt(x,z);
    boxC(V,x-1.6,x+1.6,gy,gy+66,z-1.6,z+1.6,[0.23,0.21,0.17]); // der Mast
    const clothCol=function(u,v){ // das Farb-Muster der Fahne in der Zellen-Mitte
      const wh=hx('#f2f2ec'), rd=hx('#c23a2e');
      if(t&&t.owner!=='p'){ return (v<0.34)?hx('#14140f'):((v>0.66)?hx('#a33c2e'):wh); } // die Wehrmacht in Schwarz-Weiss-Rot
      if(S.fac==='usa'){
        if(u<0.42&&v<0.5) return (Math.abs(Math.sin(u*22))*Math.abs(Math.sin(v*16))>0.55)?wh:hx('#33507e'); // der Sternen-Kanton mit weissen Punkten
        return (Math.floor(v*7)%2===0)?rd:wh; // die Streifen des Sternenbanners
      }
      if(S.fac==='canada'){
        if(u<0.25||u>0.75) return rd; // die roten Rand-Streifen
        if(u>0.42&&u<0.58&&v>0.3&&v<0.72) return rd; // das Ahorn-Blatt als grober Block
        return wh;
      }
      if(Math.abs(v-u)<0.17||Math.abs(v-(1-u))<0.17) return (Math.abs(v-u)<0.06||Math.abs(v-(1-u))<0.06)?rd:wh; // die Diagonalen des Union Jack
      if(Math.abs(v-0.5)<0.15||Math.abs(u-0.5)<0.15) return (Math.abs(v-0.5)<0.07||Math.abs(u-0.5)<0.07)?rd:wh; // das Kreuz des Heiligen Georg
      return hx('#31456e'); // das dunkelblaue Tuch
    };
    const NU=10, NV=4, W=35, H=25; // das Tuch haengt in drei Wellen-Bogen, als feines Raster gemustert
    const zW=function(u){ if(u<0.36) return z-4*(u/0.36); if(u<0.71) return z-4+4*((u-0.36)/0.35); return z+4*((u-0.71)/0.29); };
    const yB=function(u){ return gy+41+u*7.5; };
    for(let i=0;i<NU;i++) for(let j=0;j<NV;j++){
      const u0=i/NU, u1=(i+1)/NU, v0=j/NV, v1=(j+1)/NV;
      const pc=clothCol((u0+u1)/2,(v0+v1)/2);
      quadC(V,[x+1.6+u0*W,yB(u0)+v0*H,zW(u0)].concat(pc),[x+1.6+u1*W,yB(u1)+v0*H,zW(u1)].concat(pc),[x+1.6+u1*W,yB(u1)+v1*H,zW(u1)].concat(pc),[x+1.6+u0*W,yB(u0)+v1*H,zW(u0)].concat(pc));
    }
  }
  function boxC(V,x0,x1,y0,y1,z0,z1,c){ // V21q: freier Quader mit Licht von Nord-West; V21v: kräftigerer Kontrast
    const cN=mulC(c,1.14), cS=mulC(c,0.66), cW=mulC(c,1.02), cT=mulC(c,1.0);
    quadC(V,[x0,y0,z0].concat(cN),[x1,y0,z0].concat(cN),[x1,y1,z0].concat(cN),[x0,y1,z0].concat(cN));
    quadC(V,[x0,y0,z1].concat(cS),[x0,y1,z1].concat(cS),[x1,y1,z1].concat(cS),[x1,y0,z1].concat(cS));
    quadC(V,[x0,y0,z0].concat(cW),[x0,y1,z0].concat(cW),[x0,y1,z1].concat(cW),[x0,y0,z1].concat(cW));
    quadC(V,[x1,y0,z0].concat(cS),[x1,y0,z1].concat(cS),[x1,y1,z1].concat(cS),[x1,y1,z0].concat(cS));
    quadC(V,[x0,y1,z0].concat(cT),[x1,y1,z0].concat(cT),[x1,y1,z1].concat(cT),[x0,y1,z1].concat(cT));
  }
  function detailB(V,x0,x1,z0,z1,y0,y1,yr,zm,rpx){ // V21q: Firstband, Fenster, Tür und Schornstein; V21v: Fenster mit Bank und klarem Kontrast
    const dk=[0.10,0.11,0.13], gl=[1.0,0.85,0.4], fn=[0.06,0.08,0.13], sill=[0.6,0.58,0.52];
    quadC(V,[x0+2,yr-1.1,zm].concat(dk),[x1-2,yr-1.1,zm].concat(dk),[x1-2,yr,zm].concat(dk),[x0+2,yr,zm].concat(dk));
    const zf=z1+0.35, xm=(x0+x1)/2, wwd=Math.max(3,(x1-x0)*0.16), wy=y0+(y1-y0)*0.42, wh=(y1-y0)*0.34;
    quadC(V,[x0+3,wy,zf].concat(gl),[x0+3+wwd,wy,zf].concat(gl),[x0+3+wwd,wy+wh,zf].concat(gl),[x0+3,wy+wh,zf].concat(gl));
    quadC(V,[x1-3-wwd,wy,zf].concat(fn),[x1-3,wy,zf].concat(fn),[x1-3,wy+wh,zf].concat(fn),[x1-3-wwd,wy+wh,zf].concat(fn));
    quadC(V,[xm-2.4,y0,zf].concat(fn),[xm+2.4,y0,zf].concat(fn),[xm+2.4,y0+(y1-y0)*0.64,zf].concat(fn),[xm-2.4,y0+(y1-y0)*0.64,zf].concat(fn));
    quadC(V,[x0+2.4,wy-0.8,zf].concat(sill),[x0+3+wwd+0.6,wy-0.8,zf].concat(sill),[x0+3+wwd+0.6,wy-0.3,zf].concat(sill),[x0+2.4,wy-0.3,zf].concat(sill)); // V21v: Fensterbank unter dem hellen Fenster
    quadC(V,[x1-3-wwd-0.6,wy-0.8,zf].concat(sill),[x1-2.4,wy-0.8,zf].concat(sill),[x1-2.4,wy-0.3,zf].concat(sill),[x1-3-wwd-0.6,wy-0.3,zf].concat(sill)); // V21v: Fensterbank unter dem dunklen Fenster
    const chx=x0+(x1-x0)*0.24, chb=y1+(yr-y1)*0.35, chT=yr+3.5;
    boxC(V,chx-2.6,chx+2.6,chb,chT,zm-4.2,zm-1,hx('#8a5f4a'));
  }
  function quadA(V,a,b,c,d){ // V22d: Boden-Flaechen mit Rest-Durchsichtigkeit (Brand- und Oel-Flaeche)
    V.push(a[0],a[1],a[2],a[3],a[4],a[5],a[6], b[0],b[1],b[2],b[3],b[4],b[5],b[6], c[0],c[1],c[2],c[3],c[4],c[5],c[6]);
    V.push(a[0],a[1],a[2],a[3],a[4],a[5],a[6], c[0],c[1],c[2],c[3],c[4],c[5],c[6], d[0],d[1],d[2],d[3],d[4],d[5],d[6]);
  }
  function wrackB(V,x,z,rot){ // V22d: ausgebrannter Panzer als Koerper, gleiche Stelle und Drehung wie das flache Bild
    const gy=hAt(x,z), cr=Math.cos(rot), sr=Math.sin(rot);
    const Q=function(dx,dz,y){ return [x+dx*cr-dz*sr, y, z+dx*sr+dz*cr]; };
    const oy=hAt(x,z)+0.4, sh=[0.03,0.05,0.03,0.26], ol=[0.06,0.05,0.03,0.22];
    quadA(V,Q(-15,-13,oy).concat(sh),Q(15,-13,oy).concat(sh),Q(15,13,oy).concat(sh),Q(-15,13,oy).concat(sh));
    quadA(V,Q(-26,-13,oy).concat(ol),Q(26,-13,oy).concat(ol),Q(26,13,oy).concat(ol),Q(-26,13,oy).concat(ol));
    const hu=hx('#3a352c'), tu=hx('#464035'), ro=hx('#2e2a22');
    quadC(V,Q(-13,-8,gy).concat(hu),Q(13,-8,gy).concat(hu),Q(13,-8,gy+5).concat(hu),Q(-13,-8,gy+5).concat(hu));
    quadC(V,Q(-13,8,gy).concat(hu),Q(-13,8,gy+5).concat(hu),Q(13,8,gy+5).concat(hu),Q(13,8,gy).concat(hu));
    quadC(V,Q(-13,-8,gy).concat(hu),Q(-13,-8,gy+5).concat(hu),Q(-13,8,gy+5).concat(hu),Q(-13,8,gy).concat(hu));
    quadC(V,Q(13,-8,gy).concat(hu),Q(13,8,gy).concat(hu),Q(13,8,gy+5).concat(hu),Q(13,-8,gy+5).concat(hu));
    quadC(V,Q(-13,-8,gy+5).concat(tu),Q(13,-8,gy+5).concat(tu),Q(13,8,gy+5).concat(tu),Q(-13,8,gy+5).concat(tu));
    quadC(V,Q(-6,-11,gy+5).concat(tu),Q(6,-11,gy+5).concat(tu),Q(6,-1,gy+9).concat(tu),Q(-6,-1,gy+9).concat(tu));
    quadC(V,Q(2,-6,gy+7).concat(ro),Q(19,-14,gy+9.5).concat(ro),Q(19,-11,gy+9.5).concat(ro),Q(2,-3,gy+7).concat(ro));
  }
  function slitB(V,x,z){ // V21q: Schießscharte auf der Kameraseite des Bunkers
    const y0=hAt(x,z)-1, y1=y0+5, zf=z+10.35, dk=[0.08,0.09,0.10]; // V22aj: auf der Wand (vorher 8.35, drin und unsichtbar)
    quadC(V,[x-8,y1-1.6,zf].concat(dk),[x+8,y1-1.6,zf].concat(dk),[x+8,y1-0.6,zf].concat(dk),[x-8,y1-0.6,zf].concat(dk));
  }
  function sandbagB(V,x,z){ // V22d: Sandsack-Ring um den Bunker wie in der flachen Karte
    const gy=hAt(x,z), sc=hx('#6d6353');
    for(let i=0;i<8;i++){ const a2=i/8*Math.PI*2+0.39, sx=x+Math.cos(a2)*15, sz=z+Math.sin(a2)*10.5;
      boxC(V,sx-3,sx+3,gy,gy+2.6,sz-2.3,sz+2.3,sc); }
  }
  function werkB(V,w){ // V22d/V22ak: Werkstatt als echte Halle mit Pultdach wie die Fabrik im 3D-Betrachter, dazu Werkstor, Fenster, Anbau und Kran
    const px=(w.side==='p'), wall=hx(px?'#7d7466':'#6d6357'), roof=hx(px?'#948a79':'#857a6d');
    const x=w.x, z=w.y, gy=hAt(x,z)-1;
    const x0=x-51,x1=x+51,z0=z-39,z1=z+39,yw=gy+30,yb=gy+49.5; // V22ak: das Pultdach faellt nach Westen ab; V22as: die Halle in echtem Wuchs (15x30 m)
    shadowQ(V,x,z,132,102);
    const wN=mulC(wall,1.14), wS=mulC(wall,0.66), rN=mulC(roof,1.15), rS=mulC(roof,0.58), rW=mulC(roof,0.85);
    quadC(V,[x0,gy,z0].concat(wN),[x1,gy,z0].concat(wN),[x1,yb,z0].concat(wN),[x0,yw,z0].concat(wN)); // die Nordwand schliesst bis zur schraegen Dachkante
    quadC(V,[x0,gy,z1].concat(wS),[x0,yw,z1].concat(wS),[x1,yb,z1].concat(wS),[x1,gy,z1].concat(wS)); // die Suedwand ebenfalls
    quadC(V,[x0,gy,z0].concat(wN),[x0,yw,z0].concat(wN),[x0,yw,z1].concat(wN),[x0,gy,z1].concat(wN)); // die niedrige Westwand
    quadC(V,[x1,gy,z0].concat(wS),[x1,gy,z1].concat(wS),[x1,yb,z1].concat(wS),[x1,yb,z0].concat(wS)); // der hohe Ost-Giebel
    quadC(V,[x0,yw,z0].concat(rN),[x0,yw,z].concat(rN),[x1,yb,z].concat(rN),[x1,yb,z0].concat(rN)); // das Pultdach: Nord-Haelfte hell
    quadC(V,[x0,yw,z].concat(rS),[x0,yw,z1].concat(rS),[x1,yb,z1].concat(rS),[x1,yb,z].concat(rS)); // das Pultdach: Sued-Haelfte dunkel
    const zf=z1+0.35, dk=[0.10,0.11,0.13], gl=[1.0,0.85,0.4];
    quadC(V,[x-24,gy+1.5,zf].concat(dk),[x+24,gy+1.5,zf].concat(dk),[x+24,gy+21,zf].concat(dk),[x-24,gy+21,zf].concat(dk));
    quadC(V,[x+27,gy+9,zf].concat(gl),[x+45,gy+9,zf].concat(gl),[x+45,gy+27,zf].concat(gl),[x+27,gy+27,zf].concat(gl));
    const wing=hx('#8a7452'), kran=hx('#4a3f2e');
    boxB(V,x-63,z,36,42,21,wing);
    boxC(V,x+51,x+57,gy+18,gy+57,z-3,z+3,kran);
    boxC(V,x+51,x+93,gy+52.5,gy+57,z-3,z+3,kran);
  }
    function towerB(V,t){ // V22d: Holzturm mit schraegen Beinen, Streben, Plattform und Bruestung wie in der flachen Karte; V22aj: auf die Hoehe des 3D-Betrachters gebracht: Doppeltreling, Leiter, Kiste und Dach ueber der Wache
    const x=t.x, z=t.y, gy=hAt(x,z), leg=hx('#6b4f33'), plt=hx('#8a6b45'), bra=hx('#a5825a');
    shadowQ(V,x,z,34,26);
    quadC(V,[x-9,gy,z-7].concat(leg),[x-5.5,gy+57,z-4].concat(leg),[x-4.1,gy+57,z-4].concat(leg),[x-7.6,gy,z-7].concat(leg));
    quadC(V,[x+9,gy,z-7].concat(leg),[x+7.6,gy,z-7].concat(leg),[x+4.1,gy+57,z-4].concat(leg),[x+5.5,gy+57,z-4].concat(leg));
    quadC(V,[x-9,gy,z+7].concat(leg),[x-7.6,gy,z+7].concat(leg),[x-4.1,gy+57,z+4].concat(leg),[x-5.5,gy+57,z+4].concat(leg));
    quadC(V,[x+9,gy,z+7].concat(leg),[x+5.5,gy+57,z+4].concat(leg),[x+4.1,gy+57,z+4].concat(leg),[x+7.6,gy,z+7].concat(leg));
    for(const yy of [10,28,45]){ const w22aj=9-4.2*yy/57, d22aj=7-3*yy/57; // V22aj: drei Ringe halten die langen Beine zusammen
      quadC(V,[x-w22aj,gy+yy,z-d22aj].concat(leg),[x+w22aj,gy+yy,z-d22aj].concat(leg),[x+w22aj,gy+yy+1.2,z-d22aj].concat(leg),[x-w22aj,gy+yy+1.2,z-d22aj].concat(leg));
      quadC(V,[x-w22aj,gy+yy,z+d22aj].concat(leg),[x-w22aj,gy+yy+1.2,z+d22aj].concat(leg),[x+w22aj,gy+yy+1.2,z+d22aj].concat(leg),[x+w22aj,gy+yy,z+d22aj].concat(leg));
      quadC(V,[x-w22aj,gy+yy,z-d22aj].concat(leg),[x-w22aj,gy+yy+1.2,z-d22aj].concat(leg),[x-w22aj,gy+yy+1.2,z+d22aj].concat(leg),[x-w22aj,gy+yy,z+d22aj].concat(leg));
      quadC(V,[x+w22aj,gy+yy,z-d22aj].concat(leg),[x+w22aj,gy+yy,z+d22aj].concat(leg),[x+w22aj,gy+yy+1.2,z+d22aj].concat(leg),[x+w22aj,gy+yy+1.2,z-d22aj].concat(leg));
    }
    boxC(V,x-12,x+12,gy+57,gy+60,z-6,z+6,plt); // die Plattform in doppelter Mannshoehe
    boxC(V,x-12,x-10.9,gy+60,gy+70,z-6,z-4.9,bra); boxC(V,x-12,x-10.9,gy+60,gy+70,z+4.9,z+6,bra); // V22aj: die Eckpfosten der Treling
    boxC(V,x+10.9,x+12,gy+60,gy+70,z-6,z-4.9,bra); boxC(V,x+10.9,x+12,gy+60,gy+70,z+4.9,z+6,bra);
    for(const rb of [[x-12,x+12,z-6,z-5.5],[x-12,x+12,z+5.5,z+6],[x-12,x-11.5,z-6,z+6],[x+11.5,x+12,z-6,z+6]]){ // V22aj: die Doppeltreling: Handlauf und Mittellatte rundum
      boxC(V,rb[0],rb[1],gy+68,gy+70,rb[2],rb[3],bra); boxC(V,rb[0],rb[1],gy+63.5,gy+65,rb[2],rb[3],bra);
    }
    boxC(V,x-10.4,x-7.6,gy+60,gy+62.4,z-4.8,z-2.8,mulC(plt,0.9)); // V22aj: die Kiste auf der Plattform wie im Betrachter
    boxC(V,x+9.6,x+10.2,gy,gy+60,z+3.1,z+3.6,bra); boxC(V,x+12.8,x+13.4,gy,gy+60,z+3.1,z+3.6,bra); // V22aj: die Leiter rechts: zwei Holme bis zur Plattform
    for(const yy of [7,19,31,43,55]) boxC(V,x+9.6,x+13.4,gy+yy,gy+yy+0.8,z+3.1,z+3.6,mulC(bra,0.82)); // V22aj: die fuenf Sprossen der Leiter
    const c22aj=hx('#4d4238'), yb22aj=gy+72, yt22aj=gy+85, rb22aj=9; // V21q: das Spitzdach bleibt, jetzt hoch ueber der Wache
    tri(V,x-rb22aj,yb22aj,z-rb22aj,c22aj[0],c22aj[1],c22aj[2], x+rb22aj,yb22aj,z-rb22aj,c22aj[0],c22aj[1],c22aj[2], x,yt22aj,z,c22aj[0],c22aj[1],c22aj[2]);
    tri(V,x-rb22aj,yb22aj,z+rb22aj,c22aj[0],c22aj[1],c22aj[2], x,yt22aj,z,c22aj[0],c22aj[1],c22aj[2], x+rb22aj,yb22aj,z+rb22aj,c22aj[0],c22aj[1],c22aj[2]);
    tri(V,x-rb22aj,yb22aj,z-rb22aj,c22aj[0],c22aj[1],c22aj[2], x,yt22aj,z,c22aj[0],c22aj[1],c22aj[2], x-rb22aj,yb22aj,z+rb22aj,c22aj[0],c22aj[1],c22aj[2]);
    tri(V,x+rb22aj,yb22aj,z-rb22aj,c22aj[0],c22aj[1],c22aj[2], x+rb22aj,yb22aj,z+rb22aj,c22aj[0],c22aj[1],c22aj[2], x,yt22aj,z,c22aj[0],c22aj[1],c22aj[2]);
  }
  function wacheB(V,t){ // V22aj: die Wache auf dem Wachturm: eine echte Figur auf der Plattform wie im 3D-Betrachter
    if(!t.occ) return;
    const o=byId(S,t.occ); if(!o||o.dead||o.gone||o.inBun!==t) return;
    const x=t.x, z=t.y, py=hAt(x,z)+60; // die Plattform-Oberkante ist der Boden der Wache
    const pal=squadPal(S,o), uni=hx(pal.cloth), hel=hx(pal.helm), skn=hx(pal.skin);
    const Q=function(lx,lz,y){ return [x-lz, y, z+2.6+lx]; }; // die Wache schaut nach Sueden, der Kamera entgegen
    futDraw22az(V,x,z+2.6,Math.PI/2,py,futPose22az('lee',false,0),[futMod22az().tpl],0,0,0,0,pal); // V22az: die Wache ist ein Betrachter-Soldat und hält das Gewehr im Anschlag
    if(t.mgF&&typeof S.time==='number'&&(S.time-t.mgF)<0.1){ // V22aj: das Gewehr der Wache blitzt, sobald sie eben gefeuert hat
      const fz2=z+19.8, fy2=py+25.8, g1=hx('#ffd76a'), g2=hx('#fff3c4');
      tri(V,x,fy2,fz2,g1[0],g1[1],g1[2], x+2.2,fy2+1.1,fz2,g1[0],g1[1],g1[2], x,fy2+2.9,fz2,g2[0],g2[1],g2[2]);
      tri(V,x,fy2,fz2,g1[0],g1[1],g1[2], x,fy2+2.9,fz2,g2[0],g2[1],g2[2], x-2.2,fy2+1.1,fz2,g1[0],g1[1],g1[2]);
    }
  }
  function mgB(V,b){ // V22aj: das MG des Bunkers blitzt beim Feuern wie im 3D-Betrachter; V22ba: Rohr, Scharte und Mantel bringt das Betrachter-Modell selbst mit
    const x=b.x, z=b.y, gy=hAt(x,z)-1;
    if(b.mgF&&typeof S.time==='number'&&(S.time-b.mgF)<0.1){ // V22aj: der Muendungs-Blitz am Rohr, solange die Besatzung eben gefeuert hat
      const fz2=z+19, fy2=gy+14.2, g1=hx('#ffd76a'), g2=hx('#fff3c4');
      tri(V,x,fy2,fz2,g1[0],g1[1],g1[2], x+2.6,fy2+1.3,fz2,g1[0],g1[1],g1[2], x,fy2+3.4,fz2,g2[0],g2[1],g2[2]);
      tri(V,x,fy2,fz2,g1[0],g1[1],g1[2], x,fy2+3.4,fz2,g2[0],g2[1],g2[2], x-2.6,fy2+1.3,fz2,g1[0],g1[1],g1[2]);
    }
  }
  function nebenB(V,nb){ // V22ak: das Nebengebaeude wie im 3D-Betrachter: kleiner Bretterschuppen mit Pultdach, Kammertuer und Feuerholz vor der Kamera-Seite
    const wall=hx(nb.side==='p'?'#7a6f5c':'#6b6152'), roof=hx(nb.side==='p'?'#8a7a5e':'#7c6d55');
    const x=nb.x, z=nb.y, gy=hAt(x,z)-1;
    const x0=x-36,x1=x+36,z0=z-27,z1=z+27,yw=gy+21,yb=gy+31.5; // V22as: 72 auf 54 Welt-Einheiten in echtem Wuchs, das Dach faellt nach Westen ab
    shadowQ(V,x,z,90,66);
    const wN=mulC(wall,1.14), wS=mulC(wall,0.66), rN=mulC(roof,1.15), rS=mulC(roof,0.58);
    quadC(V,[x0,gy,z0].concat(wN),[x1,gy,z0].concat(wN),[x1,yb,z0].concat(wN),[x0,yw,z0].concat(wN));
    quadC(V,[x0,gy,z1].concat(wS),[x0,yw,z1].concat(wS),[x1,yb,z1].concat(wS),[x1,gy,z1].concat(wS));
    quadC(V,[x0,gy,z0].concat(wN),[x0,yw,z0].concat(wN),[x0,yw,z1].concat(wN),[x0,gy,z1].concat(wN));
    quadC(V,[x1,gy,z0].concat(wS),[x1,gy,z1].concat(wS),[x1,yb,z1].concat(wS),[x1,yb,z0].concat(wS));
    quadC(V,[x0,yw,z0].concat(rN),[x0,yw,z].concat(rN),[x1,yb,z].concat(rN),[x1,yb,z0].concat(rN));
    quadC(V,[x0,yw,z].concat(rS),[x0,yw,z1].concat(rS),[x1,yb,z1].concat(rS),[x1,yb,z].concat(rS));
    boxC(V,x-7.5,x+7.5,gy,gy+16.2,z1+0.3,z1+1.35,hx('#4a4038')); // die Kammertuer nach Sueden
    boxC(V,x-18,x-9,gy,gy+6.6,z1+4.5,z1+13.5,hx('#5c4a35')); boxC(V,x-16.8,x-10.2,gy+6.6,gy+12.6,z1+5.4,z1+12.6,hx('#8a6a3f')); // die zwei Feuerholz-Lagen
  }
  function ruineB22be(V,r){ // V22be: die Ruine in der Raum-Ansicht: geborstene Stummel, Schutt-Buckel und verkohlte Balken, so gross wie das Bauwerk davor
    const x=r.x, z=r.y, gy=hAt(x,z)-1;
    const sc=(r.typ==='werk')?1.3:((r.typ==='kaserne')?1.15:((r.typ==='turm')?0.55:((r.typ==='flak')?0.8:1)));
    const beton=hx('#8a8378'), betonD=hx('#6e675e'), truemmer=hx('#5b5347'), ziegel=hx('#7a4a3a'), holzC=hx('#2a251f'), schutt=hx('#453d33');
    quadC(V,[x-22*sc,gy,z-16*sc].concat(mulC(schutt,0.8)),[x+22*sc,gy,z-16*sc].concat(mulC(schutt,0.8)),[x+22*sc,gy,z+18*sc].concat(mulC(schutt,1)),[x-22*sc,gy,z+18*sc].concat(mulC(schutt,1))); // die verbrannte Erde
    boxC(V,x-19*sc,x-13*sc,gy,gy+9*sc,z-12*sc,z-5*sc,mulC(beton,1.1)); // der geborstene Stumpf Nord-West
    boxC(V,x-19*sc,x-13*sc,gy+9*sc,gy+13*sc,z-12*sc,z-9*sc,mulC(beton,0.8)); // mit abgebrochener Ecke
    boxC(V,x+8*sc,x+15*sc,gy,gy+6*sc,z+4*sc,z+11*sc,mulC(betonD,1.1)); // der Stumpf Sued-Ost
    boxC(V,x+12*sc,x+17*sc,gy,gy+3.4*sc,z-13*sc,z-8*sc,mulC(beton,0.95)); // der Bruch-Klotz
    boxC(V,x-7*sc,x+6*sc,gy,gy+2.6*sc,z+8*sc,z+15*sc,mulC(truemmer,1)); // der Schutt-Buckel
    boxC(V,x-3*sc,x+4*sc,gy+2.6*sc,gy+4.2*sc,z+10*sc,z+14*sc,mulC(truemmer,0.85));
    boxC(V,x-5*sc,x-1*sc,gy,gy+5.5*sc,z+11*sc,z+12.4*sc,mulC(ziegel,1)); // der Ziegel-Brocken
    boxC(V,x-14*sc,x+13*sc,gy+1.4*sc,gy+2.8*sc,z-2*sc,z+2*sc,mulC(holzC,1.1)); // der verkohlte Balken quer
    boxC(V,x-9*sc,x-7.6*sc,gy,gy+6.5*sc,z+6*sc,z+7*sc,mulC(holzC,0.9)); // der aufrecht stehende Pfahl
  }
  function buildBldg(){
    const V=[];
    const vis=function(o){ if(o.side!=='e') return 1; return (tileFog(S,Math.floor(o.x/TILE),Math.floor(o.y/TILE))&2)?1:0; };
    for(const h of S.houses){ if(!vis(h)) continue; geb22ba(V,h,'depot'); } // V22as: das Nachschubhaus im echten Wuchs // V22ba: jetzt als Betrachter-Modell
    for(const k of S.kasernes){ if(!vis(k)) continue; geb22ba(V,k,'kaserne'); } // V22ak: die Kaserne behaelt Fenster und Tuer, dep=0; V22as: echte Baracken-Groesse // V22ba: jetzt als Betrachter-Modell
    for(const b of S.bunkers){ if(!vis(b)) continue; if(b.flak){ flakB(V,b); continue; } geb22ba(V,b,'bunker'); mgB(V,b); } // V22ax: die Flak-Stellung zeichnet ihr eigenes Betrachter-Modell // V21q: Bunker mit Schießscharte; V22a: staerker bemessen; V22d: Sandsaecke davor; V22aj: das MG steckt in der Scharte und blitzt beim Feuern // V22ba: der Bunker als Betrachter-Modell
    for(const w of S.werks){ if(!vis(w)) continue; geb22ba(V,w,'werk'); } // V22d: Halle mit Dach, Tor, Fenster, Anbau und Kran statt kahlen Kasten // V22ba: jetzt als Betrachter-Modell
    for(const t of S.towers){ if(!vis(t)) continue; geb22ba(V,t,'turm'); wacheB(V,t); } // V21q: Wachturm mit Spitzdach; V22d: Holzbeine und Bruestung; V22aj: Betrachter-Hoehe, die Wache steht oben auf der Plattform // V22ba: jetzt als Betrachter-Modell
    for(const nb of (S.nebens||[])){ if(!vis(nb)) continue; nebenB(V,nb); } // V22ak: die Nebengebaeude als kleine Schuppen mit Pultdach
    for(const r of (S.ruins||[])){ if(!vis(r)) continue; ruineB22be(V,r); } // V22be: die Ruinen zerstoerter Bauwerke: Stummel, Schutt und verkohlte Balken
    for(const t of S.towns){ // V21o: jeder Ort bekommt seine fünf Häuser als echte 3D-Körper
      if(!(tileFog(S,t.x,t.y)&1)) continue;
      const tcx=t.x*TILE+16, tcy=t.y*TILE+16, trnd=mulberry32(t.x*31+t.y);
      const toff=[[-174,-24],[0,-120],[174,-12],[-90,78],[72,84]]; // V22a: gleiche Stellen wie in der flachen Karte; V22at: im dreifachen Abstand
      if(!t.hq){ for(const h of toff){ townHouseB(V,tcx+h[0],tcy+h[1],102+trnd()*24,60+trnd()*18,trnd); } } // V22a: groessere Grundrisse; V22at: im Wuchs der Baracken; V21v: Zufalls-Generator mitgeben für Paletten und Höhen // V22bc: Hauptquartiere bleiben ohne Dorf-Haeuser, nur die echten Basis-Bauwerke stehen dort
      flagB(V,tcx-50,tcy-26,t); // V22c: die Fahne des Besitzers weht als Koerper ueber dem Ort
      if(t.hq) hqB22ay(V,t); // V22ay: das Hauptquartier zeichnet sein Modell aus dem 3D-Betrachter, Mast und Fahne sitzen mit am Haus
    }
    let wn=0;
    { // V22d: die ausgebrannten Panzer stehen in der Raum-Ansicht als Koerper, nur auf erkundetem Boden
      const wr=mulberry32(((S.seed||11)*57+11)>>>0);
      const nW=2+Math.floor(wr()*3);
      for(let i=0;i<nW;i++){
        let gx=Math.floor(wr()*MW), gy=Math.floor(wr()*MH), guard=0;
        while(guard<30){ const tt=S.map[gy*MW+gx]; if(tt===TC.GRASS) break; gx=Math.floor(wr()*MW); gy=Math.floor(wr()*MH); guard++; }
        const wx=gx*TILE+8+wr()*14, wy=gy*TILE+8+wr()*14, rot=wr()*3.14;
        if(!(S.fog[gy*MW+gx]&1)) continue;
        wrackB(V,wx,wy,rot); wn++;
      }
    }
    for(let by=0;by<MH;by++) for(let bx=0;bx<MW;bx++){ // V21x: Bruecken als echte Koerper mit Gelaender und Pfosten
      if(S.map[by*MW+bx]!==TC.BRIDGE) continue;
      if(!(S.fog[by*MW+bx]&1)) continue; // unerforschte Bruecken bleiben unsichtbar
      const aw=function(x,y){ return (x<0||y<0||x>=MW||y>=MH)?TC.WATER:S.map[y*MW+x]; };
      const lft=aw(bx-1,by), rgt=aw(bx+1,by), upn=aw(bx,by-1), dnn=aw(bx,by+1);
      const ws2=function(tt){ return tt===TC.WATER||tt===TC.BRIDGE; };
      const ew=((ws2(upn)?1:0)+(ws2(dnn)?1:0))>=((ws2(lft)?1:0)+(ws2(rgt)?1:0)); // V22b: Deck quer zum Wasser wie in der flachen Karte
      const bcx=bx*TILE+16, bcy=by*TILE+16;
      const wall=hx('#7a5c3e'), post=hx('#5f4630');
      if(ew){ // V22b: Deck Ost-West, Gelaender an den offenen Ufer-Seiten, Pfosten nur an den Enden
        if(upn!==TC.BRIDGE){ boxC(V,bcx-16,bcx+16,hAt(bcx,bcy-14.5),hAt(bcx,bcy-14.5)+2.8,bcy-15.7,bcy-13.3,wall); }
        if(dnn!==TC.BRIDGE){ boxC(V,bcx-16,bcx+16,hAt(bcx,bcy+14.5),hAt(bcx,bcy+14.5)+2.8,bcy+13.3,bcy+15.7,wall); }
        if(lft!==TC.BRIDGE){ boxC(V,bcx-15.2,bcx-12.8,hAt(bcx-14,bcy-14.5),hAt(bcx-14,bcy-14.5)+4,bcy-15.7,bcy-13.3,post); boxC(V,bcx-15.2,bcx-12.8,hAt(bcx-14,bcy+14.5),hAt(bcx-14,bcy+14.5)+4,bcy+13.3,bcy+15.7,post); }
        if(rgt!==TC.BRIDGE){ boxC(V,bcx+12.8,bcx+15.2,hAt(bcx+14,bcy-14.5),hAt(bcx+14,bcy-14.5)+4,bcy-15.7,bcy-13.3,post); boxC(V,bcx+12.8,bcx+15.2,hAt(bcx+14,bcy+14.5),hAt(bcx+14,bcy+14.5)+4,bcy+13.3,bcy+15.7,post); }
      } else { // V22b: Deck Nord-Sued, Gelaender an den offenen Ufer-Seiten, Pfosten nur an den Enden
        if(lft!==TC.BRIDGE){ boxC(V,bcx-15.7,bcx-13.3,hAt(bcx-14.5,bcy),hAt(bcx-14.5,bcy)+2.8,bcy-16,bcy+16,wall); }
        if(rgt!==TC.BRIDGE){ boxC(V,bcx+13.3,bcx+15.7,hAt(bcx+14.5,bcy),hAt(bcx+14.5,bcy)+2.8,bcy-16,bcy+16,wall); }
        if(upn!==TC.BRIDGE){ boxC(V,bcx-15.7,bcx-13.3,hAt(bcx-14.5,bcy-14),hAt(bcx-14.5,bcy-14)+4,bcy-15.2,bcy-12.8,post); boxC(V,bcx+13.3,bcx+15.7,hAt(bcx+14.5,bcy-14),hAt(bcx+14.5,bcy-14)+4,bcy-15.2,bcy-12.8,post); }
        if(dnn!==TC.BRIDGE){ boxC(V,bcx-15.7,bcx-13.3,hAt(bcx-14.5,bcy+14),hAt(bcx-14.5,bcy+14)+4,bcy+12.8,bcy+15.2,post); boxC(V,bcx+13.3,bcx+15.7,hAt(bcx+14.5,bcy+14),hAt(bcx+14.5,bcy+14)+4,bcy+12.8,bcy+15.2,post); }
      }
    }
    st.bldgN=V.length/7; st.wrackN=wn; // V22d: Wrack-Zaehler fuer die Pruefung
    st.gl.bindBuffer(st.gl.ARRAY_BUFFER,st.buf.bldg);
    st.gl.bufferData(st.gl.ARRAY_BUFFER,new Float32Array(V),st.gl.STATIC_DRAW);
  }
  function unitTex(side,fac,key,bucket){
    const ck2=side+'|'+fac+'|'+key+'|'+bucket;
    if(st.unitTex[ck2]) return st.unitTex[ck2];
    const cvc=document.createElement('canvas'); cvc.width=64; cvc.height=96;
    const c=cvc.getContext('2d');
    const pal=squadPal(S,{side:side,fac:fac});
    c.fillStyle='rgba(15,18,10,0.35)'; c.beginPath(); c.ellipse(32,86,20,7,0,0,7); c.fill();
    const hpF=bucket/4;
    if(key==='jeep'){ // V22al: der offene Jeep als Bild: Haube vorn, Windschutzscheibe, Helm des Fahrers hinter dem Glas
      c.fillStyle='#2e2b24'; c.fillRect(16,74,32,4.5); c.fillRect(16,82.5,32,4.5); // die Räder unter dem Wagen
      const jg22al=c.createLinearGradient(0,64,0,82); jg22al.addColorStop(0,pal.cloth2); jg22al.addColorStop(1,pal.cloth);
      c.fillStyle=jg22al; cRoundRect(c,15,66,34,12,2.5); c.fill(); // der offene Kasten
      c.fillStyle='rgba(215,235,240,0.55)'; c.fillRect(40,66.5,3,9); // die Windschutzscheibe vorn
      c.fillStyle=pal.cloth2; c.fillRect(28,71,10,4); // die Sitzbank
      c.fillStyle=pal.helm; c.beginPath(); c.arc(34,63.5,4.2,Math.PI,0); c.closePath(); c.fill(); // der Helm des Fahrers hinter der Scheibe
      c.strokeStyle='rgba(255,246,214,0.3)'; c.lineWidth=1; c.beginPath(); c.moveTo(15,67.5); c.lineTo(49,67.5); c.stroke(); // der helle Schein auf der Kante
    } else if(key==='car'){ // V22al: der Spähwagen als Bild: Wanne, kleiner Drehturm, kurzes Rohr
      c.fillStyle='#2e2b24'; c.fillRect(14,73,36,4.5); c.fillRect(14,82,36,4.5);
      const cg22al=c.createLinearGradient(0,60,0,80); cg22al.addColorStop(0,pal.cloth2); cg22al.addColorStop(1,pal.cloth);
      c.fillStyle=cg22al; cRoundRect(c,13,62,38,13,3); c.fill(); // die achtkantige Wanne
      c.fillStyle=HKIND[key]||pal.helm; cRoundRect(c,25,57.5,14,9,3); c.fill(); // der kleine Drehturm
      c.strokeStyle=pal.weapon; c.lineWidth=2.4; c.beginPath(); c.moveTo(32,60); c.lineTo(54,57); c.stroke(); // das kurze Rohr
    } else if(key==='tank'){ // V22at: der Panzer als Bild: Ketten, breite Wanne, rundlicher Drehturm und Rohr wie im 3D-Betrachter
      c.fillStyle='#2e2b24'; c.fillRect(12,72,40,5); c.fillRect(12,84,40,5); // die Ketten unter dem Panzer
      const tg22at=c.createLinearGradient(0,58,0,80); tg22at.addColorStop(0,pal.cloth2); tg22at.addColorStop(1,pal.cloth);
      c.fillStyle=tg22at; cRoundRect(c,11,59,42,17,4); c.fill(); // die breite Wanne
      c.fillStyle=pal.cloth2; cRoundRect(c,23,52,18,11,4); c.fill(); // der rundliche Drehturm
      c.strokeStyle=pal.weapon; c.lineWidth=2.8; c.beginPath(); c.moveTo(32,56); c.lineTo(58,52); c.stroke(); // das Rohr
      c.fillStyle=pal.weapon; c.fillRect(55.5,50.6,4,4); // die Rohr-Bremse
      c.fillStyle='rgba(255,246,214,0.3)'; c.fillRect(11,60,42,1.4); // der helle Schein auf der Kante
    } else if(key==='lvt'){ // V22aw: der Buffalo als Bild: breite Wanne ohne Turm, Bug-Keil vorn, hoher Fahrerstand
      c.fillStyle='#2e2b24'; c.fillRect(12,72,40,5); c.fillRect(12,84,40,5); // die Ketten unter der Wanne
      const bg22aw=c.createLinearGradient(0,58,0,80); bg22aw.addColorStop(0,pal.cloth2); bg22aw.addColorStop(1,pal.cloth);
      c.fillStyle=bg22aw; cRoundRect(c,11,59,42,17,3); c.fill(); // die breite Wanne des Schwimmpanzers
      c.fillStyle=HKIND[key]||pal.helm; c.beginPath(); c.moveTo(49,76); c.lineTo(54,69); c.lineTo(54,81); c.closePath(); c.fill(); // der Bug-Keil vorn
      c.fillStyle='#4a5a54'; cRoundRect(c,14,61,8,8,2); c.fill(); // der hohe Fahrerstand mit Sichtscheiben
      c.fillStyle='rgba(255,246,214,0.3)'; c.fillRect(11,60,42,1.4); // der helle Schein auf der Kante
      c.strokeStyle=pal.weapon; c.lineWidth=2; c.beginPath(); c.moveTo(47,74); c.lineTo(53,71); c.stroke(); // das Bug-MG
    } else if(key==='mg'){ // V22e: MG-Trupp als eigene Szene: Dreibein, Lauf mit Kuehlrippen und Endkappe, Munitionskette aus Messing, Schuetze und Lader
      c.strokeStyle='rgba(230,220,190,0.9)'; c.lineWidth=2;
      c.beginPath(); // Lafette mit drei Beinen
      c.moveTo(34,68); c.lineTo(27,85);
      c.moveTo(34,68); c.lineTo(43,84);
      c.moveTo(34,68); c.lineTo(41,61);
      c.stroke();
      c.strokeStyle=pal.weapon; c.lineWidth=3;
      c.beginPath(); c.moveTo(36,66); c.lineTo(53,59); c.stroke(); // Lauf
      c.strokeStyle='rgba(0,0,0,0.4)'; c.lineWidth=1;
      for(let i22e=0;i22e<4;i22e++){ c.beginPath(); c.moveTo(38.6+i22e*3.3,67.1-i22e*1.4); c.lineTo(37.2+i22e*3.3,64.8-i22e*1.4); c.stroke(); } // Kuehlrippen
      c.fillStyle=pal.weapon; c.fillRect(52,57.4,3.6,3.4); // Endkappe
      c.fillStyle=pal.weapon; cRoundRect(c,28.5,63.5,9.5,6.5,1.5); c.fill(); // Gehaeuse
      c.strokeStyle='rgba(0,0,0,0.35)'; c.lineWidth=1; cRoundRect(c,28.5,63.5,9.5,6.5,1.5); c.stroke();
      c.strokeStyle='rgba(255,246,214,0.4)'; c.lineWidth=1;
      c.beginPath(); c.moveTo(37,64.6); c.lineTo(52,58.4); c.stroke(); // Glanzlinie auf dem Rohr
      c.strokeStyle='rgba(200,180,120,0.7)'; c.lineWidth=0.9;
      c.beginPath(); c.moveTo(30,68); c.quadraticCurveTo(34,77,44,79); c.stroke(); // Munitionskette vom Gehaeuse zur Kiste
      c.fillStyle='#c9a54a'; // Messing-Patronen
      c.beginPath(); c.arc(31.5,71.5,1.3,0,7); c.fill();
      c.beginPath(); c.arc(34.8,75.2,1.3,0,7); c.fill();
      c.beginPath(); c.arc(39.2,77.4,1.3,0,7); c.fill();
      c.beginPath(); c.arc(44,78.4,1.3,0,7); c.fill();
      const bdG=c.createLinearGradient(16,58,30,76); bdG.addColorStop(0,pal.cloth2); bdG.addColorStop(1,pal.cloth);
      c.fillStyle=bdG; c.beginPath(); c.arc(24,68,9,0,7); c.fill(); // Schuetze hinter dem Gehaeuse
      c.strokeStyle='rgba(0,0,0,0.3)'; c.lineWidth=1; c.beginPath(); c.moveTo(17.5,72.5); c.lineTo(30.5,72.5); c.stroke();
      c.fillStyle='#26221c'; c.fillRect(17,76,4.2,3); c.fillRect(25.4,76,4.2,3);
      // V22f: die Mannschaft als echte WW2-Soldaten: Helm-Silhouette je Seite, Gesicht und Uniform-Details
      if(side==='e'){ // Stahlhelm der Wehrmacht: hohe Kuppel mit ausgelegtem Rand
        c.fillStyle=pal.helm;
        c.beginPath(); c.arc(22.5,60.6,6.3,Math.PI,0); c.closePath(); c.fill();
        c.beginPath(); c.moveTo(16.2,60.6); c.lineTo(13.8,64.9); c.lineTo(18,63.1); c.closePath(); c.fill();
        c.beginPath(); c.moveTo(28.8,60.6); c.lineTo(31.2,64.9); c.lineTo(27,63.1); c.closePath(); c.fill();
        c.strokeStyle='rgba(0,0,0,0.4)'; c.lineWidth=1.1; c.beginPath(); c.arc(22.5,60.6,6.3,Math.PI,0); c.stroke();
      } else { // Tellerhelm der Alliierten: flache Kuppel auf weitem Schirm
        c.fillStyle=pal.helm; c.beginPath(); c.ellipse(22.5,62.6,7.9,2.6,0,0,7); c.fill();
        c.beginPath(); c.arc(22.5,62.4,5,Math.PI,0); c.closePath(); c.fill();
        c.strokeStyle='rgba(0,0,0,0.4)'; c.lineWidth=1; c.beginPath(); c.ellipse(22.5,62.6,7.9,2.6,0,0,7); c.stroke();
        c.strokeStyle='rgba(255,246,214,0.3)'; c.beginPath(); c.arc(22.5,62.4,3.6,Math.PI*1.15,Math.PI*1.7); c.stroke();
      }
      c.fillStyle='#c9a583'; c.beginPath(); c.ellipse(22.5,63.4,2.3,2,0,0,7); c.fill(); // Gesicht unterm Helm
      c.fillStyle=pal.cloth2; c.fillRect(19,66.4,7,2.2); // Uniform-Schluss am Hals
      c.fillStyle='#d8d2c0'; c.beginPath(); c.arc(22.5,68.8,0.6,0,7); c.arc(22.5,70.5,0.6,0,7); c.fill(); // Knopf-Reihe
      c.strokeStyle='rgba(42,36,26,0.8)'; c.lineWidth=1.1; // Gurtzeug: zwei Riemen von der Schulter zum Bund
      c.beginPath(); c.moveTo(19.4,66.2); c.lineTo(21.7,72.5); c.moveTo(25.6,66.2); c.lineTo(23.3,72.5); c.stroke();
      c.fillStyle='#c9a583'; c.beginPath(); c.arc(27.6,69.7,1.5,0,7); c.arc(30.2,68.9,1.5,0,7); c.fill(); // Haende am Gehaeuse-Griff
      if(side==='e'){ c.fillStyle='rgba(30,42,30,0.5)'; c.beginPath(); c.arc(20.2,69.6,1.1,0,7); c.arc(26.8,66.9,1,0,7); c.arc(23.6,73.4,0.9,0,7); c.fill(); } // Tarnpunkte auf dem Feldanzug
      c.fillStyle='#4a3d2b'; cRoundRect(c,45,75.5,13,8.5,2); c.fill(); // Patronenkiste beim Lader
      c.strokeStyle='rgba(0,0,0,0.4)'; c.lineWidth=1; cRoundRect(c,45,75.5,13,8.5,2); c.stroke();
      const bdL=c.createLinearGradient(48,58,58,76); bdL.addColorStop(0,pal.cloth2); bdL.addColorStop(1,pal.cloth);
      c.fillStyle=bdL; c.beginPath(); c.arc(53,68,7.5,0,7); c.fill(); // Lader neben der Kiste
      c.fillStyle='#26221c'; c.fillRect(47.4,75,4,3); c.fillRect(54,75,4,3);
      c.fillStyle='#d8d2c0'; c.beginPath(); c.arc(53,68.6,0.55,0,7); c.arc(53,70.4,0.55,0,7); c.fill(); // Knopf-Reihe des Laders
      c.strokeStyle='rgba(42,36,26,0.8)'; c.lineWidth=1; // Gurtzeug des Laders
      c.beginPath(); c.moveTo(49.6,66.2); c.lineTo(51.6,71.4); c.moveTo(56.4,66.2); c.lineTo(54.4,71.4); c.stroke();
      if(side==='e'){ // Stahlhelm der Wehrmacht: hohe Kuppel mit ausgelegtem Rand
        c.fillStyle=pal.helm;
        c.beginPath(); c.arc(51.5,61.4,5.8,Math.PI,0); c.closePath(); c.fill();
        c.beginPath(); c.moveTo(45.8,61.4); c.lineTo(43.6,65.4); c.lineTo(47.4,63.8); c.closePath(); c.fill();
        c.beginPath(); c.moveTo(57.2,61.4); c.lineTo(59.4,65.4); c.lineTo(55.6,63.8); c.closePath(); c.fill();
        c.strokeStyle='rgba(0,0,0,0.4)'; c.lineWidth=1.1; c.beginPath(); c.arc(51.5,61.4,5.8,Math.PI,0); c.stroke();
        c.fillStyle='rgba(30,42,30,0.5)'; c.beginPath(); c.arc(49.4,69.4,1,0,7); c.arc(55.8,66.6,0.9,0,7); c.fill(); // Tarnpunkte auf dem Feldanzug
      } else { // Tellerhelm der Alliierten: flache Kuppel auf weitem Schirm
        c.fillStyle=pal.helm; c.beginPath(); c.ellipse(51.5,63,7.2,2.4,0,0,7); c.fill();
        c.beginPath(); c.arc(51.5,62.8,4.6,Math.PI,0); c.closePath(); c.fill();
        c.strokeStyle='rgba(0,0,0,0.4)'; c.lineWidth=1; c.beginPath(); c.ellipse(51.5,63,7.2,2.4,0,0,7); c.stroke();
      }
      c.fillStyle='#c9a583'; c.beginPath(); c.ellipse(51.5,64.6,2.1,1.8,0,0,7); c.fill(); // Gesicht des Laders
      c.fillStyle='#c9a583'; c.beginPath(); c.arc(45.4,77.4,1.4,0,7); c.arc(47.9,76.6,1.4,0,7); c.fill(); // Haende fuehren die Kette in die Kiste
      // V22g: Sandsack-Reihe vorn wie bei Company of Heroes, die Mannschaft steht dahinter
      for(let r22g=0;r22g<2;r22g++){
        const n22g=(r22g===0)?3:4, yc22g=(r22g===0)?82.5:86;
        for(let i22g=0;i22g<n22g;i22g++){
          const bx22g=(r22g===0)?(7.75+i22g*9.5):(3.25+i22g*9.5);
          c.fillStyle=((i22g+r22g)%2)?'#8a7c5c':'#95876a';
          cRoundRect(c,bx22g,yc22g-3,9.5,6,2); c.fill();
          c.fillStyle='rgba(255,246,214,0.22)'; c.fillRect(bx22g+1.2,yc22g-2.1,7.1,1.1);
          c.fillStyle='rgba(0,0,0,0.22)'; c.fillRect(bx22g+1.2,yc22g+1.2,7.1,1);
        }
      }
    } else {
      const bd=c.createLinearGradient(24,54,40,84); bd.addColorStop(0,pal.cloth2); bd.addColorStop(1,pal.cloth);
      c.fillStyle=bd; c.beginPath(); c.arc(32,70,11,0,7); c.fill();
      c.strokeStyle='rgba(0,0,0,0.30)'; c.lineWidth=1; c.beginPath(); c.moveTo(23,74); c.lineTo(41,74); c.stroke(); // V22b: Guertel
      c.fillStyle=pal.cloth; c.fillRect(27,80,3.4,6); c.fillRect(33.6,80,3.4,6); // V22b: Beine
      c.fillStyle='#26221c'; c.fillRect(26.4,85,4.4,3); c.fillRect(33,85,4.4,3); // V22b: Stiefel
      c.fillStyle='rgba(40,36,26,0.85)'; cRoundRect(c,21,63,6,9,2); c.fill(); // V22b: Tornister auf dem Ruecken
      c.fillStyle=(key==='medi')?'#eceada':(HKIND[key]||pal.helm); c.beginPath(); c.arc(30,56,8,0,7); c.fill();
      c.strokeStyle='rgba(0,0,0,0.40)'; c.lineWidth=1.2; c.beginPath(); c.moveTo(24.5,57.5); c.lineTo(35.5,56.5); c.stroke(); // V22b: Helmschild
      if(key==='medi'){ c.fillStyle='#c8413a'; c.fillRect(27,53,7,3); c.fillRect(29,50,3,8); }
      c.strokeStyle=pal.weapon; c.lineWidth=2.6;
      const lng=(key==='at'||key==='art')?26:((key==='smg')?10:16); // V22aw: der MP-Trupp haelt die kurze Maschinenpistole
      c.beginPath(); c.moveTo(36,64); c.lineTo(40+lng,58); c.stroke();
      c.strokeStyle='rgba(230,225,210,0.55)'; c.lineWidth=1; c.beginPath(); c.moveTo(37,63.4); c.lineTo(40+lng,57.6); c.stroke(); // V22b: Glanz auf dem Lauf
      if(key==='smg'){ c.strokeStyle='#2c261e'; c.lineWidth=2.2; c.beginPath(); c.moveTo(39.2,60.8); c.lineTo(36,64.6); c.stroke(); } // V22aw: das Stangen-Magazin unten am Gehaeuse
      if(key==='art'){ c.strokeStyle='#3a3128'; c.lineWidth=2.4; c.beginPath(); c.arc(26,79,5,0,7); c.stroke(); c.beginPath(); c.arc(39,79,5,0,7); c.stroke(); } // V22b: Felgen-Raeder der Haubitze
    }
    c.strokeStyle=(side==='p')?'rgba(159,194,236,0.9)':'rgba(226,149,131,0.9)'; c.lineWidth=2.4;
    c.beginPath(); c.ellipse(32,88,17,6,0,0,7); c.stroke();
    c.fillStyle='rgba(8,10,6,0.65)'; c.fillRect(10,8,44,7);
    c.fillStyle=(hpF>0.5)?'#7fbf7f':((hpF>0.25)?'#d9a441':'#c4574a');
    c.fillRect(11,9,Math.max(2,42*hpF),5);
    st.unitTex[ck2]=cvc;
    return cvc;
  }
  function boxR(V,Q,cx,cz,w,d,y0,y1,c){ // V22h: gedrehter Quader, Licht von Nord-West wie bei boxC
    const hw=w/2, hd=d/2, cN=mulC(c,1.14), cS=mulC(c,0.66), cW=mulC(c,1.02), cT=mulC(c,1.0);
    const A=Q(cx-hw,cz-hd,y0), B=Q(cx+hw,cz-hd,y0), C=Q(cx+hw,cz+hd,y0), D=Q(cx-hw,cz+hd,y0);
    const A2=Q(cx-hw,cz-hd,y1), B2=Q(cx+hw,cz-hd,y1), C2=Q(cx+hw,cz+hd,y1), D2=Q(cx-hw,cz+hd,y1);
    quadC(V,A.concat(cN),B.concat(cN),B2.concat(cN),A2.concat(cN));
    quadC(V,C.concat(cS),B.concat(cS),B2.concat(cS),C2.concat(cS));
    quadC(V,D.concat(cW),A.concat(cW),A2.concat(cW),D2.concat(cW));
    quadC(V,D.concat(cS),C.concat(cS),C2.concat(cS),D2.concat(cS));
    quadC(V,A2.concat(cT),B2.concat(cT),C2.concat(cT),D2.concat(cT));
  }
  function li22j(a){ return 0.62+0.38*Math.max(0.12,Math.cos(a-2.4)); } // V22j: Licht-Faktor wie bei cone, fuer alle runden Formen dieser Runde
  function fr22j(s){ const x=Math.sin(s*12.9898)*43758.5453; return x-Math.floor(x); } // V22j: fester Zufall pro Stellung, damit nichts flackert
  function rodR(V,Q,ax,az,ay,bx,bz,by,r,c){ // V22j: runde Stange zwischen zwei Punkten, jede Flaeche mit eigenem Schatten
    const A=Q(ax,az,ay), B=Q(bx,bz,by);
    const dx=B[0]-A[0], dy=B[1]-A[1], dz=B[2]-A[2];
    const L=Math.hypot(dx,dy,dz)||1;
    const ux=dx/L, uy=dy/L, uz=dz/L;
    let px,py2,pz;
    if(Math.abs(uy)<0.99){ px=uz; py2=0; pz=-ux; } else { px=1; py2=0; pz=0; }
    const pl=Math.hypot(px,py2,pz)||1; px/=pl; py2/=pl; pz/=pl;
    const qx=uy*pz-uz*py2, qy=uz*px-ux*pz, qz=ux*py2-uy*px;
    const crn=[];
    for(let k=0;k<10;k++){ // V22m: sechs Seiten, V22z: acht, V22aa: zehn, auch Lauf und Raeder lesen sich rund
      const a=k/10*6.2832+0.4;
      crn.push([Math.cos(a)*px+Math.sin(a)*qx, Math.cos(a)*py2+Math.sin(a)*qy, Math.cos(a)*pz+Math.sin(a)*qz, a]);
    }
    const eA=crn.map(function(o){ return [A[0]+o[0]*r,A[1]+o[1]*r,A[2]+o[2]*r]; });
    const eB=crn.map(function(o){ return [B[0]+o[0]*r,B[1]+o[1]*r,B[2]+o[2]*r]; });
    for(let k=0;k<10;k++){
      const k2=(k+1)%10;
      const nx=(crn[k][0]+crn[k2][0])/2, nz=(crn[k][2]+crn[k2][2])/2;
      const cc=mulC(c,li22j(Math.atan2(nz,nx)));
      quadC(V,eA[k].concat(cc),eA[k2].concat(cc),eB[k2].concat(cc),eB[k].concat(cc));
    }
    const ccE=mulC(c,0.5);
    for(let k=0;k<10;k++){ const k2=(k+1)%10; // V22m: rundes End-Stueck als Faecher statt Platte
      tri(V,B[0],B[1],B[2],ccE[0],ccE[1],ccE[2], eB[k][0],eB[k][1],eB[k][2],ccE[0],ccE[1],ccE[2], eB[k2][0],eB[k2][1],eB[k2][2],ccE[0],ccE[1],ccE[2]);
    }
  }
  function helmK(V,Q,cx,cz,r,y0,h,c,style){ // V22l: Helm je Armee: Wehrmacht hoch mit Rand, Briten und Kanadier flach mit weitem Schirm, US mit schmalem Rand
    const N=14, NBand=6, a00=0.4; // V22m: der Helm als rundliche Kuppel statt Kant-Becher, V22z: zehn Seiten, V22aa: vierzehn Seiten und sechs Ring-Stufen, die Kuppel ist weich
    const hE=(style==='brit')?h*0.62:h; // V22l: der Brodie der West-Alliierten ist deutlich flacher
    let ring=[];
    for(let i=0;i<=N;i++){ const a=i/N*6.2832+a00; ring.push(Q(cx+Math.cos(a)*r,cz+Math.sin(a)*r,y0)); }
    for(let b2=1;b2<=NBand;b2++){
      const t=b2/NBand, rr=r*Math.sqrt(Math.max(0.001,1-t*t)), yy=y0+hE*(t*t*0.25+t*0.75);
      const nring=[];
      for(let i=0;i<=N;i++){ const a=i/N*6.2832+a00; nring.push(Q(cx+Math.cos(a)*rr,cz+Math.sin(a)*rr,yy)); }
      for(let i=0;i<N;i++){
        const a0=i/N*6.2832+a00, a1=(i+1)/N*6.2832+a00;
        const cc=mulC(c,Math.min(1.22,li22j((a0+a1)/2))); // V22ab: die Kuppel in gleichmaessigem Licht ohne Ring-Streifen
        quadC(V,ring[i].concat(cc),ring[i+1].concat(cc),nring[i+1].concat(cc),nring[i].concat(cc));
      }
      ring=nring;
    }
    if(style==='wm'){ // V22l: am Helm der Wehrmacht ein kleiner Kranz, der Rand steht ab
      for(let i=0;i<N;i++){
        const a0=i/N*6.2832+a00, a1=(i+1)/N*6.2832+a00;
        const cc=mulC(c,li22j((a0+a1)/2)*0.86);
        quadC(V,Q(cx+Math.cos(a0)*r*1.13,cz+Math.sin(a0)*r*1.13,y0+hE*0.28).concat(cc),Q(cx+Math.cos(a1)*r*1.13,cz+Math.sin(a1)*r*1.13,y0+hE*0.28).concat(cc),Q(cx+Math.cos(a1)*r,cz+Math.sin(a1)*r,y0).concat(cc),Q(cx+Math.cos(a0)*r,cz+Math.sin(a0)*r,y0).concat(cc));
      }
    } else if(style==='us'){ // V22l: der Helm der US-Truppen mit schmalem Rand
      for(let i=0;i<N;i++){
        const a0=i/N*6.2832+a00, a1=(i+1)/N*6.2832+a00;
        const cc=mulC(c,li22j((a0+a1)/2)*0.82);
        quadC(V,Q(cx+Math.cos(a0)*r*1.16,cz+Math.sin(a0)*r*1.16,y0+hE*0.1).concat(cc),Q(cx+Math.cos(a1)*r*1.16,cz+Math.sin(a1)*r*1.16,y0+hE*0.1).concat(cc),Q(cx+Math.cos(a1)*r,cz+Math.sin(a1)*r,y0+hE*0.1).concat(cc),Q(cx+Math.cos(a0)*r,cz+Math.sin(a0)*r,y0+hE*0.1).concat(cc));
      }
    } else { // V22l: am Helm der West-Alliierten der breite Schirm als flacher Kranz
      for(let i=0;i<N;i++){
        const a0=i/N*6.2832+a00, a1=(i+1)/N*6.2832+a00;
        const cc=mulC(c,li22j((a0+a1)/2)*0.8);
        quadC(V,Q(cx+Math.cos(a0)*r*1.45,cz+Math.sin(a0)*r*1.45,y0+hE*0.08).concat(cc),Q(cx+Math.cos(a1)*r*1.45,cz+Math.sin(a1)*r*1.45,y0+hE*0.08).concat(cc),Q(cx+Math.cos(a1)*r,cz+Math.sin(a1)*r,y0+hE*0.08).concat(cc),Q(cx+Math.cos(a0)*r,cz+Math.sin(a0)*r,y0+hE*0.08).concat(cc));
      }
    }
  }
  function bagTop(V,Q,cx,cz,w,d,y0,y1,c){ // V22j: gerundeter Deckel in zwei Stufen, der Sack liest sich als Kissen
    const l=[[0.86,0.5],[0.55,1.0]];
    let prev=[[cx-w/2,cz-d/2],[cx+w/2,cz-d/2],[cx+w/2,cz+d/2],[cx-w/2,cz+d/2]].map(function(p){ return Q(p[0],p[1],y0); });
    for(let b2=0;b2<l.length;b2++){
      const ins=l[b2][0], hf=l[b2][1], ny=y0+(y1-y0)*hf;
      const cur=[[cx-w/2*ins,cz-d/2*ins],[cx+w/2*ins,cz-d/2*ins],[cx+w/2*ins,cz+d/2*ins],[cx-w/2*ins,cz+d/2*ins]].map(function(p){ return Q(p[0],p[1],ny); });
      const fac=[1.12,0.62,0.9,0.74];
      for(let i=0;i<4;i++){
        const i2=(i+1)%4, f=fac[i]*(1+0.12*hf), f2=fac[i2]*(1+0.12*hf);
        quadC(V,prev[i].concat(mulC(c,f)),prev[i2].concat(mulC(c,f2)),cur[i2].concat(mulC(c,f2)),cur[i].concat(mulC(c,f)));
      }
      prev=cur;
    }
    const ccT=mulC(c,1.14);
    quadC(V,prev[0].concat(ccT),prev[1].concat(ccT),prev[2].concat(ccT),prev[3].concat(ccT));
  }
  function disc22j(V,wx,wz,y,rx,rz,c,seg,sd){ // V22j: Erdscheibe als lehmiger Faecher mit unregelmaessigem Rand
    for(let i=0;i<seg;i++){
      const a0=i/seg*6.2832+sd, a1=(i+1)/seg*6.2832+sd;
      const r0=1+(fr22j(sd+i*3.1)-0.5)*0.3, r1=1+(fr22j(sd+(i+1)*3.1)-0.5)*0.3;
      const cc=mulC(c,li22j((a0+a1)/2)*0.92+0.08);
      tri(V,wx,y,wz,cc[0],cc[1],cc[2], wx+Math.cos(a0)*rx*r0,y,wz+Math.sin(a0)*rz*r0,cc[0],cc[1],cc[2], wx+Math.cos(a1)*rx*r1,y,wz+Math.sin(a1)*rz*r1,cc[0],cc[1],cc[2]);
    }
  }
  function torsoK(V,Q,ax,az,ay,bx,bz,by,r0,r1,c){ // V22k: geformter Koerper zwischen zwei Punkten, der Radius laeuft von r0 auf r1, beide Enden rund
    const A=Q(ax,az,ay), B=Q(bx,bz,by);
    const dx=B[0]-A[0], dy=B[1]-A[1], dz=B[2]-A[2];
    const L=Math.hypot(dx,dy,dz)||1;
    const ux=dx/L, uy=dy/L, uz=dz/L;
    let px,py2,pz;
    if(Math.abs(uy)<0.99){ px=uz; py2=0; pz=-ux; } else { px=1; py2=0; pz=0; }
    const pl=Math.hypot(px,py2,pz)||1; px/=pl; py2/=pl; pz/=pl;
    const qx=uy*pz-uz*py2, qy=uz*px-ux*pz, qz=ux*py2-uy*px;
    const N=14, NB=4, a00=0.4; // V22m: acht Radial-Segmente, V22z: zehn, V22aa: vierzehn Segmente und vier Rundungs-Stufen, der Koerper liest sich weich
    const rad=[];
    for(let bK=0;bK<=NB;bK++){ rad.push(r0+(r1-r0)*(0.5-0.5*Math.cos(3.1416*bK/NB))); } // V22ab: sanfte Kosinus-Kurve statt harter Stufen, der Koerper ist glatt ohne Wellen
    let ring0=null, ring=null;
    for(let b2=0;b2<=NB;b2++){
      const t=b2/NB;
      const nring=[];
      for(let i=0;i<=N;i++){
        const a=i/N*6.2832+a00;
        nring.push([A[0]+dx*t+(Math.cos(a)*px+Math.sin(a)*qx)*rad[b2], A[1]+dy*t+(Math.cos(a)*py2+Math.sin(a)*qy)*rad[b2], A[2]+dz*t+(Math.cos(a)*pz+Math.sin(a)*qz)*rad[b2]]);
      }
      if(!ring0) ring0=nring;
      if(ring){
        for(let i=0;i<N;i++){
          const a0=i/N*6.2832+a00, a1=(i+1)/N*6.2832+a00;
          const cc=mulC(c,li22j((a0+a1)/2)); // V22ab: gleichmaessiges Licht ohne Quer-Streifen
          quadC(V,ring[i].concat(cc),ring[i+1].concat(cc),nring[i+1].concat(cc),nring[i].concat(cc));
        }
      }
      ring=nring;
    }
    const cA2=mulC(c,0.58), cB2=mulC(c,0.95);
    for(let i=0;i<N;i++){
      const i2=(i+1)%N;
      tri(V,A[0],A[1],A[2],cA2[0],cA2[1],cA2[2], ring0[i][0],ring0[i][1],ring0[i][2],cA2[0],cA2[1],cA2[2], ring0[i2][0],ring0[i2][1],ring0[i2][2],cA2[0],cA2[1],cA2[2]);
      tri(V,B[0],B[1],B[2],cB2[0],cB2[1],cB2[2], ring[i2][0],ring[i2][1],ring[i2][2],cB2[0],cB2[1],cB2[2], ring[i][0],ring[i][1],ring[i][2],cB2[0],cB2[1],cB2[2]);
    }
  }
  function walkPh22q(sq){ // V22v: der Schritt-Takt mit acht fliessenden Takt-Bildern je Schritt (Aufsatz, Abrollen, Stuetz, Abdruck und drei Schwung-Bilder), fuenf Takt-Wechsel je Sekunde, stehende Truppen ohne Takt
    return sq.path?(Math.floor(S.time*5)%8):0;
  }
  function kugel22u(V,Q,x,z,y,r,c){ // V22u: das Kugel-Gelenk wie bei der Holzpuppe, rund und sichtbar an Schultern, Ellbogen und Knien
    torsoK(V,Q,x,z,y-0.32,x,z,y+0.32,r,r,c);
  }
  // V22aq: die Panzer sind raus, ihre gemalten Tafeln und Baukasten-Koerper sind geloescht
  function jeepBody(V,sq){ // V22al: der Willys Jeep im Echtmass wie im 3D-Betrachter: 3,36 m lang (47 Welt-Einheiten) und 1,58 m breit, offen mit Windschutzscheibe und Ersatzrad
    const cr=Math.cos(sq.face), sr=Math.sin(sq.face);
    const Q=function(lx,lz,y){ return [sq.x+lx*cr-lz*sr, y, sq.y+lx*sr+lz*cr]; };
    const gy=meshH(sq.x,sq.y);
    const pal=squadPal(S,sq);
    const hull=hx(pal.cloth), hull2=hx(pal.cloth2), rad=hx('#2b2a24');
    kugel22u(V,Q,14,11.5,gy+5.3,5.3,rad); kugel22u(V,Q,14,-11.5,gy+5.3,5.3,rad); // V22al: die vier Räder vorn, 0,75 m im Durchmesser
    kugel22u(V,Q,-13,11.5,gy+5.3,5.3,rad); kugel22u(V,Q,-13,-11.5,gy+5.3,5.3,rad); // V22al: die vier Räder hinten
    futDraw22az(V,sq.x,sq.y,sq.face,gy+2.5,futStand22az(),[futMod22az().tpl],0,-6.5,3.5,0,pal); // V22az: der Fahrer ist ein Betrachter-Soldat, der Wagenkasten verdeckt seine Beine
    boxR(V,Q,10,0,15,15,gy+4.5,gy+12,hull); // die flache Motorhaube vorn
    boxR(V,Q,-9,0,28,19,gy+2.5,gy+12,hull2); // der offene Wagenkasten mit den Sitzen
    boxR(V,Q,5.5,0,1.2,16,gy+12,gy+18.5,hx('#4a3f2e')); // der Holzrahmen der Windschutzscheibe
    boxR(V,Q,7.2,0,0.8,14,gy+12.5,gy+17.5,hx('#9fb3b8')); // die getönte Glasscheibe darin
    kugel22u(V,Q,-21.5,0,gy+8,4.6,rad); // das Ersatzrad am Heck, halb versenkt in der Kuhle
    boxR(V,Q,-19,0,4,17,gy+11,gy+13,hull2); // der kleine Kasten hinten für den Kraftstoff
  }
  function carBody(V,sq){ // V22al: der Spähwagen im Echtmass nach dem M8 Greyhound: 5,0 m lang (70 Welt-Einheiten), 2,5 m breit, sechs Räder und ein kleiner Drehturm
    const cr=Math.cos(sq.face), sr=Math.sin(sq.face);
    const Q=function(lx,lz,y){ return [sq.x+lx*cr-lz*sr, y, sq.y+lx*sr+lz*cr]; };
    const gy=meshH(sq.x,sq.y);
    const pal=squadPal(S,sq);
    const hull=hx(pal.cloth), hull2=hx(pal.cloth2), rad=hx('#2b2a24'), gun=hx('#3f4348');
    kugel22u(V,Q,24,17.5,gy+6.3,6.3,rad); kugel22u(V,Q,24,-17.5,gy+6.3,6.3,rad); // V22al: die vordere Achse mit grossen Rädern
    kugel22u(V,Q,0,17.5,gy+6.3,6.3,rad); kugel22u(V,Q,0,-17.5,gy+6.3,6.3,rad); // V22al: die mittlere Achse
    kugel22u(V,Q,-24,17.5,gy+6.3,6.3,rad); kugel22u(V,Q,-24,-17.5,gy+6.3,6.3,rad); // V22al: die hintere Achse
    boxR(V,Q,0,0,68,30,gy+5,gy+16,hull); // die Wanne über den offenen Achsen, beim Greyhound laufen die Räder unter dem Korpus
    boxR(V,Q,28,0,10,28,gy+16,gy+18,hull2); // die Fahrer-Kanzel vorn mit der schrägen Front
    boxR(V,Q,34.5,0,2,24,gy+18,gy+24,hx('#9fb3b8')); // die Panzerglasscheibe des Fahrers
    torsoK(V,Q,2,0,gy+16,2,0,gy+25,7.4,6.2,hull2); // der kleine Drehturm hinter der Kanzel
    rodR(V,Q,8,0,gy+20,42,0,gy+22,1.1,gun); // das schlanke 37-mm-Rohr, halb so lang wie eine Panzerkanone
    kugel22u(V,Q,2,0,gy+25,1.7,hull2); // die Beobachtungs-Warze oben auf dem Turm
    boxR(V,Q,-30,0,8,28,gy+16,gy+17.5,hull2); // der Kofferraum-Deckel hinten
  }
const PANZ22av=[[0,"o",-112,-285,40,-112,305,40,113,305,40,-112,-285,40,113,305,40,113,-285,40,-112,-285,130,113,-285,130,113,305,130,-112,-285,130,113,305,130,-112,305,130,-112,-285,40,113,-285,40,113,-285,130,-112,-285,40,113,-285,130,-112,-285,130,113,305,40,-112,305,40,-112,305,130,113,305,40,-112,305,130,113,305,130,-112,-285,40,-112,-285,130,-112,305,130,-112,-285,40,-112,305,130,-112,305,40,113,-285,40,113,305,40,113,305,130,113,-285,40,113,305,130,113,-285,130],[1,"o",-112,211,151,-112,313,42,113,313,42,-112,211,151,113,313,42,113,211,151,-112,223,162,113,223,162,113,325,53,-112,223,162,113,325,53,-112,325,53,-112,211,151,113,211,151,113,223,162,-112,211,151,113,223,162,-112,223,162,113,313,42,-112,313,42,-112,325,53,113,313,42,-112,325,53,113,325,53,-112,211,151,-112,223,162,-112,325,53,-112,211,151,-112,325,53,-112,313,42,113,211,151,113,313,42,113,325,53,113,211,151,113,325,53,113,223,162],[2,"o",-112,283,43,-112,318,43,113,318,43,-112,283,43,113,318,43,113,283,43,-112,283,78,113,283,78,113,318,78,-112,283,78,113,318,78,-112,318,78,-112,283,43,113,283,43,113,283,78,-112,283,43,113,283,78,-112,283,78,113,318,43,-112,318,43,-112,318,78,113,318,43,-112,318,78,113,318,78,-112,283,43,-112,283,78,-112,318,78,-112,283,43,-112,318,78,-112,318,43,113,283,43,113,318,43,113,318,78,113,283,43,113,318,78,113,283,78],[3,"o",-112,-309,53,-112,-226,86,113,-226,86,-112,-309,53,113,-226,86,113,-309,53,-112,-330,104,113,-330,104,113,-247,137,-112,-330,104,113,-247,137,-112,-247,137,-112,-309,53,113,-309,53,113,-330,104,-112,-309,53,113,-330,104,-112,-330,104,113,-226,86,-112,-226,86,-112,-247,137,113,-226,86,-112,-247,137,113,-247,137,-112,-309,53,-112,-330,104,-112,-247,137,-112,-309,53,-112,-247,137,-112,-226,86,113,-309,53,113,-226,86,113,-247,137,113,-309,53,113,-247,137,113,-330,104],[4,"d",-105,-275,130,-105,-102,130,105,-102,130,-105,-275,130,105,-102,130,105,-275,130,-105,-275,144,105,-275,144,105,-102,144,-105,-275,144,105,-102,144,-105,-102,144,-105,-275,130,105,-275,130,105,-275,144,-105,-275,130,105,-275,144,-105,-275,144,105,-102,130,-105,-102,130,-105,-102,144,105,-102,130,-105,-102,144,105,-102,144,-105,-275,130,-105,-275,144,-105,-102,144,-105,-275,130,-105,-102,144,-105,-102,130,105,-275,130,105,-102,130,105,-102,144,105,-275,130,105,-102,144,105,-275,144],[5,"k",-45,-145,143,-45,-103,143,45,-103,143,-45,-145,143,45,-103,143,45,-145,143,-45,-145,147,45,-145,147,45,-103,147,-45,-145,147,45,-103,147,-45,-103,147,-45,-145,143,45,-145,143,45,-145,147,-45,-145,143,45,-145,147,-45,-145,147,45,-103,143,-45,-103,143,-45,-103,147,45,-103,143,-45,-103,147,45,-103,147,-45,-145,143,-45,-145,147,-45,-103,147,-45,-145,143,-45,-103,147,-45,-103,143,45,-145,143,45,-103,143,45,-103,147,45,-145,143,45,-103,147,45,-145,147],[6,"k",-45,-213,143,-45,-171,143,45,-171,143,-45,-213,143,45,-171,143,45,-213,143,-45,-213,147,45,-213,147,45,-171,147,-45,-213,147,45,-171,147,-45,-171,147,-45,-213,143,45,-213,143,45,-213,147,-45,-213,143,45,-213,147,-45,-213,147,45,-171,143,-45,-171,143,-45,-171,147,45,-171,143,-45,-171,147,45,-171,147,-45,-213,143,-45,-213,147,-45,-171,147,-45,-213,143,-45,-171,147,-45,-171,143,45,-213,143,45,-171,143,45,-171,147,45,-213,143,45,-171,147,45,-213,147],[7,"k",-45,-259,143,-45,-217,143,45,-217,143,-45,-259,143,45,-217,143,45,-259,143,-45,-259,147,45,-259,147,45,-217,147,-45,-259,147,45,-217,147,-45,-217,147,-45,-259,143,45,-259,143,45,-259,147,-45,-259,143,45,-259,147,-45,-259,147,45,-217,143,-45,-217,143,-45,-217,147,45,-217,143,-45,-217,147,45,-217,147,-45,-259,143,-45,-259,147,-45,-217,147,-45,-259,143,-45,-217,147,-45,-217,143,45,-259,143,45,-217,143,45,-217,147,45,-259,143,45,-217,147,45,-259,147],[8,"k",-153,-260,108,-103,-260,108,-103,-282,103,-153,-260,108,-103,-282,103,-153,-282,103,-153,-260,95,-153,-276,91,-103,-276,91,-153,-260,95,-103,-276,91,-103,-260,95,-153,-260,108,-153,-282,103,-153,-276,91,-153,-260,108,-153,-276,91,-153,-260,95,-103,-260,108,-103,-260,95,-103,-276,91,-103,-260,108,-103,-276,91,-103,-282,103,-153,-260,108,-103,-260,108,-103,-260,95,-153,-260,108,-103,-260,95,-153,-260,95,-153,-282,103,-103,-276,91,-103,-282,103,-153,-282,103,-153,-276,91,-103,-276,91,-153,-282,103,-103,-282,103,-103,-299,89,-153,-282,103,-103,-299,89,-153,-299,89,-153,-276,91,-153,-289,81,-103,-289,81,-153,-276,91,-103,-289,81,-103,-276,91,-153,-282,103,-153,-299,89,-153,-289,81,-153,-282,103,-153,-289,81,-153,-276,91,-103,-282,103,-103,-276,91,-103,-289,81,-103,-282,103,-103,-289,81,-103,-299,89,-153,-282,103,-103,-282,103,-103,-276,91,-153,-282,103,-103,-276,91,-153,-276,91,-153,-299,89,-103,-289,81,-103,-299,89,-153,-299,89,-153,-289,81,-103,-289,81,-153,-299,89,-103,-299,89,-103,-309,69,-153,-299,89,-103,-309,69,-153,-309,69,-153,-289,81,-153,-296,66,-103,-296,66,-153,-289,81,-103,-296,66,-103,-289,81,-153,-299,89,-153,-309,69,-153,-296,66,-153,-299,89,-153,-296,66,-153,-289,81,-103,-299,89,-103,-289,81,-103,-296,66,-103,-299,89,-103,-296,66,-103,-309,69,-153,-299,89,-103,-299,89,-103,-289,81,-153,-299,89,-103,-289,81,-153,-289,81,-153,-309,69,-103,-296,66,-103,-309,69,-153,-309,69,-153,-296,66,-103,-296,66,-153,-309,69,-103,-309,69,-103,-309,47,-153,-309,69,-103,-309,47,-153,-309,47,-153,-296,66,-153,-296,50,-103,-296,50,-153,-296,66,-103,-296,50,-103,-296,66,-153,-309,69,-153,-309,47,-153,-296,50,-153,-309,69,-153,-296,50,-153,-296,66,-103,-309,69,-103,-296,66,-103,-296,50,-103,-309,69,-103,-296,50,-103,-309,47,-153,-309,69,-103,-309,69,-103,-296,66,-153,-309,69,-103,-296,66,-153,-296,66,-153,-309,47,-103,-296,50,-103,-309,47,-153,-309,47,-153,-296,50,-103,-296,50,-153,-309,47,-103,-309,47,-103,-299,27,-153,-309,47,-103,-299,27,-153,-299,27,-153,-296,50,-153,-289,35,-103,-289,35,-153,-296,50,-103,-289,35,-103,-296,50,-153,-309,47,-153,-299,27,-153,-289,35,-153,-309,47,-153,-289,35,-153,-296,50,-103,-309,47,-103,-296,50,-103,-289,35,-103,-309,47,-103,-289,35,-103,-299,27,-153,-309,47,-103,-309,47,-103,-296,50,-153,-309,47,-103,-296,50,-153,-296,50,-153,-299,27,-103,-289,35,-103,-299,27,-153,-299,27,-153,-289,35,-103,-289,35,-153,-299,27,-103,-299,27,-103,-282,13,-153,-299,27,-103,-282,13,-153,-282,13,-153,-289,35,-153,-276,25,-103,-276,25,-153,-289,35,-103,-276,25,-103,-289,35,-153,-299,27,-153,-282,13,-153,-276,25,-153,-299,27,-153,-276,25,-153,-289,35,-103,-299,27,-103,-289,35,-103,-276,25,-103,-299,27,-103,-276,25,-103,-282,13,-153,-299,27,-103,-299,27,-103,-289,35,-153,-299,27,-103,-289,35,-153,-289,35,-153,-282,13,-103,-276,25,-103,-282,13,-153,-282,13,-153,-276,25,-103,-276,25,-153,-282,13,-103,-282,13,-103,-260,8,-153,-282,13,-103,-260,8,-153,-260,8,-153,-276,25,-153,-260,21,-103,-260,21,-153,-276,25,-103,-260,21,-103,-276,25,-153,-282,13,-153,-260,8,-153,-260,21,-153,-282,13,-153,-260,21,-153,-276,25,-103,-282,13,-103,-276,25,-103,-260,21,-103,-282,13,-103,-260,21,-103,-260,8,-153,-282,13,-103,-282,13,-103,-276,25,-153,-282,13,-103,-276,25,-153,-276,25,-153,-260,8,-103,-260,21,-103,-260,8,-153,-260,8,-153,-260,21,-103,-260,21,-153,-260,8,-103,-260,8,-103,-137,8,-153,-260,8,-103,-137,8,-153,-137,8,-153,-260,21,-153,-137,21,-103,-137,21,-153,-260,21,-103,-137,21,-103,-260,21,-153,-260,8,-153,-137,8,-153,-137,21,-153,-260,8,-153,-137,21,-153,-260,21,-103,-260,8,-103,-260,21,-103,-137,21,-103,-260,8,-103,-137,21,-103,-137,8,-153,-260,8,-103,-260,8,-103,-260,21,-153,-260,8,-103,-260,21,-153,-260,21,-153,-137,8,-103,-137,21,-103,-137,8,-153,-137,8,-153,-137,21,-103,-137,21,-153,-137,8,-103,-137,8,-103,0,8,-153,-137,8,-103,0,8,-153,0,8,-153,-137,21,-153,0,21,-103,0,21,-153,-137,21,-103,0,21,-103,-137,21,-153,-137,8,-153,0,8,-153,0,21,-153,-137,8,-153,0,21,-153,-137,21,-103,-137,8,-103,-137,21,-103,0,21,-103,-137,8,-103,0,21,-103,0,8,-153,-137,8,-103,-137,8,-103,-137,21,-153,-137,8,-103,-137,21,-153,-137,21,-153,0,8,-103,0,21,-103,0,8,-153,0,8,-153,0,21,-103,0,21,-153,0,8,-103,0,8,-103,137,8,-153,0,8,-103,137,8,-153,137,8,-153,0,21,-153,137,21,-103,137,21,-153,0,21,-103,137,21,-103,0,21,-153,0,8,-153,137,8,-153,137,21,-153,0,8,-153,137,21,-153,0,21,-103,0,8,-103,0,21,-103,137,21,-103,0,8,-103,137,21,-103,137,8,-153,0,8,-103,0,8,-103,0,21,-153,0,8,-103,0,21,-153,0,21,-153,137,8,-103,137,21,-103,137,8,-153,137,8,-153,137,21,-103,137,21,-153,137,8,-103,137,8,-103,260,8,-153,137,8,-103,260,8,-153,260,8,-153,137,21,-153,260,21,-103,260,21,-153,137,21,-103,260,21,-103,137,21,-153,137,8,-153,260,8,-153,260,21,-153,137,8,-153,260,21,-153,137,21,-103,137,8,-103,137,21,-103,260,21,-103,137,8,-103,260,21,-103,260,8,-153,137,8,-103,137,8,-103,137,21,-153,137,8,-103,137,21,-153,137,21,-153,260,8,-103,260,21,-103,260,8,-153,260,8,-153,260,21,-103,260,21,-153,260,8,-103,260,8,-103,282,13,-153,260,8,-103,282,13,-153,282,13,-153,260,21,-153,276,25,-103,276,25,-153,260,21,-103,276,25,-103,260,21,-153,260,8,-153,282,13,-153,276,25,-153,260,8,-153,276,25,-153,260,21,-103,260,8,-103,260,21,-103,276,25,-103,260,8,-103,276,25,-103,282,13,-153,260,8,-103,260,8,-103,260,21,-153,260,8,-103,260,21,-153,260,21,-153,282,13,-103,276,25,-103,282,13,-153,282,13,-153,276,25,-103,276,25,-153,282,13,-103,282,13,-103,299,27,-153,282,13,-103,299,27,-153,299,27,-153,276,25,-153,289,35,-103,289,35,-153,276,25,-103,289,35,-103,276,25,-153,282,13,-153,299,27,-153,289,35,-153,282,13,-153,289,35,-153,276,25,-103,282,13,-103,276,25,-103,289,35,-103,282,13,-103,289,35,-103,299,27,-153,282,13,-103,282,13,-103,276,25,-153,282,13,-103,276,25,-153,276,25,-153,299,27,-103,289,35,-103,299,27,-153,299,27,-153,289,35,-103,289,35,-153,299,27,-103,299,27,-103,309,47,-153,299,27,-103,309,47,-153,309,47,-153,289,35,-153,296,50,-103,296,50,-153,289,35,-103,296,50,-103,289,35,-153,299,27,-153,309,47,-153,296,50,-153,299,27,-153,296,50,-153,289,35,-103,299,27,-103,289,35,-103,296,50,-103,299,27,-103,296,50,-103,309,47,-153,299,27,-103,299,27,-103,289,35,-153,299,27,-103,289,35,-153,289,35,-153,309,47,-103,296,50,-103,309,47,-153,309,47,-153,296,50,-103,296,50,-153,309,47,-103,309,47,-103,309,69,-153,309,47,-103,309,69,-153,309,69,-153,296,50,-153,296,66,-103,296,66,-153,296,50,-103,296,66,-103,296,50,-153,309,47,-153,309,69,-153,296,66,-153,309,47,-153,296,66,-153,296,50,-103,309,47,-103,296,50,-103,296,66,-103,309,47,-103,296,66,-103,309,69,-153,309,47,-103,309,47,-103,296,50,-153,309,47,-103,296,50,-153,296,50,-153,309,69,-103,296,66,-103,309,69,-153,309,69,-153,296,66,-103,296,66,-153,309,69,-103,309,69,-103,299,89,-153,309,69,-103,299,89,-153,299,89,-153,296,66,-153,289,81,-103,289,81,-153,296,66,-103,289,81,-103,296,66,-153,309,69,-153,299,89,-153,289,81,-153,309,69,-153,289,81,-153,296,66,-103,309,69,-103,296,66,-103,289,81,-103,309,69,-103,289,81,-103,299,89,-153,309,69,-103,309,69,-103,296,66,-153,309,69,-103,296,66,-153,296,66,-153,299,89,-103,289,81,-103,299,89,-153,299,89,-153,289,81,-103,289,81,-153,299,89,-103,299,89,-103,282,103,-153,299,89,-103,282,103,-153,282,103,-153,289,81,-153,276,91,-103,276,91,-153,289,81,-103,276,91,-103,289,81,-153,299,89,-153,282,103,-153,276,91,-153,299,89,-153,276,91,-153,289,81,-103,299,89,-103,289,81,-103,276,91,-103,299,89,-103,276,91,-103,282,103,-153,299,89,-103,299,89,-103,289,81,-153,299,89,-103,289,81,-153,289,81,-153,282,103,-103,276,91,-103,282,103,-153,282,103,-153,276,91,-103,276,91,-153,282,103,-103,282,103,-103,260,108,-153,282,103,-103,260,108,-153,260,108,-153,276,91,-153,260,95,-103,260,95,-153,276,91,-103,260,95,-103,276,91,-153,282,103,-153,260,108,-153,260,95,-153,282,103,-153,260,95,-153,276,91,-103,282,103,-103,276,91,-103,260,95,-103,282,103,-103,260,95,-103,260,108,-153,282,103,-103,282,103,-103,276,91,-153,282,103,-103,276,91,-153,276,91,-153,260,108,-103,260,95,-103,260,108,-153,260,108,-153,260,95,-103,260,95,-153,260,108,-103,260,108,-103,137,108,-153,260,108,-103,137,108,-153,137,108,-153,260,95,-153,137,95,-103,137,95,-153,260,95,-103,137,95,-103,260,95,-153,260,108,-153,137,108,-153,137,95,-153,260,108,-153,137,95,-153,260,95,-103,260,108,-103,260,95,-103,137,95,-103,260,108,-103,137,95,-103,137,108,-153,260,108,-103,260,108,-103,260,95,-153,260,108,-103,260,95,-153,260,95,-153,137,108,-103,137,95,-103,137,108,-153,137,108,-153,137,95,-103,137,95,-153,137,108,-103,137,108,-103,0,108,-153,137,108,-103,0,108,-153,0,108,-153,137,95,-153,0,95,-103,0,95,-153,137,95,-103,0,95,-103,137,95,-153,137,108,-153,0,108,-153,0,95,-153,137,108,-153,0,95,-153,137,95,-103,137,108,-103,137,95,-103,0,95,-103,137,108,-103,0,95,-103,0,108,-153,137,108,-103,137,108,-103,137,95,-153,137,108,-103,137,95,-153,137,95,-153,0,108,-103,0,95,-103,0,108,-153,0,108,-153,0,95,-103,0,95,-153,0,108,-103,0,108,-103,-137,108,-153,0,108,-103,-137,108,-153,-137,108,-153,0,95,-153,-137,95,-103,-137,95,-153,0,95,-103,-137,95,-103,0,95,-153,0,108,-153,-137,108,-153,-137,95,-153,0,108,-153,-137,95,-153,0,95,-103,0,108,-103,0,95,-103,-137,95,-103,0,108,-103,-137,95,-103,-137,108,-153,0,108,-103,0,108,-103,0,95,-153,0,108,-103,0,95,-153,0,95,-153,-137,108,-103,-137,95,-103,-137,108,-153,-137,108,-153,-137,95,-103,-137,95,-153,-137,108,-103,-137,108,-103,-260,108,-153,-137,108,-103,-260,108,-153,-260,108,-153,-137,95,-153,-260,95,-103,-260,95,-153,-137,95,-103,-260,95,-103,-137,95,-153,-137,108,-153,-260,108,-153,-260,95,-153,-137,108,-153,-260,95,-153,-137,95,-103,-137,108,-103,-137,95,-103,-260,95,-103,-137,108,-103,-260,95,-103,-260,108,-153,-137,108,-103,-137,108,-103,-137,95,-153,-137,108,-103,-137,95,-153,-137,95,-153,-260,108,-103,-260,95,-103,-260,108,-153,-260,108,-153,-260,95,-103,-260,95],[9,"o",-160,-305,113,-160,335,113,-96,335,113,-160,-305,113,-96,335,113,-96,-305,113,-160,-305,120,-96,-305,120,-96,335,120,-160,-305,120,-96,335,120,-160,335,120,-160,-305,113,-96,-305,113,-96,-305,120,-160,-305,113,-96,-305,120,-160,-305,120,-96,335,113,-160,335,113,-160,335,120,-96,335,113,-160,335,120,-96,335,120,-160,-305,113,-160,-305,120,-160,335,120,-160,-305,113,-160,335,120,-160,335,113,-96,-305,113,-96,335,113,-96,335,120,-96,-305,113,-96,335,120,-96,-305,120],[10,"g",-148,-168,45,-108,-170,54,-108,-168,45,-148,-168,45,-148,-170,54,-108,-170,54,-148,-210,42,-148,-168,45,-148,-170,54,-108,-210,42,-108,-170,54,-108,-168,45,-148,-170,54,-108,-174,64,-108,-170,54,-148,-170,54,-148,-174,64,-108,-174,64,-148,-210,42,-148,-170,54,-148,-174,64,-108,-210,42,-108,-174,64,-108,-170,54,-148,-174,64,-108,-180,72,-108,-174,64,-148,-174,64,-148,-180,72,-108,-180,72,-148,-210,42,-148,-174,64,-148,-180,72,-108,-210,42,-108,-180,72,-108,-174,64,-148,-180,72,-108,-188,78,-108,-180,72,-148,-180,72,-148,-188,78,-108,-188,78,-148,-210,42,-148,-180,72,-148,-188,78,-108,-210,42,-108,-188,78,-108,-180,72,-148,-188,78,-108,-198,82,-108,-188,78,-148,-188,78,-148,-198,82,-108,-198,82,-148,-210,42,-148,-188,78,-148,-198,82,-108,-210,42,-108,-198,82,-108,-188,78,-148,-198,82,-108,-207,84,-108,-198,82,-148,-198,82,-148,-207,84,-108,-207,84,-148,-210,42,-148,-198,82,-148,-207,84,-108,-210,42,-108,-207,84,-108,-198,82,-148,-207,84,-108,-218,83,-108,-207,84,-148,-207,84,-148,-218,83,-108,-218,83,-148,-210,42,-148,-207,84,-148,-218,83,-108,-210,42,-108,-218,83,-108,-207,84,-148,-218,83,-108,-227,80,-108,-218,83,-148,-218,83,-148,-227,80,-108,-227,80,-148,-210,42,-148,-218,83,-148,-227,80,-108,-210,42,-108,-227,80,-108,-218,83,-148,-227,80,-108,-236,75,-108,-227,80,-148,-227,80,-148,-236,75,-108,-236,75,-148,-210,42,-148,-227,80,-148,-236,75,-108,-210,42,-108,-236,75,-108,-227,80,-148,-236,75,-108,-243,68,-108,-236,75,-148,-236,75,-148,-243,68,-108,-243,68,-148,-210,42,-148,-236,75,-148,-243,68,-108,-210,42,-108,-243,68,-108,-236,75,-148,-243,68,-108,-248,59,-108,-243,68,-148,-243,68,-148,-248,59,-108,-248,59,-148,-210,42,-148,-243,68,-148,-248,59,-108,-210,42,-108,-248,59,-108,-243,68,-148,-248,59,-108,-251,50,-108,-248,59,-148,-248,59,-148,-251,50,-108,-251,50,-148,-210,42,-148,-248,59,-148,-251,50,-108,-210,42,-108,-251,50,-108,-248,59,-148,-251,50,-108,-252,39,-108,-251,50,-148,-251,50,-148,-252,39,-108,-252,39,-148,-210,42,-148,-251,50,-148,-252,39,-108,-210,42,-108,-252,39,-108,-251,50,-148,-252,39,-108,-250,30,-108,-252,39,-148,-252,39,-148,-250,30,-108,-250,30,-148,-210,42,-148,-252,39,-148,-250,30,-108,-210,42,-108,-250,30,-108,-252,39,-148,-250,30,-108,-246,20,-108,-250,30,-148,-250,30,-148,-246,20,-108,-246,20,-148,-210,42,-148,-250,30,-148,-246,20,-108,-210,42,-108,-246,20,-108,-250,30,-148,-246,20,-108,-240,12,-108,-246,20,-148,-246,20,-148,-240,12,-108,-240,12,-148,-210,42,-148,-246,20,-148,-240,12,-108,-210,42,-108,-240,12,-108,-246,20,-148,-240,12,-108,-232,6,-108,-240,12,-148,-240,12,-148,-232,6,-108,-232,6,-148,-210,42,-148,-240,12,-148,-232,6,-108,-210,42,-108,-232,6,-108,-240,12,-148,-232,6,-108,-222,2,-108,-232,6,-148,-232,6,-148,-222,2,-108,-222,2,-148,-210,42,-148,-232,6,-148,-222,2,-108,-210,42,-108,-222,2,-108,-232,6,-148,-222,2,-108,-213,0,-108,-222,2,-148,-222,2,-148,-213,0,-108,-213,0,-148,-210,42,-148,-222,2,-148,-213,0,-108,-210,42,-108,-213,0,-108,-222,2,-148,-213,0,-108,-202,1,-108,-213,0,-148,-213,0,-148,-202,1,-108,-202,1,-148,-210,42,-148,-213,0,-148,-202,1,-108,-210,42,-108,-202,1,-108,-213,0,-148,-202,1,-108,-193,4,-108,-202,1,-148,-202,1,-148,-193,4,-108,-193,4,-148,-210,42,-148,-202,1,-148,-193,4,-108,-210,42,-108,-193,4,-108,-202,1,-148,-193,4,-108,-184,9,-108,-193,4,-148,-193,4,-148,-184,9,-108,-184,9,-148,-210,42,-148,-193,4,-148,-184,9,-108,-210,42,-108,-184,9,-108,-193,4,-148,-184,9,-108,-177,16,-108,-184,9,-148,-184,9,-148,-177,16,-108,-177,16,-148,-210,42,-148,-184,9,-148,-177,16,-108,-210,42,-108,-177,16,-108,-184,9,-148,-177,16,-108,-172,25,-108,-177,16,-148,-177,16,-148,-172,25,-108,-172,25,-148,-210,42,-148,-177,16,-148,-172,25,-108,-210,42,-108,-172,25,-108,-177,16,-148,-172,25,-108,-169,34,-108,-172,25,-148,-172,25,-148,-169,34,-108,-169,34,-148,-210,42,-148,-172,25,-148,-169,34,-108,-210,42,-108,-169,34,-108,-172,25,-148,-169,34,-108,-168,45,-108,-169,34,-148,-169,34,-148,-168,45,-108,-168,45,-148,-210,42,-148,-169,34,-148,-168,45,-108,-210,42,-108,-168,45,-108,-169,34],[11,"s",-151,-190,44,-105,-192,51,-105,-190,44,-151,-190,44,-151,-192,51,-105,-192,51,-151,-210,42,-151,-190,44,-151,-192,51,-105,-210,42,-105,-192,51,-105,-190,44,-151,-192,51,-105,-197,57,-105,-192,51,-151,-192,51,-151,-197,57,-105,-197,57,-151,-210,42,-151,-192,51,-151,-197,57,-105,-210,42,-105,-197,57,-105,-192,51,-151,-197,57,-105,-204,61,-105,-197,57,-151,-197,57,-151,-204,61,-105,-204,61,-151,-210,42,-151,-197,57,-151,-204,61,-105,-210,42,-105,-204,61,-105,-197,57,-151,-204,61,-105,-212,62,-105,-204,61,-151,-204,61,-151,-212,62,-105,-212,62,-151,-210,42,-151,-204,61,-151,-212,62,-105,-210,42,-105,-212,62,-105,-204,61,-151,-212,62,-105,-219,60,-105,-212,62,-151,-212,62,-151,-219,60,-105,-219,60,-151,-210,42,-151,-212,62,-151,-219,60,-105,-210,42,-105,-219,60,-105,-212,62,-151,-219,60,-105,-225,55,-105,-219,60,-151,-219,60,-151,-225,55,-105,-225,55,-151,-210,42,-151,-219,60,-151,-225,55,-105,-210,42,-105,-225,55,-105,-219,60,-151,-225,55,-105,-229,48,-105,-225,55,-151,-225,55,-151,-229,48,-105,-229,48,-151,-210,42,-151,-225,55,-151,-229,48,-105,-210,42,-105,-229,48,-105,-225,55,-151,-229,48,-105,-230,40,-105,-229,48,-151,-229,48,-151,-230,40,-105,-230,40,-151,-210,42,-151,-229,48,-151,-230,40,-105,-210,42,-105,-230,40,-105,-229,48,-151,-230,40,-105,-228,33,-105,-230,40,-151,-230,40,-151,-228,33,-105,-228,33,-151,-210,42,-151,-230,40,-151,-228,33,-105,-210,42,-105,-228,33,-105,-230,40,-151,-228,33,-105,-223,27,-105,-228,33,-151,-228,33,-151,-223,27,-105,-223,27,-151,-210,42,-151,-228,33,-151,-223,27,-105,-210,42,-105,-223,27,-105,-228,33,-151,-223,27,-105,-216,23,-105,-223,27,-151,-223,27,-151,-216,23,-105,-216,23,-151,-210,42,-151,-223,27,-151,-216,23,-105,-210,42,-105,-216,23,-105,-223,27,-151,-216,23,-105,-208,22,-105,-216,23,-151,-216,23,-151,-208,22,-105,-208,22,-151,-210,42,-151,-216,23,-151,-208,22,-105,-210,42,-105,-208,22,-105,-216,23,-151,-208,22,-105,-201,24,-105,-208,22,-151,-208,22,-151,-201,24,-105,-201,24,-151,-210,42,-151,-208,22,-151,-201,24,-105,-210,42,-105,-201,24,-105,-208,22,-151,-201,24,-105,-195,29,-105,-201,24,-151,-201,24,-151,-195,29,-105,-195,29,-151,-210,42,-151,-201,24,-151,-195,29,-105,-210,42,-105,-195,29,-105,-201,24,-151,-195,29,-105,-191,36,-105,-195,29,-151,-195,29,-151,-191,36,-105,-191,36,-151,-210,42,-151,-195,29,-151,-191,36,-105,-210,42,-105,-191,36,-105,-195,29,-151,-191,36,-105,-190,44,-105,-191,36,-151,-191,36,-151,-190,44,-105,-190,44,-151,-210,42,-151,-191,36,-151,-190,44,-105,-210,42,-105,-190,44,-105,-191,36],[12,"g",-148,-63,45,-108,-65,54,-108,-63,45,-148,-63,45,-148,-65,54,-108,-65,54,-148,-105,42,-148,-63,45,-148,-65,54,-108,-105,42,-108,-65,54,-108,-63,45,-148,-65,54,-108,-69,64,-108,-65,54,-148,-65,54,-148,-69,64,-108,-69,64,-148,-105,42,-148,-65,54,-148,-69,64,-108,-105,42,-108,-69,64,-108,-65,54,-148,-69,64,-108,-75,72,-108,-69,64,-148,-69,64,-148,-75,72,-108,-75,72,-148,-105,42,-148,-69,64,-148,-75,72,-108,-105,42,-108,-75,72,-108,-69,64,-148,-75,72,-108,-83,78,-108,-75,72,-148,-75,72,-148,-83,78,-108,-83,78,-148,-105,42,-148,-75,72,-148,-83,78,-108,-105,42,-108,-83,78,-108,-75,72,-148,-83,78,-108,-93,82,-108,-83,78,-148,-83,78,-148,-93,82,-108,-93,82,-148,-105,42,-148,-83,78,-148,-93,82,-108,-105,42,-108,-93,82,-108,-83,78,-148,-93,82,-108,-102,84,-108,-93,82,-148,-93,82,-148,-102,84,-108,-102,84,-148,-105,42,-148,-93,82,-148,-102,84,-108,-105,42,-108,-102,84,-108,-93,82,-148,-102,84,-108,-113,83,-108,-102,84,-148,-102,84,-148,-113,83,-108,-113,83,-148,-105,42,-148,-102,84,-148,-113,83,-108,-105,42,-108,-113,83,-108,-102,84,-148,-113,83,-108,-122,80,-108,-113,83,-148,-113,83,-148,-122,80,-108,-122,80,-148,-105,42,-148,-113,83,-148,-122,80,-108,-105,42,-108,-122,80,-108,-113,83,-148,-122,80,-108,-131,75,-108,-122,80,-148,-122,80,-148,-131,75,-108,-131,75,-148,-105,42,-148,-122,80,-148,-131,75,-108,-105,42,-108,-131,75,-108,-122,80,-148,-131,75,-108,-138,68,-108,-131,75,-148,-131,75,-148,-138,68,-108,-138,68,-148,-105,42,-148,-131,75,-148,-138,68,-108,-105,42,-108,-138,68,-108,-131,75,-148,-138,68,-108,-143,59,-108,-138,68,-148,-138,68,-148,-143,59,-108,-143,59,-148,-105,42,-148,-138,68,-148,-143,59,-108,-105,42,-108,-143,59,-108,-138,68,-148,-143,59,-108,-146,50,-108,-143,59,-148,-143,59,-148,-146,50,-108,-146,50,-148,-105,42,-148,-143,59,-148,-146,50,-108,-105,42,-108,-146,50,-108,-143,59,-148,-146,50,-108,-147,39,-108,-146,50,-148,-146,50,-148,-147,39,-108,-147,39,-148,-105,42,-148,-146,50,-148,-147,39,-108,-105,42,-108,-147,39,-108,-146,50,-148,-147,39,-108,-145,30,-108,-147,39,-148,-147,39,-148,-145,30,-108,-145,30,-148,-105,42,-148,-147,39,-148,-145,30,-108,-105,42,-108,-145,30,-108,-147,39,-148,-145,30,-108,-141,20,-108,-145,30,-148,-145,30,-148,-141,20,-108,-141,20,-148,-105,42,-148,-145,30,-148,-141,20,-108,-105,42,-108,-141,20,-108,-145,30,-148,-141,20,-108,-135,12,-108,-141,20,-148,-141,20,-148,-135,12,-108,-135,12,-148,-105,42,-148,-141,20,-148,-135,12,-108,-105,42,-108,-135,12,-108,-141,20,-148,-135,12,-108,-127,6,-108,-135,12,-148,-135,12,-148,-127,6,-108,-127,6,-148,-105,42,-148,-135,12,-148,-127,6,-108,-105,42,-108,-127,6,-108,-135,12,-148,-127,6,-108,-117,2,-108,-127,6,-148,-127,6,-148,-117,2,-108,-117,2,-148,-105,42,-148,-127,6,-148,-117,2,-108,-105,42,-108,-117,2,-108,-127,6,-148,-117,2,-108,-108,0,-108,-117,2,-148,-117,2,-148,-108,0,-108,-108,0,-148,-105,42,-148,-117,2,-148,-108,0,-108,-105,42,-108,-108,0,-108,-117,2,-148,-108,0,-108,-97,1,-108,-108,0,-148,-108,0,-148,-97,1,-108,-97,1,-148,-105,42,-148,-108,0,-148,-97,1,-108,-105,42,-108,-97,1,-108,-108,0,-148,-97,1,-108,-88,4,-108,-97,1,-148,-97,1,-148,-88,4,-108,-88,4,-148,-105,42,-148,-97,1,-148,-88,4,-108,-105,42,-108,-88,4,-108,-97,1,-148,-88,4,-108,-79,9,-108,-88,4,-148,-88,4,-148,-79,9,-108,-79,9,-148,-105,42,-148,-88,4,-148,-79,9,-108,-105,42,-108,-79,9,-108,-88,4,-148,-79,9,-108,-72,16,-108,-79,9,-148,-79,9,-148,-72,16,-108,-72,16,-148,-105,42,-148,-79,9,-148,-72,16,-108,-105,42,-108,-72,16,-108,-79,9,-148,-72,16,-108,-67,25,-108,-72,16,-148,-72,16,-148,-67,25,-108,-67,25,-148,-105,42,-148,-72,16,-148,-67,25,-108,-105,42,-108,-67,25,-108,-72,16,-148,-67,25,-108,-64,34,-108,-67,25,-148,-67,25,-148,-64,34,-108,-64,34,-148,-105,42,-148,-67,25,-148,-64,34,-108,-105,42,-108,-64,34,-108,-67,25,-148,-64,34,-108,-63,45,-108,-64,34,-148,-64,34,-148,-63,45,-108,-63,45,-148,-105,42,-148,-64,34,-148,-63,45,-108,-105,42,-108,-63,45,-108,-64,34],[13,"s",-151,-85,44,-105,-87,51,-105,-85,44,-151,-85,44,-151,-87,51,-105,-87,51,-151,-105,42,-151,-85,44,-151,-87,51,-105,-105,42,-105,-87,51,-105,-85,44,-151,-87,51,-105,-92,57,-105,-87,51,-151,-87,51,-151,-92,57,-105,-92,57,-151,-105,42,-151,-87,51,-151,-92,57,-105,-105,42,-105,-92,57,-105,-87,51,-151,-92,57,-105,-99,61,-105,-92,57,-151,-92,57,-151,-99,61,-105,-99,61,-151,-105,42,-151,-92,57,-151,-99,61,-105,-105,42,-105,-99,61,-105,-92,57,-151,-99,61,-105,-107,62,-105,-99,61,-151,-99,61,-151,-107,62,-105,-107,62,-151,-105,42,-151,-99,61,-151,-107,62,-105,-105,42,-105,-107,62,-105,-99,61,-151,-107,62,-105,-114,60,-105,-107,62,-151,-107,62,-151,-114,60,-105,-114,60,-151,-105,42,-151,-107,62,-151,-114,60,-105,-105,42,-105,-114,60,-105,-107,62,-151,-114,60,-105,-120,55,-105,-114,60,-151,-114,60,-151,-120,55,-105,-120,55,-151,-105,42,-151,-114,60,-151,-120,55,-105,-105,42,-105,-120,55,-105,-114,60,-151,-120,55,-105,-124,48,-105,-120,55,-151,-120,55,-151,-124,48,-105,-124,48,-151,-105,42,-151,-120,55,-151,-124,48,-105,-105,42,-105,-124,48,-105,-120,55,-151,-124,48,-105,-125,40,-105,-124,48,-151,-124,48,-151,-125,40,-105,-125,40,-151,-105,42,-151,-124,48,-151,-125,40,-105,-105,42,-105,-125,40,-105,-124,48,-151,-125,40,-105,-123,33,-105,-125,40,-151,-125,40,-151,-123,33,-105,-123,33,-151,-105,42,-151,-125,40,-151,-123,33,-105,-105,42,-105,-123,33,-105,-125,40,-151,-123,33,-105,-118,27,-105,-123,33,-151,-123,33,-151,-118,27,-105,-118,27,-151,-105,42,-151,-123,33,-151,-118,27,-105,-105,42,-105,-118,27,-105,-123,33,-151,-118,27,-105,-111,23,-105,-118,27,-151,-118,27,-151,-111,23,-105,-111,23,-151,-105,42,-151,-118,27,-151,-111,23,-105,-105,42,-105,-111,23,-105,-118,27,-151,-111,23,-105,-103,22,-105,-111,23,-151,-111,23,-151,-103,22,-105,-103,22,-151,-105,42,-151,-111,23,-151,-103,22,-105,-105,42,-105,-103,22,-105,-111,23,-151,-103,22,-105,-96,24,-105,-103,22,-151,-103,22,-151,-96,24,-105,-96,24,-151,-105,42,-151,-103,22,-151,-96,24,-105,-105,42,-105,-96,24,-105,-103,22,-151,-96,24,-105,-90,29,-105,-96,24,-151,-96,24,-151,-90,29,-105,-90,29,-151,-105,42,-151,-96,24,-151,-90,29,-105,-105,42,-105,-90,29,-105,-96,24,-151,-90,29,-105,-86,36,-105,-90,29,-151,-90,29,-151,-86,36,-105,-86,36,-151,-105,42,-151,-90,29,-151,-86,36,-105,-105,42,-105,-86,36,-105,-90,29,-151,-86,36,-105,-85,44,-105,-86,36,-151,-86,36,-151,-85,44,-105,-85,44,-151,-105,42,-151,-86,36,-151,-85,44,-105,-105,42,-105,-85,44,-105,-86,36],[14,"g",-148,42,45,-108,40,54,-108,42,45,-148,42,45,-148,40,54,-108,40,54,-148,0,42,-148,42,45,-148,40,54,-108,0,42,-108,40,54,-108,42,45,-148,40,54,-108,36,64,-108,40,54,-148,40,54,-148,36,64,-108,36,64,-148,0,42,-148,40,54,-148,36,64,-108,0,42,-108,36,64,-108,40,54,-148,36,64,-108,30,72,-108,36,64,-148,36,64,-148,30,72,-108,30,72,-148,0,42,-148,36,64,-148,30,72,-108,0,42,-108,30,72,-108,36,64,-148,30,72,-108,22,78,-108,30,72,-148,30,72,-148,22,78,-108,22,78,-148,0,42,-148,30,72,-148,22,78,-108,0,42,-108,22,78,-108,30,72,-148,22,78,-108,12,82,-108,22,78,-148,22,78,-148,12,82,-108,12,82,-148,0,42,-148,22,78,-148,12,82,-108,0,42,-108,12,82,-108,22,78,-148,12,82,-108,3,84,-108,12,82,-148,12,82,-148,3,84,-108,3,84,-148,0,42,-148,12,82,-148,3,84,-108,0,42,-108,3,84,-108,12,82,-148,3,84,-108,-8,83,-108,3,84,-148,3,84,-148,-8,83,-108,-8,83,-148,0,42,-148,3,84,-148,-8,83,-108,0,42,-108,-8,83,-108,3,84,-148,-8,83,-108,-17,80,-108,-8,83,-148,-8,83,-148,-17,80,-108,-17,80,-148,0,42,-148,-8,83,-148,-17,80,-108,0,42,-108,-17,80,-108,-8,83,-148,-17,80,-108,-26,75,-108,-17,80,-148,-17,80,-148,-26,75,-108,-26,75,-148,0,42,-148,-17,80,-148,-26,75,-108,0,42,-108,-26,75,-108,-17,80,-148,-26,75,-108,-33,68,-108,-26,75,-148,-26,75,-148,-33,68,-108,-33,68,-148,0,42,-148,-26,75,-148,-33,68,-108,0,42,-108,-33,68,-108,-26,75,-148,-33,68,-108,-38,59,-108,-33,68,-148,-33,68,-148,-38,59,-108,-38,59,-148,0,42,-148,-33,68,-148,-38,59,-108,0,42,-108,-38,59,-108,-33,68,-148,-38,59,-108,-41,50,-108,-38,59,-148,-38,59,-148,-41,50,-108,-41,50,-148,0,42,-148,-38,59,-148,-41,50,-108,0,42,-108,-41,50,-108,-38,59,-148,-41,50,-108,-42,39,-108,-41,50,-148,-41,50,-148,-42,39,-108,-42,39,-148,0,42,-148,-41,50,-148,-42,39,-108,0,42,-108,-42,39,-108,-41,50,-148,-42,39,-108,-40,30,-108,-42,39,-148,-42,39,-148,-40,30,-108,-40,30,-148,0,42,-148,-42,39,-148,-40,30,-108,0,42,-108,-40,30,-108,-42,39,-148,-40,30,-108,-36,20,-108,-40,30,-148,-40,30,-148,-36,20,-108,-36,20,-148,0,42,-148,-40,30,-148,-36,20,-108,0,42,-108,-36,20,-108,-40,30,-148,-36,20,-108,-30,12,-108,-36,20,-148,-36,20,-148,-30,12,-108,-30,12,-148,0,42,-148,-36,20,-148,-30,12,-108,0,42,-108,-30,12,-108,-36,20,-148,-30,12,-108,-22,6,-108,-30,12,-148,-30,12,-148,-22,6,-108,-22,6,-148,0,42,-148,-30,12,-148,-22,6,-108,0,42,-108,-22,6,-108,-30,12,-148,-22,6,-108,-12,2,-108,-22,6,-148,-22,6,-148,-12,2,-108,-12,2,-148,0,42,-148,-22,6,-148,-12,2,-108,0,42,-108,-12,2,-108,-22,6,-148,-12,2,-108,-3,0,-108,-12,2,-148,-12,2,-148,-3,0,-108,-3,0,-148,0,42,-148,-12,2,-148,-3,0,-108,0,42,-108,-3,0,-108,-12,2,-148,-3,0,-108,8,1,-108,-3,0,-148,-3,0,-148,8,1,-108,8,1,-148,0,42,-148,-3,0,-148,8,1,-108,0,42,-108,8,1,-108,-3,0,-148,8,1,-108,17,4,-108,8,1,-148,8,1,-148,17,4,-108,17,4,-148,0,42,-148,8,1,-148,17,4,-108,0,42,-108,17,4,-108,8,1,-148,17,4,-108,26,9,-108,17,4,-148,17,4,-148,26,9,-108,26,9,-148,0,42,-148,17,4,-148,26,9,-108,0,42,-108,26,9,-108,17,4,-148,26,9,-108,33,16,-108,26,9,-148,26,9,-148,33,16,-108,33,16,-148,0,42,-148,26,9,-148,33,16,-108,0,42,-108,33,16,-108,26,9,-148,33,16,-108,38,25,-108,33,16,-148,33,16,-148,38,25,-108,38,25,-148,0,42,-148,33,16,-148,38,25,-108,0,42,-108,38,25,-108,33,16,-148,38,25,-108,41,34,-108,38,25,-148,38,25,-148,41,34,-108,41,34,-148,0,42,-148,38,25,-148,41,34,-108,0,42,-108,41,34,-108,38,25,-148,41,34,-108,42,45,-108,41,34,-148,41,34,-148,42,45,-108,42,45,-148,0,42,-148,41,34,-148,42,45,-108,0,42,-108,42,45,-108,41,34],[15,"s",-151,20,44,-105,18,51,-105,20,44,-151,20,44,-151,18,51,-105,18,51,-151,0,42,-151,20,44,-151,18,51,-105,0,42,-105,18,51,-105,20,44,-151,18,51,-105,13,57,-105,18,51,-151,18,51,-151,13,57,-105,13,57,-151,0,42,-151,18,51,-151,13,57,-105,0,42,-105,13,57,-105,18,51,-151,13,57,-105,6,61,-105,13,57,-151,13,57,-151,6,61,-105,6,61,-151,0,42,-151,13,57,-151,6,61,-105,0,42,-105,6,61,-105,13,57,-151,6,61,-105,-2,62,-105,6,61,-151,6,61,-151,-2,62,-105,-2,62,-151,0,42,-151,6,61,-151,-2,62,-105,0,42,-105,-2,62,-105,6,61,-151,-2,62,-105,-9,60,-105,-2,62,-151,-2,62,-151,-9,60,-105,-9,60,-151,0,42,-151,-2,62,-151,-9,60,-105,0,42,-105,-9,60,-105,-2,62,-151,-9,60,-105,-15,55,-105,-9,60,-151,-9,60,-151,-15,55,-105,-15,55,-151,0,42,-151,-9,60,-151,-15,55,-105,0,42,-105,-15,55,-105,-9,60,-151,-15,55,-105,-19,48,-105,-15,55,-151,-15,55,-151,-19,48,-105,-19,48,-151,0,42,-151,-15,55,-151,-19,48,-105,0,42,-105,-19,48,-105,-15,55,-151,-19,48,-105,-20,40,-105,-19,48,-151,-19,48,-151,-20,40,-105,-20,40,-151,0,42,-151,-19,48,-151,-20,40,-105,0,42,-105,-20,40,-105,-19,48,-151,-20,40,-105,-18,33,-105,-20,40,-151,-20,40,-151,-18,33,-105,-18,33,-151,0,42,-151,-20,40,-151,-18,33,-105,0,42,-105,-18,33,-105,-20,40,-151,-18,33,-105,-13,27,-105,-18,33,-151,-18,33,-151,-13,27,-105,-13,27,-151,0,42,-151,-18,33,-151,-13,27,-105,0,42,-105,-13,27,-105,-18,33,-151,-13,27,-105,-6,23,-105,-13,27,-151,-13,27,-151,-6,23,-105,-6,23,-151,0,42,-151,-13,27,-151,-6,23,-105,0,42,-105,-6,23,-105,-13,27,-151,-6,23,-105,2,22,-105,-6,23,-151,-6,23,-151,2,22,-105,2,22,-151,0,42,-151,-6,23,-151,2,22,-105,0,42,-105,2,22,-105,-6,23,-151,2,22,-105,9,24,-105,2,22,-151,2,22,-151,9,24,-105,9,24,-151,0,42,-151,2,22,-151,9,24,-105,0,42,-105,9,24,-105,2,22,-151,9,24,-105,15,29,-105,9,24,-151,9,24,-151,15,29,-105,15,29,-151,0,42,-151,9,24,-151,15,29,-105,0,42,-105,15,29,-105,9,24,-151,15,29,-105,19,36,-105,15,29,-151,15,29,-151,19,36,-105,19,36,-151,0,42,-151,15,29,-151,19,36,-105,0,42,-105,19,36,-105,15,29,-151,19,36,-105,20,44,-105,19,36,-151,19,36,-151,20,44,-105,20,44,-151,0,42,-151,19,36,-151,20,44,-105,0,42,-105,20,44,-105,19,36],[16,"g",-148,147,45,-108,145,54,-108,147,45,-148,147,45,-148,145,54,-108,145,54,-148,105,42,-148,147,45,-148,145,54,-108,105,42,-108,145,54,-108,147,45,-148,145,54,-108,141,64,-108,145,54,-148,145,54,-148,141,64,-108,141,64,-148,105,42,-148,145,54,-148,141,64,-108,105,42,-108,141,64,-108,145,54,-148,141,64,-108,135,72,-108,141,64,-148,141,64,-148,135,72,-108,135,72,-148,105,42,-148,141,64,-148,135,72,-108,105,42,-108,135,72,-108,141,64,-148,135,72,-108,127,78,-108,135,72,-148,135,72,-148,127,78,-108,127,78,-148,105,42,-148,135,72,-148,127,78,-108,105,42,-108,127,78,-108,135,72,-148,127,78,-108,117,82,-108,127,78,-148,127,78,-148,117,82,-108,117,82,-148,105,42,-148,127,78,-148,117,82,-108,105,42,-108,117,82,-108,127,78,-148,117,82,-108,108,84,-108,117,82,-148,117,82,-148,108,84,-108,108,84,-148,105,42,-148,117,82,-148,108,84,-108,105,42,-108,108,84,-108,117,82,-148,108,84,-108,97,83,-108,108,84,-148,108,84,-148,97,83,-108,97,83,-148,105,42,-148,108,84,-148,97,83,-108,105,42,-108,97,83,-108,108,84,-148,97,83,-108,88,80,-108,97,83,-148,97,83,-148,88,80,-108,88,80,-148,105,42,-148,97,83,-148,88,80,-108,105,42,-108,88,80,-108,97,83,-148,88,80,-108,79,75,-108,88,80,-148,88,80,-148,79,75,-108,79,75,-148,105,42,-148,88,80,-148,79,75,-108,105,42,-108,79,75,-108,88,80,-148,79,75,-108,72,68,-108,79,75,-148,79,75,-148,72,68,-108,72,68,-148,105,42,-148,79,75,-148,72,68,-108,105,42,-108,72,68,-108,79,75,-148,72,68,-108,67,59,-108,72,68,-148,72,68,-148,67,59,-108,67,59,-148,105,42,-148,72,68,-148,67,59,-108,105,42,-108,67,59,-108,72,68,-148,67,59,-108,64,50,-108,67,59,-148,67,59,-148,64,50,-108,64,50,-148,105,42,-148,67,59,-148,64,50,-108,105,42,-108,64,50,-108,67,59,-148,64,50,-108,63,39,-108,64,50,-148,64,50,-148,63,39,-108,63,39,-148,105,42,-148,64,50,-148,63,39,-108,105,42,-108,63,39,-108,64,50,-148,63,39,-108,65,30,-108,63,39,-148,63,39,-148,65,30,-108,65,30,-148,105,42,-148,63,39,-148,65,30,-108,105,42,-108,65,30,-108,63,39,-148,65,30,-108,69,20,-108,65,30,-148,65,30,-148,69,20,-108,69,20,-148,105,42,-148,65,30,-148,69,20,-108,105,42,-108,69,20,-108,65,30,-148,69,20,-108,75,12,-108,69,20,-148,69,20,-148,75,12,-108,75,12,-148,105,42,-148,69,20,-148,75,12,-108,105,42,-108,75,12,-108,69,20,-148,75,12,-108,83,6,-108,75,12,-148,75,12,-148,83,6,-108,83,6,-148,105,42,-148,75,12,-148,83,6,-108,105,42,-108,83,6,-108,75,12,-148,83,6,-108,93,2,-108,83,6,-148,83,6,-148,93,2,-108,93,2,-148,105,42,-148,83,6,-148,93,2,-108,105,42,-108,93,2,-108,83,6,-148,93,2,-108,102,0,-108,93,2,-148,93,2,-148,102,0,-108,102,0,-148,105,42,-148,93,2,-148,102,0,-108,105,42,-108,102,0,-108,93,2,-148,102,0,-108,113,1,-108,102,0,-148,102,0,-148,113,1,-108,113,1,-148,105,42,-148,102,0,-148,113,1,-108,105,42,-108,113,1,-108,102,0,-148,113,1,-108,122,4,-108,113,1,-148,113,1,-148,122,4,-108,122,4,-148,105,42,-148,113,1,-148,122,4,-108,105,42,-108,122,4,-108,113,1,-148,122,4,-108,131,9,-108,122,4,-148,122,4,-148,131,9,-108,131,9,-148,105,42,-148,122,4,-148,131,9,-108,105,42,-108,131,9,-108,122,4,-148,131,9,-108,138,16,-108,131,9,-148,131,9,-148,138,16,-108,138,16,-148,105,42,-148,131,9,-148,138,16,-108,105,42,-108,138,16,-108,131,9,-148,138,16,-108,143,25,-108,138,16,-148,138,16,-148,143,25,-108,143,25,-148,105,42,-148,138,16,-148,143,25,-108,105,42,-108,143,25,-108,138,16,-148,143,25,-108,146,34,-108,143,25,-148,143,25,-148,146,34,-108,146,34,-148,105,42,-148,143,25,-148,146,34,-108,105,42,-108,146,34,-108,143,25,-148,146,34,-108,147,45,-108,146,34,-148,146,34,-148,147,45,-108,147,45,-148,105,42,-148,146,34,-148,147,45,-108,105,42,-108,147,45,-108,146,34],[17,"s",-151,125,44,-105,123,51,-105,125,44,-151,125,44,-151,123,51,-105,123,51,-151,105,42,-151,125,44,-151,123,51,-105,105,42,-105,123,51,-105,125,44,-151,123,51,-105,118,57,-105,123,51,-151,123,51,-151,118,57,-105,118,57,-151,105,42,-151,123,51,-151,118,57,-105,105,42,-105,118,57,-105,123,51,-151,118,57,-105,111,61,-105,118,57,-151,118,57,-151,111,61,-105,111,61,-151,105,42,-151,118,57,-151,111,61,-105,105,42,-105,111,61,-105,118,57,-151,111,61,-105,103,62,-105,111,61,-151,111,61,-151,103,62,-105,103,62,-151,105,42,-151,111,61,-151,103,62,-105,105,42,-105,103,62,-105,111,61,-151,103,62,-105,96,60,-105,103,62,-151,103,62,-151,96,60,-105,96,60,-151,105,42,-151,103,62,-151,96,60,-105,105,42,-105,96,60,-105,103,62,-151,96,60,-105,90,55,-105,96,60,-151,96,60,-151,90,55,-105,90,55,-151,105,42,-151,96,60,-151,90,55,-105,105,42,-105,90,55,-105,96,60,-151,90,55,-105,86,48,-105,90,55,-151,90,55,-151,86,48,-105,86,48,-151,105,42,-151,90,55,-151,86,48,-105,105,42,-105,86,48,-105,90,55,-151,86,48,-105,85,40,-105,86,48,-151,86,48,-151,85,40,-105,85,40,-151,105,42,-151,86,48,-151,85,40,-105,105,42,-105,85,40,-105,86,48,-151,85,40,-105,87,33,-105,85,40,-151,85,40,-151,87,33,-105,87,33,-151,105,42,-151,85,40,-151,87,33,-105,105,42,-105,87,33,-105,85,40,-151,87,33,-105,92,27,-105,87,33,-151,87,33,-151,92,27,-105,92,27,-151,105,42,-151,87,33,-151,92,27,-105,105,42,-105,92,27,-105,87,33,-151,92,27,-105,99,23,-105,92,27,-151,92,27,-151,99,23,-105,99,23,-151,105,42,-151,92,27,-151,99,23,-105,105,42,-105,99,23,-105,92,27,-151,99,23,-105,107,22,-105,99,23,-151,99,23,-151,107,22,-105,107,22,-151,105,42,-151,99,23,-151,107,22,-105,105,42,-105,107,22,-105,99,23,-151,107,22,-105,114,24,-105,107,22,-151,107,22,-151,114,24,-105,114,24,-151,105,42,-151,107,22,-151,114,24,-105,105,42,-105,114,24,-105,107,22,-151,114,24,-105,120,29,-105,114,24,-151,114,24,-151,120,29,-105,120,29,-151,105,42,-151,114,24,-151,120,29,-105,105,42,-105,120,29,-105,114,24,-151,120,29,-105,124,36,-105,120,29,-151,120,29,-151,124,36,-105,124,36,-151,105,42,-151,120,29,-151,124,36,-105,105,42,-105,124,36,-105,120,29,-151,124,36,-105,125,44,-105,124,36,-151,124,36,-151,125,44,-105,125,44,-151,105,42,-151,124,36,-151,125,44,-105,105,42,-105,125,44,-105,124,36],[18,"g",-148,252,45,-108,250,54,-108,252,45,-148,252,45,-148,250,54,-108,250,54,-148,210,42,-148,252,45,-148,250,54,-108,210,42,-108,250,54,-108,252,45,-148,250,54,-108,246,64,-108,250,54,-148,250,54,-148,246,64,-108,246,64,-148,210,42,-148,250,54,-148,246,64,-108,210,42,-108,246,64,-108,250,54,-148,246,64,-108,240,72,-108,246,64,-148,246,64,-148,240,72,-108,240,72,-148,210,42,-148,246,64,-148,240,72,-108,210,42,-108,240,72,-108,246,64,-148,240,72,-108,232,78,-108,240,72,-148,240,72,-148,232,78,-108,232,78,-148,210,42,-148,240,72,-148,232,78,-108,210,42,-108,232,78,-108,240,72,-148,232,78,-108,222,82,-108,232,78,-148,232,78,-148,222,82,-108,222,82,-148,210,42,-148,232,78,-148,222,82,-108,210,42,-108,222,82,-108,232,78,-148,222,82,-108,213,84,-108,222,82,-148,222,82,-148,213,84,-108,213,84,-148,210,42,-148,222,82,-148,213,84,-108,210,42,-108,213,84,-108,222,82,-148,213,84,-108,202,83,-108,213,84,-148,213,84,-148,202,83,-108,202,83,-148,210,42,-148,213,84,-148,202,83,-108,210,42,-108,202,83,-108,213,84,-148,202,83,-108,193,80,-108,202,83,-148,202,83,-148,193,80,-108,193,80,-148,210,42,-148,202,83,-148,193,80,-108,210,42,-108,193,80,-108,202,83,-148,193,80,-108,184,75,-108,193,80,-148,193,80,-148,184,75,-108,184,75,-148,210,42,-148,193,80,-148,184,75,-108,210,42,-108,184,75,-108,193,80,-148,184,75,-108,177,68,-108,184,75,-148,184,75,-148,177,68,-108,177,68,-148,210,42,-148,184,75,-148,177,68,-108,210,42,-108,177,68,-108,184,75,-148,177,68,-108,172,59,-108,177,68,-148,177,68,-148,172,59,-108,172,59,-148,210,42,-148,177,68,-148,172,59,-108,210,42,-108,172,59,-108,177,68,-148,172,59,-108,169,50,-108,172,59,-148,172,59,-148,169,50,-108,169,50,-148,210,42,-148,172,59,-148,169,50,-108,210,42,-108,169,50,-108,172,59,-148,169,50,-108,168,39,-108,169,50,-148,169,50,-148,168,39,-108,168,39,-148,210,42,-148,169,50,-148,168,39,-108,210,42,-108,168,39,-108,169,50,-148,168,39,-108,170,30,-108,168,39,-148,168,39,-148,170,30,-108,170,30,-148,210,42,-148,168,39,-148,170,30,-108,210,42,-108,170,30,-108,168,39,-148,170,30,-108,174,20,-108,170,30,-148,170,30,-148,174,20,-108,174,20,-148,210,42,-148,170,30,-148,174,20,-108,210,42,-108,174,20,-108,170,30,-148,174,20,-108,180,12,-108,174,20,-148,174,20,-148,180,12,-108,180,12,-148,210,42,-148,174,20,-148,180,12,-108,210,42,-108,180,12,-108,174,20,-148,180,12,-108,188,6,-108,180,12,-148,180,12,-148,188,6,-108,188,6,-148,210,42,-148,180,12,-148,188,6,-108,210,42,-108,188,6,-108,180,12,-148,188,6,-108,198,2,-108,188,6,-148,188,6,-148,198,2,-108,198,2,-148,210,42,-148,188,6,-148,198,2,-108,210,42,-108,198,2,-108,188,6,-148,198,2,-108,207,0,-108,198,2,-148,198,2,-148,207,0,-108,207,0,-148,210,42,-148,198,2,-148,207,0,-108,210,42,-108,207,0,-108,198,2,-148,207,0,-108,218,1,-108,207,0,-148,207,0,-148,218,1,-108,218,1,-148,210,42,-148,207,0,-148,218,1,-108,210,42,-108,218,1,-108,207,0,-148,218,1,-108,227,4,-108,218,1,-148,218,1,-148,227,4,-108,227,4,-148,210,42,-148,218,1,-148,227,4,-108,210,42,-108,227,4,-108,218,1,-148,227,4,-108,236,9,-108,227,4,-148,227,4,-148,236,9,-108,236,9,-148,210,42,-148,227,4,-148,236,9,-108,210,42,-108,236,9,-108,227,4,-148,236,9,-108,243,16,-108,236,9,-148,236,9,-148,243,16,-108,243,16,-148,210,42,-148,236,9,-148,243,16,-108,210,42,-108,243,16,-108,236,9,-148,243,16,-108,248,25,-108,243,16,-148,243,16,-148,248,25,-108,248,25,-148,210,42,-148,243,16,-148,248,25,-108,210,42,-108,248,25,-108,243,16,-148,248,25,-108,251,34,-108,248,25,-148,248,25,-148,251,34,-108,251,34,-148,210,42,-148,248,25,-148,251,34,-108,210,42,-108,251,34,-108,248,25,-148,251,34,-108,252,45,-108,251,34,-148,251,34,-148,252,45,-108,252,45,-148,210,42,-148,251,34,-148,252,45,-108,210,42,-108,252,45,-108,251,34],[19,"s",-151,230,44,-105,228,51,-105,230,44,-151,230,44,-151,228,51,-105,228,51,-151,210,42,-151,230,44,-151,228,51,-105,210,42,-105,228,51,-105,230,44,-151,228,51,-105,223,57,-105,228,51,-151,228,51,-151,223,57,-105,223,57,-151,210,42,-151,228,51,-151,223,57,-105,210,42,-105,223,57,-105,228,51,-151,223,57,-105,216,61,-105,223,57,-151,223,57,-151,216,61,-105,216,61,-151,210,42,-151,223,57,-151,216,61,-105,210,42,-105,216,61,-105,223,57,-151,216,61,-105,208,62,-105,216,61,-151,216,61,-151,208,62,-105,208,62,-151,210,42,-151,216,61,-151,208,62,-105,210,42,-105,208,62,-105,216,61,-151,208,62,-105,201,60,-105,208,62,-151,208,62,-151,201,60,-105,201,60,-151,210,42,-151,208,62,-151,201,60,-105,210,42,-105,201,60,-105,208,62,-151,201,60,-105,195,55,-105,201,60,-151,201,60,-151,195,55,-105,195,55,-151,210,42,-151,201,60,-151,195,55,-105,210,42,-105,195,55,-105,201,60,-151,195,55,-105,191,48,-105,195,55,-151,195,55,-151,191,48,-105,191,48,-151,210,42,-151,195,55,-151,191,48,-105,210,42,-105,191,48,-105,195,55,-151,191,48,-105,190,40,-105,191,48,-151,191,48,-151,190,40,-105,190,40,-151,210,42,-151,191,48,-151,190,40,-105,210,42,-105,190,40,-105,191,48,-151,190,40,-105,192,33,-105,190,40,-151,190,40,-151,192,33,-105,192,33,-151,210,42,-151,190,40,-151,192,33,-105,210,42,-105,192,33,-105,190,40,-151,192,33,-105,197,27,-105,192,33,-151,192,33,-151,197,27,-105,197,27,-151,210,42,-151,192,33,-151,197,27,-105,210,42,-105,197,27,-105,192,33,-151,197,27,-105,204,23,-105,197,27,-151,197,27,-151,204,23,-105,204,23,-151,210,42,-151,197,27,-151,204,23,-105,210,42,-105,204,23,-105,197,27,-151,204,23,-105,212,22,-105,204,23,-151,204,23,-151,212,22,-105,212,22,-151,210,42,-151,204,23,-151,212,22,-105,210,42,-105,212,22,-105,204,23,-151,212,22,-105,219,24,-105,212,22,-151,212,22,-151,219,24,-105,219,24,-151,210,42,-151,212,22,-151,219,24,-105,210,42,-105,219,24,-105,212,22,-151,219,24,-105,225,29,-105,219,24,-151,219,24,-151,225,29,-105,225,29,-151,210,42,-151,219,24,-151,225,29,-105,210,42,-105,225,29,-105,219,24,-151,225,29,-105,229,36,-105,225,29,-151,225,29,-151,229,36,-105,229,36,-151,210,42,-151,225,29,-151,229,36,-105,210,42,-105,229,36,-105,225,29,-151,229,36,-105,230,44,-105,229,36,-151,229,36,-151,230,44,-105,230,44,-151,210,42,-151,229,36,-151,230,44,-105,210,42,-105,230,44,-105,229,36],
[20,"s",-150,289,57,-106,287,64,-106,289,57,-150,289,57,-150,287,64,-106,287,64,-150,260,55,-150,289,57,-150,287,64,-106,260,55,-106,287,64,-106,289,57,-150,287,64,-106,284,71,-106,287,64,-150,287,64,-150,284,71,-106,284,71,-150,260,55,-150,287,64,-150,284,71,-106,260,55,-106,284,71,-106,287,64,-150,284,71,-106,279,77,-106,284,71,-150,284,71,-150,279,77,-106,279,77,-150,260,55,-150,284,71,-150,279,77,-106,260,55,-106,279,77,-106,284,71,-150,279,77,-106,273,81,-106,279,77,-150,279,77,-150,273,81,-106,273,81,-150,260,55,-150,279,77,-150,273,81,-106,260,55,-106,273,81,-106,279,77,-150,273,81,-106,266,83,-106,273,81,-150,273,81,-150,266,83,-106,266,83,-150,260,55,-150,273,81,-150,266,83,-106,260,55,-106,266,83,-106,273,81,-150,266,83,-106,258,84,-106,266,83,-150,266,83,-150,258,84,-106,258,84,-150,260,55,-150,266,83,-150,258,84,-106,260,55,-106,258,84,-106,266,83,-150,258,84,-106,251,82,-106,258,84,-150,258,84,-150,251,82,-106,251,82,-150,260,55,-150,258,84,-150,251,82,-106,260,55,-106,251,82,-106,258,84,-150,251,82,-106,244,79,-106,251,82,-150,251,82,-150,244,79,-106,244,79,-150,260,55,-150,251,82,-150,244,79,-106,260,55,-106,244,79,-106,251,82,-150,244,79,-106,238,74,-106,244,79,-150,244,79,-150,238,74,-106,238,74,-150,260,55,-150,244,79,-150,238,74,-106,260,55,-106,238,74,-106,244,79,-150,238,74,-106,234,68,-106,238,74,-150,238,74,-150,234,68,-106,234,68,-150,260,55,-150,238,74,-150,234,68,-106,260,55,-106,234,68,-106,238,74,-150,234,68,-106,232,61,-106,234,68,-150,234,68,-150,232,61,-106,232,61,-150,260,55,-150,234,68,-150,232,61,-106,260,55,-106,232,61,-106,234,68,-150,232,61,-106,231,53,-106,232,61,-150,232,61,-150,231,53,-106,231,53,-150,260,55,-150,232,61,-150,231,53,-106,260,55,-106,231,53,-106,232,61,-150,231,53,-106,233,46,-106,231,53,-150,231,53,-150,233,46,-106,233,46,-150,260,55,-150,231,53,-150,233,46,-106,260,55,-106,233,46,-106,231,53,-150,233,46,-106,236,39,-106,233,46,-150,233,46,-150,236,39,-106,236,39,-150,260,55,-150,233,46,-150,236,39,-106,260,55,-106,236,39,-106,233,46,-150,236,39,-106,241,33,-106,236,39,-150,236,39,-150,241,33,-106,241,33,-150,260,55,-150,236,39,-150,241,33,-106,260,55,-106,241,33,-106,236,39,-150,241,33,-106,247,29,-106,241,33,-150,241,33,-150,247,29,-106,247,29,-150,260,55,-150,241,33,-150,247,29,-106,260,55,-106,247,29,-106,241,33,-150,247,29,-106,254,27,-106,247,29,-150,247,29,-150,254,27,-106,254,27,-150,260,55,-150,247,29,-150,254,27,-106,260,55,-106,254,27,-106,247,29,-150,254,27,-106,262,26,-106,254,27,-150,254,27,-150,262,26,-106,262,26,-150,260,55,-150,254,27,-150,262,26,-106,260,55,-106,262,26,-106,254,27,-150,262,26,-106,269,28,-106,262,26,-150,262,26,-150,269,28,-106,269,28,-150,260,55,-150,262,26,-150,269,28,-106,260,55,-106,269,28,-106,262,26,-150,269,28,-106,276,31,-106,269,28,-150,269,28,-150,276,31,-106,276,31,-150,260,55,-150,269,28,-150,276,31,-106,260,55,-106,276,31,-106,269,28,-150,276,31,-106,282,36,-106,276,31,-150,276,31,-150,282,36,-106,282,36,-150,260,55,-150,276,31,-150,282,36,-106,260,55,-106,282,36,-106,276,31,-150,282,36,-106,286,42,-106,282,36,-150,282,36,-150,286,42,-106,286,42,-150,260,55,-150,282,36,-150,286,42,-106,260,55,-106,286,42,-106,282,36,-150,286,42,-106,288,49,-106,286,42,-150,286,42,-150,288,49,-106,288,49,-150,260,55,-150,286,42,-150,288,49,-106,260,55,-106,288,49,-106,286,42,-150,288,49,-106,289,57,-106,288,49,-150,288,49,-150,289,57,-106,289,57,-150,260,55,-150,288,49,-150,289,57,-106,260,55,-106,289,57,-106,288,49,-138,288,50,-118,288,50,-118,288,60,-138,288,50,-118,288,60,-138,288,60,-138,295,50,-118,295,60,-118,295,50,-138,295,50,-138,295,60,-118,295,60,-138,288,50,-138,295,50,-138,295,60,-138,288,50,-138,295,60,-138,288,60,-118,288,50,-118,288,60,-118,295,60,-118,288,50,-118,295,60,-118,295,50,-138,288,50,-118,288,50,-118,295,50,-138,288,50,-118,295,50,-138,295,50,-138,288,60,-138,295,60,-118,295,60,-138,288,60,-118,295,60,-118,288,60,-138,283,71,-118,283,71,-118,276,78,-138,283,71,-118,276,78,-138,276,78,-138,288,76,-118,281,83,-118,288,76,-138,288,76,-138,281,83,-118,281,83,-138,283,71,-138,288,76,-138,281,83,-138,283,71,-138,281,83,-138,276,78,-118,283,71,-118,276,78,-118,281,83,-118,283,71,-118,281,83,-118,288,76,-138,283,71,-118,283,71,-118,288,76,-138,283,71,-118,288,76,-138,288,76,-138,276,78,-138,281,83,-118,281,83,-138,276,78,-118,281,83,-118,276,78,-138,265,83,-118,265,83,-118,255,83,-138,265,83,-118,255,83,-138,255,83,-138,265,90,-118,255,90,-118,265,90,-138,265,90,-138,255,90,-118,255,90,-138,265,83,-138,265,90,-138,255,90,-138,265,83,-138,255,90,-138,255,83,-118,265,83,-118,255,83,-118,255,90,-118,265,83,-118,255,90,-118,265,90,-138,265,83,-118,265,83,-118,265,90,-138,265,83,-118,265,90,-138,265,90,-138,255,83,-138,255,90,-118,255,90,-138,255,83,-118,255,90,-118,255,83,-138,244,78,-118,244,78,-118,237,71,-138,244,78,-118,237,71,-138,237,71,-138,239,83,-118,232,76,-118,239,83,-138,239,83,-138,232,76,-118,232,76,-138,244,78,-138,239,83,-138,232,76,-138,244,78,-138,232,76,-138,237,71,-118,244,78,-118,237,71,-118,232,76,-118,244,78,-118,232,76,-118,239,83,-138,244,78,-118,244,78,-118,239,83,-138,244,78,-118,239,83,-138,239,83,-138,237,71,-138,232,76,-118,232,76,-138,237,71,-118,232,76,-118,237,71,-138,232,60,-118,232,60,-118,232,50,-138,232,60,-118,232,50,-138,232,50,-138,225,60,-118,225,50,-118,225,60,-138,225,60,-138,225,50,-118,225,50,-138,232,60,-138,225,60,-138,225,50,-138,232,60,-138,225,50,-138,232,50,-118,232,60,-118,232,50,-118,225,50,-118,232,60,-118,225,50,-118,225,60,-138,232,60,-118,232,60,-118,225,60,-138,232,60,-118,225,60,-138,225,60,-138,232,50,-138,225,50,-118,225,50,-138,232,50,-118,225,50,-118,232,50,-138,237,39,-118,237,39,-118,244,32,-138,237,39,-118,244,32,-138,244,32,-138,232,34,-118,239,27,-118,232,34,-138,232,34,-138,239,27,-118,239,27,-138,237,39,-138,232,34,-138,239,27,-138,237,39,-138,239,27,-138,244,32,-118,237,39,-118,244,32,-118,239,27,-118,237,39,-118,239,27,-118,232,34,-138,237,39,-118,237,39,-118,232,34,-138,237,39,-118,232,34,-138,232,34,-138,244,32,-138,239,27,-118,239,27,-138,244,32,-118,239,27,-118,244,32,-138,255,27,-118,255,27,-118,265,27,-138,255,27,-118,265,27,-138,265,27,-138,255,20,-118,265,20,-118,255,20,-138,255,20,-138,265,20,-118,265,20,-138,255,27,-138,255,20,-138,265,20,-138,255,27,-138,265,20,-138,265,27,-118,255,27,-118,265,27,-118,265,20,-118,255,27,-118,265,20,-118,255,20,-138,255,27,-118,255,27,-118,255,20,-138,255,27,-118,255,20,-138,255,20,-138,265,27,-138,265,20,-118,265,20,-138,265,27,-118,265,20,-118,265,27,-138,276,32,-118,276,32,-118,283,39,-138,276,32,-118,283,39,-138,283,39,-138,281,27,-118,288,34,-118,281,27,-138,281,27,-138,288,34,-118,288,34,-138,276,32,-138,281,27,-138,288,34,-138,276,32,-138,288,34,-138,283,39,-118,276,32,-118,283,39,-118,288,34,-118,276,32,-118,288,34,-118,281,27,-138,276,32,-118,276,32,-118,281,27,-138,276,32,-118,281,27,-138,281,27,-138,283,39,-138,288,34,-118,288,34,-138,283,39,-118,288,34,-118,283,39],[21,"s",-150,-232,62,-106,-234,71,-106,-232,62,-150,-232,62,-150,-234,71,-106,-234,71,-150,-260,60,-150,-232,62,-150,-234,71,-106,-260,60,-106,-234,71,-106,-232,62,-150,-234,71,-106,-239,78,-106,-234,71,-150,-234,71,-150,-239,78,-106,-239,78,-150,-260,60,-150,-234,71,-150,-239,78,-106,-260,60,-106,-239,78,-106,-234,71,-150,-239,78,-106,-245,84,-106,-239,78,-150,-239,78,-150,-245,84,-106,-245,84,-150,-260,60,-150,-239,78,-150,-245,84,-106,-260,60,-106,-245,84,-106,-239,78,-150,-245,84,-106,-253,87,-106,-245,84,-150,-245,84,-150,-253,87,-106,-253,87,-150,-260,60,-150,-245,84,-150,-253,87,-106,-260,60,-106,-253,87,-106,-245,84,-150,-253,87,-106,-262,88,-106,-253,87,-150,-253,87,-150,-262,88,-106,-262,88,-150,-260,60,-150,-253,87,-150,-262,88,-106,-260,60,-106,-262,88,-106,-253,87,-150,-262,88,-106,-271,86,-106,-262,88,-150,-262,88,-150,-271,86,-106,-271,86,-150,-260,60,-150,-262,88,-150,-271,86,-106,-260,60,-106,-271,86,-106,-262,88,-150,-271,86,-106,-278,81,-106,-271,86,-150,-271,86,-150,-278,81,-106,-278,81,-150,-260,60,-150,-271,86,-150,-278,81,-106,-260,60,-106,-278,81,-106,-271,86,-150,-278,81,-106,-284,75,-106,-278,81,-150,-278,81,-150,-284,75,-106,-284,75,-150,-260,60,-150,-278,81,-150,-284,75,-106,-260,60,-106,-284,75,-106,-278,81,-150,-284,75,-106,-287,67,-106,-284,75,-150,-284,75,-150,-287,67,-106,-287,67,-150,-260,60,-150,-284,75,-150,-287,67,-106,-260,60,-106,-287,67,-106,-284,75,-150,-287,67,-106,-288,58,-106,-287,67,-150,-287,67,-150,-288,58,-106,-288,58,-150,-260,60,-150,-287,67,-150,-288,58,-106,-260,60,-106,-288,58,-106,-287,67,-150,-288,58,-106,-286,49,-106,-288,58,-150,-288,58,-150,-286,49,-106,-286,49,-150,-260,60,-150,-288,58,-150,-286,49,-106,-260,60,-106,-286,49,-106,-288,58,-150,-286,49,-106,-281,42,-106,-286,49,-150,-286,49,-150,-281,42,-106,-281,42,-150,-260,60,-150,-286,49,-150,-281,42,-106,-260,60,-106,-281,42,-106,-286,49,-150,-281,42,-106,-275,36,-106,-281,42,-150,-281,42,-150,-275,36,-106,-275,36,-150,-260,60,-150,-281,42,-150,-275,36,-106,-260,60,-106,-275,36,-106,-281,42,-150,-275,36,-106,-267,33,-106,-275,36,-150,-275,36,-150,-267,33,-106,-267,33,-150,-260,60,-150,-275,36,-150,-267,33,-106,-260,60,-106,-267,33,-106,-275,36,-150,-267,33,-106,-258,32,-106,-267,33,-150,-267,33,-150,-258,32,-106,-258,32,-150,-260,60,-150,-267,33,-150,-258,32,-106,-260,60,-106,-258,32,-106,-267,33,-150,-258,32,-106,-249,34,-106,-258,32,-150,-258,32,-150,-249,34,-106,-249,34,-150,-260,60,-150,-258,32,-150,-249,34,-106,-260,60,-106,-249,34,-106,-258,32,-150,-249,34,-106,-242,39,-106,-249,34,-150,-249,34,-150,-242,39,-106,-242,39,-150,-260,60,-150,-249,34,-150,-242,39,-106,-260,60,-106,-242,39,-106,-249,34,-150,-242,39,-106,-236,45,-106,-242,39,-150,-242,39,-150,-236,45,-106,-236,45,-150,-260,60,-150,-242,39,-150,-236,45,-106,-260,60,-106,-236,45,-106,-242,39,-150,-236,45,-106,-233,53,-106,-236,45,-150,-236,45,-150,-233,53,-106,-233,53,-150,-260,60,-150,-236,45,-150,-233,53,-106,-260,60,-106,-233,53,-106,-236,45,-150,-233,53,-106,-232,62,-106,-233,53,-150,-233,53,-150,-232,62,-106,-232,62,-150,-260,60,-150,-233,53,-150,-232,62,-106,-260,60,-106,-232,62,-106,-233,53],[22,"k",103,-260,108,153,-260,108,153,-282,103,103,-260,108,153,-282,103,103,-282,103,103,-260,95,103,-276,91,153,-276,91,103,-260,95,153,-276,91,153,-260,95,103,-260,108,103,-282,103,103,-276,91,103,-260,108,103,-276,91,103,-260,95,153,-260,108,153,-260,95,153,-276,91,153,-260,108,153,-276,91,153,-282,103,103,-260,108,153,-260,108,153,-260,95,103,-260,108,153,-260,95,103,-260,95,103,-282,103,153,-276,91,153,-282,103,103,-282,103,103,-276,91,153,-276,91,103,-282,103,153,-282,103,153,-299,89,103,-282,103,153,-299,89,103,-299,89,103,-276,91,103,-289,81,153,-289,81,103,-276,91,153,-289,81,153,-276,91,103,-282,103,103,-299,89,103,-289,81,103,-282,103,103,-289,81,103,-276,91,153,-282,103,153,-276,91,153,-289,81,153,-282,103,153,-289,81,153,-299,89,103,-282,103,153,-282,103,153,-276,91,103,-282,103,153,-276,91,103,-276,91,103,-299,89,153,-289,81,153,-299,89,103,-299,89,103,-289,81,153,-289,81,103,-299,89,153,-299,89,153,-309,69,103,-299,89,153,-309,69,103,-309,69,103,-289,81,103,-296,66,153,-296,66,103,-289,81,153,-296,66,153,-289,81,103,-299,89,103,-309,69,103,-296,66,103,-299,89,103,-296,66,103,-289,81,153,-299,89,153,-289,81,153,-296,66,153,-299,89,153,-296,66,153,-309,69,103,-299,89,153,-299,89,153,-289,81,103,-299,89,153,-289,81,103,-289,81,103,-309,69,153,-296,66,153,-309,69,103,-309,69,103,-296,66,153,-296,66,103,-309,69,153,-309,69,153,-309,47,103,-309,69,153,-309,47,103,-309,47,103,-296,66,103,-296,50,153,-296,50,103,-296,66,153,-296,50,153,-296,66,103,-309,69,103,-309,47,103,-296,50,103,-309,69,103,-296,50,103,-296,66,153,-309,69,153,-296,66,153,-296,50,153,-309,69,153,-296,50,153,-309,47,103,-309,69,153,-309,69,153,-296,66,103,-309,69,153,-296,66,103,-296,66,103,-309,47,153,-296,50,153,-309,47,103,-309,47,103,-296,50,153,-296,50,103,-309,47,153,-309,47,153,-299,27,103,-309,47,153,-299,27,103,-299,27,103,-296,50,103,-289,35,153,-289,35,103,-296,50,153,-289,35,153,-296,50,103,-309,47,103,-299,27,103,-289,35,103,-309,47,103,-289,35,103,-296,50,153,-309,47,153,-296,50,153,-289,35,153,-309,47,153,-289,35,153,-299,27,103,-309,47,153,-309,47,153,-296,50,103,-309,47,153,-296,50,103,-296,50,103,-299,27,153,-289,35,153,-299,27,103,-299,27,103,-289,35,153,-289,35,103,-299,27,153,-299,27,153,-282,13,103,-299,27,153,-282,13,103,-282,13,103,-289,35,103,-276,25,153,-276,25,103,-289,35,153,-276,25,153,-289,35,103,-299,27,103,-282,13,103,-276,25,103,-299,27,103,-276,25,103,-289,35,153,-299,27,153,-289,35,153,-276,25,153,-299,27,153,-276,25,153,-282,13,103,-299,27,153,-299,27,153,-289,35,103,-299,27,153,-289,35,103,-289,35,103,-282,13,153,-276,25,153,-282,13,103,-282,13,103,-276,25,153,-276,25,103,-282,13,153,-282,13,153,-260,8,103,-282,13,153,-260,8,103,-260,8,103,-276,25,103,-260,21,153,-260,21,103,-276,25,153,-260,21,153,-276,25,103,-282,13,103,-260,8,103,-260,21,103,-282,13,103,-260,21,103,-276,25,153,-282,13,153,-276,25,153,-260,21,153,-282,13,153,-260,21,153,-260,8,103,-282,13,153,-282,13,153,-276,25,103,-282,13,153,-276,25,103,-276,25,103,-260,8,153,-260,21,153,-260,8,103,-260,8,103,-260,21,153,-260,21,103,-260,8,153,-260,8,153,-137,8,103,-260,8,153,-137,8,103,-137,8,103,-260,21,103,-137,21,153,-137,21,103,-260,21,153,-137,21,153,-260,21,103,-260,8,103,-137,8,103,-137,21,103,-260,8,103,-137,21,103,-260,21,153,-260,8,153,-260,21,153,-137,21,153,-260,8,153,-137,21,153,-137,8,103,-260,8,153,-260,8,153,-260,21,103,-260,8,153,-260,21,103,-260,21,103,-137,8,153,-137,21,153,-137,8,103,-137,8,103,-137,21,153,-137,21,103,-137,8,153,-137,8,153,0,8,103,-137,8,153,0,8,103,0,8,103,-137,21,103,0,21,153,0,21,103,-137,21,153,0,21,153,-137,21,103,-137,8,103,0,8,103,0,21,103,-137,8,103,0,21,103,-137,21,153,-137,8,153,-137,21,153,0,21,153,-137,8,153,0,21,153,0,8,103,-137,8,153,-137,8,153,-137,21,103,-137,8,153,-137,21,103,-137,21,103,0,8,153,0,21,153,0,8,103,0,8,103,0,21,153,0,21,103,0,8,153,0,8,153,137,8,103,0,8,153,137,8,103,137,8,103,0,21,103,137,21,153,137,21,103,0,21,153,137,21,153,0,21,103,0,8,103,137,8,103,137,21,103,0,8,103,137,21,103,0,21,153,0,8,153,0,21,153,137,21,153,0,8,153,137,21,153,137,8,103,0,8,153,0,8,153,0,21,103,0,8,153,0,21,103,0,21,103,137,8,153,137,21,153,137,8,103,137,8,103,137,21,153,137,21,103,137,8,153,137,8,153,260,8,103,137,8,153,260,8,103,260,8,103,137,21,103,260,21,153,260,21,103,137,21,153,260,21,153,137,21,103,137,8,103,260,8,103,260,21,103,137,8,103,260,21,103,137,21,153,137,8,153,137,21,153,260,21,153,137,8,153,260,21,153,260,8,103,137,8,153,137,8,153,137,21,103,137,8,153,137,21,103,137,21,103,260,8,153,260,21,153,260,8,103,260,8,103,260,21,153,260,21,103,260,8,153,260,8,153,282,13,103,260,8,153,282,13,103,282,13,103,260,21,103,276,25,153,276,25,103,260,21,153,276,25,153,260,21,103,260,8,103,282,13,103,276,25,103,260,8,103,276,25,103,260,21,153,260,8,153,260,21,153,276,25,153,260,8,153,276,25,153,282,13,103,260,8,153,260,8,153,260,21,103,260,8,153,260,21,103,260,21,103,282,13,153,276,25,153,282,13,103,282,13,103,276,25,153,276,25,103,282,13,153,282,13,153,299,27,103,282,13,153,299,27,103,299,27,103,276,25,103,289,35,153,289,35,103,276,25,153,289,35,153,276,25,103,282,13,103,299,27,103,289,35,103,282,13,103,289,35,103,276,25,153,282,13,153,276,25,153,289,35,153,282,13,153,289,35,153,299,27,103,282,13,153,282,13,153,276,25,103,282,13,153,276,25,103,276,25,103,299,27,153,289,35,153,299,27,103,299,27,103,289,35,153,289,35,103,299,27,153,299,27,153,309,47,103,299,27,153,309,47,103,309,47,103,289,35,103,296,50,153,296,50,103,289,35,153,296,50,153,289,35,103,299,27,103,309,47,103,296,50,103,299,27,103,296,50,103,289,35,153,299,27,153,289,35,153,296,50,153,299,27,153,296,50,153,309,47,103,299,27,153,299,27,153,289,35,103,299,27,153,289,35,103,289,35,103,309,47,153,296,50,153,309,47,103,309,47,103,296,50,153,296,50,103,309,47,153,309,47,153,309,69,103,309,47,153,309,69,103,309,69,103,296,50,103,296,66,153,296,66,103,296,50,153,296,66,153,296,50,103,309,47,103,309,69,103,296,66,103,309,47,103,296,66,103,296,50,153,309,47,153,296,50,153,296,66,153,309,47,153,296,66,153,309,69,103,309,47,153,309,47,153,296,50,103,309,47,153,296,50,103,296,50,103,309,69,153,296,66,153,309,69,103,309,69,103,296,66,153,296,66,103,309,69,153,309,69,153,299,89,103,309,69,153,299,89,103,299,89,103,296,66,103,289,81,153,289,81,103,296,66,153,289,81,153,296,66,103,309,69,103,299,89,103,289,81,103,309,69,103,289,81,103,296,66,153,309,69,153,296,66,153,289,81,153,309,69,153,289,81,153,299,89,103,309,69,153,309,69,153,296,66,103,309,69,153,296,66,103,296,66,103,299,89,153,289,81,153,299,89,103,299,89,103,289,81,153,289,81,103,299,89,153,299,89,153,282,103,103,299,89,153,282,103,103,282,103,103,289,81,103,276,91,153,276,91,103,289,81,153,276,91,153,289,81,103,299,89,103,282,103,103,276,91,103,299,89,103,276,91,103,289,81,153,299,89,153,289,81,153,276,91,153,299,89,153,276,91,153,282,103,103,299,89,153,299,89,153,289,81,103,299,89,153,289,81,103,289,81,103,282,103,153,276,91,153,282,103,103,282,103,103,276,91,153,276,91,103,282,103,153,282,103,153,260,108,103,282,103,153,260,108,103,260,108,103,276,91,103,260,95,153,260,95,103,276,91,153,260,95,153,276,91,103,282,103,103,260,108,103,260,95,103,282,103,103,260,95,103,276,91,153,282,103,153,276,91,153,260,95,153,282,103,153,260,95,153,260,108,103,282,103,153,282,103,153,276,91,103,282,103,153,276,91,103,276,91,103,260,108,153,260,95,153,260,108,103,260,108,103,260,95,153,260,95,103,260,108,153,260,108,153,137,108,103,260,108,153,137,108,103,137,108,103,260,95,103,137,95,153,137,95,103,260,95,153,137,95,153,260,95,103,260,108,103,137,108,103,137,95,103,260,108,103,137,95,103,260,95,153,260,108,153,260,95,153,137,95,153,260,108,153,137,95,153,137,108,103,260,108,153,260,108,153,260,95,103,260,108,153,260,95,103,260,95,103,137,108,153,137,95,153,137,108,103,137,108,103,137,95,153,137,95,103,137,108,153,137,108,153,0,108,103,137,108,153,0,108,103,0,108,103,137,95,103,0,95,153,0,95,103,137,95,153,0,95,153,137,95,103,137,108,103,0,108,103,0,95,103,137,108,103,0,95,103,137,95,153,137,108,153,137,95,153,0,95,153,137,108,153,0,95,153,0,108,103,137,108,153,137,108,153,137,95,103,137,108,153,137,95,103,137,95,103,0,108,153,0,95,153,0,108,103,0,108,103,0,95,153,0,95,103,0,108,153,0,108,153,-137,108,103,0,108,153,-137,108,103,-137,108,103,0,95,103,-137,95,153,-137,95,103,0,95,153,-137,95,153,0,95,103,0,108,103,-137,108,103,-137,95,103,0,108,103,-137,95,103,0,95,153,0,108,153,0,95,153,-137,95,153,0,108,153,-137,95,153,-137,108,103,0,108,153,0,108,153,0,95,103,0,108,153,0,95,103,0,95,103,-137,108,153,-137,95,153,-137,108,103,-137,108,103,-137,95,153,-137,95,103,-137,108,153,-137,108,153,-260,108,103,-137,108,153,-260,108,103,-260,108,103,-137,95,103,-260,95,153,-260,95,103,-137,95,153,-260,95,153,-137,95,103,-137,108,103,-260,108,103,-260,95,103,-137,108,103,-260,95,103,-137,95,153,-137,108,153,-137,95,153,-260,95,153,-137,108,153,-260,95,153,-260,108,103,-137,108,153,-137,108,153,-137,95,103,-137,108,153,-137,95,103,-137,95,103,-260,108,153,-260,95,153,-260,108,103,-260,108,103,-260,95,153,-260,95],[23,"o",96,-305,113,96,335,113,160,335,113,96,-305,113,160,335,113,160,-305,113,96,-305,120,160,-305,120,160,335,120,96,-305,120,160,335,120,96,335,120,96,-305,113,160,-305,113,160,-305,120,96,-305,113,160,-305,120,96,-305,120,160,335,113,96,335,113,96,335,120,160,335,113,96,335,120,160,335,120,96,-305,113,96,-305,120,96,335,120,96,-305,113,96,335,120,96,335,113,160,-305,113,160,335,113,160,335,120,160,-305,113,160,335,120,160,-305,120],[24,"g",108,-168,45,148,-170,54,148,-168,45,108,-168,45,108,-170,54,148,-170,54,108,-210,42,108,-168,45,108,-170,54,148,-210,42,148,-170,54,148,-168,45,108,-170,54,148,-174,64,148,-170,54,108,-170,54,108,-174,64,148,-174,64,108,-210,42,108,-170,54,108,-174,64,148,-210,42,148,-174,64,148,-170,54,108,-174,64,148,-180,72,148,-174,64,108,-174,64,108,-180,72,148,-180,72,108,-210,42,108,-174,64,108,-180,72,148,-210,42,148,-180,72,148,-174,64,108,-180,72,148,-188,78,148,-180,72,108,-180,72,108,-188,78,148,-188,78,108,-210,42,108,-180,72,108,-188,78,148,-210,42,148,-188,78,148,-180,72,108,-188,78,148,-198,82,148,-188,78,108,-188,78,108,-198,82,148,-198,82,108,-210,42,108,-188,78,108,-198,82,148,-210,42,148,-198,82,148,-188,78,108,-198,82,148,-207,84,148,-198,82,108,-198,82,108,-207,84,148,-207,84,108,-210,42,108,-198,82,108,-207,84,148,-210,42,148,-207,84,148,-198,82,108,-207,84,148,-218,83,148,-207,84,108,-207,84,108,-218,83,148,-218,83,108,-210,42,108,-207,84,108,-218,83,148,-210,42,148,-218,83,148,-207,84,108,-218,83,148,-227,80,148,-218,83,108,-218,83,108,-227,80,148,-227,80,108,-210,42,108,-218,83,108,-227,80,148,-210,42,148,-227,80,148,-218,83,108,-227,80,148,-236,75,148,-227,80,108,-227,80,108,-236,75,148,-236,75,108,-210,42,108,-227,80,108,-236,75,148,-210,42,148,-236,75,148,-227,80,108,-236,75,148,-243,68,148,-236,75,108,-236,75,108,-243,68,148,-243,68,108,-210,42,108,-236,75,108,-243,68,148,-210,42,148,-243,68,148,-236,75,108,-243,68,148,-248,59,148,-243,68,108,-243,68,108,-248,59,148,-248,59,108,-210,42,108,-243,68,108,-248,59,148,-210,42,148,-248,59,148,-243,68,108,-248,59,148,-251,50,148,-248,59,108,-248,59,108,-251,50,148,-251,50,108,-210,42,108,-248,59,108,-251,50,148,-210,42,148,-251,50,148,-248,59,108,-251,50,148,-252,39,148,-251,50,108,-251,50,108,-252,39,148,-252,39,108,-210,42,108,-251,50,108,-252,39,148,-210,42,148,-252,39,148,-251,50,108,-252,39,148,-250,30,148,-252,39,108,-252,39,108,-250,30,148,-250,30,108,-210,42,108,-252,39,108,-250,30,148,-210,42,148,-250,30,148,-252,39,108,-250,30,148,-246,20,148,-250,30,108,-250,30,108,-246,20,148,-246,20,108,-210,42,108,-250,30,108,-246,20,148,-210,42,148,-246,20,148,-250,30,108,-246,20,148,-240,12,148,-246,20,108,-246,20,108,-240,12,148,-240,12,108,-210,42,108,-246,20,108,-240,12,148,-210,42,148,-240,12,148,-246,20,108,-240,12,148,-232,6,148,-240,12,108,-240,12,108,-232,6,148,-232,6,108,-210,42,108,-240,12,108,-232,6,148,-210,42,148,-232,6,148,-240,12,108,-232,6,148,-222,2,148,-232,6,108,-232,6,108,-222,2,148,-222,2,108,-210,42,108,-232,6,108,-222,2,148,-210,42,148,-222,2,148,-232,6,108,-222,2,148,-213,0,148,-222,2,108,-222,2,108,-213,0,148,-213,0,108,-210,42,108,-222,2,108,-213,0,148,-210,42,148,-213,0,148,-222,2,108,-213,0,148,-202,1,148,-213,0,108,-213,0,108,-202,1,148,-202,1,108,-210,42,108,-213,0,108,-202,1,148,-210,42,148,-202,1,148,-213,0,108,-202,1,148,-193,4,148,-202,1,108,-202,1,108,-193,4,148,-193,4,108,-210,42,108,-202,1,108,-193,4,148,-210,42,148,-193,4,148,-202,1,108,-193,4,148,-184,9,148,-193,4,108,-193,4,108,-184,9,148,-184,9,108,-210,42,108,-193,4,108,-184,9,148,-210,42,148,-184,9,148,-193,4,108,-184,9,148,-177,16,148,-184,9,108,-184,9,108,-177,16,148,-177,16,108,-210,42,108,-184,9,108,-177,16,148,-210,42,148,-177,16,148,-184,9,108,-177,16,148,-172,25,148,-177,16,108,-177,16,108,-172,25,148,-172,25,108,-210,42,108,-177,16,108,-172,25,148,-210,42,148,-172,25,148,-177,16,108,-172,25,148,-169,34,148,-172,25,108,-172,25,108,-169,34,148,-169,34,108,-210,42,108,-172,25,108,-169,34,148,-210,42,148,-169,34,148,-172,25,108,-169,34,148,-168,45,148,-169,34,108,-169,34,108,-168,45,148,-168,45,108,-210,42,108,-169,34,108,-168,45,148,-210,42,148,-168,45,148,-169,34],[25,"s",105,-190,44,151,-192,51,151,-190,44,105,-190,44,105,-192,51,151,-192,51,105,-210,42,105,-190,44,105,-192,51,151,-210,42,151,-192,51,151,-190,44,105,-192,51,151,-197,57,151,-192,51,105,-192,51,105,-197,57,151,-197,57,105,-210,42,105,-192,51,105,-197,57,151,-210,42,151,-197,57,151,-192,51,105,-197,57,151,-204,61,151,-197,57,105,-197,57,105,-204,61,151,-204,61,105,-210,42,105,-197,57,105,-204,61,151,-210,42,151,-204,61,151,-197,57,105,-204,61,151,-212,62,151,-204,61,105,-204,61,105,-212,62,151,-212,62,105,-210,42,105,-204,61,105,-212,62,151,-210,42,151,-212,62,151,-204,61,105,-212,62,151,-219,60,151,-212,62,105,-212,62,105,-219,60,151,-219,60,105,-210,42,105,-212,62,105,-219,60,151,-210,42,151,-219,60,151,-212,62,105,-219,60,151,-225,55,151,-219,60,105,-219,60,105,-225,55,151,-225,55,105,-210,42,105,-219,60,105,-225,55,151,-210,42,151,-225,55,151,-219,60,105,-225,55,151,-229,48,151,-225,55,105,-225,55,105,-229,48,151,-229,48,105,-210,42,105,-225,55,105,-229,48,151,-210,42,151,-229,48,151,-225,55,105,-229,48,151,-230,40,151,-229,48,105,-229,48,105,-230,40,151,-230,40,105,-210,42,105,-229,48,105,-230,40,151,-210,42,151,-230,40,151,-229,48,105,-230,40,151,-228,33,151,-230,40,105,-230,40,105,-228,33,151,-228,33,105,-210,42,105,-230,40,105,-228,33,151,-210,42,151,-228,33,151,-230,40,105,-228,33,151,-223,27,151,-228,33,105,-228,33,105,-223,27,151,-223,27,105,-210,42,105,-228,33,105,-223,27,151,-210,42,151,-223,27,151,-228,33,105,-223,27,151,-216,23,151,-223,27,105,-223,27,105,-216,23,151,-216,23,105,-210,42,105,-223,27,105,-216,23,151,-210,42,151,-216,23,151,-223,27,105,-216,23,151,-208,22,151,-216,23,105,-216,23,105,-208,22,151,-208,22,105,-210,42,105,-216,23,105,-208,22,151,-210,42,151,-208,22,151,-216,23,105,-208,22,151,-201,24,151,-208,22,105,-208,22,105,-201,24,151,-201,24,105,-210,42,105,-208,22,105,-201,24,151,-210,42,151,-201,24,151,-208,22,105,-201,24,151,-195,29,151,-201,24,105,-201,24,105,-195,29,151,-195,29,105,-210,42,105,-201,24,105,-195,29,151,-210,42,151,-195,29,151,-201,24,105,-195,29,151,-191,36,151,-195,29,105,-195,29,105,-191,36,151,-191,36,105,-210,42,105,-195,29,105,-191,36,151,-210,42,151,-191,36,151,-195,29,105,-191,36,151,-190,44,151,-191,36,105,-191,36,105,-190,44,151,-190,44,105,-210,42,105,-191,36,105,-190,44,151,-210,42,151,-190,44,151,-191,36],[26,"g",108,-63,45,148,-65,54,148,-63,45,108,-63,45,108,-65,54,148,-65,54,108,-105,42,108,-63,45,108,-65,54,148,-105,42,148,-65,54,148,-63,45,108,-65,54,148,-69,64,148,-65,54,108,-65,54,108,-69,64,148,-69,64,108,-105,42,108,-65,54,108,-69,64,148,-105,42,148,-69,64,148,-65,54,108,-69,64,148,-75,72,148,-69,64,108,-69,64,108,-75,72,148,-75,72,108,-105,42,108,-69,64,108,-75,72,148,-105,42,148,-75,72,148,-69,64,108,-75,72,148,-83,78,148,-75,72,108,-75,72,108,-83,78,148,-83,78,108,-105,42,108,-75,72,108,-83,78,148,-105,42,148,-83,78,148,-75,72,108,-83,78,148,-93,82,148,-83,78,108,-83,78,108,-93,82,148,-93,82,108,-105,42,108,-83,78,108,-93,82,148,-105,42,148,-93,82,148,-83,78,108,-93,82,148,-102,84,148,-93,82,108,-93,82,108,-102,84,148,-102,84,108,-105,42,108,-93,82,108,-102,84,148,-105,42,148,-102,84,148,-93,82,108,-102,84,148,-113,83,148,-102,84,108,-102,84,108,-113,83,148,-113,83,108,-105,42,108,-102,84,108,-113,83,148,-105,42,148,-113,83,148,-102,84,108,-113,83,148,-122,80,148,-113,83,108,-113,83,108,-122,80,148,-122,80,108,-105,42,108,-113,83,108,-122,80,148,-105,42,148,-122,80,148,-113,83,108,-122,80,148,-131,75,148,-122,80,108,-122,80,108,-131,75,148,-131,75,108,-105,42,108,-122,80,108,-131,75,148,-105,42,148,-131,75,148,-122,80,108,-131,75,148,-138,68,148,-131,75,108,-131,75,108,-138,68,148,-138,68,108,-105,42,108,-131,75,108,-138,68,148,-105,42,148,-138,68,148,-131,75,108,-138,68,148,-143,59,148,-138,68,108,-138,68,108,-143,59,148,-143,59,108,-105,42,108,-138,68,108,-143,59,148,-105,42,148,-143,59,148,-138,68,108,-143,59,148,-146,50,148,-143,59,108,-143,59,108,-146,50,148,-146,50,108,-105,42,108,-143,59,108,-146,50,148,-105,42,148,-146,50,148,-143,59,108,-146,50,148,-147,39,148,-146,50,108,-146,50,108,-147,39,148,-147,39,108,-105,42,108,-146,50,108,-147,39,148,-105,42,148,-147,39,148,-146,50,108,-147,39,148,-145,30,148,-147,39,108,-147,39,108,-145,30,148,-145,30,108,-105,42,108,-147,39,108,-145,30,148,-105,42,148,-145,30,148,-147,39,108,-145,30,148,-141,20,148,-145,30,108,-145,30,108,-141,20,148,-141,20,108,-105,42,108,-145,30,108,-141,20,148,-105,42,148,-141,20,148,-145,30,108,-141,20,148,-135,12,148,-141,20,108,-141,20,108,-135,12,148,-135,12,108,-105,42,108,-141,20,108,-135,12,148,-105,42,148,-135,12,148,-141,20,108,-135,12,148,-127,6,148,-135,12,108,-135,12,108,-127,6,148,-127,6,108,-105,42,108,-135,12,108,-127,6,148,-105,42,148,-127,6,148,-135,12,108,-127,6,148,-117,2,148,-127,6,108,-127,6,108,-117,2,148,-117,2,108,-105,42,108,-127,6,108,-117,2,148,-105,42,148,-117,2,148,-127,6,108,-117,2,148,-108,0,148,-117,2,108,-117,2,108,-108,0,148,-108,0,108,-105,42,108,-117,2,108,-108,0,148,-105,42,148,-108,0,148,-117,2,108,-108,0,148,-97,1,148,-108,0,108,-108,0,108,-97,1,148,-97,1,108,-105,42,108,-108,0,108,-97,1,148,-105,42,148,-97,1,148,-108,0,108,-97,1,148,-88,4,148,-97,1,108,-97,1,108,-88,4,148,-88,4,108,-105,42,108,-97,1,108,-88,4,148,-105,42,148,-88,4,148,-97,1,108,-88,4,148,-79,9,148,-88,4,108,-88,4,108,-79,9,148,-79,9,108,-105,42,108,-88,4,108,-79,9,148,-105,42,148,-79,9,148,-88,4,108,-79,9,148,-72,16,148,-79,9,108,-79,9,108,-72,16,148,-72,16,108,-105,42,108,-79,9,108,-72,16,148,-105,42,148,-72,16,148,-79,9,108,-72,16,148,-67,25,148,-72,16,108,-72,16,108,-67,25,148,-67,25,108,-105,42,108,-72,16,108,-67,25,148,-105,42,148,-67,25,148,-72,16,108,-67,25,148,-64,34,148,-67,25,108,-67,25,108,-64,34,148,-64,34,108,-105,42,108,-67,25,108,-64,34,148,-105,42,148,-64,34,148,-67,25,108,-64,34,148,-63,45,148,-64,34,108,-64,34,108,-63,45,148,-63,45,108,-105,42,108,-64,34,108,-63,45,148,-105,42,148,-63,45,148,-64,34],[27,"s",105,-85,44,151,-87,51,151,-85,44,105,-85,44,105,-87,51,151,-87,51,105,-105,42,105,-85,44,105,-87,51,151,-105,42,151,-87,51,151,-85,44,105,-87,51,151,-92,57,151,-87,51,105,-87,51,105,-92,57,151,-92,57,105,-105,42,105,-87,51,105,-92,57,151,-105,42,151,-92,57,151,-87,51,105,-92,57,151,-99,61,151,-92,57,105,-92,57,105,-99,61,151,-99,61,105,-105,42,105,-92,57,105,-99,61,151,-105,42,151,-99,61,151,-92,57,105,-99,61,151,-107,62,151,-99,61,105,-99,61,105,-107,62,151,-107,62,105,-105,42,105,-99,61,105,-107,62,151,-105,42,151,-107,62,151,-99,61,105,-107,62,151,-114,60,151,-107,62,105,-107,62,105,-114,60,151,-114,60,105,-105,42,105,-107,62,105,-114,60,151,-105,42,151,-114,60,151,-107,62,105,-114,60,151,-120,55,151,-114,60,105,-114,60,105,-120,55,151,-120,55,105,-105,42,105,-114,60,105,-120,55,151,-105,42,151,-120,55,151,-114,60,105,-120,55,151,-124,48,151,-120,55,105,-120,55,105,-124,48,151,-124,48,105,-105,42,105,-120,55,105,-124,48,151,-105,42,151,-124,48,151,-120,55,105,-124,48,151,-125,40,151,-124,48,105,-124,48,105,-125,40,151,-125,40,105,-105,42,105,-124,48,105,-125,40,151,-105,42,151,-125,40,151,-124,48,105,-125,40,151,-123,33,151,-125,40,105,-125,40,105,-123,33,151,-123,33,105,-105,42,105,-125,40,105,-123,33,151,-105,42,151,-123,33,151,-125,40,105,-123,33,151,-118,27,151,-123,33,105,-123,33,105,-118,27,151,-118,27,105,-105,42,105,-123,33,105,-118,27,151,-105,42,151,-118,27,151,-123,33,105,-118,27,151,-111,23,151,-118,27,105,-118,27,105,-111,23,151,-111,23,105,-105,42,105,-118,27,105,-111,23,151,-105,42,151,-111,23,151,-118,27,105,-111,23,151,-103,22,151,-111,23,105,-111,23,105,-103,22,151,-103,22,105,-105,42,105,-111,23,105,-103,22,151,-105,42,151,-103,22,151,-111,23,105,-103,22,151,-96,24,151,-103,22,105,-103,22,105,-96,24,151,-96,24,105,-105,42,105,-103,22,105,-96,24,151,-105,42,151,-96,24,151,-103,22,105,-96,24,151,-90,29,151,-96,24,105,-96,24,105,-90,29,151,-90,29,105,-105,42,105,-96,24,105,-90,29,151,-105,42,151,-90,29,151,-96,24,105,-90,29,151,-86,36,151,-90,29,105,-90,29,105,-86,36,151,-86,36,105,-105,42,105,-90,29,105,-86,36,151,-105,42,151,-86,36,151,-90,29,105,-86,36,151,-85,44,151,-86,36,105,-86,36,105,-85,44,151,-85,44,105,-105,42,105,-86,36,105,-85,44,151,-105,42,151,-85,44,151,-86,36],[28,"g",108,42,45,148,40,54,148,42,45,108,42,45,108,40,54,148,40,54,108,0,42,108,42,45,108,40,54,148,0,42,148,40,54,148,42,45,108,40,54,148,36,64,148,40,54,108,40,54,108,36,64,148,36,64,108,0,42,108,40,54,108,36,64,148,0,42,148,36,64,148,40,54,108,36,64,148,30,72,148,36,64,108,36,64,108,30,72,148,30,72,108,0,42,108,36,64,108,30,72,148,0,42,148,30,72,148,36,64,108,30,72,148,22,78,148,30,72,108,30,72,108,22,78,148,22,78,108,0,42,108,30,72,108,22,78,148,0,42,148,22,78,148,30,72,108,22,78,148,12,82,148,22,78,108,22,78,108,12,82,148,12,82,108,0,42,108,22,78,108,12,82,148,0,42,148,12,82,148,22,78,108,12,82,148,3,84,148,12,82,108,12,82,108,3,84,148,3,84,108,0,42,108,12,82,108,3,84,148,0,42,148,3,84,148,12,82,108,3,84,148,-8,83,148,3,84,108,3,84,108,-8,83,148,-8,83,108,0,42,108,3,84,108,-8,83,148,0,42,148,-8,83,148,3,84,108,-8,83,148,-17,80,148,-8,83,108,-8,83,108,-17,80,148,-17,80,108,0,42,108,-8,83,108,-17,80,148,0,42,148,-17,80,148,-8,83,108,-17,80,148,-26,75,148,-17,80,108,-17,80,108,-26,75,148,-26,75,108,0,42,108,-17,80,108,-26,75,148,0,42,148,-26,75,148,-17,80,108,-26,75,148,-33,68,148,-26,75,108,-26,75,108,-33,68,148,-33,68,108,0,42,108,-26,75,108,-33,68,148,0,42,148,-33,68,148,-26,75,108,-33,68,148,-38,59,148,-33,68,108,-33,68,108,-38,59,148,-38,59,108,0,42,108,-33,68,108,-38,59,148,0,42,148,-38,59,148,-33,68,108,-38,59,148,-41,50,148,-38,59,108,-38,59,108,-41,50,148,-41,50,108,0,42,108,-38,59,108,-41,50,148,0,42,148,-41,50,148,-38,59,108,-41,50,148,-42,39,148,-41,50,108,-41,50,108,-42,39,148,-42,39,108,0,42,108,-41,50,108,-42,39,148,0,42,148,-42,39,148,-41,50,108,-42,39,148,-40,30,148,-42,39,108,-42,39,108,-40,30,148,-40,30,108,0,42,108,-42,39,108,-40,30,148,0,42,148,-40,30,148,-42,39,108,-40,30,148,-36,20,148,-40,30,108,-40,30,108,-36,20,148,-36,20,108,0,42,108,-40,30,108,-36,20,148,0,42,148,-36,20,148,-40,30,108,-36,20,148,-30,12,148,-36,20,108,-36,20,108,-30,12,148,-30,12,108,0,42,108,-36,20,108,-30,12,148,0,42,148,-30,12,148,-36,20,108,-30,12,148,-22,6,148,-30,12,108,-30,12,108,-22,6,148,-22,6,108,0,42,108,-30,12,108,-22,6,148,0,42,148,-22,6,148,-30,12,108,-22,6,148,-12,2,148,-22,6,108,-22,6,108,-12,2,148,-12,2,108,0,42,108,-22,6,108,-12,2,148,0,42,148,-12,2,148,-22,6,108,-12,2,148,-3,0,148,-12,2,108,-12,2,108,-3,0,148,-3,0,108,0,42,108,-12,2,108,-3,0,148,0,42,148,-3,0,148,-12,2,108,-3,0,148,8,1,148,-3,0,108,-3,0,108,8,1,148,8,1,108,0,42,108,-3,0,108,8,1,148,0,42,148,8,1,148,-3,0,108,8,1,148,17,4,148,8,1,108,8,1,108,17,4,148,17,4,108,0,42,108,8,1,108,17,4,148,0,42,148,17,4,148,8,1,108,17,4,148,26,9,148,17,4,108,17,4,108,26,9,148,26,9,108,0,42,108,17,4,108,26,9,148,0,42,148,26,9,148,17,4,108,26,9,148,33,16,148,26,9,108,26,9,108,33,16,148,33,16,108,0,42,108,26,9,108,33,16,148,0,42,148,33,16,148,26,9,108,33,16,148,38,25,148,33,16,108,33,16,108,38,25,148,38,25,108,0,42,108,33,16,108,38,25,148,0,42,148,38,25,148,33,16,108,38,25,148,41,34,148,38,25,108,38,25,108,41,34,148,41,34,108,0,42,108,38,25,108,41,34,148,0,42,148,41,34,148,38,25,108,41,34,148,42,45,148,41,34,108,41,34,108,42,45,148,42,45,108,0,42,108,41,34,108,42,45,148,0,42,148,42,45,148,41,34],[29,"s",105,20,44,151,18,51,151,20,44,105,20,44,105,18,51,151,18,51,105,0,42,105,20,44,105,18,51,151,0,42,151,18,51,151,20,44,105,18,51,151,13,57,151,18,51,105,18,51,105,13,57,151,13,57,105,0,42,105,18,51,105,13,57,151,0,42,151,13,57,151,18,51,105,13,57,151,6,61,151,13,57,105,13,57,105,6,61,151,6,61,105,0,42,105,13,57,105,6,61,151,0,42,151,6,61,151,13,57,105,6,61,151,-2,62,151,6,61,105,6,61,105,-2,62,151,-2,62,105,0,42,105,6,61,105,-2,62,151,0,42,151,-2,62,151,6,61,105,-2,62,151,-9,60,151,-2,62,105,-2,62,105,-9,60,151,-9,60,105,0,42,105,-2,62,105,-9,60,151,0,42,151,-9,60,151,-2,62,105,-9,60,151,-15,55,151,-9,60,105,-9,60,105,-15,55,151,-15,55,105,0,42,105,-9,60,105,-15,55,151,0,42,151,-15,55,151,-9,60,105,-15,55,151,-19,48,151,-15,55,105,-15,55,105,-19,48,151,-19,48,105,0,42,105,-15,55,105,-19,48,151,0,42,151,-19,48,151,-15,55,105,-19,48,151,-20,40,151,-19,48,105,-19,48,105,-20,40,151,-20,40,105,0,42,105,-19,48,105,-20,40,151,0,42,151,-20,40,151,-19,48,105,-20,40,151,-18,33,151,-20,40,105,-20,40,105,-18,33,151,-18,33,105,0,42,105,-20,40,105,-18,33,151,0,42,151,-18,33,151,-20,40,105,-18,33,151,-13,27,151,-18,33,105,-18,33,105,-13,27,151,-13,27,105,0,42,105,-18,33,105,-13,27,151,0,42,151,-13,27,151,-18,33,105,-13,27,151,-6,23,151,-13,27,105,-13,27,105,-6,23,151,-6,23,105,0,42,105,-13,27,105,-6,23,151,0,42,151,-6,23,151,-13,27,105,-6,23,151,2,22,151,-6,23,105,-6,23,105,2,22,151,2,22,105,0,42,105,-6,23,105,2,22,151,0,42,151,2,22,151,-6,23,105,2,22,151,9,24,151,2,22,105,2,22,105,9,24,151,9,24,105,0,42,105,2,22,105,9,24,151,0,42,151,9,24,151,2,22,105,9,24,151,15,29,151,9,24,105,9,24,105,15,29,151,15,29,105,0,42,105,9,24,105,15,29,151,0,42,151,15,29,151,9,24,105,15,29,151,19,36,151,15,29,105,15,29,105,19,36,151,19,36,105,0,42,105,15,29,105,19,36,151,0,42,151,19,36,151,15,29,105,19,36,151,20,44,151,19,36,105,19,36,105,20,44,151,20,44,105,0,42,105,19,36,105,20,44,151,0,42,151,20,44,151,19,36],[30,"g",108,147,45,148,145,54,148,147,45,108,147,45,108,145,54,148,145,54,108,105,42,108,147,45,108,145,54,148,105,42,148,145,54,148,147,45,108,145,54,148,141,64,148,145,54,108,145,54,108,141,64,148,141,64,108,105,42,108,145,54,108,141,64,148,105,42,148,141,64,148,145,54,108,141,64,148,135,72,148,141,64,108,141,64,108,135,72,148,135,72,108,105,42,108,141,64,108,135,72,148,105,42,148,135,72,148,141,64,108,135,72,148,127,78,148,135,72,108,135,72,108,127,78,148,127,78,108,105,42,108,135,72,108,127,78,148,105,42,148,127,78,148,135,72,108,127,78,148,117,82,148,127,78,108,127,78,108,117,82,148,117,82,108,105,42,108,127,78,108,117,82,148,105,42,148,117,82,148,127,78,108,117,82,148,108,84,148,117,82,108,117,82,108,108,84,148,108,84,108,105,42,108,117,82,108,108,84,148,105,42,148,108,84,148,117,82,108,108,84,148,97,83,148,108,84,108,108,84,108,97,83,148,97,83,108,105,42,108,108,84,108,97,83,148,105,42,148,97,83,148,108,84,108,97,83,148,88,80,148,97,83,108,97,83,108,88,80,148,88,80,108,105,42,108,97,83,108,88,80,148,105,42,148,88,80,148,97,83,108,88,80,148,79,75,148,88,80,108,88,80,108,79,75,148,79,75,108,105,42,108,88,80,108,79,75,148,105,42,148,79,75,148,88,80,108,79,75,148,72,68,148,79,75,108,79,75,108,72,68,148,72,68,108,105,42,108,79,75,108,72,68,148,105,42,148,72,68,148,79,75,108,72,68,148,67,59,148,72,68,108,72,68,108,67,59,148,67,59,108,105,42,108,72,68,108,67,59,148,105,42,148,67,59,148,72,68,108,67,59,148,64,50,148,67,59,108,67,59,108,64,50,148,64,50,108,105,42,108,67,59,108,64,50,148,105,42,148,64,50,148,67,59,108,64,50,148,63,39,148,64,50,108,64,50,108,63,39,148,63,39,108,105,42,108,64,50,108,63,39,148,105,42,148,63,39,148,64,50,108,63,39,148,65,30,148,63,39,108,63,39,108,65,30,148,65,30,108,105,42,108,63,39,108,65,30,148,105,42,148,65,30,148,63,39,108,65,30,148,69,20,148,65,30,108,65,30,108,69,20,148,69,20,108,105,42,108,65,30,108,69,20,148,105,42,148,69,20,148,65,30,108,69,20,148,75,12,148,69,20,108,69,20,108,75,12,148,75,12,108,105,42,108,69,20,108,75,12,148,105,42,148,75,12,148,69,20,108,75,12,148,83,6,148,75,12,108,75,12,108,83,6,148,83,6,108,105,42,108,75,12,108,83,6,148,105,42,148,83,6,148,75,12,108,83,6,148,93,2,148,83,6,108,83,6,108,93,2,148,93,2,108,105,42,108,83,6,108,93,2,148,105,42,148,93,2,148,83,6,108,93,2,148,102,0,148,93,2,108,93,2,108,102,0,148,102,0,108,105,42,108,93,2,108,102,0,148,105,42,148,102,0,148,93,2,108,102,0,148,113,1,148,102,0,108,102,0,108,113,1,148,113,1,108,105,42,108,102,0,108,113,1,148,105,42,148,113,1,148,102,0,108,113,1,148,122,4,148,113,1,108,113,1,108,122,4,148,122,4,108,105,42,108,113,1,108,122,4,148,105,42,148,122,4,148,113,1,108,122,4,148,131,9,148,122,4,108,122,4,108,131,9,148,131,9,108,105,42,108,122,4,108,131,9,148,105,42,148,131,9,148,122,4,108,131,9,148,138,16,148,131,9,108,131,9,108,138,16,148,138,16,108,105,42,108,131,9,108,138,16,148,105,42,148,138,16,148,131,9,108,138,16,148,143,25,148,138,16,108,138,16,108,143,25,148,143,25,108,105,42,108,138,16,108,143,25,148,105,42,148,143,25,148,138,16,108,143,25,148,146,34,148,143,25,108,143,25,108,146,34,148,146,34,108,105,42,108,143,25,108,146,34,148,105,42,148,146,34,148,143,25,108,146,34,148,147,45,148,146,34,108,146,34,108,147,45,148,147,45,108,105,42,108,146,34,108,147,45,148,105,42,148,147,45,148,146,34],[31,"s",105,125,44,151,123,51,151,125,44,105,125,44,105,123,51,151,123,51,105,105,42,105,125,44,105,123,51,151,105,42,151,123,51,151,125,44,105,123,51,151,118,57,151,123,51,105,123,51,105,118,57,151,118,57,105,105,42,105,123,51,105,118,57,151,105,42,151,118,57,151,123,51,105,118,57,151,111,61,151,118,57,105,118,57,105,111,61,151,111,61,105,105,42,105,118,57,105,111,61,151,105,42,151,111,61,151,118,57,105,111,61,151,103,62,151,111,61,105,111,61,105,103,62,151,103,62,105,105,42,105,111,61,105,103,62,151,105,42,151,103,62,151,111,61,105,103,62,151,96,60,151,103,62,105,103,62,105,96,60,151,96,60,105,105,42,105,103,62,105,96,60,151,105,42,151,96,60,151,103,62,105,96,60,151,90,55,151,96,60,105,96,60,105,90,55,151,90,55,105,105,42,105,96,60,105,90,55,151,105,42,151,90,55,151,96,60,105,90,55,151,86,48,151,90,55,105,90,55,105,86,48,151,86,48,105,105,42,105,90,55,105,86,48,151,105,42,151,86,48,151,90,55,105,86,48,151,85,40,151,86,48,105,86,48,105,85,40,151,85,40,105,105,42,105,86,48,105,85,40,151,105,42,151,85,40,151,86,48,105,85,40,151,87,33,151,85,40,105,85,40,105,87,33,151,87,33,105,105,42,105,85,40,105,87,33,151,105,42,151,87,33,151,85,40,105,87,33,151,92,27,151,87,33,105,87,33,105,92,27,151,92,27,105,105,42,105,87,33,105,92,27,151,105,42,151,92,27,151,87,33,105,92,27,151,99,23,151,92,27,105,92,27,105,99,23,151,99,23,105,105,42,105,92,27,105,99,23,151,105,42,151,99,23,151,92,27,105,99,23,151,107,22,151,99,23,105,99,23,105,107,22,151,107,22,105,105,42,105,99,23,105,107,22,151,105,42,151,107,22,151,99,23,105,107,22,151,114,24,151,107,22,105,107,22,105,114,24,151,114,24,105,105,42,105,107,22,105,114,24,151,105,42,151,114,24,151,107,22,105,114,24,151,120,29,151,114,24,105,114,24,105,120,29,151,120,29,105,105,42,105,114,24,105,120,29,151,105,42,151,120,29,151,114,24,105,120,29,151,124,36,151,120,29,105,120,29,105,124,36,151,124,36,105,105,42,105,120,29,105,124,36,151,105,42,151,124,36,151,120,29,105,124,36,151,125,44,151,124,36,105,124,36,105,125,44,151,125,44,105,105,42,105,124,36,105,125,44,151,105,42,151,125,44,151,124,36],[32,"g",108,252,45,148,250,54,148,252,45,108,252,45,108,250,54,148,250,54,108,210,42,108,252,45,108,250,54,148,210,42,148,250,54,148,252,45,108,250,54,148,246,64,148,250,54,108,250,54,108,246,64,148,246,64,108,210,42,108,250,54,108,246,64,148,210,42,148,246,64,148,250,54,108,246,64,148,240,72,148,246,64,108,246,64,108,240,72,148,240,72,108,210,42,108,246,64,108,240,72,148,210,42,148,240,72,148,246,64,108,240,72,148,232,78,148,240,72,108,240,72,108,232,78,148,232,78,108,210,42,108,240,72,108,232,78,148,210,42,148,232,78,148,240,72,108,232,78,148,222,82,148,232,78,108,232,78,108,222,82,148,222,82,108,210,42,108,232,78,108,222,82,148,210,42,148,222,82,148,232,78,108,222,82,148,213,84,148,222,82,108,222,82,108,213,84,148,213,84,108,210,42,108,222,82,108,213,84,148,210,42,148,213,84,148,222,82,108,213,84,148,202,83,148,213,84,108,213,84,108,202,83,148,202,83,108,210,42,108,213,84,108,202,83,148,210,42,148,202,83,148,213,84,108,202,83,148,193,80,148,202,83,108,202,83,108,193,80,148,193,80,108,210,42,108,202,83,108,193,80,148,210,42,148,193,80,148,202,83,108,193,80,148,184,75,148,193,80,108,193,80,108,184,75,148,184,75,108,210,42,108,193,80,108,184,75,148,210,42,148,184,75,148,193,80,108,184,75,148,177,68,148,184,75,108,184,75,108,177,68,148,177,68,108,210,42,108,184,75,108,177,68,148,210,42,148,177,68,148,184,75,108,177,68,148,172,59,148,177,68,108,177,68,108,172,59,148,172,59,108,210,42,108,177,68,108,172,59,148,210,42,148,172,59,148,177,68,108,172,59,148,169,50,148,172,59,108,172,59,108,169,50,148,169,50,108,210,42,108,172,59,108,169,50,148,210,42,148,169,50,148,172,59,108,169,50,148,168,39,148,169,50,108,169,50,108,168,39,148,168,39,108,210,42,108,169,50,108,168,39,148,210,42,148,168,39,148,169,50,108,168,39,148,170,30,148,168,39,108,168,39,108,170,30,148,170,30,108,210,42,108,168,39,108,170,30,148,210,42,148,170,30,148,168,39,108,170,30,148,174,20,148,170,30,108,170,30,108,174,20,148,174,20,108,210,42,108,170,30,108,174,20,148,210,42,148,174,20,148,170,30,108,174,20,148,180,12,148,174,20,108,174,20,108,180,12,148,180,12,108,210,42,108,174,20,108,180,12,148,210,42,148,180,12,148,174,20,108,180,12,148,188,6,148,180,12,108,180,12,108,188,6,148,188,6,108,210,42,108,180,12,108,188,6,148,210,42,148,188,6,148,180,12,108,188,6,148,198,2,148,188,6,108,188,6,108,198,2,148,198,2,108,210,42,108,188,6,108,198,2,148,210,42,148,198,2,148,188,6,108,198,2,148,207,0,148,198,2,108,198,2,108,207,0,148,207,0,108,210,42,108,198,2,108,207,0,148,210,42,148,207,0,148,198,2,108,207,0,148,218,1,148,207,0,108,207,0,108,218,1,148,218,1,108,210,42,108,207,0,108,218,1,148,210,42,148,218,1,148,207,0,108,218,1,148,227,4,148,218,1,108,218,1,108,227,4,148,227,4,108,210,42,108,218,1,108,227,4,148,210,42,148,227,4,148,218,1,108,227,4,148,236,9,148,227,4,108,227,4,108,236,9,148,236,9,108,210,42,108,227,4,108,236,9,148,210,42,148,236,9,148,227,4,108,236,9,148,243,16,148,236,9,108,236,9,108,243,16,148,243,16,108,210,42,108,236,9,108,243,16,148,210,42,148,243,16,148,236,9,108,243,16,148,248,25,148,243,16,108,243,16,108,248,25,148,248,25,108,210,42,108,243,16,108,248,25,148,210,42,148,248,25,148,243,16,108,248,25,148,251,34,148,248,25,108,248,25,108,251,34,148,251,34,108,210,42,108,248,25,108,251,34,148,210,42,148,251,34,148,248,25,108,251,34,148,252,45,148,251,34,108,251,34,108,252,45,148,252,45,108,210,42,108,251,34,108,252,45,148,210,42,148,252,45,148,251,34],[33,"s",105,230,44,151,228,51,151,230,44,105,230,44,105,228,51,151,228,51,105,210,42,105,230,44,105,228,51,151,210,42,151,228,51,151,230,44,105,228,51,151,223,57,151,228,51,105,228,51,105,223,57,151,223,57,105,210,42,105,228,51,105,223,57,151,210,42,151,223,57,151,228,51,105,223,57,151,216,61,151,223,57,105,223,57,105,216,61,151,216,61,105,210,42,105,223,57,105,216,61,151,210,42,151,216,61,151,223,57,105,216,61,151,208,62,151,216,61,105,216,61,105,208,62,151,208,62,105,210,42,105,216,61,105,208,62,151,210,42,151,208,62,151,216,61,105,208,62,151,201,60,151,208,62,105,208,62,105,201,60,151,201,60,105,210,42,105,208,62,105,201,60,151,210,42,151,201,60,151,208,62,105,201,60,151,195,55,151,201,60,105,201,60,105,195,55,151,195,55,105,210,42,105,201,60,105,195,55,151,210,42,151,195,55,151,201,60,105,195,55,151,191,48,151,195,55,105,195,55,105,191,48,151,191,48,105,210,42,105,195,55,105,191,48,151,210,42,151,191,48,151,195,55,105,191,48,151,190,40,151,191,48,105,191,48,105,190,40,151,190,40,105,210,42,105,191,48,105,190,40,151,210,42,151,190,40,151,191,48,105,190,40,151,192,33,151,190,40,105,190,40,105,192,33,151,192,33,105,210,42,105,190,40,105,192,33,151,210,42,151,192,33,151,190,40,105,192,33,151,197,27,151,192,33,105,192,33,105,197,27,151,197,27,105,210,42,105,192,33,105,197,27,151,210,42,151,197,27,151,192,33,105,197,27,151,204,23,151,197,27,105,197,27,105,204,23,151,204,23,105,210,42,105,197,27,105,204,23,151,210,42,151,204,23,151,197,27,105,204,23,151,212,22,151,204,23,105,204,23,105,212,22,151,212,22,105,210,42,105,204,23,105,212,22,151,210,42,151,212,22,151,204,23,105,212,22,151,219,24,151,212,22,105,212,22,105,219,24,151,219,24,105,210,42,105,212,22,105,219,24,151,210,42,151,219,24,151,212,22,105,219,24,151,225,29,151,219,24,105,219,24,105,225,29,151,225,29,105,210,42,105,219,24,105,225,29,151,210,42,151,225,29,151,219,24,105,225,29,151,229,36,151,225,29,105,225,29,105,229,36,151,229,36,105,210,42,105,225,29,105,229,36,151,210,42,151,229,36,151,225,29,105,229,36,151,230,44,151,229,36,105,229,36,105,230,44,151,230,44,105,210,42,105,229,36,105,230,44,151,210,42,151,230,44,151,229,36],[34,"s",106,289,57,150,287,64,150,289,57,106,289,57,106,287,64,150,287,64,106,260,55,106,289,57,106,287,64,150,260,55,150,287,64,150,289,57,106,287,64,150,284,71,150,287,64,106,287,64,106,284,71,150,284,71,106,260,55,106,287,64,106,284,71,150,260,55,150,284,71,150,287,64,106,284,71,150,279,77,150,284,71,106,284,71,106,279,77,150,279,77,106,260,55,106,284,71,106,279,77,150,260,55,150,279,77,150,284,71,106,279,77,150,273,81,150,279,77,106,279,77,106,273,81,150,273,81,106,260,55,106,279,77,106,273,81,150,260,55,150,273,81,150,279,77,106,273,81,150,266,83,150,273,81,106,273,81,106,266,83,150,266,83,106,260,55,106,273,81,106,266,83,150,260,55,150,266,83,150,273,81,106,266,83,150,258,84,150,266,83,106,266,83,106,258,84,150,258,84,106,260,55,106,266,83,106,258,84,150,260,55,150,258,84,150,266,83,106,258,84,150,251,82,150,258,84,106,258,84,106,251,82,150,251,82,106,260,55,106,258,84,106,251,82,150,260,55,150,251,82,150,258,84,106,251,82,150,244,79,150,251,82,106,251,82,106,244,79,150,244,79,106,260,55,106,251,82,106,244,79,150,260,55,150,244,79,150,251,82,106,244,79,150,238,74,150,244,79,106,244,79,106,238,74,150,238,74,106,260,55,106,244,79,106,238,74,150,260,55,150,238,74,150,244,79,106,238,74,150,234,68,150,238,74,106,238,74,106,234,68,150,234,68,106,260,55,106,238,74,106,234,68,150,260,55,150,234,68,150,238,74,106,234,68,150,232,61,150,234,68,106,234,68,106,232,61,150,232,61,106,260,55,106,234,68,106,232,61,150,260,55,150,232,61,150,234,68,106,232,61,150,231,53,150,232,61,106,232,61,106,231,53,150,231,53,106,260,55,106,232,61,106,231,53,150,260,55,150,231,53,150,232,61,106,231,53,150,233,46,150,231,53,106,231,53,106,233,46,150,233,46,106,260,55,106,231,53,106,233,46,150,260,55,150,233,46,150,231,53,106,233,46,150,236,39,150,233,46,106,233,46,106,236,39,150,236,39,106,260,55,106,233,46,106,236,39,150,260,55,150,236,39,150,233,46,106,236,39,150,241,33,150,236,39,106,236,39,106,241,33,150,241,33,106,260,55,106,236,39,106,241,33,150,260,55,150,241,33,150,236,39,106,241,33,150,247,29,150,241,33,106,241,33,106,247,29,150,247,29,106,260,55,106,241,33,106,247,29,150,260,55,150,247,29,150,241,33,106,247,29,150,254,27,150,247,29,106,247,29,106,254,27,150,254,27,106,260,55,106,247,29,106,254,27,150,260,55,150,254,27,150,247,29,106,254,27,150,262,26,150,254,27,106,254,27,106,262,26,150,262,26,106,260,55,106,254,27,106,262,26,150,260,55,150,262,26,150,254,27,106,262,26,150,269,28,150,262,26,106,262,26,106,269,28,150,269,28,106,260,55,106,262,26,106,269,28,150,260,55,150,269,28,150,262,26,106,269,28,150,276,31,150,269,28,106,269,28,106,276,31,150,276,31,106,260,55,106,269,28,106,276,31,150,260,55,150,276,31,150,269,28,106,276,31,150,282,36,150,276,31,106,276,31,106,282,36,150,282,36,106,260,55,106,276,31,106,282,36,150,260,55,150,282,36,150,276,31,106,282,36,150,286,42,150,282,36,106,282,36,106,286,42,150,286,42,106,260,55,106,282,36,106,286,42,150,260,55,150,286,42,150,282,36,106,286,42,150,288,49,150,286,42,106,286,42,106,288,49,150,288,49,106,260,55,106,286,42,106,288,49,150,260,55,150,288,49,150,286,42,106,288,49,150,289,57,150,288,49,106,288,49,106,289,57,150,289,57,106,260,55,106,288,49,106,289,57,150,260,55,150,289,57,150,288,49,118,288,50,138,288,50,138,288,60,118,288,50,138,288,60,118,288,60,118,295,50,138,295,60,138,295,50,118,295,50,118,295,60,138,295,60,118,288,50,118,295,50,118,295,60,118,288,50,118,295,60,118,288,60,138,288,50,138,288,60,138,295,60,138,288,50,138,295,60,138,295,50,118,288,50,138,288,50,138,295,50,118,288,50,138,295,50,118,295,50,118,288,60,118,295,60,138,295,60,118,288,60,138,295,60,138,288,60,118,283,71,138,283,71,138,276,78,118,283,71,138,276,78,118,276,78,118,288,76,138,281,83,138,288,76,118,288,76,118,281,83,138,281,83,118,283,71,118,288,76,118,281,83,118,283,71,118,281,83,118,276,78,138,283,71,138,276,78,138,281,83,138,283,71,138,281,83,138,288,76,118,283,71,138,283,71,138,288,76,118,283,71,138,288,76,118,288,76,118,276,78,118,281,83,138,281,83,118,276,78,138,281,83,138,276,78,118,265,83,138,265,83,138,255,83,118,265,83,138,255,83,118,255,83,118,265,90,138,255,90,138,265,90,118,265,90,118,255,90,138,255,90,118,265,83,118,265,90,118,255,90,118,265,83,118,255,90,118,255,83,138,265,83,138,255,83,138,255,90,138,265,83,138,255,90,138,265,90,118,265,83,138,265,83,138,265,90,118,265,83,138,265,90,118,265,90,118,255,83,118,255,90,138,255,90,118,255,83,138,255,90,138,255,83,118,244,78,138,244,78,138,237,71,118,244,78,138,237,71,118,237,71,118,239,83,138,232,76,138,239,83,118,239,83,118,232,76,138,232,76,118,244,78,118,239,83,118,232,76,118,244,78,118,232,76,118,237,71,138,244,78,138,237,71,138,232,76,138,244,78,138,232,76,138,239,83,118,244,78,138,244,78,138,239,83,118,244,78,138,239,83,118,239,83,118,237,71,118,232,76,138,232,76,118,237,71,138,232,76,138,237,71,118,232,60,138,232,60,138,232,50,118,232,60,138,232,50,118,232,50,118,225,60,138,225,50,138,225,60,118,225,60,118,225,50,138,225,50,118,232,60,118,225,60,118,225,50,118,232,60,118,225,50,118,232,50,138,232,60,138,232,50,138,225,50,138,232,60,138,225,50,138,225,60,118,232,60,138,232,60,138,225,60,118,232,60,138,225,60,118,225,60,118,232,50,118,225,50,138,225,50,118,232,50,138,225,50,138,232,50,118,237,39,138,237,39,138,244,32,118,237,39,138,244,32,118,244,32,118,232,34,138,239,27,138,232,34,118,232,34,118,239,27,138,239,27,118,237,39,118,232,34,118,239,27,118,237,39,118,239,27,118,244,32,138,237,39,138,244,32,138,239,27,138,237,39,138,239,27,138,232,34,118,237,39,138,237,39,138,232,34,118,237,39,138,232,34,118,232,34,118,244,32,118,239,27,138,239,27,118,244,32,138,239,27,138,244,32,118,255,27,138,255,27,138,265,27,118,255,27,138,265,27,118,265,27,118,255,20,138,265,20,138,255,20,118,255,20,118,265,20,138,265,20,118,255,27,118,255,20,118,265,20,118,255,27,118,265,20,118,265,27,138,255,27,138,265,27,138,265,20,138,255,27,138,265,20,138,255,20,118,255,27,138,255,27,138,255,20,118,255,27,138,255,20,118,255,20,118,265,27,118,265,20,138,265,20,118,265,27,138,265,20,138,265,27,118,276,32,138,276,32,138,283,39,118,276,32,138,283,39,118,283,39,118,281,27,138,288,34,138,281,27,118,281,27,118,288,34,138,288,34,118,276,32,118,281,27,118,288,34,118,276,32,118,288,34,118,283,39,138,276,32,138,283,39,138,288,34,138,276,32,138,288,34,138,281,27,118,276,32,138,276,32,138,281,27,118,276,32,138,281,27,118,281,27,118,283,39,118,288,34,138,288,34,118,283,39,138,288,34,138,283,39],[35,"s",106,-232,62,150,-234,71,150,-232,62,106,-232,62,106,-234,71,150,-234,71,106,-260,60,106,-232,62,106,-234,71,150,-260,60,150,-234,71,150,-232,62,106,-234,71,150,-239,78,150,-234,71,106,-234,71,106,-239,78,150,-239,78,106,-260,60,106,-234,71,106,-239,78,150,-260,60,150,-239,78,150,-234,71,106,-239,78,150,-245,84,150,-239,78,106,-239,78,106,-245,84,150,-245,84,106,-260,60,106,-239,78,106,-245,84,150,-260,60,150,-245,84,150,-239,78,106,-245,84,150,-253,87,150,-245,84,106,-245,84,106,-253,87,150,-253,87,106,-260,60,106,-245,84,106,-253,87,150,-260,60,150,-253,87,150,-245,84,106,-253,87,150,-262,88,150,-253,87,106,-253,87,106,-262,88,150,-262,88,106,-260,60,106,-253,87,106,-262,88,150,-260,60,150,-262,88,150,-253,87,106,-262,88,150,-271,86,150,-262,88,106,-262,88,106,-271,86,150,-271,86,106,-260,60,106,-262,88,106,-271,86,150,-260,60,150,-271,86,150,-262,88,106,-271,86,150,-278,81,150,-271,86,106,-271,86,106,-278,81,150,-278,81,106,-260,60,106,-271,86,106,-278,81,150,-260,60,150,-278,81,150,-271,86,106,-278,81,150,-284,75,150,-278,81,106,-278,81,106,-284,75,150,-284,75,106,-260,60,106,-278,81,106,-284,75,150,-260,60,150,-284,75,150,-278,81,106,-284,75,150,-287,67,150,-284,75,106,-284,75,106,-287,67,150,-287,67,106,-260,60,106,-284,75,106,-287,67,150,-260,60,150,-287,67,150,-284,75,106,-287,67,150,-288,58,150,-287,67,106,-287,67,106,-288,58,150,-288,58,106,-260,60,106,-287,67,106,-288,58,150,-260,60,150,-288,58,150,-287,67,106,-288,58,150,-286,49,150,-288,58,106,-288,58,106,-286,49,150,-286,49,106,-260,60,106,-288,58,106,-286,49,150,-260,60,150,-286,49,150,-288,58,106,-286,49,150,-281,42,150,-286,49,106,-286,49,106,-281,42,150,-281,42,106,-260,60,106,-286,49,106,-281,42,150,-260,60,150,-281,42,150,-286,49,106,-281,42,150,-275,36,150,-281,42,106,-281,42,106,-275,36,150,-275,36,106,-260,60,106,-281,42,106,-275,36,150,-260,60,150,-275,36,150,-281,42,106,-275,36,150,-267,33,150,-275,36,106,-275,36,106,-267,33,150,-267,33,106,-260,60,106,-275,36,106,-267,33,150,-260,60,150,-267,33,150,-275,36,106,-267,33,150,-258,32,150,-267,33,106,-267,33,106,-258,32,150,-258,32,106,-260,60,106,-267,33,106,-258,32,150,-260,60,150,-258,32,150,-267,33,106,-258,32,150,-249,34,150,-258,32,106,-258,32,106,-249,34,150,-249,34,106,-260,60,106,-258,32,106,-249,34,150,-260,60,150,-249,34,150,-258,32,106,-249,34,150,-242,39,150,-249,34,106,-249,34,106,-242,39,150,-242,39,106,-260,60,106,-249,34,106,-242,39,150,-260,60,150,-242,39,150,-249,34,106,-242,39,150,-236,45,150,-242,39,106,-242,39,106,-236,45,150,-236,45,106,-260,60,106,-242,39,106,-236,45,150,-260,60,150,-236,45,150,-242,39,106,-236,45,150,-233,53,150,-236,45,106,-236,45,106,-233,53,150,-233,53,106,-260,60,106,-236,45,106,-233,53,150,-260,60,150,-233,53,150,-236,45,106,-233,53,150,-232,62,150,-233,53,106,-233,53,106,-232,62,150,-232,62,106,-260,60,106,-233,53,106,-232,62,150,-260,60,150,-232,62,150,-233,53],[36,"d",95,35,136,91,62,136,91,62,148,95,35,136,91,62,148,95,35,148,0,35,148,95,35,148,91,62,148,0,35,136,91,62,136,95,35,136,91,62,136,80,86,136,80,86,148,91,62,136,80,86,148,91,62,148,0,35,148,91,62,148,80,86,148,0,35,136,80,86,136,91,62,136,80,86,136,62,107,136,62,107,148,80,86,136,62,107,148,80,86,148,0,35,148,80,86,148,62,107,148,0,35,136,62,107,136,80,86,136,62,107,136,40,121,136,40,121,148,62,107,136,40,121,148,62,107,148,0,35,148,62,107,148,40,121,148,0,35,136,40,121,136,62,107,136,40,121,136,14,129,136,14,129,148,40,121,136,14,129,148,40,121,148,0,35,148,40,121,148,14,129,148,0,35,136,14,129,136,40,121,136,14,129,136,-13,129,136,-13,129,148,14,129,136,-13,129,148,14,129,148,0,35,148,14,129,148,-13,129,148,0,35,136,-13,129,136,14,129,136,-13,129,136,-39,121,136,-39,121,148,-13,129,136,-39,121,148,-13,129,148,0,35,148,-13,129,148,-39,121,148,0,35,136,-39,121,136,-13,129,136,-39,121,136,-62,107,136,-62,107,148,-39,121,136,-62,107,148,-39,121,148,0,35,148,-39,121,148,-62,107,148,0,35,136,-62,107,136,-39,121,136,-62,107,136,-80,86,136,-80,86,148,-62,107,136,-80,86,148,-62,107,148,0,35,148,-62,107,148,-80,86,148,0,35,136,-80,86,136,-62,107,136,-80,86,136,-91,62,136,-91,62,148,-80,86,136,-91,62,148,-80,86,148,0,35,148,-80,86,148,-91,62,148,0,35,136,-91,62,136,-80,86,136,-91,62,136,-95,35,136,-95,35,148,-91,62,136,-95,35,148,-91,62,148,0,35,148,-91,62,148,-95,35,148,0,35,136,-95,35,136,-91,62,136,-95,35,136,-91,8,136,-91,8,148,-95,35,136,-91,8,148,-95,35,148,0,35,148,-95,35,148,-91,8,148,0,35,136,-91,8,136,-95,35,136,-91,8,136,-80,-16,136,-80,-16,148,-91,8,136,-80,-16,148,-91,8,148,0,35,148,-91,8,148,-80,-16,148,0,35,136,-80,-16,136,-91,8,136,-80,-16,136,-62,-37,136,-62,-37,148,-80,-16,136,-62,-37,148,-80,-16,148,0,35,148,-80,-16,148,-62,-37,148,0,35,136,-62,-37,136,-80,-16,136,-62,-37,136,-39,-51,136,-39,-51,148,-62,-37,136,-39,-51,148,-62,-37,148,0,35,148,-62,-37,148,-39,-51,148,0,35,136,-39,-51,136,-62,-37,136,-39,-51,136,-13,-59,136,-13,-59,148,-39,-51,136,-13,-59,148,-39,-51,148,0,35,148,-39,-51,148,-13,-59,148,0,35,136,-13,-59,136,-39,-51,136,-13,-59,136,14,-59,136,14,-59,148,-13,-59,136,14,-59,148,-13,-59,148,0,35,148,-13,-59,148,14,-59,148,0,35,136,14,-59,136,-13,-59,136,14,-59,136,40,-51,136,40,-51,148,14,-59,136,40,-51,148,14,-59,148,0,35,148,14,-59,148,40,-51,148,0,35,136,40,-51,136,14,-59,136,40,-51,136,62,-37,136,62,-37,148,40,-51,136,62,-37,148,40,-51,148,0,35,148,40,-51,148,62,-37,148,0,35,136,62,-37,136,40,-51,136,62,-37,136,80,-16,136,80,-16,148,62,-37,136,80,-16,148,62,-37,148,0,35,148,62,-37,148,80,-16,148,0,35,136,80,-16,136,62,-37,136,80,-16,136,91,8,136,91,8,148,80,-16,136,91,8,148,80,-16,148,0,35,148,80,-16,148,91,8,148,0,35,136,91,8,136,80,-16,136,91,8,136,95,35,136,95,35,148,91,8,136,95,35,148,91,8,148,0,35,148,91,8,148,95,35,148,0,35,136,95,35,136,91,8,136],[37,"o",-85,-65,149,-85,135,149,85,135,149,-85,-65,149,85,135,149,85,-65,149,-85,-65,221,85,-65,221,85,135,221,-85,-65,221,85,135,221,-85,135,221,-85,-65,149,85,-65,149,85,-65,221,-85,-65,149,85,-65,221,-85,-65,221,85,135,149,-85,135,149,-85,135,221,85,135,149,-85,135,221,85,135,221,-85,-65,149,-85,-65,221,-85,135,221,-85,-65,149,-85,135,221,-85,135,149,85,-65,149,85,135,149,85,135,221,85,-65,149,85,135,221,85,-65,221],[38,"o",62,150,185,58,150,206,58,100,206,62,150,185,58,100,206,62,100,185,0,100,185,62,100,185,58,100,206,0,150,185,58,150,206,62,150,185,58,150,206,48,150,225,48,100,225,58,150,206,48,100,225,58,100,206,0,100,185,58,100,206,48,100,225,0,150,185,48,150,225,58,150,206,48,150,225,31,150,239,31,100,239,48,150,225,31,100,239,48,100,225,0,100,185,48,100,225,31,100,239,0,150,185,31,150,239,48,150,225,31,150,239,11,150,246,11,100,246,31,150,239,11,100,246,31,100,239,0,100,185,31,100,239,11,100,246,0,150,185,11,150,246,31,150,239,11,150,246,-11,150,246,-11,100,246,11,150,246,-11,100,246,11,100,246,0,100,185,11,100,246,-11,100,246,0,150,185,-11,150,246,11,150,246,-11,150,246,-31,150,239,-31,100,239,-11,150,246,-31,100,239,-11,100,246,0,100,185,-11,100,246,-31,100,239,0,150,185,-31,150,239,-11,150,246,-31,150,239,-47,150,225,-47,100,225,-31,150,239,-47,100,225,-31,100,239,0,100,185,-31,100,239,-47,100,225,0,150,185,-47,150,225,-31,150,239,-47,150,225,-58,150,206,-58,100,206,-47,150,225,-58,100,206,-47,100,225,0,100,185,-47,100,225,-58,100,206,0,150,185,-58,150,206,-47,150,225,-58,150,206,-62,150,185,-62,100,185,-58,150,206,-62,100,185,-58,100,206,0,100,185,-58,100,206,-62,100,185,0,150,185,-62,150,185,-58,150,206,-62,150,185,-58,150,164,-58,100,164,-62,150,185,-58,100,164,-62,100,185,0,100,185,-62,100,185,-58,100,164,0,150,185,-58,150,164,-62,150,185,-58,150,164,-47,150,145,-47,100,145,-58,150,164,-47,100,145,-58,100,164,0,100,185,-58,100,164,-47,100,145,0,150,185,-47,150,145,-58,150,164,-47,150,145,-31,150,131,-31,100,131,-47,150,145,-31,100,131,-47,100,145,0,100,185,-47,100,145,-31,100,131,0,150,185,-31,150,131,-47,150,145,-31,150,131,-11,150,124,-11,100,124,-31,150,131,-11,100,124,-31,100,131,0,100,185,-31,100,131,-11,100,124,0,150,185,-11,150,124,-31,150,131,-11,150,124,11,150,124,11,100,124,-11,150,124,11,100,124,-11,100,124,0,100,185,-11,100,124,11,100,124,0,150,185,11,150,124,-11,150,124,11,150,124,31,150,131,31,100,131,11,150,124,31,100,131,11,100,124,0,100,185,11,100,124,31,100,131,0,150,185,31,150,131,11,150,124,31,150,131,48,150,145,48,100,145,31,150,131,48,100,145,31,100,131,0,100,185,31,100,131,48,100,145,0,150,185,48,150,145,31,150,131,48,150,145,58,150,164,58,100,164,48,150,145,58,100,164,48,100,145,0,100,185,48,100,145,58,100,164,0,150,185,58,150,164,48,150,145,58,150,164,62,150,185,62,100,185,58,150,164,62,100,185,58,100,164,0,100,185,58,100,164,62,100,185,0,150,185,62,150,185,58,150,164],[39,"d",-31,125,158,-31,165,158,31,165,158,-31,125,158,31,165,158,31,125,158,-31,125,213,31,125,213,31,165,213,-31,125,213,31,165,213,-31,165,213,-31,125,158,31,125,158,31,125,213,-31,125,158,31,125,213,-31,125,213,31,165,158,-31,165,158,-31,165,213,31,165,158,-31,165,213,31,165,213,-31,125,158,-31,125,213,-31,165,213,-31,125,158,-31,165,213,-31,165,158,31,125,158,31,165,158,31,165,213,31,125,158,31,165,213,31,125,213],
[40,"m",9,393,185,8,393,189,8,148,189,9,393,185,8,148,189,9,148,185,0,148,185,9,148,185,8,148,189,0,393,185,8,393,189,9,393,185,8,393,189,5,393,192,5,148,192,8,393,189,5,148,192,8,148,189,0,148,185,8,148,189,5,148,192,0,393,185,5,393,192,8,393,189,5,393,192,2,393,193,2,148,193,5,393,192,2,148,193,5,148,192,0,148,185,5,148,192,2,148,193,0,393,185,2,393,193,5,393,192,2,393,193,-2,393,193,-2,148,193,2,393,193,-2,148,193,2,148,193,0,148,185,2,148,193,-2,148,193,0,393,185,-2,393,193,2,393,193,-2,393,193,-5,393,192,-5,148,192,-2,393,193,-5,148,192,-2,148,193,0,148,185,-2,148,193,-5,148,192,0,393,185,-5,393,192,-2,393,193,-5,393,192,-8,393,189,-8,148,189,-5,393,192,-8,148,189,-5,148,192,0,148,185,-5,148,192,-8,148,189,0,393,185,-8,393,189,-5,393,192,-8,393,189,-8,393,185,-8,148,185,-8,393,189,-8,148,185,-8,148,189,0,148,185,-8,148,189,-8,148,185,0,393,185,-8,393,185,-8,393,189,-8,393,185,-8,393,181,-8,148,181,-8,393,185,-8,148,181,-8,148,185,0,148,185,-8,148,185,-8,148,181,0,393,185,-8,393,181,-8,393,185,-8,393,181,-5,393,178,-5,148,178,-8,393,181,-5,148,178,-8,148,181,0,148,185,-8,148,181,-5,148,178,0,393,185,-5,393,178,-8,393,181,-5,393,178,-2,393,177,-2,148,177,-5,393,178,-2,148,177,-5,148,178,0,148,185,-5,148,178,-2,148,177,0,393,185,-2,393,177,-5,393,178,-2,393,177,2,393,177,2,148,177,-2,393,177,2,148,177,-2,148,177,0,148,185,-2,148,177,2,148,177,0,393,185,2,393,177,-2,393,177,2,393,177,5,393,178,5,148,178,2,393,177,5,148,178,2,148,177,0,148,185,2,148,177,5,148,178,0,393,185,5,393,178,2,393,177,5,393,178,8,393,181,8,148,181,5,393,178,8,148,181,5,148,178,0,148,185,5,148,178,8,148,181,0,393,185,8,393,181,5,393,178,8,393,181,9,393,185,9,148,185,8,393,181,9,148,185,8,148,181,0,148,185,8,148,181,9,148,185,0,393,185,9,393,185,8,393,181],[41,"m",11,391,185,10,391,190,10,369,190,11,391,185,10,369,190,11,369,185,0,369,185,11,369,185,10,369,190,0,391,185,10,391,190,11,391,185,10,391,190,7,391,194,7,369,194,10,391,190,7,369,194,10,369,190,0,369,185,10,369,190,7,369,194,0,391,185,7,391,194,10,391,190,7,391,194,3,391,196,3,369,196,7,391,194,3,369,196,7,369,194,0,369,185,7,369,194,3,369,196,0,391,185,3,391,196,7,391,194,3,391,196,-2,391,196,-2,369,196,3,391,196,-2,369,196,3,369,196,0,369,185,3,369,196,-2,369,196,0,391,185,-2,391,196,3,391,196,-2,391,196,-7,391,194,-7,369,194,-2,391,196,-7,369,194,-2,369,196,0,369,185,-2,369,196,-7,369,194,0,391,185,-7,391,194,-2,391,196,-7,391,194,-10,391,190,-10,369,190,-7,391,194,-10,369,190,-7,369,194,0,369,185,-7,369,194,-10,369,190,0,391,185,-10,391,190,-7,391,194,-10,391,190,-11,391,185,-11,369,185,-10,391,190,-11,369,185,-10,369,190,0,369,185,-10,369,190,-11,369,185,0,391,185,-11,391,185,-10,391,190,-11,391,185,-10,391,180,-10,369,180,-11,391,185,-10,369,180,-11,369,185,0,369,185,-11,369,185,-10,369,180,0,391,185,-10,391,180,-11,391,185,-10,391,180,-7,391,176,-7,369,176,-10,391,180,-7,369,176,-10,369,180,0,369,185,-10,369,180,-7,369,176,0,391,185,-7,391,176,-10,391,180,-7,391,176,-2,391,174,-2,369,174,-7,391,176,-2,369,174,-7,369,176,0,369,185,-7,369,176,-2,369,174,0,391,185,-2,391,174,-7,391,176,-2,391,174,3,391,174,3,369,174,-2,391,174,3,369,174,-2,369,174,0,369,185,-2,369,174,3,369,174,0,391,185,3,391,174,-2,391,174,3,391,174,7,391,176,7,369,176,3,391,174,7,369,176,3,369,174,0,369,185,3,369,174,7,369,176,0,391,185,7,391,176,3,391,174,7,391,176,10,391,180,10,369,180,7,391,176,10,369,180,7,369,176,0,369,185,7,369,176,10,369,180,0,391,185,10,391,180,7,391,176,10,391,180,11,391,185,11,369,185,10,391,180,11,369,185,10,369,180,0,369,185,10,369,180,11,369,185,0,391,185,11,391,185,10,391,180],[42,"o",-20,55,222,-22,65,222,-22,65,246,-20,55,222,-22,65,246,-20,55,246,-50,55,246,-20,55,246,-22,65,246,-50,55,222,-22,65,222,-20,55,222,-22,65,222,-27,74,222,-27,74,246,-22,65,222,-27,74,246,-22,65,246,-50,55,246,-22,65,246,-27,74,246,-50,55,222,-27,74,222,-22,65,222,-27,74,222,-35,81,222,-35,81,246,-27,74,222,-35,81,246,-27,74,246,-50,55,246,-27,74,246,-35,81,246,-50,55,222,-35,81,222,-27,74,222,-35,81,222,-45,85,222,-45,85,246,-35,81,222,-45,85,246,-35,81,246,-50,55,246,-35,81,246,-45,85,246,-50,55,222,-45,85,222,-35,81,222,-45,85,222,-55,85,222,-55,85,246,-45,85,222,-55,85,246,-45,85,246,-50,55,246,-45,85,246,-55,85,246,-50,55,222,-55,85,222,-45,85,222,-55,85,222,-65,81,222,-65,81,246,-55,85,222,-65,81,246,-55,85,246,-50,55,246,-55,85,246,-65,81,246,-50,55,222,-65,81,222,-55,85,222,-65,81,222,-73,74,222,-73,74,246,-65,81,222,-73,74,246,-65,81,246,-50,55,246,-65,81,246,-73,74,246,-50,55,222,-73,74,222,-65,81,222,-73,74,222,-78,65,222,-78,65,246,-73,74,222,-78,65,246,-73,74,246,-50,55,246,-73,74,246,-78,65,246,-50,55,222,-78,65,222,-73,74,222,-78,65,222,-80,55,222,-80,55,246,-78,65,222,-80,55,246,-78,65,246,-50,55,246,-78,65,246,-80,55,246,-50,55,222,-80,55,222,-78,65,222,-80,55,222,-78,45,222,-78,45,246,-80,55,222,-78,45,246,-80,55,246,-50,55,246,-80,55,246,-78,45,246,-50,55,222,-78,45,222,-80,55,222,-78,45,222,-73,36,222,-73,36,246,-78,45,222,-73,36,246,-78,45,246,-50,55,246,-78,45,246,-73,36,246,-50,55,222,-73,36,222,-78,45,222,-73,36,222,-65,29,222,-65,29,246,-73,36,222,-65,29,246,-73,36,246,-50,55,246,-73,36,246,-65,29,246,-50,55,222,-65,29,222,-73,36,222,-65,29,222,-55,26,222,-55,26,246,-65,29,222,-55,26,246,-65,29,246,-50,55,246,-65,29,246,-55,26,246,-50,55,222,-55,26,222,-65,29,222,-55,26,222,-45,26,222,-45,26,246,-55,26,222,-45,26,246,-55,26,246,-50,55,246,-55,26,246,-45,26,246,-50,55,222,-45,26,222,-55,26,222,-45,26,222,-35,29,222,-35,29,246,-45,26,222,-35,29,246,-45,26,246,-50,55,246,-45,26,246,-35,29,246,-50,55,222,-35,29,222,-45,26,222,-35,29,222,-27,36,222,-27,36,246,-35,29,222,-27,36,246,-35,29,246,-50,55,246,-35,29,246,-27,36,246,-50,55,222,-27,36,222,-35,29,222,-27,36,222,-22,45,222,-22,45,246,-27,36,222,-22,45,246,-27,36,246,-50,55,246,-27,36,246,-22,45,246,-50,55,222,-22,45,222,-27,36,222,-22,45,222,-20,55,222,-20,55,246,-22,45,222,-20,55,246,-22,45,246,-50,55,246,-22,45,246,-20,55,246,-50,55,222,-20,55,222,-22,45,222],[43,"d",-22,55,246,-24,64,244,-24,65,249,-22,55,246,-24,65,249,-22,56,251,-50,56,251,-22,56,251,-24,65,249,-50,55,246,-24,64,244,-22,55,246,-24,64,244,-28,72,242,-28,73,247,-24,64,244,-28,73,247,-24,65,249,-50,56,251,-24,65,249,-28,73,247,-50,55,246,-28,72,242,-24,64,244,-28,72,242,-36,78,240,-36,79,245,-28,72,242,-36,79,245,-28,73,247,-50,56,251,-28,73,247,-36,79,245,-50,55,246,-36,78,240,-28,72,242,-36,78,240,-45,82,240,-45,83,245,-36,78,240,-45,83,245,-36,79,245,-50,56,251,-36,79,245,-45,83,245,-50,55,246,-45,82,240,-36,78,240,-45,82,240,-55,82,240,-55,83,245,-45,82,240,-55,83,245,-45,83,245,-50,56,251,-45,83,245,-55,83,245,-50,55,246,-55,82,240,-45,82,240,-55,82,240,-64,78,240,-64,79,245,-55,82,240,-64,79,245,-55,83,245,-50,56,251,-55,83,245,-64,79,245,-50,55,246,-64,78,240,-55,82,240,-64,78,240,-71,72,242,-71,73,247,-64,78,240,-71,73,247,-64,79,245,-50,56,251,-64,79,245,-71,73,247,-50,55,246,-71,72,242,-64,78,240,-71,72,242,-76,64,244,-76,65,249,-71,72,242,-76,65,249,-71,73,247,-50,56,251,-71,73,247,-76,65,249,-50,55,246,-76,64,244,-71,72,242,-76,64,244,-78,55,246,-78,56,251,-76,64,244,-78,56,251,-76,65,249,-50,56,251,-76,65,249,-78,56,251,-50,55,246,-78,55,246,-76,64,244,-78,55,246,-76,45,248,-76,46,252,-78,55,246,-76,46,252,-78,56,251,-50,56,251,-78,56,251,-76,46,252,-50,55,246,-76,45,248,-78,55,246,-76,45,248,-71,37,249,-71,38,254,-76,45,248,-71,38,254,-76,46,252,-50,56,251,-76,46,252,-71,38,254,-50,55,246,-71,37,249,-76,45,248,-71,37,249,-64,31,251,-64,32,256,-71,37,249,-64,32,256,-71,38,254,-50,56,251,-71,38,254,-64,32,256,-50,55,246,-64,31,251,-71,37,249,-64,31,251,-55,28,251,-55,29,256,-64,31,251,-55,29,256,-64,32,256,-50,56,251,-64,32,256,-55,29,256,-50,55,246,-55,28,251,-64,31,251,-55,28,251,-45,28,251,-45,29,256,-55,28,251,-45,29,256,-55,29,256,-50,56,251,-55,29,256,-45,29,256,-50,55,246,-45,28,251,-55,28,251,-45,28,251,-36,31,251,-36,32,256,-45,28,251,-36,32,256,-45,29,256,-50,56,251,-45,29,256,-36,32,256,-50,55,246,-36,31,251,-45,28,251,-36,31,251,-28,37,249,-28,38,254,-36,31,251,-28,38,254,-36,32,256,-50,56,251,-36,32,256,-28,38,254,-50,55,246,-28,37,249,-36,31,251,-28,37,249,-24,45,248,-24,46,252,-28,37,249,-24,46,252,-28,38,254,-50,56,251,-28,38,254,-24,46,252,-50,55,246,-24,45,248,-28,37,249,-24,45,248,-22,55,246,-22,56,251,-24,45,248,-22,56,251,-24,46,252,-50,56,251,-24,46,252,-22,56,251,-50,55,246,-22,55,246,-24,45,248],[44,"d",80,55,221,78,65,221,78,65,227,80,55,221,78,65,227,80,55,227,52,55,227,80,55,227,78,65,227,52,55,221,78,65,221,80,55,221,78,65,221,74,73,221,74,73,227,78,65,221,74,73,227,78,65,227,52,55,227,78,65,227,74,73,227,52,55,221,74,73,221,78,65,221,74,73,221,66,79,221,66,79,227,74,73,221,66,79,227,74,73,227,52,55,227,74,73,227,66,79,227,52,55,221,66,79,221,74,73,221,66,79,221,57,83,221,57,83,227,66,79,221,57,83,227,66,79,227,52,55,227,66,79,227,57,83,227,52,55,221,57,83,221,66,79,221,57,83,221,47,83,221,47,83,227,57,83,221,47,83,227,57,83,227,52,55,227,57,83,227,47,83,227,52,55,221,47,83,221,57,83,221,47,83,221,38,79,221,38,79,227,47,83,221,38,79,227,47,83,227,52,55,227,47,83,227,38,79,227,52,55,221,38,79,221,47,83,221,38,79,221,31,73,221,31,73,227,38,79,221,31,73,227,38,79,227,52,55,227,38,79,227,31,73,227,52,55,221,31,73,221,38,79,221,31,73,221,26,65,221,26,65,227,31,73,221,26,65,227,31,73,227,52,55,227,31,73,227,26,65,227,52,55,221,26,65,221,31,73,221,26,65,221,24,55,221,24,55,227,26,65,221,24,55,227,26,65,227,52,55,227,26,65,227,24,55,227,52,55,221,24,55,221,26,65,221,24,55,221,26,45,221,26,45,227,24,55,221,26,45,227,24,55,227,52,55,227,24,55,227,26,45,227,52,55,221,26,45,221,24,55,221,26,45,221,31,37,221,31,37,227,26,45,221,31,37,227,26,45,227,52,55,227,26,45,227,31,37,227,52,55,221,31,37,221,26,45,221,31,37,221,38,31,221,38,31,227,31,37,221,38,31,227,31,37,227,52,55,227,31,37,227,38,31,227,52,55,221,38,31,221,31,37,221,38,31,221,47,27,221,47,27,227,38,31,221,47,27,227,38,31,227,52,55,227,38,31,227,47,27,227,52,55,221,47,27,221,38,31,221,47,27,221,57,27,221,57,27,227,47,27,221,57,27,227,47,27,227,52,55,227,47,27,227,57,27,227,52,55,221,57,27,221,47,27,221,57,27,221,66,31,221,66,31,227,57,27,221,66,31,227,57,27,227,52,55,227,57,27,227,66,31,227,52,55,221,66,31,221,57,27,221,66,31,221,74,37,221,74,37,227,66,31,221,74,37,227,66,31,227,52,55,227,66,31,227,74,37,227,52,55,221,74,37,221,66,31,221,74,37,221,78,45,221,78,45,227,74,37,221,78,45,227,74,37,227,52,55,227,74,37,227,78,45,227,52,55,221,78,45,221,74,37,221,78,45,221,80,55,221,80,55,227,78,45,221,80,55,227,78,45,227,52,55,227,78,45,227,80,55,227,52,55,221,80,55,221,78,45,221],[45,"s",-20,-28,222,-20,-12,222,-10,-12,222,-20,-28,222,-10,-12,222,-10,-28,222,-20,-28,230,-10,-28,230,-10,-12,230,-20,-28,230,-10,-12,230,-20,-12,230,-20,-28,222,-10,-28,222,-10,-28,230,-20,-28,222,-10,-28,230,-20,-28,230,-10,-12,222,-20,-12,222,-20,-12,230,-10,-12,222,-20,-12,230,-10,-12,230,-20,-28,222,-20,-28,230,-20,-12,230,-20,-28,222,-20,-12,230,-20,-12,222,-10,-28,222,-10,-12,222,-10,-12,230,-10,-28,222,-10,-12,230,-10,-28,230],[46,"s",15,-43,222,15,-27,222,25,-27,222,15,-43,222,25,-27,222,25,-43,222,15,-43,230,25,-43,230,25,-27,230,15,-43,230,25,-27,230,15,-27,230,15,-43,222,25,-43,222,25,-43,230,15,-43,222,25,-43,230,15,-43,230,25,-27,222,15,-27,222,15,-27,230,25,-27,222,15,-27,230,25,-27,230,15,-43,222,15,-43,230,15,-27,230,15,-43,222,15,-27,230,15,-27,222,25,-43,222,25,-27,222,25,-27,230,25,-43,222,25,-27,230,25,-43,230],[47,"s",-68,-45,220,-69,-44,220,-69,-44,330,-68,-45,220,-69,-44,330,-68,-45,330,-70,-45,330,-68,-45,330,-69,-44,330,-70,-45,220,-69,-44,220,-68,-45,220,-69,-44,220,-70,-43,220,-70,-43,330,-69,-44,220,-70,-43,330,-69,-44,330,-70,-45,330,-69,-44,330,-70,-43,330,-70,-45,220,-70,-43,220,-69,-44,220,-70,-43,220,-71,-44,220,-71,-44,330,-70,-43,220,-71,-44,330,-70,-43,330,-70,-45,330,-70,-43,330,-71,-44,330,-70,-45,220,-71,-44,220,-70,-43,220,-71,-44,220,-71,-45,220,-71,-45,330,-71,-44,220,-71,-45,330,-71,-44,330,-70,-45,330,-71,-44,330,-71,-45,330,-70,-45,220,-71,-45,220,-71,-44,220,-71,-45,220,-71,-46,220,-71,-46,330,-71,-45,220,-71,-46,330,-71,-45,330,-70,-45,330,-71,-45,330,-71,-46,330,-70,-45,220,-71,-46,220,-71,-45,220,-71,-46,220,-70,-46,220,-70,-46,330,-71,-46,220,-70,-46,330,-71,-46,330,-70,-45,330,-71,-46,330,-70,-46,330,-70,-45,220,-70,-46,220,-71,-46,220,-70,-46,220,-69,-46,220,-69,-46,330,-70,-46,220,-69,-46,330,-70,-46,330,-70,-45,330,-70,-46,330,-69,-46,330,-70,-45,220,-69,-46,220,-70,-46,220,-69,-46,220,-68,-45,220,-68,-45,330,-69,-46,220,-68,-45,330,-69,-46,330,-70,-45,330,-69,-46,330,-68,-45,330,-70,-45,220,-68,-45,220,-69,-46,220],[48,"d",48,283,89,48,308,89,76,308,89,48,283,89,76,308,89,76,283,89,48,283,111,76,283,111,76,308,111,48,283,111,76,308,111,48,308,111,48,283,89,76,283,89,76,283,111,48,283,89,76,283,111,48,283,111,76,308,89,48,308,89,48,308,111,76,308,89,48,308,111,76,308,111,48,283,89,48,283,111,48,308,111,48,283,89,48,308,111,48,308,89,76,283,89,76,308,89,76,308,111,76,283,89,76,308,111,76,283,111],[49,"m",66,340,100,65,340,102,65,300,102,66,340,100,65,300,102,66,300,100,62,300,100,66,300,100,65,300,102,62,340,100,65,340,102,66,340,100,65,340,102,63,340,104,63,300,104,65,340,102,63,300,104,65,300,102,62,300,100,65,300,102,63,300,104,62,340,100,63,340,104,65,340,102,63,340,104,61,340,104,61,300,104,63,340,104,61,300,104,63,300,104,62,300,100,63,300,104,61,300,104,62,340,100,61,340,104,63,340,104,61,340,104,59,340,102,59,300,102,61,340,104,59,300,102,61,300,104,62,300,100,61,300,104,59,300,102,62,340,100,59,340,102,61,340,104,59,340,102,58,340,100,58,300,100,59,340,102,58,300,100,59,300,102,62,300,100,59,300,102,58,300,100,62,340,100,58,340,100,59,340,102,58,340,100,59,340,98,59,300,98,58,340,100,59,300,98,58,300,100,62,300,100,58,300,100,59,300,98,62,340,100,59,340,98,58,340,100,59,340,98,61,340,96,61,300,96,59,340,98,61,300,96,59,300,98,62,300,100,59,300,98,61,300,96,62,340,100,61,340,96,59,340,98,61,340,96,63,340,96,63,300,96,61,340,96,63,300,96,61,300,96,62,300,100,61,300,96,63,300,96,62,340,100,63,340,96,61,340,96,63,340,96,65,340,98,65,300,98,63,340,96,65,300,98,63,300,96,62,300,100,63,300,96,65,300,98,62,340,100,65,340,98,63,340,96,65,340,98,66,340,100,66,300,100,65,340,98,66,300,100,65,300,98,62,300,100,65,300,98,66,300,100,62,340,100,66,340,100,65,340,98],[50,"s",-36,-250,120,-38,-250,125,-38,-330,125,-36,-250,120,-38,-330,125,-36,-330,120,-45,-330,120,-36,-330,120,-38,-330,125,-45,-250,120,-38,-250,125,-36,-250,120,-38,-250,125,-42,-250,129,-42,-330,129,-38,-250,125,-42,-330,129,-38,-330,125,-45,-330,120,-38,-330,125,-42,-330,129,-45,-250,120,-42,-250,129,-38,-250,125,-42,-250,129,-48,-250,129,-48,-330,129,-42,-250,129,-48,-330,129,-42,-330,129,-45,-330,120,-42,-330,129,-48,-330,129,-45,-250,120,-48,-250,129,-42,-250,129,-48,-250,129,-52,-250,125,-52,-330,125,-48,-250,129,-52,-330,125,-48,-330,129,-45,-330,120,-48,-330,129,-52,-330,125,-45,-250,120,-52,-250,125,-48,-250,129,-52,-250,125,-54,-250,120,-54,-330,120,-52,-250,125,-54,-330,120,-52,-330,125,-45,-330,120,-52,-330,125,-54,-330,120,-45,-250,120,-54,-250,120,-52,-250,125,-54,-250,120,-52,-250,115,-52,-330,115,-54,-250,120,-52,-330,115,-54,-330,120,-45,-330,120,-54,-330,120,-52,-330,115,-45,-250,120,-52,-250,115,-54,-250,120,-52,-250,115,-48,-250,111,-48,-330,111,-52,-250,115,-48,-330,111,-52,-330,115,-45,-330,120,-52,-330,115,-48,-330,111,-45,-250,120,-48,-250,111,-52,-250,115,-48,-250,111,-42,-250,111,-42,-330,111,-48,-250,111,-42,-330,111,-48,-330,111,-45,-330,120,-48,-330,111,-42,-330,111,-45,-250,120,-42,-250,111,-48,-250,111,-42,-250,111,-38,-250,115,-38,-330,115,-42,-250,111,-38,-330,115,-42,-330,111,-45,-330,120,-42,-330,111,-38,-330,115,-45,-250,120,-38,-250,115,-42,-250,111,-38,-250,115,-36,-250,120,-36,-330,120,-38,-250,115,-36,-330,120,-38,-330,115,-45,-330,120,-38,-330,115,-36,-330,120,-45,-250,120,-36,-250,120,-38,-250,115],[51,"d",-59,-317,113,-59,-247,113,-31,-247,113,-59,-317,113,-31,-247,113,-31,-317,113,-59,-317,135,-31,-317,135,-31,-247,135,-59,-317,135,-31,-247,135,-59,-247,135,-59,-317,113,-31,-317,113,-31,-317,135,-59,-317,113,-31,-317,135,-59,-317,135,-31,-247,113,-59,-247,113,-59,-247,135,-31,-247,113,-59,-247,135,-31,-247,135,-59,-317,113,-59,-317,135,-59,-247,135,-59,-317,113,-59,-247,135,-59,-247,113,-31,-317,113,-31,-247,113,-31,-247,135,-31,-317,113,-31,-247,135,-31,-317,135],[52,"s",54,-250,120,52,-250,125,52,-330,125,54,-250,120,52,-330,125,54,-330,120,45,-330,120,54,-330,120,52,-330,125,45,-250,120,52,-250,125,54,-250,120,52,-250,125,48,-250,129,48,-330,129,52,-250,125,48,-330,129,52,-330,125,45,-330,120,52,-330,125,48,-330,129,45,-250,120,48,-250,129,52,-250,125,48,-250,129,42,-250,129,42,-330,129,48,-250,129,42,-330,129,48,-330,129,45,-330,120,48,-330,129,42,-330,129,45,-250,120,42,-250,129,48,-250,129,42,-250,129,38,-250,125,38,-330,125,42,-250,129,38,-330,125,42,-330,129,45,-330,120,42,-330,129,38,-330,125,45,-250,120,38,-250,125,42,-250,129,38,-250,125,36,-250,120,36,-330,120,38,-250,125,36,-330,120,38,-330,125,45,-330,120,38,-330,125,36,-330,120,45,-250,120,36,-250,120,38,-250,125,36,-250,120,38,-250,115,38,-330,115,36,-250,120,38,-330,115,36,-330,120,45,-330,120,36,-330,120,38,-330,115,45,-250,120,38,-250,115,36,-250,120,38,-250,115,42,-250,111,42,-330,111,38,-250,115,42,-330,111,38,-330,115,45,-330,120,38,-330,115,42,-330,111,45,-250,120,42,-250,111,38,-250,115,42,-250,111,48,-250,111,48,-330,111,42,-250,111,48,-330,111,42,-330,111,45,-330,120,42,-330,111,48,-330,111,45,-250,120,48,-250,111,42,-250,111,48,-250,111,52,-250,115,52,-330,115,48,-250,111,52,-330,115,48,-330,111,45,-330,120,48,-330,111,52,-330,115,45,-250,120,52,-250,115,48,-250,111,52,-250,115,54,-250,120,54,-330,120,52,-250,115,54,-330,120,52,-330,115,45,-330,120,52,-330,115,54,-330,120,45,-250,120,54,-250,120,52,-250,115],[53,"d",31,-317,113,31,-247,113,59,-247,113,31,-317,113,59,-247,113,59,-317,113,31,-317,135,59,-317,135,59,-247,135,31,-317,135,59,-247,135,31,-247,135,31,-317,113,59,-317,113,59,-317,135,31,-317,113,59,-317,135,31,-317,135,59,-247,113,31,-247,113,31,-247,135,59,-247,113,31,-247,135,59,-247,135,31,-317,113,31,-317,135,31,-247,135,31,-317,113,31,-247,135,31,-247,113,59,-317,113,59,-247,113,59,-247,135,59,-317,113,59,-247,135,59,-317,135],[54,"f",70,-252,145,70,-208,145,100,-208,145,70,-252,145,100,-208,145,100,-252,145,70,-252,172,100,-252,172,100,-208,172,70,-252,172,100,-208,172,70,-208,172,70,-252,145,100,-252,145,100,-252,172,70,-252,145,100,-252,172,70,-252,172,100,-208,145,70,-208,145,70,-208,172,100,-208,145,70,-208,172,100,-208,172,70,-252,145,70,-252,172,70,-208,172,70,-252,145,70,-208,172,70,-208,145,100,-252,145,100,-208,145,100,-208,172,100,-252,145,100,-208,172,100,-252,172],[55,"w",-88,50,165,-88,57,166,-84,57,166,-88,50,165,-84,57,166,-84,50,165,-84,50,185,-84,50,165,-84,57,166,-88,50,185,-88,57,166,-88,50,165,-88,57,166,-88,63,170,-84,63,170,-88,57,166,-84,63,170,-84,57,166,-84,50,185,-84,57,166,-84,63,170,-88,50,185,-88,63,170,-88,57,166,-88,63,170,-88,67,175,-84,67,175,-88,63,170,-84,67,175,-84,63,170,-84,50,185,-84,63,170,-84,67,175,-88,50,185,-88,67,175,-88,63,170,-88,67,175,-88,70,182,-84,70,182,-88,67,175,-84,70,182,-84,67,175,-84,50,185,-84,67,175,-84,70,182,-88,50,185,-88,70,182,-88,67,175,-88,70,182,-88,70,189,-84,70,189,-88,70,182,-84,70,189,-84,70,182,-84,50,185,-84,70,182,-84,70,189,-88,50,185,-88,70,189,-88,70,182,-88,70,189,-88,67,195,-84,67,195,-88,70,189,-84,67,195,-84,70,189,-84,50,185,-84,70,189,-84,67,195,-88,50,185,-88,67,195,-88,70,189,-88,67,195,-88,63,200,-84,63,200,-88,67,195,-84,63,200,-84,67,195,-84,50,185,-84,67,195,-84,63,200,-88,50,185,-88,63,200,-88,67,195,-88,63,200,-88,57,204,-84,57,204,-88,63,200,-84,57,204,-84,63,200,-84,50,185,-84,63,200,-84,57,204,-88,50,185,-88,57,204,-88,63,200,-88,57,204,-88,50,205,-84,50,205,-88,57,204,-84,50,205,-84,57,204,-84,50,185,-84,57,204,-84,50,205,-88,50,185,-88,50,205,-88,57,204,-88,50,205,-88,43,204,-84,43,204,-88,50,205,-84,43,204,-84,50,205,-84,50,185,-84,50,205,-84,43,204,-88,50,185,-88,43,204,-88,50,205,-88,43,204,-88,37,200,-84,37,200,-88,43,204,-84,37,200,-84,43,204,-84,50,185,-84,43,204,-84,37,200,-88,50,185,-88,37,200,-88,43,204,-88,37,200,-88,33,195,-84,33,195,-88,37,200,-84,33,195,-84,37,200,-84,50,185,-84,37,200,-84,33,195,-88,50,185,-88,33,195,-88,37,200,-88,33,195,-88,30,189,-84,30,189,-88,33,195,-84,30,189,-84,33,195,-84,50,185,-84,33,195,-84,30,189,-88,50,185,-88,30,189,-88,33,195,-88,30,189,-88,30,182,-84,30,182,-88,30,189,-84,30,182,-84,30,189,-84,50,185,-84,30,189,-84,30,182,-88,50,185,-88,30,182,-88,30,189,-88,30,182,-88,33,175,-84,33,175,-88,30,182,-84,33,175,-84,30,182,-84,50,185,-84,30,182,-84,33,175,-88,50,185,-88,33,175,-88,30,182,-88,33,175,-88,37,170,-84,37,170,-88,33,175,-84,37,170,-84,33,175,-84,50,185,-84,33,175,-84,37,170,-88,50,185,-88,37,170,-88,33,175,-88,37,170,-88,43,166,-84,43,166,-88,37,170,-84,43,166,-84,37,170,-84,50,185,-84,37,170,-84,43,166,-88,50,185,-88,43,166,-88,37,170,-88,43,166,-88,50,165,-84,50,165,-88,43,166,-84,50,165,-84,43,166,-84,50,185,-84,43,166,-84,50,165,-88,50,185,-88,50,165,-88,43,166],[56,"w",85,50,165,85,57,166,88,57,166,85,50,165,88,57,166,88,50,165,88,50,185,88,50,165,88,57,166,85,50,185,85,57,166,85,50,165,85,57,166,85,63,170,88,63,170,85,57,166,88,63,170,88,57,166,88,50,185,88,57,166,88,63,170,85,50,185,85,63,170,85,57,166,85,63,170,85,67,175,88,67,175,85,63,170,88,67,175,88,63,170,88,50,185,88,63,170,88,67,175,85,50,185,85,67,175,85,63,170,85,67,175,85,70,182,88,70,182,85,67,175,88,70,182,88,67,175,88,50,185,88,67,175,88,70,182,85,50,185,85,70,182,85,67,175,85,70,182,85,70,189,88,70,189,85,70,182,88,70,189,88,70,182,88,50,185,88,70,182,88,70,189,85,50,185,85,70,189,85,70,182,85,70,189,85,67,195,88,67,195,85,70,189,88,67,195,88,70,189,88,50,185,88,70,189,88,67,195,85,50,185,85,67,195,85,70,189,85,67,195,85,63,200,88,63,200,85,67,195,88,63,200,88,67,195,88,50,185,88,67,195,88,63,200,85,50,185,85,63,200,85,67,195,85,63,200,85,57,204,88,57,204,85,63,200,88,57,204,88,63,200,88,50,185,88,63,200,88,57,204,85,50,185,85,57,204,85,63,200,85,57,204,85,50,205,88,50,205,85,57,204,88,50,205,88,57,204,88,50,185,88,57,204,88,50,205,85,50,185,85,50,205,85,57,204,85,50,205,85,43,204,88,43,204,85,50,205,88,43,204,88,50,205,88,50,185,88,50,205,88,43,204,85,50,185,85,43,204,85,50,205,85,43,204,85,37,200,88,37,200,85,43,204,88,37,200,88,43,204,88,50,185,88,43,204,88,37,200,85,50,185,85,37,200,85,43,204,85,37,200,85,33,195,88,33,195,85,37,200,88,33,195,88,37,200,88,50,185,88,37,200,88,33,195,85,50,185,85,33,195,85,37,200,85,33,195,85,30,189,88,30,189,85,33,195,88,30,189,88,33,195,88,50,185,88,33,195,88,30,189,85,50,185,85,30,189,85,33,195,85,30,189,85,30,182,88,30,182,85,30,189,88,30,182,88,30,189,88,50,185,88,30,189,88,30,182,85,50,185,85,30,182,85,30,189,85,30,182,85,33,175,88,33,175,85,30,182,88,33,175,88,30,182,88,50,185,88,30,182,88,33,175,85,50,185,85,33,175,85,30,182,85,33,175,85,37,170,88,37,170,85,33,175,88,37,170,88,33,175,88,50,185,88,33,175,88,37,170,85,50,185,85,37,170,85,33,175,85,37,170,85,43,166,88,43,166,85,37,170,88,43,166,88,37,170,88,50,185,88,37,170,88,43,166,85,50,185,85,43,166,85,37,170,85,43,166,85,50,165,88,50,165,85,43,166,88,50,165,88,43,166,88,50,185,88,43,166,88,50,165,85,50,185,85,50,165,85,43,166],[57,"k",-155,-271,6,-152,-271,6,-152,-271,30,-155,-271,6,-152,-271,30,-155,-271,30,-155,-253,6,-152,-253,30,-152,-253,6,-155,-253,6,-155,-253,30,-152,-253,30,-155,-271,6,-155,-253,6,-155,-253,30,-155,-271,6,-155,-253,30,-155,-271,30,-152,-271,6,-152,-271,30,-152,-253,30,-152,-271,6,-152,-253,30,-152,-253,6,-155,-271,6,-152,-271,6,-152,-253,6,-155,-271,6,-152,-253,6,-155,-253,6,-155,-271,30,-155,-253,30,-152,-253,30,-155,-271,30,-152,-253,30,-152,-271,30,-155,-246,6,-152,-246,6,-152,-246,30,-155,-246,6,-152,-246,30,-155,-246,30,-155,-228,6,-152,-228,30,-152,-228,6,-155,-228,6,-155,-228,30,-152,-228,30,-155,-246,6,-155,-228,6,-155,-228,30,-155,-246,6,-155,-228,30,-155,-246,30,-152,-246,6,-152,-246,30,-152,-228,30,-152,-246,6,-152,-228,30,-152,-228,6,-155,-246,6,-152,-246,6,-152,-228,6,-155,-246,6,-152,-228,6,-155,-228,6,-155,-246,30,-155,-228,30,-152,-228,30,-155,-246,30,-152,-228,30,-152,-246,30,-155,-221,6,-152,-221,6,-152,-221,30,-155,-221,6,-152,-221,30,-155,-221,30,-155,-203,6,-152,-203,30,-152,-203,6,-155,-203,6,-155,-203,30,-152,-203,30,-155,-221,6,-155,-203,6,-155,-203,30,-155,-221,6,-155,-203,30,-155,-221,30,-152,-221,6,-152,-221,30,-152,-203,30,-152,-221,6,-152,-203,30,-152,-203,6,-155,-221,6,-152,-221,6,-152,-203,6,-155,-221,6,-152,-203,6,-155,-203,6,-155,-221,30,-155,-203,30,-152,-203,30,-155,-221,30,-152,-203,30,-152,-221,30,-155,-196,6,-152,-196,6,-152,-196,30,-155,-196,6,-152,-196,30,-155,-196,30,-155,-178,6,-152,-178,30,-152,-178,6,-155,-178,6,-155,-178,30,-152,-178,30,-155,-196,6,-155,-178,6,-155,-178,30,-155,-196,6,-155,-178,30,-155,-196,30,-152,-196,6,-152,-196,30,-152,-178,30,-152,-196,6,-152,-178,30,-152,-178,6,-155,-196,6,-152,-196,6,-152,-178,6,-155,-196,6,-152,-178,6,-155,-178,6,-155,-196,30,-155,-178,30,-152,-178,30,-155,-196,30,-152,-178,30,-152,-196,30,-155,-171,6,-152,-171,6,-152,-171,30,-155,-171,6,-152,-171,30,-155,-171,30,-155,-153,6,-152,-153,30,-152,-153,6,-155,-153,6,-155,-153,30,-152,-153,30,-155,-171,6,-155,-153,6,-155,-153,30,-155,-171,6,-155,-153,30,-155,-171,30,-152,-171,6,-152,-171,30,-152,-153,30,-152,-171,6,-152,-153,30,-152,-153,6,-155,-171,6,-152,-171,6,-152,-153,6,-155,-171,6,-152,-153,6,-155,-153,6,-155,-171,30,-155,-153,30,-152,-153,30,-155,-171,30,-152,-153,30,-152,-171,30,-155,-146,6,-152,-146,6,-152,-146,30,-155,-146,6,-152,-146,30,-155,-146,30,-155,-128,6,-152,-128,30,-152,-128,6,-155,-128,6,-155,-128,30,-152,-128,30,-155,-146,6,-155,-128,6,-155,-128,30,-155,-146,6,-155,-128,30,-155,-146,30,-152,-146,6,-152,-146,30,-152,-128,30,-152,-146,6,-152,-128,30,-152,-128,6,-155,-146,6,-152,-146,6,-152,-128,6,-155,-146,6,-152,-128,6,-155,-128,6,-155,-146,30,-155,-128,30,-152,-128,30,-155,-146,30,-152,-128,30,-152,-146,30,-155,-121,6,-152,-121,6,-152,-121,30,-155,-121,6,-152,-121,30,-155,-121,30,-155,-103,6,-152,-103,30,-152,-103,6,-155,-103,6,-155,-103,30,-152,-103,30,-155,-121,6,-155,-103,6,-155,-103,30,-155,-121,6,-155,-103,30,-155,-121,30,-152,-121,6,-152,-121,30,-152,-103,30,-152,-121,6,-152,-103,30,-152,-103,6,-155,-121,6,-152,-121,6,-152,-103,6,-155,-121,6,-152,-103,6,-155,-103,6,-155,-121,30,-155,-103,30,-152,-103,30,-155,-121,30,-152,-103,30,-152,-121,30,-155,-96,6,-152,-96,6,-152,-96,30,-155,-96,6,-152,-96,30,-155,-96,30,-155,-78,6,-152,-78,30,-152,-78,6,-155,-78,6,-155,-78,30,-152,-78,30,-155,-96,6,-155,-78,6,-155,-78,30,-155,-96,6,-155,-78,30,-155,-96,30,-152,-96,6,-152,-96,30,-152,-78,30,-152,-96,6,-152,-78,30,-152,-78,6,-155,-96,6,-152,-96,6,-152,-78,6,-155,-96,6,-152,-78,6,-155,-78,6,-155,-96,30,-155,-78,30,-152,-78,30,-155,-96,30,-152,-78,30,-152,-96,30,-155,-71,6,-152,-71,6,-152,-71,30,-155,-71,6,-152,-71,30,-155,-71,30,-155,-53,6,-152,-53,30,-152,-53,6,-155,-53,6,-155,-53,30,-152,-53,30,-155,-71,6,-155,-53,6,-155,-53,30,-155,-71,6,-155,-53,30,-155,-71,30,-152,-71,6,-152,-71,30,-152,-53,30,-152,-71,6,-152,-53,30,-152,-53,6,-155,-71,6,-152,-71,6,-152,-53,6,-155,-71,6,-152,-53,6,-155,-53,6,-155,-71,30,-155,-53,30,-152,-53,30,-155,-71,30,-152,-53,30,-152,-71,30,-155,-46,6,-152,-46,6,-152,-46,30,-155,-46,6,-152,-46,30,-155,-46,30,-155,-28,6,-152,-28,30,-152,-28,6,-155,-28,6,-155,-28,30,-152,-28,30,-155,-46,6,-155,-28,6,-155,-28,30,-155,-46,6,-155,-28,30,-155,-46,30,-152,-46,6,-152,-46,30,-152,-28,30,-152,-46,6,-152,-28,30,-152,-28,6,-155,-46,6,-152,-46,6,-152,-28,6,-155,-46,6,-152,-28,6,-155,-28,6,-155,-46,30,-155,-28,30,-152,-28,30,-155,-46,30,-152,-28,30,-152,-46,30,-155,-21,6,-152,-21,6,-152,-21,30,-155,-21,6,-152,-21,30,-155,-21,30,-155,-3,6,-152,-3,30,-152,-3,6,-155,-3,6,-155,-3,30,-152,-3,30,-155,-21,6,-155,-3,6,-155,-3,30,-155,-21,6,-155,-3,30,-155,-21,30,-152,-21,6,-152,-21,30,-152,-3,30,-152,-21,6,-152,-3,30,-152,-3,6,-155,-21,6,-152,-21,6,-152,-3,6,-155,-21,6,-152,-3,6,-155,-3,6,-155,-21,30,-155,-3,30,-152,-3,30,-155,-21,30,-152,-3,30,-152,-21,30,-155,4,6,-152,4,6,-152,4,30,-155,4,6,-152,4,30,-155,4,30,-155,22,6,-152,22,30,-152,22,6,-155,22,6,-155,22,30,-152,22,30,-155,4,6,-155,22,6,-155,22,30,-155,4,6,-155,22,30,-155,4,30,-152,4,6,-152,4,30,-152,22,30,-152,4,6,-152,22,30,-152,22,6,-155,4,6,-152,4,6,-152,22,6,-155,4,6,-152,22,6,-155,22,6,-155,4,30,-155,22,30,-152,22,30,-155,4,30,-152,22,30,-152,4,30,-155,29,6,-152,29,6,-152,29,30,-155,29,6,-152,29,30,-155,29,30,-155,47,6,-152,47,30,-152,47,6,-155,47,6,-155,47,30,-152,47,30,-155,29,6,-155,47,6,-155,47,30,-155,29,6,-155,47,30,-155,29,30,-152,29,6,-152,29,30,-152,47,30,-152,29,6,-152,47,30,-152,47,6,-155,29,6,-152,29,6,-152,47,6,-155,29,6,-152,47,6,-155,47,6,-155,29,30,-155,47,30,-152,47,30,-155,29,30,-152,47,30,-152,29,30,-155,54,6,-152,54,6,-152,54,30,-155,54,6,-152,54,30,-155,54,30,-155,72,6,-152,72,30,-152,72,6,-155,72,6,-155,72,30,-152,72,30,-155,54,6,-155,72,6,-155,72,30,-155,54,6,-155,72,30,-155,54,30,-152,54,6,-152,54,30,-152,72,30,-152,54,6,-152,72,30,-152,72,6,-155,54,6,-152,54,6,-152,72,6,-155,54,6,-152,72,6,-155,72,6,-155,54,30,-155,72,30,-152,72,30,-155,54,30,-152,72,30,-152,54,30,-155,79,6,-152,79,6,-152,79,30,-155,79,6,-152,79,30,-155,79,30,-155,97,6,-152,97,30,-152,97,6,-155,97,6,-155,97,30,-152,97,30,-155,79,6,-155,97,6,-155,97,30,-155,79,6,-155,97,30,-155,79,30,-152,79,6,-152,79,30,-152,97,30,-152,79,6,-152,97,30,-152,97,6,-155,79,6,-152,79,6,-152,97,6,-155,79,6,-152,97,6,-155,97,6,-155,79,30,-155,97,30,-152,97,30,-155,79,30,-152,97,30,-152,79,30,-155,104,6,-152,104,6,-152,104,30,-155,104,6,-152,104,30,-155,104,30,-155,122,6,-152,122,30,-152,122,6,-155,122,6,-155,122,30,-152,122,30,-155,104,6,-155,122,6,-155,122,30,-155,104,6,-155,122,30,-155,104,30,-152,104,6,-152,104,30,-152,122,30,-152,104,6,-152,122,30,-152,122,6,-155,104,6,-152,104,6,-152,122,6,-155,104,6,-152,122,6,-155,122,6,-155,104,30,-155,122,30,-152,122,30,-155,104,30,-152,122,30,-152,104,30,-155,129,6,-152,129,6,-152,129,30,-155,129,6,-152,129,30,-155,129,30,-155,147,6,-152,147,30,-152,147,6,-155,147,6,-155,147,30,-152,147,30,-155,129,6,-155,147,6,-155,147,30,-155,129,6,-155,147,30,-155,129,30,-152,129,6,-152,129,30,-152,147,30,-152,129,6,-152,147,30,-152,147,6,-155,129,6,-152,129,6,-152,147,6,-155,129,6,-152,147,6,-155,147,6,-155,129,30,-155,147,30,-152,147,30,-155,129,30,-152,147,30,-152,129,30,-155,154,6,-152,154,6,-152,154,30,-155,154,6,-152,154,30,-155,154,30,-155,172,6,-152,172,30,-152,172,6,-155,172,6,-155,172,30,-152,172,30,-155,154,6,-155,172,6,-155,172,30,-155,154,6,-155,172,30,-155,154,30,-152,154,6,-152,154,30,-152,172,30,-152,154,6,-152,172,30,-152,172,6,-155,154,6,-152,154,6,-152,172,6,-155,154,6,-152,172,6,-155,172,6,-155,154,30,-155,172,30,-152,172,30,-155,154,30,-152,172,30,-152,154,30,-155,179,6,-152,179,6,-152,179,30,-155,179,6,-152,179,30,-155,179,30,-155,197,6,-152,197,30,-152,197,6,-155,197,6,-155,197,30,-152,197,30,-155,179,6,-155,197,6,-155,197,30,-155,179,6,-155,197,30,-155,179,30,-152,179,6,-152,179,30,-152,197,30,-152,179,6,-152,197,30,-152,197,6,-155,179,6,-152,179,6,-152,197,6,-155,179,6,-152,197,6,-155,197,6,-155,179,30,-155,197,30,-152,197,30,-155,179,30,-152,197,30,-152,179,30,-155,204,6,-152,204,6,-152,204,30,-155,204,6,-152,204,30,-155,204,30,-155,222,6,-152,222,30,-152,222,6,-155,222,6,-155,222,30,-152,222,30,-155,204,6,-155,222,6,-155,222,30,-155,204,6,-155,222,30,-155,204,30,-152,204,6,-152,204,30,-152,222,30,-152,204,6,-152,222,30,-152,222,6,-155,204,6,-152,204,6,-152,222,6,-155,204,6,-152,222,6,-155,222,6,-155,204,30,-155,222,30,-152,222,30,-155,204,30,-152,222,30,-152,204,30,-155,229,6,-152,229,6,-152,229,30,-155,229,6,-152,229,30,-155,229,30,-155,247,6,-152,247,30,-152,247,6,-155,247,6,-155,247,30,-152,247,30,-155,229,6,-155,247,6,-155,247,30,-155,229,6,-155,247,30,-155,229,30,-152,229,6,-152,229,30,-152,247,30,-152,229,6,-152,247,30,-152,247,6,-155,229,6,-152,229,6,-152,247,6,-155,229,6,-152,247,6,-155,247,6,-155,229,30,-155,247,30,-152,247,30,-155,229,30,-152,247,30,-152,229,30,-155,254,6,-152,254,6,-152,254,30,-155,254,6,-152,254,30,-155,254,30,-155,272,6,-152,272,30,-152,272,6,-155,272,6,-155,272,30,-152,272,30,-155,254,6,-155,272,6,-155,272,30,-155,254,6,-155,272,30,-155,254,30,-152,254,6,-152,254,30,-152,272,30,-152,254,6,-152,272,30,-152,272,6,-155,254,6,-152,254,6,-152,272,6,-155,254,6,-152,272,6,-155,272,6,-155,254,30,-155,272,30,-152,272,30,-155,254,30,-152,272,30,-152,254,30],[58,"k",152,-271,6,155,-271,6,155,-271,30,152,-271,6,155,-271,30,152,-271,30,152,-253,6,155,-253,30,155,-253,6,152,-253,6,152,-253,30,155,-253,30,152,-271,6,152,-253,6,152,-253,30,152,-271,6,152,-253,30,152,-271,30,155,-271,6,155,-271,30,155,-253,30,155,-271,6,155,-253,30,155,-253,6,152,-271,6,155,-271,6,155,-253,6,152,-271,6,155,-253,6,152,-253,6,152,-271,30,152,-253,30,155,-253,30,152,-271,30,155,-253,30,155,-271,30,152,-246,6,155,-246,6,155,-246,30,152,-246,6,155,-246,30,152,-246,30,152,-228,6,155,-228,30,155,-228,6,152,-228,6,152,-228,30,155,-228,30,152,-246,6,152,-228,6,152,-228,30,152,-246,6,152,-228,30,152,-246,30,155,-246,6,155,-246,30,155,-228,30,155,-246,6,155,-228,30,155,-228,6,152,-246,6,155,-246,6,155,-228,6,152,-246,6,155,-228,6,152,-228,6,152,-246,30,152,-228,30,155,-228,30,152,-246,30,155,-228,30,155,-246,30,152,-221,6,155,-221,6,155,-221,30,152,-221,6,155,-221,30,152,-221,30,152,-203,6,155,-203,30,155,-203,6,152,-203,6,152,-203,30,155,-203,30,152,-221,6,152,-203,6,152,-203,30,152,-221,6,152,-203,30,152,-221,30,155,-221,6,155,-221,30,155,-203,30,155,-221,6,155,-203,30,155,-203,6,152,-221,6,155,-221,6,155,-203,6,152,-221,6,155,-203,6,152,-203,6,152,-221,30,152,-203,30,155,-203,30,152,-221,30,155,-203,30,155,-221,30,152,-196,6,155,-196,6,155,-196,30,152,-196,6,155,-196,30,152,-196,30,152,-178,6,155,-178,30,155,-178,6,152,-178,6,152,-178,30,155,-178,30,152,-196,6,152,-178,6,152,-178,30,152,-196,6,152,-178,30,152,-196,30,155,-196,6,155,-196,30,155,-178,30,155,-196,6,155,-178,30,155,-178,6,152,-196,6,155,-196,6,155,-178,6,152,-196,6,155,-178,6,152,-178,6,152,-196,30,152,-178,30,155,-178,30,152,-196,30,155,-178,30,155,-196,30,152,-171,6,155,-171,6,155,-171,30,152,-171,6,155,-171,30,152,-171,30,152,-153,6,155,-153,30,155,-153,6,152,-153,6,152,-153,30,155,-153,30,152,-171,6,152,-153,6,152,-153,30,152,-171,6,152,-153,30,152,-171,30,155,-171,6,155,-171,30,155,-153,30,155,-171,6,155,-153,30,155,-153,6,152,-171,6,155,-171,6,155,-153,6,152,-171,6,155,-153,6,152,-153,6,152,-171,30,152,-153,30,155,-153,30,152,-171,30,155,-153,30,155,-171,30,152,-146,6,155,-146,6,155,-146,30,152,-146,6,155,-146,30,152,-146,30,152,-128,6,155,-128,30,155,-128,6,152,-128,6,152,-128,30,155,-128,30,152,-146,6,152,-128,6,152,-128,30,152,-146,6,152,-128,30,152,-146,30,155,-146,6,155,-146,30,155,-128,30,155,-146,6,155,-128,30,155,-128,6,152,-146,6,155,-146,6,155,-128,6,152,-146,6,155,-128,6,152,-128,6,152,-146,30,152,-128,30,155,-128,30,152,-146,30,155,-128,30,155,-146,30,152,-121,6,155,-121,6,155,-121,30,152,-121,6,155,-121,30,152,-121,30,152,-103,6,155,-103,30,155,-103,6,152,-103,6,152,-103,30,155,-103,30,152,-121,6,152,-103,6,152,-103,30,152,-121,6,152,-103,30,152,-121,30,155,-121,6,155,-121,30,155,-103,30,155,-121,6,155,-103,30,155,-103,6,152,-121,6,155,-121,6,155,-103,6,152,-121,6,155,-103,6,152,-103,6,152,-121,30,152,-103,30,155,-103,30,152,-121,30,155,-103,30,155,-121,30,152,-96,6,155,-96,6,155,-96,30,152,-96,6,155,-96,30,152,-96,30,152,-78,6,155,-78,30,155,-78,6,152,-78,6,152,-78,30,155,-78,30,152,-96,6,152,-78,6,152,-78,30,152,-96,6,152,-78,30,152,-96,30,155,-96,6,155,-96,30,155,-78,30,155,-96,6,155,-78,30,155,-78,6,152,-96,6,155,-96,6,155,-78,6,152,-96,6,155,-78,6,152,-78,6,152,-96,30,152,-78,30,155,-78,30,152,-96,30,155,-78,30,155,-96,30,152,-71,6,155,-71,6,155,-71,30,152,-71,6,155,-71,30,152,-71,30,152,-53,6,155,-53,30,155,-53,6,152,-53,6,152,-53,30,155,-53,30,152,-71,6,152,-53,6,152,-53,30,152,-71,6,152,-53,30,152,-71,30,155,-71,6,155,-71,30,155,-53,30,155,-71,6,155,-53,30,155,-53,6,152,-71,6,155,-71,6,155,-53,6,152,-71,6,155,-53,6,152,-53,6,152,-71,30,152,-53,30,155,-53,30,152,-71,30,155,-53,30,155,-71,30,152,-46,6,155,-46,6,155,-46,30,152,-46,6,155,-46,30,152,-46,30,152,-28,6,155,-28,30,155,-28,6,152,-28,6,152,-28,30,155,-28,30,152,-46,6,152,-28,6,152,-28,30,152,-46,6,152,-28,30,152,-46,30,155,-46,6,155,-46,30,155,-28,30,155,-46,6,155,-28,30,155,-28,6,152,-46,6,155,-46,6,155,-28,6,152,-46,6,155,-28,6,152,-28,6,152,-46,30,152,-28,30,155,-28,30,152,-46,30,155,-28,30,155,-46,30,152,-21,6,155,-21,6,155,-21,30,152,-21,6,155,-21,30,152,-21,30,152,-3,6,155,-3,30,155,-3,6,152,-3,6,152,-3,30,155,-3,30,152,-21,6,152,-3,6,152,-3,30,152,-21,6,152,-3,30,152,-21,30,155,-21,6,155,-21,30,155,-3,30,155,-21,6,155,-3,30,155,-3,6,152,-21,6,155,-21,6,155,-3,6,152,-21,6,155,-3,6,152,-3,6,152,-21,30,152,-3,30,155,-3,30,152,-21,30,155,-3,30,155,-21,30,152,4,6,155,4,6,155,4,30,152,4,6,155,4,30,152,4,30,152,22,6,155,22,30,155,22,6,152,22,6,152,22,30,155,22,30,152,4,6,152,22,6,152,22,30,152,4,6,152,22,30,152,4,30,155,4,6,155,4,30,155,22,30,155,4,6,155,22,30,155,22,6,152,4,6,155,4,6,155,22,6,152,4,6,155,22,6,152,22,6,152,4,30,152,22,30,155,22,30,152,4,30,155,22,30,155,4,30,152,29,6,155,29,6,155,29,30,152,29,6,155,29,30,152,29,30,152,47,6,155,47,30,155,47,6,152,47,6,152,47,30,155,47,30,152,29,6,152,47,6,152,47,30,152,29,6,152,47,30,152,29,30,155,29,6,155,29,30,155,47,30,155,29,6,155,47,30,155,47,6,152,29,6,155,29,6,155,47,6,152,29,6,155,47,6,152,47,6,152,29,30,152,47,30,155,47,30,152,29,30,155,47,30,155,29,30,152,54,6,155,54,6,155,54,30,152,54,6,155,54,30,152,54,30,152,72,6,155,72,30,155,72,6,152,72,6,152,72,30,155,72,30,152,54,6,152,72,6,152,72,30,152,54,6,152,72,30,152,54,30,155,54,6,155,54,30,155,72,30,155,54,6,155,72,30,155,72,6,152,54,6,155,54,6,155,72,6,152,54,6,155,72,6,152,72,6,152,54,30,152,72,30,155,72,30,152,54,30,155,72,30,155,54,30,152,79,6,155,79,6,155,79,30,152,79,6,155,79,30,152,79,30,152,97,6,155,97,30,155,97,6,152,97,6,152,97,30,155,97,30,152,79,6,152,97,6,152,97,30,152,79,6,152,97,30,152,79,30,155,79,6,155,79,30,155,97,30,155,79,6,155,97,30,155,97,6,152,79,6,155,79,6,155,97,6,152,79,6,155,97,6,152,97,6,152,79,30,152,97,30,155,97,30,152,79,30,155,97,30,155,79,30,152,104,6,155,104,6,155,104,30,152,104,6,155,104,30,152,104,30,152,122,6,155,122,30,155,122,6,152,122,6,152,122,30,155,122,30,152,104,6,152,122,6,152,122,30,152,104,6,152,122,30,152,104,30,155,104,6,155,104,30,155,122,30,155,104,6,155,122,30,155,122,6,152,104,6,155,104,6,155,122,6,152,104,6,155,122,6,152,122,6,152,104,30,152,122,30,155,122,30,152,104,30,155,122,30,155,104,30,152,129,6,155,129,6,155,129,30,152,129,6,155,129,30,152,129,30,152,147,6,155,147,30,155,147,6,152,147,6,152,147,30,155,147,30,152,129,6,152,147,6,152,147,30,152,129,6,152,147,30,152,129,30,155,129,6,155,129,30,155,147,30,155,129,6,155,147,30,155,147,6,152,129,6,155,129,6,155,147,6,152,129,6,155,147,6,152,147,6,152,129,30,152,147,30,155,147,30,152,129,30,155,147,30,155,129,30,152,154,6,155,154,6,155,154,30,152,154,6,155,154,30,152,154,30,152,172,6,155,172,30,155,172,6,152,172,6,152,172,30,155,172,30,152,154,6,152,172,6,152,172,30,152,154,6,152,172,30,152,154,30,155,154,6,155,154,30,155,172,30,155,154,6,155,172,30,155,172,6,152,154,6,155,154,6,155,172,6,152,154,6,155,172,6,152,172,6,152,154,30,152,172,30,155,172,30,152,154,30,155,172,30,155,154,30,152,179,6,155,179,6,155,179,30,152,179,6,155,179,30,152,179,30,152,197,6,155,197,30,155,197,6,152,197,6,152,197,30,155,197,30,152,179,6,152,197,6,152,197,30,152,179,6,152,197,30,152,179,30,155,179,6,155,179,30,155,197,30,155,179,6,155,197,30,155,197,6,152,179,6,155,179,6,155,197,6,152,179,6,155,197,6,152,197,6,152,179,30,152,197,30,155,197,30,152,179,30,155,197,30,155,179,30,152,204,6,155,204,6,155,204,30,152,204,6,155,204,30,152,204,30,152,222,6,155,222,30,155,222,6,152,222,6,152,222,30,155,222,30,152,204,6,152,222,6,152,222,30,152,204,6,152,222,30,152,204,30,155,204,6,155,204,30,155,222,30,155,204,6,155,222,30,155,222,6,152,204,6,155,204,6,155,222,6,152,204,6,155,222,6,152,222,6,152,204,30,152,222,30,155,222,30,152,204,30,155,222,30,155,204,30,152,229,6,155,229,6,155,229,30,152,229,6,155,229,30,152,229,30,152,247,6,155,247,30,155,247,6,152,247,6,152,247,30,155,247,30,152,229,6,152,247,6,152,247,30,152,229,6,152,247,30,152,229,30,155,229,6,155,229,30,155,247,30,155,229,6,155,247,30,155,247,6,152,229,6,155,229,6,155,247,6,152,229,6,155,247,6,152,247,6,152,229,30,152,247,30,155,247,30,152,229,30,155,247,30,155,229,30,152,254,6,155,254,6,155,254,30,152,254,6,155,254,30,152,254,30,152,272,6,155,272,30,155,272,6,152,272,6,152,272,30,155,272,30,152,254,6,152,272,6,152,272,30,152,254,6,152,272,30,152,254,30,155,254,6,155,254,30,155,272,30,155,254,6,155,272,30,155,272,6,152,254,6,155,254,6,155,272,6,152,254,6,155,272,6,152,272,6,152,254,30,152,272,30,155,272,30,152,254,30,155,272,30,155,254,30],[59,"s",-150,-185,49,-144,-185,49,-144,-187,55,-150,-185,49,-144,-187,55,-150,-187,55,-150,-179,51,-144,-182,57,-144,-179,51,-150,-179,51,-150,-182,57,-144,-182,57,-150,-185,49,-150,-179,51,-150,-182,57,-150,-185,49,-150,-182,57,-150,-187,55,-144,-185,49,-144,-187,55,-144,-182,57,-144,-185,49,-144,-182,57,-144,-179,51,-150,-185,49,-144,-185,49,-144,-179,51,-150,-185,49,-144,-179,51,-150,-179,51,-150,-187,55,-150,-182,57,-144,-182,57,-150,-187,55,-144,-182,57,-144,-187,55,-150,-197,65,-144,-197,65,-144,-203,67,-150,-197,65,-144,-203,67,-150,-203,67,-150,-195,70,-144,-201,73,-144,-195,70,-150,-195,70,-150,-201,73,-144,-201,73,-150,-197,65,-150,-195,70,-150,-201,73,-150,-197,65,-150,-201,73,-150,-203,67,-144,-197,65,-144,-203,67,-144,-201,73,-144,-197,65,-144,-201,73,-144,-195,70,-150,-197,65,-144,-197,65,-144,-195,70,-150,-197,65,-144,-195,70,-150,-195,70,-150,-203,67,-150,-201,73,-144,-201,73,-150,-203,67,-144,-201,73,-144,-203,67,-150,-217,67,-144,-217,67,-144,-223,65,-150,-217,67,-144,-223,65,-150,-223,65,-150,-219,73,-144,-225,70,-144,-219,73,-150,-219,73,-150,-225,70,-144,-225,70,-150,-217,67,-150,-219,73,-150,-225,70,-150,-217,67,-150,-225,70,-150,-223,65,-144,-217,67,-144,-223,65,-144,-225,70,-144,-217,67,-144,-225,70,-144,-219,73,-150,-217,67,-144,-217,67,-144,-219,73,-150,-217,67,-144,-219,73,-150,-219,73,-150,-223,65,-150,-225,70,-144,-225,70,-150,-223,65,-144,-225,70,-144,-223,65,-150,-233,55,-144,-233,55,-144,-235,49,-150,-233,55,-144,-235,49,-150,-235,49,-150,-238,57,-144,-241,51,-144,-238,57,-150,-238,57,-150,-241,51,-144,-241,51,-150,-233,55,-150,-238,57,-150,-241,51,-150,-233,55,-150,-241,51,-150,-235,49,-144,-233,55,-144,-235,49,-144,-241,51,-144,-233,55,-144,-241,51,-144,-238,57,-150,-233,55,-144,-233,55,-144,-238,57,-150,-233,55,-144,-238,57,-150,-238,57,-150,-235,49,-150,-241,51,-144,-241,51,-150,-235,49,-144,-241,51,-144,-235,49,-150,-235,35,-144,-235,35,-144,-233,29,-150,-235,35,-144,-233,29,-150,-233,29,-150,-241,33,-144,-238,27,-144,-241,33,-150,-241,33,-150,-238,27,-144,-238,27,-150,-235,35,-150,-241,33,-150,-238,27,-150,-235,35,-150,-238,27,-150,-233,29,-144,-235,35,-144,-233,29,-144,-238,27,-144,-235,35,-144,-238,27,-144,-241,33,-150,-235,35,-144,-235,35,-144,-241,33,-150,-235,35,-144,-241,33,-150,-241,33,-150,-233,29,-150,-238,27,-144,-238,27,-150,-233,29,-144,-238,27,-144,-233,29,-150,-223,19,-144,-223,19,-144,-217,17,-150,-223,19,-144,-217,17,-150,-217,17,-150,-225,14,-144,-219,11,-144,-225,14,-150,-225,14,-150,-219,11,-144,-219,11,-150,-223,19,-150,-225,14,-150,-219,11,-150,-223,19,-150,-219,11,-150,-217,17,-144,-223,19,-144,-217,17,-144,-219,11,-144,-223,19,-144,-219,11,-144,-225,14,-150,-223,19,-144,-223,19,-144,-225,14,-150,-223,19,-144,-225,14,-150,-225,14,-150,-217,17,-150,-219,11,-144,-219,11,-150,-217,17,-144,-219,11,-144,-217,17,-150,-203,17,-144,-203,17,-144,-197,19,-150,-203,17,-144,-197,19,-150,-197,19,-150,-201,11,-144,-195,14,-144,-201,11,-150,-201,11,-150,-195,14,-144,-195,14,-150,-203,17,-150,-201,11,-150,-195,14,-150,-203,17,-150,-195,14,-150,-197,19,-144,-203,17,-144,-197,19,-144,-195,14,-144,-203,17,-144,-195,14,-144,-201,11,-150,-203,17,-144,-203,17,-144,-201,11,-150,-203,17,-144,-201,11,-150,-201,11,-150,-197,19,-150,-195,14,-144,-195,14,-150,-197,19,-144,-195,14,-144,-197,19,-150,-187,29,-144,-187,29,-144,-185,35,-150,-187,29,-144,-185,35,-150,-185,35,-150,-182,27,-144,-179,33,-144,-182,27,-150,-182,27,-150,-179,33,-144,-179,33,-150,-187,29,-150,-182,27,-150,-179,33,-150,-187,29,-150,-179,33,-150,-185,35,-144,-187,29,-144,-185,35,-144,-179,33,-144,-187,29,-144,-179,33,-144,-182,27,-150,-187,29,-144,-187,29,-144,-182,27,-150,-187,29,-144,-182,27,-150,-182,27,-150,-185,35,-150,-179,33,-144,-179,33,-150,-185,35,-144,-179,33,-144,-185,35],
[60,"s",-150,-80,49,-144,-80,49,-144,-82,55,-150,-80,49,-144,-82,55,-150,-82,55,-150,-74,51,-144,-77,57,-144,-74,51,-150,-74,51,-150,-77,57,-144,-77,57,-150,-80,49,-150,-74,51,-150,-77,57,-150,-80,49,-150,-77,57,-150,-82,55,-144,-80,49,-144,-82,55,-144,-77,57,-144,-80,49,-144,-77,57,-144,-74,51,-150,-80,49,-144,-80,49,-144,-74,51,-150,-80,49,-144,-74,51,-150,-74,51,-150,-82,55,-150,-77,57,-144,-77,57,-150,-82,55,-144,-77,57,-144,-82,55,-150,-92,65,-144,-92,65,-144,-98,67,-150,-92,65,-144,-98,67,-150,-98,67,-150,-90,70,-144,-96,73,-144,-90,70,-150,-90,70,-150,-96,73,-144,-96,73,-150,-92,65,-150,-90,70,-150,-96,73,-150,-92,65,-150,-96,73,-150,-98,67,-144,-92,65,-144,-98,67,-144,-96,73,-144,-92,65,-144,-96,73,-144,-90,70,-150,-92,65,-144,-92,65,-144,-90,70,-150,-92,65,-144,-90,70,-150,-90,70,-150,-98,67,-150,-96,73,-144,-96,73,-150,-98,67,-144,-96,73,-144,-98,67,-150,-112,67,-144,-112,67,-144,-118,65,-150,-112,67,-144,-118,65,-150,-118,65,-150,-114,73,-144,-120,70,-144,-114,73,-150,-114,73,-150,-120,70,-144,-120,70,-150,-112,67,-150,-114,73,-150,-120,70,-150,-112,67,-150,-120,70,-150,-118,65,-144,-112,67,-144,-118,65,-144,-120,70,-144,-112,67,-144,-120,70,-144,-114,73,-150,-112,67,-144,-112,67,-144,-114,73,-150,-112,67,-144,-114,73,-150,-114,73,-150,-118,65,-150,-120,70,-144,-120,70,-150,-118,65,-144,-120,70,-144,-118,65,-150,-128,55,-144,-128,55,-144,-130,49,-150,-128,55,-144,-130,49,-150,-130,49,-150,-133,57,-144,-136,51,-144,-133,57,-150,-133,57,-150,-136,51,-144,-136,51,-150,-128,55,-150,-133,57,-150,-136,51,-150,-128,55,-150,-136,51,-150,-130,49,-144,-128,55,-144,-130,49,-144,-136,51,-144,-128,55,-144,-136,51,-144,-133,57,-150,-128,55,-144,-128,55,-144,-133,57,-150,-128,55,-144,-133,57,-150,-133,57,-150,-130,49,-150,-136,51,-144,-136,51,-150,-130,49,-144,-136,51,-144,-130,49,-150,-130,35,-144,-130,35,-144,-128,29,-150,-130,35,-144,-128,29,-150,-128,29,-150,-136,33,-144,-133,27,-144,-136,33,-150,-136,33,-150,-133,27,-144,-133,27,-150,-130,35,-150,-136,33,-150,-133,27,-150,-130,35,-150,-133,27,-150,-128,29,-144,-130,35,-144,-128,29,-144,-133,27,-144,-130,35,-144,-133,27,-144,-136,33,-150,-130,35,-144,-130,35,-144,-136,33,-150,-130,35,-144,-136,33,-150,-136,33,-150,-128,29,-150,-133,27,-144,-133,27,-150,-128,29,-144,-133,27,-144,-128,29,-150,-118,19,-144,-118,19,-144,-112,17,-150,-118,19,-144,-112,17,-150,-112,17,-150,-120,14,-144,-114,11,-144,-120,14,-150,-120,14,-150,-114,11,-144,-114,11,-150,-118,19,-150,-120,14,-150,-114,11,-150,-118,19,-150,-114,11,-150,-112,17,-144,-118,19,-144,-112,17,-144,-114,11,-144,-118,19,-144,-114,11,-144,-120,14,-150,-118,19,-144,-118,19,-144,-120,14,-150,-118,19,-144,-120,14,-150,-120,14,-150,-112,17,-150,-114,11,-144,-114,11,-150,-112,17,-144,-114,11,-144,-112,17,-150,-98,17,-144,-98,17,-144,-92,19,-150,-98,17,-144,-92,19,-150,-92,19,-150,-96,11,-144,-90,14,-144,-96,11,-150,-96,11,-150,-90,14,-144,-90,14,-150,-98,17,-150,-96,11,-150,-90,14,-150,-98,17,-150,-90,14,-150,-92,19,-144,-98,17,-144,-92,19,-144,-90,14,-144,-98,17,-144,-90,14,-144,-96,11,-150,-98,17,-144,-98,17,-144,-96,11,-150,-98,17,-144,-96,11,-150,-96,11,-150,-92,19,-150,-90,14,-144,-90,14,-150,-92,19,-144,-90,14,-144,-92,19,-150,-82,29,-144,-82,29,-144,-80,35,-150,-82,29,-144,-80,35,-150,-80,35,-150,-77,27,-144,-74,33,-144,-77,27,-150,-77,27,-150,-74,33,-144,-74,33,-150,-82,29,-150,-77,27,-150,-74,33,-150,-82,29,-150,-74,33,-150,-80,35,-144,-82,29,-144,-80,35,-144,-74,33,-144,-82,29,-144,-74,33,-144,-77,27,-150,-82,29,-144,-82,29,-144,-77,27,-150,-82,29,-144,-77,27,-150,-77,27,-150,-80,35,-150,-74,33,-144,-74,33,-150,-80,35,-144,-74,33,-144,-80,35],[61,"s",-150,25,49,-144,25,49,-144,23,55,-150,25,49,-144,23,55,-150,23,55,-150,31,51,-144,28,57,-144,31,51,-150,31,51,-150,28,57,-144,28,57,-150,25,49,-150,31,51,-150,28,57,-150,25,49,-150,28,57,-150,23,55,-144,25,49,-144,23,55,-144,28,57,-144,25,49,-144,28,57,-144,31,51,-150,25,49,-144,25,49,-144,31,51,-150,25,49,-144,31,51,-150,31,51,-150,23,55,-150,28,57,-144,28,57,-150,23,55,-144,28,57,-144,23,55,-150,13,65,-144,13,65,-144,7,67,-150,13,65,-144,7,67,-150,7,67,-150,15,70,-144,9,73,-144,15,70,-150,15,70,-150,9,73,-144,9,73,-150,13,65,-150,15,70,-150,9,73,-150,13,65,-150,9,73,-150,7,67,-144,13,65,-144,7,67,-144,9,73,-144,13,65,-144,9,73,-144,15,70,-150,13,65,-144,13,65,-144,15,70,-150,13,65,-144,15,70,-150,15,70,-150,7,67,-150,9,73,-144,9,73,-150,7,67,-144,9,73,-144,7,67,-150,-7,67,-144,-7,67,-144,-13,65,-150,-7,67,-144,-13,65,-150,-13,65,-150,-9,73,-144,-15,70,-144,-9,73,-150,-9,73,-150,-15,70,-144,-15,70,-150,-7,67,-150,-9,73,-150,-15,70,-150,-7,67,-150,-15,70,-150,-13,65,-144,-7,67,-144,-13,65,-144,-15,70,-144,-7,67,-144,-15,70,-144,-9,73,-150,-7,67,-144,-7,67,-144,-9,73,-150,-7,67,-144,-9,73,-150,-9,73,-150,-13,65,-150,-15,70,-144,-15,70,-150,-13,65,-144,-15,70,-144,-13,65,-150,-23,55,-144,-23,55,-144,-25,49,-150,-23,55,-144,-25,49,-150,-25,49,-150,-28,57,-144,-31,51,-144,-28,57,-150,-28,57,-150,-31,51,-144,-31,51,-150,-23,55,-150,-28,57,-150,-31,51,-150,-23,55,-150,-31,51,-150,-25,49,-144,-23,55,-144,-25,49,-144,-31,51,-144,-23,55,-144,-31,51,-144,-28,57,-150,-23,55,-144,-23,55,-144,-28,57,-150,-23,55,-144,-28,57,-150,-28,57,-150,-25,49,-150,-31,51,-144,-31,51,-150,-25,49,-144,-31,51,-144,-25,49,-150,-25,35,-144,-25,35,-144,-23,29,-150,-25,35,-144,-23,29,-150,-23,29,-150,-31,33,-144,-28,27,-144,-31,33,-150,-31,33,-150,-28,27,-144,-28,27,-150,-25,35,-150,-31,33,-150,-28,27,-150,-25,35,-150,-28,27,-150,-23,29,-144,-25,35,-144,-23,29,-144,-28,27,-144,-25,35,-144,-28,27,-144,-31,33,-150,-25,35,-144,-25,35,-144,-31,33,-150,-25,35,-144,-31,33,-150,-31,33,-150,-23,29,-150,-28,27,-144,-28,27,-150,-23,29,-144,-28,27,-144,-23,29,-150,-13,19,-144,-13,19,-144,-7,17,-150,-13,19,-144,-7,17,-150,-7,17,-150,-15,14,-144,-9,11,-144,-15,14,-150,-15,14,-150,-9,11,-144,-9,11,-150,-13,19,-150,-15,14,-150,-9,11,-150,-13,19,-150,-9,11,-150,-7,17,-144,-13,19,-144,-7,17,-144,-9,11,-144,-13,19,-144,-9,11,-144,-15,14,-150,-13,19,-144,-13,19,-144,-15,14,-150,-13,19,-144,-15,14,-150,-15,14,-150,-7,17,-150,-9,11,-144,-9,11,-150,-7,17,-144,-9,11,-144,-7,17,-150,7,17,-144,7,17,-144,13,19,-150,7,17,-144,13,19,-150,13,19,-150,9,11,-144,15,14,-144,9,11,-150,9,11,-150,15,14,-144,15,14,-150,7,17,-150,9,11,-150,15,14,-150,7,17,-150,15,14,-150,13,19,-144,7,17,-144,13,19,-144,15,14,-144,7,17,-144,15,14,-144,9,11,-150,7,17,-144,7,17,-144,9,11,-150,7,17,-144,9,11,-150,9,11,-150,13,19,-150,15,14,-144,15,14,-150,13,19,-144,15,14,-144,13,19,-150,23,29,-144,23,29,-144,25,35,-150,23,29,-144,25,35,-150,25,35,-150,28,27,-144,31,33,-144,28,27,-150,28,27,-150,31,33,-144,31,33,-150,23,29,-150,28,27,-150,31,33,-150,23,29,-150,31,33,-150,25,35,-144,23,29,-144,25,35,-144,31,33,-144,23,29,-144,31,33,-144,28,27,-150,23,29,-144,23,29,-144,28,27,-150,23,29,-144,28,27,-150,28,27,-150,25,35,-150,31,33,-144,31,33,-150,25,35,-144,31,33,-144,25,35],[62,"s",-150,130,49,-144,130,49,-144,128,55,-150,130,49,-144,128,55,-150,128,55,-150,136,51,-144,133,57,-144,136,51,-150,136,51,-150,133,57,-144,133,57,-150,130,49,-150,136,51,-150,133,57,-150,130,49,-150,133,57,-150,128,55,-144,130,49,-144,128,55,-144,133,57,-144,130,49,-144,133,57,-144,136,51,-150,130,49,-144,130,49,-144,136,51,-150,130,49,-144,136,51,-150,136,51,-150,128,55,-150,133,57,-144,133,57,-150,128,55,-144,133,57,-144,128,55,-150,118,65,-144,118,65,-144,112,67,-150,118,65,-144,112,67,-150,112,67,-150,120,70,-144,114,73,-144,120,70,-150,120,70,-150,114,73,-144,114,73,-150,118,65,-150,120,70,-150,114,73,-150,118,65,-150,114,73,-150,112,67,-144,118,65,-144,112,67,-144,114,73,-144,118,65,-144,114,73,-144,120,70,-150,118,65,-144,118,65,-144,120,70,-150,118,65,-144,120,70,-150,120,70,-150,112,67,-150,114,73,-144,114,73,-150,112,67,-144,114,73,-144,112,67,-150,98,67,-144,98,67,-144,92,65,-150,98,67,-144,92,65,-150,92,65,-150,96,73,-144,90,70,-144,96,73,-150,96,73,-150,90,70,-144,90,70,-150,98,67,-150,96,73,-150,90,70,-150,98,67,-150,90,70,-150,92,65,-144,98,67,-144,92,65,-144,90,70,-144,98,67,-144,90,70,-144,96,73,-150,98,67,-144,98,67,-144,96,73,-150,98,67,-144,96,73,-150,96,73,-150,92,65,-150,90,70,-144,90,70,-150,92,65,-144,90,70,-144,92,65,-150,82,55,-144,82,55,-144,80,49,-150,82,55,-144,80,49,-150,80,49,-150,77,57,-144,74,51,-144,77,57,-150,77,57,-150,74,51,-144,74,51,-150,82,55,-150,77,57,-150,74,51,-150,82,55,-150,74,51,-150,80,49,-144,82,55,-144,80,49,-144,74,51,-144,82,55,-144,74,51,-144,77,57,-150,82,55,-144,82,55,-144,77,57,-150,82,55,-144,77,57,-150,77,57,-150,80,49,-150,74,51,-144,74,51,-150,80,49,-144,74,51,-144,80,49,-150,80,35,-144,80,35,-144,82,29,-150,80,35,-144,82,29,-150,82,29,-150,74,33,-144,77,27,-144,74,33,-150,74,33,-150,77,27,-144,77,27,-150,80,35,-150,74,33,-150,77,27,-150,80,35,-150,77,27,-150,82,29,-144,80,35,-144,82,29,-144,77,27,-144,80,35,-144,77,27,-144,74,33,-150,80,35,-144,80,35,-144,74,33,-150,80,35,-144,74,33,-150,74,33,-150,82,29,-150,77,27,-144,77,27,-150,82,29,-144,77,27,-144,82,29,-150,92,19,-144,92,19,-144,98,17,-150,92,19,-144,98,17,-150,98,17,-150,90,14,-144,96,11,-144,90,14,-150,90,14,-150,96,11,-144,96,11,-150,92,19,-150,90,14,-150,96,11,-150,92,19,-150,96,11,-150,98,17,-144,92,19,-144,98,17,-144,96,11,-144,92,19,-144,96,11,-144,90,14,-150,92,19,-144,92,19,-144,90,14,-150,92,19,-144,90,14,-150,90,14,-150,98,17,-150,96,11,-144,96,11,-150,98,17,-144,96,11,-144,98,17,-150,112,17,-144,112,17,-144,118,19,-150,112,17,-144,118,19,-150,118,19,-150,114,11,-144,120,14,-144,114,11,-150,114,11,-150,120,14,-144,120,14,-150,112,17,-150,114,11,-150,120,14,-150,112,17,-150,120,14,-150,118,19,-144,112,17,-144,118,19,-144,120,14,-144,112,17,-144,120,14,-144,114,11,-150,112,17,-144,112,17,-144,114,11,-150,112,17,-144,114,11,-150,114,11,-150,118,19,-150,120,14,-144,120,14,-150,118,19,-144,120,14,-144,118,19,-150,128,29,-144,128,29,-144,130,35,-150,128,29,-144,130,35,-150,130,35,-150,133,27,-144,136,33,-144,133,27,-150,133,27,-150,136,33,-144,136,33,-150,128,29,-150,133,27,-150,136,33,-150,128,29,-150,136,33,-150,130,35,-144,128,29,-144,130,35,-144,136,33,-144,128,29,-144,136,33,-144,133,27,-150,128,29,-144,128,29,-144,133,27,-150,128,29,-144,133,27,-150,133,27,-150,130,35,-150,136,33,-144,136,33,-150,130,35,-144,136,33,-144,130,35],[63,"s",-150,235,49,-144,235,49,-144,233,55,-150,235,49,-144,233,55,-150,233,55,-150,241,51,-144,238,57,-144,241,51,-150,241,51,-150,238,57,-144,238,57,-150,235,49,-150,241,51,-150,238,57,-150,235,49,-150,238,57,-150,233,55,-144,235,49,-144,233,55,-144,238,57,-144,235,49,-144,238,57,-144,241,51,-150,235,49,-144,235,49,-144,241,51,-150,235,49,-144,241,51,-150,241,51,-150,233,55,-150,238,57,-144,238,57,-150,233,55,-144,238,57,-144,233,55,-150,223,65,-144,223,65,-144,217,67,-150,223,65,-144,217,67,-150,217,67,-150,225,70,-144,219,73,-144,225,70,-150,225,70,-150,219,73,-144,219,73,-150,223,65,-150,225,70,-150,219,73,-150,223,65,-150,219,73,-150,217,67,-144,223,65,-144,217,67,-144,219,73,-144,223,65,-144,219,73,-144,225,70,-150,223,65,-144,223,65,-144,225,70,-150,223,65,-144,225,70,-150,225,70,-150,217,67,-150,219,73,-144,219,73,-150,217,67,-144,219,73,-144,217,67,-150,203,67,-144,203,67,-144,197,65,-150,203,67,-144,197,65,-150,197,65,-150,201,73,-144,195,70,-144,201,73,-150,201,73,-150,195,70,-144,195,70,-150,203,67,-150,201,73,-150,195,70,-150,203,67,-150,195,70,-150,197,65,-144,203,67,-144,197,65,-144,195,70,-144,203,67,-144,195,70,-144,201,73,-150,203,67,-144,203,67,-144,201,73,-150,203,67,-144,201,73,-150,201,73,-150,197,65,-150,195,70,-144,195,70,-150,197,65,-144,195,70,-144,197,65,-150,187,55,-144,187,55,-144,185,49,-150,187,55,-144,185,49,-150,185,49,-150,182,57,-144,179,51,-144,182,57,-150,182,57,-150,179,51,-144,179,51,-150,187,55,-150,182,57,-150,179,51,-150,187,55,-150,179,51,-150,185,49,-144,187,55,-144,185,49,-144,179,51,-144,187,55,-144,179,51,-144,182,57,-150,187,55,-144,187,55,-144,182,57,-150,187,55,-144,182,57,-150,182,57,-150,185,49,-150,179,51,-144,179,51,-150,185,49,-144,179,51,-144,185,49,-150,185,35,-144,185,35,-144,187,29,-150,185,35,-144,187,29,-150,187,29,-150,179,33,-144,182,27,-144,179,33,-150,179,33,-150,182,27,-144,182,27,-150,185,35,-150,179,33,-150,182,27,-150,185,35,-150,182,27,-150,187,29,-144,185,35,-144,187,29,-144,182,27,-144,185,35,-144,182,27,-144,179,33,-150,185,35,-144,185,35,-144,179,33,-150,185,35,-144,179,33,-150,179,33,-150,187,29,-150,182,27,-144,182,27,-150,187,29,-144,182,27,-144,187,29,-150,197,19,-144,197,19,-144,203,17,-150,197,19,-144,203,17,-150,203,17,-150,195,14,-144,201,11,-144,195,14,-150,195,14,-150,201,11,-144,201,11,-150,197,19,-150,195,14,-150,201,11,-150,197,19,-150,201,11,-150,203,17,-144,197,19,-144,203,17,-144,201,11,-144,197,19,-144,201,11,-144,195,14,-150,197,19,-144,197,19,-144,195,14,-150,197,19,-144,195,14,-150,195,14,-150,203,17,-150,201,11,-144,201,11,-150,203,17,-144,201,11,-144,203,17,-150,217,17,-144,217,17,-144,223,19,-150,217,17,-144,223,19,-150,223,19,-150,219,11,-144,225,14,-144,219,11,-150,219,11,-150,225,14,-144,225,14,-150,217,17,-150,219,11,-150,225,14,-150,217,17,-150,225,14,-150,223,19,-144,217,17,-144,223,19,-144,225,14,-144,217,17,-144,225,14,-144,219,11,-150,217,17,-144,217,17,-144,219,11,-150,217,17,-144,219,11,-150,219,11,-150,223,19,-150,225,14,-144,225,14,-150,223,19,-144,225,14,-144,223,19,-150,233,29,-144,233,29,-144,235,35,-150,233,29,-144,235,35,-150,235,35,-150,238,27,-144,241,33,-144,238,27,-150,238,27,-150,241,33,-144,241,33,-150,233,29,-150,238,27,-150,241,33,-150,233,29,-150,241,33,-150,235,35,-144,233,29,-144,235,35,-144,241,33,-144,233,29,-144,241,33,-144,238,27,-150,233,29,-144,233,29,-144,238,27,-150,233,29,-144,238,27,-150,238,27,-150,235,35,-150,241,33,-144,241,33,-150,235,35,-144,241,33,-144,235,35],[64,"s",144,-185,49,150,-185,49,150,-187,55,144,-185,49,150,-187,55,144,-187,55,144,-179,51,150,-182,57,150,-179,51,144,-179,51,144,-182,57,150,-182,57,144,-185,49,144,-179,51,144,-182,57,144,-185,49,144,-182,57,144,-187,55,150,-185,49,150,-187,55,150,-182,57,150,-185,49,150,-182,57,150,-179,51,144,-185,49,150,-185,49,150,-179,51,144,-185,49,150,-179,51,144,-179,51,144,-187,55,144,-182,57,150,-182,57,144,-187,55,150,-182,57,150,-187,55,144,-197,65,150,-197,65,150,-203,67,144,-197,65,150,-203,67,144,-203,67,144,-195,70,150,-201,73,150,-195,70,144,-195,70,144,-201,73,150,-201,73,144,-197,65,144,-195,70,144,-201,73,144,-197,65,144,-201,73,144,-203,67,150,-197,65,150,-203,67,150,-201,73,150,-197,65,150,-201,73,150,-195,70,144,-197,65,150,-197,65,150,-195,70,144,-197,65,150,-195,70,144,-195,70,144,-203,67,144,-201,73,150,-201,73,144,-203,67,150,-201,73,150,-203,67,144,-217,67,150,-217,67,150,-223,65,144,-217,67,150,-223,65,144,-223,65,144,-219,73,150,-225,70,150,-219,73,144,-219,73,144,-225,70,150,-225,70,144,-217,67,144,-219,73,144,-225,70,144,-217,67,144,-225,70,144,-223,65,150,-217,67,150,-223,65,150,-225,70,150,-217,67,150,-225,70,150,-219,73,144,-217,67,150,-217,67,150,-219,73,144,-217,67,150,-219,73,144,-219,73,144,-223,65,144,-225,70,150,-225,70,144,-223,65,150,-225,70,150,-223,65,144,-233,55,150,-233,55,150,-235,49,144,-233,55,150,-235,49,144,-235,49,144,-238,57,150,-241,51,150,-238,57,144,-238,57,144,-241,51,150,-241,51,144,-233,55,144,-238,57,144,-241,51,144,-233,55,144,-241,51,144,-235,49,150,-233,55,150,-235,49,150,-241,51,150,-233,55,150,-241,51,150,-238,57,144,-233,55,150,-233,55,150,-238,57,144,-233,55,150,-238,57,144,-238,57,144,-235,49,144,-241,51,150,-241,51,144,-235,49,150,-241,51,150,-235,49,144,-235,35,150,-235,35,150,-233,29,144,-235,35,150,-233,29,144,-233,29,144,-241,33,150,-238,27,150,-241,33,144,-241,33,144,-238,27,150,-238,27,144,-235,35,144,-241,33,144,-238,27,144,-235,35,144,-238,27,144,-233,29,150,-235,35,150,-233,29,150,-238,27,150,-235,35,150,-238,27,150,-241,33,144,-235,35,150,-235,35,150,-241,33,144,-235,35,150,-241,33,144,-241,33,144,-233,29,144,-238,27,150,-238,27,144,-233,29,150,-238,27,150,-233,29,144,-223,19,150,-223,19,150,-217,17,144,-223,19,150,-217,17,144,-217,17,144,-225,14,150,-219,11,150,-225,14,144,-225,14,144,-219,11,150,-219,11,144,-223,19,144,-225,14,144,-219,11,144,-223,19,144,-219,11,144,-217,17,150,-223,19,150,-217,17,150,-219,11,150,-223,19,150,-219,11,150,-225,14,144,-223,19,150,-223,19,150,-225,14,144,-223,19,150,-225,14,144,-225,14,144,-217,17,144,-219,11,150,-219,11,144,-217,17,150,-219,11,150,-217,17,144,-203,17,150,-203,17,150,-197,19,144,-203,17,150,-197,19,144,-197,19,144,-201,11,150,-195,14,150,-201,11,144,-201,11,144,-195,14,150,-195,14,144,-203,17,144,-201,11,144,-195,14,144,-203,17,144,-195,14,144,-197,19,150,-203,17,150,-197,19,150,-195,14,150,-203,17,150,-195,14,150,-201,11,144,-203,17,150,-203,17,150,-201,11,144,-203,17,150,-201,11,144,-201,11,144,-197,19,144,-195,14,150,-195,14,144,-197,19,150,-195,14,150,-197,19,144,-187,29,150,-187,29,150,-185,35,144,-187,29,150,-185,35,144,-185,35,144,-182,27,150,-179,33,150,-182,27,144,-182,27,144,-179,33,150,-179,33,144,-187,29,144,-182,27,144,-179,33,144,-187,29,144,-179,33,144,-185,35,150,-187,29,150,-185,35,150,-179,33,150,-187,29,150,-179,33,150,-182,27,144,-187,29,150,-187,29,150,-182,27,144,-187,29,150,-182,27,144,-182,27,144,-185,35,144,-179,33,150,-179,33,144,-185,35,150,-179,33,150,-185,35],[65,"s",144,-80,49,150,-80,49,150,-82,55,144,-80,49,150,-82,55,144,-82,55,144,-74,51,150,-77,57,150,-74,51,144,-74,51,144,-77,57,150,-77,57,144,-80,49,144,-74,51,144,-77,57,144,-80,49,144,-77,57,144,-82,55,150,-80,49,150,-82,55,150,-77,57,150,-80,49,150,-77,57,150,-74,51,144,-80,49,150,-80,49,150,-74,51,144,-80,49,150,-74,51,144,-74,51,144,-82,55,144,-77,57,150,-77,57,144,-82,55,150,-77,57,150,-82,55,144,-92,65,150,-92,65,150,-98,67,144,-92,65,150,-98,67,144,-98,67,144,-90,70,150,-96,73,150,-90,70,144,-90,70,144,-96,73,150,-96,73,144,-92,65,144,-90,70,144,-96,73,144,-92,65,144,-96,73,144,-98,67,150,-92,65,150,-98,67,150,-96,73,150,-92,65,150,-96,73,150,-90,70,144,-92,65,150,-92,65,150,-90,70,144,-92,65,150,-90,70,144,-90,70,144,-98,67,144,-96,73,150,-96,73,144,-98,67,150,-96,73,150,-98,67,144,-112,67,150,-112,67,150,-118,65,144,-112,67,150,-118,65,144,-118,65,144,-114,73,150,-120,70,150,-114,73,144,-114,73,144,-120,70,150,-120,70,144,-112,67,144,-114,73,144,-120,70,144,-112,67,144,-120,70,144,-118,65,150,-112,67,150,-118,65,150,-120,70,150,-112,67,150,-120,70,150,-114,73,144,-112,67,150,-112,67,150,-114,73,144,-112,67,150,-114,73,144,-114,73,144,-118,65,144,-120,70,150,-120,70,144,-118,65,150,-120,70,150,-118,65,144,-128,55,150,-128,55,150,-130,49,144,-128,55,150,-130,49,144,-130,49,144,-133,57,150,-136,51,150,-133,57,144,-133,57,144,-136,51,150,-136,51,144,-128,55,144,-133,57,144,-136,51,144,-128,55,144,-136,51,144,-130,49,150,-128,55,150,-130,49,150,-136,51,150,-128,55,150,-136,51,150,-133,57,144,-128,55,150,-128,55,150,-133,57,144,-128,55,150,-133,57,144,-133,57,144,-130,49,144,-136,51,150,-136,51,144,-130,49,150,-136,51,150,-130,49,144,-130,35,150,-130,35,150,-128,29,144,-130,35,150,-128,29,144,-128,29,144,-136,33,150,-133,27,150,-136,33,144,-136,33,144,-133,27,150,-133,27,144,-130,35,144,-136,33,144,-133,27,144,-130,35,144,-133,27,144,-128,29,150,-130,35,150,-128,29,150,-133,27,150,-130,35,150,-133,27,150,-136,33,144,-130,35,150,-130,35,150,-136,33,144,-130,35,150,-136,33,144,-136,33,144,-128,29,144,-133,27,150,-133,27,144,-128,29,150,-133,27,150,-128,29,144,-118,19,150,-118,19,150,-112,17,144,-118,19,150,-112,17,144,-112,17,144,-120,14,150,-114,11,150,-120,14,144,-120,14,144,-114,11,150,-114,11,144,-118,19,144,-120,14,144,-114,11,144,-118,19,144,-114,11,144,-112,17,150,-118,19,150,-112,17,150,-114,11,150,-118,19,150,-114,11,150,-120,14,144,-118,19,150,-118,19,150,-120,14,144,-118,19,150,-120,14,144,-120,14,144,-112,17,144,-114,11,150,-114,11,144,-112,17,150,-114,11,150,-112,17,144,-98,17,150,-98,17,150,-92,19,144,-98,17,150,-92,19,144,-92,19,144,-96,11,150,-90,14,150,-96,11,144,-96,11,144,-90,14,150,-90,14,144,-98,17,144,-96,11,144,-90,14,144,-98,17,144,-90,14,144,-92,19,150,-98,17,150,-92,19,150,-90,14,150,-98,17,150,-90,14,150,-96,11,144,-98,17,150,-98,17,150,-96,11,144,-98,17,150,-96,11,144,-96,11,144,-92,19,144,-90,14,150,-90,14,144,-92,19,150,-90,14,150,-92,19,144,-82,29,150,-82,29,150,-80,35,144,-82,29,150,-80,35,144,-80,35,144,-77,27,150,-74,33,150,-77,27,144,-77,27,144,-74,33,150,-74,33,144,-82,29,144,-77,27,144,-74,33,144,-82,29,144,-74,33,144,-80,35,150,-82,29,150,-80,35,150,-74,33,150,-82,29,150,-74,33,150,-77,27,144,-82,29,150,-82,29,150,-77,27,144,-82,29,150,-77,27,144,-77,27,144,-80,35,144,-74,33,150,-74,33,144,-80,35,150,-74,33,150,-80,35],[66,"s",144,25,49,150,25,49,150,23,55,144,25,49,150,23,55,144,23,55,144,31,51,150,28,57,150,31,51,144,31,51,144,28,57,150,28,57,144,25,49,144,31,51,144,28,57,144,25,49,144,28,57,144,23,55,150,25,49,150,23,55,150,28,57,150,25,49,150,28,57,150,31,51,144,25,49,150,25,49,150,31,51,144,25,49,150,31,51,144,31,51,144,23,55,144,28,57,150,28,57,144,23,55,150,28,57,150,23,55,144,13,65,150,13,65,150,7,67,144,13,65,150,7,67,144,7,67,144,15,70,150,9,73,150,15,70,144,15,70,144,9,73,150,9,73,144,13,65,144,15,70,144,9,73,144,13,65,144,9,73,144,7,67,150,13,65,150,7,67,150,9,73,150,13,65,150,9,73,150,15,70,144,13,65,150,13,65,150,15,70,144,13,65,150,15,70,144,15,70,144,7,67,144,9,73,150,9,73,144,7,67,150,9,73,150,7,67,144,-7,67,150,-7,67,150,-13,65,144,-7,67,150,-13,65,144,-13,65,144,-9,73,150,-15,70,150,-9,73,144,-9,73,144,-15,70,150,-15,70,144,-7,67,144,-9,73,144,-15,70,144,-7,67,144,-15,70,144,-13,65,150,-7,67,150,-13,65,150,-15,70,150,-7,67,150,-15,70,150,-9,73,144,-7,67,150,-7,67,150,-9,73,144,-7,67,150,-9,73,144,-9,73,144,-13,65,144,-15,70,150,-15,70,144,-13,65,150,-15,70,150,-13,65,144,-23,55,150,-23,55,150,-25,49,144,-23,55,150,-25,49,144,-25,49,144,-28,57,150,-31,51,150,-28,57,144,-28,57,144,-31,51,150,-31,51,144,-23,55,144,-28,57,144,-31,51,144,-23,55,144,-31,51,144,-25,49,150,-23,55,150,-25,49,150,-31,51,150,-23,55,150,-31,51,150,-28,57,144,-23,55,150,-23,55,150,-28,57,144,-23,55,150,-28,57,144,-28,57,144,-25,49,144,-31,51,150,-31,51,144,-25,49,150,-31,51,150,-25,49,144,-25,35,150,-25,35,150,-23,29,144,-25,35,150,-23,29,144,-23,29,144,-31,33,150,-28,27,150,-31,33,144,-31,33,144,-28,27,150,-28,27,144,-25,35,144,-31,33,144,-28,27,144,-25,35,144,-28,27,144,-23,29,150,-25,35,150,-23,29,150,-28,27,150,-25,35,150,-28,27,150,-31,33,144,-25,35,150,-25,35,150,-31,33,144,-25,35,150,-31,33,144,-31,33,144,-23,29,144,-28,27,150,-28,27,144,-23,29,150,-28,27,150,-23,29,144,-13,19,150,-13,19,150,-7,17,144,-13,19,150,-7,17,144,-7,17,144,-15,14,150,-9,11,150,-15,14,144,-15,14,144,-9,11,150,-9,11,144,-13,19,144,-15,14,144,-9,11,144,-13,19,144,-9,11,144,-7,17,150,-13,19,150,-7,17,150,-9,11,150,-13,19,150,-9,11,150,-15,14,144,-13,19,150,-13,19,150,-15,14,144,-13,19,150,-15,14,144,-15,14,144,-7,17,144,-9,11,150,-9,11,144,-7,17,150,-9,11,150,-7,17,144,7,17,150,7,17,150,13,19,144,7,17,150,13,19,144,13,19,144,9,11,150,15,14,150,9,11,144,9,11,144,15,14,150,15,14,144,7,17,144,9,11,144,15,14,144,7,17,144,15,14,144,13,19,150,7,17,150,13,19,150,15,14,150,7,17,150,15,14,150,9,11,144,7,17,150,7,17,150,9,11,144,7,17,150,9,11,144,9,11,144,13,19,144,15,14,150,15,14,144,13,19,150,15,14,150,13,19,144,23,29,150,23,29,150,25,35,144,23,29,150,25,35,144,25,35,144,28,27,150,31,33,150,28,27,144,28,27,144,31,33,150,31,33,144,23,29,144,28,27,144,31,33,144,23,29,144,31,33,144,25,35,150,23,29,150,25,35,150,31,33,150,23,29,150,31,33,150,28,27,144,23,29,150,23,29,150,28,27,144,23,29,150,28,27,144,28,27,144,25,35,144,31,33,150,31,33,144,25,35,150,31,33,150,25,35],[67,"s",144,130,49,150,130,49,150,128,55,144,130,49,150,128,55,144,128,55,144,136,51,150,133,57,150,136,51,144,136,51,144,133,57,150,133,57,144,130,49,144,136,51,144,133,57,144,130,49,144,133,57,144,128,55,150,130,49,150,128,55,150,133,57,150,130,49,150,133,57,150,136,51,144,130,49,150,130,49,150,136,51,144,130,49,150,136,51,144,136,51,144,128,55,144,133,57,150,133,57,144,128,55,150,133,57,150,128,55,144,118,65,150,118,65,150,112,67,144,118,65,150,112,67,144,112,67,144,120,70,150,114,73,150,120,70,144,120,70,144,114,73,150,114,73,144,118,65,144,120,70,144,114,73,144,118,65,144,114,73,144,112,67,150,118,65,150,112,67,150,114,73,150,118,65,150,114,73,150,120,70,144,118,65,150,118,65,150,120,70,144,118,65,150,120,70,144,120,70,144,112,67,144,114,73,150,114,73,144,112,67,150,114,73,150,112,67,144,98,67,150,98,67,150,92,65,144,98,67,150,92,65,144,92,65,144,96,73,150,90,70,150,96,73,144,96,73,144,90,70,150,90,70,144,98,67,144,96,73,144,90,70,144,98,67,144,90,70,144,92,65,150,98,67,150,92,65,150,90,70,150,98,67,150,90,70,150,96,73,144,98,67,150,98,67,150,96,73,144,98,67,150,96,73,144,96,73,144,92,65,144,90,70,150,90,70,144,92,65,150,90,70,150,92,65,144,82,55,150,82,55,150,80,49,144,82,55,150,80,49,144,80,49,144,77,57,150,74,51,150,77,57,144,77,57,144,74,51,150,74,51,144,82,55,144,77,57,144,74,51,144,82,55,144,74,51,144,80,49,150,82,55,150,80,49,150,74,51,150,82,55,150,74,51,150,77,57,144,82,55,150,82,55,150,77,57,144,82,55,150,77,57,144,77,57,144,80,49,144,74,51,150,74,51,144,80,49,150,74,51,150,80,49,144,80,35,150,80,35,150,82,29,144,80,35,150,82,29,144,82,29,144,74,33,150,77,27,150,74,33,144,74,33,144,77,27,150,77,27,144,80,35,144,74,33,144,77,27,144,80,35,144,77,27,144,82,29,150,80,35,150,82,29,150,77,27,150,80,35,150,77,27,150,74,33,144,80,35,150,80,35,150,74,33,144,80,35,150,74,33,144,74,33,144,82,29,144,77,27,150,77,27,144,82,29,150,77,27,150,82,29,144,92,19,150,92,19,150,98,17,144,92,19,150,98,17,144,98,17,144,90,14,150,96,11,150,90,14,144,90,14,144,96,11,150,96,11,144,92,19,144,90,14,144,96,11,144,92,19,144,96,11,144,98,17,150,92,19,150,98,17,150,96,11,150,92,19,150,96,11,150,90,14,144,92,19,150,92,19,150,90,14,144,92,19,150,90,14,144,90,14,144,98,17,144,96,11,150,96,11,144,98,17,150,96,11,150,98,17,144,112,17,150,112,17,150,118,19,144,112,17,150,118,19,144,118,19,144,114,11,150,120,14,150,114,11,144,114,11,144,120,14,150,120,14,144,112,17,144,114,11,144,120,14,144,112,17,144,120,14,144,118,19,150,112,17,150,118,19,150,120,14,150,112,17,150,120,14,150,114,11,144,112,17,150,112,17,150,114,11,144,112,17,150,114,11,144,114,11,144,118,19,144,120,14,150,120,14,144,118,19,150,120,14,150,118,19,144,128,29,150,128,29,150,130,35,144,128,29,150,130,35,144,130,35,144,133,27,150,136,33,150,133,27,144,133,27,144,136,33,150,136,33,144,128,29,144,133,27,144,136,33,144,128,29,144,136,33,144,130,35,150,128,29,150,130,35,150,136,33,150,128,29,150,136,33,150,133,27,144,128,29,150,128,29,150,133,27,144,128,29,150,133,27,144,133,27,144,130,35,144,136,33,150,136,33,144,130,35,150,136,33,150,130,35],[68,"s",144,235,49,150,235,49,150,233,55,144,235,49,150,233,55,144,233,55,144,241,51,150,238,57,150,241,51,144,241,51,144,238,57,150,238,57,144,235,49,144,241,51,144,238,57,144,235,49,144,238,57,144,233,55,150,235,49,150,233,55,150,238,57,150,235,49,150,238,57,150,241,51,144,235,49,150,235,49,150,241,51,144,235,49,150,241,51,144,241,51,144,233,55,144,238,57,150,238,57,144,233,55,150,238,57,150,233,55,144,223,65,150,223,65,150,217,67,144,223,65,150,217,67,144,217,67,144,225,70,150,219,73,150,225,70,144,225,70,144,219,73,150,219,73,144,223,65,144,225,70,144,219,73,144,223,65,144,219,73,144,217,67,150,223,65,150,217,67,150,219,73,150,223,65,150,219,73,150,225,70,144,223,65,150,223,65,150,225,70,144,223,65,150,225,70,144,225,70,144,217,67,144,219,73,150,219,73,144,217,67,150,219,73,150,217,67,144,203,67,150,203,67,150,197,65,144,203,67,150,197,65,144,197,65,144,201,73,150,195,70,150,201,73,144,201,73,144,195,70,150,195,70,144,203,67,144,201,73,144,195,70,144,203,67,144,195,70,144,197,65,150,203,67,150,197,65,150,195,70,150,203,67,150,195,70,150,201,73,144,203,67,150,203,67,150,201,73,144,203,67,150,201,73,144,201,73,144,197,65,144,195,70,150,195,70,144,197,65,150,195,70,150,197,65,144,187,55,150,187,55,150,185,49,144,187,55,150,185,49,144,185,49,144,182,57,150,179,51,150,182,57,144,182,57,144,179,51,150,179,51,144,187,55,144,182,57,144,179,51,144,187,55,144,179,51,144,185,49,150,187,55,150,185,49,150,179,51,150,187,55,150,179,51,150,182,57,144,187,55,150,187,55,150,182,57,144,187,55,150,182,57,144,182,57,144,185,49,144,179,51,150,179,51,144,185,49,150,179,51,150,185,49,144,185,35,150,185,35,150,187,29,144,185,35,150,187,29,144,187,29,144,179,33,150,182,27,150,179,33,144,179,33,144,182,27,150,182,27,144,185,35,144,179,33,144,182,27,144,185,35,144,182,27,144,187,29,150,185,35,150,187,29,150,182,27,150,185,35,150,182,27,150,179,33,144,185,35,150,185,35,150,179,33,144,185,35,150,179,33,144,179,33,144,187,29,144,182,27,150,182,27,144,187,29,150,182,27,150,187,29,144,197,19,150,197,19,150,203,17,144,197,19,150,203,17,144,203,17,144,195,14,150,201,11,150,195,14,144,195,14,144,201,11,150,201,11,144,197,19,144,195,14,144,201,11,144,197,19,144,201,11,144,203,17,150,197,19,150,203,17,150,201,11,150,197,19,150,201,11,150,195,14,144,197,19,150,197,19,150,195,14,144,197,19,150,195,14,144,195,14,144,203,17,144,201,11,150,201,11,144,203,17,150,201,11,150,203,17,144,217,17,150,217,17,150,223,19,144,217,17,150,223,19,144,223,19,144,219,11,150,225,14,150,219,11,144,219,11,144,225,14,150,225,14,144,217,17,144,219,11,144,225,14,144,217,17,144,225,14,144,223,19,150,217,17,150,223,19,150,225,14,150,217,17,150,225,14,150,219,11,144,217,17,150,217,17,150,219,11,144,217,17,150,219,11,144,219,11,144,223,19,144,225,14,150,225,14,144,223,19,150,225,14,150,223,19,144,233,29,150,233,29,150,235,35,144,233,29,150,235,35,144,235,35,144,238,27,150,241,33,150,238,27,144,238,27,144,241,33,150,241,33,144,233,29,144,238,27,144,241,33,144,233,29,144,241,33,144,235,35,150,233,29,150,235,35,150,241,33,150,233,29,150,241,33,150,238,27,144,233,29,150,233,29,150,238,27,144,233,29,150,238,27,144,238,27,144,235,35,144,241,33,150,241,33,144,235,35,150,241,33,150,235,35],[69,"d",113,-261,74,113,273,74,155,273,74,113,-261,74,155,273,74,155,-261,74,113,-261,86,155,-261,86,155,273,86,113,-261,86,155,273,86,113,273,86,113,-261,74,155,-261,74,155,-261,86,113,-261,74,155,-261,86,113,-261,86,155,273,74,113,273,74,113,273,86,155,273,74,113,273,86,155,273,86,113,-261,74,113,-261,86,113,273,86,113,-261,74,113,273,86,113,273,74,155,-261,74,155,273,74,155,273,86,155,-261,74,155,273,86,155,-261,86],[70,"d",-155,-261,74,-155,273,74,-112,273,74,-155,-261,74,-112,273,74,-112,-261,74,-155,-261,86,-112,-261,86,-112,273,86,-155,-261,86,-112,273,86,-155,273,86,-155,-261,74,-112,-261,74,-112,-261,86,-155,-261,74,-112,-261,86,-155,-261,86,-112,273,74,-155,273,74,-155,273,86,-112,273,74,-155,273,86,-112,273,86,-155,-261,74,-155,-261,86,-155,273,86,-155,-261,74,-155,273,86,-155,273,74,-112,-261,74,-112,273,74,-112,273,86,-112,-261,74,-112,273,86,-112,-261,86],[72,"d",-153,-285,10,-113,-285,10,-113,-285,74,-153,-285,10,-113,-285,74,-153,-285,74,-153,-262,10,-113,-262,74,-113,-262,10,-153,-262,10,-153,-262,74,-113,-262,74,-153,-285,10,-153,-262,10,-153,-262,74,-153,-285,10,-153,-262,74,-153,-285,74,-113,-285,10,-113,-285,74,-113,-262,74,-113,-285,10,-113,-262,74,-113,-262,10,-153,-285,10,-113,-285,10,-113,-262,10,-153,-285,10,-113,-262,10,-153,-262,10,-153,-285,74,-153,-262,74,-113,-262,74,-153,-285,74,-113,-262,74,-113,-285,74],[73,"d",113,-285,10,153,-285,10,153,-285,74,113,-285,10,153,-285,74,113,-285,74,113,-262,10,153,-262,74,153,-262,10,113,-262,10,113,-262,74,153,-262,74,113,-285,10,113,-262,10,113,-262,74,113,-285,10,113,-262,74,113,-285,74,153,-285,10,153,-285,74,153,-262,74,153,-285,10,153,-262,74,153,-262,10,113,-285,10,153,-285,10,153,-262,10,113,-285,10,153,-262,10,113,-262,10,113,-285,74,113,-262,74,153,-262,74,113,-285,74,153,-262,74,153,-285,74],[74,"s",-90,-310,137,-72,-310,137,-72,-310,155,-90,-310,137,-72,-310,155,-90,-310,155,-90,-286,137,-72,-286,155,-72,-286,137,-90,-286,137,-90,-286,155,-72,-286,155,-90,-310,137,-90,-286,137,-90,-286,155,-90,-310,137,-90,-286,155,-90,-310,155,-72,-310,137,-72,-310,155,-72,-286,155,-72,-310,137,-72,-286,155,-72,-286,137,-90,-310,137,-72,-310,137,-72,-286,137,-90,-310,137,-72,-286,137,-90,-286,137,-90,-310,155,-90,-286,155,-72,-286,155,-90,-310,155,-72,-286,155,-72,-310,155],[75,"k",-45,-169,143,45,-169,143,45,-169,147,-45,-169,143,45,-169,147,-45,-169,147,-45,-147,143,45,-147,147,45,-147,143,-45,-147,143,-45,-147,147,45,-147,147,-45,-169,143,-45,-147,143,-45,-147,147,-45,-169,143,-45,-147,147,-45,-169,147,45,-169,143,45,-169,147,45,-147,147,45,-169,143,45,-147,147,45,-147,143,-45,-169,143,45,-169,143,45,-147,143,-45,-169,143,45,-147,143,-45,-147,143,-45,-169,147,-45,-147,147,45,-147,147,-45,-169,147,45,-147,147,45,-169,147],[76,"s",-70,325,70,-60,325,70,-60,325,100,-70,325,70,-60,325,100,-70,325,100,-70,340,70,-60,340,100,-60,340,70,-70,340,70,-70,340,100,-60,340,100,-70,325,70,-70,340,70,-70,340,100,-70,325,70,-70,340,100,-70,325,100,-60,325,70,-60,325,100,-60,340,100,-60,325,70,-60,340,100,-60,340,70,-70,325,70,-60,325,70,-60,340,70,-70,325,70,-60,340,70,-70,340,70,-70,325,100,-70,340,100,-60,340,100,-70,325,100,-60,340,100,-60,325,100],[77,"s",60,325,70,70,325,70,70,325,100,60,325,70,70,325,100,60,325,100,60,340,70,70,340,100,70,340,70,60,340,70,60,340,100,70,340,100,60,325,70,60,340,70,60,340,100,60,325,70,60,340,100,60,325,100,70,325,70,70,325,100,70,340,100,70,325,70,70,340,100,70,340,70,60,325,70,70,325,70,70,340,70,60,325,70,70,340,70,60,340,70,60,325,100,60,340,100,70,340,100,60,325,100,70,340,100,70,325,100]]; // V22av: der Panzer KOPIERT aus dem 3D-Betrachter: 77 Bauteile, 5336 Dreiecke, Ecken in Zentimetern (x quer, y laengs, z hoch), Teil 71 ist das Muedungsfeuer und bleibt draussen
const FLAK22ax=[
[1,"s",-100,-90,18,-100,90,18,100,90,18,-100,-90,18,100,90,18,100,-90,18,-100,-90,65,100,90,65,-100,90,65,-100,-90,65,100,-90,65,100,90,65,-100,-90,18,100,-90,18,100,-90,65,-100,-90,18,100,-90,65,-100,-90,65,-100,90,18,-100,90,65,100,90,65,-100,90,18,100,90,65,100,90,18,-100,-90,18,-100,-90,65,-100,90,65,-100,-90,18,-100,90,65,-100,90,18,100,-90,18,100,90,18,100,90,65,100,-90,18,100,90,65,100,-90,65],
[2,"s",-42,-42,65,-42,42,65,42,42,65,-42,-42,65,42,42,65,42,-42,65,-42,-42,100,42,42,100,-42,42,100,-42,-42,100,42,-42,100,42,42,100,-42,-42,65,42,-42,65,42,-42,100,-42,-42,65,42,-42,100,-42,-42,100,-42,42,65,-42,42,100,42,42,100,-42,42,65,42,42,100,42,42,65,-42,-42,65,-42,-42,100,-42,42,100,-42,-42,65,-42,42,100,-42,42,65,42,-42,65,42,42,65,42,42,100,42,-42,65,42,42,100,42,-42,100],
[3,"s",11,-30,92,8,-26,86,8,146,206,11,-30,92,8,146,206,11,142,212,8,-26,86,0,-24,83,0,148,203,8,-26,86,0,148,203,8,146,206,0,-24,83,-8,-26,86,-8,146,206,0,-24,83,-8,146,206,0,148,203,-8,-26,86,-11,-30,92,-11,142,212,-8,-26,86,-11,142,212,-8,146,206,-11,-30,92,-8,-34,98,-8,138,219,-11,-30,92,-8,138,219,-11,142,212,-8,-34,98,0,-36,101,0,136,221,-8,-34,98,0,136,221,-8,138,219,0,-36,101,8,-34,98,8,138,219,0,-36,101,8,138,219,0,136,221,8,-34,98,11,-30,92,11,142,212,8,-34,98,11,142,212,8,138,219,0,142,212,11,142,212,8,146,206,0,142,212,8,146,206,0,148,203,0,142,212,0,148,203,-8,146,206,0,142,212,-8,146,206,-11,142,212,0,142,212,-11,142,212,-8,138,219,0,142,212,-8,138,219,0,136,221,0,142,212,0,136,221,8,138,219,0,142,212,8,138,219,11,142,212],
[4,"b",14,52,149,10,58,141,10,81,157,14,52,149,10,81,157,14,75,165,10,58,141,0,60,138,0,83,154,10,58,141,0,83,154,10,81,157,0,60,138,-10,58,141,-10,81,157,0,60,138,-10,81,157,0,83,154,-10,58,141,-14,52,149,-14,75,165,-10,58,141,-14,75,165,-10,81,157,-14,52,149,-10,46,157,-10,69,174,-14,52,149,-10,69,174,-14,75,165,-10,46,157,0,44,161,0,67,177,-10,46,157,0,67,177,-10,69,174,0,44,161,10,46,157,10,69,174,0,44,161,10,69,174,0,67,177,10,46,157,14,52,149,14,75,165,10,46,157,14,75,165,10,69,174,0,75,165,14,75,165,10,81,157,0,75,165,10,81,157,0,83,154,0,75,165,0,83,154,-10,81,157,0,75,165,-10,81,157,-14,75,165,0,75,165,-14,75,165,-10,69,174,0,75,165,-10,69,174,0,67,177,0,75,165,0,67,177,10,69,174,0,75,165,10,69,174,14,75,165],
[5,"s",-55,28,60,-55,38,60,55,38,60,-55,28,60,55,38,60,55,28,60,-55,28,125,55,38,125,-55,38,125,-55,28,125,55,28,125,55,38,125,-55,28,60,55,28,60,55,28,125,-55,28,60,55,28,125,-55,28,125,-55,38,60,-55,38,125,55,38,125,-55,38,60,55,38,125,55,38,60,-55,28,60,-55,28,125,-55,38,125,-55,28,60,-55,38,125,-55,38,60,55,28,60,55,38,60,55,38,125,55,28,60,55,38,125,55,28,125],
[6,"h",60,-85,65,60,-50,65,95,-50,65,60,-85,65,95,-50,65,95,-85,65,60,-85,80,95,-50,80,60,-50,80,60,-85,80,95,-85,80,95,-50,80,60,-85,65,95,-85,65,95,-85,80,60,-85,65,95,-85,80,60,-85,80,60,-50,65,60,-50,80,95,-50,80,60,-50,65,95,-50,80,95,-50,65,60,-85,65,60,-85,80,60,-50,80,60,-85,65,60,-50,80,60,-50,65,95,-85,65,95,-50,65,95,-50,80,95,-85,65,95,-50,80,95,-85,80],
[7,"h",-95,-85,65,-95,-50,65,-60,-50,65,-95,-85,65,-60,-50,65,-60,-85,65,-95,-85,80,-60,-50,80,-95,-50,80,-95,-85,80,-60,-85,80,-60,-50,80,-95,-85,65,-60,-85,65,-60,-85,80,-95,-85,65,-60,-85,80,-95,-85,80,-95,-50,65,-95,-50,80,-60,-50,80,-95,-50,65,-60,-50,80,-60,-50,65,-95,-85,65,-95,-85,80,-95,-50,80,-95,-85,65,-95,-50,80,-95,-50,65,-60,-85,65,-60,-50,65,-60,-50,80,-60,-85,65,-60,-50,80,-60,-85,80]]; // V22ax: die Flak-Stellung KOPIERT aus dem 3D-Betrachter: 7 Bauteile, 108 Dreiecke, Ecken in Zentimetern (x quer, y laengs, z hoch), die Erdboden-Platte bleibt draussen
const BUFF22aw=[
[1,"o",-130,-290,50,-130,330,50,130,330,50,-130,-290,50,130,330,50,130,-290,50,-130,-290,190,130,330,190,-130,330,190,-130,-290,190,130,-290,190,130,330,190,-130,-290,50,130,-290,50,130,-290,190,-130,-290,50,130,-290,190,-130,-290,190,-130,330,50,-130,330,190,130,330,190,-130,330,50,130,330,190,130,330,50,-130,-290,50,-130,-290,190,-130,330,190,-130,-290,50,-130,330,190,-130,330,50,130,-290,50,130,330,50,130,330,190,130,-290,50,130,330,190,130,-290,190],
[2,"o",-162,405,50,-162,330,190,162,330,190,-162,405,50,162,330,190,162,405,50,-162,330,190,-162,330,50,162,330,50,-162,330,190,162,330,50,162,330,190,-162,330,50,-162,405,50,162,405,50,-162,330,50,162,405,50,162,330,50,-162,405,50,-162,330,50,-162,330,190,162,405,50,162,330,190,162,330,50],
[3,"d",-130,-355,50,-130,-290,50,130,-290,50,-130,-355,50,130,-290,50,130,-355,50,-130,-355,190,130,-290,190,-130,-290,190,-130,-355,190,130,-355,190,130,-290,190,-130,-355,50,130,-355,50,130,-355,190,-130,-355,50,130,-355,190,-130,-355,190,-130,-290,50,-130,-290,190,130,-290,190,-130,-290,50,130,-290,190,130,-290,50,-130,-355,50,-130,-355,190,-130,-290,190,-130,-355,50,-130,-290,190,-130,-290,50,130,-355,50,130,-290,50,130,-290,190,130,-355,50,130,-290,190,130,-355,190],
[4,"k",-162,-315,8,-162,335,8,-130,335,8,-162,-315,8,-130,335,8,-130,-315,8,-162,-315,155,-130,335,155,-162,335,155,-162,-315,155,-130,-315,155,-130,335,155,-162,-315,8,-130,-315,8,-130,-315,155,-162,-315,8,-130,-315,155,-162,-315,155,-162,335,8,-162,335,155,-130,335,155,-162,335,8,-130,335,155,-130,335,8,-162,-315,8,-162,-315,155,-162,335,155,-162,-315,8,-162,335,155,-162,335,8,-130,-315,8,-130,335,8,-130,335,155,-130,-315,8,-130,335,155,-130,-315,155],
[5,"m",-165,295,55,-165,340,55,-127,340,55,-165,295,55,-127,340,55,-127,295,55,-165,295,110,-127,340,110,-165,340,110,-165,295,110,-127,295,110,-127,340,110,-165,295,55,-127,295,55,-127,295,110,-165,295,55,-127,295,110,-165,295,110,-165,340,55,-165,340,110,-127,340,110,-165,340,55,-127,340,110,-127,340,55,-165,295,55,-165,295,110,-165,340,110,-165,295,55,-165,340,110,-165,340,55,-127,295,55,-127,340,55,-127,340,110,-127,295,55,-127,340,110,-127,295,110],
[6,"m",-165,-320,55,-165,-275,55,-127,-275,55,-165,-320,55,-127,-275,55,-127,-320,55,-165,-320,110,-127,-275,110,-165,-275,110,-165,-320,110,-127,-320,110,-127,-275,110,-165,-320,55,-127,-320,55,-127,-320,110,-165,-320,55,-127,-320,110,-165,-320,110,-165,-275,55,-165,-275,110,-127,-275,110,-165,-275,55,-127,-275,110,-127,-275,55,-165,-320,55,-165,-320,110,-165,-275,110,-165,-320,55,-165,-275,110,-165,-275,55,-127,-320,55,-127,-275,55,-127,-275,110,-127,-320,55,-127,-275,110,-127,-320,110],
[7,"m",-130,-225,30,-130,-155,30,-120,-155,30,-130,-225,30,-120,-155,30,-120,-225,30,-130,-225,85,-120,-155,85,-130,-155,85,-130,-225,85,-120,-225,85,-120,-155,85,-130,-225,30,-120,-225,30,-120,-225,85,-130,-225,30,-120,-225,85,-130,-225,85,-130,-155,30,-130,-155,85,-120,-155,85,-130,-155,30,-120,-155,85,-120,-155,30,-130,-225,30,-130,-225,85,-130,-155,85,-130,-225,30,-130,-155,85,-130,-155,30,-120,-225,30,-120,-155,30,-120,-155,85,-120,-225,30,-120,-155,85,-120,-225,85],
[8,"m",-130,-35,30,-130,35,30,-120,35,30,-130,-35,30,-120,35,30,-120,-35,30,-130,-35,85,-120,35,85,-130,35,85,-130,-35,85,-120,-35,85,-120,35,85,-130,-35,30,-120,-35,30,-120,-35,85,-130,-35,30,-120,-35,85,-130,-35,85,-130,35,30,-130,35,85,-120,35,85,-130,35,30,-120,35,85,-120,35,30,-130,-35,30,-130,-35,85,-130,35,85,-130,-35,30,-130,35,85,-130,35,30,-120,-35,30,-120,35,30,-120,35,85,-120,-35,30,-120,35,85,-120,-35,85],
[9,"m",-130,155,30,-130,225,30,-120,225,30,-130,155,30,-120,225,30,-120,155,30,-130,155,85,-120,225,85,-130,225,85,-130,155,85,-120,155,85,-120,225,85,-130,155,30,-120,155,30,-120,155,85,-130,155,30,-120,155,85,-130,155,85,-130,225,30,-130,225,85,-120,225,85,-130,225,30,-120,225,85,-120,225,30,-130,155,30,-130,155,85,-130,225,85,-130,155,30,-130,225,85,-130,225,30,-120,155,30,-120,225,30,-120,225,85,-120,155,30,-120,225,85,-120,155,85],
[10,"k",130,-315,8,130,335,8,162,335,8,130,-315,8,162,335,8,162,-315,8,130,-315,155,162,335,155,130,335,155,130,-315,155,162,-315,155,162,335,155,130,-315,8,162,-315,8,162,-315,155,130,-315,8,162,-315,155,130,-315,155,130,335,8,130,335,155,162,335,155,130,335,8,162,335,155,162,335,8,130,-315,8,130,-315,155,130,335,155,130,-315,8,130,335,155,130,335,8,162,-315,8,162,335,8,162,335,155,162,-315,8,162,335,155,162,-315,155],
[11,"m",127,295,55,127,340,55,165,340,55,127,295,55,165,340,55,165,295,55,127,295,110,165,340,110,127,340,110,127,295,110,165,295,110,165,340,110,127,295,55,165,295,55,165,295,110,127,295,55,165,295,110,127,295,110,127,340,55,127,340,110,165,340,110,127,340,55,165,340,110,165,340,55,127,295,55,127,295,110,127,340,110,127,295,55,127,340,110,127,340,55,165,295,55,165,340,55,165,340,110,165,295,55,165,340,110,165,295,110],
[12,"m",127,-320,55,127,-275,55,165,-275,55,127,-320,55,165,-275,55,165,-320,55,127,-320,110,165,-275,110,127,-275,110,127,-320,110,165,-320,110,165,-275,110,127,-320,55,165,-320,55,165,-320,110,127,-320,55,165,-320,110,127,-320,110,127,-275,55,127,-275,110,165,-275,110,127,-275,55,165,-275,110,165,-275,55,127,-320,55,127,-320,110,127,-275,110,127,-320,55,127,-275,110,127,-275,55,165,-320,55,165,-275,55,165,-275,110,165,-320,55,165,-275,110,165,-320,110],
[13,"m",162,-225,30,162,-155,30,172,-155,30,162,-225,30,172,-155,30,172,-225,30,162,-225,85,172,-155,85,162,-155,85,162,-225,85,172,-225,85,172,-155,85,162,-225,30,172,-225,30,172,-225,85,162,-225,30,172,-225,85,162,-225,85,162,-155,30,162,-155,85,172,-155,85,162,-155,30,172,-155,85,172,-155,30,162,-225,30,162,-225,85,162,-155,85,162,-225,30,162,-155,85,162,-155,30,172,-225,30,172,-155,30,172,-155,85,172,-225,30,172,-155,85,172,-225,85],
[14,"m",162,-35,30,162,35,30,172,35,30,162,-35,30,172,35,30,172,-35,30,162,-35,85,172,35,85,162,35,85,162,-35,85,172,-35,85,172,35,85,162,-35,30,172,-35,30,172,-35,85,162,-35,30,172,-35,85,162,-35,85,162,35,30,162,35,85,172,35,85,162,35,30,172,35,85,172,35,30,162,-35,30,162,-35,85,162,35,85,162,-35,30,162,35,85,162,35,30,172,-35,30,172,35,30,172,35,85,172,-35,30,172,35,85,172,-35,85],
[15,"m",162,155,30,162,225,30,172,225,30,162,155,30,172,225,30,172,155,30,162,155,85,172,225,85,162,225,85,162,155,85,172,155,85,172,225,85,162,155,30,172,155,30,172,155,85,162,155,30,172,155,85,162,155,85,162,225,30,162,225,85,172,225,85,162,225,30,172,225,85,172,225,30,162,155,30,162,155,85,162,225,85,162,155,30,162,225,85,162,225,30,172,155,30,172,225,30,172,225,85,172,155,30,172,225,85,172,155,85],
[16,"d",-166,-300,155,-166,-105,155,-128,-105,155,-166,-300,155,-128,-105,155,-128,-300,155,-166,-300,178,-128,-105,178,-166,-105,178,-166,-300,178,-128,-300,178,-128,-105,178,-166,-300,155,-128,-300,155,-128,-300,178,-166,-300,155,-128,-300,178,-166,-300,178,-166,-105,155,-166,-105,178,-128,-105,178,-166,-105,155,-128,-105,178,-128,-105,155,-166,-300,155,-166,-300,178,-166,-105,178,-166,-300,155,-166,-105,178,-166,-105,155,-128,-300,155,-128,-105,155,-128,-105,178,-128,-300,155,-128,-105,178,-128,-300,178],
[17,"d",-166,-90,155,-166,105,155,-128,105,155,-166,-90,155,-128,105,155,-128,-90,155,-166,-90,178,-128,105,178,-166,105,178,-166,-90,178,-128,-90,178,-128,105,178,-166,-90,155,-128,-90,155,-128,-90,178,-166,-90,155,-128,-90,178,-166,-90,178,-166,105,155,-166,105,178,-128,105,178,-166,105,155,-128,105,178,-128,105,155,-166,-90,155,-166,-90,178,-166,105,178,-166,-90,155,-166,105,178,-166,105,155,-128,-90,155,-128,105,155,-128,105,178,-128,-90,155,-128,105,178,-128,-90,178],
[18,"d",-166,120,155,-166,320,155,-128,320,155,-166,120,155,-128,320,155,-128,120,155,-166,120,178,-128,320,178,-166,320,178,-166,120,178,-128,120,178,-128,320,178,-166,120,155,-128,120,155,-128,120,178,-166,120,155,-128,120,178,-166,120,178,-166,320,155,-166,320,178,-128,320,178,-166,320,155,-128,320,178,-128,320,155,-166,120,155,-166,120,178,-166,320,178,-166,120,155,-166,320,178,-166,320,155,-128,120,155,-128,320,155,-128,320,178,-128,120,155,-128,320,178,-128,120,178],
[19,"d",128,-300,155,128,-105,155,166,-105,155,128,-300,155,166,-105,155,166,-300,155,128,-300,178,166,-105,178,128,-105,178,128,-300,178,166,-300,178,166,-105,178,128,-300,155,166,-300,155,166,-300,178,128,-300,155,166,-300,178,128,-300,178,128,-105,155,128,-105,178,166,-105,178,128,-105,155,166,-105,178,166,-105,155,128,-300,155,128,-300,178,128,-105,178,128,-300,155,128,-105,178,128,-105,155,166,-300,155,166,-105,155,166,-105,178,166,-300,155,166,-105,178,166,-300,178],
[20,"d",128,-90,155,128,105,155,166,105,155,128,-90,155,166,105,155,166,-90,155,128,-90,178,166,105,178,128,105,178,128,-90,178,166,-90,178,166,105,178,128,-90,155,166,-90,155,166,-90,178,128,-90,155,166,-90,178,128,-90,178,128,105,155,128,105,178,166,105,178,128,105,155,166,105,178,166,105,155,128,-90,155,128,-90,178,128,105,178,128,-90,155,128,105,178,128,105,155,166,-90,155,166,105,155,166,105,178,166,-90,155,166,105,178,166,-90,178],
[21,"d",128,120,155,128,320,155,166,320,155,128,120,155,166,320,155,166,120,155,128,120,178,166,320,178,128,320,178,128,120,178,166,120,178,166,320,178,128,120,155,166,120,155,166,120,178,128,120,155,166,120,178,128,120,178,128,320,155,128,320,178,166,320,178,128,320,155,166,320,178,166,320,155,128,120,155,128,120,178,128,320,178,128,120,155,128,320,178,128,320,155,166,120,155,166,320,155,166,320,178,166,120,155,166,320,178,166,120,178],
[22,"d",130,-270,115,130,290,115,137,290,115,130,-270,115,137,290,115,137,-270,115,130,-270,186,137,290,186,130,290,186,130,-270,186,137,-270,186,137,290,186,130,-270,115,137,-270,115,137,-270,186,130,-270,115,137,-270,186,130,-270,186,130,290,115,130,290,186,137,290,186,130,290,115,137,290,186,137,290,115,130,-270,115,130,-270,186,130,290,186,130,-270,115,130,290,186,130,290,115,137,-270,115,137,290,115,137,290,186,137,-270,115,137,290,186,137,-270,186],
[23,"d",-137,-270,115,-137,290,115,-130,290,115,-137,-270,115,-130,290,115,-130,-270,115,-137,-270,186,-130,290,186,-137,290,186,-137,-270,186,-130,-270,186,-130,290,186,-137,-270,115,-130,-270,115,-130,-270,186,-137,-270,115,-130,-270,186,-137,-270,186,-137,290,115,-137,290,186,-130,290,186,-137,290,115,-130,290,186,-130,290,115,-137,-270,115,-137,-270,186,-137,290,186,-137,-270,115,-137,290,186,-137,290,115,-130,-270,115,-130,290,115,-130,290,186,-130,-270,115,-130,290,186,-130,-270,186],
[24,"o",-130,150,190,-130,330,190,130,330,190,-130,150,190,130,330,190,130,150,190,-130,150,285,130,330,285,-130,330,285,-130,150,285,130,150,285,130,330,285,-130,150,190,130,150,190,130,150,285,-130,150,190,130,150,285,-130,150,285,-130,330,190,-130,330,285,130,330,285,-130,330,190,130,330,285,130,330,190,-130,150,190,-130,150,285,-130,330,285,-130,150,190,-130,330,285,-130,330,190,130,150,190,130,330,190,130,330,285,130,150,190,130,330,285,130,150,285],
[25,"n",-115,330,230,-115,338,230,-15,338,230,-115,330,230,-15,338,230,-15,330,230,-115,330,275,-15,338,275,-115,338,275,-115,330,275,-15,330,275,-15,338,275,-115,330,230,-15,330,230,-15,330,275,-115,330,230,-15,330,275,-115,330,275,-115,338,230,-115,338,275,-15,338,275,-115,338,230,-15,338,275,-15,338,230,-115,330,230,-115,330,275,-115,338,275,-115,330,230,-115,338,275,-115,338,230,-15,330,230,-15,338,230,-15,338,275,-15,330,230,-15,338,275,-15,330,275],
[26,"n",15,330,230,15,338,230,115,338,230,15,330,230,115,338,230,115,330,230,15,330,275,115,338,275,15,338,275,15,330,275,115,330,275,115,338,275,15,330,230,115,330,230,115,330,275,15,330,230,115,330,275,15,330,275,15,338,230,15,338,275,115,338,275,15,338,230,115,338,275,115,338,230,15,330,230,15,330,275,15,338,275,15,330,230,15,338,275,15,338,230,115,330,230,115,338,230,115,338,275,115,330,230,115,338,275,115,330,275],
[27,"d",-15,330,230,-15,336,230,15,336,230,-15,330,230,15,336,230,15,330,230,-15,330,275,15,336,275,-15,336,275,-15,330,275,15,330,275,15,336,275,-15,330,230,15,330,230,15,330,275,-15,330,230,15,330,275,-15,330,275,-15,336,230,-15,336,275,15,336,275,-15,336,230,15,336,275,15,336,230,-15,330,230,-15,330,275,-15,336,275,-15,330,230,-15,336,275,-15,336,230,15,330,230,15,336,230,15,336,275,15,330,230,15,336,275,15,330,275],
[28,"d",-110,200,285,-110,270,285,-55,270,285,-110,200,285,-55,270,285,-55,200,285,-110,200,290,-55,270,290,-110,270,290,-110,200,290,-55,200,290,-55,270,290,-110,200,285,-55,200,285,-55,200,290,-110,200,285,-55,200,290,-110,200,290,-110,270,285,-110,270,290,-55,270,290,-110,270,285,-55,270,290,-55,270,285,-110,200,285,-110,200,290,-110,270,290,-110,200,285,-110,270,290,-110,270,285,-55,200,285,-55,270,285,-55,270,290,-55,200,285,-55,270,290,-55,200,290],
[29,"d",55,200,285,55,270,285,110,270,285,55,200,285,110,270,285,110,200,285,55,200,290,110,270,290,55,270,290,55,200,290,110,200,290,110,270,290,55,200,285,110,200,285,110,200,290,55,200,285,110,200,290,55,200,290,55,270,285,55,270,290,110,270,290,55,270,285,110,270,290,110,270,285,55,200,285,55,200,290,55,270,290,55,200,285,55,270,290,55,270,285,110,200,285,110,270,285,110,270,290,110,200,285,110,270,290,110,200,290],
[30,"w",100,315,260,100,340,260,125,340,260,100,315,260,125,340,260,125,315,260,100,315,285,125,340,285,100,340,285,100,315,285,125,315,285,125,340,285,100,315,260,125,315,260,125,315,285,100,315,260,125,315,285,100,315,285,100,340,260,100,340,285,125,340,285,100,340,260,125,340,285,125,340,260,100,315,260,100,315,285,100,340,285,100,315,260,100,340,285,100,340,260,125,315,260,125,340,260,125,340,285,125,315,260,125,340,285,125,315,285],
[31,"w",-125,315,260,-125,340,260,-100,340,260,-125,315,260,-100,340,260,-100,315,260,-125,315,285,-100,340,285,-125,340,285,-125,315,285,-100,315,285,-100,340,285,-125,315,260,-100,315,260,-100,315,285,-125,315,260,-100,315,285,-125,315,285,-125,340,260,-125,340,285,-100,340,285,-125,340,260,-100,340,285,-100,340,260,-125,315,260,-125,315,285,-125,340,285,-125,315,260,-125,340,285,-125,340,260,-100,315,260,-100,340,260,-100,340,285,-100,315,260,-100,340,285,-100,315,285],
[32,"s",45,328,195,45,344,195,75,344,195,45,328,195,75,344,195,75,328,195,45,328,225,75,344,225,45,344,225,45,328,225,75,328,225,75,344,225,45,328,195,75,328,195,75,328,225,45,328,195,75,328,225,45,328,225,45,344,195,45,344,225,75,344,225,45,344,195,75,344,225,75,344,195,45,328,195,45,328,225,45,344,225,45,328,195,45,344,225,45,344,195,75,328,195,75,344,195,75,344,225,75,328,195,75,344,225,75,328,225],
[33,"m",56,344,200,56,410,200,64,410,200,56,344,200,64,410,200,64,344,200,56,344,220,64,410,220,56,410,220,56,344,220,64,344,220,64,410,220,56,344,200,64,344,200,64,344,220,56,344,200,64,344,220,56,344,220,56,410,200,56,410,220,64,410,220,56,410,200,64,410,220,64,410,200,56,344,200,56,344,220,56,410,220,56,344,200,56,410,220,56,410,200,64,344,200,64,410,200,64,410,220,64,344,200,64,410,220,64,344,220],
[34,"m",55,125,190,55,160,190,95,160,190,55,125,190,95,160,190,95,125,190,55,125,215,95,160,215,55,160,215,55,125,215,95,125,215,95,160,215,55,125,190,95,125,190,95,125,215,55,125,190,95,125,215,55,125,215,55,160,190,55,160,215,95,160,215,55,160,190,95,160,215,95,160,190,55,125,190,55,125,215,55,160,215,55,125,190,55,160,215,55,160,190,95,125,190,95,160,190,95,160,215,95,125,190,95,160,215,95,125,215],
[35,"m",70,135,215,70,150,215,78,150,215,70,135,215,78,150,215,78,135,215,70,135,260,78,150,260,70,150,260,70,135,260,78,135,260,78,150,260,70,135,215,78,135,215,78,135,260,70,135,215,78,135,260,70,135,260,70,150,215,70,150,260,78,150,260,70,150,215,78,150,260,78,150,215,70,135,215,70,135,260,70,150,260,70,135,215,70,150,260,70,150,215,78,135,215,78,150,215,78,150,260,78,135,215,78,150,260,78,135,260],
[36,"s",128,-270,178,128,-230,178,152,-230,178,128,-270,178,152,-230,178,152,-270,178,128,-270,250,152,-230,250,128,-230,250,128,-270,250,152,-270,250,152,-230,250,128,-270,178,152,-270,178,152,-270,250,128,-270,178,152,-270,250,128,-270,250,128,-230,178,128,-230,250,152,-230,250,128,-230,178,152,-230,250,152,-230,178,128,-270,178,128,-270,250,128,-230,250,128,-270,178,128,-230,250,128,-230,178,152,-270,178,152,-230,178,152,-230,250,152,-270,178,152,-230,250,152,-270,250],
[37,"m",128,-265,250,128,-235,250,152,-235,250,128,-265,250,152,-235,250,152,-265,250,128,-265,270,152,-235,270,128,-235,270,128,-265,270,152,-265,270,152,-235,270,128,-265,250,152,-265,250,152,-265,270,128,-265,250,152,-265,270,128,-265,270,128,-235,250,128,-235,270,152,-235,270,128,-235,250,152,-235,270,152,-235,250,128,-265,250,128,-265,270,128,-235,270,128,-265,250,128,-235,270,128,-235,250,152,-265,250,152,-235,250,152,-235,270,152,-265,250,152,-235,270,152,-265,270],
[38,"m",128,-300,252,128,-265,252,140,-265,252,128,-300,252,140,-265,252,140,-300,252,128,-300,266,140,-265,266,128,-265,266,128,-300,266,140,-300,266,140,-265,266,128,-300,252,140,-300,252,140,-300,266,128,-300,252,140,-300,266,128,-300,266,128,-265,252,128,-265,266,140,-265,266,128,-265,252,140,-265,266,140,-265,252,128,-300,252,128,-300,266,128,-265,266,128,-300,252,128,-265,266,128,-265,252,140,-300,252,140,-265,252,140,-265,266,140,-300,252,140,-265,266,140,-300,266],
[39,"s",-140,-270,178,-140,-230,178,-116,-230,178,-140,-270,178,-116,-230,178,-116,-270,178,-140,-270,250,-116,-230,250,-140,-230,250,-140,-270,250,-116,-270,250,-116,-230,250,-140,-270,178,-116,-270,178,-116,-270,250,-140,-270,178,-116,-270,250,-140,-270,250,-140,-230,178,-140,-230,250,-116,-230,250,-140,-230,178,-116,-230,250,-116,-230,178,-140,-270,178,-140,-270,250,-140,-230,250,-140,-270,178,-140,-230,250,-140,-230,178,-116,-270,178,-116,-230,178,-116,-230,250,-116,-270,178,-116,-230,250,-116,-270,250],
[40,"m",-140,-265,250,-140,-235,250,-116,-235,250,-140,-265,250,-116,-235,250,-116,-265,250,-140,-265,270,-116,-235,270,-140,-235,270,-140,-265,270,-116,-265,270,-116,-235,270,-140,-265,250,-116,-265,250,-116,-265,270,-140,-265,250,-116,-265,270,-140,-265,270,-140,-235,250,-140,-235,270,-116,-235,270,-140,-235,250,-116,-235,270,-116,-235,250,-140,-265,250,-140,-265,270,-140,-235,270,-140,-265,250,-140,-235,270,-140,-235,250,-116,-265,250,-116,-235,250,-116,-235,270,-116,-265,250,-116,-235,270,-116,-265,270],
[41,"m",-140,-300,252,-140,-265,252,-128,-265,252,-140,-300,252,-128,-265,252,-128,-300,252,-140,-300,266,-128,-265,266,-140,-265,266,-140,-300,266,-128,-300,266,-128,-265,266,-140,-300,252,-128,-300,252,-128,-300,266,-140,-300,252,-128,-300,266,-140,-300,266,-140,-265,252,-140,-265,266,-128,-265,266,-140,-265,252,-128,-265,266,-128,-265,252,-140,-300,252,-140,-300,266,-140,-265,266,-140,-300,252,-140,-265,266,-140,-265,252,-128,-300,252,-128,-265,252,-128,-265,266,-128,-300,252,-128,-265,266,-128,-300,266],
[42,"s",-90,-352,50,-90,-330,50,-80,-330,50,-90,-352,50,-80,-330,50,-80,-352,50,-90,-352,72,-80,-330,72,-90,-330,72,-90,-352,72,-80,-352,72,-80,-330,72,-90,-352,50,-80,-352,50,-80,-352,72,-90,-352,50,-80,-352,72,-90,-352,72,-90,-330,50,-90,-330,72,-80,-330,72,-90,-330,50,-80,-330,72,-80,-330,50,-90,-352,50,-90,-352,72,-90,-330,72,-90,-352,50,-90,-330,72,-90,-330,50,-80,-352,50,-80,-330,50,-80,-330,72,-80,-352,50,-80,-330,72,-80,-352,72],
[43,"s",80,-352,50,80,-330,50,90,-330,50,80,-352,50,90,-330,50,90,-352,50,80,-352,72,90,-330,72,80,-330,72,80,-352,72,90,-352,72,90,-330,72,80,-352,50,90,-352,50,90,-352,72,80,-352,50,90,-352,72,80,-352,72,80,-330,50,80,-330,72,90,-330,72,80,-330,50,90,-330,72,90,-330,50,80,-352,50,80,-352,72,80,-330,72,80,-352,50,80,-330,72,80,-330,50,90,-352,50,90,-330,50,90,-330,72,90,-352,50,90,-330,72,90,-352,72],
[44,"h",-15,-350,155,-15,-330,155,15,-330,155,-15,-350,155,15,-330,155,15,-350,155,-15,-350,172,15,-330,172,-15,-330,172,-15,-350,172,15,-350,172,15,-330,172,-15,-350,155,15,-350,155,15,-350,172,-15,-350,155,15,-350,172,-15,-350,172,-15,-330,155,-15,-330,172,15,-330,172,-15,-330,155,15,-330,172,15,-330,155,-15,-350,155,-15,-350,172,-15,-330,172,-15,-350,155,-15,-330,172,-15,-330,155,15,-350,155,15,-330,155,15,-330,172,15,-350,155,15,-330,172,15,-350,172]
]; // V22aw: das LVT-Buffalo-Modell aus dem 3D-Betrachter, 44 Bauteile in Zentimetern (Bodenplatte weggelassen), Teil 0 Wanne, Bug-Keil, Heck-Rampe, Ketten, Waschkaesten, Fahrerhaus mit Scheiben und Luken, Kugel-MG, Auspuff, MG-Lafetten, Rampen-Scharniere
const ART22ay=[
[1,"gummi",-92,45,45,-92,39,68,-78,39,68,-92,45,45,-78,39,68,-78,45,45,-92,39,68,-78,39,68,-92,45,45,-92,39,68,-92,23,84,-78,23,84,-92,39,68,-78,23,84,-78,39,68,-92,23,84,-78,23,84,-92,39,68,-92,23,84,-92,0,90,-78,0,90,-92,23,84,-78,0,90,-78,23,84,-92,0,90,-78,0,90,-92,23,84,-92,0,90,-92,-22,84,-78,-22,84,-92,0,90,-78,-22,84,-78,0,90,-92,-22,84,-78,-22,84,-92,0,90,-92,-22,84,-92,-39,68,-78,-39,68,-92,-22,84,-78,-39,68,-78,-22,84,-92,-39,68,-78,-39,68,-92,-22,84,-92,-39,68,-92,-45,45,-78,-45,45,-92,-39,68,-78,-45,45,-78,-39,68,-92,-45,45,-78,-45,45,-92,-39,68,-92,-45,45,-92,-39,23,-78,-39,23,-92,-45,45,-78,-39,23,-78,-45,45,-92,-39,23,-78,-39,23,-92,-45,45,-92,-39,23,-92,-22,6,-78,-22,6,-92,-39,23,-78,-22,6,-78,-39,23,-92,-22,6,-78,-22,6,-92,-39,23,-92,0,45,-78,39,68,-78,45,45,-78,0,45,-92,45,45,-92,39,68,-92,0,45,-78,23,84,-78,39,68,-78,0,45,-92,39,68,-92,23,84,-92,0,45,-78,0,90,-78,23,84,-78,0,45,-92,23,84,-92,0,90,-92,0,45,-78,-22,84,-78,0,90,-78,0,45,-92,0,90,-92,-22,84,-92,0,45,-78,-39,68,-78,-22,84,-78,0,45,-92,-22,84,-92,-39,68,-92,0,45,-78,-45,45,-78,-39,68,-78,0,45,-92,-39,68,-92,-45,45,-92,0,45,-78,-39,23,-78,-45,45,-78,0,45,-92,-45,45,-92,-39,23,-92,0,45,-78,-22,6,-78,-39,23,-78,0,45,-92,-39,23,-92,-22,6,-92,0,45,-78,0,0,-78,-22,6,-78,0,45,-92,-22,6,-92,0,0,-92,0,45,-78,23,6,-78,0,0,-78,0,45,-92,0,0,-92,23,6,-92,0,45,-78,39,23,-78,23,6,-78,0,45,-92,23,6,-92,39,23,-92,0,45,-78,45,45,-78,39,23,-78,0,45,-92,39,23,-92,45,45],
[2,"stahl",-95,14,45,-95,10,55,-75,10,55,-95,14,45,-75,10,55,-75,14,45,-95,10,55,-75,10,55,-95,14,45,-95,10,55,-95,0,59,-75,0,59,-95,10,55,-75,0,59,-75,10,55,-95,0,59,-75,0,59,-95,10,55,-95,0,59,-95,-10,55,-75,-10,55,-95,0,59,-75,-10,55,-75,0,59,-95,-10,55,-75,-10,55,-95,0,59,-95,-10,55,-95,-14,45,-75,-14,45,-95,-10,55,-75,-14,45,-75,-10,55,-95,-14,45,-75,-14,45,-95,-10,55,-95,-14,45,-95,-10,35,-75,-10,35,-95,-14,45,-75,-10,35,-75,-14,45,-95,-10,35,-75,-10,35,-95,-14,45,-95,-10,35,-95,0,31,-75,0,31,-95,0,45,-75,10,55,-75,14,45,-75,0,45,-95,14,45,-95,10,55,-95,0,45,-75,0,59,-75,10,55,-75,0,45,-95,10,55,-95,0,59,-95,0,45,-75,-10,55,-75,0,59,-75,0,45,-95,0,59,-95,-10,55,-95,0,45,-75,-14,45,-75,-10,55,-75,0,45,-95,-10,55,-95,-14,45,-95,0,45,-75,-10,35,-75,-14,45,-75,0,45,-95,-14,45,-95,-10,35,-95,0,45,-75,0,31,-75,-10,35,-75,0,45,-95,-10,35,-95,0,31,-95,0,45,-75,10,35,-75,0,31,-75,0,45,-95,0,31,-95,10,35,-95,0,45,-75,14,45,-75,10,35,-75,0,45,-95,10,35,-95,14,45],
[3,"gummi",78,45,45,78,39,68,92,39,68,78,45,45,92,39,68,92,45,45,78,39,68,92,39,68,78,45,45,78,39,68,78,23,84,92,23,84,78,39,68,92,23,84,92,39,68,78,23,84,92,23,84,78,39,68,78,23,84,78,0,90,92,0,90,78,23,84,92,0,90,92,23,84,78,0,90,92,0,90,78,23,84,78,0,90,78,-22,84,92,-22,84,78,0,90,92,-22,84,92,0,90,78,-22,84,92,-22,84,78,0,90,78,-22,84,78,-39,68,92,-39,68,78,-22,84,92,-39,68,92,-22,84,78,-39,68,92,-39,68,78,-22,84,78,-39,68,78,-45,45,92,-45,45,78,-39,68,92,-45,45,92,-39,68,78,-45,45,92,-45,45,78,-39,68,78,-45,45,78,-39,23,92,-39,23,78,-45,45,92,-39,23,92,-45,45,78,-39,23,92,-39,23,78,-45,45,78,-39,23,78,-22,6,92,-22,6,78,-39,23,92,-22,6,92,-39,23,78,-22,6,92,-22,6,78,-39,23,78,0,45,92,39,68,92,45,45,92,0,45,78,45,45,78,39,68,78,0,45,92,23,84,92,39,68,92,0,45,78,39,68,78,23,84,78,0,45,92,0,90,92,23,84,92,0,45,78,23,84,78,0,90,78,0,45,92,-22,84,92,0,90,92,0,45,78,0,90,78,-22,84,78,0,45,92,-39,68,92,-22,84,92,0,45,78,-22,84,78,-39,68,78,0,45,92,-45,45,92,-39,68,92,0,45,78,-39,68,78,-45,45,78,0,45,92,-39,23,92,-45,45,92,0,45,78,-45,45,78,-39,23,78,0,45,92,-22,6,92,-39,23,92,0,45,78,-39,23,78,-22,6,78,0,45,92,0,0,92,-22,6,92,0,45,78,-22,6,78,0,0,78,0,45,92,23,6,92,0,0,92,0,45,78,0,0,78,23,6,78,0,45,92,39,23,92,23,6,92,0,45,78,23,6,78,39,23,78,0,45,92,45,45,92,39,23,92,0,45,78,39,23,78,45,45],
[4,"stahl",75,14,45,75,10,55,95,10,55,75,14,45,95,10,55,95,14,45,75,10,55,95,10,55,75,14,45,75,10,55,75,0,59,95,0,59,75,10,55,95,0,59,95,10,55,75,0,59,95,0,59,75,10,55,75,0,59,75,-10,55,95,-10,55,75,0,59,95,-10,55,95,0,59,75,-10,55,95,-10,55,75,0,59,75,-10,55,75,-14,45,95,-14,45,75,-10,55,95,-14,45,95,-10,55,75,-14,45,95,-14,45,75,-10,55,75,-14,45,75,-10,35,95,-10,35,75,-14,45,95,-10,35,95,-14,45,75,-10,35,95,-10,35,75,-14,45,75,-10,35,75,0,31,95,0,31,75,0,45,95,10,55,95,14,45,95,0,45,75,14,45,75,10,55,75,0,45,95,0,59,95,10,55,95,0,45,75,10,55,75,0,59,75,0,45,95,-10,55,95,0,59,95,0,45,75,0,59,75,-10,55,75,0,45,95,-14,45,95,-10,55,95,0,45,75,-10,55,75,-14,45,75,0,45,95,-10,35,95,-14,45,95,0,45,75,-14,45,75,-10,35,75,0,45,95,0,31,95,-10,35,95,0,45,75,-10,35,75,0,31,75,0,45,95,10,35,95,0,31,95,0,45,75,0,31,75,10,35,75,0,45,95,14,45,95,10,35,95,0,45,75,10,35,75,14,45],
[5,"stahl",-85,-7,38,85,7,38,85,-7,38,-85,-7,38,-85,7,38,85,7,38,-85,-7,52,85,-7,52,85,7,52,-85,-7,52,85,7,52,-85,7,52,-85,-7,38,-85,7,52,-85,7,38,-85,-7,38,-85,-7,52,-85,7,52,85,-7,38,85,7,52,85,-7,52,85,-7,38,85,7,38,85,7,52,-85,-7,38,85,-7,52,-85,-7,52,-85,-7,38,85,-7,38,85,-7,52,-85,7,38,85,7,52,85,7,38,-85,7,38,-85,7,52,85,7,52],
[6,"uk_olive_d",-55,-5,25,-21,5,25,-21,-5,25,-55,-5,25,-55,5,25,-21,5,25,-55,-5,115,-21,-5,115,-21,5,115,-55,-5,115,-21,5,115,-55,5,115,-55,-5,25,-21,-5,25,-21,-5,115,-55,-5,25,-21,-5,115,-55,-5,115,-21,5,25,-55,5,115,-21,5,115,-21,5,25,-21,5,115,-21,-5,115,-55,-5,25,-55,-5,115,-55,5,115,-55,-5,25,-55,5,115,-55,5,25,-21,-5,25,-21,5,25,-21,5,115,-21,-5,25,-21,5,115,-21,-5,115],
[7,"uk_olive_d",21,-5,25,55,5,25,55,-5,25,21,-5,25,21,5,25,55,5,25,21,-5,115,55,-5,115,55,5,115,21,-5,115,55,5,115,21,5,115,21,-5,25,55,-5,25,55,-5,115,21,-5,25,55,-5,115,21,-5,115,55,5,25,21,5,115,55,5,115,55,5,25,55,5,115,55,-5,115,21,-5,25,21,-5,115,21,5,115,21,-5,25,21,5,115,21,5,25,55,-5,25,55,5,25,55,5,115,55,-5,25,55,5,115,55,-5,115],
[8,"uk_olive_d",-21,-5,95,21,5,95,21,-5,95,-21,-5,95,-21,5,95,21,5,95,-21,-5,115,21,-5,115,21,5,115,-21,-5,115,21,5,115,-21,5,115,-21,-5,95,21,-5,95,21,-5,115,-21,-5,95,21,-5,115,-21,-5,115,21,5,95,-21,5,115,21,5,115,21,5,95,21,5,115,21,-5,115,-21,-5,95,-21,-5,115,-21,5,115,-21,-5,95,-21,5,115,-21,5,95,21,-5,95,21,5,95,21,5,115,21,-5,95,21,5,115,21,-5,115],
[9,"gunmetal",17,10,75,11,44,86,14,9,85,17,10,75,13,45,79,11,44,86,14,9,85,4,44,91,5,8,91,14,9,85,11,44,86,4,44,91,5,8,91,-4,44,91,-5,8,91,5,8,91,4,44,91,-4,44,91,-5,8,91,-10,44,86,-14,9,85,-5,8,91,-4,44,91,-10,44,86,-14,9,85,-13,45,79,-17,10,75,-14,9,85,-10,44,86,-13,45,79,-17,10,75,-10,46,71,-14,11,65,-17,10,75,-13,45,79,-10,46,71,-14,11,65,-4,46,66,-5,12,59,-14,11,65,-10,46,71,-4,46,66,-5,12,59,4,46,66,5,12,59,-5,12,59,-4,46,66,4,46,66,5,12,59,11,46,71,14,11,65,5,12,59,4,46,66,11,46,71,14,11,65,13,45,79,17,10,75,14,11,65,11,46,71,13,45,79,13,45,79,7,228,103,11,44,86,13,45,79,9,229,98,7,228,103,11,44,86,3,228,107,4,44,91,11,44,86,7,228,103,3,228,107,4,44,91,-3,228,107,-4,44,91,4,44,91,3,228,107,-3,228,107,-4,44,91,-7,228,103,-10,44,86,-4,44,91,-3,228,107,-7,228,103,-10,44,86,-9,229,98,-13,45,79,-10,44,86,-7,228,103,-9,229,98,-13,45,79,-7,229,93,-10,46,71,-13,45,79,-9,229,98,-7,229,93,-10,46,71,-3,230,90,-4,46,66,-10,46,71,-7,229,93,-3,230,90,-4,46,66,3,230,90,4,46,66,-4,46,66,-3,230,90,3,230,90,4,46,66,7,229,93,11,46,71,4,46,66,3,230,90,7,229,93,11,46,71,9,229,98,13,45,79,11,46,71,7,229,93,9,229,98,9,229,98,7,228,103,11,246,108,9,229,98,11,246,108,13,247,100,7,228,103,3,228,107,4,245,112,7,228,103,4,245,112,11,246,108,3,228,107,-3,228,107,-4,245,112,3,228,107,-4,245,112,4,245,112,-3,228,107,-7,228,103,-10,246,108,-3,228,107,-10,246,108,-4,245,112,-7,228,103,-9,229,98,-13,247,100,-7,228,103,-13,247,100,-10,246,108,-9,229,98,-7,229,93,-10,248,92,-9,229,98,-10,248,92,-13,247,100,-7,229,93,-3,230,90,-4,248,88,-7,229,93,-4,248,88,-10,248,92,-3,230,90,3,230,90,4,248,88,-3,230,90,4,248,88,-4,248,88,3,230,90,7,229,93,11,248,92,3,230,90,11,248,92,4,248,88,7,229,93,9,229,98,13,247,100,7,229,93,13,247,100,11,248,92,13,247,100,9,253,107,11,246,108,13,247,100,11,254,101,9,253,107,11,246,108,3,253,111,4,245,112,11,246,108,9,253,107,3,253,111,4,245,112,-3,253,111,-4,245,112,4,245,112,3,253,111,-3,253,111,-4,245,112,-9,253,107,-10,246,108,-4,245,112,-3,253,111,-9,253,107,-10,246,108,-11,254,101,-13,247,100,-10,246,108,-9,253,107,-11,254,101,-13,247,100,-9,254,94,-10,248,92,-13,247,100,-11,254,101,-9,254,94,-10,248,92,-3,255,90,-4,248,88,-10,248,92,-9,254,94,-3,255,90,-4,248,88,3,255,90,4,248,88,-4,248,88,-3,255,90,3,255,90,4,248,88,9,254,94,11,248,92,4,248,88,3,255,90,9,254,94,11,248,92,11,254,101,13,247,100,11,248,92,9,254,94,11,254,101,0,254,101,9,253,107,11,254,101,0,254,101,3,253,111,9,253,107,0,254,101,-3,253,111,3,253,111,0,254,101,-9,253,107,-3,253,111,0,254,101,-11,254,101,-9,253,107,0,254,101,-9,254,94,-11,254,101,0,254,101,-3,255,90,-9,254,94,0,254,101,3,255,90,-3,255,90,0,254,101,9,254,94,3,255,90,0,254,101,11,254,101,9,254,94],
[10,"gunmetal",-13,-12,62,13,12,62,13,-12,62,-13,-12,62,-13,12,62,13,12,62,-13,-12,88,13,-12,88,13,12,88,-13,-12,88,13,12,88,-13,12,88,-13,-12,62,-13,12,88,-13,12,62,-13,-12,62,-13,-12,88,-13,12,88,13,-12,62,13,12,88,13,-12,88,13,-12,62,13,12,62,13,12,88,-13,-12,62,13,-12,88,-13,-12,88,-13,-12,62,13,-12,62,13,-12,88,-13,12,62,13,12,88,13,12,62,-13,12,62,-13,12,88,13,12,88],
[11,"uk_olive",-14,-15,28,-28,-15,28,-28,-15,44,-14,-15,28,-28,-15,44,-14,-15,44,-55,-185,16,-70,-185,32,-70,-185,16,-55,-185,16,-55,-185,32,-70,-185,32,-14,-15,28,-14,-15,44,-55,-185,32,-14,-15,28,-55,-185,32,-55,-185,16,-28,-15,28,-70,-185,16,-70,-185,32,-28,-15,28,-70,-185,32,-28,-15,44,-14,-15,28,-55,-185,16,-70,-185,16,-14,-15,28,-70,-185,16,-28,-15,28,-14,-15,44,-28,-15,44,-70,-185,32,-14,-15,44,-70,-185,32,-55,-185,32],
[12,"uk_olive",14,-15,28,28,-15,44,28,-15,28,14,-15,28,14,-15,44,28,-15,44,55,-185,16,70,-185,16,70,-185,32,55,-185,16,70,-185,32,55,-185,32,14,-15,28,55,-185,32,14,-15,44,14,-15,28,55,-185,16,55,-185,32,28,-15,28,70,-185,32,70,-185,16,28,-15,28,28,-15,44,70,-185,32,14,-15,28,70,-185,16,55,-185,16,14,-15,28,28,-15,28,70,-185,16,14,-15,44,70,-185,32,28,-15,44,14,-15,44,55,-185,32,70,-185,32],
[13,"stahl",-68,-198,2,-56,-182,2,-56,-198,2,-68,-198,2,-68,-182,2,-56,-182,2,-68,-198,34,-56,-198,34,-56,-182,34,-68,-198,34,-56,-182,34,-68,-182,34,-68,-198,2,-68,-182,34,-68,-182,2,-68,-198,2,-68,-198,34,-68,-182,34,-56,-198,2,-56,-182,34,-56,-198,34,-56,-198,2,-56,-182,2,-56,-182,34,-68,-198,2,-56,-198,34,-68,-198,34,-68,-198,2,-56,-198,2,-56,-198,34,-68,-182,2,-56,-182,34,-56,-182,2,-68,-182,2,-68,-182,34,-56,-182,34],
[14,"stahl",56,-198,2,68,-182,2,68,-198,2,56,-198,2,56,-182,2,68,-182,2,56,-198,34,68,-198,34,68,-182,34,56,-198,34,68,-182,34,56,-182,34,56,-198,2,56,-182,34,56,-182,2,56,-198,2,56,-198,34,56,-182,34,68,-198,2,68,-182,34,68,-198,34,68,-198,2,68,-182,2,68,-182,34,56,-198,2,68,-198,34,56,-198,34,56,-198,2,68,-198,2,68,-198,34,56,-182,2,68,-182,34,68,-182,2,56,-182,2,56,-182,34,68,-182,34],
[15,"uk_olive_d",-108,-130,0,-80,-90,0,-80,-130,0,-108,-130,0,-108,-90,0,-80,-90,0,-108,-130,30,-80,-130,30,-80,-90,30,-108,-130,30,-80,-90,30,-108,-90,30,-108,-130,0,-108,-90,30,-108,-90,0,-108,-130,0,-108,-130,30,-108,-90,30,-80,-130,0,-80,-90,30,-80,-130,30,-80,-130,0,-80,-90,0,-80,-90,30,-108,-130,0,-80,-130,30,-108,-130,30,-108,-130,0,-80,-130,0,-80,-130,30,-108,-90,0,-80,-90,30,-80,-90,0,-108,-90,0,-108,-90,30,-80,-90,30],
[16,"messing",5,-122,113,4,-96,117,4,-122,117,5,-122,113,5,-96,113,4,-96,117,0,-96,113,4,-96,117,5,-96,113,0,-122,113,5,-122,113,4,-122,117,4,-122,117,0,-96,118,0,-122,118,4,-122,117,4,-96,117,0,-96,118,0,-96,113,0,-96,118,4,-96,117,0,-122,113,4,-122,117,0,-122,118,0,-122,118,-4,-96,117,-4,-122,117,0,-122,118,0,-96,118,-4,-96,117,0,-96,113,-4,-96,117,0,-96,118,0,-122,113,0,-122,118,-4,-122,117,-4,-122,117,-5,-96,113,-5,-122,113,-4,-122,117,-4,-96,117,-5,-96,113,0,-96,113,-5,-96,113,-4,-96,117,0,-122,113,-4,-122,117,-5,-122,113,-5,-122,113,-4,-96,110,-4,-122,110,-5,-122,113,-5,-96,113,-4,-96,110,0,-96,113,-4,-96,110,-5,-96,113,0,-122,113,-5,-122,113,-4,-122,110,-4,-122,110,0,-96,108,0,-122,108,-4,-122,110,-4,-96,110,0,-96,108,0,-96,113,0,-96,108,-4,-96,110,0,-122,113,-4,-122,110,0,-122,108,0,-122,108,4,-96,110,4,-122,110,0,-122,108,0,-96,108,4,-96,110,0,-96,113,4,-96,110,0,-96,108,0,-122,113,0,-122,108,4,-122,110,4,-122,110,5,-96,113,5,-122,113,4,-122,110,4,-96,110,5,-96,113,0,-96,113,5,-96,113,4,-96,110,0,-122,113,4,-122,110,5,-122,113],
[17,"stiefel",-17,-50,0,-17,-20,0,-2,-20,0,-17,-50,0,-2,-20,0,-2,-50,0,-17,-50,11,-2,-50,11,-2,-20,11,-17,-50,11,-2,-20,11,-17,-20,11,-17,-50,0,-2,-50,0,-2,-50,11,-17,-50,0,-2,-50,11,-17,-50,11,-2,-20,0,-17,-20,0,-17,-20,11,-2,-20,0,-17,-20,11,-2,-20,11,-17,-50,0,-17,-50,11,-17,-20,11,-17,-50,0,-17,-20,11,-17,-20,0,-2,-50,0,-2,-20,0,-2,-20,11,-2,-50,0,-2,-20,11,-2,-50,11],
[18,"uniform_d",-2,-42,2,-4,-38,2,-4,-38,42,-2,-42,2,-4,-38,42,-2,-42,42,-10,-42,42,-2,-42,42,-4,-38,42,-10,-42,2,-4,-38,2,-2,-42,2,-4,-38,2,-8,-35,2,-8,-35,42,-4,-38,2,-8,-35,42,-4,-38,42,-10,-42,42,-4,-38,42,-8,-35,42,-10,-42,2,-8,-35,2,-4,-38,2,-8,-35,2,-12,-35,2,-12,-35,42,-8,-35,2,-12,-35,42,-8,-35,42,-10,-42,42,-8,-35,42,-12,-35,42,-10,-42,2,-12,-35,2,-8,-35,2,-12,-35,2,-16,-38,2,-16,-38,42,-12,-35,2,-16,-38,42,-12,-35,42,-10,-42,42,-12,-35,42,-16,-38,42,-10,-42,2,-16,-38,2,-12,-35,2,-16,-38,2,-17,-42,2,-17,-42,42,-16,-38,2,-17,-42,42,-16,-38,42,-10,-42,42,-16,-38,42,-17,-42,42,-10,-42,2,-17,-42,2,-16,-38,2,-17,-42,2,-16,-46,2,-16,-46,42,-17,-42,2,-16,-46,42,-17,-42,42,-10,-42,42,-17,-42,42,-16,-46,42,-10,-42,2,-16,-46,2,-17,-42,2,-16,-46,2,-12,-49,2,-12,-49,42,-16,-46,2,-12,-49,42,-16,-46,42,-10,-42,42,-16,-46,42,-12,-49,42,-10,-42,2,-12,-49,2,-16,-46,2,-12,-49,2,-8,-49,2,-8,-49,42,-12,-49,2,-8,-49,42,-12,-49,42,-10,-42,42,-12,-49,42,-8,-49,42,-10,-42,2,-8,-49,2,-12,-49,2,-8,-49,2,-4,-46,2,-4,-46,42,-8,-49,2,-4,-46,42,-8,-49,42,-10,-42,42,-8,-49,42,-4,-46,42,-10,-42,2,-4,-46,2,-8,-49,2,-4,-46,2,-2,-42,2,-2,-42,42,-4,-46,2,-2,-42,42,-4,-46,42,-10,-42,42,-4,-46,42,-2,-42,42,-10,-42,2,-2,-42,2,-4,-46,2],
[19,"uniform_d",-1,-42,31,-3,-37,31,-3,-37,73,-1,-42,31,-3,-37,73,-1,-42,73,-10,-42,73,-1,-42,73,-3,-37,73,-10,-42,31,-3,-37,31,-1,-42,31,-3,-37,31,-7,-34,31,-7,-34,73,-3,-37,31,-7,-34,73,-3,-37,73,-10,-42,73,-3,-37,73,-7,-34,73,-10,-42,31,-7,-34,31,-3,-37,31,-7,-34,31,-13,-34,31,-13,-34,73,-7,-34,31,-13,-34,73,-7,-34,73,-10,-42,73,-7,-34,73,-13,-34,73,-10,-42,31,-13,-34,31,-7,-34,31,-13,-34,31,-17,-37,31,-17,-37,73,-13,-34,31,-17,-37,73,-13,-34,73,-10,-42,73,-13,-34,73,-17,-37,73,-10,-42,31,-17,-37,31,-13,-34,31,-17,-37,31,-18,-42,31,-18,-42,73,-17,-37,31,-18,-42,73,-17,-37,73,-10,-42,73,-17,-37,73,-18,-42,73,-10,-42,31,-18,-42,31,-17,-37,31,-18,-42,31,-17,-47,31,-17,-47,73,-18,-42,31,-17,-47,73,-18,-42,73,-10,-42,73,-18,-42,73,-17,-47,73,-10,-42,31,-17,-47,31,-18,-42,31,-17,-47,31,-13,-50,31,-13,-50,73,-17,-47,31,-13,-50,73,-17,-47,73,-10,-42,73,-17,-47,73,-13,-50,73,-10,-42,31,-13,-50,31,-17,-47,31,-13,-50,31,-7,-50,31,-7,-50,73,-13,-50,31,-7,-50,73,-13,-50,73,-10,-42,73,-13,-50,73,-7,-50,73,-10,-42,31,-7,-50,31,-13,-50,31,-7,-50,31,-3,-47,31,-3,-47,73,-7,-50,31,-3,-47,73,-7,-50,73,-10,-42,73,-7,-50,73,-3,-47,73,-10,-42,31,-3,-47,31,-7,-50,31,-3,-47,31,-1,-42,31,-1,-42,73,-3,-47,31,-1,-42,73,-3,-47,73,-10,-42,73,-3,-47,73,-1,-42,73,-10,-42,31,-1,-42,31,-3,-47,31],
[20,"stiefel",3,-50,0,3,-20,0,18,-20,0,3,-50,0,18,-20,0,18,-50,0,3,-50,11,18,-50,11,18,-20,11,3,-50,11,18,-20,11,3,-20,11,3,-50,0,18,-50,0,18,-50,11,3,-50,0,18,-50,11,3,-50,11,18,-20,0,3,-20,0,3,-20,11,18,-20,0,3,-20,11,18,-20,11,3,-50,0,3,-50,11,3,-20,11,3,-50,0,3,-20,11,3,-20,0,18,-50,0,18,-20,0,18,-20,11,18,-50,0,18,-20,11,18,-50,11],
[21,"uniform_d",18,-42,2,16,-38,2,16,-38,42,18,-42,2,16,-38,42,18,-42,42,10,-42,42,18,-42,42,16,-38,42,10,-42,2,16,-38,2,18,-42,2,16,-38,2,12,-35,2,12,-35,42,16,-38,2,12,-35,42,16,-38,42,10,-42,42,16,-38,42,12,-35,42,10,-42,2,12,-35,2,16,-38,2,12,-35,2,8,-35,2,8,-35,42,12,-35,2,8,-35,42,12,-35,42,10,-42,42,12,-35,42,8,-35,42,10,-42,2,8,-35,2,12,-35,2,8,-35,2,4,-38,2,4,-38,42,8,-35,2,4,-38,42,8,-35,42,10,-42,42,8,-35,42,4,-38,42,10,-42,2,4,-38,2,8,-35,2,4,-38,2,3,-42,2,3,-42,42,4,-38,2,3,-42,42,4,-38,42,10,-42,42,4,-38,42,3,-42,42,10,-42,2,3,-42,2,4,-38,2,3,-42,2,4,-46,2,4,-46,42,3,-42,2,4,-46,42,3,-42,42,10,-42,42,3,-42,42,4,-46,42,10,-42,2,4,-46,2,3,-42,2,4,-46,2,8,-49,2,8,-49,42,4,-46,2,8,-49,42,4,-46,42,10,-42,42,4,-46,42,8,-49,42,10,-42,2,8,-49,2,4,-46,2,8,-49,2,12,-49,2,12,-49,42,8,-49,2,12,-49,42,8,-49,42,10,-42,42,8,-49,42,12,-49,42,10,-42,2,12,-49,2,8,-49,2,12,-49,2,16,-46,2,16,-46,42,12,-49,2,16,-46,42,12,-49,42,10,-42,42,12,-49,42,16,-46,42,10,-42,2,16,-46,2,12,-49,2,16,-46,2,18,-42,2,18,-42,42,16,-46,2,18,-42,42,16,-46,42,10,-42,42,16,-46,42,18,-42,42,10,-42,2,18,-42,2,16,-46,2],
[22,"uniform_d",19,-42,31,17,-37,31,17,-37,73,19,-42,31,17,-37,73,19,-42,73,10,-42,73,19,-42,73,17,-37,73,10,-42,31,17,-37,31,19,-42,31,17,-37,31,13,-34,31,13,-34,73,17,-37,31,13,-34,73,17,-37,73,10,-42,73,17,-37,73,13,-34,73,10,-42,31,13,-34,31,17,-37,31,13,-34,31,7,-34,31,7,-34,73,13,-34,31,7,-34,73,13,-34,73,10,-42,73,13,-34,73,7,-34,73,10,-42,31,7,-34,31,13,-34,31,7,-34,31,3,-37,31,3,-37,73,7,-34,31,3,-37,73,7,-34,73,10,-42,73,7,-34,73,3,-37,73,10,-42,31,3,-37,31,7,-34,31,3,-37,31,2,-42,31,2,-42,73,3,-37,31,2,-42,73,3,-37,73,10,-42,73,3,-37,73,2,-42,73,10,-42,31,2,-42,31,3,-37,31,2,-42,31,3,-47,31,3,-47,73,2,-42,31,3,-47,73,2,-42,73,10,-42,73,2,-42,73,3,-47,73,10,-42,31,3,-47,31,2,-42,31,3,-47,31,7,-50,31,7,-50,73,3,-47,31,7,-50,73,3,-47,73,10,-42,73,3,-47,73,7,-50,73,10,-42,31,7,-50,31,3,-47,31,7,-50,31,13,-50,31,13,-50,73,7,-50,31,13,-50,73,7,-50,73,10,-42,73,7,-50,73,13,-50,73,10,-42,31,13,-50,31,7,-50,31,13,-50,31,17,-47,31,17,-47,73,13,-50,31,17,-47,73,13,-50,73,10,-42,73,13,-50,73,17,-47,73,10,-42,31,17,-47,31,13,-50,31,17,-47,31,19,-42,31,19,-42,73,17,-47,31,19,-42,73,17,-47,73,10,-42,73,17,-47,73,19,-42,73,10,-42,31,19,-42,31,17,-47,31],
[23,"uniform_d",-21,-57,62,-21,-27,62,21,-27,62,-21,-57,62,21,-27,62,21,-57,62,-21,-57,94,21,-57,94,21,-27,94,-21,-57,94,21,-27,94,-21,-27,94,-21,-57,62,21,-57,62,21,-57,94,-21,-57,62,21,-57,94,-21,-57,94,21,-27,62,-21,-27,62,-21,-27,94,21,-27,62,-21,-27,94,21,-27,94,-21,-57,62,-21,-57,94,-21,-27,94,-21,-57,62,-21,-27,94,-21,-27,62,21,-57,62,21,-27,62,21,-27,94,21,-57,62,21,-27,94,21,-57,94],
[24,"uniform",-24,-57,85,-24,-27,85,24,-27,85,-24,-57,85,24,-27,85,24,-57,85,-24,-57,135,24,-57,135,24,-27,135,-24,-57,135,24,-27,135,-24,-27,135,-24,-57,85,24,-57,85,24,-57,135,-24,-57,85,24,-57,135,-24,-57,135,24,-27,85,-24,-27,85,-24,-27,135,24,-27,85,-24,-27,135,24,-27,135,-24,-57,85,-24,-57,135,-24,-27,135,-24,-57,85,-24,-27,135,-24,-27,85,24,-57,85,24,-27,85,24,-27,135,24,-57,85,24,-27,135,24,-57,135],
[25,"stiefel",-26,-58,87,-26,-25,87,26,-25,87,-26,-58,87,26,-25,87,26,-58,87,-26,-58,94,26,-58,94,26,-25,94,-26,-58,94,26,-25,94,-26,-25,94,-26,-58,87,26,-58,87,26,-58,94,-26,-58,87,26,-58,94,-26,-58,94,26,-25,87,-26,-25,87,-26,-25,94,26,-25,87,-26,-25,94,26,-25,94,-26,-58,87,-26,-58,94,-26,-25,94,-26,-58,87,-26,-25,94,-26,-25,87,26,-58,87,26,-25,87,26,-25,94,26,-58,87,26,-25,94,26,-58,94],
[26,"stiefel",-20,-28,86,-20,-23,86,-10,-23,86,-20,-28,86,-10,-23,86,-10,-28,86,-20,-28,95,-10,-28,95,-10,-23,95,-20,-28,95,-10,-23,95,-20,-23,95,-20,-28,86,-10,-28,86,-10,-28,95,-20,-28,86,-10,-28,95,-20,-28,95,-10,-23,86,-20,-23,86,-20,-23,95,-10,-23,86,-20,-23,95,-10,-23,95,-20,-28,86,-20,-28,95,-20,-23,95,-20,-28,86,-20,-23,95,-20,-23,86,-10,-28,86,-10,-23,86,-10,-23,95,-10,-28,86,-10,-23,95,-10,-28,95],
[27,"stiefel",-5,-28,86,-5,-23,86,5,-23,86,-5,-28,86,5,-23,86,5,-28,86,-5,-28,95,5,-28,95,5,-23,95,-5,-28,95,5,-23,95,-5,-23,95,-5,-28,86,5,-28,86,5,-28,95,-5,-28,86,5,-28,95,-5,-28,95,5,-23,86,-5,-23,86,-5,-23,95,5,-23,86,-5,-23,95,5,-23,95,-5,-28,86,-5,-28,95,-5,-23,95,-5,-28,86,-5,-23,95,-5,-23,86,5,-28,86,5,-23,86,5,-23,95,5,-28,86,5,-23,95,5,-28,95],
[28,"stiefel",10,-28,86,10,-23,86,20,-23,86,10,-28,86,20,-23,86,20,-28,86,10,-28,95,20,-28,95,20,-23,95,10,-28,95,20,-23,95,10,-23,95,10,-28,86,20,-28,86,20,-28,95,10,-28,86,20,-28,95,10,-28,95,20,-23,86,10,-23,86,10,-23,95,20,-23,86,10,-23,95,20,-23,95,10,-28,86,10,-28,95,10,-23,95,10,-28,86,10,-23,95,10,-23,86,20,-28,86,20,-23,86,20,-23,95,20,-28,86,20,-23,95,20,-28,95],
[29,"uniform_d",-19,-28,120,-19,-25,120,-7,-25,120,-19,-28,120,-7,-25,120,-7,-28,120,-19,-28,129,-7,-28,129,-7,-25,129,-19,-28,129,-7,-25,129,-19,-25,129,-19,-28,120,-7,-28,120,-7,-28,129,-19,-28,120,-7,-28,129,-19,-28,129,-7,-25,120,-19,-25,120,-19,-25,129,-7,-25,120,-19,-25,129,-7,-25,129,-19,-28,120,-19,-28,129,-19,-25,129,-19,-28,120,-19,-25,129,-19,-25,120,-7,-28,120,-7,-25,120,-7,-25,129,-7,-28,120,-7,-25,129,-7,-28,129],
[30,"uniform_d",7,-28,120,7,-25,120,19,-25,120,7,-28,120,19,-25,120,19,-28,120,7,-28,129,19,-28,129,19,-25,129,7,-28,129,19,-25,129,7,-25,129,7,-28,120,19,-28,120,19,-28,129,7,-28,120,19,-28,129,7,-28,129,19,-25,120,7,-25,120,7,-25,129,19,-25,120,7,-25,129,19,-25,129,7,-28,120,7,-28,129,7,-25,129,7,-28,120,7,-25,129,7,-25,120,19,-28,120,19,-25,120,19,-25,129,19,-28,120,19,-25,129,19,-28,129],
[31,"messing",-19,-28,130,-19,-25,130,-15,-25,130,-19,-28,130,-15,-25,130,-15,-28,130,-19,-28,134,-15,-28,134,-15,-25,134,-19,-28,134,-15,-25,134,-19,-25,134,-19,-28,130,-15,-28,130,-15,-28,134,-19,-28,130,-15,-28,134,-19,-28,134,-15,-25,130,-19,-25,130,-19,-25,134,-15,-25,130,-19,-25,134,-15,-25,134,-19,-28,130,-19,-28,134,-19,-25,134,-19,-28,130,-19,-25,134,-19,-25,130,-15,-28,130,-15,-25,130,-15,-25,134,-15,-28,130,-15,-25,134,-15,-28,134],
[32,"uniform_d",18,-37,128,19,-42,128,17,-42,140,18,-37,128,17,-42,140,16,-37,140,16,-37,140,17,-42,140,16,-42,143,16,-37,140,16,-42,143,15,-37,143,15,-32,128,18,-37,128,16,-37,140,15,-32,128,16,-37,140,14,-33,140,14,-33,140,16,-37,140,15,-37,143,14,-33,140,15,-37,143,13,-33,143,11,-28,128,15,-32,128,14,-33,140,11,-28,128,14,-33,140,10,-29,140,10,-29,140,14,-33,140,13,-33,143,10,-29,140,13,-33,143,10,-30,143,6,-26,128,11,-28,128,10,-29,140,6,-26,128,10,-29,140,5,-27,140,5,-27,140,10,-29,140,10,-30,143,5,-27,140,10,-30,143,5,-28,143,0,-25,128,6,-26,128,5,-27,140,0,-25,128,5,-27,140,0,-26,140,0,-26,140,5,-27,140,5,-28,143,0,-26,140,5,-28,143,0,-27,143,-6,-26,128,0,-25,128,0,-26,140,-6,-26,128,0,-26,140,-5,-27,140,-5,-27,140,0,-26,140,0,-27,143,-5,-27,140,0,-27,143,-5,-28,143,-11,-28,128,-6,-26,128,-5,-27,140,-11,-28,128,-5,-27,140,-10,-29,140,-10,-29,140,-5,-27,140,-5,-28,143,-10,-29,140,-5,-28,143,-9,-30,143,-15,-32,128,-11,-28,128,-10,-29,140,-15,-32,128,-10,-29,140,-14,-33,140,-14,-33,140,-10,-29,140,-9,-30,143,-14,-33,140,-9,-30,143,-13,-33,143,-18,-37,128,-15,-32,128,-14,-33,140,-18,-37,128,-14,-33,140,-16,-37,140,-16,-37,140,-14,-33,140,-13,-33,143,-16,-37,140,-13,-33,143,-15,-37,143,-18,-42,128,-18,-37,128,-16,-37,140,-18,-42,128,-16,-37,140,-17,-42,140,-17,-42,140,-16,-37,140,-15,-37,143,-17,-42,140,-15,-37,143,-16,-42,143,-18,-47,128,-18,-42,128,-17,-42,140,-18,-47,128,-17,-42,140,-16,-47,140,-16,-47,140,-17,-42,140,-16,-42,143,-16,-47,140,-16,-42,143,-15,-47,143,-15,-52,128,-18,-47,128,-16,-47,140,-15,-52,128,-16,-47,140,-14,-51,140,-14,-51,140,-16,-47,140,-15,-47,143,-14,-51,140,-15,-47,143,-13,-51,143],
[33,"torni",-16,-73,94,-16,-55,94,16,-55,94,-16,-73,94,16,-55,94,16,-73,94,-16,-73,131,16,-73,131,16,-55,131,-16,-73,131,16,-55,131,-16,-55,131,-16,-73,94,16,-73,94,16,-73,131,-16,-73,94,16,-73,131,-16,-73,131,16,-55,94,-16,-55,94,-16,-55,131,16,-55,94,-16,-55,131,16,-55,131,-16,-73,94,-16,-73,131,-16,-55,131,-16,-73,94,-16,-55,131,-16,-55,94,16,-73,94,16,-55,94,16,-55,131,16,-73,94,16,-55,131,16,-73,131],
[34,"torni",9,-50,135,7,-50,139,7,-78,139,9,-50,135,7,-78,139,9,-78,135,0,-78,135,9,-78,135,7,-78,139,0,-50,135,7,-50,139,9,-50,135,7,-50,139,3,-50,141,3,-78,141,7,-50,139,3,-78,141,7,-78,139,0,-78,135,7,-78,139,3,-78,141,0,-50,135,3,-50,141,7,-50,139,3,-50,141,-3,-50,141,-3,-78,141,3,-50,141,-3,-78,141,3,-78,141,0,-78,135,3,-78,141,-3,-78,141,0,-50,135,-3,-50,141,3,-50,141,-3,-50,141,-7,-50,139,-7,-78,139,-3,-50,141,-7,-78,139,-3,-78,141,0,-78,135,-3,-78,141,-7,-78,139,0,-50,135,-7,-50,139,-3,-50,141,-7,-50,139,-9,-50,135,-9,-78,135,-7,-50,139,-9,-78,135,-7,-78,139,0,-78,135,-7,-78,139,-9,-78,135,0,-50,135,-9,-50,135,-7,-50,139,-9,-50,135,-7,-50,131,-7,-78,131,-9,-50,135,-7,-78,131,-9,-78,135,0,-78,135,-9,-78,135,-7,-78,131,0,-50,135,-7,-50,131,-9,-50,135,-7,-50,131,-3,-50,128,-3,-78,128,-7,-50,131,-3,-78,128,-7,-78,131,0,-78,135,-7,-78,131,-3,-78,128,0,-50,135,-3,-50,128,-7,-50,131,-3,-50,128,3,-50,128,3,-78,128,-3,-50,128,3,-78,128,-3,-78,128,0,-78,135,-3,-78,128,3,-78,128,0,-50,135,3,-50,128,-3,-50,128,3,-50,128,7,-50,131,7,-78,131,3,-50,128,7,-78,131,3,-78,128,0,-78,135,3,-78,128,7,-78,131,0,-50,135,7,-50,131,3,-50,128,7,-50,131,9,-50,135,9,-78,135,7,-50,131,9,-78,135,7,-78,131,0,-78,135,7,-78,131,9,-78,135,0,-50,135,9,-50,135,7,-50,131],
[35,"uniform_d",-35,-45,142,-17,-33,142,-17,-45,142,-35,-45,142,-35,-33,142,-17,-33,142,-35,-45,145,-17,-45,145,-17,-33,145,-35,-45,145,-17,-33,145,-35,-33,145,-35,-45,142,-17,-45,142,-17,-45,145,-35,-45,142,-17,-45,145,-35,-45,145,-17,-33,142,-35,-33,145,-17,-33,145,-17,-33,142,-17,-33,145,-17,-45,145,-35,-45,142,-35,-45,145,-35,-33,145,-35,-45,142,-35,-33,145,-35,-33,142,-17,-45,142,-17,-33,142,-17,-33,145,-17,-45,142,-17,-33,145,-17,-45,145],
[36,"uniform_d",17,-45,142,35,-33,142,35,-45,142,17,-45,142,17,-33,142,35,-33,142,17,-45,145,35,-45,145,35,-33,145,17,-45,145,35,-33,145,17,-33,145,17,-45,142,35,-45,142,35,-45,145,17,-45,142,35,-45,145,17,-45,145,35,-33,142,17,-33,145,35,-33,145,35,-33,142,35,-33,145,35,-45,145,17,-45,142,17,-45,145,17,-33,145,17,-45,142,17,-33,145,17,-33,142,35,-45,142,35,-33,142,35,-33,145,35,-45,142,35,-33,145,35,-45,145],
[37,"uniform",-27,-45,140,-30,-44,141,-37,-44,114,-27,-45,140,-37,-44,114,-34,-45,113,-34,-39,113,-34,-45,113,-37,-44,114,-27,-39,140,-30,-44,141,-27,-45,140,-30,-44,141,-32,-41,141,-39,-41,115,-30,-44,141,-39,-41,115,-37,-44,114,-34,-39,113,-37,-44,114,-39,-41,115,-27,-39,140,-32,-41,141,-30,-44,141,-32,-41,141,-32,-37,141,-39,-37,115,-32,-41,141,-39,-37,115,-39,-41,115,-34,-39,113,-39,-41,115,-39,-37,115,-27,-39,140,-32,-37,141,-32,-41,141,-32,-37,141,-30,-34,141,-37,-34,114,-32,-37,141,-37,-34,114,-39,-37,115,-34,-39,113,-39,-37,115,-37,-34,114,-27,-39,140,-30,-34,141,-32,-37,141,-30,-34,141,-27,-33,140,-34,-33,113,-30,-34,141,-34,-33,113,-37,-34,114,-34,-39,113,-37,-34,114,-34,-33,113,-27,-39,140,-27,-33,140,-30,-34,141,-27,-33,140,-24,-34,139,-23,-34,112,-27,-33,140,-23,-34,112,-34,-33,113,-34,-39,113,-34,-33,113,-23,-34,112,-27,-39,140,-24,-34,139,-27,-33,140,-24,-34,139,-21,-37,139,-23,-37,112,-24,-34,139,-23,-37,112,-23,-34,112,-34,-39,113,-23,-34,112,-23,-37,112,-27,-39,140,-21,-37,139,-24,-34,139,-21,-37,139,-21,-41,139,-23,-41,112,-21,-37,139,-23,-41,112,-23,-37,112,-34,-39,113,-23,-37,112,-23,-41,112,-27,-39,140,-21,-41,139,-21,-37,139,-21,-41,139,-24,-44,139,-23,-44,112,-21,-41,139,-23,-44,112,-23,-41,112,-34,-39,113,-23,-41,112,-23,-44,112,-27,-39,140,-24,-44,139,-21,-41,139,-24,-44,139,-27,-45,140,-34,-45,113,-24,-44,139,-34,-45,113,-23,-44,112,-34,-39,113,-23,-44,112,-34,-45,113,-27,-39,140,-27,-45,140,-24,-44,139],
[38,"uniform",-34,-37,108,-37,-36,110,-25,-20,116,-34,-37,108,-25,-20,116,-22,-21,114,-22,-23,119,-22,-21,114,-25,-20,116,-34,-39,113,-37,-36,110,-34,-37,108,-37,-36,110,-38,-36,113,-26,-19,119,-37,-36,110,-26,-19,119,-25,-20,116,-22,-23,119,-25,-20,116,-26,-19,119,-34,-39,113,-38,-36,113,-37,-36,110,-38,-36,113,-38,-37,116,-26,-21,122,-38,-36,113,-26,-21,122,-26,-19,119,-22,-23,119,-26,-19,119,-26,-21,122,-34,-39,113,-38,-37,116,-38,-36,113,-38,-37,116,-37,-39,118,-25,-23,124,-38,-37,116,-25,-23,124,-26,-21,122,-22,-23,119,-26,-21,122,-25,-23,124,-34,-39,113,-37,-39,118,-38,-37,116,-37,-39,118,-34,-41,118,-22,-25,124,-37,-39,118,-22,-25,124,-25,-23,124,-22,-23,119,-25,-23,124,-22,-25,124,-34,-39,113,-34,-41,118,-37,-39,118,-34,-41,118,-23,-42,117,-19,-26,123,-34,-41,118,-19,-26,123,-22,-25,124,-22,-23,119,-22,-25,124,-19,-26,123,-34,-39,113,-23,-42,117,-34,-41,118,-23,-42,117,-23,-42,114,-18,-26,120,-23,-42,117,-18,-26,120,-19,-26,123,-22,-23,119,-19,-26,123,-18,-26,120,-34,-39,113,-23,-42,114,-23,-42,117,-23,-42,114,-23,-41,110,-18,-25,116,-23,-42,114,-18,-25,116,-18,-26,120,-22,-23,119,-18,-26,120,-18,-25,116,-34,-39,113,-23,-41,110,-23,-42,114,-23,-41,110,-23,-39,108,-19,-23,114,-23,-41,110,-19,-23,114,-18,-25,116,-22,-23,119,-18,-25,116,-19,-23,114,-34,-39,113,-23,-39,108,-23,-41,110,-23,-39,108,-34,-37,108,-22,-21,114,-23,-39,108,-22,-21,114,-19,-23,114,-22,-23,119,-19,-23,114,-22,-21,114,-34,-39,113,-34,-37,108,-23,-39,108],
[39,"haut",-21,-22,109,-18,-19,109,-17,-22,110,-21,-22,109,-21,-18,109,-18,-19,109,-21,-22,109,-24,-19,109,-21,-18,109,-21,-22,109,-25,-22,110,-24,-19,109,-21,-22,109,-24,-25,111,-25,-22,110,-21,-22,109,-21,-26,111,-24,-25,111,-21,-22,109,-18,-25,111,-21,-26,111,-21,-22,109,-17,-22,110,-18,-25,111,-17,-22,110,-18,-19,109,-15,-16,111,-17,-22,110,-15,-16,111,-13,-22,112,-18,-19,109,-21,-18,109,-21,-14,110,-18,-19,109,-21,-14,110,-15,-16,111,-21,-18,109,-24,-19,109,-27,-16,111,-21,-18,109,-27,-16,111,-21,-14,110,-24,-19,109,-25,-22,110,-29,-22,112,-24,-19,109,-29,-22,112,-27,-16,111,-25,-22,110,-24,-25,111,-27,-27,114,-25,-22,110,-27,-27,114,-29,-22,112,-24,-25,111,-21,-26,111,-21,-29,114,-24,-25,111,-21,-29,114,-27,-27,114,-21,-26,111,-18,-25,111,-15,-27,114,-21,-26,111,-15,-27,114,-21,-29,114,-18,-25,111,-17,-22,110,-13,-22,112,-18,-25,111,-13,-22,112,-15,-27,114,-13,-22,112,-15,-16,111,-14,-14,114,-13,-22,112,-14,-14,114,-11,-21,116,-15,-16,111,-21,-14,110,-21,-11,113,-15,-16,111,-21,-11,113,-14,-14,114,-21,-14,110,-27,-16,111,-28,-14,114,-21,-14,110,-28,-14,114,-21,-11,113,-27,-16,111,-29,-22,112,-31,-21,116,-27,-16,111,-31,-21,116,-28,-14,114,-29,-22,112,-27,-27,114,-28,-28,118,-29,-22,112,-28,-28,118,-31,-21,116,-27,-27,114,-21,-29,114,-21,-31,119,-27,-27,114,-21,-31,119,-28,-28,118,-21,-29,114,-15,-27,114,-14,-28,118,-21,-29,114,-14,-28,118,-21,-31,119,-15,-27,114,-13,-22,112,-11,-21,116,-15,-27,114,-11,-21,116,-14,-28,118,-11,-21,116,-14,-14,114,-13,-12,118,-11,-21,116,-13,-12,118,-10,-20,120,-14,-14,114,-21,-11,113,-21,-9,117,-14,-14,114,-21,-9,117,-13,-12,118,-21,-11,113,-28,-14,114,-29,-12,118,-21,-11,113,-29,-12,118,-21,-9,117,-28,-14,114,-31,-21,116,-32,-20,120,-28,-14,114,-32,-20,120,-29,-12,118,-31,-21,116,-28,-28,118,-29,-27,122,-31,-21,116,-29,-27,122,-32,-20,120,-28,-28,118,-21,-31,119,-21,-30,123,-28,-28,118,-21,-30,123,-29,-27,122,-21,-31,119,-14,-28,118,-13,-27,122,-21,-31,119,-13,-27,122,-21,-30,123,-14,-28,118,-11,-21,116,-10,-20,120,-14,-28,118,-10,-20,120,-13,-27,122,-10,-20,120,-13,-12,118,-14,-14,114,-13,-12,118,-21,-9,117,-21,-11,113,-21,-9,117,-29,-12,118,-28,-14,114,-29,-12,118,-32,-20,120,-31,-21,116,-32,-20,120,-29,-27,122,-28,-28,118,-29,-27,122,-21,-30,123,-21,-31,119,-21,-30,123,-13,-27,122,-14,-28,118,-13,-27,122,-10,-20,120,-11,-21,116,-21,-20,120,-29,-27,122,-21,-30,123,-21,-20,120,-21,-30,123,-13,-27,122,-21,-20,120,-13,-27,122,-10,-20,120,-21,-20,120,-10,-20,120,-13,-12,118,-21,-20,120,-13,-12,118,-21,-9,117,-21,-20,120,-21,-9,117,-29,-12,118,-21,-20,120,-29,-12,118,-32,-20,120,-21,-20,120,-32,-20,120,-29,-27,122],
[40,"uniform",27,-45,140,24,-44,139,23,-44,112,27,-45,140,23,-44,112,34,-45,113,34,-39,113,34,-45,113,23,-44,112,27,-39,140,24,-44,139,27,-45,140,24,-44,139,22,-41,139,23,-41,112,24,-44,139,23,-41,112,23,-44,112,34,-39,113,23,-44,112,23,-41,112,27,-39,140,22,-41,139,24,-44,139,22,-41,139,22,-37,139,23,-37,112,22,-41,139,23,-37,112,23,-41,112,34,-39,113,23,-41,112,23,-37,112,27,-39,140,22,-37,139,22,-41,139,22,-37,139,24,-34,139,23,-34,112,22,-37,139,23,-34,112,23,-37,112,34,-39,113,23,-37,112,23,-34,112,27,-39,140,24,-34,139,22,-37,139,24,-34,139,27,-33,140,34,-33,113,24,-34,139,34,-33,113,23,-34,112,34,-39,113,23,-34,112,34,-33,113,27,-39,140,27,-33,140,24,-34,139,27,-33,140,30,-34,141,37,-34,114,27,-33,140,37,-34,114,34,-33,113,34,-39,113,34,-33,113,37,-34,114,27,-39,140,30,-34,141,27,-33,140,30,-34,141,33,-37,141,40,-37,115,30,-34,141,40,-37,115,37,-34,114,34,-39,113,37,-34,114,40,-37,115,27,-39,140,33,-37,141,30,-34,141,33,-37,141,33,-41,141,40,-41,115,33,-37,141,40,-41,115,40,-37,115,34,-39,113,40,-37,115,40,-41,115,27,-39,140,33,-41,141,33,-37,141,33,-41,141,30,-44,141,37,-44,114,33,-41,141,37,-44,114,40,-41,115,34,-39,113,40,-41,115,37,-44,114,27,-39,140,30,-44,141,33,-41,141,30,-44,141,27,-45,140,34,-45,113,30,-44,141,34,-45,113,37,-44,114,34,-39,113,37,-44,114,34,-45,113,27,-39,140,27,-45,140,30,-44,141],
[41,"uniform",34,-37,108,23,-39,108,19,-23,114,34,-37,108,19,-23,114,22,-21,114,22,-23,119,22,-21,114,19,-23,114,34,-39,113,23,-39,108,34,-37,108,23,-39,108,23,-41,110,18,-25,116,23,-39,108,18,-25,116,19,-23,114,22,-23,119,19,-23,114,18,-25,116,34,-39,113,23,-41,110,23,-39,108,23,-41,110,23,-42,114,18,-26,120,23,-41,110,18,-26,120,18,-25,116,22,-23,119,18,-25,116,18,-26,120,34,-39,113,23,-42,114,23,-41,110,23,-42,114,23,-42,117,19,-26,123,23,-42,114,19,-26,123,18,-26,120,22,-23,119,18,-26,120,19,-26,123,34,-39,113,23,-42,117,23,-42,114,23,-42,117,34,-41,118,22,-25,124,23,-42,117,22,-25,124,19,-26,123,22,-23,119,19,-26,123,22,-25,124,34,-39,113,34,-41,118,23,-42,117,34,-41,118,37,-39,118,25,-23,124,34,-41,118,25,-23,124,22,-25,124,22,-23,119,22,-25,124,25,-23,124,34,-39,113,37,-39,118,34,-41,118,37,-39,118,38,-37,116,26,-21,122,37,-39,118,26,-21,122,25,-23,124,22,-23,119,25,-23,124,26,-21,122,34,-39,113,38,-37,116,37,-39,118,38,-37,116,38,-36,113,26,-19,119,38,-37,116,26,-19,119,26,-21,122,22,-23,119,26,-21,122,26,-19,119,34,-39,113,38,-36,113,38,-37,116,38,-36,113,37,-36,110,25,-20,116,38,-36,113,25,-20,116,26,-19,119,22,-23,119,26,-19,119,25,-20,116,34,-39,113,37,-36,110,38,-36,113,37,-36,110,34,-37,108,22,-21,114,37,-36,110,22,-21,114,25,-20,116,22,-23,119,25,-20,116,22,-21,114,34,-39,113,34,-37,108,37,-36,110],
[42,"haut",21,-22,109,24,-19,109,25,-22,110,21,-22,109,21,-18,109,24,-19,109,21,-22,109,18,-19,109,21,-18,109,21,-22,109,17,-22,110,18,-19,109,21,-22,109,18,-25,111,17,-22,110,21,-22,109,21,-26,111,18,-25,111,21,-22,109,24,-25,111,21,-26,111,21,-22,109,25,-22,110,24,-25,111,25,-22,110,24,-19,109,27,-16,111,25,-22,110,27,-16,111,29,-22,112,24,-19,109,21,-18,109,21,-14,110,24,-19,109,21,-14,110,27,-16,111,21,-18,109,18,-19,109,15,-16,111,21,-18,109,15,-16,111,21,-14,110,18,-19,109,17,-22,110,13,-22,112,18,-19,109,13,-22,112,15,-16,111,17,-22,110,18,-25,111,15,-27,114,17,-22,110,15,-27,114,13,-22,112,18,-25,111,21,-26,111,21,-29,114,18,-25,111,21,-29,114,15,-27,114,21,-26,111,24,-25,111,27,-27,114,21,-26,111,27,-27,114,21,-29,114,24,-25,111,25,-22,110,29,-22,112,24,-25,111,29,-22,112,27,-27,114,29,-22,112,27,-16,111,28,-14,114,29,-22,112,28,-14,114,31,-21,116,27,-16,111,21,-14,110,21,-11,113,27,-16,111,21,-11,113,28,-14,114,21,-14,110,15,-16,111,14,-14,114,21,-14,110,14,-14,114,21,-11,113,15,-16,111,13,-22,112,11,-21,116,15,-16,111,11,-21,116,14,-14,114,13,-22,112,15,-27,114,14,-28,118,13,-22,112,14,-28,118,11,-21,116,15,-27,114,21,-29,114,21,-31,119,15,-27,114,21,-31,119,14,-28,118,21,-29,114,27,-27,114,28,-28,118,21,-29,114,28,-28,118,21,-31,119,27,-27,114,29,-22,112,31,-21,116,27,-27,114,31,-21,116,28,-28,118,31,-21,116,28,-14,114,29,-12,118,31,-21,116,29,-12,118,32,-20,120,28,-14,114,21,-11,113,21,-9,117,28,-14,114,21,-9,117,29,-12,118,21,-11,113,14,-14,114,13,-12,118,21,-11,113,13,-12,118,21,-9,117,14,-14,114,11,-21,116,10,-20,120,14,-14,114,10,-20,120,13,-12,118,11,-21,116,14,-28,118,13,-27,122,11,-21,116,13,-27,122,10,-20,120,14,-28,118,21,-31,119,21,-30,123,14,-28,118,21,-30,123,13,-27,122,21,-31,119,28,-28,118,29,-27,122,21,-31,119,29,-27,122,21,-30,123,28,-28,118,31,-21,116,32,-20,120,28,-28,118,32,-20,120,29,-27,122,32,-20,120,29,-12,118,28,-14,114,29,-12,118,21,-9,117,21,-11,113,21,-9,117,13,-12,118,14,-14,114,13,-12,118,10,-20,120,11,-21,116,10,-20,120,13,-27,122,14,-28,118,13,-27,122,21,-30,123,21,-31,119,21,-30,123,29,-27,122,28,-28,118,29,-27,122,32,-20,120,31,-21,116,21,-20,120,13,-27,122,21,-30,123,21,-20,120,21,-30,123,29,-27,122,21,-20,120,29,-27,122,32,-20,120,21,-20,120,32,-20,120,29,-12,118,21,-20,120,29,-12,118,21,-9,117,21,-20,120,21,-9,117,13,-12,118,21,-20,120,13,-12,118,10,-20,120,21,-20,120,10,-20,120,13,-27,122],
[43,"haut",14,-43,130,13,-40,130,11,-41,142,14,-43,130,11,-41,142,12,-42,142,13,-40,130,11,-38,130,9,-39,142,13,-40,130,9,-39,142,11,-41,142,11,-38,130,8,-36,130,7,-38,142,11,-38,130,7,-38,142,9,-39,142,8,-36,130,4,-35,130,4,-38,142,8,-36,130,4,-38,142,7,-38,142,4,-35,130,0,-34,130,0,-38,142,4,-35,130,0,-38,142,4,-38,142,0,-34,130,-4,-35,130,-4,-38,142,0,-34,130,-4,-38,142,0,-38,142,-4,-35,130,-8,-36,130,-7,-38,142,-4,-35,130,-7,-38,142,-4,-38,142,-8,-36,130,-11,-38,130,-9,-39,142,-8,-36,130,-9,-39,142,-7,-38,142,-11,-38,130,-13,-40,130,-11,-41,142,-11,-38,130,-11,-41,142,-9,-39,142,-13,-40,130,-14,-43,130,-11,-42,142,-13,-40,130,-11,-42,142,-11,-41,142,-14,-43,130,-13,-47,130,-11,-46,142,-14,-43,130,-11,-46,142,-11,-42,142,-13,-47,130,-11,-51,130,-9,-50,142,-13,-47,130,-9,-50,142,-11,-46,142,-11,-51,130,-8,-54,130,-7,-53,142,-11,-51,130,-7,-53,142,-9,-50,142,-8,-54,130,-4,-56,130,-4,-55,142,-8,-54,130,-4,-55,142,-7,-53,142,-4,-56,130,0,-57,130,0,-56,142,-4,-56,130,0,-56,142,-4,-55,142,0,-57,130,4,-56,130,4,-55,142,0,-57,130,4,-55,142,0,-56,142,4,-56,130,8,-54,130,7,-53,142,4,-56,130,7,-53,142,4,-55,142,8,-54,130,11,-51,130,9,-50,142,8,-54,130,9,-50,142,7,-53,142,11,-51,130,13,-47,130,11,-46,142,11,-51,130,11,-46,142,9,-50,142,13,-47,130,14,-43,130,12,-42,142,13,-47,130,12,-42,142,11,-46,142,12,-42,142,11,-41,142,9,-41,151,12,-42,142,9,-41,151,9,-42,151,11,-41,142,9,-39,142,7,-40,151,11,-41,142,7,-40,151,9,-41,151,9,-39,142,7,-38,142,5,-40,151,9,-39,142,5,-40,151,7,-40,151,7,-38,142,4,-38,142,3,-39,151,7,-38,142,3,-39,151,5,-40,151,4,-38,142,0,-38,142,0,-39,151,4,-38,142,0,-39,151,3,-39,151,0,-38,142,-4,-38,142,-3,-39,151,0,-38,142,-3,-39,151,0,-39,151,-4,-38,142,-7,-38,142,-5,-40,151,-4,-38,142,-5,-40,151,-3,-39,151,-7,-38,142,-9,-39,142,-7,-40,151,-7,-38,142,-7,-40,151,-5,-40,151,-9,-39,142,-11,-41,142,-9,-41,151,-9,-39,142,-9,-41,151,-7,-40,151,-11,-41,142,-11,-42,142,-9,-42,151,-11,-41,142,-9,-42,151,-9,-41,151,-11,-42,142,-11,-46,142,-9,-46,151,-11,-42,142,-9,-46,151,-9,-42,151,-11,-46,142,-9,-50,142,-7,-50,151,-11,-46,142,-7,-50,151,-9,-46,151,-9,-50,142,-7,-53,142,-5,-52,151,-9,-50,142,-5,-52,151,-7,-50,151,-7,-53,142,-4,-55,142,-3,-54,151,-7,-53,142,-3,-54,151,-5,-52,151,-4,-55,142,0,-56,142,0,-55,151,-4,-55,142,0,-55,151,-3,-54,151,0,-56,142,4,-55,142,3,-54,151,0,-56,142,3,-54,151,0,-55,151,4,-55,142,7,-53,142,5,-52,151,4,-55,142,5,-52,151,3,-54,151,7,-53,142,9,-50,142,7,-50,151,7,-53,142,7,-50,151,5,-52,151,9,-50,142,11,-46,142,9,-46,151,9,-50,142,9,-46,151,7,-50,151,11,-46,142,12,-42,142,9,-42,151,11,-46,142,9,-42,151,9,-46,151,9,-42,151,9,-41,151,8,-40,162,9,-42,151,8,-40,162,9,-42,162,9,-41,151,7,-40,151,7,-37,162,9,-41,151,7,-37,162,8,-40,162,7,-40,151,5,-40,151,5,-36,162,7,-40,151,5,-36,162,7,-37,162,5,-40,151,3,-39,151,3,-34,162,5,-40,151,3,-34,162,5,-36,162,3,-39,151,0,-39,151,0,-34,162,3,-39,151,0,-34,162,3,-34,162,0,-39,151,-3,-39,151,-3,-34,162,0,-39,151,-3,-34,162,0,-34,162,-3,-39,151,-5,-40,151,-5,-36,162,-3,-39,151,-5,-36,162,-3,-34,162,-5,-40,151,-7,-40,151,-7,-37,162,-5,-40,151,-7,-37,162,-5,-36,162,-7,-40,151,-9,-41,151,-8,-40,162,-7,-40,151,-8,-40,162,-7,-37,162,-9,-41,151,-9,-42,151,-8,-42,162,-9,-41,151,-8,-42,162,-8,-40,162,-9,-42,151,-9,-46,151,-8,-46,162,-9,-42,151,-8,-46,162,-8,-42,162,-9,-46,151,-7,-50,151,-7,-50,162,-9,-46,151,-7,-50,162,-8,-46,162,-7,-50,151,-5,-52,151,-5,-52,162,-7,-50,151,-5,-52,162,-7,-50,162,-5,-52,151,-3,-54,151,-3,-54,162,-5,-52,151,-3,-54,162,-5,-52,162,-3,-54,151,0,-55,151,0,-55,162,-3,-54,151,0,-55,162,-3,-54,162,0,-55,151,3,-54,151,3,-54,162,0,-55,151,3,-54,162,0,-55,162,3,-54,151,5,-52,151,5,-52,162,3,-54,151,5,-52,162,3,-54,162,5,-52,151,7,-50,151,7,-50,162,5,-52,151,7,-50,162,5,-52,162,7,-50,151,9,-46,151,8,-46,162,7,-50,151,8,-46,162,7,-50,162,9,-46,151,9,-42,151,9,-42,162,9,-46,151,9,-42,162,8,-46,162],
[44,"haut",0,-41,151,4,-39,152,5,-41,152,0,-41,151,2,-37,152,4,-39,152,0,-41,151,0,-36,152,2,-37,152,0,-41,151,-2,-37,152,0,-36,152,0,-41,151,-4,-39,152,-2,-37,152,0,-41,151,-4,-41,152,-4,-39,152,0,-41,151,-4,-43,152,-4,-41,152,0,-41,151,-2,-45,152,-4,-43,152,0,-41,151,0,-46,152,-2,-45,152,0,-41,151,2,-45,152,0,-46,152,0,-41,151,4,-43,152,2,-45,152,0,-41,151,5,-41,152,4,-43,152,5,-41,152,4,-39,152,8,-36,155,5,-41,152,8,-36,155,9,-41,155,4,-39,152,2,-37,152,4,-33,155,4,-39,152,4,-33,155,8,-36,155,2,-37,152,0,-36,152,0,-32,155,2,-37,152,0,-32,155,4,-33,155,0,-36,152,-2,-37,152,-4,-33,155,0,-36,152,-4,-33,155,0,-32,155,-2,-37,152,-4,-39,152,-7,-36,155,-2,-37,152,-7,-36,155,-4,-33,155,-4,-39,152,-4,-41,152,-9,-41,155,-4,-39,152,-9,-41,155,-7,-36,155,-4,-41,152,-4,-43,152,-7,-45,155,-4,-41,152,-7,-45,155,-9,-41,155,-4,-43,152,-2,-45,152,-4,-49,155,-4,-43,152,-4,-49,155,-7,-45,155,-2,-45,152,0,-46,152,0,-50,155,-2,-45,152,0,-50,155,-4,-49,155,0,-46,152,2,-45,152,4,-49,155,0,-46,152,4,-49,155,0,-50,155,2,-45,152,4,-43,152,8,-45,155,2,-45,152,8,-45,155,4,-49,155,4,-43,152,5,-41,152,9,-41,155,4,-43,152,9,-41,155,8,-45,155,9,-41,155,8,-36,155,11,-35,160,9,-41,155,11,-35,160,12,-41,160,8,-36,155,4,-33,155,6,-30,160,8,-36,155,6,-30,160,11,-35,160,4,-33,155,0,-32,155,0,-28,160,4,-33,155,0,-28,160,6,-30,160,0,-32,155,-4,-33,155,-6,-30,160,0,-32,155,-6,-30,160,0,-28,160,-4,-33,155,-7,-36,155,-11,-35,160,-4,-33,155,-11,-35,160,-6,-30,160,-7,-36,155,-9,-41,155,-12,-41,160,-7,-36,155,-12,-41,160,-11,-35,160,-9,-41,155,-7,-45,155,-11,-47,160,-9,-41,155,-11,-47,160,-12,-41,160,-7,-45,155,-4,-49,155,-6,-52,160,-7,-45,155,-6,-52,160,-11,-47,160,-4,-49,155,0,-50,155,0,-54,160,-4,-49,155,0,-54,160,-6,-52,160,0,-50,155,4,-49,155,6,-52,160,0,-50,155,6,-52,160,0,-54,160,4,-49,155,8,-45,155,11,-47,160,4,-49,155,11,-47,160,6,-52,160,8,-45,155,9,-41,155,12,-41,160,8,-45,155,12,-41,160,11,-47,160,12,-41,160,11,-35,160,13,-33,166,12,-41,160,13,-33,166,15,-41,166,11,-35,160,6,-30,160,8,-27,166,11,-35,160,8,-27,166,13,-33,166,6,-30,160,0,-28,160,0,-25,166,6,-30,160,0,-25,166,8,-27,166,0,-28,160,-6,-30,160,-7,-27,166,0,-28,160,-7,-27,166,0,-25,166,-6,-30,160,-11,-35,160,-13,-33,166,-6,-30,160,-13,-33,166,-7,-27,166,-11,-35,160,-12,-41,160,-15,-41,166,-11,-35,160,-15,-41,166,-13,-33,166,-12,-41,160,-11,-47,160,-13,-49,166,-12,-41,160,-13,-49,166,-15,-41,166,-11,-47,160,-6,-52,160,-7,-55,166,-11,-47,160,-7,-55,166,-13,-49,166,-6,-52,160,0,-54,160,0,-57,166,-6,-52,160,0,-57,166,-7,-55,166,0,-54,160,6,-52,160,8,-55,166,0,-54,160,8,-55,166,0,-57,166,6,-52,160,11,-47,160,13,-49,166,6,-52,160,13,-49,166,8,-55,166,11,-47,160,12,-41,160,15,-41,166,11,-47,160,15,-41,166,13,-49,166,15,-41,166,13,-33,166,14,-32,173,15,-41,166,14,-32,173,17,-41,173,13,-33,166,8,-27,166,8,-26,173,13,-33,166,8,-26,173,14,-32,173,8,-27,166,0,-25,166,0,-23,173,8,-27,166,0,-23,173,8,-26,173,0,-25,166,-7,-27,166,-8,-26,173,0,-25,166,-8,-26,173,0,-23,173,-7,-27,166,-13,-33,166,-14,-32,173,-7,-27,166,-14,-32,173,-8,-26,173,-13,-33,166,-15,-41,166,-17,-41,173,-13,-33,166,-17,-41,173,-14,-32,173,-15,-41,166,-13,-49,166,-14,-50,173,-15,-41,166,-14,-50,173,-17,-41,173,-13,-49,166,-7,-55,166,-8,-56,173,-13,-49,166,-8,-56,173,-14,-50,173,-7,-55,166,0,-57,166,0,-58,173,-7,-55,166,0,-58,173,-8,-56,173,0,-57,166,8,-55,166,8,-56,173,0,-57,166,8,-56,173,0,-58,173,8,-55,166,13,-49,166,14,-50,173,8,-55,166,14,-50,173,8,-56,173,13,-49,166,15,-41,166,17,-41,173,13,-49,166,17,-41,173,14,-50,173,17,-41,173,14,-32,173,11,-34,181,17,-41,173,11,-34,181,12,-41,181,14,-32,173,8,-26,173,6,-30,181,14,-32,173,6,-30,181,11,-34,181,8,-26,173,0,-23,173,0,-28,181,8,-26,173,0,-28,181,6,-30,181,0,-23,173,-8,-26,173,-6,-30,181,0,-23,173,-6,-30,181,0,-28,181,-8,-26,173,-14,-32,173,-11,-34,181,-8,-26,173,-11,-34,181,-6,-30,181,-14,-32,173,-17,-41,173,-12,-41,181,-14,-32,173,-12,-41,181,-11,-34,181,-17,-41,173,-14,-50,173,-11,-47,181,-17,-41,173,-11,-47,181,-12,-41,181,-14,-50,173,-8,-56,173,-6,-52,181,-14,-50,173,-6,-52,181,-11,-47,181,-8,-56,173,0,-58,173,0,-54,181,-8,-56,173,0,-54,181,-6,-52,181,0,-58,173,8,-56,173,6,-52,181,0,-58,173,6,-52,181,0,-54,181,8,-56,173,14,-50,173,11,-47,181,8,-56,173,11,-47,181,6,-52,181,14,-50,173,17,-41,173,12,-41,181,14,-50,173,12,-41,181,11,-47,181,12,-41,181,11,-34,181,14,-32,173,11,-34,181,6,-30,181,8,-26,173,6,-30,181,0,-28,181,0,-23,173,0,-28,181,-6,-30,181,-8,-26,173,-6,-30,181,-11,-34,181,-14,-32,173,-11,-34,181,-12,-41,181,-17,-41,173,-12,-41,181,-11,-47,181,-14,-50,173,-11,-47,181,-6,-52,181,-8,-56,173,-6,-52,181,0,-54,181,0,-58,173,0,-54,181,6,-52,181,8,-56,173,6,-52,181,11,-47,181,14,-50,173,11,-47,181,12,-41,181,17,-41,173],
[45,"haut",-16,-41,164,-16,-40,165,-15,-41,165,-16,-41,164,-17,-40,165,-16,-40,165,-16,-41,164,-18,-41,165,-17,-40,165,-16,-41,164,-17,-42,165,-18,-41,165,-16,-41,164,-16,-42,165,-17,-42,165,-16,-41,164,-15,-41,165,-16,-42,165,-15,-41,165,-16,-40,165,-15,-39,166,-15,-41,165,-15,-39,166,-14,-41,166,-16,-40,165,-17,-40,165,-18,-39,166,-16,-40,165,-18,-39,166,-15,-39,166,-17,-40,165,-18,-41,165,-19,-41,166,-17,-40,165,-19,-41,166,-18,-39,166,-18,-41,165,-17,-42,165,-18,-43,166,-18,-41,165,-18,-43,166,-19,-41,166,-17,-42,165,-16,-42,165,-15,-43,166,-17,-42,165,-15,-43,166,-18,-43,166,-16,-42,165,-15,-41,165,-14,-41,166,-16,-42,165,-14,-41,166,-15,-43,166,-14,-41,166,-15,-39,166,-15,-38,168,-14,-41,166,-15,-38,168,-13,-41,168,-15,-39,166,-18,-39,166,-18,-38,168,-15,-39,166,-18,-38,168,-15,-38,168,-18,-39,166,-19,-41,166,-19,-41,168,-18,-39,166,-19,-41,168,-18,-38,168,-19,-41,166,-18,-43,166,-18,-44,168,-19,-41,166,-18,-44,168,-19,-41,168,-18,-43,166,-15,-43,166,-15,-44,168,-18,-43,166,-15,-44,168,-18,-44,168,-15,-43,166,-14,-41,166,-13,-41,168,-15,-43,166,-13,-41,168,-15,-44,168,-13,-41,168,-15,-38,168,-15,-39,166,-15,-38,168,-18,-38,168,-18,-39,166,-18,-38,168,-19,-41,168,-19,-41,166,-19,-41,168,-18,-44,168,-18,-43,166,-18,-44,168,-15,-44,168,-15,-43,166,-15,-44,168,-13,-41,168,-14,-41,166],
[46,"haut",17,-41,164,17,-40,165,18,-41,165,17,-41,164,16,-40,165,17,-40,165,17,-41,164,15,-41,165,16,-40,165,17,-41,164,16,-42,165,15,-41,165,17,-41,164,17,-42,165,16,-42,165,17,-41,164,18,-41,165,17,-42,165,18,-41,165,17,-40,165,18,-39,166,18,-41,165,18,-39,166,19,-41,166,17,-40,165,16,-40,165,15,-39,166,17,-40,165,15,-39,166,18,-39,166,16,-40,165,15,-41,165,14,-41,166,16,-40,165,14,-41,166,15,-39,166,15,-41,165,16,-42,165,15,-43,166,15,-41,165,15,-43,166,14,-41,166,16,-42,165,17,-42,165,18,-43,166,16,-42,165,18,-43,166,15,-43,166,17,-42,165,18,-41,165,19,-41,166,17,-42,165,19,-41,166,18,-43,166,19,-41,166,18,-39,166,18,-38,168,19,-41,166,18,-38,168,20,-41,168,18,-39,166,15,-39,166,15,-38,168,18,-39,166,15,-38,168,18,-38,168,15,-39,166,14,-41,166,14,-41,168,15,-39,166,14,-41,168,15,-38,168,14,-41,166,15,-43,166,15,-44,168,14,-41,166,15,-44,168,14,-41,168,15,-43,166,18,-43,166,18,-44,168,15,-43,166,18,-44,168,15,-44,168,18,-43,166,19,-41,166,20,-41,168,18,-43,166,20,-41,168,18,-44,168,20,-41,168,18,-38,168,18,-39,166,18,-38,168,15,-38,168,15,-39,166,15,-38,168,14,-41,168,14,-41,166,14,-41,168,15,-44,168,15,-43,166,15,-44,168,18,-44,168,18,-43,166,18,-44,168,20,-41,168,19,-41,166],
[47,"haut",0,-32,158,1,-31,158,1,-32,158,0,-32,158,0,-30,158,1,-31,158,0,-32,158,0,-31,158,0,-30,158,0,-32,158,-1,-32,158,0,-31,158,0,-32,158,0,-33,158,-1,-32,158,0,-32,158,0,-33,158,0,-33,158,0,-32,158,1,-33,158,0,-33,158,0,-32,158,1,-32,158,1,-33,158,1,-32,158,1,-31,158,1,-29,160,1,-32,158,1,-29,160,1,-31,160,1,-31,158,0,-30,158,0,-28,160,1,-31,158,0,-28,160,1,-29,160,0,-30,158,0,-31,158,-1,-29,160,0,-30,158,-1,-29,160,0,-28,160,0,-31,158,-1,-32,158,-1,-31,160,0,-31,158,-1,-31,160,-1,-29,160,-1,-32,158,0,-33,158,-1,-32,160,-1,-32,158,-1,-32,160,-1,-31,160,0,-33,158,0,-33,158,0,-33,160,0,-33,158,0,-33,160,-1,-32,160,0,-33,158,1,-33,158,1,-32,160,0,-33,158,1,-32,160,0,-33,160,1,-33,158,1,-32,158,1,-31,160,1,-33,158,1,-31,160,1,-32,160,1,-31,160,1,-29,160,1,-27,162,1,-31,160,1,-27,162,2,-30,162,1,-29,160,0,-28,160,0,-26,162,1,-29,160,0,-26,162,1,-27,162,0,-28,160,-1,-29,160,-1,-27,162,0,-28,160,-1,-27,162,0,-26,162,-1,-29,160,-1,-31,160,-2,-30,162,-1,-29,160,-2,-30,162,-1,-27,162,-1,-31,160,-1,-32,160,-1,-32,162,-1,-31,160,-1,-32,162,-2,-30,162,-1,-32,160,0,-33,160,0,-33,162,-1,-32,160,0,-33,162,-1,-32,162,0,-33,160,1,-32,160,1,-32,162,0,-33,160,1,-32,162,0,-33,162,1,-32,160,1,-31,160,2,-30,162,1,-32,160,2,-30,162,1,-32,162,2,-30,162,1,-27,162,1,-26,164,2,-30,162,1,-26,164,2,-29,164,1,-27,162,0,-26,162,0,-25,164,1,-27,162,0,-25,164,1,-26,164,0,-26,162,-1,-27,162,-1,-26,164,0,-26,162,-1,-26,164,0,-25,164,-1,-27,162,-2,-30,162,-2,-29,164,-1,-27,162,-2,-29,164,-1,-26,164,-2,-30,162,-1,-32,162,-1,-31,164,-2,-30,162,-1,-31,164,-2,-29,164,-1,-32,162,0,-33,162,0,-32,164,-1,-32,162,0,-32,164,-1,-31,164,0,-33,162,1,-32,162,1,-31,164,0,-33,162,1,-31,164,0,-32,164,1,-32,162,2,-30,162,2,-29,164,1,-32,162,2,-29,164,1,-31,164,2,-29,164,1,-26,164,1,-27,162,1,-26,164,0,-25,164,0,-26,162,0,-25,164,-1,-26,164,-1,-27,162,-1,-26,164,-2,-29,164,-2,-30,162,-2,-29,164,-1,-31,164,-1,-32,162,-1,-31,164,0,-32,164,0,-33,162,0,-32,164,1,-31,164,1,-32,162,1,-31,164,2,-29,164,2,-30,162],
[48,"fenster",-6,-27,166,-5,-25,167,-4,-27,167,-6,-27,166,-7,-25,167,-5,-25,167,-6,-27,166,-8,-27,167,-7,-25,167,-6,-27,166,-7,-29,167,-8,-27,167,-6,-27,166,-5,-29,167,-7,-29,167,-6,-27,166,-4,-27,167,-5,-29,167,-4,-27,167,-5,-25,167,-5,-23,169,-4,-27,167,-5,-23,169,-3,-26,169,-5,-25,167,-7,-25,167,-7,-23,169,-5,-25,167,-7,-23,169,-5,-23,169,-7,-25,167,-8,-27,167,-9,-26,169,-7,-25,167,-9,-26,169,-7,-23,169,-8,-27,167,-7,-29,167,-7,-29,169,-8,-27,167,-7,-29,169,-9,-26,169,-7,-29,167,-5,-29,167,-5,-29,169,-7,-29,167,-5,-29,169,-7,-29,169,-5,-29,167,-4,-27,167,-3,-26,169,-5,-29,167,-3,-26,169,-5,-29,169,-3,-26,169,-5,-23,169,-4,-22,171,-3,-26,169,-4,-22,171,-3,-26,171,-5,-23,169,-7,-23,169,-8,-22,171,-5,-23,169,-8,-22,171,-4,-22,171,-7,-23,169,-9,-26,169,-9,-26,171,-7,-23,169,-9,-26,171,-8,-22,171,-9,-26,169,-7,-29,169,-8,-29,171,-9,-26,169,-8,-29,171,-9,-26,171,-7,-29,169,-5,-29,169,-4,-29,171,-7,-29,169,-4,-29,171,-8,-29,171,-5,-29,169,-3,-26,169,-3,-26,171,-5,-29,169,-3,-26,171,-4,-29,171,-3,-26,171,-4,-22,171,-5,-23,169,-4,-22,171,-8,-22,171,-7,-23,169,-8,-22,171,-9,-26,171,-9,-26,169,-9,-26,171,-8,-29,171,-7,-29,169,-8,-29,171,-4,-29,171,-5,-29,169,-4,-29,171,-3,-26,171,-3,-26,169],
[49,"helm",-11,-27,174,-11,-23,174,-1,-23,174,-11,-27,174,-1,-23,174,-1,-27,174,-11,-27,177,-1,-27,177,-1,-24,177,-11,-27,177,-1,-24,177,-11,-24,177,-11,-27,174,-1,-27,174,-1,-27,177,-11,-27,174,-1,-27,177,-11,-27,177,-1,-23,174,-11,-23,174,-11,-24,177,-1,-23,174,-11,-24,177,-1,-24,177,-11,-27,174,-11,-27,177,-11,-24,177,-11,-27,174,-11,-24,177,-11,-23,174,-1,-27,174,-1,-23,174,-1,-24,177,-1,-27,174,-1,-24,177,-1,-27,177],
[50,"fenster",6,-27,166,7,-25,167,8,-27,167,6,-27,166,5,-25,167,7,-25,167,6,-27,166,4,-27,167,5,-25,167,6,-27,166,5,-29,167,4,-27,167,6,-27,166,7,-29,167,5,-29,167,6,-27,166,8,-27,167,7,-29,167,8,-27,167,7,-25,167,7,-23,169,8,-27,167,7,-23,169,9,-26,169,7,-25,167,5,-25,167,5,-23,169,7,-25,167,5,-23,169,7,-23,169,5,-25,167,4,-27,167,3,-26,169,5,-25,167,3,-26,169,5,-23,169,4,-27,167,5,-29,167,5,-29,169,4,-27,167,5,-29,169,3,-26,169,5,-29,167,7,-29,167,7,-29,169,5,-29,167,7,-29,169,5,-29,169,7,-29,167,8,-27,167,9,-26,169,7,-29,167,9,-26,169,7,-29,169,9,-26,169,7,-23,169,8,-22,171,9,-26,169,8,-22,171,9,-26,171,7,-23,169,5,-23,169,4,-22,171,7,-23,169,4,-22,171,8,-22,171,5,-23,169,3,-26,169,3,-26,171,5,-23,169,3,-26,171,4,-22,171,3,-26,169,5,-29,169,4,-29,171,3,-26,169,4,-29,171,3,-26,171,5,-29,169,7,-29,169,8,-29,171,5,-29,169,8,-29,171,4,-29,171,7,-29,169,9,-26,169,9,-26,171,7,-29,169,9,-26,171,8,-29,171,9,-26,171,8,-22,171,7,-23,169,8,-22,171,4,-22,171,5,-23,169,4,-22,171,3,-26,171,3,-26,169,3,-26,171,4,-29,171,5,-29,169,4,-29,171,8,-29,171,7,-29,169,8,-29,171,9,-26,171,9,-26,169],
[51,"helm",1,-27,174,1,-23,174,11,-23,174,1,-27,174,11,-23,174,11,-27,174,1,-27,177,11,-27,177,11,-24,177,1,-27,177,11,-24,177,1,-24,177,1,-27,174,11,-27,174,11,-27,177,1,-27,174,11,-27,177,1,-27,177,11,-23,174,1,-23,174,1,-24,177,11,-23,174,1,-24,177,11,-24,177,1,-27,174,1,-27,177,1,-24,177,1,-27,174,1,-24,177,1,-23,174,11,-27,174,11,-23,174,11,-24,177,11,-27,174,11,-24,177,11,-27,177],
[52,"binokular",-3,-40,155,-3,-31,155,3,-31,155,-3,-40,155,3,-31,155,3,-40,155,-3,-39,157,3,-39,157,3,-30,157,-3,-39,157,3,-30,157,-3,-30,157,-3,-40,155,3,-40,155,3,-39,157,-3,-40,155,3,-39,157,-3,-39,157,3,-31,155,-3,-31,155,-3,-30,157,3,-31,155,-3,-30,157,3,-30,157,-3,-40,155,-3,-39,157,-3,-30,157,-3,-40,155,-3,-30,157,-3,-31,155,3,-40,155,3,-31,155,3,-30,157,3,-40,155,3,-30,157,3,-39,157],
[53,"helm",0,-41,189,6,-41,188,5,-38,188,0,-41,189,5,-38,188,3,-36,188,0,-41,189,3,-36,188,0,-35,188,0,-41,189,0,-35,188,-3,-36,188,0,-41,189,-3,-36,188,-5,-38,188,0,-41,189,-5,-38,188,-6,-41,188,0,-41,189,-6,-41,188,-5,-44,188,0,-41,189,-5,-44,188,-3,-46,188,0,-41,189,-3,-46,188,0,-47,188,0,-41,189,0,-47,188,3,-46,188,0,-41,189,3,-46,188,5,-44,188,0,-41,189,5,-44,188,6,-41,188,6,-41,188,9,-36,186,5,-38,188,6,-41,188,11,-41,186,9,-36,186,5,-38,188,5,-32,186,3,-36,188,5,-38,188,9,-36,186,5,-32,186,3,-36,188,0,-30,186,0,-35,188,3,-36,188,5,-32,186,0,-30,186,0,-35,188,-5,-32,186,-3,-36,188,0,-35,188,0,-30,186,-5,-32,186,-3,-36,188,-9,-36,186,-5,-38,188,-3,-36,188,-5,-32,186,-9,-36,186,-5,-38,188,-11,-41,186,-6,-41,188,-5,-38,188,-9,-36,186,-11,-41,186,-6,-41,188,-9,-46,186,-5,-44,188,-6,-41,188,-11,-41,186,-9,-46,186,-5,-44,188,-5,-50,186,-3,-46,188,-5,-44,188,-9,-46,186,-5,-50,186,-3,-46,188,0,-52,186,0,-47,188,-3,-46,188,-5,-50,186,0,-52,186,0,-47,188,5,-50,186,3,-46,188,0,-47,188,0,-52,186,5,-50,186,3,-46,188,9,-46,186,5,-44,188,3,-46,188,5,-50,186,9,-46,186,5,-44,188,11,-41,186,6,-41,188,5,-44,188,9,-46,186,11,-41,186,11,-41,186,13,-33,182,9,-36,186,11,-41,186,15,-41,182,13,-33,182,9,-36,186,8,-28,182,5,-32,186,9,-36,186,13,-33,182,8,-28,182,5,-32,186,0,-26,182,0,-30,186,5,-32,186,8,-28,182,0,-26,182,0,-30,186,-7,-28,182,-5,-32,186,0,-30,186,0,-26,182,-7,-28,182,-5,-32,186,-13,-33,182,-9,-36,186,-5,-32,186,-7,-28,182,-13,-33,182,-9,-36,186,-15,-41,182,-11,-41,186,-9,-36,186,-13,-33,182,-15,-41,182,-11,-41,186,-13,-48,182,-9,-46,186,-11,-41,186,-15,-41,182,-13,-48,182,-9,-46,186,-7,-54,182,-5,-50,186,-9,-46,186,-13,-48,182,-7,-54,182,-5,-50,186,0,-56,182,0,-52,186,-5,-50,186,-7,-54,182,0,-56,182,0,-52,186,8,-54,182,5,-50,186,0,-52,186,0,-56,182,8,-54,182,5,-50,186,13,-48,182,9,-46,186,5,-50,186,8,-54,182,13,-48,182,9,-46,186,15,-41,182,11,-41,186,9,-46,186,13,-48,182,15,-41,182,15,-41,182,15,-32,178,13,-33,182,15,-41,182,18,-41,178,15,-32,178,13,-33,182,9,-26,178,8,-28,182,13,-33,182,15,-32,178,9,-26,178,8,-28,182,0,-23,178,0,-26,182,8,-28,182,9,-26,178,0,-23,178,0,-26,182,-9,-26,178,-7,-28,182,0,-26,182,0,-23,178,-9,-26,178,-7,-28,182,-15,-32,178,-13,-33,182,-7,-28,182,-9,-26,178,-15,-32,178,-13,-33,182,-18,-41,178,-15,-41,182,-13,-33,182,-15,-32,178,-18,-41,178,-15,-41,182,-15,-50,178,-13,-48,182,-15,-41,182,-18,-41,178,-15,-50,178,-13,-48,182,-9,-56,178,-7,-54,182,-13,-48,182,-15,-50,178,-9,-56,178,-7,-54,182,0,-59,178,0,-56,182,-7,-54,182,-9,-56,178,0,-59,178,0,-56,182,9,-56,178,8,-54,182,0,-56,182,0,-59,178,9,-56,178,8,-54,182,15,-50,178,13,-48,182,8,-54,182,9,-56,178,15,-50,178,13,-48,182,18,-41,178,15,-41,182,13,-48,182,15,-50,178,18,-41,178,18,-41,178,16,-32,173,15,-32,178,18,-41,178,19,-41,173,16,-32,173,15,-32,178,9,-25,173,9,-26,178,15,-32,178,16,-32,173,9,-25,173,9,-26,178,0,-22,173,0,-23,178,9,-26,178,9,-25,173,0,-22,173,0,-23,178,-9,-25,173,-9,-26,178,0,-23,178,0,-22,173,-9,-25,173,-9,-26,178,-16,-32,173,-15,-32,178,-9,-26,178,-9,-25,173,-16,-32,173,-15,-32,178,-18,-41,173,-18,-41,178,-15,-32,178,-16,-32,173,-18,-41,173,-18,-41,178,-16,-50,173,-15,-50,178,-18,-41,178,-18,-41,173,-16,-50,173,-15,-50,178,-9,-57,173,-9,-56,178,-15,-50,178,-16,-50,173,-9,-57,173,-9,-56,178,0,-59,173,0,-59,178,-9,-56,178,-9,-57,173,0,-59,173,0,-59,178,9,-57,173,9,-56,178,0,-59,178,0,-59,173,9,-57,173,9,-56,178,16,-50,173,15,-50,178,9,-56,178,9,-57,173,16,-50,173,15,-50,178,19,-41,173,18,-41,178,15,-50,178,16,-50,173,19,-41,173,19,-41,173,15,-32,178,16,-32,173,16,-32,173,9,-26,178,9,-25,173,9,-25,173,0,-23,178,0,-22,173,0,-22,173,-9,-26,178,-9,-25,173,-9,-25,173,-15,-32,178,-16,-32,173,-16,-32,173,-18,-41,178,-18,-41,173,-18,-41,173,-15,-50,178,-16,-50,173,-16,-50,173,-9,-56,178,-9,-57,173,-9,-57,173,0,-59,178,0,-59,173,0,-59,173,9,-56,178,9,-57,173,9,-57,173,15,-50,178,16,-50,173,16,-50,173,18,-41,178,19,-41,173],
[54,"helm",25,-40,173,23,-32,173,23,-32,176,25,-40,173,23,-32,176,25,-40,176,0,-40,176,25,-40,176,23,-32,176,0,-40,173,23,-32,173,25,-40,173,23,-32,173,17,-26,173,17,-26,176,23,-32,173,17,-26,176,23,-32,176,0,-40,176,23,-32,176,17,-26,176,0,-40,173,17,-26,173,23,-32,173,17,-26,173,9,-22,173,9,-22,176,17,-26,173,9,-22,176,17,-26,176,0,-40,176,17,-26,176,9,-22,176,0,-40,173,9,-22,173,17,-26,173,9,-22,173,0,-20,173,0,-20,176,9,-22,173,0,-20,176,9,-22,176,0,-40,176,9,-22,176,0,-20,176,0,-40,173,0,-20,173,9,-22,173,0,-20,173,-9,-22,173,-9,-22,176,0,-20,173,-9,-22,176,0,-20,176,0,-40,176,0,-20,176,-9,-22,176,0,-40,173,-9,-22,173,0,-20,173,-9,-22,173,-17,-26,173,-17,-26,176,-9,-22,173,-17,-26,176,-9,-22,176,0,-40,176,-9,-22,176,-17,-26,176,0,-40,173,-17,-26,173,-9,-22,173,-17,-26,173,-23,-32,173,-23,-32,176,-17,-26,173,-23,-32,176,-17,-26,176,0,-40,176,-17,-26,176,-23,-32,176,0,-40,173,-23,-32,173,-17,-26,173,-23,-32,173,-24,-40,173,-24,-40,176,-23,-32,173,-24,-40,176,-23,-32,176,0,-40,176,-23,-32,176,-24,-40,176,0,-40,173,-24,-40,173,-23,-32,173,-24,-40,173,-23,-47,173,-23,-47,176,-24,-40,173,-23,-47,176,-24,-40,176,0,-40,176,-24,-40,176,-23,-47,176,0,-40,173,-23,-47,173,-24,-40,173,-23,-47,173,-17,-54,173,-17,-54,176,-23,-47,173,-17,-54,176,-23,-47,176,0,-40,176,-23,-47,176,-17,-54,176,0,-40,173,-17,-54,173,-23,-47,173,-17,-54,173,-9,-58,173,-9,-58,176,-17,-54,173,-9,-58,176,-17,-54,176,0,-40,176,-17,-54,176,-9,-58,176,0,-40,173,-9,-58,173,-17,-54,173,-9,-58,173,0,-59,173,0,-59,176,-9,-58,173,0,-59,176,-9,-58,176,0,-40,176,-9,-58,176,0,-59,176,0,-40,173,0,-59,173,-9,-58,173,0,-59,173,9,-58,173,9,-58,176,0,-59,173,9,-58,176,0,-59,176,0,-40,176,0,-59,176,9,-58,176,0,-40,173,9,-58,173,0,-59,173,9,-58,173,17,-54,173,17,-54,176,9,-58,173,17,-54,176,9,-58,176,0,-40,176,9,-58,176,17,-54,176,0,-40,173,17,-54,173,9,-58,173,17,-54,173,23,-47,173,23,-47,176,17,-54,173,23,-47,176,17,-54,176,0,-40,176,17,-54,176,23,-47,176,0,-40,173,23,-47,173,17,-54,173,23,-47,173,25,-40,173,25,-40,176,23,-47,173,25,-40,176,23,-47,176,0,-40,176,23,-47,176,25,-40,176,0,-40,173,25,-40,173,23,-47,173],
[55,"haut",7,-42,147,6,-41,147,11,-37,162,7,-42,147,11,-37,162,13,-42,162,6,-41,147,2,-40,147,4,-33,162,6,-41,147,4,-33,162,11,-37,162,2,-40,147,-2,-40,147,-4,-33,162,2,-40,147,-4,-33,162,4,-33,162,-2,-40,147,-5,-41,147,-10,-37,162,-2,-40,147,-10,-37,162,-4,-33,162,-5,-41,147,-7,-42,147,-13,-42,162,-5,-41,147,-13,-42,162,-10,-37,162,-7,-42,147,-5,-48,147,-10,-50,162,-7,-42,147,-10,-50,162,-13,-42,162,-5,-48,147,-2,-52,147,-4,-54,162,-5,-48,147,-4,-54,162,-10,-50,162,-2,-52,147,2,-52,147,4,-54,162,-2,-52,147,4,-54,162,-4,-54,162,2,-52,147,6,-48,147,11,-50,162,2,-52,147,11,-50,162,4,-54,162,6,-48,147,7,-42,147,13,-42,162,6,-48,147,13,-42,162,11,-50,162],
[56,"stiefel",-17,-138,0,-17,-108,0,-2,-108,0,-17,-138,0,-2,-108,0,-2,-138,0,-17,-138,11,-2,-138,11,-2,-108,11,-17,-138,11,-2,-108,11,-17,-108,11,-17,-138,0,-2,-138,0,-2,-138,11,-17,-138,0,-2,-138,11,-17,-138,11,-2,-108,0,-17,-108,0,-17,-108,11,-2,-108,0,-17,-108,11,-2,-108,11,-17,-138,0,-17,-138,11,-17,-108,11,-17,-138,0,-17,-108,11,-17,-108,0,-2,-138,0,-2,-108,0,-2,-108,11,-2,-138,0,-2,-108,11,-2,-138,11],
[57,"uniform_d",-2,-130,2,-4,-126,2,-4,-126,42,-2,-130,2,-4,-126,42,-2,-130,42,-10,-130,42,-2,-130,42,-4,-126,42,-10,-130,2,-4,-126,2,-2,-130,2,-4,-126,2,-8,-123,2,-8,-123,42,-4,-126,2,-8,-123,42,-4,-126,42,-10,-130,42,-4,-126,42,-8,-123,42,-10,-130,2,-8,-123,2,-4,-126,2,-8,-123,2,-12,-123,2,-12,-123,42,-8,-123,2,-12,-123,42,-8,-123,42,-10,-130,42,-8,-123,42,-12,-123,42,-10,-130,2,-12,-123,2,-8,-123,2,-12,-123,2,-16,-126,2,-16,-126,42,-12,-123,2,-16,-126,42,-12,-123,42,-10,-130,42,-12,-123,42,-16,-126,42,-10,-130,2,-16,-126,2,-12,-123,2,-16,-126,2,-17,-130,2,-17,-130,42,-16,-126,2,-17,-130,42,-16,-126,42,-10,-130,42,-16,-126,42,-17,-130,42,-10,-130,2,-17,-130,2,-16,-126,2,-17,-130,2,-16,-134,2,-16,-134,42,-17,-130,2,-16,-134,42,-17,-130,42,-10,-130,42,-17,-130,42,-16,-134,42,-10,-130,2,-16,-134,2,-17,-130,2,-16,-134,2,-12,-137,2,-12,-137,42,-16,-134,2,-12,-137,42,-16,-134,42,-10,-130,42,-16,-134,42,-12,-137,42,-10,-130,2,-12,-137,2,-16,-134,2,-12,-137,2,-8,-137,2,-8,-137,42,-12,-137,2,-8,-137,42,-12,-137,42,-10,-130,42,-12,-137,42,-8,-137,42,-10,-130,2,-8,-137,2,-12,-137,2,-8,-137,2,-4,-134,2,-4,-134,42,-8,-137,2,-4,-134,42,-8,-137,42,-10,-130,42,-8,-137,42,-4,-134,42,-10,-130,2,-4,-134,2,-8,-137,2,-4,-134,2,-2,-130,2,-2,-130,42,-4,-134,2,-2,-130,42,-4,-134,42,-10,-130,42,-4,-134,42,-2,-130,42,-10,-130,2,-2,-130,2,-4,-134,2],
[58,"uniform_d",-1,-130,31,-3,-125,31,-3,-125,73,-1,-130,31,-3,-125,73,-1,-130,73,-10,-130,73,-1,-130,73,-3,-125,73,-10,-130,31,-3,-125,31,-1,-130,31,-3,-125,31,-7,-122,31,-7,-122,73,-3,-125,31,-7,-122,73,-3,-125,73,-10,-130,73,-3,-125,73,-7,-122,73,-10,-130,31,-7,-122,31,-3,-125,31,-7,-122,31,-13,-122,31,-13,-122,73,-7,-122,31,-13,-122,73,-7,-122,73,-10,-130,73,-7,-122,73,-13,-122,73,-10,-130,31,-13,-122,31,-7,-122,31,-13,-122,31,-17,-125,31,-17,-125,73,-13,-122,31,-17,-125,73,-13,-122,73,-10,-130,73,-13,-122,73,-17,-125,73,-10,-130,31,-17,-125,31,-13,-122,31,-17,-125,31,-18,-130,31,-18,-130,73,-17,-125,31,-18,-130,73,-17,-125,73,-10,-130,73,-17,-125,73,-18,-130,73,-10,-130,31,-18,-130,31,-17,-125,31,-18,-130,31,-17,-135,31,-17,-135,73,-18,-130,31,-17,-135,73,-18,-130,73,-10,-130,73,-18,-130,73,-17,-135,73,-10,-130,31,-17,-135,31,-18,-130,31,-17,-135,31,-13,-138,31,-13,-138,73,-17,-135,31,-13,-138,73,-17,-135,73,-10,-130,73,-17,-135,73,-13,-138,73,-10,-130,31,-13,-138,31,-17,-135,31,-13,-138,31,-7,-138,31,-7,-138,73,-13,-138,31,-7,-138,73,-13,-138,73,-10,-130,73,-13,-138,73,-7,-138,73,-10,-130,31,-7,-138,31,-13,-138,31,-7,-138,31,-3,-135,31,-3,-135,73,-7,-138,31,-3,-135,73,-7,-138,73,-10,-130,73,-7,-138,73,-3,-135,73,-10,-130,31,-3,-135,31,-7,-138,31,-3,-135,31,-1,-130,31,-1,-130,73,-3,-135,31,-1,-130,73,-3,-135,73,-10,-130,73,-3,-135,73,-1,-130,73,-10,-130,31,-1,-130,31,-3,-135,31],
[59,"stiefel",3,-138,0,3,-108,0,18,-108,0,3,-138,0,18,-108,0,18,-138,0,3,-138,11,18,-138,11,18,-108,11,3,-138,11,18,-108,11,3,-108,11,3,-138,0,18,-138,0,18,-138,11,3,-138,0,18,-138,11,3,-138,11,18,-108,0,3,-108,0,3,-108,11,18,-108,0,3,-108,11,18,-108,11,3,-138,0,3,-138,11,3,-108,11,3,-138,0,3,-108,11,3,-108,0,18,-138,0,18,-108,0,18,-108,11,18,-138,0,18,-108,11,18,-138,11],
[60,"uniform_d",18,-130,2,16,-126,2,16,-126,42,18,-130,2,16,-126,42,18,-130,42,10,-130,42,18,-130,42,16,-126,42,10,-130,2,16,-126,2,18,-130,2,16,-126,2,12,-123,2,12,-123,42,16,-126,2,12,-123,42,16,-126,42,10,-130,42,16,-126,42,12,-123,42,10,-130,2,12,-123,2,16,-126,2,12,-123,2,8,-123,2,8,-123,42,12,-123,2,8,-123,42,12,-123,42,10,-130,42,12,-123,42,8,-123,42,10,-130,2,8,-123,2,12,-123,2,8,-123,2,4,-126,2,4,-126,42,8,-123,2,4,-126,42,8,-123,42,10,-130,42,8,-123,42,4,-126,42,10,-130,2,4,-126,2,8,-123,2,4,-126,2,3,-130,2,3,-130,42,4,-126,2,3,-130,42,4,-126,42,10,-130,42,4,-126,42,3,-130,42,10,-130,2,3,-130,2,4,-126,2,3,-130,2,4,-134,2,4,-134,42,3,-130,2,4,-134,42,3,-130,42,10,-130,42,3,-130,42,4,-134,42,10,-130,2,4,-134,2,3,-130,2,4,-134,2,8,-137,2,8,-137,42,4,-134,2,8,-137,42,4,-134,42,10,-130,42,4,-134,42,8,-137,42,10,-130,2,8,-137,2,4,-134,2,8,-137,2,12,-137,2,12,-137,42,8,-137,2,12,-137,42,8,-137,42,10,-130,42,8,-137,42,12,-137,42,10,-130,2,12,-137,2,8,-137,2,12,-137,2,16,-134,2,16,-134,42,12,-137,2,16,-134,42,12,-137,42,10,-130,42,12,-137,42,16,-134,42,10,-130,2,16,-134,2,12,-137,2,16,-134,2,18,-130,2,18,-130,42,16,-134,2,18,-130,42,16,-134,42,10,-130,42,16,-134,42,18,-130,42,10,-130,2,18,-130,2,16,-134,2],
[61,"uniform_d",19,-130,31,17,-125,31,17,-125,73,19,-130,31,17,-125,73,19,-130,73,10,-130,73,19,-130,73,17,-125,73,10,-130,31,17,-125,31,19,-130,31,17,-125,31,13,-122,31,13,-122,73,17,-125,31,13,-122,73,17,-125,73,10,-130,73,17,-125,73,13,-122,73,10,-130,31,13,-122,31,17,-125,31,13,-122,31,7,-122,31,7,-122,73,13,-122,31,7,-122,73,13,-122,73,10,-130,73,13,-122,73,7,-122,73,10,-130,31,7,-122,31,13,-122,31,7,-122,31,3,-125,31,3,-125,73,7,-122,31,3,-125,73,7,-122,73,10,-130,73,7,-122,73,3,-125,73,10,-130,31,3,-125,31,7,-122,31,3,-125,31,2,-130,31,2,-130,73,3,-125,31,2,-130,73,3,-125,73,10,-130,73,3,-125,73,2,-130,73,10,-130,31,2,-130,31,3,-125,31,2,-130,31,3,-135,31,3,-135,73,2,-130,31,3,-135,73,2,-130,73,10,-130,73,2,-130,73,3,-135,73,10,-130,31,3,-135,31,2,-130,31,3,-135,31,7,-138,31,7,-138,73,3,-135,31,7,-138,73,3,-135,73,10,-130,73,3,-135,73,7,-138,73,10,-130,31,7,-138,31,3,-135,31,7,-138,31,13,-138,31,13,-138,73,7,-138,31,13,-138,73,7,-138,73,10,-130,73,7,-138,73,13,-138,73,10,-130,31,13,-138,31,7,-138,31,13,-138,31,17,-135,31,17,-135,73,13,-138,31,17,-135,73,13,-138,73,10,-130,73,13,-138,73,17,-135,73,10,-130,31,17,-135,31,13,-138,31,17,-135,31,19,-130,31,19,-130,73,17,-135,31,19,-130,73,17,-135,73,10,-130,73,17,-135,73,19,-130,73,10,-130,31,19,-130,31,17,-135,31],
[62,"uniform_d",-21,-145,62,-21,-115,62,21,-115,62,-21,-145,62,21,-115,62,21,-145,62,-21,-145,94,21,-145,94,21,-115,94,-21,-145,94,21,-115,94,-21,-115,94,-21,-145,62,21,-145,62,21,-145,94,-21,-145,62,21,-145,94,-21,-145,94,21,-115,62,-21,-115,62,-21,-115,94,21,-115,62,-21,-115,94,21,-115,94,-21,-145,62,-21,-145,94,-21,-115,94,-21,-145,62,-21,-115,94,-21,-115,62,21,-145,62,21,-115,62,21,-115,94,21,-145,62,21,-115,94,21,-145,94],
[63,"uniform",-24,-145,85,-24,-115,85,24,-115,85,-24,-145,85,24,-115,85,24,-145,85,-24,-145,135,24,-145,135,24,-115,135,-24,-145,135,24,-115,135,-24,-115,135,-24,-145,85,24,-145,85,24,-145,135,-24,-145,85,24,-145,135,-24,-145,135,24,-115,85,-24,-115,85,-24,-115,135,24,-115,85,-24,-115,135,24,-115,135,-24,-145,85,-24,-145,135,-24,-115,135,-24,-145,85,-24,-115,135,-24,-115,85,24,-145,85,24,-115,85,24,-115,135,24,-145,85,24,-115,135,24,-145,135],
[64,"stiefel",-26,-146,87,-26,-113,87,26,-113,87,-26,-146,87,26,-113,87,26,-146,87,-26,-146,94,26,-146,94,26,-113,94,-26,-146,94,26,-113,94,-26,-113,94,-26,-146,87,26,-146,87,26,-146,94,-26,-146,87,26,-146,94,-26,-146,94,26,-113,87,-26,-113,87,-26,-113,94,26,-113,87,-26,-113,94,26,-113,94,-26,-146,87,-26,-146,94,-26,-113,94,-26,-146,87,-26,-113,94,-26,-113,87,26,-146,87,26,-113,87,26,-113,94,26,-146,87,26,-113,94,26,-146,94],
[65,"stiefel",-20,-116,86,-20,-111,86,-10,-111,86,-20,-116,86,-10,-111,86,-10,-116,86,-20,-116,95,-10,-116,95,-10,-111,95,-20,-116,95,-10,-111,95,-20,-111,95,-20,-116,86,-10,-116,86,-10,-116,95,-20,-116,86,-10,-116,95,-20,-116,95,-10,-111,86,-20,-111,86,-20,-111,95,-10,-111,86,-20,-111,95,-10,-111,95,-20,-116,86,-20,-116,95,-20,-111,95,-20,-116,86,-20,-111,95,-20,-111,86,-10,-116,86,-10,-111,86,-10,-111,95,-10,-116,86,-10,-111,95,-10,-116,95],
[66,"stiefel",-5,-116,86,-5,-111,86,5,-111,86,-5,-116,86,5,-111,86,5,-116,86,-5,-116,95,5,-116,95,5,-111,95,-5,-116,95,5,-111,95,-5,-111,95,-5,-116,86,5,-116,86,5,-116,95,-5,-116,86,5,-116,95,-5,-116,95,5,-111,86,-5,-111,86,-5,-111,95,5,-111,86,-5,-111,95,5,-111,95,-5,-116,86,-5,-116,95,-5,-111,95,-5,-116,86,-5,-111,95,-5,-111,86,5,-116,86,5,-111,86,5,-111,95,5,-116,86,5,-111,95,5,-116,95],
[67,"stiefel",10,-116,86,10,-111,86,20,-111,86,10,-116,86,20,-111,86,20,-116,86,10,-116,95,20,-116,95,20,-111,95,10,-116,95,20,-111,95,10,-111,95,10,-116,86,20,-116,86,20,-116,95,10,-116,86,20,-116,95,10,-116,95,20,-111,86,10,-111,86,10,-111,95,20,-111,86,10,-111,95,20,-111,95,10,-116,86,10,-116,95,10,-111,95,10,-116,86,10,-111,95,10,-111,86,20,-116,86,20,-111,86,20,-111,95,20,-116,86,20,-111,95,20,-116,95],
[68,"uniform_d",-19,-116,120,-19,-113,120,-7,-113,120,-19,-116,120,-7,-113,120,-7,-116,120,-19,-116,129,-7,-116,129,-7,-113,129,-19,-116,129,-7,-113,129,-19,-113,129,-19,-116,120,-7,-116,120,-7,-116,129,-19,-116,120,-7,-116,129,-19,-116,129,-7,-113,120,-19,-113,120,-19,-113,129,-7,-113,120,-19,-113,129,-7,-113,129,-19,-116,120,-19,-116,129,-19,-113,129,-19,-116,120,-19,-113,129,-19,-113,120,-7,-116,120,-7,-113,120,-7,-113,129,-7,-116,120,-7,-113,129,-7,-116,129],
[69,"uniform_d",7,-116,120,7,-113,120,19,-113,120,7,-116,120,19,-113,120,19,-116,120,7,-116,129,19,-116,129,19,-113,129,7,-116,129,19,-113,129,7,-113,129,7,-116,120,19,-116,120,19,-116,129,7,-116,120,19,-116,129,7,-116,129,19,-113,120,7,-113,120,7,-113,129,19,-113,120,7,-113,129,19,-113,129,7,-116,120,7,-116,129,7,-113,129,7,-116,120,7,-113,129,7,-113,120,19,-116,120,19,-113,120,19,-113,129,19,-116,120,19,-113,129,19,-116,129],
[70,"messing",-19,-115,130,-19,-113,130,-15,-113,130,-19,-115,130,-15,-113,130,-15,-115,130,-19,-115,134,-15,-115,134,-15,-113,134,-19,-115,134,-15,-113,134,-19,-113,134,-19,-115,130,-15,-115,130,-15,-115,134,-19,-115,130,-15,-115,134,-19,-115,134,-15,-113,130,-19,-113,130,-19,-113,134,-15,-113,130,-19,-113,134,-15,-113,134,-19,-115,130,-19,-115,134,-19,-113,134,-19,-115,130,-19,-113,134,-19,-113,130,-15,-115,130,-15,-113,130,-15,-113,134,-15,-115,130,-15,-113,134,-15,-115,134],
[71,"uniform_d",18,-125,128,19,-130,128,17,-130,140,18,-125,128,17,-130,140,16,-125,140,16,-125,140,17,-130,140,16,-130,143,16,-125,140,16,-130,143,15,-125,143,15,-120,128,18,-125,128,16,-125,140,15,-120,128,16,-125,140,14,-121,140,14,-121,140,16,-125,140,15,-125,143,14,-121,140,15,-125,143,13,-121,143,11,-116,128,15,-120,128,14,-121,140,11,-116,128,14,-121,140,10,-117,140,10,-117,140,14,-121,140,13,-121,143,10,-117,140,13,-121,143,10,-118,143,6,-114,128,11,-116,128,10,-117,140,6,-114,128,10,-117,140,5,-115,140,5,-115,140,10,-117,140,10,-118,143,5,-115,140,10,-118,143,5,-116,143,0,-113,128,6,-114,128,5,-115,140,0,-113,128,5,-115,140,0,-114,140,0,-114,140,5,-115,140,5,-116,143,0,-114,140,5,-116,143,0,-115,143,-6,-114,128,0,-113,128,0,-114,140,-6,-114,128,0,-114,140,-5,-115,140,-5,-115,140,0,-114,140,0,-115,143,-5,-115,140,0,-115,143,-5,-116,143,-11,-116,128,-6,-114,128,-5,-115,140,-11,-116,128,-5,-115,140,-10,-117,140,-10,-117,140,-5,-115,140,-5,-116,143,-10,-117,140,-5,-116,143,-9,-118,143,-15,-120,128,-11,-116,128,-10,-117,140,-15,-120,128,-10,-117,140,-14,-121,140,-14,-121,140,-10,-117,140,-9,-118,143,-14,-121,140,-9,-118,143,-13,-121,143,-18,-125,128,-15,-120,128,-14,-121,140,-18,-125,128,-14,-121,140,-16,-125,140,-16,-125,140,-14,-121,140,-13,-121,143,-16,-125,140,-13,-121,143,-15,-125,143,-18,-130,128,-18,-125,128,-16,-125,140,-18,-130,128,-16,-125,140,-17,-130,140,-17,-130,140,-16,-125,140,-15,-125,143,-17,-130,140,-15,-125,143,-16,-130,143,-18,-135,128,-18,-130,128,-17,-130,140,-18,-135,128,-17,-130,140,-16,-135,140,-16,-135,140,-17,-130,140,-16,-130,143,-16,-135,140,-16,-130,143,-15,-135,143,-15,-140,128,-18,-135,128,-16,-135,140,-15,-140,128,-16,-135,140,-14,-139,140,-14,-139,140,-16,-135,140,-15,-135,143,-14,-139,140,-15,-135,143,-13,-139,143],
[72,"torni",-16,-161,94,-16,-143,94,16,-143,94,-16,-161,94,16,-143,94,16,-161,94,-16,-161,131,16,-161,131,16,-143,131,-16,-161,131,16,-143,131,-16,-143,131,-16,-161,94,16,-161,94,16,-161,131,-16,-161,94,16,-161,131,-16,-161,131,16,-143,94,-16,-143,94,-16,-143,131,16,-143,94,-16,-143,131,16,-143,131,-16,-161,94,-16,-161,131,-16,-143,131,-16,-161,94,-16,-143,131,-16,-143,94,16,-161,94,16,-143,94,16,-143,131,16,-161,94,16,-143,131,16,-161,131],
[73,"torni",9,-138,135,7,-138,139,7,-166,139,9,-138,135,7,-166,139,9,-166,135,0,-166,135,9,-166,135,7,-166,139,0,-138,135,7,-138,139,9,-138,135,7,-138,139,3,-138,141,3,-166,141,7,-138,139,3,-166,141,7,-166,139,0,-166,135,7,-166,139,3,-166,141,0,-138,135,3,-138,141,7,-138,139,3,-138,141,-3,-138,141,-3,-166,141,3,-138,141,-3,-166,141,3,-166,141,0,-166,135,3,-166,141,-3,-166,141,0,-138,135,-3,-138,141,3,-138,141,-3,-138,141,-7,-138,139,-7,-166,139,-3,-138,141,-7,-166,139,-3,-166,141,0,-166,135,-3,-166,141,-7,-166,139,0,-138,135,-7,-138,139,-3,-138,141,-7,-138,139,-9,-138,135,-9,-166,135,-7,-138,139,-9,-166,135,-7,-166,139,0,-166,135,-7,-166,139,-9,-166,135,0,-138,135,-9,-138,135,-7,-138,139,-9,-138,135,-7,-138,131,-7,-166,131,-9,-138,135,-7,-166,131,-9,-166,135,0,-166,135,-9,-166,135,-7,-166,131,0,-138,135,-7,-138,131,-9,-138,135,-7,-138,131,-3,-138,128,-3,-166,128,-7,-138,131,-3,-166,128,-7,-166,131,0,-166,135,-7,-166,131,-3,-166,128,0,-138,135,-3,-138,128,-7,-138,131,-3,-138,128,3,-138,128,3,-166,128,-3,-138,128,3,-166,128,-3,-166,128,0,-166,135,-3,-166,128,3,-166,128,0,-138,135,3,-138,128,-3,-138,128,3,-138,128,7,-138,131,7,-166,131,3,-138,128,7,-166,131,3,-166,128,0,-166,135,3,-166,128,7,-166,131,0,-138,135,7,-138,131,3,-138,128,7,-138,131,9,-138,135,9,-166,135,7,-138,131,9,-166,135,7,-166,131,0,-166,135,7,-166,131,9,-166,135,0,-138,135,9,-138,135,7,-138,131],
[74,"uniform_d",-35,-133,142,-17,-121,142,-17,-133,142,-35,-133,142,-35,-121,142,-17,-121,142,-35,-133,145,-17,-133,145,-17,-121,145,-35,-133,145,-17,-121,145,-35,-121,145,-35,-133,142,-17,-133,142,-17,-133,145,-35,-133,142,-17,-133,145,-35,-133,145,-17,-121,142,-35,-121,145,-17,-121,145,-17,-121,142,-17,-121,145,-17,-133,145,-35,-133,142,-35,-133,145,-35,-121,145,-35,-133,142,-35,-121,145,-35,-121,142,-17,-133,142,-17,-121,142,-17,-121,145,-17,-133,142,-17,-121,145,-17,-133,145],
[75,"uniform_d",17,-133,142,35,-121,142,35,-133,142,17,-133,142,17,-121,142,35,-121,142,17,-133,145,35,-133,145,35,-121,145,17,-133,145,35,-121,145,17,-121,145,17,-133,142,35,-133,142,35,-133,145,17,-133,142,35,-133,145,17,-133,145,35,-121,142,17,-121,145,35,-121,145,35,-121,142,35,-121,145,35,-133,145,17,-133,142,17,-133,145,17,-121,145,17,-133,142,17,-121,145,17,-121,142,35,-133,142,35,-121,142,35,-121,145,35,-133,142,35,-121,145,35,-133,145],
[76,"uniform",-27,-133,140,-30,-132,141,-37,-132,114,-27,-133,140,-37,-132,114,-34,-133,113,-34,-127,113,-34,-133,113,-37,-132,114,-27,-127,140,-30,-132,141,-27,-133,140,-30,-132,141,-32,-129,141,-39,-129,115,-30,-132,141,-39,-129,115,-37,-132,114,-34,-127,113,-37,-132,114,-39,-129,115,-27,-127,140,-32,-129,141,-30,-132,141,-32,-129,141,-32,-125,141,-39,-125,115,-32,-129,141,-39,-125,115,-39,-129,115,-34,-127,113,-39,-129,115,-39,-125,115,-27,-127,140,-32,-125,141,-32,-129,141,-32,-125,141,-30,-122,141,-37,-122,114,-32,-125,141,-37,-122,114,-39,-125,115,-34,-127,113,-39,-125,115,-37,-122,114,-27,-127,140,-30,-122,141,-32,-125,141,-30,-122,141,-27,-121,140,-34,-121,113,-30,-122,141,-34,-121,113,-37,-122,114,-34,-127,113,-37,-122,114,-34,-121,113,-27,-127,140,-27,-121,140,-30,-122,141,-27,-121,140,-24,-122,139,-23,-122,112,-27,-121,140,-23,-122,112,-34,-121,113,-34,-127,113,-34,-121,113,-23,-122,112,-27,-127,140,-24,-122,139,-27,-121,140,-24,-122,139,-21,-125,139,-23,-125,112,-24,-122,139,-23,-125,112,-23,-122,112,-34,-127,113,-23,-122,112,-23,-125,112,-27,-127,140,-21,-125,139,-24,-122,139,-21,-125,139,-21,-129,139,-23,-129,112,-21,-125,139,-23,-129,112,-23,-125,112,-34,-127,113,-23,-125,112,-23,-129,112,-27,-127,140,-21,-129,139,-21,-125,139,-21,-129,139,-24,-132,139,-23,-132,112,-21,-129,139,-23,-132,112,-23,-129,112,-34,-127,113,-23,-129,112,-23,-132,112,-27,-127,140,-24,-132,139,-21,-129,139,-24,-132,139,-27,-133,140,-34,-133,113,-24,-132,139,-34,-133,113,-23,-132,112,-34,-127,113,-23,-132,112,-34,-133,113,-27,-127,140,-27,-133,140,-24,-132,139],
[77,"uniform",-34,-125,108,-37,-124,110,-25,-108,116,-34,-125,108,-25,-108,116,-22,-109,114,-22,-111,119,-22,-109,114,-25,-108,116,-34,-127,113,-37,-124,110,-34,-125,108,-37,-124,110,-38,-124,113,-26,-107,119,-37,-124,110,-26,-107,119,-25,-108,116,-22,-111,119,-25,-108,116,-26,-107,119,-34,-127,113,-38,-124,113,-37,-124,110,-38,-124,113,-38,-125,116,-26,-109,122,-38,-124,113,-26,-109,122,-26,-107,119,-22,-111,119,-26,-107,119,-26,-109,122,-34,-127,113,-38,-125,116,-38,-124,113,-38,-125,116,-37,-127,118,-25,-111,124,-38,-125,116,-25,-111,124,-26,-109,122,-22,-111,119,-26,-109,122,-25,-111,124,-34,-127,113,-37,-127,118,-38,-125,116,-37,-127,118,-34,-129,118,-22,-113,124,-37,-127,118,-22,-113,124,-25,-111,124,-22,-111,119,-25,-111,124,-22,-113,124,-34,-127,113,-34,-129,118,-37,-127,118,-34,-129,118,-23,-130,117,-19,-114,123,-34,-129,118,-19,-114,123,-22,-113,124,-22,-111,119,-22,-113,124,-19,-114,123,-34,-127,113,-23,-130,117,-34,-129,118,-23,-130,117,-23,-130,114,-18,-114,120,-23,-130,117,-18,-114,120,-19,-114,123,-22,-111,119,-19,-114,123,-18,-114,120,-34,-127,113,-23,-130,114,-23,-130,117,-23,-130,114,-23,-129,110,-18,-113,116,-23,-130,114,-18,-113,116,-18,-114,120,-22,-111,119,-18,-114,120,-18,-113,116,-34,-127,113,-23,-129,110,-23,-130,114,-23,-129,110,-23,-127,108,-19,-111,114,-23,-129,110,-19,-111,114,-18,-113,116,-22,-111,119,-18,-113,116,-19,-111,114,-34,-127,113,-23,-127,108,-23,-129,110,-23,-127,108,-34,-125,108,-22,-109,114,-23,-127,108,-22,-109,114,-19,-111,114,-22,-111,119,-19,-111,114,-22,-109,114,-34,-127,113,-34,-125,108,-23,-127,108],
[78,"haut",-21,-110,109,-18,-107,109,-17,-110,110,-21,-110,109,-21,-106,109,-18,-107,109,-21,-110,109,-24,-107,109,-21,-106,109,-21,-110,109,-25,-110,110,-24,-107,109,-21,-110,109,-24,-113,111,-25,-110,110,-21,-110,109,-21,-114,111,-24,-113,111,-21,-110,109,-18,-113,111,-21,-114,111,-21,-110,109,-17,-110,110,-18,-113,111,-17,-110,110,-18,-107,109,-15,-104,111,-17,-110,110,-15,-104,111,-13,-110,112,-18,-107,109,-21,-106,109,-21,-102,110,-18,-107,109,-21,-102,110,-15,-104,111,-21,-106,109,-24,-107,109,-27,-104,111,-21,-106,109,-27,-104,111,-21,-102,110,-24,-107,109,-25,-110,110,-29,-110,112,-24,-107,109,-29,-110,112,-27,-104,111,-25,-110,110,-24,-113,111,-27,-115,114,-25,-110,110,-27,-115,114,-29,-110,112,-24,-113,111,-21,-114,111,-21,-117,114,-24,-113,111,-21,-117,114,-27,-115,114,-21,-114,111,-18,-113,111,-15,-115,114,-21,-114,111,-15,-115,114,-21,-117,114,-18,-113,111,-17,-110,110,-13,-110,112,-18,-113,111,-13,-110,112,-15,-115,114,-13,-110,112,-15,-104,111,-14,-102,114,-13,-110,112,-14,-102,114,-11,-109,116,-15,-104,111,-21,-102,110,-21,-99,113,-15,-104,111,-21,-99,113,-14,-102,114,-21,-102,110,-27,-104,111,-28,-102,114,-21,-102,110,-28,-102,114,-21,-99,113,-27,-104,111,-29,-110,112,-31,-109,116,-27,-104,111,-31,-109,116,-28,-102,114,-29,-110,112,-27,-115,114,-28,-116,118,-29,-110,112,-28,-116,118,-31,-109,116,-27,-115,114,-21,-117,114,-21,-119,119,-27,-115,114,-21,-119,119,-28,-116,118,-21,-117,114,-15,-115,114,-14,-116,118,-21,-117,114,-14,-116,118,-21,-119,119,-15,-115,114,-13,-110,112,-11,-109,116,-15,-115,114,-11,-109,116,-14,-116,118,-11,-109,116,-14,-102,114,-13,-100,118,-11,-109,116,-13,-100,118,-10,-108,120,-14,-102,114,-21,-99,113,-21,-97,117,-14,-102,114,-21,-97,117,-13,-100,118,-21,-99,113,-28,-102,114,-29,-100,118,-21,-99,113,-29,-100,118,-21,-97,117,-28,-102,114,-31,-109,116,-32,-108,120,-28,-102,114,-32,-108,120,-29,-100,118,-31,-109,116,-28,-116,118,-29,-115,122,-31,-109,116,-29,-115,122,-32,-108,120,-28,-116,118,-21,-119,119,-21,-118,123,-28,-116,118,-21,-118,123,-29,-115,122,-21,-119,119,-14,-116,118,-13,-115,122,-21,-119,119,-13,-115,122,-21,-118,123,-14,-116,118,-11,-109,116,-10,-108,120,-14,-116,118,-10,-108,120,-13,-115,122,-10,-108,120,-13,-100,118,-14,-102,114,-13,-100,118,-21,-97,117,-21,-99,113,-21,-97,117,-29,-100,118,-28,-102,114,-29,-100,118,-32,-108,120,-31,-109,116,-32,-108,120,-29,-115,122,-28,-116,118,-29,-115,122,-21,-118,123,-21,-119,119,-21,-118,123,-13,-115,122,-14,-116,118,-13,-115,122,-10,-108,120,-11,-109,116,-21,-108,120,-29,-115,122,-21,-118,123,-21,-108,120,-21,-118,123,-13,-115,122,-21,-108,120,-13,-115,122,-10,-108,120,-21,-108,120,-10,-108,120,-13,-100,118,-21,-108,120,-13,-100,118,-21,-97,117,-21,-108,120,-21,-97,117,-29,-100,118,-21,-108,120,-29,-100,118,-32,-108,120,-21,-108,120,-32,-108,120,-29,-115,122],
[79,"uniform",27,-133,140,24,-132,139,23,-132,112,27,-133,140,23,-132,112,34,-133,113,34,-127,113,34,-133,113,23,-132,112,27,-127,140,24,-132,139,27,-133,140,24,-132,139,22,-129,139,23,-129,112,24,-132,139,23,-129,112,23,-132,112,34,-127,113,23,-132,112,23,-129,112,27,-127,140,22,-129,139,24,-132,139,22,-129,139,22,-125,139,23,-125,112,22,-129,139,23,-125,112,23,-129,112,34,-127,113,23,-129,112,23,-125,112,27,-127,140,22,-125,139,22,-129,139,22,-125,139,24,-122,139,23,-122,112,22,-125,139,23,-122,112,23,-125,112,34,-127,113,23,-125,112,23,-122,112,27,-127,140,24,-122,139,22,-125,139,24,-122,139,27,-121,140,34,-121,113,24,-122,139,34,-121,113,23,-122,112,34,-127,113,23,-122,112,34,-121,113,27,-127,140,27,-121,140,24,-122,139,27,-121,140,30,-122,141,37,-122,114,27,-121,140,37,-122,114,34,-121,113,34,-127,113,34,-121,113,37,-122,114,27,-127,140,30,-122,141,27,-121,140,30,-122,141,33,-125,141,40,-125,115,30,-122,141,40,-125,115,37,-122,114,34,-127,113,37,-122,114,40,-125,115,27,-127,140,33,-125,141,30,-122,141,33,-125,141,33,-129,141,40,-129,115,33,-125,141,40,-129,115,40,-125,115,34,-127,113,40,-125,115,40,-129,115,27,-127,140,33,-129,141,33,-125,141,33,-129,141,30,-132,141,37,-132,114,33,-129,141,37,-132,114,40,-129,115,34,-127,113,40,-129,115,37,-132,114,27,-127,140,30,-132,141,33,-129,141,30,-132,141,27,-133,140,34,-133,113,30,-132,141,34,-133,113,37,-132,114,34,-127,113,37,-132,114,34,-133,113,27,-127,140,27,-133,140,30,-132,141],
[80,"uniform",34,-125,108,23,-127,108,19,-111,114,34,-125,108,19,-111,114,22,-109,114,22,-111,119,22,-109,114,19,-111,114,34,-127,113,23,-127,108,34,-125,108,23,-127,108,23,-129,110,18,-113,116,23,-127,108,18,-113,116,19,-111,114,22,-111,119,19,-111,114,18,-113,116,34,-127,113,23,-129,110,23,-127,108,23,-129,110,23,-130,114,18,-114,120,23,-129,110,18,-114,120,18,-113,116,22,-111,119,18,-113,116,18,-114,120,34,-127,113,23,-130,114,23,-129,110,23,-130,114,23,-130,117,19,-114,123,23,-130,114,19,-114,123,18,-114,120,22,-111,119,18,-114,120,19,-114,123,34,-127,113,23,-130,117,23,-130,114,23,-130,117,34,-129,118,22,-113,124,23,-130,117,22,-113,124,19,-114,123,22,-111,119,19,-114,123,22,-113,124,34,-127,113,34,-129,118,23,-130,117,34,-129,118,37,-127,118,25,-111,124,34,-129,118,25,-111,124,22,-113,124,22,-111,119,22,-113,124,25,-111,124,34,-127,113,37,-127,118,34,-129,118,37,-127,118,38,-125,116,26,-109,122,37,-127,118,26,-109,122,25,-111,124,22,-111,119,25,-111,124,26,-109,122,34,-127,113,38,-125,116,37,-127,118,38,-125,116,38,-124,113,26,-107,119,38,-125,116,26,-107,119,26,-109,122,22,-111,119,26,-109,122,26,-107,119,34,-127,113,38,-124,113,38,-125,116,38,-124,113,37,-124,110,25,-108,116,38,-124,113,25,-108,116,26,-107,119,22,-111,119,26,-107,119,25,-108,116,34,-127,113,37,-124,110,38,-124,113,37,-124,110,34,-125,108,22,-109,114,37,-124,110,22,-109,114,25,-108,116,22,-111,119,25,-108,116,22,-109,114,34,-127,113,34,-125,108,37,-124,110],
[81,"haut",21,-110,109,24,-107,109,25,-110,110,21,-110,109,21,-106,109,24,-107,109,21,-110,109,18,-107,109,21,-106,109,21,-110,109,17,-110,110,18,-107,109,21,-110,109,18,-113,111,17,-110,110,21,-110,109,21,-114,111,18,-113,111,21,-110,109,24,-113,111,21,-114,111,21,-110,109,25,-110,110,24,-113,111,25,-110,110,24,-107,109,27,-104,111,25,-110,110,27,-104,111,29,-110,112,24,-107,109,21,-106,109,21,-102,110,24,-107,109,21,-102,110,27,-104,111,21,-106,109,18,-107,109,15,-104,111,21,-106,109,15,-104,111,21,-102,110,18,-107,109,17,-110,110,13,-110,112,18,-107,109,13,-110,112,15,-104,111,17,-110,110,18,-113,111,15,-115,114,17,-110,110,15,-115,114,13,-110,112,18,-113,111,21,-114,111,21,-117,114,18,-113,111,21,-117,114,15,-115,114,21,-114,111,24,-113,111,27,-115,114,21,-114,111,27,-115,114,21,-117,114,24,-113,111,25,-110,110,29,-110,112,24,-113,111,29,-110,112,27,-115,114,29,-110,112,27,-104,111,28,-102,114,29,-110,112,28,-102,114,31,-109,116,27,-104,111,21,-102,110,21,-99,113,27,-104,111,21,-99,113,28,-102,114,21,-102,110,15,-104,111,14,-102,114,21,-102,110,14,-102,114,21,-99,113,15,-104,111,13,-110,112,11,-109,116,15,-104,111,11,-109,116,14,-102,114,13,-110,112,15,-115,114,14,-116,118,13,-110,112,14,-116,118,11,-109,116,15,-115,114,21,-117,114,21,-119,119,15,-115,114,21,-119,119,14,-116,118,21,-117,114,27,-115,114,28,-116,118,21,-117,114,28,-116,118,21,-119,119,27,-115,114,29,-110,112,31,-109,116,27,-115,114,31,-109,116,28,-116,118,31,-109,116,28,-102,114,29,-100,118,31,-109,116,29,-100,118,32,-108,120,28,-102,114,21,-99,113,21,-97,117,28,-102,114,21,-97,117,29,-100,118,21,-99,113,14,-102,114,13,-100,118,21,-99,113,13,-100,118,21,-97,117,14,-102,114,11,-109,116,10,-108,120,14,-102,114,10,-108,120,13,-100,118,11,-109,116,14,-116,118,13,-115,122,11,-109,116,13,-115,122,10,-108,120,14,-116,118,21,-119,119,21,-118,123,14,-116,118,21,-118,123,13,-115,122,21,-119,119,28,-116,118,29,-115,122,21,-119,119,29,-115,122,21,-118,123,28,-116,118,31,-109,116,32,-108,120,28,-116,118,32,-108,120,29,-115,122,32,-108,120,29,-100,118,28,-102,114,29,-100,118,21,-97,117,21,-99,113,21,-97,117,13,-100,118,14,-102,114,13,-100,118,10,-108,120,11,-109,116,10,-108,120,13,-115,122,14,-116,118,13,-115,122,21,-118,123,21,-119,119,21,-118,123,29,-115,122,28,-116,118,29,-115,122,32,-108,120,31,-109,116,21,-108,120,13,-115,122,21,-118,123,21,-108,120,21,-118,123,29,-115,122,21,-108,120,29,-115,122,32,-108,120,21,-108,120,32,-108,120,29,-100,118,21,-108,120,29,-100,118,21,-97,117,21,-108,120,21,-97,117,13,-100,118,21,-108,120,13,-100,118,10,-108,120,21,-108,120,10,-108,120,13,-115,122],
[82,"haut",14,-131,130,13,-128,130,11,-129,142,14,-131,130,11,-129,142,12,-130,142,13,-128,130,11,-126,130,9,-127,142,13,-128,130,9,-127,142,11,-129,142,11,-126,130,8,-124,130,7,-126,142,11,-126,130,7,-126,142,9,-127,142,8,-124,130,4,-123,130,4,-126,142,8,-124,130,4,-126,142,7,-126,142,4,-123,130,0,-122,130,0,-126,142,4,-123,130,0,-126,142,4,-126,142,0,-122,130,-4,-123,130,-4,-126,142,0,-122,130,-4,-126,142,0,-126,142,-4,-123,130,-8,-124,130,-7,-126,142,-4,-123,130,-7,-126,142,-4,-126,142,-8,-124,130,-11,-126,130,-9,-127,142,-8,-124,130,-9,-127,142,-7,-126,142,-11,-126,130,-13,-128,130,-11,-129,142,-11,-126,130,-11,-129,142,-9,-127,142,-13,-128,130,-14,-131,130,-11,-130,142,-13,-128,130,-11,-130,142,-11,-129,142,-14,-131,130,-13,-135,130,-11,-134,142,-14,-131,130,-11,-134,142,-11,-130,142,-13,-135,130,-11,-139,130,-9,-138,142,-13,-135,130,-9,-138,142,-11,-134,142,-11,-139,130,-8,-142,130,-7,-141,142,-11,-139,130,-7,-141,142,-9,-138,142,-8,-142,130,-4,-144,130,-4,-143,142,-8,-142,130,-4,-143,142,-7,-141,142,-4,-144,130,0,-145,130,0,-144,142,-4,-144,130,0,-144,142,-4,-143,142,0,-145,130,4,-144,130,4,-143,142,0,-145,130,4,-143,142,0,-144,142,4,-144,130,8,-142,130,7,-141,142,4,-144,130,7,-141,142,4,-143,142,8,-142,130,11,-139,130,9,-138,142,8,-142,130,9,-138,142,7,-141,142,11,-139,130,13,-135,130,11,-134,142,11,-139,130,11,-134,142,9,-138,142,13,-135,130,14,-131,130,12,-130,142,13,-135,130,12,-130,142,11,-134,142,12,-130,142,11,-129,142,9,-129,151,12,-130,142,9,-129,151,9,-130,151,11,-129,142,9,-127,142,7,-128,151,11,-129,142,7,-128,151,9,-129,151,9,-127,142,7,-126,142,5,-128,151,9,-127,142,5,-128,151,7,-128,151,7,-126,142,4,-126,142,3,-127,151,7,-126,142,3,-127,151,5,-128,151,4,-126,142,0,-126,142,0,-127,151,4,-126,142,0,-127,151,3,-127,151,0,-126,142,-4,-126,142,-3,-127,151,0,-126,142,-3,-127,151,0,-127,151,-4,-126,142,-7,-126,142,-5,-128,151,-4,-126,142,-5,-128,151,-3,-127,151,-7,-126,142,-9,-127,142,-7,-128,151,-7,-126,142,-7,-128,151,-5,-128,151,-9,-127,142,-11,-129,142,-9,-129,151,-9,-127,142,-9,-129,151,-7,-128,151,-11,-129,142,-11,-130,142,-9,-130,151,-11,-129,142,-9,-130,151,-9,-129,151,-11,-130,142,-11,-134,142,-9,-134,151,-11,-130,142,-9,-134,151,-9,-130,151,-11,-134,142,-9,-138,142,-7,-138,151,-11,-134,142,-7,-138,151,-9,-134,151,-9,-138,142,-7,-141,142,-5,-140,151,-9,-138,142,-5,-140,151,-7,-138,151,-7,-141,142,-4,-143,142,-3,-142,151,-7,-141,142,-3,-142,151,-5,-140,151,-4,-143,142,0,-144,142,0,-143,151,-4,-143,142,0,-143,151,-3,-142,151,0,-144,142,4,-143,142,3,-142,151,0,-144,142,3,-142,151,0,-143,151,4,-143,142,7,-141,142,5,-140,151,4,-143,142,5,-140,151,3,-142,151,7,-141,142,9,-138,142,7,-138,151,7,-141,142,7,-138,151,5,-140,151,9,-138,142,11,-134,142,9,-134,151,9,-138,142,9,-134,151,7,-138,151,11,-134,142,12,-130,142,9,-130,151,11,-134,142,9,-130,151,9,-134,151,9,-130,151,9,-129,151,8,-128,162,9,-130,151,8,-128,162,9,-130,162,9,-129,151,7,-128,151,7,-125,162,9,-129,151,7,-125,162,8,-128,162,7,-128,151,5,-128,151,5,-124,162,7,-128,151,5,-124,162,7,-125,162,5,-128,151,3,-127,151,3,-123,162,5,-128,151,3,-123,162,5,-124,162,3,-127,151,0,-127,151,0,-122,162,3,-127,151,0,-122,162,3,-123,162,0,-127,151,-3,-127,151,-3,-123,162,0,-127,151,-3,-123,162,0,-122,162,-3,-127,151,-5,-128,151,-5,-124,162,-3,-127,151,-5,-124,162,-3,-123,162,-5,-128,151,-7,-128,151,-7,-125,162,-5,-128,151,-7,-125,162,-5,-124,162,-7,-128,151,-9,-129,151,-8,-128,162,-7,-128,151,-8,-128,162,-7,-125,162,-9,-129,151,-9,-130,151,-8,-130,162,-9,-129,151,-8,-130,162,-8,-128,162,-9,-130,151,-9,-134,151,-8,-134,162,-9,-130,151,-8,-134,162,-8,-130,162,-9,-134,151,-7,-138,151,-7,-138,162,-9,-134,151,-7,-138,162,-8,-134,162,-7,-138,151,-5,-140,151,-5,-140,162,-7,-138,151,-5,-140,162,-7,-138,162,-5,-140,151,-3,-142,151,-3,-142,162,-5,-140,151,-3,-142,162,-5,-140,162,-3,-142,151,0,-143,151,0,-143,162,-3,-142,151,0,-143,162,-3,-142,162,0,-143,151,3,-142,151,3,-142,162,0,-143,151,3,-142,162,0,-143,162,3,-142,151,5,-140,151,5,-140,162,3,-142,151,5,-140,162,3,-142,162,5,-140,151,7,-138,151,7,-138,162,5,-140,151,7,-138,162,5,-140,162,7,-138,151,9,-134,151,8,-134,162,7,-138,151,8,-134,162,7,-138,162,9,-134,151,9,-130,151,9,-130,162,9,-134,151,9,-130,162,8,-134,162],
[83,"haut",0,-129,151,4,-127,152,5,-129,152,0,-129,151,2,-125,152,4,-127,152,0,-129,151,0,-124,152,2,-125,152,0,-129,151,-2,-125,152,0,-124,152,0,-129,151,-4,-127,152,-2,-125,152,0,-129,151,-4,-129,152,-4,-127,152,0,-129,151,-4,-131,152,-4,-129,152,0,-129,151,-2,-133,152,-4,-131,152,0,-129,151,0,-134,152,-2,-133,152,0,-129,151,2,-133,152,0,-134,152,0,-129,151,4,-131,152,2,-133,152,0,-129,151,5,-129,152,4,-131,152,5,-129,152,4,-127,152,8,-125,155,5,-129,152,8,-125,155,9,-129,155,4,-127,152,2,-125,152,4,-121,155,4,-127,152,4,-121,155,8,-125,155,2,-125,152,0,-124,152,0,-120,155,2,-125,152,0,-120,155,4,-121,155,0,-124,152,-2,-125,152,-4,-121,155,0,-124,152,-4,-121,155,0,-120,155,-2,-125,152,-4,-127,152,-7,-125,155,-2,-125,152,-7,-125,155,-4,-121,155,-4,-127,152,-4,-129,152,-9,-129,155,-4,-127,152,-9,-129,155,-7,-125,155,-4,-129,152,-4,-131,152,-7,-133,155,-4,-129,152,-7,-133,155,-9,-129,155,-4,-131,152,-2,-133,152,-4,-137,155,-4,-131,152,-4,-137,155,-7,-133,155,-2,-133,152,0,-134,152,0,-138,155,-2,-133,152,0,-138,155,-4,-137,155,0,-134,152,2,-133,152,4,-137,155,0,-134,152,4,-137,155,0,-138,155,2,-133,152,4,-131,152,8,-133,155,2,-133,152,8,-133,155,4,-137,155,4,-131,152,5,-129,152,9,-129,155,4,-131,152,9,-129,155,8,-133,155,9,-129,155,8,-125,155,11,-123,160,9,-129,155,11,-123,160,12,-129,160,8,-125,155,4,-121,155,6,-118,160,8,-125,155,6,-118,160,11,-123,160,4,-121,155,0,-120,155,0,-116,160,4,-121,155,0,-116,160,6,-118,160,0,-120,155,-4,-121,155,-6,-118,160,0,-120,155,-6,-118,160,0,-116,160,-4,-121,155,-7,-125,155,-11,-123,160,-4,-121,155,-11,-123,160,-6,-118,160,-7,-125,155,-9,-129,155,-12,-129,160,-7,-125,155,-12,-129,160,-11,-123,160,-9,-129,155,-7,-133,155,-11,-135,160,-9,-129,155,-11,-135,160,-12,-129,160,-7,-133,155,-4,-137,155,-6,-140,160,-7,-133,155,-6,-140,160,-11,-135,160,-4,-137,155,0,-138,155,0,-142,160,-4,-137,155,0,-142,160,-6,-140,160,0,-138,155,4,-137,155,6,-140,160,0,-138,155,6,-140,160,0,-142,160,4,-137,155,8,-133,155,11,-135,160,4,-137,155,11,-135,160,6,-140,160,8,-133,155,9,-129,155,12,-129,160,8,-133,155,12,-129,160,11,-135,160,12,-129,160,11,-123,160,13,-121,166,12,-129,160,13,-121,166,15,-129,166,11,-123,160,6,-118,160,8,-115,166,11,-123,160,8,-115,166,13,-121,166,6,-118,160,0,-116,160,0,-113,166,6,-118,160,0,-113,166,8,-115,166,0,-116,160,-6,-118,160,-7,-115,166,0,-116,160,-7,-115,166,0,-113,166,-6,-118,160,-11,-123,160,-13,-121,166,-6,-118,160,-13,-121,166,-7,-115,166,-11,-123,160,-12,-129,160,-15,-129,166,-11,-123,160,-15,-129,166,-13,-121,166,-12,-129,160,-11,-135,160,-13,-137,166,-12,-129,160,-13,-137,166,-15,-129,166,-11,-135,160,-6,-140,160,-7,-143,166,-11,-135,160,-7,-143,166,-13,-137,166,-6,-140,160,0,-142,160,0,-145,166,-6,-140,160,0,-145,166,-7,-143,166,0,-142,160,6,-140,160,8,-143,166,0,-142,160,8,-143,166,0,-145,166,6,-140,160,11,-135,160,13,-137,166,6,-140,160,13,-137,166,8,-143,166,11,-135,160,12,-129,160,15,-129,166,11,-135,160,15,-129,166,13,-137,166,15,-129,166,13,-121,166,14,-120,173,15,-129,166,14,-120,173,17,-129,173,13,-121,166,8,-115,166,8,-114,173,13,-121,166,8,-114,173,14,-120,173,8,-115,166,0,-113,166,0,-111,173,8,-115,166,0,-111,173,8,-114,173,0,-113,166,-7,-115,166,-8,-114,173,0,-113,166,-8,-114,173,0,-111,173,-7,-115,166,-13,-121,166,-14,-120,173,-7,-115,166,-14,-120,173,-8,-114,173,-13,-121,166,-15,-129,166,-17,-129,173,-13,-121,166,-17,-129,173,-14,-120,173,-15,-129,166,-13,-137,166,-14,-138,173,-15,-129,166,-14,-138,173,-17,-129,173,-13,-137,166,-7,-143,166,-8,-144,173,-13,-137,166,-8,-144,173,-14,-138,173,-7,-143,166,0,-145,166,0,-146,173,-7,-143,166,0,-146,173,-8,-144,173,0,-145,166,8,-143,166,8,-144,173,0,-145,166,8,-144,173,0,-146,173,8,-143,166,13,-137,166,14,-138,173,8,-143,166,14,-138,173,8,-144,173,13,-137,166,15,-129,166,17,-129,173,13,-137,166,17,-129,173,14,-138,173,17,-129,173,14,-120,173,11,-123,181,17,-129,173,11,-123,181,12,-129,181,14,-120,173,8,-114,173,6,-118,181,14,-120,173,6,-118,181,11,-123,181,8,-114,173,0,-111,173,0,-116,181,8,-114,173,0,-116,181,6,-118,181,0,-111,173,-8,-114,173,-6,-118,181,0,-111,173,-6,-118,181,0,-116,181,-8,-114,173,-14,-120,173,-11,-123,181,-8,-114,173,-11,-123,181,-6,-118,181,-14,-120,173,-17,-129,173,-12,-129,181,-14,-120,173,-12,-129,181,-11,-123,181,-17,-129,173,-14,-138,173,-11,-135,181,-17,-129,173,-11,-135,181,-12,-129,181,-14,-138,173,-8,-144,173,-6,-140,181,-14,-138,173,-6,-140,181,-11,-135,181,-8,-144,173,0,-146,173,0,-142,181,-8,-144,173,0,-142,181,-6,-140,181,0,-146,173,8,-144,173,6,-140,181,0,-146,173,6,-140,181,0,-142,181,8,-144,173,14,-138,173,11,-135,181,8,-144,173,11,-135,181,6,-140,181,14,-138,173,17,-129,173,12,-129,181,14,-138,173,12,-129,181,11,-135,181,12,-129,181,11,-123,181,14,-120,173,11,-123,181,6,-118,181,8,-114,173,6,-118,181,0,-116,181,0,-111,173,0,-116,181,-6,-118,181,-8,-114,173,-6,-118,181,-11,-123,181,-14,-120,173,-11,-123,181,-12,-129,181,-17,-129,173,-12,-129,181,-11,-135,181,-14,-138,173,-11,-135,181,-6,-140,181,-8,-144,173,-6,-140,181,0,-142,181,0,-146,173,0,-142,181,6,-140,181,8,-144,173,6,-140,181,11,-135,181,14,-138,173,11,-135,181,12,-129,181,17,-129,173],
[84,"haut",-16,-129,164,-16,-128,165,-15,-129,165,-16,-129,164,-17,-128,165,-16,-128,165,-16,-129,164,-18,-129,165,-17,-128,165,-16,-129,164,-17,-130,165,-18,-129,165,-16,-129,164,-16,-130,165,-17,-130,165,-16,-129,164,-15,-129,165,-16,-130,165,-15,-129,165,-16,-128,165,-15,-127,166,-15,-129,165,-15,-127,166,-14,-129,166,-16,-128,165,-17,-128,165,-18,-127,166,-16,-128,165,-18,-127,166,-15,-127,166,-17,-128,165,-18,-129,165,-19,-129,166,-17,-128,165,-19,-129,166,-18,-127,166,-18,-129,165,-17,-130,165,-18,-131,166,-18,-129,165,-18,-131,166,-19,-129,166,-17,-130,165,-16,-130,165,-15,-131,166,-17,-130,165,-15,-131,166,-18,-131,166,-16,-130,165,-15,-129,165,-14,-129,166,-16,-130,165,-14,-129,166,-15,-131,166,-14,-129,166,-15,-127,166,-15,-126,168,-14,-129,166,-15,-126,168,-13,-129,168,-15,-127,166,-18,-127,166,-18,-126,168,-15,-127,166,-18,-126,168,-15,-126,168,-18,-127,166,-19,-129,166,-19,-129,168,-18,-127,166,-19,-129,168,-18,-126,168,-19,-129,166,-18,-131,166,-18,-132,168,-19,-129,166,-18,-132,168,-19,-129,168,-18,-131,166,-15,-131,166,-15,-132,168,-18,-131,166,-15,-132,168,-18,-132,168,-15,-131,166,-14,-129,166,-13,-129,168,-15,-131,166,-13,-129,168,-15,-132,168,-13,-129,168,-15,-126,168,-15,-127,166,-15,-126,168,-18,-126,168,-18,-127,166,-18,-126,168,-19,-129,168,-19,-129,166,-19,-129,168,-18,-132,168,-18,-131,166,-18,-132,168,-15,-132,168,-15,-131,166,-15,-132,168,-13,-129,168,-14,-129,166],
[85,"haut",17,-129,164,17,-128,165,18,-129,165,17,-129,164,16,-128,165,17,-128,165,17,-129,164,15,-129,165,16,-128,165,17,-129,164,16,-130,165,15,-129,165,17,-129,164,17,-130,165,16,-130,165,17,-129,164,18,-129,165,17,-130,165,18,-129,165,17,-128,165,18,-127,166,18,-129,165,18,-127,166,19,-129,166,17,-128,165,16,-128,165,15,-127,166,17,-128,165,15,-127,166,18,-127,166,16,-128,165,15,-129,165,14,-129,166,16,-128,165,14,-129,166,15,-127,166,15,-129,165,16,-130,165,15,-131,166,15,-129,165,15,-131,166,14,-129,166,16,-130,165,17,-130,165,18,-131,166,16,-130,165,18,-131,166,15,-131,166,17,-130,165,18,-129,165,19,-129,166,17,-130,165,19,-129,166,18,-131,166,19,-129,166,18,-127,166,18,-126,168,19,-129,166,18,-126,168,20,-129,168,18,-127,166,15,-127,166,15,-126,168,18,-127,166,15,-126,168,18,-126,168,15,-127,166,14,-129,166,14,-129,168,15,-127,166,14,-129,168,15,-126,168,14,-129,166,15,-131,166,15,-132,168,14,-129,166,15,-132,168,14,-129,168,15,-131,166,18,-131,166,18,-132,168,15,-131,166,18,-132,168,15,-132,168,18,-131,166,19,-129,166,20,-129,168,18,-131,166,20,-129,168,18,-132,168,20,-129,168,18,-126,168,18,-127,166,18,-126,168,15,-126,168,15,-127,166,15,-126,168,14,-129,168,14,-129,166,14,-129,168,15,-132,168,15,-131,166,15,-132,168,18,-132,168,18,-131,166,18,-132,168,20,-129,168,19,-129,166],
[86,"haut",0,-120,158,1,-119,158,1,-120,158,0,-120,158,0,-118,158,1,-119,158,0,-120,158,0,-119,158,0,-118,158,0,-120,158,-1,-120,158,0,-119,158,0,-120,158,0,-121,158,-1,-120,158,0,-120,158,0,-121,158,0,-121,158,0,-120,158,1,-121,158,0,-121,158,0,-120,158,1,-120,158,1,-121,158,1,-120,158,1,-119,158,1,-117,160,1,-120,158,1,-117,160,1,-119,160,1,-119,158,0,-118,158,0,-116,160,1,-119,158,0,-116,160,1,-117,160,0,-118,158,0,-119,158,-1,-117,160,0,-118,158,-1,-117,160,0,-116,160,0,-119,158,-1,-120,158,-1,-119,160,0,-119,158,-1,-119,160,-1,-117,160,-1,-120,158,0,-121,158,-1,-120,160,-1,-120,158,-1,-120,160,-1,-119,160,0,-121,158,0,-121,158,0,-121,160,0,-121,158,0,-121,160,-1,-120,160,0,-121,158,1,-121,158,1,-120,160,0,-121,158,1,-120,160,0,-121,160,1,-121,158,1,-120,158,1,-119,160,1,-121,158,1,-119,160,1,-120,160,1,-119,160,1,-117,160,1,-115,162,1,-119,160,1,-115,162,2,-118,162,1,-117,160,0,-116,160,0,-114,162,1,-117,160,0,-114,162,1,-115,162,0,-116,160,-1,-117,160,-1,-115,162,0,-116,160,-1,-115,162,0,-114,162,-1,-117,160,-1,-119,160,-2,-118,162,-1,-117,160,-2,-118,162,-1,-115,162,-1,-119,160,-1,-120,160,-1,-120,162,-1,-119,160,-1,-120,162,-2,-118,162,-1,-120,160,0,-121,160,0,-121,162,-1,-120,160,0,-121,162,-1,-120,162,0,-121,160,1,-120,160,1,-120,162,0,-121,160,1,-120,162,0,-121,162,1,-120,160,1,-119,160,2,-118,162,1,-120,160,2,-118,162,1,-120,162,2,-118,162,1,-115,162,1,-114,164,2,-118,162,1,-114,164,2,-117,164,1,-115,162,0,-114,162,0,-113,164,1,-115,162,0,-113,164,1,-114,164,0,-114,162,-1,-115,162,-1,-114,164,0,-114,162,-1,-114,164,0,-113,164,-1,-115,162,-2,-118,162,-2,-117,164,-1,-115,162,-2,-117,164,-1,-114,164,-2,-118,162,-1,-120,162,-1,-119,164,-2,-118,162,-1,-119,164,-2,-117,164,-1,-120,162,0,-121,162,0,-120,164,-1,-120,162,0,-120,164,-1,-119,164,0,-121,162,1,-120,162,1,-119,164,0,-121,162,1,-119,164,0,-120,164,1,-120,162,2,-118,162,2,-117,164,1,-120,162,2,-117,164,1,-119,164,2,-117,164,1,-114,164,1,-115,162,1,-114,164,0,-113,164,0,-114,162,0,-113,164,-1,-114,164,-1,-115,162,-1,-114,164,-2,-117,164,-2,-118,162,-2,-117,164,-1,-119,164,-1,-120,162,-1,-119,164,0,-120,164,0,-121,162,0,-120,164,1,-119,164,1,-120,162,1,-119,164,2,-117,164,2,-118,162],
[87,"fenster",-6,-115,166,-5,-113,167,-4,-115,167,-6,-115,166,-7,-113,167,-5,-113,167,-6,-115,166,-8,-115,167,-7,-113,167,-6,-115,166,-7,-117,167,-8,-115,167,-6,-115,166,-5,-117,167,-7,-117,167,-6,-115,166,-4,-115,167,-5,-117,167,-4,-115,167,-5,-113,167,-5,-111,169,-4,-115,167,-5,-111,169,-3,-114,169,-5,-113,167,-7,-113,167,-7,-111,169,-5,-113,167,-7,-111,169,-5,-111,169,-7,-113,167,-8,-115,167,-9,-114,169,-7,-113,167,-9,-114,169,-7,-111,169,-8,-115,167,-7,-117,167,-7,-117,169,-8,-115,167,-7,-117,169,-9,-114,169,-7,-117,167,-5,-117,167,-5,-117,169,-7,-117,167,-5,-117,169,-7,-117,169,-5,-117,167,-4,-115,167,-3,-114,169,-5,-117,167,-3,-114,169,-5,-117,169,-3,-114,169,-5,-111,169,-4,-110,171,-3,-114,169,-4,-110,171,-3,-114,171,-5,-111,169,-7,-111,169,-8,-110,171,-5,-111,169,-8,-110,171,-4,-110,171,-7,-111,169,-9,-114,169,-9,-114,171,-7,-111,169,-9,-114,171,-8,-110,171,-9,-114,169,-7,-117,169,-8,-117,171,-9,-114,169,-8,-117,171,-9,-114,171,-7,-117,169,-5,-117,169,-4,-117,171,-7,-117,169,-4,-117,171,-8,-117,171,-5,-117,169,-3,-114,169,-3,-114,171,-5,-117,169,-3,-114,171,-4,-117,171,-3,-114,171,-4,-110,171,-5,-111,169,-4,-110,171,-8,-110,171,-7,-111,169,-8,-110,171,-9,-114,171,-9,-114,169,-9,-114,171,-8,-117,171,-7,-117,169,-8,-117,171,-4,-117,171,-5,-117,169,-4,-117,171,-3,-114,171,-3,-114,169],
[88,"helm",-11,-115,174,-11,-111,174,-1,-111,174,-11,-115,174,-1,-111,174,-1,-115,174,-11,-115,177,-1,-115,177,-1,-112,177,-11,-115,177,-1,-112,177,-11,-112,177,-11,-115,174,-1,-115,174,-1,-115,177,-11,-115,174,-1,-115,177,-11,-115,177,-1,-111,174,-11,-111,174,-11,-112,177,-1,-111,174,-11,-112,177,-1,-112,177,-11,-115,174,-11,-115,177,-11,-112,177,-11,-115,174,-11,-112,177,-11,-111,174,-1,-115,174,-1,-111,174,-1,-112,177,-1,-115,174,-1,-112,177,-1,-115,177],
[89,"fenster",6,-115,166,7,-113,167,8,-115,167,6,-115,166,5,-113,167,7,-113,167,6,-115,166,4,-115,167,5,-113,167,6,-115,166,5,-117,167,4,-115,167,6,-115,166,7,-117,167,5,-117,167,6,-115,166,8,-115,167,7,-117,167,8,-115,167,7,-113,167,7,-111,169,8,-115,167,7,-111,169,9,-114,169,7,-113,167,5,-113,167,5,-111,169,7,-113,167,5,-111,169,7,-111,169,5,-113,167,4,-115,167,3,-114,169,5,-113,167,3,-114,169,5,-111,169,4,-115,167,5,-117,167,5,-117,169,4,-115,167,5,-117,169,3,-114,169,5,-117,167,7,-117,167,7,-117,169,5,-117,167,7,-117,169,5,-117,169,7,-117,167,8,-115,167,9,-114,169,7,-117,167,9,-114,169,7,-117,169,9,-114,169,7,-111,169,8,-110,171,9,-114,169,8,-110,171,9,-114,171,7,-111,169,5,-111,169,4,-110,171,7,-111,169,4,-110,171,8,-110,171,5,-111,169,3,-114,169,3,-114,171,5,-111,169,3,-114,171,4,-110,171,3,-114,169,5,-117,169,4,-117,171,3,-114,169,4,-117,171,3,-114,171,5,-117,169,7,-117,169,8,-117,171,5,-117,169,8,-117,171,4,-117,171,7,-117,169,9,-114,169,9,-114,171,7,-117,169,9,-114,171,8,-117,171,9,-114,171,8,-110,171,7,-111,169,8,-110,171,4,-110,171,5,-111,169,4,-110,171,3,-114,171,3,-114,169,3,-114,171,4,-117,171,5,-117,169,4,-117,171,8,-117,171,7,-117,169,8,-117,171,9,-114,171,9,-114,169],
[90,"helm",1,-115,174,1,-111,174,11,-111,174,1,-115,174,11,-111,174,11,-115,174,1,-115,177,11,-115,177,11,-112,177,1,-115,177,11,-112,177,1,-112,177,1,-115,174,11,-115,174,11,-115,177,1,-115,174,11,-115,177,1,-115,177,11,-111,174,1,-111,174,1,-112,177,11,-111,174,1,-112,177,11,-112,177,1,-115,174,1,-115,177,1,-112,177,1,-115,174,1,-112,177,1,-111,174,11,-115,174,11,-111,174,11,-112,177,11,-115,174,11,-112,177,11,-115,177],
[91,"binokular",-3,-128,155,-3,-119,155,3,-119,155,-3,-128,155,3,-119,155,3,-128,155,-3,-127,157,3,-127,157,3,-118,157,-3,-127,157,3,-118,157,-3,-118,157,-3,-128,155,3,-128,155,3,-127,157,-3,-128,155,3,-127,157,-3,-127,157,3,-119,155,-3,-119,155,-3,-118,157,3,-119,155,-3,-118,157,3,-118,157,-3,-128,155,-3,-127,157,-3,-118,157,-3,-128,155,-3,-118,157,-3,-119,155,3,-128,155,3,-119,155,3,-118,157,3,-128,155,3,-118,157,3,-127,157],
[92,"helm",0,-129,189,6,-129,188,5,-126,188,0,-129,189,5,-126,188,3,-124,188,0,-129,189,3,-124,188,0,-123,188,0,-129,189,0,-123,188,-3,-124,188,0,-129,189,-3,-124,188,-5,-126,188,0,-129,189,-5,-126,188,-6,-129,188,0,-129,189,-6,-129,188,-5,-132,188,0,-129,189,-5,-132,188,-3,-134,188,0,-129,189,-3,-134,188,0,-135,188,0,-129,189,0,-135,188,3,-134,188,0,-129,189,3,-134,188,5,-132,188,0,-129,189,5,-132,188,6,-129,188,6,-129,188,9,-124,186,5,-126,188,6,-129,188,11,-129,186,9,-124,186,5,-126,188,5,-120,186,3,-124,188,5,-126,188,9,-124,186,5,-120,186,3,-124,188,0,-118,186,0,-123,188,3,-124,188,5,-120,186,0,-118,186,0,-123,188,-5,-120,186,-3,-124,188,0,-123,188,0,-118,186,-5,-120,186,-3,-124,188,-9,-124,186,-5,-126,188,-3,-124,188,-5,-120,186,-9,-124,186,-5,-126,188,-11,-129,186,-6,-129,188,-5,-126,188,-9,-124,186,-11,-129,186,-6,-129,188,-9,-134,186,-5,-132,188,-6,-129,188,-11,-129,186,-9,-134,186,-5,-132,188,-5,-138,186,-3,-134,188,-5,-132,188,-9,-134,186,-5,-138,186,-3,-134,188,0,-140,186,0,-135,188,-3,-134,188,-5,-138,186,0,-140,186,0,-135,188,5,-138,186,3,-134,188,0,-135,188,0,-140,186,5,-138,186,3,-134,188,9,-134,186,5,-132,188,3,-134,188,5,-138,186,9,-134,186,5,-132,188,11,-129,186,6,-129,188,5,-132,188,9,-134,186,11,-129,186,11,-129,186,13,-122,182,9,-124,186,11,-129,186,15,-129,182,13,-122,182,9,-124,186,8,-116,182,5,-120,186,9,-124,186,13,-122,182,8,-116,182,5,-120,186,0,-114,182,0,-118,186,5,-120,186,8,-116,182,0,-114,182,0,-118,186,-7,-116,182,-5,-120,186,0,-118,186,0,-114,182,-7,-116,182,-5,-120,186,-13,-122,182,-9,-124,186,-5,-120,186,-7,-116,182,-13,-122,182,-9,-124,186,-15,-129,182,-11,-129,186,-9,-124,186,-13,-122,182,-15,-129,182,-11,-129,186,-13,-136,182,-9,-134,186,-11,-129,186,-15,-129,182,-13,-136,182,-9,-134,186,-7,-142,182,-5,-138,186,-9,-134,186,-13,-136,182,-7,-142,182,-5,-138,186,0,-144,182,0,-140,186,-5,-138,186,-7,-142,182,0,-144,182,0,-140,186,8,-142,182,5,-138,186,0,-140,186,0,-144,182,8,-142,182,5,-138,186,13,-136,182,9,-134,186,5,-138,186,8,-142,182,13,-136,182,9,-134,186,15,-129,182,11,-129,186,9,-134,186,13,-136,182,15,-129,182,15,-129,182,15,-120,178,13,-122,182,15,-129,182,18,-129,178,15,-120,178,13,-122,182,9,-114,178,8,-116,182,13,-122,182,15,-120,178,9,-114,178,8,-116,182,0,-111,178,0,-114,182,8,-116,182,9,-114,178,0,-111,178,0,-114,182,-9,-114,178,-7,-116,182,0,-114,182,0,-111,178,-9,-114,178,-7,-116,182,-15,-120,178,-13,-122,182,-7,-116,182,-9,-114,178,-15,-120,178,-13,-122,182,-18,-129,178,-15,-129,182,-13,-122,182,-15,-120,178,-18,-129,178,-15,-129,182,-15,-138,178,-13,-136,182,-15,-129,182,-18,-129,178,-15,-138,178,-13,-136,182,-9,-144,178,-7,-142,182,-13,-136,182,-15,-138,178,-9,-144,178,-7,-142,182,0,-147,178,0,-144,182,-7,-142,182,-9,-144,178,0,-147,178,0,-144,182,9,-144,178,8,-142,182,0,-144,182,0,-147,178,9,-144,178,8,-142,182,15,-138,178,13,-136,182,8,-142,182,9,-144,178,15,-138,178,13,-136,182,18,-129,178,15,-129,182,13,-136,182,15,-138,178,18,-129,178,18,-129,178,16,-120,173,15,-120,178,18,-129,178,19,-129,173,16,-120,173,15,-120,178,9,-113,173,9,-114,178,15,-120,178,16,-120,173,9,-113,173,9,-114,178,0,-110,173,0,-111,178,9,-114,178,9,-113,173,0,-110,173,0,-111,178,-9,-113,173,-9,-114,178,0,-111,178,0,-110,173,-9,-113,173,-9,-114,178,-16,-120,173,-15,-120,178,-9,-114,178,-9,-113,173,-16,-120,173,-15,-120,178,-18,-129,173,-18,-129,178,-15,-120,178,-16,-120,173,-18,-129,173,-18,-129,178,-16,-138,173,-15,-138,178,-18,-129,178,-18,-129,173,-16,-138,173,-15,-138,178,-9,-145,173,-9,-144,178,-15,-138,178,-16,-138,173,-9,-145,173,-9,-144,178,0,-147,173,0,-147,178,-9,-144,178,-9,-145,173,0,-147,173,0,-147,178,9,-145,173,9,-144,178,0,-147,178,0,-147,173,9,-145,173,9,-144,178,16,-138,173,15,-138,178,9,-144,178,9,-145,173,16,-138,173,15,-138,178,19,-129,173,18,-129,178,15,-138,178,16,-138,173,19,-129,173,19,-129,173,15,-120,178,16,-120,173,16,-120,173,9,-114,178,9,-113,173,9,-113,173,0,-111,178,0,-110,173,0,-110,173,-9,-114,178,-9,-113,173,-9,-113,173,-15,-120,178,-16,-120,173,-16,-120,173,-18,-129,178,-18,-129,173,-18,-129,173,-15,-138,178,-16,-138,173,-16,-138,173,-9,-144,178,-9,-145,173,-9,-145,173,0,-147,178,0,-147,173,0,-147,173,9,-144,178,9,-145,173,9,-145,173,15,-138,178,16,-138,173,16,-138,173,18,-129,178,19,-129,173],
[93,"helm",25,-128,173,23,-120,173,23,-120,176,25,-128,173,23,-120,176,25,-128,176,0,-128,176,25,-128,176,23,-120,176,0,-128,173,23,-120,173,25,-128,173,23,-120,173,17,-114,173,17,-114,176,23,-120,173,17,-114,176,23,-120,176,0,-128,176,23,-120,176,17,-114,176,0,-128,173,17,-114,173,23,-120,173,17,-114,173,9,-110,173,9,-110,176,17,-114,173,9,-110,176,17,-114,176,0,-128,176,17,-114,176,9,-110,176,0,-128,173,9,-110,173,17,-114,173,9,-110,173,0,-108,173,0,-108,176,9,-110,173,0,-108,176,9,-110,176,0,-128,176,9,-110,176,0,-108,176,0,-128,173,0,-108,173,9,-110,173,0,-108,173,-9,-110,173,-9,-110,176,0,-108,173,-9,-110,176,0,-108,176,0,-128,176,0,-108,176,-9,-110,176,0,-128,173,-9,-110,173,0,-108,173,-9,-110,173,-17,-114,173,-17,-114,176,-9,-110,173,-17,-114,176,-9,-110,176,0,-128,176,-9,-110,176,-17,-114,176,0,-128,173,-17,-114,173,-9,-110,173,-17,-114,173,-23,-120,173,-23,-120,176,-17,-114,173,-23,-120,176,-17,-114,176,0,-128,176,-17,-114,176,-23,-120,176,0,-128,173,-23,-120,173,-17,-114,173,-23,-120,173,-24,-128,173,-24,-128,176,-23,-120,173,-24,-128,176,-23,-120,176,0,-128,176,-23,-120,176,-24,-128,176,0,-128,173,-24,-128,173,-23,-120,173,-24,-128,173,-23,-135,173,-23,-135,176,-24,-128,173,-23,-135,176,-24,-128,176,0,-128,176,-24,-128,176,-23,-135,176,0,-128,173,-23,-135,173,-24,-128,173,-23,-135,173,-17,-142,173,-17,-142,176,-23,-135,173,-17,-142,176,-23,-135,176,0,-128,176,-23,-135,176,-17,-142,176,0,-128,173,-17,-142,173,-23,-135,173,-17,-142,173,-9,-146,173,-9,-146,176,-17,-142,173,-9,-146,176,-17,-142,176,0,-128,176,-17,-142,176,-9,-146,176,0,-128,173,-9,-146,173,-17,-142,173,-9,-146,173,0,-147,173,0,-147,176,-9,-146,173,0,-147,176,-9,-146,176,0,-128,176,-9,-146,176,0,-147,176,0,-128,173,0,-147,173,-9,-146,173,0,-147,173,9,-146,173,9,-146,176,0,-147,173,9,-146,176,0,-147,176,0,-128,176,0,-147,176,9,-146,176,0,-128,173,9,-146,173,0,-147,173,9,-146,173,17,-142,173,17,-142,176,9,-146,173,17,-142,176,9,-146,176,0,-128,176,9,-146,176,17,-142,176,0,-128,173,17,-142,173,9,-146,173,17,-142,173,23,-135,173,23,-135,176,17,-142,173,23,-135,176,17,-142,176,0,-128,176,17,-142,176,23,-135,176,0,-128,173,23,-135,173,17,-142,173,23,-135,173,25,-128,173,25,-128,176,23,-135,173,25,-128,176,23,-135,176,0,-128,176,23,-135,176,25,-128,176,0,-128,173,25,-128,173,23,-135,173],
[94,"haut",7,-130,147,6,-129,147,11,-125,162,7,-130,147,11,-125,162,13,-130,162,6,-129,147,2,-128,147,4,-122,162,6,-129,147,4,-122,162,11,-125,162,2,-128,147,-2,-128,147,-4,-122,162,2,-128,147,-4,-122,162,4,-122,162,-2,-128,147,-5,-129,147,-10,-125,162,-2,-128,147,-10,-125,162,-4,-122,162,-5,-129,147,-7,-130,147,-13,-130,162,-5,-129,147,-13,-130,162,-10,-125,162,-7,-130,147,-5,-136,147,-10,-138,162,-7,-130,147,-10,-138,162,-13,-130,162,-5,-136,147,-2,-140,147,-4,-142,162,-5,-136,147,-4,-142,162,-10,-138,162,-2,-140,147,2,-140,147,4,-142,162,-2,-140,147,4,-142,162,-4,-142,162,2,-140,147,6,-136,147,11,-138,162,2,-140,147,11,-138,162,4,-142,162,6,-136,147,7,-130,147,13,-130,162,6,-136,147,13,-130,162,11,-138,162]
]; // V22ay: die Haubitze mit Bedienung KOPIERT aus dem 3D-Betrachter: 94 Bauteile, 3266 Dreiecke, Ecken in Zentimetern (x quer, y laengs, z hoch), das Muendungsfeuer bleibt draussen
const OFFZ22ay=[
[1,"stiefel",-15,-9,0,-15,21,0,-2,21,0,-15,-9,0,-2,21,0,-2,-9,0,-15,-9,9,-2,-9,9,-2,21,9,-15,-9,9,-2,21,9,-15,21,9,-15,-9,0,-2,-9,0,-2,-9,9,-15,-9,0,-2,-9,9,-15,-9,9,-2,21,0,-15,21,0,-15,21,9,-2,21,0,-15,21,9,-2,21,9,-15,-9,0,-15,-9,9,-15,21,9,-15,-9,0,-15,21,9,-15,21,0,-2,-9,0,-2,21,0,-2,21,9,-2,-9,0,-2,21,9,-2,-9,9],
[2,"uniform_d",-2,0,2,-3,4,2,-3,4,42,-2,0,2,-3,4,42,-2,0,42,-9,0,42,-2,0,42,-3,4,42,-9,0,2,-3,4,2,-2,0,2,-3,4,2,-5,6,2,-5,6,42,-3,4,2,-5,6,42,-3,4,42,-9,0,42,-3,4,42,-5,6,42,-9,0,2,-5,6,2,-3,4,2,-5,6,2,-9,7,2,-9,7,42,-5,6,2,-9,7,42,-5,6,42,-9,0,42,-5,6,42,-9,7,42,-9,0,2,-9,7,2,-5,6,2,-9,7,2,-12,6,2,-12,6,42,-9,7,2,-12,6,42,-9,7,42,-9,0,42,-9,7,42,-12,6,42,-9,0,2,-12,6,2,-9,7,2,-12,6,2,-15,4,2,-15,4,42,-12,6,2,-15,4,42,-12,6,42,-9,0,42,-12,6,42,-15,4,42,-9,0,2,-15,4,2,-12,6,2,-15,4,2,-16,0,2,-16,0,42,-15,4,2,-16,0,42,-15,4,42,-9,0,42,-15,4,42,-16,0,42,-9,0,2,-16,0,2,-15,4,2,-16,0,2,-15,-4,2,-15,-4,42,-16,0,2,-15,-4,42,-16,0,42,-9,0,42,-16,0,42,-15,-4,42,-9,0,2,-15,-4,2,-16,0,2,-15,-4,2,-12,-6,2,-12,-6,42,-15,-4,2,-12,-6,42,-15,-4,42,-9,0,42,-15,-4,42,-12,-6,42,-9,0,2,-12,-6,2,-15,-4,2,-12,-6,2,-9,-7,2,-9,-7,42,-12,-6,2,-9,-7,42,-12,-6,42,-9,0,42,-12,-6,42,-9,-7,42,-9,0,2,-9,-7,2,-12,-6,2,-9,-7,2,-5,-6,2,-5,-6,42,-9,-7,2,-5,-6,42,-9,-7,42,-9,0,42,-9,-7,42,-5,-6,42,-9,0,2,-5,-6,2,-9,-7,2,-5,-6,2,-3,-4,2,-3,-4,42,-5,-6,2,-3,-4,42,-5,-6,42,-9,0,42,-5,-6,42,-3,-4,42,-9,0,2,-3,-4,2,-5,-6,2,-3,-4,2,-2,0,2,-2,0,42,-3,-4,2,-2,0,42,-3,-4,42,-9,0,42,-3,-4,42,-2,0,42,-9,0,2,-2,0,2,-3,-4,2],
[3,"uniform_d",-1,0,28,-2,4,28,-2,4,73,-1,0,28,-2,4,73,-1,0,73,-9,0,73,-1,0,73,-2,4,73,-9,0,28,-2,4,28,-1,0,28,-2,4,28,-5,7,28,-5,7,73,-2,4,28,-5,7,73,-2,4,73,-9,0,73,-2,4,73,-5,7,73,-9,0,28,-5,7,28,-2,4,28,-5,7,28,-9,8,28,-9,8,73,-5,7,28,-9,8,73,-5,7,73,-9,0,73,-5,7,73,-9,8,73,-9,0,28,-9,8,28,-5,7,28,-9,8,28,-13,7,28,-13,7,73,-9,8,28,-13,7,73,-9,8,73,-9,0,73,-9,8,73,-13,7,73,-9,0,28,-13,7,28,-9,8,28,-13,7,28,-16,4,28,-16,4,73,-13,7,28,-16,4,73,-13,7,73,-9,0,73,-13,7,73,-16,4,73,-9,0,28,-16,4,28,-13,7,28,-16,4,28,-17,0,28,-17,0,73,-16,4,28,-17,0,73,-16,4,73,-9,0,73,-16,4,73,-17,0,73,-9,0,28,-17,0,28,-16,4,28,-17,0,28,-16,-4,28,-16,-4,73,-17,0,28,-16,-4,73,-17,0,73,-9,0,73,-17,0,73,-16,-4,73,-9,0,28,-16,-4,28,-17,0,28,-16,-4,28,-13,-7,28,-13,-7,73,-16,-4,28,-13,-7,73,-16,-4,73,-9,0,73,-16,-4,73,-13,-7,73,-9,0,28,-13,-7,28,-16,-4,28,-13,-7,28,-9,-8,28,-9,-8,73,-13,-7,28,-9,-8,73,-13,-7,73,-9,0,73,-13,-7,73,-9,-8,73,-9,0,28,-9,-8,28,-13,-7,28,-9,-8,28,-5,-7,28,-5,-7,73,-9,-8,28,-5,-7,73,-9,-8,73,-9,0,73,-9,-8,73,-5,-7,73,-9,0,28,-5,-7,28,-9,-8,28,-5,-7,28,-2,-4,28,-2,-4,73,-5,-7,28,-2,-4,73,-5,-7,73,-9,0,73,-5,-7,73,-2,-4,73,-9,0,28,-2,-4,28,-5,-7,28,-2,-4,28,-1,0,28,-1,0,73,-2,-4,28,-1,0,73,-2,-4,73,-9,0,73,-2,-4,73,-1,0,73,-9,0,28,-1,0,28,-2,-4,28],
[4,"stiefel",3,-9,0,3,21,0,16,21,0,3,-9,0,16,21,0,16,-9,0,3,-9,9,16,-9,9,16,21,9,3,-9,9,16,21,9,3,21,9,3,-9,0,16,-9,0,16,-9,9,3,-9,0,16,-9,9,3,-9,9,16,21,0,3,21,0,3,21,9,16,21,0,3,21,9,16,21,9,3,-9,0,3,-9,9,3,21,9,3,-9,0,3,21,9,3,21,0,16,-9,0,16,21,0,16,21,9,16,-9,0,16,21,9,16,-9,9],
[5,"uniform_d",16,0,2,15,4,2,15,4,42,16,0,2,15,4,42,16,0,42,9,0,42,16,0,42,15,4,42,9,0,2,15,4,2,16,0,2,15,4,2,13,6,2,13,6,42,15,4,2,13,6,42,15,4,42,9,0,42,15,4,42,13,6,42,9,0,2,13,6,2,15,4,2,13,6,2,9,7,2,9,7,42,13,6,2,9,7,42,13,6,42,9,0,42,13,6,42,9,7,42,9,0,2,9,7,2,13,6,2,9,7,2,6,6,2,6,6,42,9,7,2,6,6,42,9,7,42,9,0,42,9,7,42,6,6,42,9,0,2,6,6,2,9,7,2,6,6,2,3,4,2,3,4,42,6,6,2,3,4,42,6,6,42,9,0,42,6,6,42,3,4,42,9,0,2,3,4,2,6,6,2,3,4,2,2,0,2,2,0,42,3,4,2,2,0,42,3,4,42,9,0,42,3,4,42,2,0,42,9,0,2,2,0,2,3,4,2,2,0,2,3,-4,2,3,-4,42,2,0,2,3,-4,42,2,0,42,9,0,42,2,0,42,3,-4,42,9,0,2,3,-4,2,2,0,2,3,-4,2,6,-6,2,6,-6,42,3,-4,2,6,-6,42,3,-4,42,9,0,42,3,-4,42,6,-6,42,9,0,2,6,-6,2,3,-4,2,6,-6,2,9,-7,2,9,-7,42,6,-6,2,9,-7,42,6,-6,42,9,0,42,6,-6,42,9,-7,42,9,0,2,9,-7,2,6,-6,2,9,-7,2,13,-6,2,13,-6,42,9,-7,2,13,-6,42,9,-7,42,9,0,42,9,-7,42,13,-6,42,9,0,2,13,-6,2,9,-7,2,13,-6,2,15,-4,2,15,-4,42,13,-6,2,15,-4,42,13,-6,42,9,0,42,13,-6,42,15,-4,42,9,0,2,15,-4,2,13,-6,2,15,-4,2,16,0,2,16,0,42,15,-4,2,16,0,42,15,-4,42,9,0,42,15,-4,42,16,0,42,9,0,2,16,0,2,15,-4,2],
[6,"uniform_d",17,0,28,16,4,28,16,4,73,17,0,28,16,4,73,17,0,73,9,0,73,17,0,73,16,4,73,9,0,28,16,4,28,17,0,28,16,4,28,13,7,28,13,7,73,16,4,28,13,7,73,16,4,73,9,0,73,16,4,73,13,7,73,9,0,28,13,7,28,16,4,28,13,7,28,9,8,28,9,8,73,13,7,28,9,8,73,13,7,73,9,0,73,13,7,73,9,8,73,9,0,28,9,8,28,13,7,28,9,8,28,5,7,28,5,7,73,9,8,28,5,7,73,9,8,73,9,0,73,9,8,73,5,7,73,9,0,28,5,7,28,9,8,28,5,7,28,2,4,28,2,4,73,5,7,28,2,4,73,5,7,73,9,0,73,5,7,73,2,4,73,9,0,28,2,4,28,5,7,28,2,4,28,1,0,28,1,0,73,2,4,28,1,0,73,2,4,73,9,0,73,2,4,73,1,0,73,9,0,28,1,0,28,2,4,28,1,0,28,2,-4,28,2,-4,73,1,0,28,2,-4,73,1,0,73,9,0,73,1,0,73,2,-4,73,9,0,28,2,-4,28,1,0,28,2,-4,28,5,-7,28,5,-7,73,2,-4,28,5,-7,73,2,-4,73,9,0,73,2,-4,73,5,-7,73,9,0,28,5,-7,28,2,-4,28,5,-7,28,9,-8,28,9,-8,73,5,-7,28,9,-8,73,5,-7,73,9,0,73,5,-7,73,9,-8,73,9,0,28,9,-8,28,5,-7,28,9,-8,28,13,-7,28,13,-7,73,9,-8,28,13,-7,73,9,-8,73,9,0,73,9,-8,73,13,-7,73,9,0,28,13,-7,28,9,-8,28,13,-7,28,16,-4,28,16,-4,73,13,-7,28,16,-4,73,13,-7,73,9,0,73,13,-7,73,16,-4,73,9,0,28,16,-4,28,13,-7,28,16,-4,28,17,0,28,17,0,73,16,-4,28,17,0,73,16,-4,73,9,0,73,16,-4,73,17,0,73,9,0,28,17,0,28,16,-4,28],
[7,"uniform_d",-18,-13,60,-18,13,60,18,13,60,-18,-13,60,18,13,60,18,-13,60,-18,-13,90,18,-13,90,18,13,90,-18,-13,90,18,13,90,-18,13,90,-18,-13,60,18,-13,60,18,-13,90,-18,-13,60,18,-13,90,-18,-13,90,18,13,60,-18,13,60,-18,13,90,18,13,60,-18,13,90,18,13,90,-18,-13,60,-18,-13,90,-18,13,90,-18,-13,60,-18,13,90,-18,13,60,18,-13,60,18,13,60,18,13,90,18,-13,60,18,13,90,18,-13,90],
[8,"uniform",-21,-13,80,-21,13,80,21,13,80,-21,-13,80,21,13,80,21,-13,80,-21,-13,130,21,-13,130,21,13,130,-21,-13,130,21,13,130,-21,13,130,-21,-13,80,21,-13,80,21,-13,130,-21,-13,80,21,-13,130,-21,-13,130,21,13,80,-21,13,80,-21,13,130,21,13,80,-21,13,130,21,13,130,-21,-13,80,-21,-13,130,-21,13,130,-21,-13,80,-21,13,130,-21,13,80,21,-13,80,21,13,80,21,13,130,21,-13,80,21,13,130,21,-13,130],
[9,"stiefel",-22,-14,83,-22,14,83,23,14,83,-22,-14,83,23,14,83,23,-14,83,-22,-14,90,23,-14,90,23,14,90,-22,-14,90,23,14,90,-22,14,90,-22,-14,83,23,-14,83,23,-14,90,-22,-14,83,23,-14,90,-22,-14,90,23,14,83,-22,14,83,-22,14,90,23,14,83,-22,14,90,23,14,90,-22,-14,83,-22,-14,90,-22,14,90,-22,-14,83,-22,14,90,-22,14,83,23,-14,83,23,14,83,23,14,90,23,-14,83,23,14,90,23,-14,90],
[10,"messing",-4,13,84,-4,16,84,4,16,84,-4,13,84,4,16,84,4,13,84,-4,13,89,4,13,89,4,16,89,-4,13,89,4,16,89,-4,16,89,-4,13,84,4,13,84,4,13,89,-4,13,84,4,13,89,-4,13,89,4,16,84,-4,16,84,-4,16,89,4,16,84,-4,16,89,4,16,89,-4,13,84,-4,13,89,-4,16,89,-4,13,84,-4,16,89,-4,16,84,4,13,84,4,16,84,4,16,89,4,13,84,4,16,89,4,13,89],
[11,"uniform_d",-16,13,117,-16,14,117,-6,14,117,-16,13,117,-6,14,117,-6,13,117,-16,13,124,-6,13,124,-6,14,124,-16,13,124,-6,14,124,-16,14,124,-16,13,117,-6,13,117,-6,13,124,-16,13,117,-6,13,124,-16,13,124,-6,14,117,-16,14,117,-16,14,124,-6,14,117,-16,14,124,-6,14,124,-16,13,117,-16,13,124,-16,14,124,-16,13,117,-16,14,124,-16,14,117,-6,13,117,-6,14,117,-6,14,124,-6,13,117,-6,14,124,-6,13,124],
[12,"uniform_d",6,13,117,6,14,117,16,14,117,6,13,117,16,14,117,16,13,117,6,13,124,16,13,124,16,14,124,6,13,124,16,14,124,6,14,124,6,13,117,16,13,117,16,13,124,6,13,117,16,13,124,6,13,124,16,14,117,6,14,117,6,14,124,16,14,117,6,14,124,16,14,124,6,13,117,6,13,124,6,14,124,6,13,117,6,14,124,6,14,117,16,13,117,16,14,117,16,14,124,16,13,117,16,14,124,16,13,124],
[13,"shirt",-6,12,113,-6,14,113,6,14,113,-6,12,113,6,14,113,6,12,113,-6,12,131,6,12,131,6,14,131,-6,12,131,6,14,131,-6,14,131,-6,12,113,6,12,113,6,12,131,-6,12,113,6,12,131,-6,12,131,6,14,113,-6,14,113,-6,14,131,6,14,113,-6,14,131,6,14,131,-6,12,113,-6,12,131,-6,14,131,-6,12,113,-6,14,131,-6,14,113,6,12,113,6,14,113,6,14,131,6,12,113,6,14,131,6,12,131],
[14,"uniform_d",-2,12,110,-2,15,110,3,15,110,-2,12,110,3,15,110,3,12,110,-2,12,124,3,12,124,3,15,124,-2,12,124,3,15,124,-2,15,124,-2,12,110,3,12,110,3,12,124,-2,12,110,3,12,124,-2,12,124,3,15,110,-2,15,110,-2,15,124,3,15,110,-2,15,124,3,15,124,-2,12,110,-2,12,124,-2,15,124,-2,12,110,-2,15,124,-2,15,110,3,12,110,3,15,110,3,15,124,3,12,110,3,15,124,3,12,124],
[15,"uniform_d",-15,6,126,-12,11,126,-11,10,136,-15,6,126,-11,10,136,-14,6,136,-14,6,136,-11,10,136,-10,10,141,-14,6,136,-10,10,141,-14,5,141,-16,0,126,-15,6,126,-14,6,136,-16,0,126,-14,6,136,-15,0,136,-15,0,136,-14,6,136,-14,5,141,-15,0,136,-14,5,141,-15,0,141,-15,-6,126,-16,0,126,-15,0,136,-15,-6,126,-15,0,136,-14,-5,136,-14,-5,136,-15,0,136,-15,0,141,-14,-5,136,-15,0,141,-14,-5,141,-12,-11,126,-15,-6,126,-14,-5,136,-12,-11,126,-14,-5,136,-11,-10,136,-11,-10,136,-14,-5,136,-14,-5,141,-11,-10,136,-14,-5,141,-10,-10,141,-6,-14,126,-12,-11,126,-11,-10,136,-6,-14,126,-11,-10,136,-6,-13,136,-6,-13,136,-11,-10,136,-10,-10,141,-6,-13,136,-10,-10,141,-6,-13,141,0,-15,126,-6,-14,126,-6,-13,136,0,-15,126,-6,-13,136,0,-14,136,0,-14,136,-6,-13,136,-6,-13,141,0,-14,136,-6,-13,141,0,-14,141],
[16,"uniform_d",6,-14,126,0,-15,126,0,-14,136,6,-14,126,0,-14,136,6,-13,136,6,-13,136,0,-14,136,0,-14,141,6,-13,136,0,-14,141,6,-13,141,12,-11,126,6,-14,126,6,-13,136,12,-11,126,6,-13,136,11,-10,136,11,-10,136,6,-13,136,6,-13,141,11,-10,136,6,-13,141,11,-10,141,15,-6,126,12,-11,126,11,-10,136,15,-6,126,11,-10,136,14,-5,136,14,-5,136,11,-10,136,11,-10,141,14,-5,136,11,-10,141,14,-5,141,17,0,126,15,-6,126,14,-5,136,17,0,126,14,-5,136,16,0,136,16,0,136,14,-5,136,14,-5,141,16,0,136,14,-5,141,15,0,141,15,6,126,17,0,126,16,0,136,15,6,126,16,0,136,14,6,136,14,6,136,16,0,136,15,0,141,14,6,136,15,0,141,14,5,141,12,11,126,15,6,126,14,6,136,12,11,126,14,6,136,11,10,136,11,10,136,14,6,136,14,5,141,11,10,136,14,5,141,11,10,141],
[17,"uniform_d",-30,-1,130,-16,9,130,-16,-1,130,-30,-1,130,-30,9,130,-16,9,130,-30,-1,133,-16,-1,133,-16,9,133,-30,-1,133,-16,9,133,-30,9,133,-30,-1,130,-16,-1,130,-16,-1,133,-30,-1,130,-16,-1,133,-30,-1,133,-16,9,130,-30,9,133,-16,9,133,-16,9,130,-16,9,133,-16,-1,133,-30,-1,130,-30,-1,133,-30,9,133,-30,-1,130,-30,9,133,-30,9,130,-16,-1,130,-16,9,130,-16,9,133,-16,-1,130,-16,9,133,-16,-1,133],
[18,"uniform_d",16,-1,130,30,9,130,30,-1,130,16,-1,130,16,9,130,30,9,130,16,-1,133,30,-1,133,30,9,133,16,-1,133,30,9,133,16,9,133,16,-1,130,30,-1,130,30,-1,133,16,-1,130,30,-1,133,16,-1,133,30,9,130,16,9,133,30,9,133,30,9,130,30,9,133,30,-1,133,16,-1,130,16,-1,133,16,9,133,16,-1,130,16,9,133,16,9,130,30,-1,130,30,9,130,30,9,133,30,-1,130,30,9,133,30,-1,133],
[19,"haut",13,-1,129,12,2,129,10,1,140,13,-1,129,10,1,140,11,0,140,12,2,129,11,4,129,9,2,140,12,2,129,9,2,140,10,1,140,11,4,129,8,6,129,6,3,140,11,4,129,6,3,140,9,2,140,8,6,129,4,7,129,3,4,140,8,6,129,3,4,140,6,3,140,4,7,129,0,7,129,0,4,140,4,7,129,0,4,140,3,4,140,0,7,129,-4,7,129,-3,4,140,0,7,129,-3,4,140,0,4,140,-4,7,129,-8,6,129,-6,3,140,-4,7,129,-6,3,140,-3,4,140,-8,6,129,-10,4,129,-8,2,140,-8,6,129,-8,2,140,-6,3,140,-10,4,129,-12,2,129,-10,1,140,-10,4,129,-10,1,140,-8,2,140,-12,2,129,-13,-1,129,-10,0,140,-12,2,129,-10,0,140,-10,1,140,-13,-1,129,-12,-5,129,-10,-4,140,-13,-1,129,-10,-4,140,-10,0,140,-12,-5,129,-10,-8,129,-8,-8,140,-12,-5,129,-8,-8,140,-10,-4,140,-10,-8,129,-8,-11,129,-6,-10,140,-10,-8,129,-6,-10,140,-8,-8,140,-8,-11,129,-4,-13,129,-3,-12,140,-8,-11,129,-3,-12,140,-6,-10,140,-4,-13,129,0,-13,129,0,-13,140,-4,-13,129,0,-13,140,-3,-12,140,0,-13,129,4,-13,129,3,-12,140,0,-13,129,3,-12,140,0,-13,140,4,-13,129,8,-11,129,6,-10,140,4,-13,129,6,-10,140,3,-12,140,8,-11,129,11,-8,129,9,-8,140,8,-11,129,9,-8,140,6,-10,140,11,-8,129,12,-5,129,10,-4,140,11,-8,129,10,-4,140,9,-8,140,12,-5,129,13,-1,129,11,0,140,12,-5,129,11,0,140,10,-4,140,11,0,140,10,1,140,8,1,146,11,0,140,8,1,146,9,0,146,10,1,140,9,2,140,7,2,146,10,1,140,7,2,146,8,1,146,9,2,140,6,3,140,5,2,146,9,2,140,5,2,146,7,2,146,6,3,140,3,4,140,3,3,146,6,3,140,3,3,146,5,2,146,3,4,140,0,4,140,0,3,146,3,4,140,0,3,146,3,3,146,0,4,140,-3,4,140,-3,3,146,0,4,140,-3,3,146,0,3,146,-3,4,140,-6,3,140,-5,2,146,-3,4,140,-5,2,146,-3,3,146,-6,3,140,-8,2,140,-7,2,146,-6,3,140,-7,2,146,-5,2,146,-8,2,140,-10,1,140,-8,1,146,-8,2,140,-8,1,146,-7,2,146,-10,1,140,-10,0,140,-8,0,146,-10,1,140,-8,0,146,-8,1,146,-10,0,140,-10,-4,140,-8,-4,146,-10,0,140,-8,-4,146,-8,0,146,-10,-4,140,-8,-8,140,-7,-7,146,-10,-4,140,-7,-7,146,-8,-4,146,-8,-8,140,-6,-10,140,-5,-10,146,-8,-8,140,-5,-10,146,-7,-7,146,-6,-10,140,-3,-12,140,-3,-11,146,-6,-10,140,-3,-11,146,-5,-10,146,-3,-12,140,0,-13,140,0,-12,146,-3,-12,140,0,-12,146,-3,-11,146,0,-13,140,3,-12,140,3,-11,146,0,-13,140,3,-11,146,0,-12,146,3,-12,140,6,-10,140,5,-10,146,3,-12,140,5,-10,146,3,-11,146,6,-10,140,9,-8,140,7,-7,146,6,-10,140,7,-7,146,5,-10,146,9,-8,140,10,-4,140,8,-4,146,9,-8,140,8,-4,146,7,-7,146,10,-4,140,11,0,140,9,0,146,10,-4,140,9,0,146,8,-4,146,9,0,146,8,1,146,8,2,158,9,0,146,8,2,158,8,0,158,8,1,146,7,2,146,7,4,158,8,1,146,7,4,158,8,2,158,7,2,146,5,2,146,5,6,158,7,2,146,5,6,158,7,4,158,5,2,146,3,3,146,3,7,158,5,2,146,3,7,158,5,6,158,3,3,146,0,3,146,0,7,158,3,3,146,0,7,158,3,7,158,0,3,146,-3,3,146,-2,7,158,0,3,146,-2,7,158,0,7,158,-3,3,146,-5,2,146,-5,6,158,-3,3,146,-5,6,158,-2,7,158,-5,2,146,-7,2,146,-6,4,158,-5,2,146,-6,4,158,-5,6,158,-7,2,146,-8,1,146,-8,2,158,-7,2,146,-8,2,158,-6,4,158,-8,1,146,-8,0,146,-8,0,158,-8,1,146,-8,0,158,-8,2,158,-8,0,146,-8,-4,146,-8,-4,158,-8,0,146,-8,-4,158,-8,0,158,-8,-4,146,-7,-7,146,-6,-7,158,-8,-4,146,-6,-7,158,-8,-4,158,-7,-7,146,-5,-10,146,-5,-10,158,-7,-7,146,-5,-10,158,-6,-7,158,-5,-10,146,-3,-11,146,-2,-12,158,-5,-10,146,-2,-12,158,-5,-10,158,-3,-11,146,0,-12,146,0,-13,158,-3,-11,146,0,-13,158,-2,-12,158,0,-12,146,3,-11,146,3,-12,158,0,-12,146,3,-12,158,0,-13,158,3,-11,146,5,-10,146,5,-10,158,3,-11,146,5,-10,158,3,-12,158,5,-10,146,7,-7,146,7,-7,158,5,-10,146,7,-7,158,5,-10,158,7,-7,146,8,-4,146,8,-4,158,7,-7,146,8,-4,158,7,-7,158,8,-4,146,9,0,146,8,0,158,8,-4,146,8,0,158,8,-4,158],
[20,"haut",0,1,143,4,3,144,4,1,144,0,1,143,2,5,144,4,3,144,0,1,143,0,5,144,2,5,144,0,1,143,-2,5,144,0,5,144,0,1,143,-4,3,144,-2,5,144,0,1,143,-4,1,144,-4,3,144,0,1,143,-4,-1,144,-4,1,144,0,1,143,-2,-3,144,-4,-1,144,0,1,143,0,-3,144,-2,-3,144,0,1,143,2,-3,144,0,-3,144,0,1,143,4,-1,144,2,-3,144,0,1,143,4,1,144,4,-1,144,4,1,144,4,3,144,7,5,147,4,1,144,7,5,147,8,1,147,4,3,144,2,5,144,4,8,147,4,3,144,4,8,147,7,5,147,2,5,144,0,5,144,0,9,147,2,5,144,0,9,147,4,8,147,0,5,144,-2,5,144,-4,8,147,0,5,144,-4,8,147,0,9,147,-2,5,144,-4,3,144,-7,5,147,-2,5,144,-7,5,147,-4,8,147,-4,3,144,-4,1,144,-8,1,147,-4,3,144,-8,1,147,-7,5,147,-4,1,144,-4,-1,144,-7,-3,147,-4,1,144,-7,-3,147,-8,1,147,-4,-1,144,-2,-3,144,-4,-6,147,-4,-1,144,-4,-6,147,-7,-3,147,-2,-3,144,0,-3,144,0,-7,147,-2,-3,144,0,-7,147,-4,-6,147,0,-3,144,2,-3,144,4,-6,147,0,-3,144,4,-6,147,0,-7,147,2,-3,144,4,-1,144,7,-3,147,2,-3,144,7,-3,147,4,-6,147,4,-1,144,4,1,144,8,1,147,4,-1,144,8,1,147,7,-3,147,8,1,147,7,5,147,10,7,152,8,1,147,10,7,152,11,1,152,7,5,147,4,8,147,6,11,152,7,5,147,6,11,152,10,7,152,4,8,147,0,9,147,0,13,152,4,8,147,0,13,152,6,11,152,0,9,147,-4,8,147,-5,11,152,0,9,147,-5,11,152,0,13,152,-4,8,147,-7,5,147,-9,7,152,-4,8,147,-9,7,152,-5,11,152,-7,5,147,-8,1,147,-11,1,152,-7,5,147,-11,1,152,-9,7,152,-8,1,147,-7,-3,147,-9,-5,152,-8,1,147,-9,-5,152,-11,1,152,-7,-3,147,-4,-6,147,-5,-9,152,-7,-3,147,-5,-9,152,-9,-5,152,-4,-6,147,0,-7,147,0,-10,152,-4,-6,147,0,-10,152,-5,-9,152,0,-7,147,4,-6,147,6,-9,152,0,-7,147,6,-9,152,0,-10,152,4,-6,147,7,-3,147,10,-5,152,4,-6,147,10,-5,152,6,-9,152,7,-3,147,8,1,147,11,1,152,7,-3,147,11,1,152,10,-5,152,11,1,152,10,7,152,12,8,158,11,1,152,12,8,158,13,1,158,10,7,152,6,11,152,7,13,158,10,7,152,7,13,158,12,8,158,6,11,152,0,13,152,0,15,158,6,11,152,0,15,158,7,13,158,0,13,152,-5,11,152,-7,13,158,0,13,152,-7,13,158,0,15,158,-5,11,152,-9,7,152,-12,8,158,-5,11,152,-12,8,158,-7,13,158,-9,7,152,-11,1,152,-13,1,158,-9,7,152,-13,1,158,-12,8,158,-11,1,152,-9,-5,152,-12,-6,158,-11,1,152,-12,-6,158,-13,1,158,-9,-5,152,-5,-9,152,-7,-11,158,-9,-5,152,-7,-11,158,-12,-6,158,-5,-9,152,0,-10,152,0,-13,158,-5,-9,152,0,-13,158,-7,-11,158,0,-10,152,6,-9,152,7,-11,158,0,-10,152,7,-11,158,0,-13,158,6,-9,152,10,-5,152,12,-6,158,6,-9,152,12,-6,158,7,-11,158,10,-5,152,11,1,152,13,1,158,10,-5,152,13,1,158,12,-6,158,13,1,158,12,8,158,13,9,165,13,1,158,13,9,165,15,1,165,12,8,158,7,13,158,8,15,165,12,8,158,8,15,165,13,9,165,7,13,158,0,15,158,0,17,165,7,13,158,0,17,165,8,15,165,0,15,158,-7,13,158,-7,15,165,0,15,158,-7,15,165,0,17,165,-7,13,158,-12,8,158,-13,9,165,-7,13,158,-13,9,165,-7,15,165,-12,8,158,-13,1,158,-15,1,165,-12,8,158,-15,1,165,-13,9,165,-13,1,158,-12,-6,158,-13,-7,165,-13,1,158,-13,-7,165,-15,1,165,-12,-6,158,-7,-11,158,-7,-13,165,-12,-6,158,-7,-13,165,-13,-7,165,-7,-11,158,0,-13,158,0,-15,165,-7,-11,158,0,-15,165,-7,-13,165,0,-13,158,7,-11,158,8,-13,165,0,-13,158,8,-13,165,0,-15,165,7,-11,158,12,-6,158,13,-7,165,7,-11,158,13,-7,165,8,-13,165,12,-6,158,13,1,158,15,1,165,12,-6,158,15,1,165,13,-7,165,15,1,165,13,9,165,8,6,173,15,1,165,8,6,173,10,1,173,13,9,165,8,15,165,5,10,173,13,9,165,5,10,173,8,6,173,8,15,165,0,17,165,0,11,173,8,15,165,0,11,173,5,10,173,0,17,165,-7,15,165,-5,10,173,0,17,165,-5,10,173,0,11,173,-7,15,165,-13,9,165,-8,6,173,-7,15,165,-8,6,173,-5,10,173,-13,9,165,-15,1,165,-10,1,173,-13,9,165,-10,1,173,-8,6,173,-15,1,165,-13,-7,165,-8,-4,173,-15,1,165,-8,-4,173,-10,1,173,-13,-7,165,-7,-13,165,-5,-8,173,-13,-7,165,-5,-8,173,-8,-4,173,-7,-13,165,0,-15,165,0,-9,173,-7,-13,165,0,-9,173,-5,-8,173,0,-15,165,8,-13,165,5,-8,173,0,-15,165,5,-8,173,0,-9,173,8,-13,165,13,-7,165,8,-4,173,8,-13,165,8,-4,173,5,-8,173,13,-7,165,15,1,165,10,1,173,13,-7,165,10,1,173,8,-4,173,10,1,173,8,6,173,13,9,165,8,6,173,5,10,173,8,15,165,5,10,173,0,11,173,0,17,165,0,11,173,-5,10,173,-7,15,165,-5,10,173,-8,6,173,-13,9,165,-8,6,173,-10,1,173,-15,1,165,-10,1,173,-8,-4,173,-13,-7,165,-8,-4,173,-5,-8,173,-7,-13,165,-5,-8,173,0,-9,173,0,-15,165,0,-9,173,5,-8,173,8,-13,165,5,-8,173,8,-4,173,13,-7,165,8,-4,173,10,1,173,15,1,165],
[21,"haut",-16,1,157,-15,2,158,-14,1,158,-16,1,157,-17,2,158,-15,2,158,-16,1,157,-17,1,158,-17,2,158,-16,1,157,-17,0,158,-17,1,158,-16,1,157,-15,0,158,-17,0,158,-16,1,157,-14,1,158,-15,0,158,-14,1,158,-15,2,158,-15,3,159,-14,1,158,-15,3,159,-13,1,159,-15,2,158,-17,2,158,-17,3,159,-15,2,158,-17,3,159,-15,3,159,-17,2,158,-17,1,158,-19,1,159,-17,2,158,-19,1,159,-17,3,159,-17,1,158,-17,0,158,-17,-1,159,-17,1,158,-17,-1,159,-19,1,159,-17,0,158,-15,0,158,-15,-1,159,-17,0,158,-15,-1,159,-17,-1,159,-15,0,158,-14,1,158,-13,1,159,-15,0,158,-13,1,159,-15,-1,159,-13,1,159,-15,3,159,-14,3,161,-13,1,159,-14,3,161,-13,1,161,-15,3,159,-17,3,159,-17,3,161,-15,3,159,-17,3,161,-14,3,161,-17,3,159,-19,1,159,-19,1,161,-17,3,159,-19,1,161,-17,3,161,-19,1,159,-17,-1,159,-17,-1,161,-19,1,159,-17,-1,161,-19,1,161,-17,-1,159,-15,-1,159,-14,-1,161,-17,-1,159,-14,-1,161,-17,-1,161,-15,-1,159,-13,1,159,-13,1,161,-15,-1,159,-13,1,161,-14,-1,161,-13,1,161,-14,3,161,-15,3,159,-14,3,161,-17,3,161,-17,3,159,-17,3,161,-19,1,161,-19,1,159,-19,1,161,-17,-1,161,-17,-1,159,-17,-1,161,-14,-1,161,-15,-1,159,-14,-1,161,-13,1,161,-13,1,159],
[22,"haut",16,1,157,17,2,158,18,1,158,16,1,157,15,2,158,17,2,158,16,1,157,14,1,158,15,2,158,16,1,157,15,0,158,14,1,158,16,1,157,17,0,158,15,0,158,16,1,157,18,1,158,17,0,158,18,1,158,17,2,158,17,3,159,18,1,158,17,3,159,19,1,159,17,2,158,15,2,158,15,3,159,17,2,158,15,3,159,17,3,159,15,2,158,14,1,158,13,1,159,15,2,158,13,1,159,15,3,159,14,1,158,15,0,158,15,-1,159,14,1,158,15,-1,159,13,1,159,15,0,158,17,0,158,17,-1,159,15,0,158,17,-1,159,15,-1,159,17,0,158,18,1,158,19,1,159,17,0,158,19,1,159,17,-1,159,19,1,159,17,3,159,18,3,161,19,1,159,18,3,161,19,1,161,17,3,159,15,3,159,14,3,161,17,3,159,14,3,161,18,3,161,15,3,159,13,1,159,13,1,161,15,3,159,13,1,161,14,3,161,13,1,159,15,-1,159,14,-1,161,13,1,159,14,-1,161,13,1,161,15,-1,159,17,-1,159,18,-1,161,15,-1,159,18,-1,161,14,-1,161,17,-1,159,19,1,159,19,1,161,17,-1,159,19,1,161,18,-1,161,19,1,161,18,3,161,17,3,159,18,3,161,14,3,161,15,3,159,14,3,161,13,1,161,13,1,159,13,1,161,14,-1,161,15,-1,159,14,-1,161,18,-1,161,17,-1,159,18,-1,161,19,1,161,19,1,159],
[23,"haut",0,9,150,0,10,150,1,9,150,0,9,150,0,10,150,0,10,150,0,9,150,0,10,150,0,10,150,0,9,150,-1,9,150,0,10,150,0,9,150,0,8,150,-1,9,150,0,9,150,0,8,150,0,8,150,0,9,150,0,8,150,0,8,150,0,9,150,1,9,150,0,8,150,1,9,150,0,10,150,1,12,152,1,9,150,1,12,152,1,10,152,0,10,150,0,10,150,0,12,152,0,10,150,0,12,152,1,12,152,0,10,150,0,10,150,-1,12,152,0,10,150,-1,12,152,0,12,152,0,10,150,-1,9,150,-1,10,152,0,10,150,-1,10,152,-1,12,152,-1,9,150,0,8,150,-1,8,152,-1,9,150,-1,8,152,-1,10,152,0,8,150,0,8,150,0,7,152,0,8,150,0,7,152,-1,8,152,0,8,150,0,8,150,1,8,152,0,8,150,1,8,152,0,7,152,0,8,150,1,9,150,1,10,152,0,8,150,1,10,152,1,8,152,1,10,152,1,12,152,1,13,154,1,10,152,1,13,154,1,11,154,1,12,152,0,12,152,0,14,154,1,12,152,0,14,154,1,13,154,0,12,152,-1,12,152,-1,13,154,0,12,152,-1,13,154,0,14,154,-1,12,152,-1,10,152,-1,11,154,-1,12,152,-1,11,154,-1,13,154,-1,10,152,-1,8,152,-1,8,154,-1,10,152,-1,8,154,-1,11,154,-1,8,152,0,7,152,0,7,154,-1,8,152,0,7,154,-1,8,154,0,7,152,1,8,152,1,8,154,0,7,152,1,8,154,0,7,154,1,8,152,1,10,152,1,11,154,1,8,152,1,11,154,1,8,154,1,11,154,1,13,154,1,14,156,1,11,154,1,14,156,2,12,156,1,13,154,0,14,154,0,15,156,1,13,154,0,15,156,1,14,156,0,14,154,-1,13,154,-1,14,156,0,14,154,-1,14,156,0,15,156,-1,13,154,-1,11,154,-1,12,156,-1,13,154,-1,12,156,-1,14,156,-1,11,154,-1,8,154,-1,9,156,-1,11,154,-1,9,156,-1,12,156,-1,8,154,0,7,154,0,8,156,-1,8,154,0,8,156,-1,9,156,0,7,154,1,8,154,1,9,156,0,7,154,1,9,156,0,8,156,1,8,154,1,11,154,2,12,156,1,8,154,2,12,156,1,9,156,2,12,156,1,14,156,1,13,154,1,14,156,0,15,156,0,14,154,0,15,156,-1,14,156,-1,13,154,-1,14,156,-1,12,156,-1,11,154,-1,12,156,-1,9,156,-1,8,154,-1,9,156,0,8,156,0,7,154,0,8,156,1,9,156,1,8,154,1,9,156,2,12,156,1,11,154],
[24,"fenster",-5,12,157,-4,14,158,-4,12,158,-5,12,157,-5,14,158,-4,14,158,-5,12,157,-6,12,158,-5,14,158,-5,12,157,-5,10,158,-6,12,158,-5,12,157,-4,10,158,-5,10,158,-5,12,157,-4,12,158,-4,10,158,-4,12,158,-4,14,158,-4,17,160,-4,12,158,-4,17,160,-3,13,160,-4,14,158,-5,14,158,-6,17,160,-4,14,158,-6,17,160,-4,17,160,-5,14,158,-6,12,158,-7,13,160,-5,14,158,-7,13,160,-6,17,160,-6,12,158,-5,10,158,-6,9,160,-6,12,158,-6,9,160,-7,13,160,-5,10,158,-4,10,158,-4,9,160,-5,10,158,-4,9,160,-6,9,160,-4,10,158,-4,12,158,-3,13,160,-4,10,158,-3,13,160,-4,9,160,-3,13,160,-4,17,160,-4,18,163,-3,13,160,-4,18,163,-3,14,163,-4,17,160,-6,17,160,-6,18,163,-4,17,160,-6,18,163,-4,18,163,-6,17,160,-7,13,160,-7,14,163,-6,17,160,-7,14,163,-6,18,163,-7,13,160,-6,9,160,-6,9,163,-7,13,160,-6,9,163,-7,14,163,-6,9,160,-4,9,160,-4,9,163,-6,9,160,-4,9,163,-6,9,163,-4,9,160,-3,13,160,-3,14,163,-4,9,160,-3,14,163,-4,9,163,-3,14,163,-4,18,163,-4,17,160,-4,18,163,-6,18,163,-6,17,160,-6,18,163,-7,14,163,-7,13,160,-7,14,163,-6,9,163,-6,9,160,-6,9,163,-4,9,163,-4,9,160,-4,9,163,-3,14,163,-3,13,160],
[25,"fenster",5,12,157,6,14,158,6,12,158,5,12,157,4,14,158,6,14,158,5,12,157,4,12,158,4,14,158,5,12,157,4,10,158,4,12,158,5,12,157,6,10,158,4,10,158,5,12,157,6,12,158,6,10,158,6,12,158,6,14,158,6,17,160,6,12,158,6,17,160,7,13,160,6,14,158,4,14,158,4,17,160,6,14,158,4,17,160,6,17,160,4,14,158,4,12,158,3,13,160,4,14,158,3,13,160,4,17,160,4,12,158,4,10,158,4,9,160,4,12,158,4,9,160,3,13,160,4,10,158,6,10,158,6,9,160,4,10,158,6,9,160,4,9,160,6,10,158,6,12,158,7,13,160,6,10,158,7,13,160,6,9,160,7,13,160,6,17,160,6,18,163,7,13,160,6,18,163,7,14,163,6,17,160,4,17,160,4,18,163,6,17,160,4,18,163,6,18,163,4,17,160,3,13,160,3,14,163,4,17,160,3,14,163,4,18,163,3,13,160,4,9,160,4,9,163,3,13,160,4,9,163,3,14,163,4,9,160,6,9,160,6,9,163,4,9,160,6,9,163,4,9,163,6,9,160,7,13,160,7,14,163,6,9,160,7,14,163,6,9,163,7,14,163,6,18,163,6,17,160,6,18,163,4,18,163,4,17,160,4,18,163,3,14,163,3,13,160,3,14,163,4,9,163,4,9,160,4,9,163,6,9,163,6,9,160,6,9,163,7,14,163,7,13,160],
[26,"baret",-10,12,167,-10,17,167,0,17,167,-10,12,167,0,17,167,0,12,167,-10,12,170,0,12,170,0,14,170,-10,12,170,0,14,170,-10,14,170,-10,12,167,0,12,167,0,12,170,-10,12,167,0,12,170,-10,12,170,0,17,167,-10,17,167,-10,14,170,0,17,167,-10,14,170,0,14,170,-10,12,167,-10,12,170,-10,14,170,-10,12,167,-10,14,170,-10,17,167,0,12,167,0,17,167,0,14,170,0,12,167,0,14,170,0,12,170],
[27,"baret",0,12,167,0,17,167,10,17,167,0,12,167,10,17,167,10,12,167,0,12,170,10,12,170,10,14,170,0,12,170,10,14,170,0,14,170,0,12,167,10,12,167,10,12,170,0,12,167,10,12,170,0,12,170,10,17,167,0,17,167,0,14,170,10,17,167,0,14,170,10,14,170,0,12,167,0,12,170,0,14,170,0,12,167,0,14,170,0,17,167,10,12,167,10,17,167,10,14,170,10,12,167,10,14,170,10,12,170],
[28,"binokular",-2,1,147,-2,9,147,2,9,147,-2,1,147,2,9,147,2,1,147,-2,3,149,2,3,149,2,11,149,-2,3,149,2,11,149,-2,11,149,-2,1,147,2,1,147,2,3,149,-2,1,147,2,3,149,-2,3,149,2,9,147,-2,9,147,-2,11,149,2,9,147,-2,11,149,2,11,149,-2,1,147,-2,3,149,-2,11,149,-2,1,147,-2,11,149,-2,9,147,2,1,147,2,9,147,2,11,149,2,1,147,2,11,149,2,3,149],
[29,"baret",16,1,163,14,9,163,16,1,166,14,9,163,14,9,166,16,1,166,14,9,163,8,15,163,14,9,166,8,15,163,8,15,166,14,9,166,8,15,163,0,17,163,8,15,166,0,17,163,0,17,166,8,15,166,0,17,163,-8,15,163,0,17,166,-8,15,163,-8,15,166,0,17,166,-8,15,163,-14,9,163,-8,15,166,-14,9,163,-14,9,166,-8,15,166,-14,9,163,-16,1,163,-14,9,166,-16,1,163,-16,1,166,-14,9,166,-16,1,163,-14,-7,163,-16,1,166,-14,-7,163,-14,-7,166,-16,1,166,-14,-7,163,-8,-13,163,-14,-7,166,-8,-13,163,-8,-13,166,-14,-7,166,-8,-13,163,0,-15,163,-8,-13,166,0,-15,163,0,-15,166,-8,-13,166,0,-15,163,8,-13,163,0,-15,166,8,-13,163,8,-13,166,0,-15,166,8,-13,163,14,-7,163,8,-13,166,14,-7,163,14,-7,166,8,-13,166,14,-7,163,16,1,163,14,-7,166,16,1,163,16,1,166,14,-7,166,16,1,166,14,9,166,15,1,169,14,9,166,13,8,169,15,1,169,14,9,166,8,15,166,13,8,169,8,15,166,7,14,169,13,8,169,8,15,166,0,17,166,7,14,169,0,17,166,0,16,169,7,14,169,0,17,166,-8,15,166,0,16,169,-8,15,166,-7,14,169,0,16,169,-8,15,166,-14,9,166,-7,14,169,-14,9,166,-13,8,169,-7,14,169,-14,9,166,-16,1,166,-13,8,169,-16,1,166,-15,1,169,-13,8,169,-16,1,166,-14,-7,166,-15,1,169,-14,-7,166,-13,-6,169,-15,1,169,-14,-7,166,-8,-13,166,-13,-6,169,-8,-13,166,-7,-12,169,-13,-6,169,-8,-13,166,0,-15,166,-7,-12,169,0,-15,166,0,-14,169,-7,-12,169,0,-15,166,8,-13,166,0,-14,169,8,-13,166,7,-12,169,0,-14,169,8,-13,166,14,-7,166,7,-12,169,14,-7,166,13,-6,169,7,-12,169,14,-7,166,16,1,166,13,-6,169,16,1,166,15,1,169,13,-6,169,15,1,169,13,8,169,13,1,172,13,8,169,12,8,172,13,1,172,13,8,169,7,14,169,12,8,172,7,14,169,7,13,172,12,8,172,7,14,169,0,16,169,7,13,172,0,16,169,0,14,172,7,13,172,0,16,169,-7,14,169,0,14,172,-7,14,169,-7,13,172,0,14,172,-7,14,169,-13,8,169,-7,13,172,-13,8,169,-12,8,172,-7,13,172,-13,8,169,-15,1,169,-12,8,172,-15,1,169,-13,1,172,-12,8,172,-15,1,169,-13,-6,169,-13,1,172,-13,-6,169,-12,-6,172,-13,1,172,-13,-6,169,-7,-12,169,-12,-6,172,-7,-12,169,-7,-11,172,-12,-6,172,-7,-12,169,0,-14,169,-7,-11,172,0,-14,169,0,-12,172,-7,-11,172,0,-14,169,7,-12,169,0,-12,172,7,-12,169,7,-11,172,0,-12,172,7,-12,169,13,-6,169,7,-11,172,13,-6,169,12,-6,172,7,-11,172,13,-6,169,15,1,169,12,-6,172,15,1,169,13,1,172,12,-6,172,13,1,172,12,8,172,10,1,174,12,8,172,9,6,174,10,1,174,12,8,172,7,13,172,9,6,174,7,13,172,5,10,174,9,6,174,7,13,172,0,14,172,5,10,174,0,14,172,0,11,174,5,10,174,0,14,172,-7,13,172,0,11,174,-7,13,172,-5,10,174,0,11,174,-7,13,172,-12,8,172,-5,10,174,-12,8,172,-9,6,174,-5,10,174,-12,8,172,-13,1,172,-9,6,174,-13,1,172,-10,1,174,-9,6,174,-13,1,172,-12,-6,172,-10,1,174,-12,-6,172,-9,-4,174,-10,1,174,-12,-6,172,-7,-11,172,-9,-4,174,-7,-11,172,-5,-8,174,-9,-4,174,-7,-11,172,0,-12,172,-5,-8,174,0,-12,172,0,-9,174,-5,-8,174,0,-12,172,7,-11,172,0,-9,174,7,-11,172,5,-8,174,0,-9,174,7,-11,172,12,-6,172,5,-8,174,12,-6,172,9,-4,174,5,-8,174,12,-6,172,13,1,172,9,-4,174,13,1,172,10,1,174,9,-4,174,10,1,174,9,6,174,0,1,175,9,6,174,0,1,175,0,1,175,9,6,174,5,10,174,0,1,175,5,10,174,0,1,175,0,1,175,5,10,174,0,11,174,0,1,175,0,11,174,0,1,175,0,1,175,0,11,174,-5,10,174,0,1,175,-5,10,174,0,1,175,0,1,175,-5,10,174,-9,6,174,0,1,175,-9,6,174,0,1,175,0,1,175,-9,6,174,-10,1,174,0,1,175,-10,1,174,0,1,175,0,1,175,-10,1,174,-9,-4,174,0,1,175,-9,-4,174,0,1,175,0,1,175,-9,-4,174,-5,-8,174,0,1,175,-5,-8,174,0,1,175,0,1,175,-5,-8,174,0,-9,174,0,1,175,0,-9,174,0,1,175,0,1,175,0,-9,174,5,-8,174,0,1,175,5,-8,174,0,1,175,0,1,175,5,-8,174,9,-4,174,0,1,175,9,-4,174,0,1,175,0,1,175,9,-4,174,10,1,174,0,1,175,10,1,174,0,1,175,0,1,175],
[30,"messing",13,8,169,12,11,169,13,9,169,13,8,169,13,9,169,14,7,169,6,4,174,6,4,174,6,5,174,6,4,174,6,5,174,5,6,174,13,8,169,14,7,169,6,4,174,13,8,169,6,4,174,6,4,174,13,9,169,12,11,169,5,6,174,13,9,169,5,6,174,6,5,174,13,8,169,6,4,174,5,6,174,13,8,169,5,6,174,12,11,169,14,7,169,13,9,169,6,5,174,14,7,169,6,5,174,6,4,174],
[31,"uniform",25,-3,126,22,-2,126,20,6,103,25,-3,126,20,6,103,30,5,103,30,10,105,30,5,103,20,6,103,25,2,128,22,-2,126,25,-3,126,22,-2,126,20,1,126,20,9,103,22,-2,126,20,9,103,20,6,103,30,10,105,20,6,103,20,9,103,25,2,128,20,1,126,22,-2,126,20,1,126,20,4,128,20,12,105,20,1,126,20,12,105,20,9,103,30,10,105,20,9,103,20,12,105,25,2,128,20,4,128,20,1,126,20,4,128,22,6,129,20,14,106,20,4,128,20,14,106,20,12,105,30,10,105,20,12,105,20,14,106,25,2,128,22,6,129,20,4,128,22,6,129,25,7,130,30,15,107,22,6,129,30,15,107,20,14,106,30,10,105,20,14,106,30,15,107,25,2,128,25,7,130,22,6,129,25,7,130,28,6,130,33,14,107,25,7,130,33,14,107,30,15,107,30,10,105,30,15,107,33,14,107,25,2,128,28,6,130,25,7,130,28,6,130,30,3,130,35,11,107,28,6,130,35,11,107,33,14,107,30,10,105,33,14,107,35,11,107,25,2,128,30,3,130,28,6,130,30,3,130,30,0,128,35,8,105,30,3,130,35,8,105,35,11,107,30,10,105,35,11,107,35,8,105,25,2,128,30,0,128,30,3,130,30,0,128,28,-2,127,33,6,104,30,0,128,33,6,104,35,8,105,30,10,105,35,8,105,33,6,104,25,2,128,28,-2,127,30,0,128,28,-2,127,25,-3,126,30,5,103,28,-2,127,30,5,103,33,6,104,30,10,105,33,6,104,30,5,103,25,2,128,25,-3,126,28,-2,127],
[32,"uniform",20,13,101,20,11,101,14,27,114,20,13,101,14,27,114,16,29,114,16,26,118,16,29,114,14,27,114,20,10,105,20,11,101,20,13,101,20,11,101,20,9,102,12,25,115,20,11,101,12,25,115,14,27,114,16,26,118,14,27,114,12,25,115,20,10,105,20,9,102,20,11,101,20,9,102,20,7,105,12,23,118,20,9,102,12,23,118,12,25,115,16,26,118,12,25,115,12,23,118,20,10,105,20,7,105,20,9,102,20,7,105,20,6,107,14,22,120,20,7,105,14,22,120,12,23,118,16,26,118,12,23,118,14,22,120,20,10,105,20,6,107,20,7,105,20,6,107,20,7,109,16,23,122,20,6,107,16,23,122,14,22,120,16,26,118,14,22,120,16,23,122,20,10,105,20,7,109,20,6,107,20,7,109,32,9,109,18,25,122,20,7,109,18,25,122,16,23,122,16,26,118,16,23,122,18,25,122,20,10,105,32,9,109,20,7,109,32,9,109,34,11,108,20,27,121,32,9,109,20,27,121,18,25,122,16,26,118,18,25,122,20,27,121,20,10,105,34,11,108,32,9,109,34,11,108,34,13,106,20,29,119,34,11,108,20,29,119,20,27,121,16,26,118,20,27,121,20,29,119,20,10,105,34,13,106,34,11,108,34,13,106,32,14,103,18,30,116,34,13,106,18,30,116,20,29,119,16,26,118,20,29,119,18,30,116,20,10,105,32,14,103,34,13,106,32,14,103,20,13,101,16,29,114,32,14,103,16,29,114,18,30,116,16,26,118,18,30,116,16,29,114,20,10,105,20,13,101,32,14,103],
[33,"haut",14,28,114,16,30,114,17,28,114,14,28,114,14,31,114,16,30,114,14,28,114,12,30,114,14,31,114,14,28,114,11,28,114,12,30,114,14,28,114,12,26,114,11,28,114,14,28,114,14,25,114,12,26,114,14,28,114,16,26,114,14,25,114,14,28,114,17,28,114,16,26,114,17,28,114,16,30,114,17,31,116,17,28,114,17,31,116,19,28,116,16,30,114,14,31,114,14,33,116,16,30,114,14,33,116,17,31,116,14,31,114,12,30,114,11,31,116,14,31,114,11,31,116,14,33,116,12,30,114,11,28,114,9,28,116,12,30,114,9,28,116,11,31,116,11,28,114,12,26,114,11,25,116,11,28,114,11,25,116,9,28,116,12,26,114,14,25,114,14,23,116,12,26,114,14,23,116,11,25,116,14,25,114,16,26,114,17,25,116,14,25,114,17,25,116,14,23,116,16,26,114,17,28,114,19,28,116,16,26,114,19,28,116,17,25,116,19,28,116,17,31,116,19,33,118,19,28,116,19,33,118,20,28,118,17,31,116,14,33,116,14,34,118,17,31,116,14,34,118,19,33,118,14,33,116,11,31,116,10,33,118,14,33,116,10,33,118,14,34,118,11,31,116,9,28,116,8,28,118,11,31,116,8,28,118,10,33,118,9,28,116,11,25,116,10,24,118,9,28,116,10,24,118,8,28,118,11,25,116,14,23,116,14,22,118,11,25,116,14,22,118,10,24,118,14,23,116,17,25,116,19,24,118,14,23,116,19,24,118,14,22,118,17,25,116,19,28,116,20,28,118,17,25,116,20,28,118,19,24,118,20,28,118,19,33,118,19,33,121,20,28,118,19,33,121,21,28,121,19,33,118,14,34,118,14,35,121,19,33,118,14,35,121,19,33,121,14,34,118,10,33,118,9,33,121,14,34,118,9,33,121,14,35,121,10,33,118,8,28,118,7,28,121,10,33,118,7,28,121,9,33,121,8,28,118,10,24,118,9,23,121,8,28,118,9,23,121,7,28,121,10,24,118,14,22,118,14,21,121,10,24,118,14,21,121,9,23,121,14,22,118,19,24,118,19,23,121,14,22,118,19,23,121,14,21,121,19,24,118,20,28,118,21,28,121,19,24,118,21,28,121,19,23,121,21,28,121,19,33,121,19,33,118,19,33,121,14,35,121,14,34,118,14,35,121,9,33,121,10,33,118,9,33,121,7,28,121,8,28,118,7,28,121,9,23,121,10,24,118,9,23,121,14,21,121,14,22,118,14,21,121,19,23,121,19,24,118,19,23,121,21,28,121,20,28,118,14,28,121,9,23,121,14,21,121,14,28,121,14,21,121,19,23,121,14,28,121,19,23,121,21,28,121,14,28,121,21,28,121,19,33,121,14,28,121,19,33,121,14,35,121,14,28,121,14,35,121,9,33,121,14,28,121,9,33,121,7,28,121,14,28,121,7,28,121,9,23,121],
[34,"uniform",-25,-3,129,-28,-2,130,-35,-6,105,-25,-3,129,-35,-6,105,-20,-7,104,-20,-2,103,-20,-7,104,-35,-6,105,-25,2,128,-28,-2,130,-25,-3,129,-28,-2,130,-30,1,130,-37,-4,105,-28,-2,130,-37,-4,105,-35,-6,105,-20,-2,103,-35,-6,105,-37,-4,105,-25,2,128,-30,1,130,-28,-2,130,-30,1,130,-30,4,129,-37,0,104,-30,1,130,-37,0,104,-37,-4,105,-20,-2,103,-37,-4,105,-37,0,104,-25,2,128,-30,4,129,-30,1,130,-30,4,129,-28,7,128,-35,3,103,-30,4,129,-35,3,103,-37,0,104,-20,-2,103,-37,0,104,-35,3,103,-25,2,128,-28,7,128,-30,4,129,-28,7,128,-25,7,127,-20,3,102,-28,7,128,-20,3,102,-35,3,103,-20,-2,103,-35,3,103,-20,3,102,-25,2,128,-25,7,127,-28,7,128,-25,7,127,-22,6,126,-20,2,101,-25,7,127,-20,2,101,-20,3,102,-20,-2,103,-20,3,102,-20,2,101,-25,2,128,-22,6,126,-25,7,127,-22,6,126,-20,4,126,-20,0,101,-22,6,126,-20,0,101,-20,2,101,-20,-2,103,-20,2,101,-20,0,101,-25,2,128,-20,4,126,-22,6,126,-20,4,126,-20,0,127,-20,-4,102,-20,4,126,-20,-4,102,-20,0,101,-20,-2,103,-20,0,101,-20,-4,102,-25,2,128,-20,0,127,-20,4,126,-20,0,127,-22,-2,128,-20,-6,103,-20,0,127,-20,-6,103,-20,-4,102,-20,-2,103,-20,-4,102,-20,-6,103,-25,2,128,-22,-2,128,-20,0,127,-22,-2,128,-25,-3,129,-20,-7,104,-22,-2,128,-20,-7,104,-20,-6,103,-20,-2,103,-20,-6,103,-20,-7,104,-25,2,128,-25,-3,129,-22,-2,128],
[35,"uniform",-32,0,99,-35,1,100,-31,14,107,-32,0,99,-31,14,107,-28,14,106,-28,12,110,-28,14,106,-31,14,107,-32,-2,103,-35,1,100,-32,0,99,-35,1,100,-37,0,102,-33,14,109,-35,1,100,-33,14,109,-31,14,107,-28,12,110,-31,14,107,-33,14,109,-32,-2,103,-37,0,102,-35,1,100,-37,0,102,-37,-2,105,-33,12,112,-37,0,102,-33,12,112,-33,14,109,-28,12,110,-33,14,109,-33,12,112,-32,-2,103,-37,-2,105,-37,0,102,-37,-2,105,-35,-3,107,-31,11,114,-37,-2,105,-31,11,114,-33,12,112,-28,12,110,-33,12,112,-31,11,114,-32,-2,103,-35,-3,107,-37,-2,105,-35,-3,107,-32,-4,108,-28,10,115,-35,-3,107,-28,10,115,-31,11,114,-28,12,110,-31,11,114,-28,10,115,-32,-2,103,-32,-4,108,-35,-3,107,-32,-4,108,-20,-4,106,-25,10,113,-32,-4,108,-25,10,113,-28,10,115,-28,12,110,-28,10,115,-25,10,113,-32,-2,103,-20,-4,106,-32,-4,108,-20,-4,106,-20,-4,104,-23,10,111,-20,-4,106,-23,10,111,-25,10,113,-28,12,110,-25,10,113,-23,10,111,-32,-2,103,-20,-4,104,-20,-4,106,-20,-4,104,-20,-2,101,-23,12,108,-20,-4,104,-23,12,108,-23,10,111,-28,12,110,-23,10,111,-23,12,108,-32,-2,103,-20,-2,101,-20,-4,104,-20,-2,101,-20,-1,99,-25,13,106,-20,-2,101,-25,13,106,-23,12,108,-28,12,110,-23,12,108,-25,13,106,-32,-2,103,-20,-1,99,-20,-2,101,-20,-1,99,-32,0,99,-28,14,106,-20,-1,99,-28,14,106,-25,13,106,-28,12,110,-25,13,106,-28,14,106,-32,-2,103,-32,0,99,-20,-1,99],
[36,"haut",-28,14,105,-26,16,105,-25,14,105,-28,14,105,-28,17,105,-26,16,105,-28,14,105,-30,16,105,-28,17,105,-28,14,105,-31,14,105,-30,16,105,-28,14,105,-30,12,105,-31,14,105,-28,14,105,-28,11,105,-30,12,105,-28,14,105,-26,12,105,-28,11,105,-28,14,105,-25,14,105,-26,12,105,-25,14,105,-26,16,105,-25,17,107,-25,14,105,-25,17,107,-23,14,107,-26,16,105,-28,17,105,-28,19,107,-26,16,105,-28,19,107,-25,17,107,-28,17,105,-30,16,105,-31,17,107,-28,17,105,-31,17,107,-28,19,107,-30,16,105,-31,14,105,-33,14,107,-30,16,105,-33,14,107,-31,17,107,-31,14,105,-30,12,105,-31,11,107,-31,14,105,-31,11,107,-33,14,107,-30,12,105,-28,11,105,-28,9,107,-30,12,105,-28,9,107,-31,11,107,-28,11,105,-26,12,105,-25,11,107,-28,11,105,-25,11,107,-28,9,107,-26,12,105,-25,14,105,-23,14,107,-26,12,105,-23,14,107,-25,11,107,-23,14,107,-25,17,107,-23,19,109,-23,14,107,-23,19,109,-22,14,109,-25,17,107,-28,19,107,-28,20,109,-25,17,107,-28,20,109,-23,19,109,-28,19,107,-31,17,107,-32,19,109,-28,19,107,-32,19,109,-28,20,109,-31,17,107,-33,14,107,-34,14,109,-31,17,107,-34,14,109,-32,19,109,-33,14,107,-31,11,107,-32,10,109,-33,14,107,-32,10,109,-34,14,109,-31,11,107,-28,9,107,-28,8,109,-31,11,107,-28,8,109,-32,10,109,-28,9,107,-25,11,107,-23,10,109,-28,9,107,-23,10,109,-28,8,109,-25,11,107,-23,14,107,-22,14,109,-25,11,107,-22,14,109,-23,10,109,-22,14,109,-23,19,109,-23,19,112,-22,14,109,-23,19,112,-21,14,112,-23,19,109,-28,20,109,-28,21,112,-23,19,109,-28,21,112,-23,19,112,-28,20,109,-32,19,109,-33,19,112,-28,20,109,-33,19,112,-28,21,112,-32,19,109,-34,14,109,-35,14,112,-32,19,109,-35,14,112,-33,19,112,-34,14,109,-32,10,109,-33,9,112,-34,14,109,-33,9,112,-35,14,112,-32,10,109,-28,8,109,-28,7,112,-32,10,109,-28,7,112,-33,9,112,-28,8,109,-23,10,109,-23,9,112,-28,8,109,-23,9,112,-28,7,112,-23,10,109,-22,14,109,-21,14,112,-23,10,109,-21,14,112,-23,9,112,-21,14,112,-23,19,112,-23,19,109,-23,19,112,-28,21,112,-28,20,109,-28,21,112,-33,19,112,-32,19,109,-33,19,112,-35,14,112,-34,14,109,-35,14,112,-33,9,112,-32,10,109,-33,9,112,-28,7,112,-28,8,109,-28,7,112,-23,9,112,-23,10,109,-23,9,112,-21,14,112,-22,14,109,-28,14,112,-33,9,112,-28,7,112,-28,14,112,-28,7,112,-23,9,112,-28,14,112,-23,9,112,-21,14,112,-28,14,112,-21,14,112,-23,19,112,-28,14,112,-23,19,112,-28,21,112,-28,14,112,-28,21,112,-33,19,112,-28,14,112,-33,19,112,-35,14,112,-28,14,112,-35,14,112,-33,9,112],
[37,"binokular",12,35,122,11,35,124,11,26,126,12,35,122,11,26,126,12,25,124,8,25,124,12,25,124,11,26,126,8,35,122,11,35,124,12,35,122,11,35,124,9,36,125,9,26,127,11,35,124,9,26,127,11,26,126,8,25,124,11,26,126,9,26,127,8,35,122,9,36,125,11,35,124,9,36,125,7,36,125,7,26,127,9,36,125,7,26,127,9,26,127,8,25,124,9,26,127,7,26,127,8,35,122,7,36,125,9,36,125,7,36,125,5,35,124,5,26,126,7,36,125,5,26,126,7,26,127,8,25,124,7,26,127,5,26,126,8,35,122,5,35,124,7,36,125,5,35,124,5,35,122,5,25,124,5,35,124,5,25,124,5,26,126,8,25,124,5,26,126,5,25,124,8,35,122,5,35,122,5,35,124,5,35,122,5,34,120,5,25,122,5,35,122,5,25,122,5,25,124,8,25,124,5,25,124,5,25,122,8,35,122,5,34,120,5,35,122,5,34,120,7,34,119,7,24,121,5,34,120,7,24,121,5,25,122,8,25,124,5,25,122,7,24,121,8,35,122,7,34,119,5,34,120,7,34,119,9,34,119,9,24,121,7,34,119,9,24,121,7,24,121,8,25,124,7,24,121,9,24,121,8,35,122,9,34,119,7,34,119,9,34,119,11,34,120,11,25,122,9,34,119,11,25,122,9,24,121,8,25,124,9,24,121,11,25,122,8,35,122,11,34,120,9,34,119,11,34,120,12,35,122,12,25,124,11,34,120,12,25,124,11,25,122,8,25,124,11,25,122,12,25,124,8,35,122,12,35,122,11,34,120],
[38,"binokular",20,35,122,19,35,124,19,26,126,20,35,122,19,26,126,20,25,124,16,25,124,20,25,124,19,26,126,16,35,122,19,35,124,20,35,122,19,35,124,17,36,125,17,26,127,19,35,124,17,26,127,19,26,126,16,25,124,19,26,126,17,26,127,16,35,122,17,36,125,19,35,124,17,36,125,15,36,125,15,26,127,17,36,125,15,26,127,17,26,127,16,25,124,17,26,127,15,26,127,16,35,122,15,36,125,17,36,125,15,36,125,13,35,124,13,26,126,15,36,125,13,26,126,15,26,127,16,25,124,15,26,127,13,26,126,16,35,122,13,35,124,15,36,125,13,35,124,13,35,122,13,25,124,13,35,124,13,25,124,13,26,126,16,25,124,13,26,126,13,25,124,16,35,122,13,35,122,13,35,124,13,35,122,13,34,120,13,25,122,13,35,122,13,25,122,13,25,124,16,25,124,13,25,124,13,25,122,16,35,122,13,34,120,13,35,122,13,34,120,15,34,119,15,24,121,13,34,120,15,24,121,13,25,122,16,25,124,13,25,122,15,24,121,16,35,122,15,34,119,13,34,120,15,34,119,17,34,119,17,24,121,15,34,119,17,24,121,15,24,121,16,25,124,15,24,121,17,24,121,16,35,122,17,34,119,15,34,119,17,34,119,19,34,120,19,25,122,17,34,119,19,25,122,17,24,121,16,25,124,17,24,121,19,25,122,16,35,122,19,34,120,17,34,119,19,34,120,20,35,122,20,25,124,19,34,120,20,25,124,19,25,122,16,25,124,19,25,122,20,25,124,16,35,122,20,35,122,19,34,120],
[39,"stahl",7,32,121,7,33,125,17,33,125,7,32,121,17,33,125,17,32,121,7,29,122,17,29,122,17,30,125,7,29,122,17,30,125,7,30,125,7,32,121,17,32,121,17,29,122,7,32,121,17,29,122,7,29,122,17,33,125,7,33,125,7,30,125,17,33,125,7,30,125,17,30,125,7,32,121,7,29,122,7,30,125,7,32,121,7,30,125,7,33,125,17,32,121,17,33,125,17,30,125,17,32,121,17,30,125,17,29,122],
[40,"haut",6,0,140,5,1,140,8,5,153,6,0,140,8,5,153,10,0,153,5,1,140,2,2,140,3,8,153,5,1,140,3,8,153,8,5,153,2,2,140,-2,2,140,-3,8,153,2,2,140,-3,8,153,3,8,153,-2,2,140,-4,1,140,-8,5,153,-2,2,140,-8,5,153,-3,8,153,-4,1,140,-5,0,140,-10,0,153,-4,1,140,-10,0,153,-8,5,153,-5,0,140,-4,-6,140,-8,-7,153,-5,0,140,-8,-7,153,-10,0,153,-4,-6,140,-2,-9,140,-3,-12,153,-4,-6,140,-3,-12,153,-8,-7,153,-2,-9,140,2,-9,140,3,-12,153,-2,-9,140,3,-12,153,-3,-12,153,2,-9,140,5,-6,140,8,-7,153,2,-9,140,8,-7,153,3,-12,153,5,-6,140,6,0,140,10,0,153,5,-6,140,10,0,153,8,-7,153]
]; // V22ay: der Kommandant KOPIERT aus dem 3D-Betrachter: 40 Bauteile, 1440 Dreiecke, Ecken in Zentimetern (x quer, y laengs, z hoch), die Gang-Pivot bleiben draussen, die Figur steht
const HQ22ay=[
[1,"holz_d",-220,-270,18,-220,90,18,220,90,18,-220,-270,18,220,90,18,220,-270,18,-220,-270,30,220,-270,30,220,90,30,-220,-270,30,220,90,30,-220,90,30,-220,-270,18,220,-270,18,220,-270,30,-220,-270,18,220,-270,30,-220,-270,30,220,90,18,-220,90,18,-220,90,30,220,90,18,-220,90,30,220,90,30,-220,-270,18,-220,-270,30,-220,90,30,-220,-270,18,-220,90,30,-220,90,18,220,-270,18,220,90,18,220,90,30,220,-270,18,220,90,30,220,-270,30],
[2,"putz",-200,-240,30,-200,60,30,200,60,30,-200,-240,30,200,60,30,200,-240,30,-200,-240,210,200,-240,210,200,60,210,-200,-240,210,200,60,210,-200,60,210,-200,-240,30,200,-240,30,200,-240,210,-200,-240,30,200,-240,210,-200,-240,210,200,60,30,-200,60,30,-200,60,210,200,60,30,-200,60,210,200,60,210,-200,-240,30,-200,-240,210,-200,60,210,-200,-240,30,-200,60,210,-200,60,30,200,-240,30,200,60,30,200,60,210,200,-240,30,200,60,210,200,-240,210],
[3,"holz",23,55,25,23,64,25,118,64,25,23,55,25,118,64,25,118,55,25,23,55,185,118,64,185,23,64,185,23,55,185,118,55,185,118,64,185,23,55,25,118,55,25,118,55,185,23,55,25,118,55,185,23,55,185,23,64,25,23,64,185,118,64,185,23,64,25,118,64,185,118,64,25,23,55,25,23,55,185,23,64,185,23,55,25,23,64,185,23,64,25,118,55,25,118,64,25,118,64,185,118,55,25,118,64,185,118,55,185],
[4,"holz_d",35,66,18,35,88,18,106,88,18,35,66,18,106,88,18,106,66,18,35,66,32,106,88,32,35,88,32,35,66,32,106,66,32,106,88,32,35,66,18,106,66,18,106,66,32,35,66,18,106,66,32,35,66,32,35,88,18,35,88,32,106,88,32,35,88,18,106,88,32,106,88,18,35,66,18,35,66,32,35,88,32,35,66,18,35,88,32,35,88,18,106,66,18,106,88,18,106,88,32,106,66,18,106,88,32,106,66,32],
[5,"holz_d",28,57,30,28,65,30,113,65,30,28,57,30,113,65,30,113,57,30,28,57,180,113,57,180,113,65,180,28,57,180,113,65,180,28,65,180,28,57,30,113,57,30,113,57,180,28,57,30,113,57,180,28,57,180,113,65,30,28,65,30,28,65,180,113,65,30,28,65,180,113,65,180,28,57,30,28,57,180,28,65,180,28,57,30,28,65,180,28,65,30,113,57,30,113,65,30,113,65,180,113,57,30,113,65,180,113,57,180],
[6,"putz",-102,56,96,-102,61,96,-18,61,96,-102,56,96,-18,61,96,-18,56,96,-102,56,175,-18,56,175,-18,61,175,-102,56,175,-18,61,175,-102,61,175,-102,56,96,-18,56,96,-18,56,175,-102,56,96,-18,56,175,-102,56,175,-18,61,96,-102,61,96,-102,61,175,-18,61,96,-102,61,175,-18,61,175,-102,56,96,-102,56,175,-102,61,175,-102,56,96,-102,61,175,-102,61,96,-18,56,96,-18,61,96,-18,61,175,-18,56,96,-18,61,175,-18,56,175],
[7,"holz_d",-100,55,97,-100,64,97,-20,64,97,-100,55,97,-20,64,97,-20,55,97,-100,55,173,-20,64,173,-100,64,173,-100,55,173,-20,55,173,-20,64,173,-100,55,97,-20,55,97,-20,55,173,-100,55,97,-20,55,173,-100,55,173,-100,64,97,-100,64,173,-20,64,173,-100,64,97,-20,64,173,-20,64,97,-100,55,97,-100,55,173,-100,64,173,-100,55,97,-100,64,173,-100,64,97,-20,55,97,-20,64,97,-20,64,173,-20,55,97,-20,64,173,-20,55,173],
[8,"fenster",-95,57,102,-95,65,102,-25,65,102,-95,57,102,-25,65,102,-25,57,102,-95,57,168,-25,57,168,-25,65,168,-95,57,168,-25,65,168,-95,65,168,-95,57,102,-25,57,102,-25,57,168,-95,57,102,-25,57,168,-95,57,168,-25,65,102,-95,65,102,-95,65,168,-25,65,102,-95,65,168,-25,65,168,-95,57,102,-95,57,168,-95,65,168,-95,57,102,-95,65,168,-95,65,102,-25,57,102,-25,65,102,-25,65,168,-25,57,102,-25,65,168,-25,57,168],
[9,"putz",-202,56,96,-202,61,96,-118,61,96,-202,56,96,-118,61,96,-118,56,96,-202,56,175,-118,56,175,-118,61,175,-202,56,175,-118,61,175,-202,61,175,-202,56,96,-118,56,96,-118,56,175,-202,56,96,-118,56,175,-202,56,175,-118,61,96,-202,61,96,-202,61,175,-118,61,96,-202,61,175,-118,61,175,-202,56,96,-202,56,175,-202,61,175,-202,56,96,-202,61,175,-202,61,96,-118,56,96,-118,61,96,-118,61,175,-118,56,96,-118,61,175,-118,56,175],
[10,"holz_d",-200,55,97,-200,64,97,-120,64,97,-200,55,97,-120,64,97,-120,55,97,-200,55,173,-120,64,173,-200,64,173,-200,55,173,-120,55,173,-120,64,173,-200,55,97,-120,55,97,-120,55,173,-200,55,97,-120,55,173,-200,55,173,-200,64,97,-200,64,173,-120,64,173,-200,64,97,-120,64,173,-120,64,97,-200,55,97,-200,55,173,-200,64,173,-200,55,97,-200,64,173,-200,64,97,-120,55,97,-120,64,97,-120,64,173,-120,55,97,-120,64,173,-120,55,173],
[11,"fenster",-195,57,102,-195,65,102,-125,65,102,-195,57,102,-125,65,102,-125,57,102,-195,57,168,-125,57,168,-125,65,168,-195,57,168,-125,65,168,-195,65,168,-195,57,102,-125,57,102,-125,57,168,-195,57,102,-125,57,168,-195,57,168,-125,65,102,-195,65,102,-195,65,168,-125,65,102,-195,65,168,-125,65,168,-195,57,102,-195,57,168,-195,65,168,-195,57,102,-195,65,168,-195,65,102,-125,57,102,-125,65,102,-125,65,168,-125,57,102,-125,65,168,-125,57,168],
[12,"dach",-230,-99,317,-230,86,187,230,86,187,-230,-99,317,230,86,187,230,-99,317,-230,-91,328,230,-91,328,230,94,198,-230,-91,328,230,94,198,-230,94,198,-230,-99,317,230,-99,317,230,-91,328,-230,-99,317,230,-91,328,-230,-91,328,230,86,187,-230,86,187,-230,94,198,230,86,187,-230,94,198,230,94,198,-230,-99,317,-230,-91,328,-230,94,198,-230,-99,317,-230,94,198,-230,86,187,230,-99,317,230,86,187,230,94,198,230,-99,317,230,94,198,230,-91,328],
[13,"dach",-230,-266,187,-230,-81,317,230,-81,317,-230,-266,187,230,-81,317,230,-266,187,-230,-274,198,230,-274,198,230,-89,328,-230,-274,198,230,-89,328,-230,-89,328,-230,-266,187,230,-266,187,230,-274,198,-230,-266,187,230,-274,198,-230,-274,198,230,-81,317,-230,-81,317,-230,-89,328,230,-81,317,-230,-89,328,230,-89,328,-230,-266,187,-230,-274,198,-230,-89,328,-230,-266,187,-230,-89,328,-230,-81,317,230,-266,187,230,-81,317,230,-89,328,230,-266,187,230,-89,328,230,-274,198],
[14,"holz_d",-235,-97,316,-235,-83,316,235,-83,316,-235,-97,316,235,-83,316,235,-97,316,-235,-97,328,235,-97,328,235,-83,328,-235,-97,328,235,-83,328,-235,-83,328,-235,-97,316,235,-97,316,235,-97,328,-235,-97,316,235,-97,328,-235,-97,328,235,-83,316,-235,-83,316,-235,-83,328,235,-83,316,-235,-83,328,235,-83,328,-235,-97,316,-235,-97,328,-235,-83,328,-235,-97,316,-235,-83,328,-235,-83,316,235,-97,316,235,-83,316,235,-83,328,235,-97,316,235,-83,328,235,-97,328],
[15,"putz",-208,-197,210,-208,17,210,-182,17,210,-208,-197,210,-182,17,210,-182,-197,210,-208,-197,247,-182,-197,247,-182,17,247,-208,-197,247,-182,17,247,-208,17,247,-208,-197,210,-182,-197,210,-182,-197,247,-208,-197,210,-182,-197,247,-208,-197,247,-182,17,210,-208,17,210,-208,17,247,-182,17,210,-208,17,247,-182,17,247,-208,-197,210,-208,-197,247,-208,17,247,-208,-197,210,-208,17,247,-208,17,210,-182,-197,210,-182,17,210,-182,17,247,-182,-197,210,-182,17,247,-182,-197,247],
[16,"putz",-208,-144,247,-208,-35,247,-182,-35,247,-208,-144,247,-182,-35,247,-182,-144,247,-208,-144,284,-182,-144,284,-182,-35,284,-208,-144,284,-182,-35,284,-208,-35,284,-208,-144,247,-182,-144,247,-182,-144,284,-208,-144,247,-182,-144,284,-208,-144,284,-182,-35,247,-208,-35,247,-208,-35,284,-182,-35,247,-208,-35,284,-182,-35,284,-208,-144,247,-208,-144,284,-208,-35,284,-208,-144,247,-208,-35,284,-208,-35,247,-182,-144,247,-182,-35,247,-182,-35,284,-182,-144,247,-182,-35,284,-182,-144,284],
[17,"putz",-208,-100,284,-208,-80,284,-182,-80,284,-208,-100,284,-182,-80,284,-182,-100,284,-208,-100,321,-182,-100,321,-182,-80,321,-208,-100,321,-182,-80,321,-208,-80,321,-208,-100,284,-182,-100,284,-182,-100,321,-208,-100,284,-182,-100,321,-208,-100,321,-182,-80,284,-208,-80,284,-208,-80,321,-182,-80,284,-208,-80,321,-182,-80,321,-208,-100,284,-208,-100,321,-208,-80,321,-208,-100,284,-208,-80,321,-208,-80,284,-182,-100,284,-182,-80,284,-182,-80,321,-182,-100,284,-182,-80,321,-182,-100,321],
[18,"putz",182,-197,210,182,17,210,208,17,210,182,-197,210,208,17,210,208,-197,210,182,-197,247,208,-197,247,208,17,247,182,-197,247,208,17,247,182,17,247,182,-197,210,208,-197,210,208,-197,247,182,-197,210,208,-197,247,182,-197,247,208,17,210,182,17,210,182,17,247,208,17,210,182,17,247,208,17,247,182,-197,210,182,-197,247,182,17,247,182,-197,210,182,17,247,182,17,210,208,-197,210,208,17,210,208,17,247,208,-197,210,208,17,247,208,-197,247],
[19,"putz",182,-144,247,182,-35,247,208,-35,247,182,-144,247,208,-35,247,208,-144,247,182,-144,284,208,-144,284,208,-35,284,182,-144,284,208,-35,284,182,-35,284,182,-144,247,208,-144,247,208,-144,284,182,-144,247,208,-144,284,182,-144,284,208,-35,247,182,-35,247,182,-35,284,208,-35,247,182,-35,284,208,-35,284,182,-144,247,182,-144,284,182,-35,284,182,-144,247,182,-35,284,182,-35,247,208,-144,247,208,-35,247,208,-35,284,208,-144,247,208,-35,284,208,-144,284],
[20,"putz",182,-100,284,182,-80,284,208,-80,284,182,-100,284,208,-80,284,208,-100,284,182,-100,321,208,-100,321,208,-80,321,182,-100,321,208,-80,321,182,-80,321,182,-100,284,208,-100,284,208,-100,321,182,-100,284,208,-100,321,182,-100,321,208,-80,284,182,-80,284,182,-80,321,208,-80,284,182,-80,321,208,-80,321,182,-100,284,182,-100,321,182,-80,321,182,-100,284,182,-80,321,182,-80,284,208,-100,284,208,-80,284,208,-80,321,208,-100,284,208,-80,321,208,-100,321],
[21,"ziegel",-123,-192,255,-123,-147,255,-77,-147,255,-123,-192,255,-77,-147,255,-77,-192,255,-123,-192,345,-77,-192,345,-77,-147,345,-123,-192,345,-77,-147,345,-123,-147,345,-123,-192,255,-77,-192,255,-77,-192,345,-123,-192,255,-77,-192,345,-123,-192,345,-77,-147,255,-123,-147,255,-123,-147,345,-77,-147,255,-123,-147,345,-77,-147,345,-123,-192,255,-123,-192,345,-123,-147,345,-123,-192,255,-123,-147,345,-123,-147,255,-77,-192,255,-77,-147,255,-77,-147,345,-77,-192,255,-77,-147,345,-77,-192,345],
[22,"holz_d",-127,-197,345,-127,-142,345,-72,-142,345,-127,-197,345,-72,-142,345,-72,-197,345,-127,-197,355,-72,-197,355,-72,-142,355,-127,-197,355,-72,-142,355,-127,-142,355,-127,-197,345,-72,-197,345,-72,-197,355,-127,-197,345,-72,-197,355,-127,-197,355,-72,-142,345,-127,-142,345,-127,-142,355,-72,-142,345,-127,-142,355,-72,-142,355,-127,-197,345,-127,-197,355,-127,-142,355,-127,-197,345,-127,-142,355,-127,-142,345,-72,-197,345,-72,-142,345,-72,-142,355,-72,-197,345,-72,-142,355,-72,-197,355],
[23,"holz",265,-255,18,265,-205,18,315,-205,18,265,-255,18,315,-205,18,315,-255,18,265,-255,46,315,-255,46,315,-205,46,265,-255,46,315,-205,46,265,-205,46,265,-255,18,315,-255,18,315,-255,46,265,-255,18,315,-255,46,265,-255,46,315,-205,18,265,-205,18,265,-205,46,315,-205,18,265,-205,46,315,-205,46,265,-255,18,265,-255,46,265,-205,46,265,-255,18,265,-205,46,265,-205,18,315,-255,18,315,-205,18,315,-205,46,315,-255,18,315,-205,46,315,-255,46],
[24,"stahl",295,-230,40,294,-227,40,294,-227,340,295,-230,40,294,-227,340,295,-230,340,290,-230,340,295,-230,340,294,-227,340,290,-230,40,294,-227,40,295,-230,40,294,-227,40,291,-226,40,291,-226,340,294,-227,40,291,-226,340,294,-227,340,290,-230,340,294,-227,340,291,-226,340,290,-230,40,291,-226,40,294,-227,40,291,-226,40,289,-226,40,289,-226,340,291,-226,40,289,-226,340,291,-226,340,290,-230,340,291,-226,340,289,-226,340,290,-230,40,289,-226,40,291,-226,40,289,-226,40,286,-227,40,286,-227,340,289,-226,40,286,-227,340,289,-226,340,290,-230,340,289,-226,340,286,-227,340,290,-230,40,286,-227,40,289,-226,40,286,-227,40,286,-230,40,286,-230,340,286,-227,40,286,-230,340,286,-227,340,290,-230,340,286,-227,340,286,-230,340,290,-230,40,286,-230,40,286,-227,40,286,-230,40,286,-233,40,286,-233,340,286,-230,40,286,-233,340,286,-230,340,290,-230,340,286,-230,340,286,-233,340,290,-230,40,286,-233,40,286,-230,40,286,-233,40,289,-234,40,289,-234,340,286,-233,40,289,-234,340,286,-233,340,290,-230,340,286,-233,340,289,-234,340,290,-230,40,289,-234,40,286,-233,40,289,-234,40,291,-234,40,291,-234,340,289,-234,40,291,-234,340,289,-234,340,290,-230,340,289,-234,340,291,-234,340,290,-230,40,291,-234,40,289,-234,40,291,-234,40,294,-233,40,294,-233,340,291,-234,40,294,-233,340,291,-234,340,290,-230,340,291,-234,340,294,-233,340,290,-230,40,294,-233,40,291,-234,40,294,-233,40,295,-230,40,295,-230,340,294,-233,40,295,-230,340,294,-233,340,290,-230,340,294,-233,340,295,-230,340,290,-230,40,295,-230,40,294,-233,40],
[25,"stahl",245,-230,322,245,-228,323,335,-228,323,245,-230,322,335,-228,323,335,-230,322,335,-230,325,335,-230,322,335,-228,323,245,-230,325,245,-228,323,245,-230,322,245,-228,323,245,-227,325,335,-227,325,245,-228,323,335,-227,325,335,-228,323,335,-230,325,335,-228,323,335,-227,325,245,-230,325,245,-227,325,245,-228,323,245,-227,325,245,-228,327,335,-228,327,245,-227,325,335,-228,327,335,-227,325,335,-230,325,335,-227,325,335,-228,327,245,-230,325,245,-228,327,245,-227,325,245,-228,327,245,-230,328,335,-230,328,245,-228,327,335,-230,328,335,-228,327,335,-230,325,335,-228,327,335,-230,328,245,-230,325,245,-230,328,245,-228,327,245,-230,328,245,-232,327,335,-232,327,245,-230,328,335,-232,327,335,-230,328,335,-230,325,335,-230,328,335,-232,327,245,-230,325,245,-232,327,245,-230,328,245,-232,327,245,-233,325,335,-233,325,245,-232,327,335,-233,325,335,-232,327,335,-230,325,335,-232,327,335,-233,325,245,-230,325,245,-233,325,245,-232,327,245,-233,325,245,-232,323,335,-232,323,245,-233,325,335,-232,323,335,-233,325,335,-230,325,335,-233,325,335,-232,323,245,-230,325,245,-232,323,245,-233,325,245,-232,323,245,-230,322,335,-230,322,245,-232,323,335,-230,322,335,-232,323,335,-230,325,335,-232,323,335,-230,322,245,-230,325,245,-230,322,245,-232,323],
[26,"stahl",260,-230,287,260,-228,288,320,-228,288,260,-230,287,320,-228,288,320,-230,287,320,-230,290,320,-230,287,320,-228,288,260,-230,290,260,-228,288,260,-230,287,260,-228,288,260,-227,290,320,-227,290,260,-228,288,320,-227,290,320,-228,288,320,-230,290,320,-228,288,320,-227,290,260,-230,290,260,-227,290,260,-228,288,260,-227,290,260,-228,292,320,-228,292,260,-227,290,320,-228,292,320,-227,290,320,-230,290,320,-227,290,320,-228,292,260,-230,290,260,-228,292,260,-227,290,260,-228,292,260,-230,293,320,-230,293,260,-228,292,320,-230,293,320,-228,292,320,-230,290,320,-228,292,320,-230,293,260,-230,290,260,-230,293,260,-228,292,260,-230,293,260,-232,292,320,-232,292,260,-230,293,320,-232,292,320,-230,293,320,-230,290,320,-230,293,320,-232,292,260,-230,290,260,-232,292,260,-230,293,260,-232,292,260,-233,290,320,-233,290,260,-232,292,320,-233,290,320,-232,292,320,-230,290,320,-232,292,320,-233,290,260,-230,290,260,-233,290,260,-232,292,260,-233,290,260,-232,288,320,-232,288,260,-233,290,320,-232,288,320,-233,290,320,-230,290,320,-233,290,320,-232,288,260,-230,290,260,-232,288,260,-233,290,260,-232,288,260,-230,287,320,-230,287,260,-232,288,320,-230,287,320,-232,288,320,-230,290,320,-232,288,320,-230,287,260,-230,290,260,-230,287,260,-232,288],
[27,"holz_d",95,-236,287,95,-114,287,296,-114,287,95,-236,287,296,-114,287,296,-236,287,95,-236,330,296,-114,330,95,-114,330,95,-236,330,296,-236,330,296,-114,330,95,-236,287,296,-236,287,296,-236,330,95,-236,287,296,-236,330,95,-236,330,95,-114,287,95,-114,330,296,-114,330,95,-114,287,296,-114,330,296,-114,287,95,-236,287,95,-236,330,95,-114,330,95,-236,287,95,-114,330,95,-114,287,296,-236,287,296,-114,287,296,-114,330,296,-236,287,296,-114,330,296,-236,330],
[28,"fenster",290,-230,329,290,-231,330,100,-121,290,290,-230,329,100,-121,290,100,-120,289,100,-120,290,100,-120,289,100,-121,290,290,-230,330,290,-231,330,290,-230,329,290,-231,330,290,-231,331,100,-121,291,290,-231,330,100,-121,291,100,-121,290,100,-120,290,100,-121,290,100,-121,291,290,-230,330,290,-231,331,290,-231,330,290,-231,331,290,-230,331,100,-120,291,290,-231,331,100,-120,291,100,-121,291,100,-120,290,100,-121,291,100,-120,291,290,-230,330,290,-230,331,290,-231,331,290,-230,331,291,-229,330,101,-119,290,290,-230,331,101,-119,290,100,-120,291,100,-120,290,100,-120,291,101,-119,290,290,-230,330,291,-229,330,290,-230,331,291,-229,330,291,-229,329,101,-119,289,291,-229,330,101,-119,289,101,-119,290,100,-120,290,101,-119,290,101,-119,289,290,-230,330,291,-229,329,291,-229,330,291,-229,329,290,-230,329,100,-120,289,291,-229,329,100,-120,289,101,-119,289,100,-120,290,101,-119,289,100,-120,289,290,-230,330,290,-230,329,291,-229,329],
[29,"holz",-289,132,18,-306,184,18,-231,209,18,-289,132,18,-231,209,18,-213,156,18,-289,132,68,-213,156,68,-231,209,68,-289,132,68,-231,209,68,-306,184,68,-289,132,18,-213,156,18,-213,156,68,-289,132,18,-213,156,68,-289,132,68,-231,209,18,-306,184,18,-306,184,68,-231,209,18,-306,184,68,-231,209,68,-289,132,18,-289,132,68,-306,184,68,-289,132,18,-306,184,68,-306,184,18,-213,156,18,-231,209,18,-231,209,68,-213,156,18,-231,209,68,-213,156,68],
[30,"holz",-370,75,18,-345,130,18,-290,105,18,-370,75,18,-290,105,18,-315,50,18,-370,75,63,-315,50,63,-290,105,63,-370,75,63,-290,105,63,-345,130,63,-370,75,18,-315,50,18,-315,50,63,-370,75,18,-315,50,63,-370,75,63,-290,105,18,-345,130,18,-345,130,63,-290,105,18,-345,130,63,-290,105,63,-370,75,18,-370,75,63,-345,130,63,-370,75,18,-345,130,63,-345,130,18,-315,50,18,-290,105,18,-290,105,63,-315,50,18,-290,105,63,-315,50,63],
[31,"fass",348,60,18,345,72,18,345,72,88,348,60,18,345,72,88,348,60,88,320,60,88,348,60,88,345,72,88,320,60,18,345,72,18,348,60,18,345,72,18,338,82,18,338,82,88,345,72,18,338,82,88,345,72,88,320,60,88,345,72,88,338,82,88,320,60,18,338,82,18,345,72,18,338,82,18,326,87,18,326,87,88,338,82,18,326,87,88,338,82,88,320,60,88,338,82,88,326,87,88,320,60,18,326,87,18,338,82,18,326,87,18,314,87,18,314,87,88,326,87,18,314,87,88,326,87,88,320,60,88,326,87,88,314,87,88,320,60,18,314,87,18,326,87,18,314,87,18,303,82,18,303,82,88,314,87,18,303,82,88,314,87,88,320,60,88,314,87,88,303,82,88,320,60,18,303,82,18,314,87,18,303,82,18,295,72,18,295,72,88,303,82,18,295,72,88,303,82,88,320,60,88,303,82,88,295,72,88,320,60,18,295,72,18,303,82,18,295,72,18,292,60,18,292,60,88,295,72,18,292,60,88,295,72,88,320,60,88,295,72,88,292,60,88,320,60,18,292,60,18,295,72,18,292,60,18,295,48,18,295,48,88,292,60,18,295,48,88,292,60,88,320,60,88,292,60,88,295,48,88,320,60,18,295,48,18,292,60,18,295,48,18,303,38,18,303,38,88,295,48,18,303,38,88,295,48,88,320,60,88,295,48,88,303,38,88,320,60,18,303,38,18,295,48,18,303,38,18,314,33,18,314,33,88,303,38,18,314,33,88,303,38,88,320,60,88,303,38,88,314,33,88,320,60,18,314,33,18,303,38,18,314,33,18,326,33,18,326,33,88,314,33,18,326,33,88,314,33,88,320,60,88,314,33,88,326,33,88,320,60,18,326,33,18,314,33,18,326,33,18,338,38,18,338,38,88,326,33,18,338,38,88,326,33,88,320,60,88,326,33,88,338,38,88,320,60,18,338,38,18,326,33,18,338,38,18,345,48,18,345,48,88,338,38,18,345,48,88,338,38,88,320,60,88,338,38,88,345,48,88,320,60,18,345,48,18,338,38,18,345,48,18,348,60,18,348,60,88,345,48,18,348,60,88,345,48,88,320,60,88,345,48,88,348,60,88,320,60,18,348,60,18,345,48,18],
[32,"fass",363,-20,18,360,-8,18,360,-8,88,363,-20,18,360,-8,88,363,-20,88,335,-20,88,363,-20,88,360,-8,88,335,-20,18,360,-8,18,363,-20,18,360,-8,18,353,2,18,353,2,88,360,-8,18,353,2,88,360,-8,88,335,-20,88,360,-8,88,353,2,88,335,-20,18,353,2,18,360,-8,18,353,2,18,341,7,18,341,7,88,353,2,18,341,7,88,353,2,88,335,-20,88,353,2,88,341,7,88,335,-20,18,341,7,18,353,2,18,341,7,18,329,7,18,329,7,88,341,7,18,329,7,88,341,7,88,335,-20,88,341,7,88,329,7,88,335,-20,18,329,7,18,341,7,18,329,7,18,318,2,18,318,2,88,329,7,18,318,2,88,329,7,88,335,-20,88,329,7,88,318,2,88,335,-20,18,318,2,18,329,7,18,318,2,18,310,-8,18,310,-8,88,318,2,18,310,-8,88,318,2,88,335,-20,88,318,2,88,310,-8,88,335,-20,18,310,-8,18,318,2,18,310,-8,18,307,-20,18,307,-20,88,310,-8,18,307,-20,88,310,-8,88,335,-20,88,310,-8,88,307,-20,88,335,-20,18,307,-20,18,310,-8,18,307,-20,18,310,-32,18,310,-32,88,307,-20,18,310,-32,88,307,-20,88,335,-20,88,307,-20,88,310,-32,88,335,-20,18,310,-32,18,307,-20,18,310,-32,18,318,-42,18,318,-42,88,310,-32,18,318,-42,88,310,-32,88,335,-20,88,310,-32,88,318,-42,88,335,-20,18,318,-42,18,310,-32,18,318,-42,18,329,-47,18,329,-47,88,318,-42,18,329,-47,88,318,-42,88,335,-20,88,318,-42,88,329,-47,88,335,-20,18,329,-47,18,318,-42,18,329,-47,18,341,-47,18,341,-47,88,329,-47,18,341,-47,88,329,-47,88,335,-20,88,329,-47,88,341,-47,88,335,-20,18,341,-47,18,329,-47,18,341,-47,18,353,-42,18,353,-42,88,341,-47,18,353,-42,88,341,-47,88,335,-20,88,341,-47,88,353,-42,88,335,-20,18,353,-42,18,341,-47,18,353,-42,18,360,-32,18,360,-32,88,353,-42,18,360,-32,88,353,-42,88,335,-20,88,353,-42,88,360,-32,88,335,-20,18,360,-32,18,353,-42,18,360,-32,18,363,-20,18,363,-20,88,360,-32,18,363,-20,88,360,-32,88,335,-20,88,360,-32,88,363,-20,88,335,-20,18,363,-20,18,360,-32,18],
[33,"stahl",193,130,18,192,132,18,192,132,268,193,130,18,192,132,268,193,130,268,190,130,268,193,130,268,192,132,268,190,130,18,192,132,18,193,130,18,192,132,18,190,133,18,190,133,268,192,132,18,190,133,268,192,132,268,190,130,268,192,132,268,190,133,268,190,130,18,190,133,18,192,132,18,190,133,18,188,132,18,188,132,268,190,133,18,188,132,268,190,133,268,190,130,268,190,133,268,188,132,268,190,130,18,188,132,18,190,133,18,188,132,18,187,130,18,187,130,268,188,132,18,187,130,268,188,132,268,190,130,268,188,132,268,187,130,268,190,130,18,187,130,18,188,132,18,187,130,18,188,128,18,188,128,268,187,130,18,188,128,268,187,130,268,190,130,268,187,130,268,188,128,268,190,130,18,188,128,18,187,130,18,188,128,18,190,127,18,190,127,268,188,128,18,190,127,268,188,128,268,190,130,268,188,128,268,190,127,268,190,130,18,190,127,18,188,128,18,190,127,18,192,128,18,192,128,268,190,127,18,192,128,268,190,127,268,190,130,268,190,127,268,192,128,268,190,130,18,192,128,18,190,127,18,192,128,18,193,130,18,193,130,268,192,128,18,193,130,268,192,128,268,190,130,268,192,128,268,193,130,268,190,130,18,193,130,18,192,128,18],
[34,"messing",190,130,266,191,131,266,192,130,266,190,130,266,190,132,266,191,131,266,190,130,266,189,131,266,190,132,266,190,130,266,189,130,266,189,131,266,190,130,266,189,129,266,189,130,266,190,130,266,190,129,266,189,129,266,190,130,266,191,129,266,190,129,266,190,130,266,192,130,266,191,129,266,192,130,266,191,131,266,192,132,267,192,130,266,192,132,267,193,130,267,191,131,266,190,132,266,190,133,267,191,131,266,190,133,267,192,132,267,190,132,266,189,131,266,188,132,267,190,132,266,188,132,267,190,133,267,189,131,266,189,130,266,187,130,267,189,131,266,187,130,267,188,132,267,189,130,266,189,129,266,188,128,267,189,130,266,188,128,267,187,130,267,189,129,266,190,129,266,190,127,267,189,129,266,190,127,267,188,128,267,190,129,266,191,129,266,192,128,267,190,129,266,192,128,267,190,127,267,191,129,266,192,130,266,193,130,267,191,129,266,193,130,267,192,128,267,193,130,267,192,132,267,193,133,269,193,130,267,193,133,269,194,130,269,192,132,267,190,133,267,190,134,269,192,132,267,190,134,269,193,133,269,190,133,267,188,132,267,187,133,269,190,133,267,187,133,269,190,134,269,188,132,267,187,130,267,186,130,269,188,132,267,186,130,269,187,133,269,187,130,267,188,128,267,187,127,269,187,130,267,187,127,269,186,130,269,188,128,267,190,127,267,190,126,269,188,128,267,190,126,269,187,127,269,190,127,267,192,128,267,193,127,269,190,127,267,193,127,269,190,126,269,192,128,267,193,130,267,194,130,269,192,128,267,194,130,269,193,127,269,194,130,269,193,133,269,193,133,270,194,130,269,193,133,270,194,130,270,193,133,269,190,134,269,190,134,270,193,133,269,190,134,270,193,133,270,190,134,269,187,133,269,187,133,270,190,134,269,187,133,270,190,134,270,187,133,269,186,130,269,186,130,270,187,133,269,186,130,270,187,133,270,186,130,269,187,127,269,187,127,270,186,130,269,187,127,270,186,130,270,187,127,269,190,126,269,190,126,270,187,127,269,190,126,270,187,127,270,190,126,269,193,127,269,193,127,270,190,126,269,193,127,270,190,126,270,193,127,269,194,130,269,194,130,270,193,127,269,194,130,270,193,127,270,194,130,270,193,133,270,193,133,269,193,133,270,190,134,270,190,134,269,190,134,270,187,133,270,187,133,269,187,133,270,186,130,270,186,130,269,186,130,270,187,127,270,187,127,269,187,127,270,190,126,270,190,126,269,190,126,270,193,127,270,193,127,269,193,127,270,194,130,270,194,130,269],
[35,"blau",195,129,212,195,131,212,290,131,212,195,129,212,290,131,212,290,129,212,195,129,272,290,131,272,195,131,272,195,129,272,290,129,272,290,131,272,195,129,212,290,129,212,290,129,272,195,129,212,290,129,272,195,129,272,195,131,212,195,131,272,290,131,272,195,131,212,290,131,272,290,131,212,195,129,212,195,129,272,195,131,272,195,129,212,195,131,272,195,131,212,290,129,212,290,131,212,290,131,272,290,129,212,290,131,272,290,129,272],
[36,"weiss",200,129,224,208,129,212,285,129,260,200,129,224,285,129,260,277,129,272,200,129,224,285,129,260,208,129,212,200,129,224,277,129,272,285,129,260,200,132,224,208,132,212,285,132,260,200,132,224,285,132,260,277,132,272,200,132,224,285,132,260,208,132,212,200,132,224,277,132,272,285,132,260,208,129,272,200,129,260,277,129,212,208,129,272,277,129,212,285,129,224,208,129,272,277,129,212,200,129,260,208,129,272,285,129,224,277,129,212,208,132,272,200,132,260,277,132,212,208,132,272,277,132,212,285,132,224,208,132,272,277,132,212,200,132,260,208,132,272,285,132,224,277,132,212],
[37,"weiss",233,127,212,233,128,212,250,128,212,233,127,212,250,128,212,250,127,212,233,127,272,250,128,272,233,128,272,233,127,272,250,127,272,250,128,272,233,127,212,250,127,212,250,127,272,233,127,212,250,127,272,233,127,272,233,128,212,233,128,272,250,128,272,233,128,212,250,128,272,250,128,212,233,127,212,233,127,272,233,128,272,233,127,212,233,128,272,233,128,212,250,127,212,250,128,212,250,128,272,250,127,212,250,128,272,250,127,272],
[38,"weiss",233,132,212,233,133,212,250,133,212,233,132,212,250,133,212,250,132,212,233,132,272,250,133,272,233,133,272,233,132,272,250,132,272,250,133,272,233,132,212,250,132,212,250,132,272,233,132,212,250,132,272,233,132,272,233,133,212,233,133,272,250,133,272,233,133,212,250,133,272,250,133,212,233,132,212,233,132,272,233,133,272,233,132,212,233,133,272,233,133,212,250,132,212,250,133,212,250,133,272,250,132,212,250,133,272,250,132,272],
[39,"weiss",195,127,233,195,128,233,290,128,233,195,127,233,290,128,233,290,127,233,195,127,250,290,128,250,195,128,250,195,127,250,290,127,250,290,128,250,195,127,233,290,127,233,290,127,250,195,127,233,290,127,250,195,127,250,195,128,233,195,128,250,290,128,250,195,128,233,290,128,250,290,128,233,195,127,233,195,127,250,195,128,250,195,127,233,195,128,250,195,128,233,290,127,233,290,128,233,290,128,250,290,127,233,290,128,250,290,127,250],
[40,"weiss",195,132,233,195,133,233,290,133,233,195,132,233,290,133,233,290,132,233,195,132,250,290,133,250,195,133,250,195,132,250,290,132,250,290,133,250,195,132,233,290,132,233,290,132,250,195,132,233,290,132,250,195,132,250,195,133,233,195,133,250,290,133,250,195,133,233,290,133,250,290,133,233,195,132,233,195,132,250,195,133,250,195,132,233,195,133,250,195,133,233,290,132,233,290,133,233,290,133,250,290,132,233,290,133,250,290,132,250],
[41,"rot",238,126,212,238,127,212,246,127,212,238,126,212,246,127,212,246,126,212,238,126,272,246,127,272,238,127,272,238,126,272,246,126,272,246,127,272,238,126,212,246,126,212,246,126,272,238,126,212,246,126,272,238,126,272,238,127,212,238,127,272,246,127,272,238,127,212,246,127,272,246,127,212,238,126,212,238,126,272,238,127,272,238,126,212,238,127,272,238,127,212,246,126,212,246,127,212,246,127,272,246,126,212,246,127,272,246,126,272],
[42,"rot",238,133,212,238,134,212,246,134,212,238,133,212,246,134,212,246,133,212,238,133,272,246,134,272,238,134,272,238,133,272,246,133,272,246,134,272,238,133,212,246,133,212,246,133,272,238,133,212,246,133,272,238,133,272,238,134,212,238,134,272,246,134,272,238,134,212,246,134,272,246,134,212,238,133,212,238,133,272,238,134,272,238,133,212,238,134,272,238,134,212,246,133,212,246,134,212,246,134,272,246,133,212,246,134,272,246,133,272],
[43,"rot",195,126,233,195,127,233,290,127,233,195,126,233,290,127,233,290,126,233,195,126,250,290,127,250,195,127,250,195,126,250,290,126,250,290,127,250,195,126,233,290,126,233,290,126,250,195,126,233,290,126,250,195,126,250,195,127,233,195,127,250,290,127,250,195,127,233,290,127,250,290,127,233,195,126,233,195,126,250,195,127,250,195,126,233,195,127,250,195,127,233,290,126,233,290,127,233,290,127,250,290,126,233,290,127,250,290,126,250],
[44,"rot",195,133,233,195,134,233,290,134,233,195,133,233,290,134,233,290,133,233,195,133,250,290,134,250,195,134,250,195,133,250,290,133,250,290,134,250,195,133,233,290,133,233,290,133,250,195,133,233,290,133,250,195,133,250,195,134,233,195,134,250,290,134,250,195,134,233,290,134,250,290,134,233,195,133,233,195,133,250,195,134,250,195,133,233,195,134,250,195,134,233,290,133,233,290,134,233,290,134,250,290,133,233,290,134,250,290,133,250],
[45,"putz",18,-241,95,18,-235,95,102,-235,95,18,-241,95,102,-235,95,102,-241,95,18,-241,175,102,-235,175,18,-235,175,18,-241,175,102,-241,175,102,-235,175,18,-241,95,102,-241,95,102,-241,175,18,-241,95,102,-241,175,18,-241,175,18,-235,95,18,-235,175,102,-235,175,18,-235,95,102,-235,175,102,-235,95,18,-241,95,18,-241,175,18,-235,175,18,-241,95,18,-235,175,18,-235,95,102,-241,95,102,-235,95,102,-235,175,102,-241,95,102,-235,175,102,-241,175],
[46,"holz_d",20,-247,97,20,-239,97,100,-239,97,20,-247,97,100,-239,97,100,-247,97,20,-247,173,100,-239,173,20,-239,173,20,-247,173,100,-247,173,100,-239,173,20,-247,97,100,-247,97,100,-247,173,20,-247,97,100,-247,173,20,-247,173,20,-239,97,20,-239,173,100,-239,173,20,-239,97,100,-239,173,100,-239,97,20,-247,97,20,-247,173,20,-239,173,20,-247,97,20,-239,173,20,-239,97,100,-247,97,100,-239,97,100,-239,173,100,-247,97,100,-239,173,100,-247,173],
[47,"fenster",25,-245,102,25,-237,102,95,-237,102,25,-245,102,95,-237,102,95,-245,102,25,-245,168,95,-237,168,25,-237,168,25,-245,168,95,-245,168,95,-237,168,25,-245,102,95,-245,102,95,-245,168,25,-245,102,95,-245,168,25,-245,168,25,-237,102,25,-237,168,95,-237,168,25,-237,102,95,-237,168,95,-237,102,25,-245,102,25,-245,168,25,-237,168,25,-245,102,25,-237,168,25,-237,102,95,-245,102,95,-237,102,95,-237,168,95,-245,102,95,-237,168,95,-245,168],
[48,"putz",-202,-241,95,-202,-235,95,-118,-235,95,-202,-241,95,-118,-235,95,-118,-241,95,-202,-241,175,-118,-235,175,-202,-235,175,-202,-241,175,-118,-241,175,-118,-235,175,-202,-241,95,-118,-241,95,-118,-241,175,-202,-241,95,-118,-241,175,-202,-241,175,-202,-235,95,-202,-235,175,-118,-235,175,-202,-235,95,-118,-235,175,-118,-235,95,-202,-241,95,-202,-241,175,-202,-235,175,-202,-241,95,-202,-235,175,-202,-235,95,-118,-241,95,-118,-235,95,-118,-235,175,-118,-241,95,-118,-235,175,-118,-241,175],
[49,"holz_d",-200,-247,97,-200,-239,97,-120,-239,97,-200,-247,97,-120,-239,97,-120,-247,97,-200,-247,173,-120,-239,173,-200,-239,173,-200,-247,173,-120,-247,173,-120,-239,173,-200,-247,97,-120,-247,97,-120,-247,173,-200,-247,97,-120,-247,173,-200,-247,173,-200,-239,97,-200,-239,173,-120,-239,173,-200,-239,97,-120,-239,173,-120,-239,97,-200,-247,97,-200,-247,173,-200,-239,173,-200,-247,97,-200,-239,173,-200,-239,97,-120,-247,97,-120,-239,97,-120,-239,173,-120,-247,97,-120,-239,173,-120,-247,173],
[50,"fenster",-195,-245,102,-195,-237,102,-125,-237,102,-195,-245,102,-125,-237,102,-125,-245,102,-195,-245,168,-125,-237,168,-195,-237,168,-195,-245,168,-125,-245,168,-125,-237,168,-195,-245,102,-125,-245,102,-125,-245,168,-195,-245,102,-125,-245,168,-195,-245,168,-195,-237,102,-195,-237,168,-125,-237,168,-195,-237,102,-125,-237,168,-125,-237,102,-195,-245,102,-195,-245,168,-195,-237,168,-195,-245,102,-195,-237,168,-195,-237,102,-125,-245,102,-125,-237,102,-125,-237,168,-125,-245,102,-125,-237,168,-125,-245,168],
[51,"putz",199,-137,95,199,-53,95,203,-53,95,199,-137,95,203,-53,95,203,-137,95,199,-137,175,203,-53,175,199,-53,175,199,-137,175,203,-137,175,203,-53,175,199,-137,95,203,-137,95,203,-137,175,199,-137,95,203,-137,175,199,-137,175,199,-53,95,199,-53,175,203,-53,175,199,-53,95,203,-53,175,203,-53,95,199,-137,95,199,-137,175,199,-53,175,199,-137,95,199,-53,175,199,-53,95,203,-137,95,203,-53,95,203,-53,175,203,-137,95,203,-53,175,203,-137,175],
[52,"holz_d",198,-135,97,198,-55,97,207,-55,97,198,-135,97,207,-55,97,207,-135,97,198,-135,173,207,-55,173,198,-55,173,198,-135,173,207,-135,173,207,-55,173,198,-135,97,207,-135,97,207,-135,173,198,-135,97,207,-135,173,198,-135,173,198,-55,97,198,-55,173,207,-55,173,198,-55,97,207,-55,173,207,-55,97,198,-135,97,198,-135,173,198,-55,173,198,-135,97,198,-55,173,198,-55,97,207,-135,97,207,-55,97,207,-55,173,207,-135,97,207,-55,173,207,-135,173],
[53,"fenster",200,-130,102,200,-60,102,208,-60,102,200,-130,102,208,-60,102,208,-130,102,200,-130,168,208,-60,168,200,-60,168,200,-130,168,208,-130,168,208,-60,168,200,-130,102,208,-130,102,208,-130,168,200,-130,102,208,-130,168,200,-130,168,200,-60,102,200,-60,168,208,-60,168,200,-60,102,208,-60,168,208,-60,102,200,-130,102,200,-130,168,200,-60,168,200,-130,102,200,-60,168,200,-60,102,208,-130,102,208,-60,102,208,-60,168,208,-130,102,208,-60,168,208,-130,168],
[54,"putz",-203,-137,95,-203,-53,95,-199,-53,95,-203,-137,95,-199,-53,95,-199,-137,95,-203,-137,175,-199,-53,175,-203,-53,175,-203,-137,175,-199,-137,175,-199,-53,175,-203,-137,95,-199,-137,95,-199,-137,175,-203,-137,95,-199,-137,175,-203,-137,175,-203,-53,95,-203,-53,175,-199,-53,175,-203,-53,95,-199,-53,175,-199,-53,95,-203,-137,95,-203,-137,175,-203,-53,175,-203,-137,95,-203,-53,175,-203,-53,95,-199,-137,95,-199,-53,95,-199,-53,175,-199,-137,95,-199,-53,175,-199,-137,175],
[55,"holz_d",-210,-135,97,-210,-55,97,-201,-55,97,-210,-135,97,-201,-55,97,-201,-135,97,-210,-135,173,-201,-55,173,-210,-55,173,-210,-135,173,-201,-135,173,-201,-55,173,-210,-135,97,-201,-135,97,-201,-135,173,-210,-135,97,-201,-135,173,-210,-135,173,-210,-55,97,-210,-55,173,-201,-55,173,-210,-55,97,-201,-55,173,-201,-55,97,-210,-135,97,-210,-135,173,-210,-55,173,-210,-135,97,-210,-55,173,-210,-55,97,-201,-135,97,-201,-55,97,-201,-55,173,-201,-135,97,-201,-55,173,-201,-135,173],
[56,"fenster",-208,-130,102,-208,-60,102,-200,-60,102,-208,-130,102,-200,-60,102,-200,-130,102,-208,-130,168,-200,-60,168,-208,-60,168,-208,-130,168,-200,-130,168,-200,-60,168,-208,-130,102,-200,-130,102,-200,-130,168,-208,-130,102,-200,-130,168,-208,-130,168,-208,-60,102,-208,-60,168,-200,-60,168,-208,-60,102,-200,-60,168,-200,-60,102,-208,-130,102,-208,-130,168,-208,-60,168,-208,-130,102,-208,-60,168,-208,-60,102,-200,-130,102,-200,-60,102,-200,-60,168,-200,-130,102,-200,-60,168,-200,-130,168],
[57,"stahl",130,-180,260,130,-174,260,136,-174,260,130,-180,260,136,-174,260,136,-180,260,130,-180,435,136,-174,435,130,-174,435,130,-180,435,136,-180,435,136,-174,435,130,-180,260,136,-180,260,136,-180,435,130,-180,260,136,-180,435,130,-180,435,130,-174,260,130,-174,435,136,-174,435,130,-174,260,136,-174,435,136,-174,260,130,-180,260,130,-180,435,130,-174,435,130,-180,260,130,-174,435,130,-174,260,136,-180,260,136,-174,260,136,-174,435,136,-180,260,136,-174,435,136,-180,435],
[58,"stahl",105,-179,422,105,-175,422,161,-175,422,105,-179,422,161,-175,422,161,-179,422,105,-179,428,161,-175,428,105,-175,428,105,-179,428,161,-179,428,161,-175,428,105,-179,422,161,-179,422,161,-179,428,105,-179,422,161,-179,428,105,-179,428,105,-175,422,105,-175,428,161,-175,428,105,-175,422,161,-175,428,161,-175,422,105,-179,422,105,-179,428,105,-175,428,105,-179,422,105,-175,428,105,-175,422,161,-179,422,161,-175,422,161,-175,428,161,-179,422,161,-175,428,161,-179,428]
]; // V22ay: das Hauptquartier KOPIERT aus dem 3D-Betrachter: 58 Bauteile, 940 Dreiecke, Ecken in Zentimetern (x quer, y laengs, z hoch), die Erdboden-Platte bleibt draussen
const TPLS22az=[
[0,"stiefel","huftL|knieL",-137,-8,0,-137,22,0,-123,22,0,-137,-8,0,-123,22,0,-123,-8,0,-137,-8,11,-123,-8,11,-123,22,11,-137,-8,11,-123,22,11,-137,22,11,-137,-8,0,-123,-8,0,-123,-8,11,-137,-8,0,-123,-8,11,-137,-8,11,-123,22,0,-137,22,0,-137,22,11,-123,22,0,-137,22,11,-123,22,11,-137,-8,0,-137,-8,11,-137,22,11,-137,-8,0,-137,22,11,-137,22,0,-123,-8,0,-123,22,0,-123,22,11,-123,-8,0,-123,22,11,-123,-8,11],
[1,"uniform_d","huftL|knieL",-123,0,2,-124,4,2,-124,4,42,-123,0,2,-124,4,42,-123,0,42,-130,0,42,-123,0,42,-124,4,42,-130,0,2,-124,4,2,-123,0,2,-124,4,2,-128,7,2,-128,7,42,-124,4,2,-128,7,42,-124,4,42,-130,0,42,-124,4,42,-128,7,42,-130,0,2,-128,7,2,-124,4,2,-128,7,2,-132,7,2,-132,7,42,-128,7,2,-132,7,42,-128,7,42,-130,0,42,-128,7,42,-132,7,42,-130,0,2,-132,7,2,-128,7,2,-132,7,2,-136,4,2,-136,4,42,-132,7,2,-136,4,42,-132,7,42,-130,0,42,-132,7,42,-136,4,42,-130,0,2,-136,4,2,-132,7,2,-136,4,2,-137,0,2,-137,0,42,-136,4,2,-137,0,42,-136,4,42,-130,0,42,-136,4,42,-137,0,42,-130,0,2,-137,0,2,-136,4,2,-137,0,2,-136,-4,2,-136,-4,42,-137,0,2,-136,-4,42,-137,0,42,-130,0,42,-137,0,42,-136,-4,42,-130,0,2,-136,-4,2,-137,0,2,-136,-4,2,-132,-7,2,-132,-7,42,-136,-4,2,-132,-7,42,-136,-4,42,-130,0,42,-136,-4,42,-132,-7,42,-130,0,2,-132,-7,2,-136,-4,2,-132,-7,2,-128,-7,2,-128,-7,42,-132,-7,2,-128,-7,42,-132,-7,42,-130,0,42,-132,-7,42,-128,-7,42,-130,0,2,-128,-7,2,-132,-7,2,-128,-7,2,-124,-4,2,-124,-4,42,-128,-7,2,-124,-4,42,-128,-7,42,-130,0,42,-128,-7,42,-124,-4,42,-130,0,2,-124,-4,2,-128,-7,2,-124,-4,2,-123,0,2,-123,0,42,-124,-4,2,-123,0,42,-124,-4,42,-130,0,42,-124,-4,42,-123,0,42,-130,0,2,-123,0,2,-124,-4,2],
[2,"uniform_d","huftL",-122,0,31,-123,5,31,-123,5,73,-122,0,31,-123,5,73,-122,0,73,-130,0,73,-122,0,73,-123,5,73,-130,0,31,-123,5,31,-122,0,31,-123,5,31,-127,8,31,-127,8,73,-123,5,31,-127,8,73,-123,5,73,-130,0,73,-123,5,73,-127,8,73,-130,0,31,-127,8,31,-123,5,31,-127,8,31,-133,8,31,-133,8,73,-127,8,31,-133,8,73,-127,8,73,-130,0,73,-127,8,73,-133,8,73,-130,0,31,-133,8,31,-127,8,31,-133,8,31,-137,5,31,-137,5,73,-133,8,31,-137,5,73,-133,8,73,-130,0,73,-133,8,73,-137,5,73,-130,0,31,-137,5,31,-133,8,31,-137,5,31,-138,0,31,-138,0,73,-137,5,31,-138,0,73,-137,5,73,-130,0,73,-137,5,73,-138,0,73,-130,0,31,-138,0,31,-137,5,31,-138,0,31,-137,-5,31,-137,-5,73,-138,0,31,-137,-5,73,-138,0,73,-130,0,73,-138,0,73,-137,-5,73,-130,0,31,-137,-5,31,-138,0,31,-137,-5,31,-133,-8,31,-133,-8,73,-137,-5,31,-133,-8,73,-137,-5,73,-130,0,73,-137,-5,73,-133,-8,73,-130,0,31,-133,-8,31,-137,-5,31,-133,-8,31,-127,-8,31,-127,-8,73,-133,-8,31,-127,-8,73,-133,-8,73,-130,0,73,-133,-8,73,-127,-8,73,-130,0,31,-127,-8,31,-133,-8,31,-127,-8,31,-123,-5,31,-123,-5,73,-127,-8,31,-123,-5,73,-127,-8,73,-130,0,73,-127,-8,73,-123,-5,73,-130,0,31,-123,-5,31,-127,-8,31,-123,-5,31,-122,0,31,-122,0,73,-123,-5,31,-122,0,73,-123,-5,73,-130,0,73,-123,-5,73,-122,0,73,-130,0,31,-122,0,31,-123,-5,31],
[3,"stiefel","huftR|knieR",-117,-8,0,-117,22,0,-102,22,0,-117,-8,0,-102,22,0,-102,-8,0,-117,-8,11,-102,-8,11,-102,22,11,-117,-8,11,-102,22,11,-117,22,11,-117,-8,0,-102,-8,0,-102,-8,11,-117,-8,0,-102,-8,11,-117,-8,11,-102,22,0,-117,22,0,-117,22,11,-102,22,0,-117,22,11,-102,22,11,-117,-8,0,-117,-8,11,-117,22,11,-117,-8,0,-117,22,11,-117,22,0,-102,-8,0,-102,22,0,-102,22,11,-102,-8,0,-102,22,11,-102,-8,11],
[4,"uniform_d","huftR|knieR",-102,0,2,-104,4,2,-104,4,42,-102,0,2,-104,4,42,-102,0,42,-110,0,42,-102,0,42,-104,4,42,-110,0,2,-104,4,2,-102,0,2,-104,4,2,-108,7,2,-108,7,42,-104,4,2,-108,7,42,-104,4,42,-110,0,42,-104,4,42,-108,7,42,-110,0,2,-108,7,2,-104,4,2,-108,7,2,-112,7,2,-112,7,42,-108,7,2,-112,7,42,-108,7,42,-110,0,42,-108,7,42,-112,7,42,-110,0,2,-112,7,2,-108,7,2,-112,7,2,-116,4,2,-116,4,42,-112,7,2,-116,4,42,-112,7,42,-110,0,42,-112,7,42,-116,4,42,-110,0,2,-116,4,2,-112,7,2,-116,4,2,-117,0,2,-117,0,42,-116,4,2,-117,0,42,-116,4,42,-110,0,42,-116,4,42,-117,0,42,-110,0,2,-117,0,2,-116,4,2,-117,0,2,-116,-4,2,-116,-4,42,-117,0,2,-116,-4,42,-117,0,42,-110,0,42,-117,0,42,-116,-4,42,-110,0,2,-116,-4,2,-117,0,2,-116,-4,2,-112,-7,2,-112,-7,42,-116,-4,2,-112,-7,42,-116,-4,42,-110,0,42,-116,-4,42,-112,-7,42,-110,0,2,-112,-7,2,-116,-4,2,-112,-7,2,-108,-7,2,-108,-7,42,-112,-7,2,-108,-7,42,-112,-7,42,-110,0,42,-112,-7,42,-108,-7,42,-110,0,2,-108,-7,2,-112,-7,2,-108,-7,2,-104,-4,2,-104,-4,42,-108,-7,2,-104,-4,42,-108,-7,42,-110,0,42,-108,-7,42,-104,-4,42,-110,0,2,-104,-4,2,-108,-7,2,-104,-4,2,-102,0,2,-102,0,42,-104,-4,2,-102,0,42,-104,-4,42,-110,0,42,-104,-4,42,-102,0,42,-110,0,2,-102,0,2,-104,-4,2],
[5,"uniform_d","huftR",-101,0,31,-103,5,31,-103,5,73,-101,0,31,-103,5,73,-101,0,73,-110,0,73,-101,0,73,-103,5,73,-110,0,31,-103,5,31,-101,0,31,-103,5,31,-107,8,31,-107,8,73,-103,5,31,-107,8,73,-103,5,73,-110,0,73,-103,5,73,-107,8,73,-110,0,31,-107,8,31,-103,5,31,-107,8,31,-113,8,31,-113,8,73,-107,8,31,-113,8,73,-107,8,73,-110,0,73,-107,8,73,-113,8,73,-110,0,31,-113,8,31,-107,8,31,-113,8,31,-117,5,31,-117,5,73,-113,8,31,-117,5,73,-113,8,73,-110,0,73,-113,8,73,-117,5,73,-110,0,31,-117,5,31,-113,8,31,-117,5,31,-118,0,31,-118,0,73,-117,5,31,-118,0,73,-117,5,73,-110,0,73,-117,5,73,-118,0,73,-110,0,31,-118,0,31,-117,5,31,-118,0,31,-117,-5,31,-117,-5,73,-118,0,31,-117,-5,73,-118,0,73,-110,0,73,-118,0,73,-117,-5,73,-110,0,31,-117,-5,31,-118,0,31,-117,-5,31,-113,-8,31,-113,-8,73,-117,-5,31,-113,-8,73,-117,-5,73,-110,0,73,-117,-5,73,-113,-8,73,-110,0,31,-113,-8,31,-117,-5,31,-113,-8,31,-107,-8,31,-107,-8,73,-113,-8,31,-107,-8,73,-113,-8,73,-110,0,73,-113,-8,73,-107,-8,73,-110,0,31,-107,-8,31,-113,-8,31,-107,-8,31,-103,-5,31,-103,-5,73,-107,-8,31,-103,-5,73,-107,-8,73,-110,0,73,-107,-8,73,-103,-5,73,-110,0,31,-103,-5,31,-107,-8,31,-103,-5,31,-101,0,31,-101,0,73,-103,-5,31,-101,0,73,-103,-5,73,-110,0,73,-103,-5,73,-101,0,73,-110,0,31,-101,0,31,-103,-5,31],
[6,"uniform_d","",-141,-15,62,-141,15,62,-99,15,62,-141,-15,62,-99,15,62,-99,-15,62,-141,-15,94,-99,-15,94,-99,15,94,-141,-15,94,-99,15,94,-141,15,94,-141,-15,62,-99,-15,62,-99,-15,94,-141,-15,62,-99,-15,94,-141,-15,94,-99,15,62,-141,15,62,-141,15,94,-99,15,62,-141,15,94,-99,15,94,-141,-15,62,-141,-15,94,-141,15,94,-141,-15,62,-141,15,94,-141,15,62,-99,-15,62,-99,15,62,-99,15,94,-99,-15,62,-99,15,94,-99,-15,94],
[7,"uniform","",-144,-15,85,-144,15,85,-96,15,85,-144,-15,85,-96,15,85,-96,-15,85,-144,-15,135,-96,-15,135,-96,15,135,-144,-15,135,-96,15,135,-144,15,135,-144,-15,85,-96,-15,85,-96,-15,135,-144,-15,85,-96,-15,135,-144,-15,135,-96,15,85,-144,15,85,-144,15,135,-96,15,85,-144,15,135,-96,15,135,-144,-15,85,-144,-15,135,-144,15,135,-144,-15,85,-144,15,135,-144,15,85,-96,-15,85,-96,15,85,-96,15,135,-96,-15,85,-96,15,135,-96,-15,135],
[8,"stiefel","",-146,-16,87,-146,17,87,-94,17,87,-146,-16,87,-94,17,87,-94,-16,87,-146,-16,94,-94,-16,94,-94,17,94,-146,-16,94,-94,17,94,-146,17,94,-146,-16,87,-94,-16,87,-94,-16,94,-146,-16,87,-94,-16,94,-146,-16,94,-94,17,87,-146,17,87,-146,17,94,-94,17,87,-146,17,94,-94,17,94,-146,-16,87,-146,-16,94,-146,17,94,-146,-16,87,-146,17,94,-146,17,87,-94,-16,87,-94,17,87,-94,17,94,-94,-16,87,-94,17,94,-94,-16,94],
[9,"stiefel","",-140,14,86,-140,19,86,-130,19,86,-140,14,86,-130,19,86,-130,14,86,-140,14,95,-130,14,95,-130,19,95,-140,14,95,-130,19,95,-140,19,95,-140,14,86,-130,14,86,-130,14,95,-140,14,86,-130,14,95,-140,14,95,-130,19,86,-140,19,86,-140,19,95,-130,19,86,-140,19,95,-130,19,95,-140,14,86,-140,14,95,-140,19,95,-140,14,86,-140,19,95,-140,19,86,-130,14,86,-130,19,86,-130,19,95,-130,14,86,-130,19,95,-130,14,95],
[10,"stiefel","",-125,14,86,-125,19,86,-115,19,86,-125,14,86,-115,19,86,-115,14,86,-125,14,95,-115,14,95,-115,19,95,-125,14,95,-115,19,95,-125,19,95,-125,14,86,-115,14,86,-115,14,95,-125,14,86,-115,14,95,-125,14,95,-115,19,86,-125,19,86,-125,19,95,-115,19,86,-125,19,95,-115,19,95,-125,14,86,-125,14,95,-125,19,95,-125,14,86,-125,19,95,-125,19,86,-115,14,86,-115,19,86,-115,19,95,-115,14,86,-115,19,95,-115,14,95],
[11,"stiefel","",-110,14,86,-110,19,86,-100,19,86,-110,14,86,-100,19,86,-100,14,86,-110,14,95,-100,14,95,-100,19,95,-110,14,95,-100,19,95,-110,19,95,-110,14,86,-100,14,86,-100,14,95,-110,14,86,-100,14,95,-110,14,95,-100,19,86,-110,19,86,-110,19,95,-100,19,86,-110,19,95,-100,19,95,-110,14,86,-110,14,95,-110,19,95,-110,14,86,-110,19,95,-110,19,86,-100,14,86,-100,19,86,-100,19,95,-100,14,86,-100,19,95,-100,14,95],
[12,"uniform_d","",-139,14,120,-139,17,120,-127,17,120,-139,14,120,-127,17,120,-127,14,120,-139,14,129,-127,14,129,-127,17,129,-139,14,129,-127,17,129,-139,17,129,-139,14,120,-127,14,120,-127,14,129,-139,14,120,-127,14,129,-139,14,129,-127,17,120,-139,17,120,-139,17,129,-127,17,120,-139,17,129,-127,17,129,-139,14,120,-139,14,129,-139,17,129,-139,14,120,-139,17,129,-139,17,120,-127,14,120,-127,17,120,-127,17,129,-127,14,120,-127,17,129,-127,14,129],
[13,"uniform_d","",-113,14,120,-113,17,120,-101,17,120,-113,14,120,-101,17,120,-101,14,120,-113,14,129,-101,14,129,-101,17,129,-113,14,129,-101,17,129,-113,17,129,-113,14,120,-101,14,120,-101,14,129,-113,14,120,-101,14,129,-113,14,129,-101,17,120,-113,17,120,-113,17,129,-101,17,120,-113,17,129,-101,17,129,-113,14,120,-113,14,129,-113,17,129,-113,14,120,-113,17,129,-113,17,120,-101,14,120,-101,17,120,-101,17,129,-101,14,120,-101,17,129,-101,14,129],
[14,"messing","",-139,14,130,-139,17,130,-135,17,130,-139,14,130,-135,17,130,-135,14,130,-139,14,134,-135,14,134,-135,17,134,-139,14,134,-135,17,134,-139,17,134,-139,14,130,-135,14,130,-135,14,134,-139,14,130,-135,14,134,-139,14,134,-135,17,130,-139,17,130,-139,17,134,-135,17,130,-139,17,134,-135,17,134,-139,14,130,-139,14,134,-139,17,134,-139,14,130,-139,17,134,-139,17,130,-135,14,130,-135,17,130,-135,17,134,-135,14,130,-135,17,134,-135,14,134],
[15,"uniform_d","",-102,5,128,-101,0,128,-103,0,140,-102,5,128,-103,0,140,-104,5,140,-104,5,140,-103,0,140,-104,0,143,-104,5,140,-104,0,143,-105,5,143,-105,10,128,-102,5,128,-104,5,140,-105,10,128,-104,5,140,-106,9,140,-106,9,140,-104,5,140,-105,5,143,-106,9,140,-105,5,143,-107,9,143,-109,14,128,-105,10,128,-106,9,140,-109,14,128,-106,9,140,-110,13,140,-110,13,140,-106,9,140,-107,9,143,-110,13,140,-107,9,143,-110,12,143,-114,16,128,-109,14,128,-110,13,140,-114,16,128,-110,13,140,-115,15,140,-115,15,140,-110,13,140,-110,12,143,-115,15,140,-110,12,143,-115,14,143,-120,17,128,-114,16,128,-115,15,140,-120,17,128,-115,15,140,-120,16,140,-120,16,140,-115,15,140,-115,14,143,-120,16,140,-115,14,143,-120,15,143,-126,16,128,-120,17,128,-120,16,140,-126,16,128,-120,16,140,-125,15,140,-125,15,140,-120,16,140,-120,15,143,-125,15,140,-120,15,143,-125,14,143,-131,14,128,-126,16,128,-125,15,140,-131,14,128,-125,15,140,-130,13,140,-130,13,140,-125,15,140,-125,14,143,-130,13,140,-125,14,143,-129,12,143,-135,10,128,-131,14,128,-130,13,140,-135,10,128,-130,13,140,-134,9,140,-134,9,140,-130,13,140,-129,12,143,-134,9,140,-129,12,143,-133,9,143,-138,5,128,-135,10,128,-134,9,140,-138,5,128,-134,9,140,-136,5,140,-136,5,140,-134,9,140,-133,9,143,-136,5,140,-133,9,143,-135,5,143,-138,0,128,-138,5,128,-136,5,140,-138,0,128,-136,5,140,-137,0,140,-137,0,140,-136,5,140,-135,5,143,-137,0,140,-135,5,143,-136,0,143,-138,-5,128,-138,0,128,-137,0,140,-138,-5,128,-137,0,140,-136,-5,140,-136,-5,140,-137,0,140,-136,0,143,-136,-5,140,-136,0,143,-135,-5,143,-135,-10,128,-138,-5,128,-136,-5,140,-135,-10,128,-136,-5,140,-134,-9,140,-134,-9,140,-136,-5,140,-135,-5,143,-134,-9,140,-135,-5,143,-133,-9,143],
[16,"torni","",-136,-31,94,-136,-13,94,-104,-13,94,-136,-31,94,-104,-13,94,-104,-31,94,-136,-31,131,-104,-31,131,-104,-13,131,-136,-31,131,-104,-13,131,-136,-13,131,-136,-31,94,-104,-31,94,-104,-31,131,-136,-31,94,-104,-31,131,-136,-31,131,-104,-13,94,-136,-13,94,-136,-13,131,-104,-13,94,-136,-13,131,-104,-13,131,-136,-31,94,-136,-31,131,-136,-13,131,-136,-31,94,-136,-13,131,-136,-13,94,-104,-31,94,-104,-13,94,-104,-13,131,-104,-31,94,-104,-13,131,-104,-31,131],
[17,"torni","",-111,-8,135,-113,-8,139,-113,-36,139,-111,-8,135,-113,-36,139,-111,-36,135,-120,-36,135,-111,-36,135,-113,-36,139,-120,-8,135,-113,-8,139,-111,-8,135,-113,-8,139,-117,-8,141,-117,-36,141,-113,-8,139,-117,-36,141,-113,-36,139,-120,-36,135,-113,-36,139,-117,-36,141,-120,-8,135,-117,-8,141,-113,-8,139,-117,-8,141,-123,-8,141,-123,-36,141,-117,-8,141,-123,-36,141,-117,-36,141,-120,-36,135,-117,-36,141,-123,-36,141,-120,-8,135,-123,-8,141,-117,-8,141,-123,-8,141,-127,-8,139,-127,-36,139,-123,-8,141,-127,-36,139,-123,-36,141,-120,-36,135,-123,-36,141,-127,-36,139,-120,-8,135,-127,-8,139,-123,-8,141,-127,-8,139,-129,-8,135,-129,-36,135,-127,-8,139,-129,-36,135,-127,-36,139,-120,-36,135,-127,-36,139,-129,-36,135,-120,-8,135,-129,-8,135,-127,-8,139,-129,-8,135,-127,-8,131,-127,-36,131,-129,-8,135,-127,-36,131,-129,-36,135,-120,-36,135,-129,-36,135,-127,-36,131,-120,-8,135,-127,-8,131,-129,-8,135,-127,-8,131,-123,-8,128,-123,-36,128,-127,-8,131,-123,-36,128,-127,-36,131,-120,-36,135,-127,-36,131,-123,-36,128,-120,-8,135,-123,-8,128,-127,-8,131,-123,-8,128,-117,-8,128,-117,-36,128,-123,-8,128,-117,-36,128,-123,-36,128,-120,-36,135,-123,-36,128,-117,-36,128,-120,-8,135,-117,-8,128,-123,-8,128,-117,-8,128,-113,-8,131,-113,-36,131,-117,-8,128,-113,-36,131,-117,-36,128,-120,-36,135,-117,-36,128,-113,-36,131,-120,-8,135,-113,-8,131,-117,-8,128,-113,-8,131,-111,-8,135,-111,-36,135,-113,-8,131,-111,-36,135,-113,-36,131,-120,-36,135,-113,-36,131,-111,-36,135,-120,-8,135,-111,-8,135,-113,-8,131],
[18,"uniform_d","",-155,-3,142,-137,9,142,-137,-3,142,-155,-3,142,-155,9,142,-137,9,142,-155,-3,145,-137,-3,145,-137,9,145,-155,-3,145,-137,9,145,-155,9,145,-155,-3,142,-137,-3,142,-137,-3,145,-155,-3,142,-137,-3,145,-155,-3,145,-137,9,142,-155,9,145,-137,9,145,-137,9,142,-137,9,145,-137,-3,145,-155,-3,142,-155,-3,145,-155,9,145,-155,-3,142,-155,9,145,-155,9,142,-137,-3,142,-137,9,142,-137,9,145,-137,-3,142,-137,9,145,-137,-3,145],
[19,"uniform_d","",-103,-3,142,-85,9,142,-85,-3,142,-103,-3,142,-103,9,142,-85,9,142,-103,-3,145,-85,-3,145,-85,9,145,-103,-3,145,-85,9,145,-103,9,145,-103,-3,142,-85,-3,142,-85,-3,145,-103,-3,142,-85,-3,145,-103,-3,145,-85,9,142,-103,9,145,-85,9,145,-85,9,142,-85,9,145,-85,-3,145,-103,-3,142,-103,-3,145,-103,9,145,-103,-3,142,-103,9,145,-103,9,142,-85,-3,142,-85,9,142,-85,9,145,-85,-3,142,-85,9,145,-85,-3,145],
[20,"uniform","schLZ|schL",-147,-3,138,-150,-2,140,-157,5,114,-147,-3,138,-157,5,114,-154,4,112,-154,10,114,-154,4,112,-157,5,114,-147,3,140,-150,-2,140,-147,-3,138,-150,-2,140,-152,1,141,-159,8,115,-150,-2,140,-159,8,115,-157,5,114,-154,10,114,-157,5,114,-159,8,115,-147,3,140,-152,1,141,-150,-2,140,-152,1,141,-152,4,142,-159,11,116,-152,1,141,-159,11,116,-159,8,115,-154,10,114,-159,8,115,-159,11,116,-147,3,140,-152,4,142,-152,1,141,-152,4,142,-150,8,142,-157,14,116,-152,4,142,-157,14,116,-159,11,116,-154,10,114,-159,11,116,-157,14,116,-147,3,140,-150,8,142,-152,4,142,-150,8,142,-147,9,142,-154,16,116,-150,8,142,-154,16,116,-157,14,116,-154,10,114,-157,14,116,-154,16,116,-147,3,140,-147,9,142,-150,8,142,-147,9,142,-144,8,140,-143,15,114,-147,9,142,-143,15,114,-154,16,116,-154,10,114,-154,16,116,-143,15,114,-147,3,140,-144,8,140,-147,9,142,-144,8,140,-141,5,139,-143,12,113,-144,8,140,-143,12,113,-143,15,114,-154,10,114,-143,15,114,-143,12,113,-147,3,140,-141,5,139,-144,8,140,-141,5,139,-141,2,138,-143,9,112,-141,5,139,-143,9,112,-143,12,113,-154,10,114,-143,12,113,-143,9,112,-147,3,140,-141,2,138,-141,5,139,-141,2,138,-144,-1,138,-143,6,112,-141,2,138,-143,6,112,-143,9,112,-154,10,114,-143,9,112,-143,6,112,-147,3,140,-144,-1,138,-141,2,138,-144,-1,138,-147,-3,138,-154,4,112,-144,-1,138,-154,4,112,-143,6,112,-154,10,114,-143,6,112,-154,4,112,-147,3,140,-147,-3,138,-144,-1,138],
[21,"uniform","schLZ|schL|ellL",-154,13,110,-157,14,112,-145,28,122,-154,13,110,-145,28,122,-142,27,120,-142,24,124,-142,27,120,-145,28,122,-154,10,114,-157,14,112,-154,13,110,-157,14,112,-158,13,114,-146,27,124,-157,14,112,-146,27,124,-145,28,122,-142,24,124,-145,28,122,-146,27,124,-154,10,114,-158,13,114,-157,14,112,-158,13,114,-158,12,117,-146,26,127,-158,13,114,-146,26,127,-146,27,124,-142,24,124,-146,27,124,-146,26,127,-154,10,114,-158,12,117,-158,13,114,-158,12,117,-157,9,119,-145,23,129,-158,12,117,-145,23,129,-146,26,127,-142,24,124,-146,26,127,-145,23,129,-154,10,114,-157,9,119,-158,12,117,-157,9,119,-154,7,119,-142,21,129,-157,9,119,-142,21,129,-145,23,129,-142,24,124,-145,23,129,-142,21,129,-154,10,114,-154,7,119,-157,9,119,-154,7,119,-143,6,117,-139,20,127,-154,7,119,-139,20,127,-142,21,129,-142,24,124,-142,21,129,-139,20,127,-154,10,114,-143,6,117,-154,7,119,-143,6,117,-143,7,114,-138,21,124,-143,6,117,-138,21,124,-139,20,127,-142,24,124,-139,20,127,-138,21,124,-154,10,114,-143,7,114,-143,6,117,-143,7,114,-143,9,111,-138,23,121,-143,7,114,-138,23,121,-138,21,124,-142,24,124,-138,21,124,-138,23,121,-154,10,114,-143,9,111,-143,7,114,-143,9,111,-143,11,109,-139,25,119,-143,9,111,-139,25,119,-138,23,121,-142,24,124,-138,23,121,-139,25,119,-154,10,114,-143,11,109,-143,9,111,-143,11,109,-154,13,110,-142,27,120,-143,11,109,-142,27,120,-139,25,119,-142,24,124,-139,25,119,-142,27,120,-154,10,114,-154,13,110,-143,11,109],
[22,"haut","schLZ|schL|ellL",-141,27,114,-138,30,115,-137,27,115,-141,27,114,-141,31,115,-138,30,115,-141,27,114,-144,30,115,-141,31,115,-141,27,114,-145,27,115,-144,30,115,-141,27,114,-144,24,115,-145,27,115,-141,27,114,-141,23,115,-144,24,115,-141,27,114,-138,24,115,-141,23,115,-141,27,114,-137,27,115,-138,24,115,-137,27,115,-138,30,115,-135,33,118,-137,27,115,-135,33,118,-133,27,118,-138,30,115,-141,31,115,-141,35,118,-138,30,115,-141,35,118,-135,33,118,-141,31,115,-144,30,115,-147,33,118,-141,31,115,-147,33,118,-141,35,118,-144,30,115,-145,27,115,-149,27,118,-144,30,115,-149,27,118,-147,33,118,-145,27,115,-144,24,115,-147,21,118,-145,27,115,-147,21,118,-149,27,118,-144,24,115,-141,23,115,-141,19,118,-144,24,115,-141,19,118,-147,21,118,-141,23,115,-138,24,115,-135,21,118,-141,23,115,-135,21,118,-141,19,118,-138,24,115,-137,27,115,-133,27,118,-138,24,115,-133,27,118,-135,21,118,-133,27,118,-135,33,118,-134,34,121,-133,27,118,-134,34,121,-131,27,121,-135,33,118,-141,35,118,-141,37,121,-135,33,118,-141,37,121,-134,34,121,-141,35,118,-147,33,118,-148,34,121,-141,35,118,-148,34,121,-141,37,121,-147,33,118,-149,27,118,-151,27,121,-147,33,118,-151,27,121,-148,34,121,-149,27,118,-147,21,118,-148,20,121,-149,27,118,-148,20,121,-151,27,121,-147,21,118,-141,19,118,-141,17,121,-147,21,118,-141,17,121,-148,20,121,-141,19,118,-135,21,118,-134,20,121,-141,19,118,-134,20,121,-141,17,121,-135,21,118,-133,27,118,-131,27,121,-135,21,118,-131,27,121,-134,20,121,-131,27,121,-134,34,121,-133,35,126,-131,27,121,-133,35,126,-130,27,126,-134,34,121,-141,37,121,-141,38,126,-134,34,121,-141,38,126,-133,35,126,-141,37,121,-148,34,121,-149,35,126,-141,37,121,-149,35,126,-141,38,126,-148,34,121,-151,27,121,-152,27,126,-148,34,121,-152,27,126,-149,35,126,-151,27,121,-148,20,121,-149,19,126,-151,27,121,-149,19,126,-152,27,126,-148,20,121,-141,17,121,-141,16,126,-148,20,121,-141,16,126,-149,19,126,-141,17,121,-134,20,121,-133,19,126,-141,17,121,-133,19,126,-141,16,126,-134,20,121,-131,27,121,-130,27,126,-134,20,121,-130,27,126,-133,19,126,-130,27,126,-133,35,126,-134,34,121,-133,35,126,-141,38,126,-141,37,121,-141,38,126,-149,35,126,-148,34,121,-149,35,126,-152,27,126,-151,27,121,-152,27,126,-149,19,126,-148,20,121,-149,19,126,-141,16,126,-141,17,121,-141,16,126,-133,19,126,-134,20,121,-133,19,126,-130,27,126,-131,27,121,-141,27,126,-149,19,126,-141,16,126,-141,27,126,-141,16,126,-133,19,126,-141,27,126,-133,19,126,-130,27,126,-141,27,126,-130,27,126,-133,35,126,-141,27,126,-133,35,126,-141,38,126,-141,27,126,-141,38,126,-149,35,126,-141,27,126,-149,35,126,-152,27,126,-141,27,126,-152,27,126,-149,19,126],
[23,"uniform","schRZ|schR",-93,-3,138,-96,-1,138,-97,6,112,-93,-3,138,-97,6,112,-86,4,112,-86,10,114,-86,4,112,-97,6,112,-93,3,140,-96,-1,138,-93,-3,138,-96,-1,138,-98,2,138,-97,9,112,-96,-1,138,-97,9,112,-97,6,112,-86,10,114,-97,6,112,-97,9,112,-93,3,140,-98,2,138,-96,-1,138,-98,2,138,-98,5,139,-97,12,113,-98,2,138,-97,12,113,-97,9,112,-86,10,114,-97,9,112,-97,12,113,-93,3,140,-98,5,139,-98,2,138,-98,5,139,-96,8,140,-97,15,114,-98,5,139,-97,15,114,-97,12,113,-86,10,114,-97,12,113,-97,15,114,-93,3,140,-96,8,140,-98,5,139,-96,8,140,-93,9,142,-86,16,116,-96,8,140,-86,16,116,-97,15,114,-86,10,114,-97,15,114,-86,16,116,-93,3,140,-93,9,142,-96,8,140,-93,9,142,-90,8,142,-83,14,116,-93,9,142,-83,14,116,-86,16,116,-86,10,114,-86,16,116,-83,14,116,-93,3,140,-90,8,142,-93,9,142,-90,8,142,-87,4,142,-80,11,116,-90,8,142,-80,11,116,-83,14,116,-86,10,114,-83,14,116,-80,11,116,-93,3,140,-87,4,142,-90,8,142,-87,4,142,-87,1,141,-80,8,115,-87,4,142,-80,8,115,-80,11,116,-86,10,114,-80,11,116,-80,8,115,-93,3,140,-87,1,141,-87,4,142,-87,1,141,-90,-2,140,-83,5,114,-87,1,141,-83,5,114,-80,8,115,-86,10,114,-80,8,115,-83,5,114,-93,3,140,-90,-2,140,-87,1,141,-90,-2,140,-93,-3,138,-86,4,112,-90,-2,140,-86,4,112,-83,5,114,-86,10,114,-83,5,114,-86,4,112,-93,3,140,-93,-3,138,-90,-2,140],
[24,"uniform","schRZ|schR|ellR",-86,13,110,-97,11,109,-101,25,119,-86,13,110,-101,25,119,-98,27,120,-98,24,124,-98,27,120,-101,25,119,-86,10,114,-97,11,109,-86,13,110,-97,11,109,-97,9,111,-102,23,121,-97,11,109,-102,23,121,-101,25,119,-98,24,124,-101,25,119,-102,23,121,-86,10,114,-97,9,111,-97,11,109,-97,9,111,-97,7,114,-102,21,124,-97,9,111,-102,21,124,-102,23,121,-98,24,124,-102,23,121,-102,21,124,-86,10,114,-97,7,114,-97,9,111,-97,7,114,-97,6,117,-101,20,127,-97,7,114,-101,20,127,-102,21,124,-98,24,124,-102,21,124,-101,20,127,-86,10,114,-97,6,117,-97,7,114,-97,6,117,-86,7,119,-98,21,129,-97,6,117,-98,21,129,-101,20,127,-98,24,124,-101,20,127,-98,21,129,-86,10,114,-86,7,119,-97,6,117,-86,7,119,-83,9,119,-95,23,129,-86,7,119,-95,23,129,-98,21,129,-98,24,124,-98,21,129,-95,23,129,-86,10,114,-83,9,119,-86,7,119,-83,9,119,-82,12,117,-94,26,127,-83,9,119,-94,26,127,-95,23,129,-98,24,124,-95,23,129,-94,26,127,-86,10,114,-82,12,117,-83,9,119,-82,12,117,-82,13,114,-94,27,124,-82,12,117,-94,27,124,-94,26,127,-98,24,124,-94,26,127,-94,27,124,-86,10,114,-82,13,114,-82,12,117,-82,13,114,-83,14,112,-95,28,122,-82,13,114,-95,28,122,-94,27,124,-98,24,124,-94,27,124,-95,28,122,-86,10,114,-83,14,112,-82,13,114,-83,14,112,-86,13,110,-98,27,120,-83,14,112,-98,27,120,-95,28,122,-98,24,124,-95,28,122,-98,27,120,-86,10,114,-86,13,110,-83,14,112],
[25,"haut","schRZ|schR|ellR",-99,27,114,-96,30,115,-95,27,115,-99,27,114,-99,31,115,-96,30,115,-99,27,114,-102,30,115,-99,31,115,-99,27,114,-103,27,115,-102,30,115,-99,27,114,-102,24,115,-103,27,115,-99,27,114,-99,23,115,-102,24,115,-99,27,114,-96,24,115,-99,23,115,-99,27,114,-95,27,115,-96,24,115,-95,27,115,-96,30,115,-93,33,118,-95,27,115,-93,33,118,-91,27,118,-96,30,115,-99,31,115,-99,35,118,-96,30,115,-99,35,118,-93,33,118,-99,31,115,-102,30,115,-105,33,118,-99,31,115,-105,33,118,-99,35,118,-102,30,115,-103,27,115,-107,27,118,-102,30,115,-107,27,118,-105,33,118,-103,27,115,-102,24,115,-105,21,118,-103,27,115,-105,21,118,-107,27,118,-102,24,115,-99,23,115,-99,19,118,-102,24,115,-99,19,118,-105,21,118,-99,23,115,-96,24,115,-93,21,118,-99,23,115,-93,21,118,-99,19,118,-96,24,115,-95,27,115,-91,27,118,-96,24,115,-91,27,118,-93,21,118,-91,27,118,-93,33,118,-92,34,121,-91,27,118,-92,34,121,-89,27,121,-93,33,118,-99,35,118,-99,37,121,-93,33,118,-99,37,121,-92,34,121,-99,35,118,-105,33,118,-106,34,121,-99,35,118,-106,34,121,-99,37,121,-105,33,118,-107,27,118,-109,27,121,-105,33,118,-109,27,121,-106,34,121,-107,27,118,-105,21,118,-106,20,121,-107,27,118,-106,20,121,-109,27,121,-105,21,118,-99,19,118,-99,17,121,-105,21,118,-99,17,121,-106,20,121,-99,19,118,-93,21,118,-92,20,121,-99,19,118,-92,20,121,-99,17,121,-93,21,118,-91,27,118,-89,27,121,-93,21,118,-89,27,121,-92,20,121,-89,27,121,-92,34,121,-91,35,126,-89,27,121,-91,35,126,-88,27,126,-92,34,121,-99,37,121,-99,38,126,-92,34,121,-99,38,126,-91,35,126,-99,37,121,-106,34,121,-107,35,126,-99,37,121,-107,35,126,-99,38,126,-106,34,121,-109,27,121,-110,27,126,-106,34,121,-110,27,126,-107,35,126,-109,27,121,-106,20,121,-107,19,126,-109,27,121,-107,19,126,-110,27,126,-106,20,121,-99,17,121,-99,16,126,-106,20,121,-99,16,126,-107,19,126,-99,17,121,-92,20,121,-91,19,126,-99,17,121,-91,19,126,-99,16,126,-92,20,121,-89,27,121,-88,27,126,-92,20,121,-88,27,126,-91,19,126,-88,27,126,-91,35,126,-92,34,121,-91,35,126,-99,38,126,-99,37,121,-99,38,126,-107,35,126,-106,34,121,-107,35,126,-110,27,126,-109,27,121,-110,27,126,-107,19,126,-106,20,121,-107,19,126,-99,16,126,-99,17,121,-99,16,126,-91,19,126,-92,20,121,-91,19,126,-88,27,126,-89,27,121,-99,27,126,-107,19,126,-99,16,126,-99,27,126,-99,16,126,-91,19,126,-99,27,126,-91,19,126,-88,27,126,-99,27,126,-88,27,126,-91,35,126,-99,27,126,-91,35,126,-99,38,126,-99,27,126,-99,38,126,-107,35,126,-99,27,126,-107,35,126,-110,27,126,-99,27,126,-110,27,126,-107,19,126],
[26,"haut","",-106,-1,130,-107,2,130,-109,1,142,-106,-1,130,-109,1,142,-108,0,142,-107,2,130,-109,4,130,-111,3,142,-107,2,130,-111,3,142,-109,1,142,-109,4,130,-112,6,130,-113,4,142,-109,4,130,-113,4,142,-111,3,142,-112,6,130,-116,7,130,-116,4,142,-112,6,130,-116,4,142,-113,4,142,-116,7,130,-120,8,130,-120,4,142,-116,7,130,-120,4,142,-116,4,142,-120,8,130,-124,7,130,-124,4,142,-120,8,130,-124,4,142,-120,4,142,-124,7,130,-128,6,130,-127,4,142,-124,7,130,-127,4,142,-124,4,142,-128,6,130,-131,4,130,-129,3,142,-128,6,130,-129,3,142,-127,4,142,-131,4,130,-133,2,130,-131,1,142,-131,4,130,-131,1,142,-129,3,142,-133,2,130,-134,-1,130,-131,0,142,-133,2,130,-131,0,142,-131,1,142,-134,-1,130,-133,-5,130,-131,-4,142,-134,-1,130,-131,-4,142,-131,0,142,-133,-5,130,-131,-9,130,-129,-8,142,-133,-5,130,-129,-8,142,-131,-4,142,-131,-9,130,-128,-12,130,-127,-11,142,-131,-9,130,-127,-11,142,-129,-8,142,-128,-12,130,-124,-14,130,-124,-13,142,-128,-12,130,-124,-13,142,-127,-11,142,-124,-14,130,-120,-15,130,-120,-14,142,-124,-14,130,-120,-14,142,-124,-13,142,-120,-15,130,-116,-14,130,-116,-13,142,-120,-15,130,-116,-13,142,-120,-14,142,-116,-14,130,-112,-12,130,-113,-11,142,-116,-14,130,-113,-11,142,-116,-13,142,-112,-12,130,-109,-9,130,-111,-8,142,-112,-12,130,-111,-8,142,-113,-11,142,-109,-9,130,-107,-5,130,-109,-4,142,-109,-9,130,-109,-4,142,-111,-8,142,-107,-5,130,-106,-1,130,-108,0,142,-107,-5,130,-108,0,142,-109,-4,142,-108,0,142,-109,1,142,-111,1,151,-108,0,142,-111,1,151,-111,0,151,-109,1,142,-111,3,142,-113,2,151,-109,1,142,-113,2,151,-111,1,151,-111,3,142,-113,4,142,-115,2,151,-111,3,142,-115,2,151,-113,2,151,-113,4,142,-116,4,142,-117,3,151,-113,4,142,-117,3,151,-115,2,151,-116,4,142,-120,4,142,-120,3,151,-116,4,142,-120,3,151,-117,3,151,-120,4,142,-124,4,142,-123,3,151,-120,4,142,-123,3,151,-120,3,151,-124,4,142,-127,4,142,-125,2,151,-124,4,142,-125,2,151,-123,3,151,-127,4,142,-129,3,142,-127,2,151,-127,4,142,-127,2,151,-125,2,151,-129,3,142,-131,1,142,-129,1,151,-129,3,142,-129,1,151,-127,2,151,-131,1,142,-131,0,142,-129,0,151,-131,1,142,-129,0,151,-129,1,151,-131,0,142,-131,-4,142,-129,-4,151,-131,0,142,-129,-4,151,-129,0,151,-131,-4,142,-129,-8,142,-127,-8,151,-131,-4,142,-127,-8,151,-129,-4,151,-129,-8,142,-127,-11,142,-125,-10,151,-129,-8,142,-125,-10,151,-127,-8,151,-127,-11,142,-124,-13,142,-123,-12,151,-127,-11,142,-123,-12,151,-125,-10,151,-124,-13,142,-120,-14,142,-120,-13,151,-124,-13,142,-120,-13,151,-123,-12,151,-120,-14,142,-116,-13,142,-117,-12,151,-120,-14,142,-117,-12,151,-120,-13,151,-116,-13,142,-113,-11,142,-115,-10,151,-116,-13,142,-115,-10,151,-117,-12,151,-113,-11,142,-111,-8,142,-113,-8,151,-113,-11,142,-113,-8,151,-115,-10,151,-111,-8,142,-109,-4,142,-111,-4,151,-111,-8,142,-111,-4,151,-113,-8,151,-109,-4,142,-108,0,142,-111,0,151,-109,-4,142,-111,0,151,-111,-4,151,-111,0,151,-111,1,151,-112,2,162,-111,0,151,-112,2,162,-111,0,162,-111,1,151,-113,2,151,-113,5,162,-111,1,151,-113,5,162,-112,2,162,-113,2,151,-115,2,151,-115,6,162,-113,2,151,-115,6,162,-113,5,162,-115,2,151,-117,3,151,-117,8,162,-115,2,151,-117,8,162,-115,6,162,-117,3,151,-120,3,151,-120,8,162,-117,3,151,-120,8,162,-117,8,162,-120,3,151,-123,3,151,-123,8,162,-120,3,151,-123,8,162,-120,8,162,-123,3,151,-125,2,151,-125,6,162,-123,3,151,-125,6,162,-123,8,162,-125,2,151,-127,2,151,-127,5,162,-125,2,151,-127,5,162,-125,6,162,-127,2,151,-129,1,151,-128,2,162,-127,2,151,-128,2,162,-127,5,162,-129,1,151,-129,0,151,-128,0,162,-129,1,151,-128,0,162,-128,2,162,-129,0,151,-129,-4,151,-128,-4,162,-129,0,151,-128,-4,162,-128,0,162,-129,-4,151,-127,-8,151,-127,-8,162,-129,-4,151,-127,-8,162,-128,-4,162,-127,-8,151,-125,-10,151,-125,-10,162,-127,-8,151,-125,-10,162,-127,-8,162,-125,-10,151,-123,-12,151,-123,-12,162,-125,-10,151,-123,-12,162,-125,-10,162,-123,-12,151,-120,-13,151,-120,-13,162,-123,-12,151,-120,-13,162,-123,-12,162,-120,-13,151,-117,-12,151,-117,-12,162,-120,-13,151,-117,-12,162,-120,-13,162,-117,-12,151,-115,-10,151,-115,-10,162,-117,-12,151,-115,-10,162,-117,-12,162,-115,-10,151,-113,-8,151,-113,-8,162,-115,-10,151,-113,-8,162,-115,-10,162,-113,-8,151,-111,-4,151,-112,-4,162,-113,-8,151,-112,-4,162,-113,-8,162,-111,-4,151,-111,0,151,-111,0,162,-111,-4,151,-111,0,162,-112,-4,162],
[27,"haut","",-120,1,151,-116,3,152,-115,1,152,-120,1,151,-118,5,152,-116,3,152,-120,1,151,-120,6,152,-118,5,152,-120,1,151,-122,5,152,-120,6,152,-120,1,151,-124,3,152,-122,5,152,-120,1,151,-125,1,152,-124,3,152,-120,1,151,-124,-1,152,-125,1,152,-120,1,151,-122,-3,152,-124,-1,152,-120,1,151,-120,-4,152,-122,-3,152,-120,1,151,-118,-3,152,-120,-4,152,-120,1,151,-116,-1,152,-118,-3,152,-120,1,151,-115,1,152,-116,-1,152,-115,1,152,-116,3,152,-112,6,155,-115,1,152,-112,6,155,-111,1,155,-116,3,152,-118,5,152,-116,9,155,-116,3,152,-116,9,155,-112,6,155,-118,5,152,-120,6,152,-120,10,155,-118,5,152,-120,10,155,-116,9,155,-120,6,152,-122,5,152,-124,9,155,-120,6,152,-124,9,155,-120,10,155,-122,5,152,-124,3,152,-127,6,155,-122,5,152,-127,6,155,-124,9,155,-124,3,152,-125,1,152,-129,1,155,-124,3,152,-129,1,155,-127,6,155,-125,1,152,-124,-1,152,-127,-4,155,-125,1,152,-127,-4,155,-129,1,155,-124,-1,152,-122,-3,152,-124,-7,155,-124,-1,152,-124,-7,155,-127,-4,155,-122,-3,152,-120,-4,152,-120,-8,155,-122,-3,152,-120,-8,155,-124,-7,155,-120,-4,152,-118,-3,152,-116,-7,155,-120,-4,152,-116,-7,155,-120,-8,155,-118,-3,152,-116,-1,152,-112,-4,155,-118,-3,152,-112,-4,155,-116,-7,155,-116,-1,152,-115,1,152,-111,1,155,-116,-1,152,-111,1,155,-112,-4,155,-111,1,155,-112,6,155,-109,7,160,-111,1,155,-109,7,160,-108,1,160,-112,6,155,-116,9,155,-114,12,160,-112,6,155,-114,12,160,-109,7,160,-116,9,155,-120,10,155,-120,14,160,-116,9,155,-120,14,160,-114,12,160,-120,10,155,-124,9,155,-126,12,160,-120,10,155,-126,12,160,-120,14,160,-124,9,155,-127,6,155,-131,7,160,-124,9,155,-131,7,160,-126,12,160,-127,6,155,-129,1,155,-132,1,160,-127,6,155,-132,1,160,-131,7,160,-129,1,155,-127,-4,155,-131,-5,160,-129,1,155,-131,-5,160,-132,1,160,-127,-4,155,-124,-7,155,-126,-10,160,-127,-4,155,-126,-10,160,-131,-5,160,-124,-7,155,-120,-8,155,-120,-12,160,-124,-7,155,-120,-12,160,-126,-10,160,-120,-8,155,-116,-7,155,-114,-10,160,-120,-8,155,-114,-10,160,-120,-12,160,-116,-7,155,-112,-4,155,-109,-5,160,-116,-7,155,-109,-5,160,-114,-10,160,-112,-4,155,-111,1,155,-108,1,160,-112,-4,155,-108,1,160,-109,-5,160,-108,1,160,-109,7,160,-107,9,166,-108,1,160,-107,9,166,-105,1,166,-109,7,160,-114,12,160,-112,15,166,-109,7,160,-112,15,166,-107,9,166,-114,12,160,-120,14,160,-120,17,166,-114,12,160,-120,17,166,-112,15,166,-120,14,160,-126,12,160,-127,15,166,-120,14,160,-127,15,166,-120,17,166,-126,12,160,-131,7,160,-133,9,166,-126,12,160,-133,9,166,-127,15,166,-131,7,160,-132,1,160,-135,1,166,-131,7,160,-135,1,166,-133,9,166,-132,1,160,-131,-5,160,-133,-7,166,-132,1,160,-133,-7,166,-135,1,166,-131,-5,160,-126,-10,160,-127,-13,166,-131,-5,160,-127,-13,166,-133,-7,166,-126,-10,160,-120,-12,160,-120,-15,166,-126,-10,160,-120,-15,166,-127,-13,166,-120,-12,160,-114,-10,160,-112,-13,166,-120,-12,160,-112,-13,166,-120,-15,166,-114,-10,160,-109,-5,160,-107,-7,166,-114,-10,160,-107,-7,166,-112,-13,166,-109,-5,160,-108,1,160,-105,1,166,-109,-5,160,-105,1,166,-107,-7,166,-105,1,166,-107,9,166,-106,10,173,-105,1,166,-106,10,173,-103,1,173,-107,9,166,-112,15,166,-112,16,173,-107,9,166,-112,16,173,-106,10,173,-112,15,166,-120,17,166,-120,19,173,-112,15,166,-120,19,173,-112,16,173,-120,17,166,-127,15,166,-128,16,173,-120,17,166,-128,16,173,-120,19,173,-127,15,166,-133,9,166,-134,10,173,-127,15,166,-134,10,173,-128,16,173,-133,9,166,-135,1,166,-137,1,173,-133,9,166,-137,1,173,-134,10,173,-135,1,166,-133,-7,166,-134,-8,173,-135,1,166,-134,-8,173,-137,1,173,-133,-7,166,-127,-13,166,-128,-14,173,-133,-7,166,-128,-14,173,-134,-8,173,-127,-13,166,-120,-15,166,-120,-16,173,-127,-13,166,-120,-16,173,-128,-14,173,-120,-15,166,-112,-13,166,-112,-14,173,-120,-15,166,-112,-14,173,-120,-16,173,-112,-13,166,-107,-7,166,-106,-8,173,-112,-13,166,-106,-8,173,-112,-14,173,-107,-7,166,-105,1,166,-103,1,173,-107,-7,166,-103,1,173,-106,-8,173,-103,1,173,-106,10,173,-109,8,181,-103,1,173,-109,8,181,-108,1,181,-106,10,173,-112,16,173,-114,12,181,-106,10,173,-114,12,181,-109,8,181,-112,16,173,-120,19,173,-120,14,181,-112,16,173,-120,14,181,-114,12,181,-120,19,173,-128,16,173,-126,12,181,-120,19,173,-126,12,181,-120,14,181,-128,16,173,-134,10,173,-131,8,181,-128,16,173,-131,8,181,-126,12,181,-134,10,173,-137,1,173,-132,1,181,-134,10,173,-132,1,181,-131,8,181,-137,1,173,-134,-8,173,-131,-5,181,-137,1,173,-131,-5,181,-132,1,181,-134,-8,173,-128,-14,173,-126,-10,181,-134,-8,173,-126,-10,181,-131,-5,181,-128,-14,173,-120,-16,173,-120,-12,181,-128,-14,173,-120,-12,181,-126,-10,181,-120,-16,173,-112,-14,173,-114,-10,181,-120,-16,173,-114,-10,181,-120,-12,181,-112,-14,173,-106,-8,173,-109,-5,181,-112,-14,173,-109,-5,181,-114,-10,181,-106,-8,173,-103,1,173,-108,1,181,-106,-8,173,-108,1,181,-109,-5,181,-108,1,181,-109,8,181,-106,10,173,-109,8,181,-114,12,181,-112,16,173,-114,12,181,-120,14,181,-120,19,173,-120,14,181,-126,12,181,-128,16,173,-126,12,181,-131,8,181,-134,10,173,-131,8,181,-132,1,181,-137,1,173,-132,1,181,-131,-5,181,-134,-8,173,-131,-5,181,-126,-10,181,-128,-14,173,-126,-10,181,-120,-12,181,-120,-16,173,-120,-12,181,-114,-10,181,-112,-14,173,-114,-10,181,-109,-5,181,-106,-8,173,-109,-5,181,-108,1,181,-103,1,173],
[28,"haut","",-136,1,164,-136,2,165,-135,1,165,-136,1,164,-137,2,165,-136,2,165,-136,1,164,-138,1,165,-137,2,165,-136,1,164,-137,0,165,-138,1,165,-136,1,164,-136,0,165,-137,0,165,-136,1,164,-135,1,165,-136,0,165,-135,1,165,-136,2,165,-135,3,166,-135,1,165,-135,3,166,-134,1,166,-136,2,165,-137,2,165,-138,3,166,-136,2,165,-138,3,166,-135,3,166,-137,2,165,-138,1,165,-139,1,166,-137,2,165,-139,1,166,-138,3,166,-138,1,165,-137,0,165,-138,-1,166,-138,1,165,-138,-1,166,-139,1,166,-137,0,165,-136,0,165,-135,-1,166,-137,0,165,-135,-1,166,-138,-1,166,-136,0,165,-135,1,165,-134,1,166,-136,0,165,-134,1,166,-135,-1,166,-134,1,166,-135,3,166,-135,4,168,-134,1,166,-135,4,168,-133,1,168,-135,3,166,-138,3,166,-138,4,168,-135,3,166,-138,4,168,-135,4,168,-138,3,166,-139,1,166,-139,1,168,-138,3,166,-139,1,168,-138,4,168,-139,1,166,-138,-1,166,-138,-2,168,-139,1,166,-138,-2,168,-139,1,168,-138,-1,166,-135,-1,166,-135,-2,168,-138,-1,166,-135,-2,168,-138,-2,168,-135,-1,166,-134,1,166,-133,1,168,-135,-1,166,-133,1,168,-135,-2,168,-133,1,168,-135,4,168,-135,3,166,-135,4,168,-138,4,168,-138,3,166,-138,4,168,-139,1,168,-139,1,166,-139,1,168,-138,-2,168,-138,-1,166,-138,-2,168,-135,-2,168,-135,-1,166,-135,-2,168,-133,1,168,-134,1,166],
[29,"haut","",-103,1,164,-103,2,165,-102,1,165,-103,1,164,-104,2,165,-103,2,165,-103,1,164,-105,1,165,-104,2,165,-103,1,164,-104,0,165,-105,1,165,-103,1,164,-103,0,165,-104,0,165,-103,1,164,-102,1,165,-103,0,165,-102,1,165,-103,2,165,-102,3,166,-102,1,165,-102,3,166,-101,1,166,-103,2,165,-104,2,165,-105,3,166,-103,2,165,-105,3,166,-102,3,166,-104,2,165,-105,1,165,-106,1,166,-104,2,165,-106,1,166,-105,3,166,-105,1,165,-104,0,165,-105,-1,166,-105,1,165,-105,-1,166,-106,1,166,-104,0,165,-103,0,165,-102,-1,166,-104,0,165,-102,-1,166,-105,-1,166,-103,0,165,-102,1,165,-101,1,166,-103,0,165,-101,1,166,-102,-1,166,-101,1,166,-102,3,166,-102,4,168,-101,1,166,-102,4,168,-100,1,168,-102,3,166,-105,3,166,-105,4,168,-102,3,166,-105,4,168,-102,4,168,-105,3,166,-106,1,166,-106,1,168,-105,3,166,-106,1,168,-105,4,168,-106,1,166,-105,-1,166,-105,-2,168,-106,1,166,-105,-2,168,-106,1,168,-105,-1,166,-102,-1,166,-102,-2,168,-105,-1,166,-102,-2,168,-105,-2,168,-102,-1,166,-101,1,166,-100,1,168,-102,-1,166,-100,1,168,-102,-2,168,-100,1,168,-102,4,168,-102,3,166,-102,4,168,-105,4,168,-105,3,166,-105,4,168,-106,1,168,-106,1,166,-106,1,168,-105,-2,168,-105,-1,166,-105,-2,168,-102,-2,168,-102,-1,166,-102,-2,168,-100,1,168,-101,1,166],
[30,"haut","",-120,10,158,-119,11,158,-119,10,158,-120,10,158,-120,12,158,-119,11,158,-120,10,158,-120,11,158,-120,12,158,-120,10,158,-121,10,158,-120,11,158,-120,10,158,-120,9,158,-121,10,158,-120,10,158,-120,9,158,-120,9,158,-120,10,158,-119,9,158,-120,9,158,-120,10,158,-119,10,158,-119,9,158,-119,10,158,-119,11,158,-119,13,160,-119,10,158,-119,13,160,-119,11,160,-119,11,158,-120,12,158,-120,14,160,-119,11,158,-120,14,160,-119,13,160,-120,12,158,-120,11,158,-121,13,160,-120,12,158,-121,13,160,-120,14,160,-120,11,158,-121,10,158,-121,11,160,-120,11,158,-121,11,160,-121,13,160,-121,10,158,-120,9,158,-121,10,160,-121,10,158,-121,10,160,-121,11,160,-120,9,158,-120,9,158,-120,9,160,-120,9,158,-120,9,160,-121,10,160,-120,9,158,-119,9,158,-119,10,160,-120,9,158,-119,10,160,-120,9,160,-119,9,158,-119,10,158,-119,11,160,-119,9,158,-119,11,160,-119,10,160,-119,11,160,-119,13,160,-119,15,162,-119,11,160,-119,15,162,-118,12,162,-119,13,160,-120,14,160,-120,16,162,-119,13,160,-120,16,162,-119,15,162,-120,14,160,-121,13,160,-121,15,162,-120,14,160,-121,15,162,-120,16,162,-121,13,160,-121,11,160,-122,12,162,-121,13,160,-122,12,162,-121,15,162,-121,11,160,-121,10,160,-121,10,162,-121,11,160,-121,10,162,-122,12,162,-121,10,160,-120,9,160,-120,9,162,-121,10,160,-120,9,162,-121,10,162,-120,9,160,-119,10,160,-119,10,162,-120,9,160,-119,10,162,-120,9,162,-119,10,160,-119,11,160,-118,12,162,-119,10,160,-118,12,162,-119,10,162,-118,12,162,-119,15,162,-119,16,164,-118,12,162,-119,16,164,-118,13,164,-119,15,162,-120,16,162,-120,17,164,-119,15,162,-120,17,164,-119,16,164,-120,16,162,-121,15,162,-121,16,164,-120,16,162,-121,16,164,-120,17,164,-121,15,162,-122,12,162,-122,13,164,-121,15,162,-122,13,164,-121,16,164,-122,12,162,-121,10,162,-121,11,164,-122,12,162,-121,11,164,-122,13,164,-121,10,162,-120,9,162,-120,10,164,-121,10,162,-120,10,164,-121,11,164,-120,9,162,-119,10,162,-119,11,164,-120,9,162,-119,11,164,-120,10,164,-119,10,162,-118,12,162,-118,13,164,-119,10,162,-118,13,164,-119,11,164,-118,13,164,-119,16,164,-119,15,162,-119,16,164,-120,17,164,-120,16,162,-120,17,164,-121,16,164,-121,15,162,-121,16,164,-122,13,164,-122,12,162,-122,13,164,-121,11,164,-121,10,162,-121,11,164,-120,10,164,-120,9,162,-120,10,164,-119,11,164,-119,10,162,-119,11,164,-118,13,164,-118,12,162],
[31,"fenster","",-126,15,166,-125,17,167,-124,15,167,-126,15,166,-127,17,167,-125,17,167,-126,15,166,-128,15,167,-127,17,167,-126,15,166,-127,13,167,-128,15,167,-126,15,166,-125,13,167,-127,13,167,-126,15,166,-124,15,167,-125,13,167,-124,15,167,-125,17,167,-125,19,169,-124,15,167,-125,19,169,-123,16,169,-125,17,167,-127,17,167,-127,19,169,-125,17,167,-127,19,169,-125,19,169,-127,17,167,-128,15,167,-129,16,169,-127,17,167,-129,16,169,-127,19,169,-128,15,167,-127,13,167,-127,13,169,-128,15,167,-127,13,169,-129,16,169,-127,13,167,-125,13,167,-125,13,169,-127,13,167,-125,13,169,-127,13,169,-125,13,167,-124,15,167,-123,16,169,-125,13,167,-123,16,169,-125,13,169,-123,16,169,-125,19,169,-124,20,171,-123,16,169,-124,20,171,-123,16,171,-125,19,169,-127,19,169,-128,20,171,-125,19,169,-128,20,171,-124,20,171,-127,19,169,-129,16,169,-129,16,171,-127,19,169,-129,16,171,-128,20,171,-129,16,169,-127,13,169,-128,13,171,-129,16,169,-128,13,171,-129,16,171,-127,13,169,-125,13,169,-124,13,171,-127,13,169,-124,13,171,-128,13,171,-125,13,169,-123,16,169,-123,16,171,-125,13,169,-123,16,171,-124,13,171,-123,16,171,-124,20,171,-125,19,169,-124,20,171,-128,20,171,-127,19,169,-128,20,171,-129,16,171,-129,16,169,-129,16,171,-128,13,171,-127,13,169,-128,13,171,-124,13,171,-125,13,169,-124,13,171,-123,16,171,-123,16,169],
[32,"helm","",-131,15,174,-131,19,174,-121,19,174,-131,15,174,-121,19,174,-121,15,174,-131,15,177,-121,15,177,-121,18,177,-131,15,177,-121,18,177,-131,18,177,-131,15,174,-121,15,174,-121,15,177,-131,15,174,-121,15,177,-131,15,177,-121,19,174,-131,19,174,-131,18,177,-121,19,174,-131,18,177,-121,18,177,-131,15,174,-131,15,177,-131,18,177,-131,15,174,-131,18,177,-131,19,174,-121,15,174,-121,19,174,-121,18,177,-121,15,174,-121,18,177,-121,15,177],
[33,"fenster","",-114,15,166,-113,17,167,-112,15,167,-114,15,166,-115,17,167,-113,17,167,-114,15,166,-116,15,167,-115,17,167,-114,15,166,-115,13,167,-116,15,167,-114,15,166,-113,13,167,-115,13,167,-114,15,166,-112,15,167,-113,13,167,-112,15,167,-113,17,167,-113,19,169,-112,15,167,-113,19,169,-111,16,169,-113,17,167,-115,17,167,-115,19,169,-113,17,167,-115,19,169,-113,19,169,-115,17,167,-116,15,167,-117,16,169,-115,17,167,-117,16,169,-115,19,169,-116,15,167,-115,13,167,-115,13,169,-116,15,167,-115,13,169,-117,16,169,-115,13,167,-113,13,167,-113,13,169,-115,13,167,-113,13,169,-115,13,169,-113,13,167,-112,15,167,-111,16,169,-113,13,167,-111,16,169,-113,13,169,-111,16,169,-113,19,169,-112,20,171,-111,16,169,-112,20,171,-111,16,171,-113,19,169,-115,19,169,-116,20,171,-113,19,169,-116,20,171,-112,20,171,-115,19,169,-117,16,169,-117,16,171,-115,19,169,-117,16,171,-116,20,171,-117,16,169,-115,13,169,-116,13,171,-117,16,169,-116,13,171,-117,16,171,-115,13,169,-113,13,169,-112,13,171,-115,13,169,-112,13,171,-116,13,171,-113,13,169,-111,16,169,-111,16,171,-113,13,169,-111,16,171,-112,13,171,-111,16,171,-112,20,171,-113,19,169,-112,20,171,-116,20,171,-115,19,169,-116,20,171,-117,16,171,-117,16,169,-117,16,171,-116,13,171,-115,13,169,-116,13,171,-112,13,171,-113,13,169,-112,13,171,-111,16,171,-111,16,169],
[34,"helm","",-119,15,174,-119,19,174,-109,19,174,-119,15,174,-109,19,174,-109,15,174,-119,15,177,-109,15,177,-109,18,177,-119,15,177,-109,18,177,-119,18,177,-119,15,174,-109,15,174,-109,15,177,-119,15,174,-109,15,177,-119,15,177,-109,19,174,-119,19,174,-119,18,177,-109,19,174,-119,18,177,-109,18,177,-119,15,174,-119,15,177,-119,18,177,-119,15,174,-119,18,177,-119,19,174,-109,15,174,-109,19,174,-109,18,177,-109,15,174,-109,18,177,-109,15,177],
[35,"binokular","",-123,2,155,-123,11,155,-117,11,155,-123,2,155,-117,11,155,-117,2,155,-123,3,157,-117,3,157,-117,12,157,-123,3,157,-117,12,157,-123,12,157,-123,2,155,-117,2,155,-117,3,157,-123,2,155,-117,3,157,-123,3,157,-117,11,155,-123,11,155,-123,12,157,-117,11,155,-123,12,157,-117,12,157,-123,2,155,-123,3,157,-123,12,157,-123,2,155,-123,12,157,-123,11,155,-117,2,155,-117,11,155,-117,12,157,-117,2,155,-117,12,157,-117,3,157],
[36,"helm","",-120,1,189,-114,1,188,-115,4,188,-120,1,189,-115,4,188,-117,6,188,-120,1,189,-117,6,188,-120,7,188,-120,1,189,-120,7,188,-123,6,188,-120,1,189,-123,6,188,-125,4,188,-120,1,189,-125,4,188,-126,1,188,-120,1,189,-126,1,188,-125,-2,188,-120,1,189,-125,-2,188,-123,-4,188,-120,1,189,-123,-4,188,-120,-5,188,-120,1,189,-120,-5,188,-117,-4,188,-120,1,189,-117,-4,188,-115,-2,188,-120,1,189,-115,-2,188,-114,1,188,-114,1,188,-111,6,186,-115,4,188,-114,1,188,-109,1,186,-111,6,186,-115,4,188,-115,10,186,-117,6,188,-115,4,188,-111,6,186,-115,10,186,-117,6,188,-120,12,186,-120,7,188,-117,6,188,-115,10,186,-120,12,186,-120,7,188,-125,10,186,-123,6,188,-120,7,188,-120,12,186,-125,10,186,-123,6,188,-129,6,186,-125,4,188,-123,6,188,-125,10,186,-129,6,186,-125,4,188,-131,1,186,-126,1,188,-125,4,188,-129,6,186,-131,1,186,-126,1,188,-129,-4,186,-125,-2,188,-126,1,188,-131,1,186,-129,-4,186,-125,-2,188,-125,-8,186,-123,-4,188,-125,-2,188,-129,-4,186,-125,-8,186,-123,-4,188,-120,-10,186,-120,-5,188,-123,-4,188,-125,-8,186,-120,-10,186,-120,-5,188,-115,-8,186,-117,-4,188,-120,-5,188,-120,-10,186,-115,-8,186,-117,-4,188,-111,-4,186,-115,-2,188,-117,-4,188,-115,-8,186,-111,-4,186,-115,-2,188,-109,1,186,-114,1,188,-115,-2,188,-111,-4,186,-109,1,186,-109,1,186,-107,9,182,-111,6,186,-109,1,186,-105,1,182,-107,9,182,-111,6,186,-112,14,182,-115,10,186,-111,6,186,-107,9,182,-112,14,182,-115,10,186,-120,16,182,-120,12,186,-115,10,186,-112,14,182,-120,16,182,-120,12,186,-127,14,182,-125,10,186,-120,12,186,-120,16,182,-127,14,182,-125,10,186,-133,9,182,-129,6,186,-125,10,186,-127,14,182,-133,9,182,-129,6,186,-135,1,182,-131,1,186,-129,6,186,-133,9,182,-135,1,182,-131,1,186,-133,-6,182,-129,-4,186,-131,1,186,-135,1,182,-133,-6,182,-129,-4,186,-127,-12,182,-125,-8,186,-129,-4,186,-133,-6,182,-127,-12,182,-125,-8,186,-120,-14,182,-120,-10,186,-125,-8,186,-127,-12,182,-120,-14,182,-120,-10,186,-112,-12,182,-115,-8,186,-120,-10,186,-120,-14,182,-112,-12,182,-115,-8,186,-107,-6,182,-111,-4,186,-115,-8,186,-112,-12,182,-107,-6,182,-111,-4,186,-105,1,182,-109,1,186,-111,-4,186,-107,-6,182,-105,1,182,-105,1,182,-105,10,178,-107,9,182,-105,1,182,-102,1,178,-105,10,178,-107,9,182,-111,16,178,-112,14,182,-107,9,182,-105,10,178,-111,16,178,-112,14,182,-120,19,178,-120,16,182,-112,14,182,-111,16,178,-120,19,178,-120,16,182,-129,16,178,-127,14,182,-120,16,182,-120,19,178,-129,16,178,-127,14,182,-135,10,178,-133,9,182,-127,14,182,-129,16,178,-135,10,178,-133,9,182,-138,1,178,-135,1,182,-133,9,182,-135,10,178,-138,1,178,-135,1,182,-135,-8,178,-133,-6,182,-135,1,182,-138,1,178,-135,-8,178,-133,-6,182,-129,-14,178,-127,-12,182,-133,-6,182,-135,-8,178,-129,-14,178,-127,-12,182,-120,-17,178,-120,-14,182,-127,-12,182,-129,-14,178,-120,-17,178,-120,-14,182,-111,-14,178,-112,-12,182,-120,-14,182,-120,-17,178,-111,-14,178,-112,-12,182,-105,-8,178,-107,-6,182,-112,-12,182,-111,-14,178,-105,-8,178,-107,-6,182,-102,1,178,-105,1,182,-107,-6,182,-105,-8,178,-102,1,178,-102,1,178,-104,10,173,-105,10,178,-102,1,178,-101,1,173,-104,10,173,-105,10,178,-111,17,173,-111,16,178,-105,10,178,-104,10,173,-111,17,173,-111,16,178,-120,20,173,-120,19,178,-111,16,178,-111,17,173,-120,20,173,-120,19,178,-129,17,173,-129,16,178,-120,19,178,-120,20,173,-129,17,173,-129,16,178,-136,10,173,-135,10,178,-129,16,178,-129,17,173,-136,10,173,-135,10,178,-138,1,173,-138,1,178,-135,10,178,-136,10,173,-138,1,173,-138,1,178,-136,-8,173,-135,-8,178,-138,1,178,-138,1,173,-136,-8,173,-135,-8,178,-129,-15,173,-129,-14,178,-135,-8,178,-136,-8,173,-129,-15,173,-129,-14,178,-120,-17,173,-120,-17,178,-129,-14,178,-129,-15,173,-120,-17,173,-120,-17,178,-111,-15,173,-111,-14,178,-120,-17,178,-120,-17,173,-111,-15,173,-111,-14,178,-104,-8,173,-105,-8,178,-111,-14,178,-111,-15,173,-104,-8,173,-105,-8,178,-101,1,173,-102,1,178,-105,-8,178,-104,-8,173,-101,1,173,-101,1,173,-105,10,178,-104,10,173,-104,10,173,-111,16,178,-111,17,173,-111,17,173,-120,19,178,-120,20,173,-120,20,173,-129,16,178,-129,17,173,-129,17,173,-135,10,178,-136,10,173,-136,10,173,-138,1,178,-138,1,173,-138,1,173,-135,-8,178,-136,-8,173,-136,-8,173,-129,-14,178,-129,-15,173,-129,-15,173,-120,-17,178,-120,-17,173,-120,-17,173,-111,-14,178,-111,-15,173,-111,-15,173,-105,-8,178,-104,-8,173,-104,-8,173,-102,1,178,-101,1,173],
[37,"helm","",-95,2,173,-97,10,173,-97,10,176,-95,2,173,-97,10,176,-95,2,176,-120,2,176,-95,2,176,-97,10,176,-120,2,173,-97,10,173,-95,2,173,-97,10,173,-103,16,173,-103,16,176,-97,10,173,-103,16,176,-97,10,176,-120,2,176,-97,10,176,-103,16,176,-120,2,173,-103,16,173,-97,10,173,-103,16,173,-111,20,173,-111,20,176,-103,16,173,-111,20,176,-103,16,176,-120,2,176,-103,16,176,-111,20,176,-120,2,173,-111,20,173,-103,16,173,-111,20,173,-120,22,173,-120,22,176,-111,20,173,-120,22,176,-111,20,176,-120,2,176,-111,20,176,-120,22,176,-120,2,173,-120,22,173,-111,20,173,-120,22,173,-129,20,173,-129,20,176,-120,22,173,-129,20,176,-120,22,176,-120,2,176,-120,22,176,-129,20,176,-120,2,173,-129,20,173,-120,22,173,-129,20,173,-137,16,173,-137,16,176,-129,20,173,-137,16,176,-129,20,176,-120,2,176,-129,20,176,-137,16,176,-120,2,173,-137,16,173,-129,20,173,-137,16,173,-143,10,173,-143,10,176,-137,16,173,-143,10,176,-137,16,176,-120,2,176,-137,16,176,-143,10,176,-120,2,173,-143,10,173,-137,16,173,-143,10,173,-144,2,173,-144,2,176,-143,10,173,-144,2,176,-143,10,176,-120,2,176,-143,10,176,-144,2,176,-120,2,173,-144,2,173,-143,10,173,-144,2,173,-143,-5,173,-143,-5,176,-144,2,173,-143,-5,176,-144,2,176,-120,2,176,-144,2,176,-143,-5,176,-120,2,173,-143,-5,173,-144,2,173,-143,-5,173,-137,-12,173,-137,-12,176,-143,-5,173,-137,-12,176,-143,-5,176,-120,2,176,-143,-5,176,-137,-12,176,-120,2,173,-137,-12,173,-143,-5,173,-137,-12,173,-129,-16,173,-129,-16,176,-137,-12,173,-129,-16,176,-137,-12,176,-120,2,176,-137,-12,176,-129,-16,176,-120,2,173,-129,-16,173,-137,-12,173,-129,-16,173,-120,-17,173,-120,-17,176,-129,-16,173,-120,-17,176,-129,-16,176,-120,2,176,-129,-16,176,-120,-17,176,-120,2,173,-120,-17,173,-129,-16,173,-120,-17,173,-111,-16,173,-111,-16,176,-120,-17,173,-111,-16,176,-120,-17,176,-120,2,176,-120,-17,176,-111,-16,176,-120,2,173,-111,-16,173,-120,-17,173,-111,-16,173,-103,-12,173,-103,-12,176,-111,-16,173,-103,-12,176,-111,-16,176,-120,2,176,-111,-16,176,-103,-12,176,-120,2,173,-103,-12,173,-111,-16,173,-103,-12,173,-97,-5,173,-97,-5,176,-103,-12,173,-97,-5,176,-103,-12,176,-120,2,176,-103,-12,176,-97,-5,176,-120,2,173,-97,-5,173,-103,-12,173,-97,-5,173,-95,2,173,-95,2,176,-97,-5,173,-95,2,176,-97,-5,176,-120,2,176,-97,-5,176,-95,2,176,-120,2,173,-95,2,173,-97,-5,173],
[38,"haut","",-113,0,147,-114,1,147,-109,5,162,-113,0,147,-109,5,162,-107,0,162,-114,1,147,-118,2,147,-116,9,162,-114,1,147,-116,9,162,-109,5,162,-118,2,147,-122,2,147,-124,9,162,-118,2,147,-124,9,162,-116,9,162,-122,2,147,-125,1,147,-130,5,162,-122,2,147,-130,5,162,-124,9,162,-125,1,147,-127,0,147,-133,0,162,-125,1,147,-133,0,162,-130,5,162,-127,0,147,-125,-6,147,-130,-8,162,-127,0,147,-130,-8,162,-133,0,162,-125,-6,147,-122,-10,147,-124,-12,162,-125,-6,147,-124,-12,162,-130,-8,162,-122,-10,147,-118,-10,147,-116,-12,162,-122,-10,147,-116,-12,162,-124,-12,162,-118,-10,147,-114,-6,147,-109,-8,162,-118,-10,147,-109,-8,162,-116,-12,162,-114,-6,147,-113,0,147,-107,0,162,-114,-6,147,-107,0,162,-109,-8,162],
[39,"holz","waffeY|waffe|waffeX",-102,-44,86,-96,-36,86,-96,-44,86,-102,-44,86,-102,-36,86,-96,-36,86,-102,-44,106,-96,-44,106,-96,-36,106,-102,-44,106,-96,-36,106,-102,-36,106,-102,-44,86,-96,-44,86,-96,-44,106,-102,-44,86,-96,-44,106,-102,-44,106,-102,-36,86,-96,-36,106,-96,-36,86,-102,-36,86,-102,-36,106,-96,-36,106,-102,-44,86,-102,-44,106,-102,-36,106,-102,-44,86,-102,-36,106,-102,-36,86,-96,-44,86,-96,-36,86,-96,-36,106,-96,-44,86,-96,-36,106,-96,-44,106],
[40,"holz","waffeY|waffe|waffeX",-102,-44,106,-96,-36,106,-96,-44,106,-102,-44,106,-102,-36,106,-96,-36,106,-102,-44,162,-96,-44,162,-96,-36,162,-102,-44,162,-96,-36,162,-102,-36,162,-102,-44,106,-96,-44,106,-96,-44,162,-102,-44,106,-96,-44,162,-102,-44,162,-102,-36,106,-96,-36,162,-96,-36,106,-102,-36,106,-102,-36,162,-96,-36,162,-102,-44,106,-102,-44,162,-102,-36,162,-102,-44,106,-102,-36,162,-102,-36,106,-96,-44,106,-96,-36,106,-96,-36,162,-96,-44,106,-96,-36,162,-96,-44,162],
[41,"holz","waffeY|waffe|waffeX",-101,-43,162,-96,-36,162,-96,-43,162,-101,-43,162,-101,-36,162,-96,-36,162,-101,-43,186,-96,-43,186,-96,-36,186,-101,-43,186,-96,-36,186,-101,-36,186,-101,-43,162,-96,-43,162,-96,-43,186,-101,-43,162,-96,-43,186,-101,-43,186,-101,-36,162,-96,-36,186,-96,-36,162,-101,-36,162,-101,-36,186,-96,-36,186,-101,-43,162,-101,-43,186,-101,-36,186,-101,-43,162,-101,-36,186,-101,-36,162,-96,-43,162,-96,-36,162,-96,-36,186,-96,-43,162,-96,-36,186,-96,-43,186],
[42,"stahl","waffeY|waffe|waffeX",-100,-41,186,-98,-39,186,-98,-41,186,-100,-41,186,-100,-39,186,-98,-39,186,-100,-41,198,-98,-41,198,-98,-39,198,-100,-41,198,-98,-39,198,-100,-39,198,-100,-41,186,-98,-41,186,-98,-41,198,-100,-41,186,-98,-41,198,-100,-41,198,-100,-39,186,-98,-39,198,-98,-39,186,-100,-39,186,-100,-39,198,-98,-39,198,-100,-41,186,-100,-41,198,-100,-39,198,-100,-41,186,-100,-39,198,-100,-39,186,-98,-41,186,-98,-39,186,-98,-39,198,-98,-41,186,-98,-39,198,-98,-41,198],
[43,"stahl","waffeY|waffe|waffeX",-101,-29,128,-97,-40,128,-97,-29,128,-101,-29,128,-101,-40,128,-97,-40,128,-101,-29,142,-97,-29,142,-97,-40,142,-101,-29,142,-97,-40,142,-101,-40,142,-101,-29,128,-97,-29,128,-97,-29,142,-101,-29,128,-97,-29,142,-101,-29,142,-101,-40,128,-97,-40,142,-97,-40,128,-101,-40,128,-101,-40,142,-97,-40,142,-101,-29,128,-101,-29,142,-101,-40,142,-101,-29,128,-101,-40,142,-101,-40,128,-97,-29,128,-97,-40,128,-97,-40,142,-97,-29,128,-97,-40,142,-97,-29,142],
[44,"gunmetal","waffeY|waffe|waffeX",-98,-42,146,-94,-39,146,-94,-42,146,-98,-42,146,-98,-39,146,-94,-39,146,-98,-42,154,-94,-42,154,-94,-39,154,-98,-42,154,-94,-39,154,-98,-39,154,-98,-42,146,-94,-42,146,-94,-42,154,-98,-42,146,-94,-42,154,-98,-42,154,-98,-39,146,-94,-39,154,-94,-39,146,-98,-39,146,-98,-39,154,-94,-39,154,-98,-42,146,-98,-42,154,-98,-39,154,-98,-42,146,-98,-39,154,-98,-39,146,-94,-42,146,-94,-39,146,-94,-39,154,-94,-42,146,-94,-39,154,-94,-42,154],
[45,"uniform_d","waffeY|waffe|waffeX",-103,-42,102,-102,-39,102,-102,-42,102,-103,-42,102,-103,-39,102,-102,-39,102,-103,-42,184,-102,-42,184,-102,-39,184,-103,-42,184,-102,-39,184,-103,-39,184,-103,-42,102,-102,-42,102,-102,-42,184,-103,-42,102,-102,-42,184,-103,-42,184,-103,-39,102,-102,-39,184,-102,-39,102,-103,-39,102,-103,-39,184,-102,-39,184,-103,-42,102,-103,-42,184,-103,-39,184,-103,-42,102,-103,-39,184,-103,-39,102,-102,-42,102,-102,-39,102,-102,-39,184,-102,-42,102,-102,-39,184,-102,-42,184]]; // V22az: der Soldat KOPIERT aus dem 3D-Betrachter: 46 Bauteile (Koerper, Ohr, Gewehr), 1516 Dreiecke, Ecken in Zentimetern, Gelenke als Bauteil-Kette
const THMP22az=[[0,"holz","waffeY|waffe|waffeX",-101,-44,92,-96,-36,92,-96,-44,92,-101,-44,92,-101,-36,92,-96,-36,92,-101,-44,118,-96,-44,118,-96,-36,118,-101,-44,118,-96,-36,118,-101,-36,118,-101,-44,92,-96,-44,92,-96,-44,118,-101,-44,92,-96,-44,118,-101,-44,118,-101,-36,92,-96,-36,118,-96,-36,92,-101,-36,92,-101,-36,118,-96,-36,118,-101,-44,92,-101,-44,118,-101,-36,118,-101,-44,92,-101,-36,118,-101,-36,92,-96,-44,92,-96,-36,92,-96,-36,118,-96,-44,92,-96,-36,118,-96,-44,118],[1,"gunmetal","waffeY|waffe|waffeX",-102,-44,118,-96,-36,118,-96,-44,118,-102,-44,118,-102,-36,118,-96,-36,118,-102,-44,148,-96,-44,148,-96,-36,148,-102,-44,148,-96,-36,148,-102,-36,148,-102,-44,118,-96,-44,118,-96,-44,148,-102,-44,118,-96,-44,148,-102,-44,148,-102,-36,118,-96,-36,148,-96,-36,118,-102,-36,118,-102,-36,148,-96,-36,148,-102,-44,118,-102,-44,148,-102,-36,148,-102,-44,118,-102,-36,148,-102,-36,118,-96,-44,118,-96,-36,118,-96,-36,148,-96,-44,118,-96,-36,148,-96,-44,148],[2,"stahl","waffeY|waffe|waffeX",-101,-42,148,-97,-38,148,-97,-42,148,-101,-42,148,-101,-38,148,-97,-38,148,-101,-42,175,-97,-42,175,-97,-38,175,-101,-42,175,-97,-38,175,-101,-38,175,-101,-42,148,-97,-42,148,-97,-42,175,-101,-42,148,-97,-42,175,-101,-42,175,-101,-38,148,-97,-38,175,-97,-38,148,-101,-38,148,-101,-38,175,-97,-38,175,-101,-42,148,-101,-42,175,-101,-38,175,-101,-42,148,-101,-38,175,-101,-38,148,-97,-42,148,-97,-38,148,-97,-38,175,-97,-42,148,-97,-38,175,-97,-42,175],[3,"stahl","waffeY|waffe|waffeX",-101,-29,130,-96,-41,130,-96,-29,130,-101,-29,130,-101,-41,130,-96,-41,130,-101,-29,162,-96,-29,162,-96,-41,162,-101,-29,162,-96,-41,162,-101,-41,162,-101,-29,130,-96,-29,130,-96,-29,162,-101,-29,130,-96,-29,162,-101,-29,162,-101,-41,130,-96,-41,162,-96,-41,130,-101,-41,130,-101,-41,162,-96,-41,162,-101,-29,130,-101,-29,162,-101,-41,162,-101,-29,130,-101,-41,162,-101,-41,130,-96,-29,130,-96,-41,130,-96,-41,162,-96,-29,130,-96,-41,162,-96,-29,162],[4,"uniform_d","waffeY|waffe|waffeX",-103,-43,104,-102,-39,104,-102,-43,104,-103,-43,104,-103,-39,104,-102,-39,104,-103,-43,162,-102,-43,162,-102,-39,162,-103,-43,162,-102,-39,162,-103,-39,162,-103,-43,104,-102,-43,104,-102,-43,162,-103,-43,104,-102,-43,162,-103,-43,162,-103,-39,104,-102,-39,162,-102,-39,104,-103,-39,104,-103,-39,162,-102,-39,162,-103,-43,104,-103,-43,162,-103,-39,162,-103,-43,104,-103,-39,162,-103,-39,104,-102,-43,104,-102,-39,104,-102,-39,162,-102,-43,104,-102,-39,162,-102,-43,162]]; // V22az: die Thompson-Maschinenpistole aus dem Betrachter in der Hand des Soldaten
const MEDIW22az=[[0,"weiss","schLZ|schL",-141,6,130,-144,9,130,-144,9,136,-141,6,130,-144,9,136,-141,6,136,-144,9,130,-150,9,130,-150,9,136,-144,9,130,-150,9,136,-144,9,136,-150,9,130,-153,6,130,-153,6,136,-150,9,130,-153,6,136,-150,9,136,-153,6,130,-153,0,130,-153,0,136,-153,6,130,-153,0,136,-153,6,136,-153,0,130,-150,-3,130,-150,-3,136,-153,0,130,-150,-3,136,-153,0,136,-150,-3,130,-144,-3,130,-144,-3,136,-150,-3,130,-144,-3,136,-150,-3,136,-144,-3,130,-141,0,130,-141,0,136,-144,-3,130,-141,0,136,-144,-3,136,-141,0,130,-141,6,130,-141,6,136,-141,0,130,-141,6,136,-141,0,136,-147,3,136,-141,6,136,-144,9,136,-147,3,130,-144,9,130,-141,6,130,-147,3,136,-144,9,136,-150,9,136,-147,3,130,-150,9,130,-144,9,130,-147,3,136,-150,9,136,-153,6,136,-147,3,130,-153,6,130,-150,9,130,-147,3,136,-153,6,136,-153,0,136,-147,3,130,-153,0,130,-153,6,130,-147,3,136,-153,0,136,-150,-3,136,-147,3,130,-150,-3,130,-153,0,130,-147,3,136,-150,-3,136,-144,-3,136,-147,3,130,-144,-3,130,-150,-3,130,-147,3,136,-144,-3,136,-141,0,136,-147,3,130,-141,0,130,-144,-3,130,-147,3,136,-141,0,136,-141,6,136,-147,3,130,-141,6,130,-141,0,130],[1,"rot","schLZ|schL",-154,2,130,-154,4,130,-153,4,130,-154,2,130,-153,4,130,-153,2,130,-154,2,136,-153,4,136,-154,4,136,-154,2,136,-153,2,136,-153,4,136,-154,2,130,-153,2,130,-153,2,136,-154,2,130,-153,2,136,-154,2,136,-154,4,130,-154,4,136,-153,4,136,-154,4,130,-153,4,136,-153,4,130,-154,2,130,-154,2,136,-154,4,136,-154,2,130,-154,4,136,-154,4,130,-153,2,130,-153,4,130,-153,4,136,-153,2,130,-153,4,136,-153,2,136],[2,"rot","schLZ|schL",-154,0,132,-154,6,132,-153,6,132,-154,0,132,-153,6,132,-153,0,132,-154,0,134,-153,6,134,-154,6,134,-154,0,134,-153,0,134,-153,6,134,-154,0,132,-153,0,132,-153,0,134,-154,0,132,-153,0,134,-154,0,134,-154,6,132,-154,6,134,-153,6,134,-154,6,132,-153,6,134,-153,6,132,-154,0,132,-154,0,134,-154,6,134,-154,0,132,-154,6,134,-154,6,132,-153,0,132,-153,6,132,-153,6,134,-153,0,132,-153,6,134,-153,0,134],[3,"rot","schLZ|schL",-148,9,130,-148,10,130,-146,10,130,-148,9,130,-146,10,130,-146,9,130,-148,9,136,-146,10,136,-148,10,136,-148,9,136,-146,9,136,-146,10,136,-148,9,130,-146,9,130,-146,9,136,-148,9,130,-146,9,136,-148,9,136,-148,10,130,-148,10,136,-146,10,136,-148,10,130,-146,10,136,-146,10,130,-148,9,130,-148,9,136,-148,10,136,-148,9,130,-148,10,136,-148,10,130,-146,9,130,-146,10,130,-146,10,136,-146,9,130,-146,10,136,-146,9,136],[4,"rot","schLZ|schL",-148,9,132,-148,10,132,-146,10,132,-148,9,132,-146,10,132,-146,9,132,-148,9,134,-146,10,134,-148,10,134,-148,9,134,-146,9,134,-146,10,134,-148,9,132,-146,9,132,-146,9,134,-148,9,132,-146,9,134,-148,9,134,-148,10,132,-148,10,134,-146,10,134,-148,10,132,-146,10,134,-146,10,132,-148,9,132,-148,9,134,-148,10,134,-148,9,132,-148,10,134,-148,10,132,-146,9,132,-146,10,132,-146,10,134,-146,9,132,-146,10,134,-146,9,134],[5,"rot","schLZ|schL",-148,-4,130,-148,-3,130,-146,-3,130,-148,-4,130,-146,-3,130,-146,-4,130,-148,-4,136,-146,-3,136,-148,-3,136,-148,-4,136,-146,-4,136,-146,-3,136,-148,-4,130,-146,-4,130,-146,-4,136,-148,-4,130,-146,-4,136,-148,-4,136,-148,-3,130,-148,-3,136,-146,-3,136,-148,-3,130,-146,-3,136,-146,-3,130,-148,-4,130,-148,-4,136,-148,-3,136,-148,-4,130,-148,-3,136,-148,-3,130,-146,-4,130,-146,-3,130,-146,-3,136,-146,-4,130,-146,-3,136,-146,-4,136],[6,"rot","schLZ|schL",-148,-4,132,-148,-3,132,-146,-3,132,-148,-4,132,-146,-3,132,-146,-4,132,-148,-4,134,-146,-3,134,-148,-3,134,-148,-4,134,-146,-4,134,-146,-3,134,-148,-4,132,-146,-4,132,-146,-4,134,-148,-4,132,-146,-4,134,-148,-4,134,-148,-3,132,-148,-3,134,-146,-3,134,-148,-3,132,-146,-3,134,-146,-3,132,-148,-4,132,-148,-4,134,-148,-3,134,-148,-4,132,-148,-3,134,-148,-3,132,-146,-4,132,-146,-3,132,-146,-3,134,-146,-4,132,-146,-3,134,-146,-4,134]]; // V22az: die weisse Armbinde mit rotem Kreuz am linken Oberarm des Sanitaeters
const PIOW22az=[[0,"holz","waffeY|waffe|waffeX",-100,-42,96,-100,-37,96,-98,-37,96,-100,-42,96,-98,-37,96,-98,-42,96,-100,-42,160,-98,-37,160,-100,-37,160,-100,-42,160,-98,-42,160,-98,-37,160,-100,-42,96,-98,-42,96,-98,-42,160,-100,-42,96,-98,-42,160,-100,-42,160,-100,-37,96,-100,-37,160,-98,-37,160,-100,-37,96,-98,-37,160,-98,-37,96,-100,-42,96,-100,-42,160,-100,-37,160,-100,-42,96,-100,-37,160,-100,-37,96,-98,-42,96,-98,-37,96,-98,-37,160,-98,-42,96,-98,-37,160,-98,-42,160],[1,"stahl","waffeY|waffe|waffeX",-102,-47,160,-102,-31,160,-96,-31,160,-102,-47,160,-96,-31,160,-96,-47,160,-102,-47,179,-96,-31,179,-102,-31,179,-102,-47,179,-96,-47,179,-96,-31,179,-102,-47,160,-96,-47,160,-96,-47,179,-102,-47,160,-96,-47,179,-102,-47,179,-102,-31,160,-102,-31,179,-96,-31,179,-102,-31,160,-96,-31,179,-96,-31,160,-102,-47,160,-102,-47,179,-102,-31,179,-102,-47,160,-102,-31,179,-102,-31,160,-96,-47,160,-96,-31,160,-96,-31,179,-96,-47,160,-96,-31,179,-96,-47,179],[2,"holz","waffeY|waffe|waffeX",-100,-42,96,-100,-37,96,-98,-37,96,-100,-42,96,-98,-37,96,-98,-42,96,-100,-42,172,-98,-37,172,-100,-37,172,-100,-42,172,-98,-42,172,-98,-37,172,-100,-42,96,-98,-42,96,-98,-42,172,-100,-42,96,-98,-42,172,-100,-42,172,-100,-37,96,-100,-37,172,-98,-37,172,-100,-37,96,-98,-37,172,-98,-37,96,-100,-42,96,-100,-42,172,-100,-37,172,-100,-42,96,-100,-37,172,-100,-37,96,-98,-42,96,-98,-37,96,-98,-37,172,-98,-42,96,-98,-37,172,-98,-42,172],[3,"stahl","waffeY|waffe|waffeX",-103,-51,166,-103,-28,166,-95,-28,166,-103,-51,166,-95,-28,166,-95,-51,166,-103,-51,174,-95,-28,174,-103,-28,174,-103,-51,174,-95,-51,174,-95,-28,174,-103,-51,166,-95,-51,166,-95,-51,174,-103,-51,166,-95,-51,174,-103,-51,174,-103,-28,166,-103,-28,174,-95,-28,174,-103,-28,166,-95,-28,174,-95,-28,166,-103,-51,166,-103,-51,174,-103,-28,174,-103,-51,166,-103,-28,174,-103,-28,166,-95,-51,166,-95,-28,166,-95,-28,174,-95,-51,166,-95,-28,174,-95,-51,174],[4,"holz","waffeY|waffe|waffeX",-100,-42,96,-100,-37,96,-98,-37,96,-100,-42,96,-98,-37,96,-98,-42,96,-100,-42,164,-98,-37,164,-100,-37,164,-100,-42,164,-98,-42,164,-98,-37,164,-100,-42,96,-98,-42,96,-98,-42,164,-100,-42,96,-98,-42,164,-100,-42,164,-100,-37,96,-100,-37,164,-98,-37,164,-100,-37,96,-98,-37,164,-98,-37,96,-100,-42,96,-100,-42,164,-100,-37,164,-100,-42,96,-100,-37,164,-100,-37,96,-98,-42,96,-98,-37,96,-98,-37,164,-98,-42,96,-98,-37,164,-98,-42,164],[5,"stahl","waffeY|waffe|waffeX",-100,-48,156,-100,-31,156,-95,-31,156,-100,-48,156,-95,-31,156,-95,-48,156,-100,-48,170,-95,-31,170,-100,-31,170,-100,-48,170,-95,-48,170,-95,-31,170,-100,-48,156,-95,-48,156,-95,-48,170,-100,-48,156,-95,-48,170,-100,-48,170,-100,-31,156,-100,-31,170,-95,-31,170,-100,-31,156,-95,-31,170,-95,-31,156,-100,-48,156,-100,-48,170,-100,-31,170,-100,-48,156,-100,-31,170,-100,-31,156,-95,-48,156,-95,-31,156,-95,-31,170,-95,-48,156,-95,-31,170,-95,-48,170]]; // V22az: Spaten, Spitzhacke und Axt des Pioniers in der Hand
const PIV22az={"huftL":[-130,0,73],"knieL":[-130,0,42],"huftR":[-110,0,73],"knieR":[-110,0,42],"schLZ":[-147,3,140],"schL":[-147,3,140],"ellL":[-154,10,114],"schRZ":[-93,3,140],"schR":[-93,3,140],"ellR":[-86,10,114],"waffeY":[-99,-40,115],"waffe":[-99,-3,98],"waffeX":[-99,-20,90]}; // V22az: die dreizehn Gelenk-Punkte der Betrachter-Soldaten in Zentimetern, je Instanz um ihre Breite nach aussen geschoben
  var BUFFB22aw=null; // V22aw: der einmalig umgesetzte Buffalo-Modell-Puffer
  var FLAKB22ax=null; // V22ax: der einmalig umgesetzte Flak-Modell-Puffer
  var PANZB22av=null;
  var ARTB22ay=null; // V22ay: der einmalig umgesetzte Haubitzen-Modell-Puffer
  var OFFZB22ay=null; // V22ay: der einmalig umgesetzte Kommandanten-Modell-Puffer
  var HQB22ay=null; // V22ay: der einmalig umgesetzte Hauptquartier-Modell-Puffer
  var FUTB22az=null; // V22az: der einmalig umgesetzte Soldaten-Modell-Puffer aus dem 3D-Betrachter
  function panzMod22av(){ // V22av: die Betrachter-Zentimeter einmalig in Meter, Bauteil-Listen und Flachen-Normalen umsetzen
    if(PANZB22av) return PANZB22av;
    const TURM=[36,37,38,39,40,41,42,43,44,45,46,47,55,56]; // V22av: diese Bauteile sitzen am Turm und drehen mit ihm (Teil 71, das Muedungsfeuer, bleibt ganz draussen)
    const RAED={10:-2.1,12:-1.05,14:0,16:1.05,18:2.1,24:-2.1,26:-1.05,28:0,30:1.05,32:2.1,59:-2.1,60:-1.05,61:0,62:1.05,63:2.1,64:-2.1,65:-1.05,66:0,67:1.05,68:2.1}; // V22av: die fuenf Rollen-Reifen je Seite und ihre Bolzen drehen sich um ihre eigene Achse
    const parts={};
    for(const e of PANZ22av){
      const nT=(e.length-2)/9;
      const fl=new Float64Array(e.length-2);
      for(let i=2;i<e.length;i++) fl[i-2]=e[i]/100;
      let mx=0,my=0,mz=0;
      for(let i=0;i<fl.length;i+=3){ mx+=fl[i]; my+=fl[i+1]; mz+=fl[i+2]; }
      mx/=nT*3; my/=nT*3; mz/=nT*3;
      const nrm=new Float64Array(nT*3);
      for(let tI=0;tI<nT;tI++){ // V22av: jede Flaeche nach aussen ordnen und ihre Normale merken, fuer das Licht von Nord-West
        const a=tI*9;
        const ux=fl[a+3]-fl[a], uy=fl[a+4]-fl[a+1], uz=fl[a+5]-fl[a+2];
        const vx=fl[a+6]-fl[a], vy=fl[a+7]-fl[a+1], vz=fl[a+8]-fl[a+2];
        let nx=uy*vz-uz*vy, ny=uz*vx-ux*vz, nz=ux*vy-uy*vx;
        const sx=(fl[a]+fl[a+3]+fl[a+6])/3-mx, sy=(fl[a+1]+fl[a+4]+fl[a+7])/3-my, sz=(fl[a+2]+fl[a+5]+fl[a+8])/3-mz;
        if(nx*sx+ny*sy+nz*sz<0){ nx=-nx; ny=-ny; nz=-nz; }
        const l=Math.hypot(nx,ny,nz)||1;
        nrm[tI*3]=nx/l; nrm[tI*3+1]=ny/l; nrm[tI*3+2]=nz/l;
      }
      const pi=e[0];
      parts[pi]={ m:e[1], fl:fl, n:nT, nrm:nrm,
        turm:TURM.indexOf(pi)>=0, rad:RAED[pi], antr:(pi===20||pi===34), leit:(pi===21||pi===35), glied:(pi===57||pi===58) };
      if(pi===57||pi===58){ // V22av: je Kette 22 Glieder mit je 12 Dreiecken, der vorderste Punkt jedes Glieds fuer die Wanderung
        const gm=[]; let gmin=1e9;
        for(let k=0;k<22;k++){ let mo=1e9; for(let t2=k*12;t2<k*12+12;t2++){ for(let e2=t2*9+1;e2<t2*9+9;e2+=3) mo=Math.min(mo,fl[e2]); } gm.push(mo); gmin=Math.min(gmin,mo); }
        parts[pi].gm=gm; parts[pi].gmin=gmin; parts[pi].gperi=22*(gm[1]-gm[0]);
      }
    }
    PANZB22av={parts:parts};
    return PANZB22av;
  }
  function panzerBody(V,sq){ // V22av: der Panzer im Spiel ist das MODELL AUS DEM 3D-BETRACHTER, Stueck fuer Stueck uebernommen: Wanne, fuenf Rollen, Kette mit wandernden Gliedern, drehbarer Turm und langes Rohr sehen aus wie im Betrachter
    const M=panzMod22av();
    const cr=Math.cos(sq.face), sr=Math.sin(sq.face);
    const gy=meshH(sq.x,sq.y);
    const pal=squadPal(S,sq);
    const farbe={o:hx(pal.cloth),d:hx(pal.cloth2),k:[0.28,0.28,0.25],g:[0.12,0.12,0.10],s:[0.29,0.30,0.31],m:[0.24,0.26,0.27],w:[0.91,0.90,0.88],f:[0.31,0.35,0.22]}; // V22av: die Material-Farben des Betrachters, Wanne und Turm in den Armee-Farben
    const dist=(sq.path?(walkPh22q(sq)%8)/8*0.55:0); // V22av: im Fahrt wandern die Kettenglieder und die Raeder drehen sich, rund ein halber Meter je Schritt wie im Betrachter
    const tr22=(sq.turr===undefined)?sq.face:sq.turr; // V22au: der Turm-Winkel aus dem Spiel-Takt
    const ta=tr22-sq.face, tcs=Math.cos(ta), tsn=Math.sin(ta); // V22av: der Turm dreht relativ zur Wanne um seine Drehmitte (0, 0,35 m), genau wie im Betrachter
    const li=[0.42,-0.29,0.80]; const ll=Math.hypot(li[0],li[1],li[2]); li[0]/=ll; li[1]/=ll; li[2]/=ll; // V22av: das Licht kommt wie bei allen Koerpern von Nord-West, hier als Richtung je Flaeche
    for(const k in M.parts){
      const p=M.parts[k], c=farbe[p.m]||farbe.s, fl=p.fl;
      const dreht=dist>0&&(p.rad!==undefined||p.antr||p.leit);
      for(let tI=0;tI<p.n;tI++){
        const a=tI*9;
        let x0=fl[a],y0=fl[a+1],z0=fl[a+2], x1=fl[a+3],y1=fl[a+4],z1=fl[a+5], x2=fl[a+6],y2=fl[a+7],z2=fl[a+8];
        let nx=p.nrm[tI*3], ny=p.nrm[tI*3+1], nz=p.nrm[tI*3+2];
        if(dreht){ // V22av: Rollen, Bolzen, Antriebsrad und Leitrad drehen sich im Fahrt um ihre Achse
          const yc=(p.rad!==undefined)?p.rad:(p.antr?2.6:-2.6), zc=(p.rad!==undefined)?0.42:(p.antr?0.55:0.6), rr=(p.rad!==undefined)?0.42:(p.antr?0.3:0.28);
          const an=-dist/rr, c2=Math.cos(an), s2=Math.sin(an);
          let dy=y0-yc, dz=z0-zc; y0=yc+dy*c2-dz*s2; z0=zc+dy*s2+dz*c2;
          dy=y1-yc; dz=z1-zc; y1=yc+dy*c2-dz*s2; z1=zc+dy*s2+dz*c2;
          dy=y2-yc; dz=z2-zc; y2=yc+dy*c2-dz*s2; z2=zc+dy*s2+dz*c2;
          const ny2=ny*c2-nz*s2, nz2=ny*s2+nz*c2; ny=ny2; nz=nz2; // die Flaeche dreht ihr Licht mit
        } else if(dist>0&&p.glied){ // V22av: die 22 Kettenglieder je Seite wandern am unteren Lauf nach hinten, vorne kommt das naechste wieder rein
          const yc0=p.gm[Math.floor(tI/12)];
          let tt=yc0-dist; while(tt<p.gmin){ tt+=p.gperi; }
          const dy=tt-yc0; y0+=dy; y1+=dy; y2+=dy;
        }
        if(p.turm&&ta!==0){ // V22av: der Turm mit Rohr, Blende, Luke und weisser Turret-Nummer dreht sich auf sein Ziel
          const d0=y0-0.35, d1=y1-0.35, d2=y2-0.35;
          const xx0=x0, xx1=x1, xx2=x2;
          x0=xx0*tcs-d0*tsn; y0=0.35+xx0*tsn+d0*tcs;
          x1=xx1*tcs-d1*tsn; y1=0.35+xx1*tsn+d1*tcs;
          x2=xx2*tcs-d2*tsn; y2=0.35+xx2*tsn+d2*tcs;
          const nx2=nx*tcs-ny*tsn, ny2=nx*tsn+ny*tcs; nx=nx2; ny=ny2; // die Turm-Flaechen drehen ihr Licht mit
        }
        let f=0.62+0.52*Math.max(0,nx*li[0]+ny*li[1]+nz*li[2]); if(f>1.14) f=1.14; // V22av: jede Flaeche bekommt ihr gebackenes Licht von Nord-West wie die uebrigen Koerper
        const fr=c[0]*f, fg=c[1]*f, fb=c[2]*f;
        const e0=y0*14, q0=x0*14, e1=y1*14, q1=x1*14, e2=y2*14, q2=x2*14; // V22av: 1 m im Betrachter sind 14 Welt-Einheiten, y zeigt nach vorn, x quer, z nach oben
        V.push(sq.x+e0*cr+q0*sr, gy+z0*14, sq.y+e0*sr-q0*cr, fr,fg,fb,1,
               sq.x+e1*cr+q1*sr, gy+z1*14, sq.y+e1*sr-q1*cr, fr,fg,fb,1,
               sq.x+e2*cr+q2*sr, gy+z2*14, sq.y+e2*sr-q2*cr, fr,fg,fb,1);
      }
    }
  }

  function mgBody(V,sq){ // V22o: der MG-Trupp als echter Koerper in der Raum-Ansicht: zwei laufende Soldaten tragen das MG in echter Groesse
    const cr=Math.cos(sq.face), sr=Math.sin(sq.face);
    const Q=function(lx,lz,y){ return [sq.x+lx*cr-lz*sr, y, sq.y+lx*sr+lz*cr]; };
    const gy=meshH(sq.x,sq.y);
    const sd=sq.x*7.31+sq.y*3.7;
    const pal=squadPal(S,sq);
    const uni=hx(pal.cloth), hel=hx(pal.helm), skn=hx(pal.skin);
    const style=(sq.side==='e')?'wm':(S.fac==='usa'?'us':'brit'); // jede Armee mit eigenem Helm und eigenen Uniform-Farben
    const gun=hx('#3f4348'), gunD=hx('#2c2f33');
    const mg22x=(sq.side==='e')?'mg42':((S.fac==='usa')?'browning':'vickers'); // V22x: jedes Heer mit seinem echten MG
    const b=Math.max(0,Math.min(4,Math.floor(sq.hp/sq.maxhp*4.999)));
    if(sq.path){ // V22s: unterwegs tragen zwei Soldaten das MG, im Stand liegt der Schuetze dahinter, der Lader kniet daneben
      // V22o: das MG in echter Groesse: MG 42 1,23 m und Vickers 1,16 m gegenueber 1,70 m Soldat, hier rund 20 Einheiten bei 28 grossen Figuren
      rodR(V,Q,0,0,gy+19.5,6.5,0,gy+19.5,0.5,hx('#6e5230')); // die Schulterstuetze aus Holz, hinten
      rodR(V,Q,6.5,0,gy+19.5,11,0,gy+19.9,0.6,gun); // das schlanke Gehaeuse in der Mitte
      rodR(V,Q,11,0,gy+19.9,18.4,0,gy+20.3,0.3,gun); // der duenne Lauf vorn, keine Kanone mehr
      rodR(V,Q,18.4,0,gy+20.3,19.6,0,gy+20.3,0.42,gunD); // die Muendung
      rodR(V,Q,11.5,0,gy+19.6,14.6,2.1,gy+15.5,0.26,gunD); // das zusammengelegte Zweibein am Lauf
      rodR(V,Q,11.5,0,gy+19.6,14.6,-2.1,gy+15.5,0.26,gunD);
      if(mg22x==='vickers'){ kugel22u(V,Q,14.2,0,gy+20.1,2.1,hx('#4a5058')); } // V22x: die Wassertrommel der Vickers um den Lauf
      else if(mg22x==='mg42'){ boxR(V,Q,12.4,0,0.9,2.4,gy+20.4,gy+21.2,hx('#23262a')); } // V22x: der Laufwechsel-Griff der MG 42
      else { boxR(V,Q,10.5,2.6,1.6,1.8,gy+18.4,gy+20.2,hx('#6e5230')); } // V22x: die Munitionskiste neben der Browning
      const phW22az=walkPh22q(sq), tW22az=phW22az/8; // V22az: der Schritt-Takt fuer beide Traeger
      futDraw22az(V,sq.x,sq.y,sq.face,gy,futPose22az('lee',true,tW22az),[futMod22az().tpl],0,4.5,0,0.02*(0.5-0.5*Math.cos(4*Math.PI*tW22az)),pal); // V22az: der vordere Traeger ist ein Betrachter-Soldat im Takt, das MG liegt zwischen den Haenden
      if(b>=3){ // bei Verlusten faellt der zweite Mann zuerst weg, die Munitionskiste bleibt weg
        const tW2_22az=((phW22az+4)%8)/8; // V22az: der zweite Traeger im Gegentakt
        futDraw22az(V,sq.x,sq.y,sq.face,gy,futPose22az('lee',true,tW2_22az),[futMod22az().tpl],0,-4.5,0,0.02*(0.5-0.5*Math.cos(4*Math.PI*tW2_22az)),pal); // V22az: der hintere Traeger als Betrachter-Soldat im Gegentakt
      }
    } else { // V22s: das Standbild im Feuergefecht, V22y: das MG sitzt hoeher auf dem Feldgestell, der Schuetze kniet dahinter
      rodR(V,Q,0,0,gy+10.4,6.5,0,gy+10.4,0.5,hx('#6e5230')); // die Schulterstuetze aus Holz, hinten
      rodR(V,Q,6.5,0,gy+10.4,11,0,gy+11.0,0.6,gun); // das schlanke Gehaeuse in der Mitte
      rodR(V,Q,11,0,gy+11.0,18.4,0,gy+11.2,0.3,gun); // der duenne Lauf zeigt zum Gegner
      rodR(V,Q,18.4,0,gy+11.2,19.6,0,gy+11.2,0.42,gunD); // die Muendung
      rodR(V,Q,11.5,0,gy+11.0,14.6,2.8,gy+0.5,0.26,gunD); // V22y: das Feldgestell laeuft weiter herab, das MG steht hoeher
      rodR(V,Q,11.5,0,gy+11.0,14.6,-2.8,gy+0.5,0.26,gunD);
      if(mg22x==='vickers'){ kugel22u(V,Q,13.8,0,gy+11.1,2.1,hx('#4a5058')); } // V22x: die Wassertrommel der Vickers auch im Stand
      else if(mg22x==='mg42'){ boxR(V,Q,11.9,0,0.9,2.4,gy+11.6,gy+12.4,hx('#23262a')); boxR(V,Q,9.8,2.2,1.5,1.7,gy+1.0,gy+2.8,hx('#6e5230')); } // V22x: Laufwechsel-Griff und Munitionskiste der MG 42
      else { boxR(V,Q,10.2,2.4,1.6,1.8,gy+1.0,gy+2.8,hx('#6e5230')); } // V22x: die Munitionskiste der Browning am Gestell
      futDraw22az(V,sq.x,sq.y,sq.face,gy,futStand22az(),[futMod22az().tpl],0,2,4.5,0,pal); // V22az: der Schuetze steht seitlich hinter dem Lauf, das Gewehr in Ruhe
      if(b>=3){ // bei Verlusten faellt der zweite Mann zuerst weg
        futDraw22az(V,sq.x,sq.y,sq.face,gy,futStand22az(),[futMod22az().tpl],0,-3.8,5.6,0,pal); // V22az: der Lader steht daneben und reicht die Gurtbox
      }
    }
  }
  function auraMark22p(V,cc,sq){ // V22p: die goldene Raute ueber den Figuren, zur Kamera gedreht, fuer Truppen mit Offiziers-Bonus
    const gy2=meshH(sq.x,sq.y)+((KINDS[sq.key]&&KINDS[sq.key].veh)?58:30); // V22ac: ueber der gemalten Tafel schwebt die Raute hoeher
    const ax=(cc.r[0]+cc.u[0])*2.3, ay=(cc.r[1]+cc.u[1])*2.3, az=(cc.r[2]+cc.u[2])*2.3;
    const bx=(cc.r[0]-cc.u[0])*2.3, by=(cc.r[1]-cc.u[1])*2.3, bz=(cc.r[2]-cc.u[2])*2.3;
    const g0=0.87, g1=0.70, g2=0.41, al=0.93;
    V.push(sq.x-ax-bx,gy2-ay-by,sq.y-az-bz,g0,g1,g2,al, sq.x+ax-bx,gy2+ay-by,sq.y+az-bz,g0,g1,g2,al, sq.x+ax+bx,gy2+ay+by,sq.y+az+bz,g0,g1,g2,al);
    V.push(sq.x-ax-bx,gy2-ay-by,sq.y-az-bz,g0,g1,g2,al, sq.x+ax+bx,gy2+ay+by,sq.y+az+bz,g0,g1,g2,al, sq.x-ax+bx,gy2-ay+by,sq.y-az+bz,g0,g1,g2,al);
  }
  function unitStamp22m(){ // V22m: Zustand-Stempel der Truppen, kleine Bewegungen bauen den Puffer nicht neu, das Ruckeln hoert auf
    let s='';
    for(const sq of S.squads){
      if(sq.gone||sq.dead) continue;
      if(sq.side==='p'||squadVisibleF(S,sq)) s+=sq.id+'|'+Math.round(sq.x*0.5)+','+Math.round(sq.y*0.5)+'|'+sq.face.toFixed(2)+'|'+Math.round(sq.hp)+'|'+(sq.path?('m'+walkPh22q(sq)):'s')+'|'+((sq.key==='tank'&&sq.turr!==undefined)?('t'+sq.turr.toFixed(2)):'')+';'; // V22au: der drehende Turm baut den Panzer-Koerper neu; // V22o: der Schritt gehoert in den Stempel, Ankommen baut neu
    }
    return s;
  }
  function buffMod22aw(){ // V22aw: die Betrachter-Zentimeter des Buffalo einmalig in Meter, Bauteil-Liste und Flachen-Normalen umsetzen
    if(BUFFB22aw) return BUFFB22aw;
    const parts={};
    for(const e of BUFF22aw){
      const nT=(e.length-2)/9;
      const fl=new Float64Array(e.length-2);
      for(let i=2;i<e.length;i++) fl[i-2]=e[i]/100;
      let mx=0,my=0,mz=0;
      for(let i=0;i<fl.length;i+=3){ mx+=fl[i]; my+=fl[i+1]; mz+=fl[i+2]; }
      mx/=nT*3; my/=nT*3; mz/=nT*3;
      const nrm=new Float64Array(nT*3);
      for(let tI=0;tI<nT;tI++){ // V22aw: jede Flaeche nach aussen ordnen und ihre Normale merken, das Licht kommt von Nord-West
        const a=tI*9;
        const ux=fl[a+3]-fl[a], uy=fl[a+4]-fl[a+1], uz=fl[a+5]-fl[a+2];
        const vx=fl[a+6]-fl[a], vy=fl[a+7]-fl[a+1], vz=fl[a+8]-fl[a+2];
        let nx=uy*vz-uz*vy, ny=uz*vx-ux*vz, nz=ux*vy-uy*vx;
        const sx=(fl[a]+fl[a+3]+fl[a+6])/3-mx, sy=(fl[a+1]+fl[a+4]+fl[a+7])/3-my, sz=(fl[a+2]+fl[a+5]+fl[a+8])/3-mz;
        if(nx*sx+ny*sy+nz*sz<0){ nx=-nx; ny=-ny; nz=-nz; }
        const l=Math.hypot(nx,ny,nz)||1;
        nrm[tI*3]=nx/l; nrm[tI*3+1]=ny/l; nrm[tI*3+2]=nz/l;
      }
      parts[e[0]]={ m:e[1], fl:fl, n:nT, nrm:nrm };
    }
    BUFFB22aw={parts:parts};
    return BUFFB22aw;
  }
  function buffBody(V,sq){ // V22aw: der Schwimmpanzer im Spiel ist das MODELL AUS DEM 3D-BETRACHTER, Stueck fuer Stueck uebernommen: breite Wanne, Bug-Keil, Waschkaesten, Fahrerhaus und Laderampe hinten
    const M=buffMod22aw();
    const cr=Math.cos(sq.face), sr=Math.sin(sq.face);
    const gy=meshH(sq.x,sq.y);
    const pal=squadPal(S,sq);
    const farbe={o:hx(pal.cloth),d:hx(pal.cloth2),k:[0.28,0.28,0.25],s:[0.29,0.30,0.31],m:[0.24,0.26,0.27],w:[0.91,0.90,0.88],h:[0.43,0.32,0.19],n:[0.55,0.63,0.66]}; // V22aw: die Material-Farben des Betrachters, die Wanne in den Armee-Farben
    const li=[0.42,-0.29,0.80]; const ll=Math.hypot(li[0],li[1],li[2]); li[0]/=ll; li[1]/=ll; li[2]/=ll; // V22aw: das Licht kommt wie beim Panzer von Nord-West
    for(const k in M.parts){
      const p=M.parts[k], c=farbe[p.m]||farbe.s, fl=p.fl;
      for(let tI=0;tI<p.n;tI++){
        const a=tI*9;
        const x0=fl[a],y0=fl[a+1],z0=fl[a+2], x1=fl[a+3],y1=fl[a+4],z1=fl[a+5], x2=fl[a+6],y2=fl[a+7],z2=fl[a+8];
        const nx=p.nrm[tI*3], ny=p.nrm[tI*3+1], nz=p.nrm[tI*3+2];
        let f=0.62+0.52*Math.max(0,nx*li[0]+ny*li[1]+nz*li[2]); if(f>1.14) f=1.14; // V22aw: jede Flaeche bekommt ihr gebackenes Licht von Nord-West
        const fr=c[0]*f, fg=c[1]*f, fb=c[2]*f;
        const e0=y0*14, q0=x0*14, e1=y1*14, q1=x1*14, e2=y2*14, q2=x2*14; // V22aw: 1 m im Betrachter sind 14 Welt-Einheiten, wie beim Panzer
        V.push(sq.x+e0*cr+q0*sr, gy+z0*14, sq.y+e0*sr-q0*cr, fr,fg,fb,1,
               sq.x+e1*cr+q1*sr, gy+z1*14, sq.y+e1*sr-q1*cr, fr,fg,fb,1,
               sq.x+e2*cr+q2*sr, gy+z2*14, sq.y+e2*sr-q2*cr, fr,fg,fb,1);
      }
    }
  }
  function flakMod22ax(){ // V22ax: die Betrachter-Zentimeter der Flak einmalig in Meter, Bauteil-Liste und Flachen-Normalen umsetzen
    if(FLAKB22ax) return FLAKB22ax;
    const parts={};
    for(const e of FLAK22ax){
      const nT=(e.length-2)/9;
      const fl=new Float64Array(e.length-2);
      for(let i=2;i<e.length;i++) fl[i-2]=e[i]/100;
      let mx=0,my=0,mz=0;
      for(let i=0;i<fl.length;i+=3){ mx+=fl[i]; my+=fl[i+1]; mz+=fl[i+2]; }
      mx/=nT*3; my/=nT*3; mz/=nT*3;
      const nrm=new Float64Array(nT*3);
      for(let tI=0;tI<nT;tI++){ // V22ax: jede Flaeche nach aussen ordnen und ihre Normale merken, das Licht kommt von Nord-West
        const a=tI*9;
        const ux=fl[a+3]-fl[a], uy=fl[a+4]-fl[a+1], uz=fl[a+5]-fl[a+2];
        const vx=fl[a+6]-fl[a], vy=fl[a+7]-fl[a+1], vz=fl[a+8]-fl[a+2];
        let nx=uy*vz-uz*vy, ny=uz*vx-ux*vz, nz=ux*vy-uy*vx;
        const sx=(fl[a]+fl[a+3]+fl[a+6])/3-mx, sy=(fl[a+1]+fl[a+4]+fl[a+7])/3-my, sz=(fl[a+2]+fl[a+5]+fl[a+8])/3-mz;
        if(nx*sx+ny*sy+nz*sz<0){ nx=-nx; ny=-ny; nz=-nz; }
        const l=Math.hypot(nx,ny,nz)||1;
        nrm[tI*3]=nx/l; nrm[tI*3+1]=ny/l; nrm[tI*3+2]=nz/l;
      }
      parts[e[0]]={ m:e[1], fl:fl, n:nT, nrm:nrm };
    }
    FLAKB22ax={parts:parts};
    return FLAKB22ax;
  }
  function flakB(V,b){ // V22ax: die Flak-Stellung im Spiel ist das MODELL AUS DEM 3D-BETRACHTER: Bettung, Sockel, geneigtes Rohr mit Muendungsbremse, Schild und Munitionskasten
    const M=flakMod22ax();
    const gy=hAt(b.x,b.y)-1;
    const farbe={s:[0.29,0.30,0.31], b:[0.72,0.58,0.24], h:[0.43,0.32,0.19]}; // V22ax: die Material-Farben des Betrachters: Stahl, Messing, Holz
    const li=[0.42,-0.29,0.80]; const ll=Math.hypot(li[0],li[1],li[2]); li[0]/=ll; li[1]/=ll; li[2]/=ll; // V22ax: das Licht kommt wie beim Panzer von Nord-West
    const cr=Math.cos(-Math.PI/2), sr=Math.sin(-Math.PI/2); // V22ax: das Rohr zeigt nach Norden zu den feindlichen Linien
    for(const k in M.parts){
      const p=M.parts[k], c=farbe[p.m]||farbe.s, fl=p.fl;
      for(let tI=0;tI<p.n;tI++){
        const a=tI*9;
        const x0=fl[a],y0=fl[a+1],z0=fl[a+2], x1=fl[a+3],y1=fl[a+4],z1=fl[a+5], x2=fl[a+6],y2=fl[a+7],z2=fl[a+8];
        const nx=p.nrm[tI*3], ny=p.nrm[tI*3+1], nz=p.nrm[tI*3+2];
        let f=0.62+0.52*Math.max(0,nx*li[0]+ny*li[1]+nz*li[2]); if(f>1.14) f=1.14; // V22ax: jede Flaeche bekommt ihr gebackenes Licht von Nord-West
        const fr=c[0]*f, fg=c[1]*f, fb=c[2]*f;
        const e0=y0*14, q0=x0*14, e1=y1*14, q1=x1*14, e2=y2*14, q2=x2*14; // V22ax: 1 m im Betrachter sind 14 Welt-Einheiten, wie beim Schwimmpanzer
        V.push(b.x+e0*cr+q0*sr, gy+z0*14, b.y+e0*sr-q0*cr, fr,fg,fb,1,
               b.x+e1*cr+q1*sr, gy+z1*14, b.y+e1*sr-q1*cr, fr,fg,fb,1,
               b.x+e2*cr+q2*sr, gy+z2*14, b.y+e2*sr-q2*cr, fr,fg,fb,1);
      }
    }
  }
  function artMod22ay(){ // V22ay: die Betrachter-Zentimeter der Haubitze mit Bedienung einmalig in Meter, Bauteil-Liste und Flachen-Normalen umsetzen
    if(ARTB22ay) return ARTB22ay;
    const parts={};
    for(const e of ART22ay){
      const nT=(e.length-2)/9;
      const fl=new Float64Array(e.length-2);
      for(let i=2;i<e.length;i++) fl[i-2]=e[i]/100;
      let mx=0,my=0,mz=0;
      for(let i=0;i<fl.length;i+=3){ mx+=fl[i]; my+=fl[i+1]; mz+=fl[i+2]; }
      mx/=nT*3; my/=nT*3; mz/=nT*3;
      const nrm=new Float64Array(nT*3);
      for(let tI=0;tI<nT;tI++){ // V22ay: jede Flaeche nach aussen ordnen und ihre Normale merken, das Licht kommt von Nord-West
        const a=tI*9;
        const ux=fl[a+3]-fl[a], uy=fl[a+4]-fl[a+1], uz=fl[a+5]-fl[a+2];
        const vx=fl[a+6]-fl[a], vy=fl[a+7]-fl[a+1], vz=fl[a+8]-fl[a+2];
        let nx=uy*vz-uz*vy, ny=uz*vx-ux*vz, nz=ux*vy-uy*vx;
        const sx=(fl[a]+fl[a+3]+fl[a+6])/3-mx, sy=(fl[a+1]+fl[a+4]+fl[a+7])/3-my, sz=(fl[a+2]+fl[a+5]+fl[a+8])/3-mz;
        if(nx*sx+ny*sy+nz*sz<0){ nx=-nx; ny=-ny; nz=-nz; }
        const l=Math.hypot(nx,ny,nz)||1;
        nrm[tI*3]=nx/l; nrm[tI*3+1]=ny/l; nrm[tI*3+2]=nz/l;
      }
      parts[e[0]]={ m:e[1], fl:fl, n:nT, nrm:nrm };
    }
    ARTB22ay={parts:parts};
    return ARTB22ay;
  }
  function artBody22ay(V,sq){ // V22ay: die Haubitze im Spiel ist das MODELL AUS DEM 3D-BETRACHTER, Stueck fuer Stueck uebernommen
    const M=artMod22ay();
    const cr=Math.cos(sq.face), sr=Math.sin(sq.face);
    const gy=meshH(sq.x,sq.y);
    const farbe={gummi:[0.118,0.118,0.102],stahl:[0.29,0.302,0.314],uk_olive_d:[0.298,0.337,0.22],gunmetal:[0.243,0.255,0.263],uk_olive:[0.373,0.42,0.259],messing:[0.604,0.482,0.18],stiefel:[0.227,0.18,0.133],uniform_d:[0.4,0.376,0.247],uniform:[0.486,0.439,0.325],torni:[0.353,0.271,0.188],haut:[0.788,0.639,0.494],fenster:[0.118,0.122,0.102],helm:[0.306,0.29,0.22],binokular:[0.137,0.141,0.122]};
    const li=[0.42,-0.29,0.80]; const ll=Math.hypot(li[0],li[1],li[2]); li[0]/=ll; li[1]/=ll; li[2]/=ll; // V22ay: das Licht kommt wie bei allen Koerpern von Nord-West
    for(const k in M.parts){
      const p=M.parts[k], c=farbe[p.m]||farbe.stahl, fl=p.fl;
      for(let tI=0;tI<p.n;tI++){
        const a=tI*9;
        const x0=fl[a],y0=fl[a+1],z0=fl[a+2], x1=fl[a+3],y1=fl[a+4],z1=fl[a+5], x2=fl[a+6],y2=fl[a+7],z2=fl[a+8];
        const nx=p.nrm[tI*3], ny=p.nrm[tI*3+1], nz=p.nrm[tI*3+2];
        let f=0.62+0.52*Math.max(0,nx*li[0]+ny*li[1]+nz*li[2]); if(f>1.14) f=1.14; // V22ay: jede Flaeche bekommt ihr gebackenes Licht von Nord-West
        const fr=c[0]*f, fg=c[1]*f, fb=c[2]*f;
        const e0=y0*14, q0=x0*14, e1=y1*14, q1=x1*14, e2=y2*14, q2=x2*14; // V22ay: 1 m im Betrachter sind 14 Welt-Einheiten, wie beim Schwimmpanzer
        V.push(sq.x+e0*cr+q0*sr, gy+z0*14, sq.y+e0*sr-q0*cr, fr,fg,fb,1,
               sq.x+e1*cr+q1*sr, gy+z1*14, sq.y+e1*sr-q1*cr, fr,fg,fb,1,
               sq.x+e2*cr+q2*sr, gy+z2*14, sq.y+e2*sr-q2*cr, fr,fg,fb,1);
      }
    }
  }

  function cmdMod22ay(){ // V22ay: die Betrachter-Zentimeter des Kommandanten einmalig in Meter, Bauteil-Liste und Flachen-Normalen umsetzen
    if(OFFZB22ay) return OFFZB22ay;
    const parts={};
    for(const e of OFFZ22ay){
      const nT=(e.length-2)/9;
      const fl=new Float64Array(e.length-2);
      for(let i=2;i<e.length;i++) fl[i-2]=e[i]/100;
      let mx=0,my=0,mz=0;
      for(let i=0;i<fl.length;i+=3){ mx+=fl[i]; my+=fl[i+1]; mz+=fl[i+2]; }
      mx/=nT*3; my/=nT*3; mz/=nT*3;
      const nrm=new Float64Array(nT*3);
      for(let tI=0;tI<nT;tI++){ // V22ay: jede Flaeche nach aussen ordnen und ihre Normale merken, das Licht kommt von Nord-West
        const a=tI*9;
        const ux=fl[a+3]-fl[a], uy=fl[a+4]-fl[a+1], uz=fl[a+5]-fl[a+2];
        const vx=fl[a+6]-fl[a], vy=fl[a+7]-fl[a+1], vz=fl[a+8]-fl[a+2];
        let nx=uy*vz-uz*vy, ny=uz*vx-ux*vz, nz=ux*vy-uy*vx;
        const sx=(fl[a]+fl[a+3]+fl[a+6])/3-mx, sy=(fl[a+1]+fl[a+4]+fl[a+7])/3-my, sz=(fl[a+2]+fl[a+5]+fl[a+8])/3-mz;
        if(nx*sx+ny*sy+nz*sz<0){ nx=-nx; ny=-ny; nz=-nz; }
        const l=Math.hypot(nx,ny,nz)||1;
        nrm[tI*3]=nx/l; nrm[tI*3+1]=ny/l; nrm[tI*3+2]=nz/l;
      }
      parts[e[0]]={ m:e[1], fl:fl, n:nT, nrm:nrm };
    }
    OFFZB22ay={parts:parts};
    return OFFZB22ay;
  }
  function cmdBody22ay(V,sq){ // V22ay: der Kommandant im Spiel ist das MODELL AUS DEM 3D-BETRACHTER, Stueck fuer Stueck uebernommen
    const M=cmdMod22ay();
    const cr=Math.cos(sq.face), sr=Math.sin(sq.face);
    const gy=meshH(sq.x,sq.y);
    const farbe={stiefel:[0.227,0.18,0.133],uniform_d:[0.4,0.376,0.247],uniform:[0.486,0.439,0.325],messing:[0.604,0.482,0.18],shirt:[0.851,0.804,0.659],haut:[0.788,0.639,0.494],fenster:[0.118,0.122,0.102],baret:[0.169,0.169,0.169],binokular:[0.137,0.141,0.122],stahl:[0.29,0.302,0.314]};
    const li=[0.42,-0.29,0.80]; const ll=Math.hypot(li[0],li[1],li[2]); li[0]/=ll; li[1]/=ll; li[2]/=ll; // V22ay: das Licht kommt wie bei allen Koerpern von Nord-West
    for(const k in M.parts){
      const p=M.parts[k], c=farbe[p.m]||farbe.stahl, fl=p.fl;
      for(let tI=0;tI<p.n;tI++){
        const a=tI*9;
        const x0=fl[a],y0=fl[a+1],z0=fl[a+2], x1=fl[a+3],y1=fl[a+4],z1=fl[a+5], x2=fl[a+6],y2=fl[a+7],z2=fl[a+8];
        const nx=p.nrm[tI*3], ny=p.nrm[tI*3+1], nz=p.nrm[tI*3+2];
        let f=0.62+0.52*Math.max(0,nx*li[0]+ny*li[1]+nz*li[2]); if(f>1.14) f=1.14; // V22ay: jede Flaeche bekommt ihr gebackenes Licht von Nord-West
        const fr=c[0]*f, fg=c[1]*f, fb=c[2]*f;
        const e0=y0*14, q0=x0*14, e1=y1*14, q1=x1*14, e2=y2*14, q2=x2*14; // V22ay: 1 m im Betrachter sind 14 Welt-Einheiten, wie beim Schwimmpanzer
        V.push(sq.x+e0*cr+q0*sr, gy+z0*14, sq.y+e0*sr-q0*cr, fr,fg,fb,1,
               sq.x+e1*cr+q1*sr, gy+z1*14, sq.y+e1*sr-q1*cr, fr,fg,fb,1,
               sq.x+e2*cr+q2*sr, gy+z2*14, sq.y+e2*sr-q2*cr, fr,fg,fb,1);
      }
    }
  }

  function hqMod22ay(){ // V22ay: die Betrachter-Zentimeter des Hauptquartiers einmalig in Meter, Bauteil-Liste und Flachen-Normalen umsetzen
    if(HQB22ay) return HQB22ay;
    const parts={};
    for(const e of HQ22ay){
      const nT=(e.length-2)/9;
      const fl=new Float64Array(e.length-2);
      for(let i=2;i<e.length;i++) fl[i-2]=e[i]/100;
      let mx=0,my=0,mz=0;
      for(let i=0;i<fl.length;i+=3){ mx+=fl[i]; my+=fl[i+1]; mz+=fl[i+2]; }
      mx/=nT*3; my/=nT*3; mz/=nT*3;
      const nrm=new Float64Array(nT*3);
      for(let tI=0;tI<nT;tI++){ // V22ay: jede Flaeche nach aussen ordnen und ihre Normale merken, das Licht kommt von Nord-West
        const a=tI*9;
        const ux=fl[a+3]-fl[a], uy=fl[a+4]-fl[a+1], uz=fl[a+5]-fl[a+2];
        const vx=fl[a+6]-fl[a], vy=fl[a+7]-fl[a+1], vz=fl[a+8]-fl[a+2];
        let nx=uy*vz-uz*vy, ny=uz*vx-ux*vz, nz=ux*vy-uy*vx;
        const sx=(fl[a]+fl[a+3]+fl[a+6])/3-mx, sy=(fl[a+1]+fl[a+4]+fl[a+7])/3-my, sz=(fl[a+2]+fl[a+5]+fl[a+8])/3-mz;
        if(nx*sx+ny*sy+nz*sz<0){ nx=-nx; ny=-ny; nz=-nz; }
        const l=Math.hypot(nx,ny,nz)||1;
        nrm[tI*3]=nx/l; nrm[tI*3+1]=ny/l; nrm[tI*3+2]=nz/l;
      }
      parts[e[0]]={ m:e[1], fl:fl, n:nT, nrm:nrm };
    }
    HQB22ay={parts:parts};
    return HQB22ay;
  }
  function hqB22ay(V,t){ // V22ay: das Hauptquartier im Spiel ist das MODELL AUS DEM 3D-BETRACHTER: Putzhaus mit Fensterreihen und Dach, Schornstein, Funkmast mit Querstreben, Fahnenmast mit Fahne und zwei Fassern am Giebel
    const M=hqMod22ay();
    const x=t.x*TILE+16, z=t.y*TILE+16;
    const gy=hAt(x,z)-1;
    const feind=(t.owner==='e'); // V22ay: das gegnerische Fuehrungshauptquartier traegt Schwarz-Weiss-Rot statt Blau an der Fahne
    const farbe={holz_d:[0.341,0.251,0.165],putz:[0.78,0.71,0.557],holz:[0.431,0.322,0.188],fenster:[0.118,0.122,0.102],dach:[0.306,0.29,0.259],ziegel:[0.478,0.29,0.227],stahl:[0.29,0.302,0.314],fass:[0.306,0.353,0.22],messing:[0.604,0.482,0.18],blau:[0.18,0.29,0.42],weiss:[0.91,0.902,0.878],rot:[0.541,0.165,0.141],blau:(feind?[0.14,0.14,0.14]:[0.18,0.29,0.42])};
    const li=[0.42,-0.29,0.80]; const ll=Math.hypot(li[0],li[1],li[2]); li[0]/=ll; li[1]/=ll; li[2]/=ll; // V22ay: das Licht kommt wie bei allen Koerpern von Nord-West
    const cr=1, sr=0; // V22ay: das Haus bleibt fest ausgerichtet, die Fenster zeigen nach Sueden zur Front
    for(const k in M.parts){
      const p=M.parts[k], c=farbe[p.m]||farbe.stahl, fl=p.fl;
      for(let tI=0;tI<p.n;tI++){
        const a=tI*9;
        const x0=fl[a],y0=fl[a+1],z0=fl[a+2], x1=fl[a+3],y1=fl[a+4],z1=fl[a+5], x2=fl[a+6],y2=fl[a+7],z2=fl[a+8];
        const nx=p.nrm[tI*3], ny=p.nrm[tI*3+1], nz=p.nrm[tI*3+2];
        let f=0.62+0.52*Math.max(0,nx*li[0]+ny*li[1]+nz*li[2]); if(f>1.14) f=1.14; // V22ay: jede Flaeche bekommt ihr gebackenes Licht von Nord-West
        const fr=c[0]*f, fg=c[1]*f, fb=c[2]*f;
        const e0=y0*14, q0=x0*14, e1=y1*14, q1=x1*14, e2=y2*14, q2=x2*14; // V22ay: 1 m im Betrachter sind 14 Welt-Einheiten, wie beim Schwimmpanzer
        V.push(x+e0*cr+q0*sr, gy+z0*14, z+e0*sr-q0*cr, fr,fg,fb,1,
               x+e1*cr+q1*sr, gy+z1*14, z+e1*sr-q1*cr, fr,fg,fb,1,
               x+e2*cr+q2*sr, gy+z2*14, z+e2*sr-q2*cr, fr,fg,fb,1);
      }
    }
  }
  // ==== V22ba: GEBAEUDE ALS BETRACHTER-MODELLE ====
  const FARB22ba={holz:[0.431,0.322,0.188],holz_d:[0.341,0.251,0.165],putz:[0.78,0.71,0.557],dach:[0.306,0.29,0.259],sand2:[0.588,0.502,0.353],stahl:[0.29,0.302,0.314],gunmetal:[0.243,0.255,0.263],gummi:[0.118,0.118,0.102],fenster:[0.118,0.122,0.102],fass:[0.306,0.353,0.22],ziegel:[0.478,0.29,0.227],messing:[0.604,0.482,0.18],oliv:[0.30,0.32,0.20],blech:[0.43,0.44,0.41],teer:[0.19,0.19,0.20],beton:[0.52,0.50,0.47],beton_d:[0.42,0.41,0.39],blau:[0.29,0.42,0.55],rost:[0.44,0.27,0.13]}; // V22ba: die Material-Farben der Gebaeude wie im 3D-Betrachter // V22bb: dazugekommen sind Oliv, Wellblech, Teer, Beton, Blau und Rost fuer die Basis-Gebaeude nach Company-of-Heroes-Vorbild
  function bldgTeile22ba(key){ // V22ba: die Bau-Helfer des 3D-Betrachters setzen jedes Gebaeude zur Laufzeit aus einfachen Koerpern zusammen, eine Einheit ist ein Meter
    function quader(m,x0,x1,y0,y1,z0,z1){ return {m:m,t:[
      [[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]],[[x0,y0,z0],[x1,y1,z0],[x1,y0,z0]],
      [[x0,y0,z1],[x1,y1,z1],[x0,y1,z1]],[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1]],
      [[x0,y0,z0],[x1,y0,z0],[x1,y0,z1]],[[x0,y0,z0],[x1,y0,z1],[x0,y0,z1]],
      [[x0,y1,z0],[x0,y1,z1],[x1,y1,z1]],[[x0,y1,z0],[x1,y1,z1],[x1,y1,z0]],
      [[x0,y0,z0],[x0,y0,z1],[x0,y1,z1]],[[x0,y0,z0],[x0,y1,z1],[x0,y1,z0]],
      [[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]],[[x1,y0,z0],[x1,y1,z1],[x1,y0,z1]]]}; }
    function giebelD(m,x,pA,pB,pC,dirx){ let t=[[x,pA[0],pA[1]],[x,pB[0],pB[1]],[x,pC[0],pC[1]]];
      const cr=(pB[0]-pA[0])*(pC[1]-pA[1])-(pB[1]-pA[1])*(pC[0]-pA[0]);
      if(cr*dirx<0){ t=[t[0],t[2],t[1]]; } return {m:m,t:[t]}; }
    function rahmenFuer(T){ // V22ba: um jede Scheibe einen Holz-Rand, fuenf Zentimeter breiter und vor der Scheibe eingefuegt
      for(let i=0;i<T.length;i++){ const p=T[i]; if(p.m!=='fenster') continue;
        const bb=[1e9,-1e9,1e9,-1e9,1e9,-1e9];
        p.t.forEach(function(tri){ tri.forEach(function(v){ for(let a=0;a<3;a++){ if(v[a]<bb[a*2])bb[a*2]=v[a]; if(v[a]>bb[a*2+1])bb[a*2+1]=v[a]; } }); });
        let n=0; if(bb[3]-bb[2]<bb[1]-bb[0]&&bb[3]-bb[2]<bb[5]-bb[4]){ n=1; } else if(bb[5]-bb[4]<bb[1]-bb[0]){ n=2; }
        const q=[bb[0],bb[1],bb[2],bb[3],bb[4],bb[5]];
        q[n*2]-=0.02; q[n*2+1]-=0.015;
        for(let s=0;s<3;s++){ if(s!==n){ q[s*2]-=0.05; q[s*2+1]+=0.05; } }
        T.splice(i,0,{m:'holz_d',t:[
          [[q[0],q[2],q[4]],[q[0],q[3],q[4]],[q[1],q[3],q[4]]],[[q[0],q[2],q[4]],[q[1],q[3],q[4]],[q[1],q[2],q[4]]],
          [[q[0],q[2],q[5]],[q[1],q[3],q[5]],[q[0],q[3],q[5]]],[[q[0],q[2],q[5]],[q[1],q[2],q[5]],[q[1],q[3],q[5]]],
          [[q[0],q[2],q[4]],[q[1],q[2],q[4]],[q[1],q[2],q[5]]],[[q[0],q[2],q[4]],[q[1],q[2],q[5]],[q[0],q[2],q[5]]],
          [[q[0],q[3],q[4]],[q[0],q[3],q[5]],[q[1],q[3],q[5]]],[[q[0],q[3],q[5]],[q[1],q[3],q[5]],[q[1],q[3],q[4]]],
          [[q[0],q[2],q[4]],[q[0],q[2],q[5]],[q[0],q[3],q[5]]],[[q[0],q[2],q[4]],[q[0],q[3],q[5]],[q[0],q[3],q[4]]],
          [[q[1],q[2],q[4]],[q[1],q[3],q[4]],[q[1],q[3],q[5]]],[[q[1],q[2],q[4]],[q[1],q[3],q[5]],[q[1],q[2],q[5]]]]});
        i++;
      } }
    function prisma(m,x0,x1,P){ // V22ba: geschlossener Dach-Keil entlang x, alle Windungen nach aussen
      let my=0,mz=0; P.forEach(function(p){ my+=p[0]; mz+=p[1]; }); my/=P.length; mz/=P.length;
      function nrm(t){ const e1=[t[1][0]-t[0][0],t[1][1]-t[0][1],t[1][2]-t[0][2]], e2=[t[2][0]-t[0][0],t[2][1]-t[0][1],t[2][2]-t[0][2]];
        return [e1[1]*e2[2]-e1[2]*e2[1],e1[2]*e2[0]-e1[0]*e2[2],e1[0]*e2[1]-e1[1]*e2[0]]; }
      const tt=[];
      for(let i=0;i<P.length;i++){ const a=P[i],b=P[(i+1)%P.length];
        let q1=[[x0,a[0],a[1]],[x0,b[0],b[1]],[x1,b[0],b[1]]]; const n1=nrm(q1);
        const zx=(a[0]+b[0])/2-my, zz=(a[1]+b[1])/2-mz;
        const flip=(n1[1]*zx+n1[2]*zz)<0;
        if(flip){ q1=[q1[0],q1[2],q1[1]]; } tt.push(q1);
        let q2=[[x0,a[0],a[1]],[x1,b[0],b[1]],[x1,a[0],a[1]]]; if(flip){ q2=[q2[0],q2[2],q2[1]]; } tt.push(q2);
      }
      [x0,x1].forEach(function(X,seite){ for(let k=1;k<P.length-1;k++){ let t=[[X,P[0][0],P[0][1]],[X,P[k][0],P[k][1]],[X,P[k+1][0],P[k+1][1]]];
        const n2=nrm(t); if((seite===0&&n2[0]>0)||(seite===1&&n2[0]<0)){ t=[t[0],t[2],t[1]]; } tt.push(t); } });
      return {m:m,t:tt}; }
    function zyl(m,cx,cy,z0,z1,r,deckel){ // V22ba: Achteck-Rohr senkrecht fuer Faesser und Säcke, deckel schliesst oben und unten
      const E=[],tt=[];
      for(let k=0;k<8;k++){ const th=45*k*Math.PI/180; E.push([cx+r*Math.cos(th),cy+r*Math.sin(th)]); }
      for(let i=0;i<8;i++){ const a=E[i],e=E[(i+1)%8];
        tt.push([[a[0],a[1],z0],[e[0],e[1],z0],[e[0],e[1],z1]]); tt.push([[a[0],a[1],z0],[e[0],e[1],z1],[a[0],a[1],z1]]); }
      if(deckel){ for(let j=0;j<8;j++){ const a2=E[j],e2=E[(j+1)%8];
        tt.push([[cx,cy,z1],[a2[0],a2[1],z1],[e2[0],e2[1],z1]]); tt.push([[cx,cy,z0],[e2[0],e2[1],z0],[a2[0],a2[1],z0]]); } }
      return {m:m,t:tt}; }
    function kuppel(m,cx,cy,z0,r){ // V22ba: Halbkugel in drei Ringen plus Polpunkt
      const RINGE=[40,70,90],P=[],tt=[];
      for(let ri=0;ri<RINGE.length;ri++){ const th=RINGE[ri]*Math.PI/180,row=[];
        for(let k=0;k<8;k++){ const ph=45*k*Math.PI/180; row.push([cx+r*Math.sin(th)*Math.cos(ph),cy+r*Math.sin(th)*Math.sin(ph),z0+r*Math.cos(th)]); }
        P.push(row); }
      const pol=[cx,cy,z0+r];
      for(let j=0;j<8;j++){ tt.push([pol,P[0][j],P[0][(j+1)%8]]); }
      for(let i=0;i<2;i++){ for(let j2=0;j2<8;j2++){ const A=P[i],B=P[i+1],jn=(j2+1)%8;
        tt.push([A[j2],B[j2],A[jn]]); tt.push([A[jn],B[j2],B[jn]]); } }
      return {m:m,t:tt}; }
    function stirn22bb(m,X,P,plus){ // V22bb: eine runde Stirnwand als Dreieck-Faecher, die Windung zeigt nach aussen
      const T=[];
      for(let i=0;i<P.length-2;i++){ let t=[[X,P[0][0],P[0][1]],[X,P[i+1][0],P[i+1][1]],[X,P[i+2][0],P[i+2][1]]];
        const nx=(t[1][1]-t[0][1])*(t[2][2]-t[0][2])-(t[1][2]-t[0][2])*(t[2][1]-t[0][1]);
        if(plus? nx<0 : nx>0){ t=[t[0],t[2],t[1]]; } T.push(t); }
      return {m:m,t:T}; }
    const D=[];
    if(key==='depot'){ // V22ba: das Nachschubhaus ist das Holzlager des Betrachters: Waende, Keil-Dach, Scheiben mit Rand, Faesser und Kisten // V22bb: das Nachschubhaus wird zum Panzer-Depot nach dem Vorbild der Company-of-Heroes-Basis: Wellblech-Halle mit breitem Rolltor, Attika-Dach mit Buehne und Antenne, Leiter, Fass-Reihe, Munitions-Kisten, Plane und Sandsaecke
      D.push(quader('oliv',-2.4,2.4,-1.35,0.95,0.18,1.5)); // V22bb: die Halle in Oliv
      D.push(quader('oliv',-2.5,2.5,-1.45,1.05,0.18,0.42)); // V22bb: der Sockel tritt vor
      D.push(quader('teer',-2.5,2.5,-1.45,1.05,1.5,1.62)); // V22bb: die Teer-Dachplatte
      D.push(quader('oliv',-2.5,2.5,0.87,1.05,1.62,1.72)); // V22bb: die Attika an der Front
      D.push(quader('oliv',-2.5,2.5,-1.45,-1.25,1.62,1.72)); // V22bb: die Attika hinten
      D.push(quader('oliv',2.3,2.5,-1.45,1.05,1.62,1.72)); // V22bb: die Attika Ost
      D.push(quader('oliv',-2.5,-2.3,-1.45,1.05,1.62,1.72)); // V22bb: die Attika West
      D.push(quader('gunmetal',-1.62,1.62,0.95,1.05,1.72,1.86)); // V22bb: der Sturz ueber dem Rolltor
      D.push(quader('gunmetal',-1.62,-1.44,0.95,1.05,0.18,1.72)); // V22bb: die Tor-Fuehrung links
      D.push(quader('gunmetal',1.44,1.62,0.95,1.05,0.18,1.72)); // V22bb: die Tor-Fuehrung rechts
      D.push(quader('gunmetal',-1.62,1.62,0.95,1.05,0.18,0.3)); // V22bb: die Tor-Schwelle
      D.push(quader('fenster',-1.35,1.35,0.55,0.93,0.24,1.6)); // V22bb: hinter dem Tor liegt die dunkle Halle
      D.push(quader('oliv',-1.4,0.2,0.95,1.08,0.3,1.6)); // V22bb: das halb aufgeschobene Torblatt
      D.push(quader('holz_d',1.7,2.2,0.95,1.05,0.18,1.05)); // V22bb: die Klapptuer neben dem Tor
      D.push(quader('fenster',1.78,2.12,0.99,1.03,0.3,0.92)); // V22bb: der dunkle Tuer-Spalt
      D.push(quader('gunmetal',-1.4,-0.35,0.99,1.05,0.82,0.9)); // V22bc: die Quersprossen im Rolltor-Blatt
      D.push(quader('gunmetal',-1.4,-0.35,0.99,1.05,1.34,1.42));
      D.push(quader('oliv',-2.15,-1.8,0.95,1.01,0.3,1.45)); // V22bc: zwei Wellblech-Rippen an der freien Front
      D.push(quader('oliv',1.62,1.97,0.95,1.01,0.3,1.45));
      D.push(quader('gummi',1.6,2.3,1.05,1.2,1.05,1.16)); // V22bc: die kleine Plane ueber der Klapptuer
      [-1.1,-0.55,0,0.55].forEach(function(zr){ D.push(quader('oliv',2.4,2.52,zr-0.09,zr+0.09,0.3,1.45)); }); // V22bb: die Wellblech-Rippen Ost
      [-1.1,-0.55,0,0.55].forEach(function(zr){ D.push(quader('oliv',-2.52,-2.4,zr-0.09,zr+0.09,0.3,1.45)); }); // V22bb: die Wellblech-Rippen West
      D.push(quader('blech',-0.55,0.55,-0.4,0.3,1.62,2.05)); // V22bb: die Dach-Buehne mit Lueftungskasten
      D.push(quader('gunmetal',-0.1,0.1,-0.05,0.05,2.05,2.6)); // V22bb: das Abluft-Rohr auf der Buehne
      D.push(zyl('rost',2.0,-0.8,1.72,2.75,0.035,false)); // V22bb: die Funk-Antenne am Dach-Rand
      D.push(quader('rost',1.93,2.07,-0.87,-0.73,2.2,2.24)); // V22bb: ihre Quer-Strebe
      D.push(quader('holz_d',2.42,2.48,0.2,0.24,0.2,1.5)); // V22bb: die Leiter, erst die Holme
      D.push(quader('holz_d',2.42,2.48,0.52,0.56,0.2,1.5));
      [0.35,0.65,0.95,1.25].forEach(function(yr){ D.push(quader('holz',2.4,2.5,0.24,0.52,yr-0.03,yr+0.03)); }); // V22bb: dann die vier Sprossen
      D.push(zyl('fass',-1.7,-1.9,0.18,0.78,0.28,true)); // V22bb: drei Oel-Faesser in der Reihe
      D.push(zyl('fass',-1.7,-1.25,0.18,0.78,0.28,true));
      D.push(zyl('fass',-1.7,-0.6,0.18,0.78,0.28,true));
      D.push(zyl('rost',-1.05,-1.9,0.18,0.78,0.28,true)); // V22bb: ein Rost-Fass dahinter
      D.push(quader('holz_d',-2.4,-1.9,-1.6,-1.0,0.18,0.62)); // V22bb: Munitions-Kisten hinten
      D.push(quader('holz_d',-2.4,-2.1,-1.6,-1.3,0.62,1.0)); // V22bb: ein zweiter Kisten-Stapel oben drauf
      D.push(quader('gummi',0.6,1.5,-1.9,-1.3,0.18,0.55)); // V22bb: die Plane ueber dem Ersatzteil-Stapel
      D.push(quader('holz',0.75,1.35,-1.75,-1.45,0.18,0.55)); // V22bb: der Ersatzteil-Stapel drunter
      D.push(zyl('sand2',-2.0,1.25,0.18,0.5,0.24,true)); // V22bb: Sandsaecke an der Tor-Ecke
      D.push(zyl('sand2',-1.3,1.4,0.18,0.5,0.24,true));
      D.push(zyl('sand2',1.95,1.3,0.18,0.5,0.24,true));
      D.push(zyl('sand2',2.5,0.6,0.18,0.5,0.24,true));
    } else if(key==='kaserne'){ // V22ba: die Kaserne ist der lange Putzbau des Betrachters: Ziegel-Keil, Giebel, Tuer, viele Scheiben, Kamin
      const NHP=[]; for(let a=180;a>=0;a-=18){ const w=a*Math.PI/180; NHP.push([1.28*Math.cos(w),0.18+1.5*Math.sin(w)]); }
      D.push(prisma('blech',-2.55,2.55,NHP)); // V22bb: das Halbrohr-Dach in elf Facetten, jede Facette faengt das Licht anders, das liest sich wie Wellblech
      const NHQ=NHP.map(function(p){ return [p[0]*0.965,0.18+(p[1]-0.18)*0.965]; });
      D.push(stirn22bb('ziegel',2.5,NHQ,true)); // V22bb: die Ziegel-Stirnwand Ost
      D.push(stirn22bb('ziegel',-2.5,NHQ,false)); // V22bb: die Ziegel-Stirnwand West
      const NHR=NHP.map(function(p){ return [p[0]*1.04,0.18+(p[1]-0.18)*1.04]; });
      D.push(prisma('blech',2.14,2.22,NHR)); // V22bb: die Wellblech-Ringe halten das Dach
      D.push(prisma('blech',-2.22,-2.14,NHR));
      D.push(quader('holz_d',-0.38,0.38,0.95,1.18,0.18,1.35)); // V22bb: der Tuer-Rahmen in der Sued-Flanke
      D.push(quader('fenster',-0.3,0.3,0.99,1.12,0.26,1.28)); // V22bb: das dunkle Tuer-Blatt
      D.push(quader('holz',-0.45,0.45,1.18,1.32,0.18,0.26)); // V22bb: die Tuer-Stufe
      D.push(quader('holz_d',-0.5,0.5,1.16,1.3,1.4,1.5)); // V22bc: das Vordach ueber der Baracken-Tuer
      D.push(quader('holz',-0.5,0.5,1.32,1.44,0.18,0.24)); // V22bc: der Laufweg aus Bohlen vor der Tuer
      D.push(quader('holz',-0.3,0.3,1.44,1.56,0.18,0.24));
      D.push(zyl('gunmetal',-1.3,-0.7,1.6,2.35,0.07,true)); // V22bc: der zweite Ofen zieht durch sein eigenes Rohr
      D.push(quader('fenster',-1.5,-0.9,1.05,1.2,0.62,1.18)); // V22bb: die vier Fenster der Sued-Flanke
      D.push(quader('fenster',0.9,1.5,1.05,1.2,0.62,1.18));
      D.push(quader('fenster',-1.5,-0.9,-1.2,-1.05,0.62,1.18)); // V22bb: und der Nord-Flanke
      D.push(quader('fenster',0.9,1.5,-1.2,-1.05,0.62,1.18));
      rahmenFuer(D);
      D.push(zyl('gunmetal',1.8,0.45,1.6,2.6,0.09,true)); // V22bb: der Schornstein auf dem Dach
      D.push(quader('rost',1.66,1.94,0.31,0.59,2.6,2.68)); // V22bb: mit Rost-Kappe
      D.push(zyl('sand2',-0.85,1.45,0.18,0.5,0.24,true)); // V22bb: der Sandsack-Bogen vor der Tuer
      D.push(zyl('sand2',0,1.55,0.18,0.5,0.24,true));
      D.push(zyl('sand2',0.85,1.45,0.18,0.5,0.24,true));
      D.push(quader('holz_d',2.6,2.85,-0.5,0.2,0.18,0.66)); // V22bb: Kisten am Ost-Ende
      D.push(quader('holz_d',2.62,2.82,0.3,0.7,0.18,0.5));
      D.push(zyl('fass',-2.75,-1.3,0.18,0.78,0.26,true)); // V22bb: ein Fass am West-Ende
    } else if(key==='werk'){ // V22ba: die Werkstatt ist die Halle des Betrachters: Flachdach, Tor, Oberlicht, Anbau, Faesser
      D.push(quader('oliv',-1.9,1.9,-1.1,0.72,0.18,2.5)); // V22bb: der zweigeschossige Block in Oliv
      D.push(quader('oliv',-2,2,-1.2,0.82,0.18,0.4)); // V22bb: der Sockel
      D.push(quader('teer',-2,2,-1.2,0.82,2.5,2.62)); // V22bb: die Teer-Dachplatte
      D.push(quader('oliv',-2,2,0.64,0.82,2.62,2.72)); // V22bb: die Attika an der Front
      D.push(quader('oliv',-2,2,-1.2,-1.02,2.62,2.72)); // V22bb: die Attika hinten
      D.push(quader('oliv',1.8,2,-1.2,0.82,2.62,2.72)); // V22bb: die Attika Ost
      D.push(quader('oliv',-2,-1.8,-1.2,0.82,2.62,2.72)); // V22bb: die Attika West
      D.push(quader('blau',-2,2,0.6,0.66,2.3,2.4)); // V22bb: die blaue Zier-Leiste unterm Dach wie die Fenster-Rahmen der Company-of-Heroes-Gebaeude
      D.push(quader('holz_d',-0.4,0.4,0.72,0.82,0.18,1.3)); // V22bb: der Tuer-Rahmen
      D.push(quader('holz',-0.33,0.33,0.74,0.8,0.24,1.24)); // V22bb: das Tuer-Blatt
      D.push(quader('fenster',-1.55,-0.85,0.68,0.8,0.5,1.15)); // V22bb: die zwei grossen Fenster unten
      D.push(quader('fenster',0.85,1.55,0.68,0.8,0.5,1.15));
      D.push(quader('fenster',-1.55,-0.85,0.68,0.8,1.55,2.2)); // V22bb: die zwei Fenster oben
      D.push(quader('fenster',0.85,1.55,0.68,0.8,1.55,2.2));
      rahmenFuer(D);
      D.push(quader('blau',-0.5,0.5,0.72,0.82,1.28,1.36)); // V22bc: der blaue Tuer-Sturz passend zur Zier-Leiste
      [-1.55,-0.85,0.85,1.55].forEach(function(xr){ D.push(quader('oliv',xr-0.09,xr+0.09,0.82,0.9,1.32,2.28)); }); // V22bc: vier Wellblech-Rippen zwischen den Fenstern oben
      D.push(quader('holz_d',0.2,0.7,-0.9,-0.4,2.62,2.82)); // V22bc: zwei Kisten auf dem Dach
      D.push(quader('holz_d',0.3,0.6,-0.3,0.0,2.82,2.98));
      D.push(zyl('gunmetal',1.4,-0.6,2.72,3.4,0.035,false)); // V22bb: die Funk-Antenne auf dem Dach
      D.push(quader('gunmetal',1.3,1.5,-0.6,-0.44,3.1,3.14)); // V22bb: ihre Quer-Strebe
      D.push(quader('blech',-1.1,-0.3,-0.85,-0.35,2.62,2.95)); // V22bb: der Luefter-Kasten auf dem Dach
      D.push(zyl('rost',0.5,0.3,2.72,3.1,0.05,true)); // V22bb: sein Abluft-Rohr
      D.push(quader('holz',1.95,2.45,0.1,0.75,0.18,1.05)); // V22bb: der Palletten-Anbau
      D.push(quader('dach',1.85,2.55,0,0.85,1.05,1.17)); // V22bb: sein Schlepp-Dach
      D.push(quader('holz_d',2,2.35,0.2,0.55,0.18,0.4)); // V22bb: gestapelte Paletten
      D.push(quader('holz_d',2.05,2.3,0.28,0.48,0.4,0.62));
      D.push(zyl('fass',-1.6,-1.5,0.18,0.78,0.3,true)); // V22bb: zwei Faesser hinter dem Haus
      D.push(zyl('rost',-1.6,-0.95,0.18,0.78,0.3,true));
      D.push(zyl('sand2',1,1,0.18,0.5,0.24,true)); // V22bb: Sandsaecke an der Ecke
      D.push(zyl('sand2',0.35,1.15,0.18,0.5,0.24,true));
    } else if(key==='bunker'){ // V22ba: der Bunker des Betrachters: Stahl-Kasten mit Kuppel, Scharte mit Rohr, Eingang, vier Säcke davor
      D.push(quader('beton',-1.3,1.3,-1.3,0.8,0.18,1.9)); // V22bb: der Beton-Kasten der deutschen Basis
      D.push(quader('beton',-1.42,1.42,-1.42,0.92,0.18,0.6)); // V22bb: der vortretende Sockel
      D.push(quader('beton',-1.38,1.38,-1.38,0.9,1.9,2.08)); // V22bb: die Dachplatte
      D.push(quader('beton_d',-1.46,1.46,-1.46,0.98,2.08,2.18)); // V22bb: der abgesetzte Dachrand
      D.push(quader('fenster',-0.26,0.26,0.72,0.84,1.25,1.6)); // V22bb: die Scharte bleibt genau am alten Fleck, damit das MG der Karte weiterhin in ihr steckt
      D.push(quader('stahl',-0.34,0.34,0.7,0.88,1.18,1.68)); // V22bb: der Scharten-Klotz
      D.push(quader('gunmetal',-0.05,0.05,0.88,1.55,1.32,1.52)); // V22bb: das MG-Rohr in der Scharte
      D.push(quader('holz_d',-0.42,0.42,-1.32,-1.24,0.4,1.55)); // V22bb: der Tuer-Rahmen hinten
      D.push(quader('fenster',-0.34,0.34,-1.32,-1.22,0.48,1.48)); // V22bb: die dunkle Tuer hinten
      D.push(quader('beton',-0.55,0.55,-1.62,-1.3,0.18,0.4)); // V22bb: die Treppe zur Tuer
      D.push(quader('beton',-0.55,0.55,-1.46,-1.3,0.4,0.62)); // V22bb: ihre zweite Stufe
      D.push(zyl('gunmetal',0.95,-0.75,2.18,2.85,0.035,false)); // V22bb: die Antenne auf dem Dach
      D.push(quader('gunmetal',0.85,1.05,-0.75,-0.55,2.5,2.54)); // V22bb: ihre Quer-Strebe
      D.push(zyl('rost',-0.7,0.55,2.18,2.55,0.05,true)); // V22bb: ein Abzug-Rohr
      D.push(quader('beton_d',-1.1,-0.75,-1.5,-1.05,0.18,0.5)); // V22bb: Truemmer-Bloecke neben der Treppe
      D.push(quader('beton_d',-0.95,-0.7,-1.55,-1.3,0.18,0.34));
      D.push(zyl('gunmetal',-1.42,-1.42,2.18,2.42,0.05,true)); // V22bc: das Abfluss-Rohr an der Nord-Kante
      D.push(zyl('gunmetal',1.42,1.42,2.18,2.42,0.05,true)); // V22bc: und an der Sued-Kante
      D.push(quader('beton_d',1.0,1.28,-1.55,-1.28,0.18,0.4)); // V22bc: ein dritter Truemmer-Block neben der Treppe
      D.push(zyl('sand2',-0.95,1.15,0.18,0.5,0.24,true)); // V22bb: der Sandsack-Wall davor
      D.push(zyl('sand2',-0.32,1.3,0.18,0.5,0.24,true));
      D.push(zyl('sand2',0.32,1.3,0.18,0.5,0.24,true));
      D.push(zyl('sand2',0.95,1.15,0.18,0.5,0.24,true));
      D.push(zyl('sand2',-1.5,0.4,0.18,0.5,0.24,true)); // V22bb: die Ecken hinten auch
      D.push(zyl('sand2',1.5,0.4,0.18,0.5,0.24,true));
    } else if(key==='turm'){ // V22ba: der Wachturm des Betrachters: vier Beine, Streben, Plattform, Geländer, Spitze, Steigeisen
      [[0.8,0.8],[-0.8,0.8],[0.8,-0.8],[-0.8,-0.8]].forEach(function(E){
        D.push(quader('holz',E[0]-0.09,E[0]+0.09,E[1]-0.09,E[1]+0.09,0.18,4.1));
      });
      [1.3,2.7].forEach(function(Z){
        D.push(quader('holz_d',-0.86,0.86,0.68,0.82,Z,Z+0.12));
        D.push(quader('holz_d',-0.86,0.86,-0.82,-0.68,Z,Z+0.12));
        D.push(quader('holz_d',0.68,0.82,-0.86,0.86,Z,Z+0.12));
        D.push(quader('holz_d',-0.82,-0.68,-0.86,0.86,Z,Z+0.12));
      });
      D.push(quader('holz_d',-1.15,1.15,-1.15,1.15,4.1,4.28)); // V22bb: die Plattform bleibt auf Hoehe 4.1, damit die Wache der Karte weiterhin oben drauf steht
      D.push(quader('blech',-1.1,1.1,0.98,1.1,4.28,4.85)); // V22bb: die Wellblech-Bruestung Sued, nur halbhoch, die Wache bleibt frei sichtbar
      D.push(quader('blech',-1.1,1.1,-1.1,-0.98,4.28,4.85)); // V22bb: die Bruestung Nord
      D.push(quader('blech',0.98,1.1,-0.98,0.98,4.28,4.85)); // V22bb: die Bruestung Ost
      D.push(quader('blech',-1.1,-0.98,-0.98,0.98,4.28,4.85)); // V22bb: die Bruestung West
      D.push(quader('fenster',-0.55,0.55,1.1,1.12,4.4,4.72)); // V22bb: der Sehschlitz Sued
      D.push(quader('fenster',-0.55,0.55,-1.12,-1.1,4.4,4.72)); // V22bb: der Sehschlitz Nord
      D.push(quader('fenster',1.1,1.12,-0.55,0.55,4.4,4.72)); // V22bb: der Sehschlitz Ost
      D.push(quader('fenster',-1.12,-1.1,-0.55,0.55,4.4,4.72)); // V22bb: der Sehschlitz West
      [[1.05,1.05],[-1.05,1.05],[1.05,-1.05],[-1.05,-1.05]].forEach(function(E){
        D.push(quader('holz',E[0]-0.05,E[0]+0.05,E[1]-0.05,E[1]+0.05,4.85,6.2)); // V22bb: die vier Dach-Stiele
      });
      [5.55,5.15].forEach(function(Z){
        D.push(quader('holz',-1.08,1.08,0.99,1.13,Z,Z+0.1));
        D.push(quader('holz',-1.08,1.08,-1.13,-0.99,Z,Z+0.1));
        D.push(quader('holz',0.99,1.13,-1.08,1.08,Z,Z+0.1));
        D.push(quader('holz',-1.13,-0.99,-1.08,1.08,Z,Z+0.1));
      });
      D.push(quader('stahl',-0.05,0.05,0.85,1.05,4.85,5.15)); // V22bb: das Scheinwerfer-Gehaeuse auf der Plattform
      D.push(quader('gunmetal',-0.16,0.16,0.9,1.14,4.92,5.12));
      D.push(quader('gunmetal',-0.03,0.03,1.14,1.62,4.96,5.08));
      D.push(quader('gunmetal',-1.1,-0.86,0.86,1.1,6.2,6.42)); // V22bc: die Signallampe auf dem Kanzel-Dach
      D.push(quader('fenster',-1.04,-0.92,0.9,1.06,6.42,6.46)); // V22bc: ihre dunkle Linse
      D.push(zyl('gunmetal',-1.05,-1.05,6.2,6.95,0.03,false)); // V22bb: die Funk-Antenne ueber dem Dach
      D.push(quader('gunmetal',-1.14,-0.96,-1.14,-0.96,6.6,6.64)); // V22bb: ihre Quer-Strebe
      [[1.5,0.2],[0.6,1],[-0.6,1],[-1.5,0.2],[-0.6,-1],[0.6,-1]].forEach(function(E){ D.push(zyl('sand2',E[0],E[1],0.18,0.55,0.26,true)); }); // V22bb: der Sandsack-Ring am Fuss
      const RT=6.2, RS=1.32, RP=7.1;
      D.push({m:'dach',t:[
        [[-RS,RS,RT],[0,0,RP],[RS,RS,RT]],
        [[-RS,-RS,RT],[RS,-RS,RT],[0,0,RP]],
        [[RS,RS,RT],[0,0,RP],[RS,-RS,RT]],
        [[-RS,-RS,RT],[0,0,RP],[-RS,RS,RT]]
      ]});
      D.push(quader('holz_d',1.15,1.23,0.25,0.33,0.18,4.1));
      D.push(quader('holz_d',1.15,1.23,-0.08,0.0,0.18,4.1));
      [0.6,1.2,1.8,2.4,3.0,3.6].forEach(function(z){
        D.push(quader('holz',1.13,1.25,-0.08,0.25,z-0.03,z+0.03));
      });
      D.push(quader('holz_d',1.3,1.75,-1.6,-1.15,0.18,0.75));
    }
    return D;
  }
  const BMOD22ba={};
  function bldgMod22ba(key){ // V22ba: einmal je Gebaeude: auf Spiel-Groesse stauchen, Mittelpunkt zentrieren und Flachen-Normalen nach aussen ordnen
    if(BMOD22ba[key]) return BMOD22ba[key];
    const SC={depot:[2.639,2.093,2.28,0],kaserne:[2.269,2.658,2.328,-0.15],werk:[1.457,1.99,2.118,0.4],bunker:[0.714,0.68,0.714,0.25],turm:[0.551,0.298,1.045,0]}[key];
    const sx=SC[0], sz=SC[1], sh=SC[2], dy=SC[3];
    const parts=[];
    for(const p of bldgTeile22ba(key)){
      const n=p.t.length, fl=new Float64Array(n*9);
      let mx=0,my=0,mz=0;
      for(let i=0;i<n;i++) for(let e=0;e<3;e++){ const v=p.t[i][e], a=i*9+e*3;
        fl[a]=v[0]*sx*14; fl[a+1]=(v[1]+dy)*sz*14; fl[a+2]=(v[2]-0.18)*sh*14;
        mx+=fl[a]; my+=fl[a+1]; mz+=fl[a+2];
      }
      mx/=n*3; my/=n*3; mz/=n*3;
      const nrm=new Float64Array(n*3);
      for(let i=0;i<n;i++){ const a=i*9;
        const ux=fl[a+3]-fl[a],uy=fl[a+4]-fl[a+1],uz=fl[a+5]-fl[a+2];
        const vx=fl[a+6]-fl[a],vy=fl[a+7]-fl[a+1],vz=fl[a+8]-fl[a+2];
        let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
        const qx=(fl[a]+fl[a+3]+fl[a+6])/3-mx, qy=(fl[a+1]+fl[a+4]+fl[a+7])/3-my, qz=(fl[a+2]+fl[a+5]+fl[a+8])/3-mz;
        if(nx*qx+ny*qy+nz*qz<0){ nx=-nx; ny=-ny; nz=-nz; }
        const l=Math.hypot(nx,ny,nz)||1;
        nrm[i*3]=nx/l; nrm[i*3+1]=ny/l; nrm[i*3+2]=nz/l;
      }
      parts.push({m:p.m,fl:fl,n:n,nrm:nrm});
    }
    BMOD22ba[key]=parts;
    return parts;
  }
  function geb22ba(V,o,key){ // V22ba: jedes Spiel-Gebaeude zeichnet sein Modell aus dem 3D-Betrachter, die Front nach Sueden, die Fuesse auf dem Boden
    const M=bldgMod22ba(key);
    const x=o.x, z=o.y, gy=(key==='turm')?hAt(x,z):hAt(x,z)-1;
    const tt=(o.side==='e')?0.85:1; // V22ba: feindliche Gebaeude zeichnen sich etwas dunkler
    if(key==='depot') shadowQ(V,x,z,190,120); // V22bb: der Schatten wächst mit der breiteren Halle
    else if(key==='kaserne') shadowQ(V,x,z,223.1,128.7);
    else if(key==='werk') shadowQ(V,x,z,132,102);
    else if(key==='turm') shadowQ(V,x,z,34,26);
    const li=[0.42,-0.29,0.80]; const ll=Math.hypot(li[0],li[1],li[2]); li[0]/=ll; li[1]/=ll; li[2]/=ll; // V22ba: das Licht kommt wie bei allen Koerpern von Nord-West
    for(const p of M){ const c=FARB22ba[p.m]||FARB22ba.stahl;
      for(let i=0;i<p.n;i++){ const a=i*9;
        const nx=p.nrm[i*3],ny=p.nrm[i*3+1],nz=p.nrm[i*3+2];
        let f=0.62+0.52*Math.max(0,nx*li[0]+ny*li[1]+nz*li[2]); if(f>1.14) f=1.14; // V22ba: jede Flaeche traegt ihr gebackenes Licht
        const fr=c[0]*f*tt, fg=c[1]*f*tt, fb=c[2]*f*tt;
        V.push(x-p.fl[a],gy+p.fl[a+2],z+p.fl[a+1],fr,fg,fb,1,
               x-p.fl[a+3],gy+p.fl[a+5],z+p.fl[a+4],fr,fg,fb,1,
               x-p.fl[a+6],gy+p.fl[a+8],z+p.fl[a+7],fr,fg,fb,1);
      }
    }
    if(key==='werk'){ const kran=hx('#4a3f2e'); boxC(V,x+51,x+57,gy+18,gy+57,z-3,z+3,kran); boxC(V,x+51,x+93,gy+52.5,gy+57,z-3,z+3,kran); } // V22ba: der Kran bleibt am Hallen-Rand
    if(o.side!=='e'){ // V22bb: eigene Gebaeude tragen den weissen Stern wie die US-Basis in Company of Heroes
      if(key==='depot'){ scheibe22bb(V,x-95.5,gy+30,z-4,15,'x'); stern22bb(V,x-96.5,gy+30,z-4,12,'x'); } // V22bc: der Stern sitzt jetzt sauber vor der olivgruenen Wand, auf einer dunklen Scheibe
      else if(key==='kaserne'){ scheibe22bb(V,x,gy+24,z+47.5,13.5,'z'); stern22bb(V,x,gy+24,z+48.5,11,'z'); } // V22bc: vorher steckte der Stern in der Wellblech-Woelbung, jetzt liegt er sichtbar davor
      else if(key==='werk'){ scheibe22bb(V,x,gy+40,z+35.5,13.5,'z'); stern22bb(V,x,gy+40,z+36.5,11,'z'); } // V22bc: vorher war er hinter der Frontwand, jetzt liegt er auf der blauen Leiste
      else if(key==='bunker'){ scheibe22bb(V,x,gy+12,z+13,8,'z'); stern22bb(V,x,gy+12,z+14,6.5,'z'); } // V22bc: vorher in der Betonwand, jetzt sichtbar auf dem Kasten
      else if(key==='turm'){ scheibe22bb(V,x,gy+64,z+4.6,5,'z'); stern22bb(V,x,gy+64,z+5.6,4,'z'); } // V22bc: der kleine Stern an der Kanzel, rundum dunkler Rand
    } else { // V22bb: Feind-Gebaeude hissen die rote Fahne wie die deutsche Basis
      if(key==='depot') flagge22bb(V,x+95,z-4,gy+30,gy+72);
      else if(key==='kaserne') flagge22bb(V,x+95,z+30,gy+28,gy+66);
      else if(key==='werk') flagge22bb(V,x+62,z+24,gy+34,gy+76);
      else if(key==='bunker') flagge22bb(V,x+22,z-10,gy+20,gy+48);
      else if(key==='turm') flagge22bb(V,x+9,z,gy+58,gy+92);
    }
  }
  function stern22bb(V,px,py,pz,R,achse){ // V22bb: der weisse Stern als zehn flache Dreiecke, doppelseitig gezeichnet
    const P=[];
    for(let k=0;k<5;k++){ const aw=(-90+72*k)*Math.PI/180, iw=(-54+72*k)*Math.PI/180;
      P.push([Math.cos(aw)*R,Math.sin(aw)*R]); P.push([Math.cos(iw)*R*0.42,Math.sin(iw)*R*0.42]); }
    for(let k=0;k<10;k++){ const a=P[k], b=P[(k+1)%10];
      const T=[[0,0],[a[0],a[1]],[b[0],b[1]]];
      for(const t of [T,[T[0],T[2],T[1]]]){
        if(achse==='z'){ V.push(px+t[0][0],py+t[0][1],pz,0.93,0.92,0.87,1, px+t[1][0],py+t[1][1],pz,0.93,0.92,0.87,1, px+t[2][0],py+t[2][1],pz,0.93,0.92,0.87,1); }
        else { V.push(px,py+t[0][1],pz+t[0][0],0.93,0.92,0.87,1, px,py+t[1][1],pz+t[1][0],0.93,0.92,0.87,1, px,py+t[2][1],pz+t[2][0],0.93,0.92,0.87,1); }
      }
    }
  }
  function scheibe22bb(V,px,py,pz,R,achse){ // V22bc: die dunkle Scheibe hinter dem Stern, damit das Weiss nicht auf Oliv absinkt
    const P=[];
    for(let k=0;k<8;k++){ const aw=45*k*Math.PI/180; P.push([Math.cos(aw)*R,Math.sin(aw)*R]); }
    for(let k=0;k<8;k++){ const a=P[k], b=P[(k+1)%8];
      const T=[[0,0],[a[0],a[1]],[b[0],b[1]]];
      for(const t of [T,[T[0],T[2],T[1]]]){
        if(achse==='z'){ V.push(px+t[0][0],py+t[0][1],pz,0.13,0.14,0.10,1, px+t[1][0],py+t[1][1],pz,0.13,0.14,0.10,1, px+t[2][0],py+t[2][1],pz,0.13,0.14,0.10,1); }
        else { V.push(px,py+t[0][1],pz+t[0][0],0.13,0.14,0.10,1, px,py+t[1][1],pz+t[1][0],0.13,0.14,0.10,1, px,py+t[2][1],pz+t[2][0],0.13,0.14,0.10,1); }
      }
    }
  }
  function flagge22bb(V,px,pz,y0,y1){ // V22bb: die rote Fahne der Feind-Gebaeude am Holzmast
    const mast=hx('#4a3f2e'), rot=hx('#8a1c14');
    boxC(V,px-2,px+2,y0,y1,pz-2,pz+2,mast);
    boxC(V,px+2,px+26,y1-16,y1-4,pz-1.5,pz+1.5,rot);
  }
  const WA22az={ lee:{ halten:{waffeY:-21.5,waffe:-122.5,schRZ:1,schR:-2,ellR:-7}, feuer:{waffe:-88.5,schR:-15,ellR:55} },
                 thompson:{ halten:{waffeY:-17.5,waffe:-126,schRZ:2,schR:4,ellR:-29}, feuer:{waffeX:-85.5,schR:-44,ellR:-15} } }; // V22az: die Winkel-Tabelle des Betrachters fuer Gewehr (lee) und Thompson, in Grad
  function futDreh22az(x,y,z,jY,jZ,a){ // V22az: ein Gelenk dreht um die y-Achse wenn der Basis-Name auf Y endet, um die z-Achse bei Z, sonst um die x-Achse, exakt wie im Betrachter
    const c=Math.cos(a), si=Math.sin(a);
    if(jY) return [x*c+z*si, y, -x*si+z*c];
    if(jZ) return [x*c-y*si, x*si+y*c, z];
    return [x, y*c-z*si, y*si+z*c];
  }
  function futKette22az(wk,ch,J,piv,dq){ // V22az: die Gelenk-Kette eines Bauteils in Reihenfolge anwenden, spaete Gelenke wandern mit den frueheren mit
    const done=[];
    for(let ci=0;ci<ch.length;ci++){
      const name=ch[ci]; const a=J[name]; if(!a) continue;
      const jY=name.charCodeAt(name.length-1)===89, jZ=name.charCodeAt(name.length-1)===90;
      let pv=[piv[name][0]+dq, piv[name][1], piv[name][2]];
      for(let q=0;q<done.length;q++){ // V22az: der Dreh-Punkt dieses Gelenks haengt schon an den frueheren Gelenken
        const r=futDreh22az(pv[0]-done[q].p[0], pv[1]-done[q].p[1], pv[2]-done[q].p[2], done[q].y, done[q].z, done[q].a);
        pv=[done[q].p[0]+r[0], done[q].p[1]+r[1], done[q].p[2]+r[2]];
      }
      for(let k=0;k<wk.length;k+=3){
        const r=futDreh22az(wk[k]-pv[0], wk[k+1]-pv[1], wk[k+2]-pv[2], jY, jZ, a);
        wk[k]=pv[0]+r[0]; wk[k+1]=pv[1]+r[1]; wk[k+2]=pv[2]+r[2];
      }
      done.push({p:pv,y:jY,z:jZ,a:a});
    }
  }
  function futMod22az(){ // V22az: die Betrachter-Zentimeter der Soldaten einmalig in Meter umsetzen, Gelenk-Ketten und Flachen-Flaggen merken
    if(FUTB22az) return FUTB22az;
    const mk=function(list){
      const parts=[];
      for(const e of list){
        const nT=(e.length-3)/9;
        const fl=new Float64Array(e.length-3);
        for(let i=3;i<e.length;i++) fl[i-3]=e[i]/100;
        let mx=0,my=0,mz=0;
        for(let i=0;i<fl.length;i+=3){ mx+=fl[i]; my+=fl[i+1]; mz+=fl[i+2]; }
        mx/=nT*3; my/=nT*3; mz/=nT*3;
        const ff=new Uint8Array(nT);
        for(let tI=0;tI<nT;tI++){ // V22az: jede Flaeche merken, ob sie in Ruhe nach aussen zeigt, das Licht kommt von Nord-West
          const a=tI*9;
          const ux=fl[a+3]-fl[a], uy=fl[a+4]-fl[a+1], uz=fl[a+5]-fl[a+2];
          const vx=fl[a+6]-fl[a], vy=fl[a+7]-fl[a+1], vz=fl[a+8]-fl[a+2];
          const nx=uy*vz-uz*vy, ny=uz*vx-ux*vz, nz=ux*vy-uy*vx;
          const sx=(fl[a]+fl[a+3]+fl[a+6])/3-mx, sy=(fl[a+1]+fl[a+4]+fl[a+7])/3-my, sz=(fl[a+2]+fl[a+5]+fl[a+8])/3-mz;
          if(nx*sx+ny*sy+nz*sz<0) ff[tI]=1;
        }
        parts.push({ m:e[1], ch:(e[2]===''?null:e[2].split('|')), fl:fl, wk:new Float64Array(fl.length), n:nT, ff:ff });
      }
      return parts;
    };
    const piv={};
    for(const k in PIV22az){ const v=PIV22az[k]; piv[k]=[v[0]/100,v[1]/100,v[2]/100]; }
    const tpl=mk(TPLS22az);
    FUTB22az={ tpl:tpl, tplBody:tpl.slice(0,39), thmp:mk(THMP22az), medi:mk(MEDIW22az), pio:mk(PIOW22az), piv:piv };
    return FUTB22az;
  }
  function futGeh22az(t){ // V22az: der Schritt aus dem Betrachter: Hueften schwingen vor und zurueck, die Knie beugen nach hinten, die Arme pendeln mit
    const w=Math.PI*2*t, D=Math.PI/180;
    return { huftL:-28*Math.sin(w)*D, huftR:-28*Math.sin(w+Math.PI)*D,
             knieL:-42*Math.max(0,Math.cos(w))*D, knieR:-42*Math.max(0,-Math.cos(w))*D,
             schL:16*Math.sin(w+Math.PI)*D, schR:16*Math.sin(w)*D, ellL:-8*D, ellR:-8*D };
  }
  function futStand22az(){ // V22az: die Stand-Beine der Feuer-Stellung aus dem Betrachter, die Arme bleiben in Ruhe
    const D=Math.PI/180;
    return { huftL:-12*D, huftR:10*D, knieL:-8*D, knieR:-2*D };
  }
  function futPose22az(waffe,geh,t){ // V22az: die Haltung aus der Winkel-Tabelle des Betrachters: beim Gehen mit Schritt darunter, im Stand die Feuer-Stellung
    const W=WA22az[waffe], D=Math.PI/180;
    const J=geh?futGeh22az(t):futStand22az();
    const A=geh?W.halten:W.feuer;
    for(const k in A) J[k]=A[k]*D;
    return J;
  }
  function futDraw22az(V,cx,cz,face,gy,J,lists,dq,olx,olz,bob,pal){ // V22az: EIN Betrachter-Soldat mit Gelenken, gebackenem Licht und Welt-Drehung, 1 m bleibt 14 Welt-Einheiten
    const M=futMod22az(), piv=M.piv;
    const cr=Math.cos(face), sr=Math.sin(face);
    const lix=0.42, liy=-0.29, liz=0.80, ll=Math.hypot(lix,liy,liz);
    const Lx=lix/ll, Ly=liy/ll, Lz=liz/ll; // V22az: das Licht kommt wie bei allen Koerpern von Nord-West
    const uni=hx(pal.cloth);
    const farbe={ uniform:uni, uniform_d:mulC(uni,0.82), helm:hx(pal.helm), haut:hx(pal.skin), // V22az: Uniform und Helm in den Farben der Armee
      stiefel:[0.227,0.18,0.133], torni:[0.353,0.271,0.188], messing:[0.604,0.482,0.18], binokular:[0.137,0.141,0.122],
      fenster:[0.118,0.122,0.102], holz:[0.431,0.322,0.188], stahl:[0.29,0.302,0.314], gunmetal:[0.243,0.255,0.263],
      weiss:[0.91,0.902,0.882], rot:[0.541,0.165,0.141] }; // V22az: die Betrachter-Farben der uebrigen Bauteile
    for(let li=0;li<lists.length;li++){
      const parts=lists[li];
      for(let pi=0;pi<parts.length;pi++){
        const p=parts[pi], fl=p.fl;
        let src=fl;
        if(p.ch){ const wk=p.wk; wk.set(fl); futKette22az(wk,p.ch,J,piv,dq); src=wk; }
        const c=farbe[p.m]||farbe.stahl, ff=p.ff, n=p.n;
        for(let tI=0;tI<n;tI++){
          const a=tI*9;
          const x0=src[a],y0=src[a+1],z0=src[a+2], x1=src[a+3],y1=src[a+4],z1=src[a+5], x2=src[a+6],y2=src[a+7],z2=src[a+8];
          const ux=x1-x0,uy=y1-y0,uz=z1-z0, vx=x2-x0,vy=y2-y0,vz=z2-z0;
          let nx=uy*vz-uz*vy, ny=uz*vx-ux*vz, nz=ux*vy-uy*vx;
          if(ff[tI]){ nx=-nx; ny=-ny; nz=-nz; } // V22az: die Flaeche nach aussen ordnen wie im Betrachter
          const nl=Math.hypot(nx,ny,nz)||1;
          let f=0.62+0.52*Math.max(0,(nx*Lx+ny*Ly+nz*Lz)/nl); if(f>1.14) f=1.14;
          const fr=c[0]*f, fg=c[1]*f, fb=c[2]*f;
          const e0=y0*14+olx, q0=(x0+dq)*14-olz, e1=y1*14+olx, q1=(x1+dq)*14-olz, e2=y2*14+olx, q2=(x2+dq)*14-olz;
          V.push(cx+e0*cr+q0*sr, gy+(z0+bob)*14, cz+e0*sr-q0*cr, fr,fg,fb,1,
                 cx+e1*cr+q1*sr, gy+(z1+bob)*14, cz+e1*sr-q1*cr, fr,fg,fb,1,
                 cx+e2*cr+q2*sr, gy+(z2+bob)*14, cz+e2*sr-q2*cr, fr,fg,fb,1);
        }
      }
    }
  }
  function footBody22az(V,sq){ // V22az: alle Fuss-Teams sind die Soldaten KOPIERT aus dem 3D-Betrachter, drei Mann Schulter an Schulter mit echtem Schritt-Takt
    const M=futMod22az();
    const pal=squadPal(S,sq);
    const hpF=sq.hp/sq.maxhp, pl=KINDS[sq.key].pl;
    const n=Math.max(1,Math.round(pl*(0.25+0.75*hpF))); // V22l: bei Verlusten gehen aussen Figuren ab
    let ws; // V22az: der Trupp stellt sich in einer Reihe auf, die Panzerabwehr umrahmt ihr Rohr
    if(sq.key==='at'){ ws=(n>=2)?[-1.2,1.2]:[-1.2]; }
    else { ws=(n===1)?[0]:(n===2)?[-0.6,0.6]:(n===3)?[-1.2,0,1.2]:[-1.8,-0.6,0.6,1.8]; }
    const gy=meshH(sq.x,sq.y);
    for(let i=0;i<ws.length;i++){
      const t=((walkPh22q(sq)+i*3)%8)/8; // V22q: jede Figur im eigenen Takt-Versatz wie vorher
      let J, lists;
      if(sq.key==='smg'){ J=futPose22az('thompson',!!sq.path,t); lists=[M.tplBody,M.thmp]; } // V22az: der MP-Trupp mit der Thompson aus dem Betrachter
      else if(sq.key==='medi'){ J=sq.path?futGeh22az(t):futStand22az(); lists=[M.tplBody,M.medi]; } // V22az: der Sanitaeter mit Armbinde und rotem Kreuz, ohne Waffe
      else if(sq.key==='pionier'){ // V22az: der Pionier mit Spaten, Spitzhacke oder Axt in der Hand
        if(sq.path){ J=futPose22az('lee',true,t); }
        else { J=futStand22az(); const H=WA22az.lee.halten; for(const kk in H) J[kk]=H[kk]*Math.PI/180; }
        const wz22aj=(i%3); lists=[M.tplBody,[M.pio[wz22aj*2],M.pio[wz22aj*2+1]]];
      }
      else { J=futPose22az('lee',!!sq.path,t); lists=[M.tpl]; } // V22az: Schuetzen und Panzerabwehr mit dem Gewehr aus dem Betrachter
      const bob=sq.path?0.02*(0.5-0.5*Math.cos(4*Math.PI*t)):0; // V22az: der kleine Wurzel-Bob beim Gehen wie im Betrachter
      futDraw22az(V,sq.x,sq.y,sq.face,gy,J,lists,ws[i]+1.2,0,0,bob,pal);
    }
    if(sq.key==='at'){ // V22n: PIAT und Panzerschreck als Rohr zwischen den Soldaten, V22aa: der Lader reicht die Geschosse, V22az: die Bedienung sind Betrachter-Soldaten
      const cr=Math.cos(sq.face), sr=Math.sin(sq.face);
      const Q=function(lx,lz,y){ return [sq.x+lx*cr-lz*sr, y, sq.y+lx*sr+lz*cr]; };
      const at22x=(sq.side==='e')?'pschreck':((S.fac==='usa')?'bazooka':'piat'); // V22x: jede Armee mit ihrer echten Panzerabwehr-Waffe
      if(at22x==='pschreck'){ // V22x: der Panzerschreck der Wehrmacht mit Schildchen vor dem Rohr
        rodR(V,Q,-2,0,gy+15,21,0,gy+17,1.3,hx('#3f4348'));
        boxR(V,Q,17.5,0,1.2,6.5,gy+15.4,gy+18.2,mulC(hx('#565342'),0.9));
      } else if(at22x==='bazooka'){ // V22x: die Bazooka der US-Truppen, schlanke Roehre ohne Rueckstoss
        rodR(V,Q,-2,0,gy+15,21,0,gy+16.8,0.75,hx('#4a4a45'));
      } else { // V22x: der PIAT der Briten und Kanadier, dickes Gehaeuse mit kurzem Lauf
        rodR(V,Q,-2,0,gy+15,19,0,gy+17,1.15,hx('#3f4348'));
        boxR(V,Q,15,0,3.4,1.6,gy+15.2,gy+16.4,hx('#4a4033'));
      }
      rodR(V,Q,9,0,gy+13.4,14,0,gy+15.6,0.5,hx('#4a3f30'));
      if(ws.length>1){ // V22aa: der Lader hilft dem Schuetzen und reicht die Geschosse weiter
        rodR(V,Q,3.8,-16.8,gy+13.1,8.6,-16.8,gy+13.7,0.8,hx('#4a4033')); // das Geschoss in beiden Haenden des Laders, bereit zum Weitergeben
        kugel22u(V,Q,8.9,-16.8,gy+13.75,0.95,hx('#8a7444')); // die Sprengladung an der Geschoss-Spitze
        boxR(V,Q,0.6,-19.3,2.6,2.4,gy+12.6,gy+15.4,hx('#6e5230')); // die Kiste am Lader mit weiteren Geschossen
      }
    }
  }
  function buildUnits(cc){
    const G={};
    const BV=[]; // V22h: echte Koerper der MG-Trupps sammeln sich hier statt als Bild
    for(const sq of S.squads){
      if(sq.gone||sq.dead) continue;
      if(!(sq.side==='p'||squadVisibleF(S,sq))) continue;
      const b=Math.max(0,Math.min(4,Math.floor(sq.hp/sq.maxhp*4.999)));
      const fac=(sq.side==='p')?S.fac:'wm';
      const k2=fac+'|'+sq.key+'|'+b;
      let g=G[k2];
      if(!g){ g=G[k2]={verts:[],img:unitTex(sq.side,fac,sq.key,b)}; }
      if(sq.key==='mg'){ mgBody(BV,sq); }
      else if(sq.key==='jeep'){ jeepBody(BV,sq); } // V22al: der Jeep als Baukasten-Koerper, es gibt kein gemaltes Bild fuer ihn
      else if(sq.key==='car'){ carBody(BV,sq); } // V22al: der Spähwagen als Baukasten-Koerper
      else if(sq.key==='tank'){ panzerBody(BV,sq); } // V22at: der Panzer als Baukasten-Koerper im Echtmass des Cromwell
      else if(sq.key==='lvt'){ buffBody(BV,sq); } // V22aw: der Buffalo als Koerper aus dem Betrachter-Modell
      else if(sq.key==='art'){ artBody22ay(BV,sq); } // V22ay: die Haubitze mit Bedienung als Koerper aus dem Betrachter-Modell
      else if(sq.key==='cmd'){ cmdBody22ay(BV,sq); } // V22ay: der Kommandant als Monty-Koerper aus dem Betrachter-Modell
      else { footBody22az(BV,sq); } // V22az: alle Fuss-Teams als Soldaten aus dem 3D-Betrachter
      if(cmdNear(S,sq)) auraMark22p(BV,cc,sq); // V22p: die goldene Raute ueber der Truppe zeigt den Offiziers-Bonus
    }
    st.unitG=G;
    st.unitBN=BV.length/7;
    st.unitBV=BV;
    st.unitDirty=true;
    st.unitBld=(st.unitBld||0)+1;
  }
  function ringTex(){
    if(st.rImg) return st.rImg;
    const cvc=document.createElement('canvas'); cvc.width=64; cvc.height=64;
    const c=cvc.getContext('2d');
    c.strokeStyle='rgba(232,180,106,0.95)'; c.lineWidth=5;
    c.beginPath(); c.arc(32,32,24,0,7); c.stroke();
    c.strokeStyle='rgba(255,255,255,0.35)'; c.lineWidth=1.6;
    c.beginPath(); c.arc(32,32,28,0,7); c.stroke();
    st.rImg=cvc;
    return cvc;
  }
  function buildRings(){
    const R=[];
    for(const id of SEL){
      const sq=byId(S,id);
      if(!sq||sq.dead) continue;
      const gy=meshH(sq.x,sq.y)+0.7, s=(KINDS[sq.key]&&KINDS[sq.key].veh)?48:17; // V22w: der Ring umfasst auch den grossen Panzer
      R.push(sq.x-s,gy,sq.y-s,0,0,1, sq.x+s,gy,sq.y-s,1,0,1, sq.x+s,gy,sq.y+s,1,1,1);
      R.push(sq.x-s,gy,sq.y-s,0,0,1, sq.x+s,gy,sq.y+s,1,1,1, sq.x-s,gy,sq.y+s,0,1,1);
    }
    st.ringN=R.length/6;
    st.gl.bindBuffer(st.gl.ARRAY_BUFFER,st.buf.ring);
    st.gl.bufferData(st.gl.ARRAY_BUFFER,new Float32Array(R),st.gl.DYNAMIC_DRAW);
  }
  function townStamp(){ // V22c: Besitzer-Stempel aller Orte, wechselt einer die Seite wird die Fahne neu gebaut
    if(!S||!S.towns) return '';
    let o='';
    for(const t of S.towns){ o+=(t.owner==='p'?'p':(t.owner==='e'?'e':'n')); }
    return o+'|'+S.fac;
  }
  function syncWorld(){
    const key=(S.seed||0)+'|'+S.biome+'|'+MW+'x'+MH+'|'+(S.rot||'');
    if(st.terKey===key) return;
    st.terKey=key;
    st.unitTex={}; st.fogS=null; st.fogE=fogEStamp(); st.fogDirty=false;
    buildTerr(); buildTrees(); buildBldg();
    st.townSt=townStamp();
    resetCam();
  }
  function skyC(){
    const w=S.weather||'klar';
    if(w==='nacht') return [0.07,0.10,0.20];
    if(w==='regen'||w==='bedeckt') return [0.52,0.57,0.63];
    if(w==='daemmerung') return [0.36,0.32,0.42];
    if(w==='herbst') return [0.62,0.55,0.45];
    return [0.58,0.68,0.80];
  }
  function buildFx(cc){ // V22n: Explosionen und Feuerstrahlen in der Raum-Ansicht, jedes Frame frisch gesammelt
    const V=[];
    const bb=function(cx,cy,cz,s,col,a){ // ein zur Kamera gedrehter Effekt-Fleck
      const rx=cc.r[0]*s, ry=cc.r[1]*s, rz=cc.r[2]*s, ux=cc.u[0]*s, uy=cc.u[1]*s, uz=cc.u[2]*s;
      V.push(cx-rx-ux,cy-ry-uy,cz-rz-uz,col[0],col[1],col[2],a, cx+rx-ux,cy+ry-uy,cz+rz-uz,col[0],col[1],col[2],a, cx+rx+ux,cy+ry+uy,cz+rz+uz,col[0],col[1],col[2],a);
      V.push(cx-rx-ux,cy-ry-uy,cz-rz-uz,col[0],col[1],col[2],a, cx+rx+ux,cy+ry+uy,cz+rz+uz,col[0],col[1],col[2],a, cx-rx+ux,cy-ry+uy,cz-rz+uz,col[0],col[1],col[2],a);
    };
    const streak=function(x0,z0,x1,z1,y,w,col,a){ // der helle Strahl quer zur Schusslinie
      let dx=x1-x0, dz=z1-z0; const L=Math.hypot(dx,dz)||1; dx/=L; dz/=L;
      const px=-dz*w, pz=dx*w;
      V.push(x0-px,y,z0-pz,col[0],col[1],col[2],a, x1-px,y,z1-pz,col[0],col[1],col[2],a, x1+px,y,z1+pz,col[0],col[1],col[2],a);
      V.push(x0-px,y,z0-pz,col[0],col[1],col[2],a, x1+px,y,z1+pz,col[0],col[1],col[2],a, x0+px,y,z0+pz,col[0],col[1],col[2],a);
    };
    for(const sp of S.sparks){
      const k=Math.max(0,Math.min(1,sp.t/sp.dur)), f=1-k;
      if(sp.col==='hit'){
        if(sp.x0!==undefined){ streak(sp.x0,sp.y0,sp.x1,sp.y1,meshH(sp.x0,sp.y0)+11,1.25,[1,0.86,0.44],f*0.75); } // V22au: der Strahl bleibt, das Feuer an der Waffe zeichnet jetzt der eigene Mündungs-Fleck
        bb(sp.x1!==undefined?sp.x1:sp.x,meshH(sp.x1!==undefined?sp.x1:sp.x,sp.y1!==undefined?sp.y1:sp.y)+11,sp.y1!==undefined?sp.y1:sp.y,2.2+2.5*k,[1,0.88,0.5],f*0.9);
      } else if(sp.col==='muzzle'){ // V22au: das Mündungsfeuer in der Raum-Ansicht, in der Hoehe der Waffe je Gattung
        const mz22=(MUZ22au[sp.ak]||MUZ22au.inf);
        const dx22=sp.x1-sp.x, dz22=sp.y1-sp.y, L22=Math.hypot(dx22,dz22)||1;
        const mx22=sp.x+dx22/L22*mz22.o, mzE=sp.y+dz22/L22*mz22.o;
        const my22=meshH(mx22,mzE)+mz22.h;
        bb(mx22,my22,mzE,mz22.r*(0.8+1.8*k),[1,0.85,0.4],f*0.95); // V22au: der gelbe Feuerball an der Rohr-Spitze
        bb(mx22,my22,mzE,mz22.r*0.5*(0.8+f),[1,0.98,0.88],f*0.9); // V22au: der weisse Kern darin
      } else if(sp.col==='death'){ // die Explosion: Feuerball waechst, Rauch steigt, der Boden blitzt auf
        const gy=meshH(sp.x,sp.y);
        bb(sp.x,gy+9+24*k,sp.y,5+30*k,[1,0.55+0.2*f,0.15],f*0.85);
        bb(sp.x,gy+15+30*k,sp.y,9+42*k,[0.32,0.3,0.29],f*0.5);
        if(k<0.35) bb(sp.x,gy+2,sp.y,9+24*k,[1,0.72,0.3],(1-k/0.35)*0.7);
      } else if(sp.col==='bonus'){
        bb(sp.x,meshH(sp.x,sp.y)+14,sp.y,3.6,[1,0.82,0.3],f);
      }
    }
    for(const ar of S.arrows){ // das Geschoss fliegt im Bogen, am Ende blitzt der Einschlag
      const k=Math.max(0,Math.min(1,ar.t/ar.dur));
      const ax=ar.x0+(ar.x1-ar.x0)*k, az=ar.y0+(ar.y1-ar.y0)*k;
      const ay=meshH(ax,az)+16+30*Math.sin(Math.PI*k);
      bb(ax,ay,az,2.4,[0.16,0.16,0.16],0.95);
      if(k>0.82) bb(ar.x1,meshH(ar.x1,ar.y1)+10,ar.y1,4+10*k,[1,0.7,0.28],(k-0.82)/0.18*0.9);
    }
    st.fxBV=V; st.fxBN=V.length/7;
  }
  function frame(){
    if(!st.gl||!S||!terrC) return;
    try{
      syncWorld();
      const gl=st.gl, vw=vwpx(), vh=vhpx();
      const W=Math.max(1,Math.round(cv.width||vw*DPR)), H=Math.max(1,Math.round(cv.height||vh*DPR));
      if(st.cvG.width!==W||st.cvG.height!==H){ st.cvG.width=W; st.cvG.height=H; }
      gl.viewport(0,0,W,H);
      const cc=st.cc=camCalc(vw,vh);
      const sk=skyC();
      gl.clearColor(sk[0],sk[1],sk[2],1);
      gl.enable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE);
      gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
      // 1) Gelände mit der gebackenen 2D-Landschaft als Textur
      gl.useProgram(st.progT);
      gl.uniformMatrix4fv(st.uT,false,cc.m);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D,texFor(terrC3||terrC)); gl.uniform1i(st.uTex,0); // V21w: saubere Boden-Textur ohne die gemalten 2D-Haeuser
      updShade();
      if(st.fogDirty){ st.fogDirty=false; buildTrees(); buildBldg(); } // V21y: beim Aufdecken erscheinen Waelder, Haeuser und Bruecken sofort
      const ts2c=townStamp(); if(ts2c!==st.townSt){ st.townSt=ts2c; buildBldg(); } // V22c: erobert ein Ort die Seite, wechselt die Fahne im selben Frame
      updHaze(cc,sk); // V21u: Nebel-Kanal jedes Frame mit der Kamera mitziehen
      const uk22m=unitStamp22m(); if(uk22m!==st.unitKey){ st.unitKey=uk22m; buildUnits(cc); } // V22m: Truppen nur neu sammeln, wenn Stellung, Blick oder Staerke sich aendern
      gl.bindBuffer(gl.ARRAY_BUFFER,st.buf.terr);
      att(gl,st.progT,'aP',3,20,0); att(gl,st.progT,'aT',2,20,12);
      gl.bindBuffer(gl.ARRAY_BUFFER,st.buf.terrS);
      att(gl,st.progT,'aS',1,4,0);
      gl.bindBuffer(gl.ARRAY_BUFFER,st.buf.terrZ);
      att(gl,st.progT,'aZ',1,4,0);
      gl.drawArrays(gl.TRIANGLES,0,st.terrN);
      if(gl.disableVertexAttribArray){ const azL=gl.getAttribLocation(st.progT,'aZ'); if(azL>=0) gl.disableVertexAttribArray(azL); } // V21u: Ringe und Truppen bleiben ohne Nebel-Attribut, vZ faellt auf 0
      // 2) Baeume und Gebaeude in Flachfarben mit eingebackenem Licht
      gl.useProgram(st.progF);
      gl.uniformMatrix4fv(st.uF,false,cc.m);
      gl.bindBuffer(gl.ARRAY_BUFFER,st.buf.trees);
      att(gl,st.progF,'aP',3,28,0); att(gl,st.progF,'aC',4,28,12);
      if(st.treeN) gl.drawArrays(gl.TRIANGLES,0,st.treeN);
      gl.bindBuffer(gl.ARRAY_BUFFER,st.buf.bldg);
      att(gl,st.progF,'aP',3,28,0); att(gl,st.progF,'aC',4,28,12);
      if(st.bldgN) gl.drawArrays(gl.TRIANGLES,0,st.bldgN);
      // V22h: MG-Trupps als echte Koerper im selben Flachfarben-Gang wie die Haeuser
      if(st.unitBN){
        gl.bindBuffer(gl.ARRAY_BUFFER,st.buf.unitB);
        if(st.unitDirty){ gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(st.unitBV),gl.DYNAMIC_DRAW); st.unitDirty=false; } // V22m: nur hochladen, wenn sich der Trupp-Stempel geaendert hat
        att(gl,st.progF,'aP',3,28,0); att(gl,st.progF,'aC',4,28,12); // V22i: Zeiger auf den eigenen Puffer stellen, sonst liest die Karte Gebaeude-Daten und der Trupp bleibt unsichtbar
        gl.drawArrays(gl.TRIANGLES,0,st.unitBN);
      }
      // 3) Auswahl-Ringe flach auf dem Boden (ohne Tiefen-Schreiben)
      gl.useProgram(st.progT);
      gl.uniformMatrix4fv(st.uT,false,cc.m);
      gl.bindTexture(gl.TEXTURE_2D,texFor(ringTex()));
      buildRings();
      if(st.ringN){
        gl.depthMask(false);
        gl.bindBuffer(gl.ARRAY_BUFFER,st.buf.ring);
        att(gl,st.progT,'aP',3,24,0); att(gl,st.progT,'aT',2,24,12); att(gl,st.progT,'aS',1,24,20);
        gl.drawArrays(gl.TRIANGLES,0,st.ringN);
        gl.depthMask(true);
      }
      // 4) Truppen als Billboards zur Kamera, je Klang-Textur eine Runde
      gl.bindBuffer(gl.ARRAY_BUFFER,st.buf.unit);
      att(gl,st.progT,'aP',3,24,0); att(gl,st.progT,'aT',2,24,12); att(gl,st.progT,'aS',1,24,20);
      for(const k2 in st.unitG){
        const g=st.unitG[k2];
        if(!g.verts.length) continue;
        gl.bindTexture(gl.TEXTURE_2D,texFor(g.img));
        gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(g.verts),gl.DYNAMIC_DRAW);
        gl.drawArrays(gl.TRIANGLES,0,g.verts.length/6);
      }
      // V22n: Explosionen und Feuerstrahlen als leichter Effekt-Layer ueber dem Feld
      buildFx(cc);
      if(st.fxBN){
        gl.useProgram(st.progF);
        gl.uniformMatrix4fv(st.uF,false,cc.m);
        gl.depthMask(false);
        gl.bindBuffer(gl.ARRAY_BUFFER,st.buf.fx);
        gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(st.fxBV),gl.DYNAMIC_DRAW);
        att(gl,st.progF,'aP',3,28,0); att(gl,st.progF,'aC',4,28,12);
        gl.drawArrays(gl.TRIANGLES,0,st.fxBN);
        gl.depthMask(true);
      }
      if(st.chipTxt!==chipTxt()){ st.chipTxt=chipTxt(); if(st.chip) st.chip.textContent=st.chipTxt; }
    }catch(e){
      st.ok=false; st.why=('Fehler: '+String(e&&e.message||e)).slice(0,60);
      if(st.chip&&st.chip.textContent!==st.why) st.chip.textContent='3D AUS: '+st.why;
    }
  }
  function chipTxt(){
    if(!S||!started) return '';
    if(!st.on) return '';
    if(!st.tried&&!st.ok) return '3D wird beim Start geprueft';
    if(!st.ok) return '3D AUS: '+st.why;
    return (S.time-st.showT<6)?'3D aktiv · Stand 03.12.':''; // V21t: der Status-Chip verschwindet nach 6 Sekunden, Fehler-Meldungen bleiben sichtbar
  }
  function syncBtn(){
    const t=chipTxt();
    if(t!==st.chipTxt){ st.chipTxt=t; if(st.chip) st.chip.textContent=t; }
    if(st.btn){ st.btn.textContent=(st.on&&st.ok)?'2D':'3D'; st.btn.className=(st.on&&st.ok)?'btn on':'btn'; } // V21x: solange 3D laeuft, zeigt der Knopf 2D (antippen fuer die flache Karte), sonst 3D
  }
  function toggle(){
    st.on=!st.on;
    storeSet('k1944-view3d',st.on?'1':'0');
    st.showT=S?S.time:0; // V21t: nach jedem Umschalten den Status-Chip kurz wieder zeigen
    if(st.on) init();
    syncBtn();
  }
  function battleSync(){
    st.terKey=''; st.unitTex={}; st.fogS=null; st.unitKey=''; // V22m: Stempel mit zuruecksetzen, jede neue Schlacht baut die Koerper einmal frisch
    st.showT=S?S.time:0; // V21t: Status-Chip nach Schlachtbeginn kurz zeigen, dann ausblenden
    resetCam(); // V22b: jede neue Schlacht startet mit der Kamera ueber dem eigenen Hauptquartier
    if(st.on) init();
    syncBtn();
  }
  return { active:active, toggle:toggle, init:init, frame:frame, project:project, pick:pick,
    panBy:panBy, zoomBy:zoomBy, centerAt:centerAt, battleSync:battleSync, syncBtn:syncBtn,
    camCalc:camCalc, hAt:hAt, meshH:meshH, setBtn:function(b){ st.btn=b; syncBtn(); }, setChip:function(c){ st.chip=c; syncBtn(); }, _st:st };
})();

// V21k: Knopf und Status-Chip fuer die 3D-Ansicht
(function(){
  try{
    const b3=document.createElement('button');
    b3.id='btn3d'; b3.className='btn'; b3.title='Ansicht umschalten: 3D-Landschaft oder flache 2D-Karte';
    b3.textContent='3D'; b3.style.fontWeight='700'; // V21n: Klartext statt Eis-Wuerfel, damit jeder den Knopf sofort findet
    const ref=$('btnSnd');
    if(ref&&ref.parentNode&&ref.parentNode.appendChild) ref.parentNode.appendChild(b3);
    b3.onclick=function(){ KG3D.toggle(); };
    KG3D.setBtn(b3);
    const chip=document.createElement('div');
    chip.id='k3dchip';
    chip.style.cssText='position:absolute;top:54px;right:8px;z-index:60;background:rgba(12,16,10,0.72);color:#dfe8d8;font:600 10px system-ui,sans-serif;padding:3px 7px;border-radius:8px;pointer-events:none;max-width:52vw';
    if(document.body&&document.body.appendChild) document.body.appendChild(chip);
    KG3D.setChip(chip);
    const bL=document.createElement('button'); // V21u: Beschriftung an/aus, weil Schrift im Spielfeld stören kann
    bL.id='btnLbl'; bL.className='btn'+(LABELS?' on':''); bL.title='Beschriftung an/aus';
    bL.textContent='Aa'; bL.style.fontWeight='700';
    if(b3.parentNode&&b3.parentNode.appendChild) b3.parentNode.appendChild(bL);
    bL.onclick=function(){ LABELS=!LABELS; storeSet('k1944-labels',LABELS?'1':'0'); bL.className='btn'+(LABELS?' on':''); };
  }catch(e){}
})();
try{
buildMenu();
buildBuildBtns();
updateBtnCareerTxt();
updateBtnStartTxt(); // V18i: Einsatz-Rang am Einzelschlacht-Knopf
newBattle('british','veteran');
goHomeMenu();
gameLoop(0);
render();
}catch(err){ if(typeof errShow==='function'){ errShow(err); } else { throw err; } } // V21c: Start-Fehler zeigen, nicht verstecken
// ==== V21c: Fehler-Selbstfang. Safari zeigt bei window.onerror nur "Script error.", die eigenen Faenge zeigen die echte Meldung ====
function render(){ try{ renderCore(); }catch(err){ if(typeof errShow==='function'){ errShow(err); requestAnimationFrame(render); } else { throw err; } } }
function gameLoop(t){ try{ gameLoopCore(t); }catch(err){ if(typeof errShow==='function'){ errShow(err); } else { throw err; } } }

</script>
</body>
</html>
