---
name: "kriegskunst"
title: "Kriegskunst 1944 – Feldzug in Echtzeit"
type: "text/html"
---

<!doctype html>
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
      <div class="sub" style="margin-top:8px;margin-bottom:0;font-size:11px">Spiel-Stand: V22ao · 5. Dezember 2026</div>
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
        <li><b>Baue selbst Truppen:</b> Unten den Knopf <b>BAU</b> antippen: Schützen, MG, Panzerabwehr, Sanitäter, Panzer, Haubitze, Buffalo, <b>Bunker</b> und <b>Werkstatt</b> bestellen. Das Fenster ist sofort wieder weg: einfach die Karte antippen oder <b>✕</b> drücken. <b>🔩 Munition</b> und <b>⛽ Treibstoff</b> füllen sich langsam von selbst, jeder eigene Ort lässt sie schneller wachsen; eroberte Orte bringen zusätzlich Beute. Die Wehrmacht baut ebenfalls in ihrem Hauptquartier!</li>
        <li><b>Bunker besetzen:</b> Truppe anwählen, eigenen Bunker antippen. Sie rückt ein, feuert daraus mit <b>50 % Schutz</b>. Ein Marschbefehl holt sie wieder heraus. Noch mal antippen wählt eine einzelne Truppe ab.</li>
        <li><b>Werkstatt:</b> Wie der Bunker nahe eigener Truppen oder Orte baubar (100 🔩, 30 ⛽). Sie repariert beschädigte <b>Panzer, Haubitzen und Buffalo</b> im Umkreis von 110 m mit <b>8 Kraftpunkten pro Sekunde</b>. Fusstruppen heilt weiterhin der Sanitäter.</li>
        <li><b>Karte neu würfeln:</b> Nach <b>EINZELSCHLACHT BEGINNEN</b> stellst du im <b>Karten-Generator</b> dein Spielfeld ein: Die Knöpfe wählen den Kartentyp (elf Kartentypen vom Flussland bis zum Winterland), mit <b>KARTE WÜRFELN</b> würfelst du <b>Typ, Nummer und Angriffsrichtung komplett neu</b>. Bei <b>ANGRIFFSRICHTUNG</b> kannst du die gewürfelte Richtung noch von Hand ändern: West nach Ost (Standard), oder gedreht (du unten gegen oben, oder du oben gegen unten). Jede Karte ist garantiert begehbar.</li>
        <li><b>Dein Offizier:</b> Er ist dein Kommandant mit eigenem Namen, stärkt nahe Truppen im Kampf (+20 %) und sammelt Geflüchtete. Fällt er, verlieren die Truppen ihren Halt.</li>
        <li><b>Sichtnebel:</b> Deine Truppen sehen nur ihre Umgebung. Alles andere erkundest du erst. Feinde sind nur in Sichtweite sichtbar. <b>Eigene Orte und eigene Bunker halten ihre Umgebung immer klar</b>, auch wenn keine Truppe dort steht. <b>Was einmal aufgeklärt ist, bleibt aufgedeckt:</b> Bei Rekrut bleibt es taghell, bei Veteran kaum getrübt, nur bei Elite dunkelt es wieder ein.</li>
        <li><b>Mehrere Truppen wählen:</b> Finger auf die Karte legen, kurz ruhig halten, bis der gestrichelte Ring erscheint, dann einen Rahmen um die Truppen ziehen. Kurzes Ziehen ohne Halten bewegt die Karte. Ein Verband marschiert in <b>Dreier-Reihen</b>: immer drei Truppen nebeneinander, Reihe hinter Reihe (drei, dann drei, dann drei und so weiter). Fuss-Truppen laufen vorne, Fahrzeuge folgen dahinter. Das Ziel direkt antippen: Die gewählte Gruppe marschiert sofort los, ohne den Auswahl-Modus vorher zu beenden. <b>Auswahl aufheben:</b> Eine bereits gewählte Truppe noch mal antippen: Die ganze Auswahl löst sich auf.<!-- V22ae: Auswahl-Aufloesung in der Anleitung erklaert --></li>
        <li><b>Nur der Buffalo schwimmt:</b> Das Landungsvehicle Buffalo-LVT durchquert auch Flüsse und Seen. Alle anderen Truppen brauchen Brücken. Truppen in eigenen Orten oder neben Bunkern graben sich ein und stecken 35 % weniger Schaden weg.</li>
        <li><b>Sanitäter:</b> Der <b>Sanitätertrupp</b> heilt laufend die verwundetste eigene Truppe in seiner Nähe und kratzt auch die Moral hoch. Panzer repariert er nicht. Er greift niemals von selbst an und bekommt auch keinen Angriffsbefehl. Briten: Feldsanitäter (RAMC), Kanada: Feldsanitäter, USA: Medic-Trupp.</li>
        <li><b>Wache:</b> Stehende Truppen ohne Marschbefehl greifen von selbst an, sobald ein Feind in ihre Sichtweite kommt. Die Verfolgung endet, sobald der Feind unterm Nebel verschwindet. Eingegrabene Truppen und Bunker-Besatzungen halten ihre Stellung, Sanitäter, Haubitzen und der Kommandant greifen nie von selbst an.<!-- V22ah: Wache in der Anleitung erklaert --></li>
        <li><b>Sammelpunkt:</b> Im Bau-Fenster der Kaserne oder Werkstatt den Knopf <b>Sammelpunkt</b> antippen und einen Ort auf der Karte wählen. Frisch gebaute Truppen laufen zuerst dorthin. Der gestrichelte Kreis zeigt den Punkt an.<!-- V22ah: Sammelpunkt in der Anleitung erklaert --></li>
        <li><b>Neue Landschaften:</b> elf Kartentypen: Flussland, Seenplatte, Waldland, Bergland, Steppe, Küstenland, Polderland, Heide und Moor, <b>Heckenland</b> (Bocage: Heckenreihen als Deckung, Bäche zwischen den Feldern), <b>Ruinenstadt</b> (Straßengitter und Trümmerhaufen, Häuserkampf) und <b>Winterland</b> (Schnee und zugefrorene Seen). Jede Karte bleibt garantiert begehbar.<!-- V22ai: neue Landschaften in der Anleitung erklaert --></li>

        <li><b>Wachturm mit Wache:</b> Eine Truppe im Wachturm steht oben als Wache auf der Plattform, der Bunker zeigt sein MG in der Scharte und die Pioniere tragen die Maschinenpistole.<!-- V22aj: Wache, Bunker-MG und Pioniere mit MP in der Anleitung erklaert --></li>
        <li><b>Nebengebäude und Depot:</b> Das <b>Nebengebäude</b> ist ein kleiner Schuppen (BAU-Knopf): eigene Truppen in 70 m erhalten 20 % Deckung. Das <b>Nachschubhaus</b> sieht jetzt als Depot aus (Rolltor, Kisten, Fass), die <b>Werkstatt</b> trägt das Pultdach der Fabrik und am Hauptquartier steht eine Funk-Antenne.<!-- V22ak: Nebengebaeude, Depot, Fabrik-Dach und HQ-Antenne in der Anleitung erklaert --></li><li><b>Jeep, Spähwagen und schwerer Panzer:</b> Die <b>Werkstatt</b> baut drei neue Fahrzeuge aus dem 3D-Betrachter: den <b>Jeep</b> (160 🔩 · 20 ⛽ · 5 s) ist unbewaffnet, aber am schnellsten und sieht am weitesten, der <b>Spähwagen</b> (140 🔩 · 40 ⛽ · 8 s) trägt ein kleines Geschütz im Drehturm, der <b>schwere Panzer</b> (340 🔩 · 240 ⛽ · 20 s) hat 520 Panzerung und 75 Schaden. Achtung: Ab dem zehnten Gegner-Zug rollt auch ein <b>Tiger I</b> der Wehrmacht aus dem Hauptquartier.<!-- V22al: Jeep, Spaehwagen und schwerer Panzer in der Anleitung erklaert --></li>        <li><b>Kampfpanzer nach Handbuch:</b> Der normale <b>Panzer</b> trägt jetzt die Werte aus dem Front-1944-Handbuch: 280 Panzerung, Kanone mit Reichweite 130, schiesst alle 1,8 Sekunden (40 Schaden), kostet 220 🔩 · 140 ⛽ und steht nach 14 Sekunden in der Werkstatt. Die USA fahren den <b>M4 Sherman</b>, die Briten den <b>Cromwell</b>, die Wehrmacht den <b>Panzer IV</b>.<!-- V22am: Kampfpanzer nach Front-1944-Handbuch in der Anleitung erklaert --></li>
        <li><b>Echte Fahnen und der Panzer als Bild:</b> Manche Geraete wie das iPhone zeigen Fahnen-Emojis nur als GB, CA und US. Deshalb sind die Fahnen jetzt echte kleine Zeichnungen: Union Jack, Ahorn-Blatt und Sternenbanner. Der Kampfpanzer hat in der flachen Karte jetzt auch sein eigenes Bild: <b>Cromwell</b> bei den Briten und Kanadiern, <b>M4 Sherman</b> mit Stern bei den USA, <b>Panzer IV</b> bei der Wehrmacht.<!-- V22an: Echte Fahnen und der Panzer als Bild in der Anleitung erklaert --></li>        <li><b>Artillerie braucht Zielsicht:</b> Die <b>Feldhaubitze</b> feuert sehr weit (300 m), sieht selbst aber nur 2 Felder weit. Feuern kann sie nur auf Ziele, die eigene Truppen sehen. Schick die Infanterie als Vortrupp vor, dann feuert die Artillerie aus der Deckung. Sie folgt Feinden nicht, sondern hält ihre Stellung.</li>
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
      <ul>
        <li><b>Truppe wählen:</b> antippen. Am Computer: Shift-Klick fügt hinzu, Ziehen wählt mehrere, Taste A wählt alles.</li>
        <li><b>Befehl geben:</b> Ziel antippen (Handy) bzw. rechtsklicken (Computer). Auf den Feind tippen = angreifen.</li>
        <li><b>Kamera:</b> ein Finger ziehen (bzw. Pfeiltasten), <b>zwei Finger: Zoom</b>, jetzt bis <b>240 %</b> ran. Am Computer: Mausrad, Tasten + / − oder die Knöpfe rechts. Der Zoom hält die Karte immer im Bild. Minimap antippen = Ansprung.</li>
        <li>Leertaste = Pause.</li>
        <li><b>🔊 Ton:</b> Der Knopf oben schaltet alle Klänge an oder aus. Es gibt Schüsse, Kanonen, Explosionen, den Marsch der Wehrmacht und eine Melodie bei Sieg oder Niederlage. Am iPad startet der Ton mit der ersten Finger-Berührung. Hörst du nichts? Prüfe den Stumm-Modus (Kontrollzentrum) und die Lautstärke des iPads: Ist der iPad stumm, bleibt auch das Spiel stumm.</li>
        <li><b>Leisten:</b> Die <b>Spielübersicht oben</b> kannst du mit ihrem <b>▾-Knopf</b> verkleinern (sinnvoll, wenn du oben im Norden startest und mehr Karte sehen willst). Mit dem kleinen <b>▲-Knopf</b> rechts oben holst du sie zurück. Die untere Leiste wird über ihren eigenen <b>▾-Knopf</b> schlank.</li>
      </ul>
      <h2>NACHSCHUB</h2>
      <ul>
        <li><b>🔩 Munition</b> und <b>⛽ Treibstoff</b> wachsen langsam von selbst: 2 🔩 + 0,5 ⛽ pro Sekunde, je eigenem Ort +3,5 🔩 und +1,0 ⛽.</li>
        <li>Knopf <b>BAU</b> unten: Das Hauptquartier baut <b>Gebäude</b> auf freiem Platz nahe eigener Truppen oder Orte (220 m): <b>Nachschubhaus</b> (120🔩/40⛽, liefert +2,0 🔩 und +0,7 ⛽ pro Sekunde), <b>Kaserne</b> (150🔩/50⛽, baut Einheiten), <b>Werkstatt</b> (100🔩/30⛽, baut und repariert Fahrzeuge). Das Fenster schließt sich, sobald du die Karte antippst (oder ✕).</li>
<li><b>Gebäude antippen</b> (ohne ausgewählte Truppe): Die <b>Kaserne</b> baut Schützen (100🔩/10⛽), MG (150🔩/15⛽), Panzerabwehr (130🔩/25⛽), Sanitäter (120🔩/15⛽), Pioniertrupp (110🔩/15⛽). Die <b>Werkstatt</b> baut Panzer (220🔩/120⛽), Haubitze (210🔩/30⛽, weitreichendes Feuer, langsam), Buffalo-LVT (190🔩/70⛽, schwimmt durch Flüsse und Seen) und repariert eigene Fahrzeuge im Umkreis 110 m (8 HP pro Sekunde). Antippen der Bauzeile bricht ab und erstattet die Kosten.</li>
<li><b>Pioniertrupp</b> (in der Kaserne): wähle ihn an und stelle damit <b>Bunker</b> (120🔩/40⛽, 50 % Schutz) oder <b>Wachturm</b> (90🔩/25⛽) in Auftrag. Er läuft erst zur Baustelle (🔨) und errichtet das Bauwerk, sobald er höchstens 2 Felder davon entfernt steht. Auf den Wachturm kann eine Fuß-Truppe: sie sieht und schießt 35 % weiter und hat 40 % Schutz.</li>
        <li>Eroberte Orte bringen einmalig <b>150 🔩 und 40 ⛽ Beute</b>.</li>
        <li>Für den Truppenbau brauchst du eine eigene <b>Kaserne</b> (Einheiten) und eine <b>Werkstatt</b> (Fahrzeuge). Am Anfang stehen beide am Brückenkopf. Die Wehrmacht baut weiterhin in ihrem Hauptquartier (nur sichtbar, wenn du es erkundet hast).</li>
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
        <li><b>Waffenfarben je Gattung:</b> Kragenspiegel und Helme zeigen die Truppengattung: MG (dunkelblau), Panzerabwehr (braun), Haubitze (blaugrau), Buffalo (marineblau), Kommandant (gold).</li>
        <li><b>Echte Modellnamen je Armee:</b> Im Auswahlfenster und im Bau-Menü stehen die echten Modelle: Briten haben <b>Vickers-MG</b>, <b>PIAT</b> und <b>Cromwell</b>, Kanadier das <b>Ram</b>-Panzergeschütz, die USA <b>Browning-MG</b>, <b>Bazooka</b> und <b>Sherman</b>. Die Wehrmacht hat <b>MG 42</b>, <b>Panzerschreck</b> und <b>Panzer IV</b>.</li>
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
        <li>Die <b>Werkstatt</b> (100 🔩, 30 ⛽) steht wie ein Bunker am Rand deiner Stellung. Sie repariert <b>Fahrzeuge</b>: Panzer, Haubitzen und Buffalo im Umkreis 110 m bekommen 8 Kraftpunkte pro Sekunde zurück, ein Schraubenschlüssel-Schild zeigt den Ort.</li>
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
      <div class="sub" style="margin-top:8px;margin-bottom:10px;font-size:11px">Spiel-Stand: V22ao · 5. Dezember 2026</div>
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
  mg:{key:'mg',  name:'MG-Team',       pl:3, hp:72,  dmg:9,  rg:160, sp:42, cd:2.2, rng:true, sight:6},
  at:{key:'at',  name:'Panzerabwehr',  pl:2, hp:90,  dmg:34, rg:60,  sp:38, cd:2.4, rng:true, vsVeh:2.2, sight:5},
  tank:{key:'tank',name:'Panzer',       pl:1, hp:280, dmg:40, rg:130, sp:34, cd:1.8, rng:true, veh:true, sight:5}, // V22am: der Kampfpanzer nach dem Handbuch: 280 Panzerung, Reichweite 130, Takt 1,8
  jeep:{key:'jeep',name:'Jeep',        pl:1, hp:110, dmg:0,  rg:0,   sp:62, cd:2.0, rng:false, veh:true, noAggro:true, sight:8}, // V22al: der geländegängige Aufklärer aus dem 3D-Betrachter, unbewaffnet, am schnellsten und mit dem weitesten Blick
  car:{key:'car',  name:'Spähwagen',   pl:1, hp:150, dmg:12, rg:110, sp:48, cd:1.8, rng:true, veh:true, vsVeh:0.5, sight:8}, // V22al: der gepanzerte Späher mit kleinem Drehturm, nach dem Vorbild M8 Greyhound, Daimler und Fox
  htank:{key:'htank',name:'Schwerer Panzer', pl:1, hp:520, dmg:75, rg:155, sp:22, cd:3.2, rng:true, veh:true, vsVeh:2.0, sight:4}, // V22al: der Koloss mit der schweren Kanone wie im Handbuch: 520 Panzerung, 75 Schaden, langsam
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
  tank:{mun:220, fuel:140, t:14}, // V22am: Handbuch: 220 Munition, 140 Treibstoff, 14 Sekunden
  art: {mun:210, fuel:30,  t:14},
  lvt: {mun:190, fuel:70,  t:12},
  jeep: {mun:160, fuel:20,  t:5}, // V22al: Handbuch: 160 Munition, 20 Treibstoff, 5 Sekunden
  car:  {mun:140, fuel:40,  t:8}, // V22al: Handbuch: 140 Munition, 40 Treibstoff, 8 Sekunden
  htank:{mun:340, fuel:240, t:20}, // V22al: Handbuch: 340 Munition, 240 Treibstoff, 20 Sekunden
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
const PROD_W=['jeep','car','tank','htank','art','lvt']; // V22al: die Werkstatt baut alle Fahrzeuge und die gezogenen Geschuetze, vom Jeep bis zum schweren Panzer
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
    const nq=makeSquad(S,'p',it.key,b.x+36,b.y+16);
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
    time:0, sid:1, speed:1, pause:false, over:null, aiT:0, aiWav:26, // V22af: erste Wehrmacht-Gruppe kommt nach 26 Sekunden
    routed:{p:0,e:0}, pReinf:0, eReinf:0, fac:'british', diff:1.0, weather:WEATHERS[Math.floor(mulberry32(((seed||11)*2654435761)>>>0)()*WEATHERS.length)],
    mun:300, fuel:80, emun:260, efuel:70, prod:[], eprod:null, rally:{}, // V22ah: Sammelpunkte je Gebaeude (kas/werk)
    fog:new Uint8Array(MW*MH), bunkers:[], werks:[], houses:[], kasernes:[], towers:[], nebens:[], hero:'' };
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
  else if(nearNeben(S,def)) dmg*=0.8; // V22ak: 20 % Deckung neben dem eigenen Nebengebaeude, stapelt nicht mit Bunker oder Erddeckung
  const H=(att.side==='p'&&att.key!=='cmd')?heroOf(S):null;
  if(H&&Math.hypot(att.x-H.x,att.y-H.y)<=230) dmg*=1.2; // Offiziers-Bonus
  let mord=dmg/def.maxhp*46;
  if(S.form[att.side]==='wedge') mord*=1.3;
  def.hp-=dmg; def.morale-=mord;
  sndBattle(att); // V21: Feuer-Klang
  if(att.k.rng) S.arrows.push({x0:att.x,y0:att.y,x1:def.x,y1:def.y,t:0,dur:0.4});
  else S.sparks.push({x:(att.x+def.x)/2,y:(att.y+def.y)/2,t:0,dur:0.28,col:'hit',x0:att.x,y0:att.y,x1:def.x,y1:def.y}); // V22n: Schuetze und Ziel fuer den Feuerstrahl in der Raum-Ansicht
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
        if(!sq.k.noAggro&&!sq.k.hold&&!sq.inBun&&!sq.path&&!sq.dug&&sq.key!=='cmd'){ // V22ah: Wache: stehende Truppen ohne Marschbefehl greifen Feinde in Sichtweite von selbst an
          const wn=nearestFoe(S,sq,sightOf(S,sq)*TILE); // V22ah: Sichtweite ist der Angriffs-Radius, der Nebel bleibt erhalten
          if(wn&&sideSees(S,sq.side,wn.x,wn.y)){ sq.foeId=wn.id; sq.chaseT=0; sq.watch=true; }
        }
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
    const kinds=['inf','mg','inf','at','tank','inf','art','inf','lvt','htank','medi']; // V22al: ab dem zehnten Zug faehrt ein Tiger I aus, danach im Wechsel weiter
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
const NP={mun:60, fuel:15};   // V22ak: Nebengebaeude (Deckungs-Schuppen)
const NP_R=70;                // V22ak: Deckungs-Radius des Nebengebaeudes in Welt-Einheiten
function makeHouse(S,side,x,y){ const h={x:x,y:y,side:side}; S.houses.push(h); return h; }
function makeKaserne(S,side,x,y){ const k={x:x,y:y,side:side}; S.kasernes.push(k); return k; }
function makeTower(S,side,x,y){ const t={x:x,y:y,side:side,occ:null,tower:true}; S.towers.push(t); return t; }
function makeNeben(S,side,x,y){ const nb={x:x,y:y,side:side}; S.nebens.push(nb); return nb; } // V22ak: der Schuppen entsteht und gibt nebenan 20 % Deckung
function nearNeben(S,sq){ // V22ak: deckt nur die eigene Seite, nur im Deckungs-Radius
  for(const nb of (S.nebens||[])){ if(nb.side===sq.side&&!sq.dead&&!sq.gone&&Math.hypot(nb.x-sq.x,nb.y-sq.y)<=NP_R) return nb; }
  return null;
}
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
const HKIND={inf:null, mg:'#54596b', at:'#6e4a3c', art:'#3f566b', lvt:'#3e6478', cmd:'#caa969', car:'#54604b', htank:'#464a52'}; // V22al: der kleine Drehturm des Spähwagens und der grosse Turm des schweren Panzers
// Modellnamen je Armee: zeigen sich im Auswahlfenster, im Bau-Menue und in Meldungen
const FMODS={
  british:{inf:'Schützentrupp', mg:'Vickers-MG', at:'PIAT-Trupp', tank:'Cromwell', art:'25-Pfünder-Haubitze', lvt:'Buffalo-LVT', medi:'Feldsanitäter (RAMC)', pionier:'Pioniertrupp', cmd:'Kommandant', jeep:'Jeep', car:'Daimler-Spähwagen', htank:'Churchill'}, // V22al
  canada: {inf:'Schützentrupp', mg:'Vickers-MG', at:'PIAT-Trupp', tank:'Ram-Panzer', art:'25-Pfünder-Haubitze', lvt:'Buffalo-LVT', medi:'Feldsanitäter', pionier:'Pioniertrupp', cmd:'Kommandant', jeep:'Jeep', car:'Fox-Spähwagen', htank:'Churchill'}, // V22al
  usa:    {inf:'Schützentrupp', mg:'Browning-MG', at:'Bazooka-Trupp', tank:'M4 Sherman', art:'105-mm-Haubitze', lvt:'Buffalo-LVT', medi:'Medic-Trupp', pionier:'Pioniertrupp', cmd:'Kommandant', jeep:'Willys Jeep', car:'M8 Greyhound', htank:'M26 Pershing'}
};
const WMODS={inf:'Schützentrupp', mg:'MG 42', at:'Panzerschreck', tank:'Panzer IV', art:'10,5-cm-leFH', lvt:'LVT (Beute)', medi:'Krankenträger', pionier:'Piopatrulle', cmd:'Kommandant', jeep:'Kübelwagen', car:'Sd.Kfz. 250', htank:'Tiger I'}; // V22al: der schwere Panzer der Wehrmacht ist der Tiger I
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
  const houses=[[-58,-8],[0,-40],[58,-4],[-30,26],[24,28]]; // V22a: grosser Grundriss, alle Haeuser mit Abstand
  for(const h of houses){
    const hx=cx+h[0], hy=cy+h[1], w=34+rnd()*8, hh=20+rnd()*6; // V22a: Haeuser deutlich groesser als die Figuren
    if(isW){ // V17: Blockhuette: Holz-Balken, warmes Fenster, Schneedach
      c.fillStyle='rgba(15,20,22,0.35)'; c.fillRect(hx-2,hy+hh-3,w+4,6)
      c.fillStyle='#9a7648'; c.fillRect(hx,hy,w,hh);
      c.strokeStyle='rgba(70,52,30,0.6)'; c.lineWidth=1;
      for(let b2=1;b2<4;b2++){ c.beginPath(); c.moveTo(hx,hy+b2*hh/4); c.lineTo(hx+w,hy+b2*hh/4); c.stroke(); }
      const rg=c.createLinearGradient(hx,hy-11,hx,hy);
      rg.addColorStop(0,'#e8eef2'); rg.addColorStop(1,'#c6d2d8');
      c.fillStyle=rg;
      c.beginPath(); c.moveTo(hx-3,hy); c.lineTo(hx+w/2,hy-12); c.lineTo(hx+w+3,hy); c.closePath(); c.fill();
      c.fillStyle='rgba(255,245,250,0.95)'; c.fillRect(hx-3,hy-2,w+6,2);
      if(((hx*3+hy*7)|0)&1){ c.fillStyle='#ffd58c'; c.fillRect(hx+w*0.3,hy+4,4,5);
        c.strokeStyle='rgba(60,45,25,0.7)'; c.lineWidth=1; c.strokeRect(hx+w*0.3,hy+4,4,5); }
    } else {
      c.fillStyle='rgba(20,24,14,0.35)'; c.fillRect(hx-2,hy+hh-3,w+4,6)
      c.fillStyle='#c9b592'; c.fillRect(hx,hy,w,hh);
      const rg=c.createLinearGradient(hx,hy-11,hx,hy);
      rg.addColorStop(0, t.hq?'#8d6b4f':'#a1523d'); rg.addColorStop(1,'#6e3f30');
      c.fillStyle=rg;
      c.beginPath(); c.moveTo(hx-3,hy); c.lineTo(hx+w/2,hy-12); c.lineTo(hx+w+3,hy); c.closePath(); c.fill();
      c.fillStyle='rgba(255,220,150,0.5)'; c.fillRect(hx+w*0.3,hy+4,4,5);
      // V19: Truember und Brandflecken um das Haus
      c.fillStyle='rgba(90,84,72,0.6)';
      for(let r2=0;r2<3;r2++){ c.fillRect(hx-4+rnd()*(w+8),hy+hh-1+rnd()*4,2.5,2); }
      if(rnd()<0.4){ c.fillStyle='rgba(30,26,20,0.30)'; c.beginPath(); c.ellipse(hx+w*0.5,hy+hh+3,w*0.7,4,0,0,7); c.fill(); }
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
  } else { // V22al: der schwere Panzer, breiter als der Kampfpanzer, mit langem Rohr
    c.fillStyle='#2e2b24'; c.fillRect(-16,-9.5,32,4); c.fillRect(-16,5.5,32,4); // die breiten Ketten
    c.strokeStyle='rgba(150,144,130,0.55)'; c.lineWidth=1.5;
    for(let i22al=-14;i22al<15;i22al+=4){ c.beginPath(); c.arc(i22al,-7.5,1.8,0,7); c.stroke(); c.beginPath(); c.arc(i22al,7.5,1.8,0,7); c.stroke(); } // die Stützrollen im Laufwerk
    c.fillStyle=hg; cRoundRect(c,-15,-7,30,14,3); c.fill(); // die hohe Wanne
    c.fillStyle=HKIND.htank; c.beginPath(); c.arc(-1,0,6.8,0,7); c.fill(); // der grosse Turm
    c.strokeStyle=pal.weapon; c.lineWidth=2.6; c.beginPath(); c.moveTo(4,0); c.lineTo(21,0); c.stroke(); // das lange Rohr weit vorn
    c.fillStyle=pal.weapon; c.fillRect(20,-1.7,3.4,3.4); // die dicke Mündung
    c.strokeStyle='rgba(255,246,214,0.25)'; c.lineWidth=1.2; c.beginPath(); c.moveTo(-15,-7); c.lineTo(15,-7); c.stroke(); // der helle Schein auf der Kante
  }
}
function drawTank22an(c,sq,pal){ // V22an: der Kampfpanzer als echtes flaches Bild nach dem 3D-Betrachter, V22ao: der Cromwell neu nach dem Panzer-Bild des Nutzers mit Kasten-Turm, weissem Kreis am Rohr und sechs Rollen
  c.fillStyle='rgba(15,18,10,0.32)'; c.beginPath(); c.ellipse(3,8,16,6.5,0,0,7); c.fill(); // der Schatten am Boden wie bei allen Fahrzeugen
  const hg=c.createLinearGradient(0,-7,0,7);
  hg.addColorStop(0,pal.cloth2); hg.addColorStop(1,pal.cloth);
  c.fillStyle='#2e2b24'; c.fillRect(-15,-9.4,30,4.2); c.fillRect(-15,5.2,30,4.2); // die Ketten links und rechts
  c.strokeStyle='rgba(150,144,130,0.55)'; c.lineWidth=1.4; // die Rollen im Laufwerk
  if(sq.side==='e'){ // der Panzer IV der Wehrmacht: Antriebsrad vorne im Bug, Leitrolle hinten, fuenf Rollen, Schuerzen ueber den Ketten
    c.beginPath(); c.arc(11.5,-7.3,2.3,0,7); c.stroke(); c.beginPath(); c.arc(11.5,7.3,2.3,0,7); c.stroke(); // das grosse Antriebsrad vorne
    c.beginPath(); c.arc(-11.5,-7.3,1.8,0,7); c.stroke(); c.beginPath(); c.arc(-11.5,7.3,1.8,0,7); c.stroke(); // die Leitrolle hinten
    for(let r22an=-6;r22an<=6;r22an+=3){ c.beginPath(); c.arc(r22an,-7.3,1.5,0,7); c.stroke(); c.beginPath(); c.arc(r22an,7.3,1.5,0,7); c.stroke(); } // die fuenf Rollen in der Mitte
    c.fillStyle=hg; cRoundRect(c,-13.5,-6.8,27,13.6,2); c.fill(); // die graue Wanne
    c.fillStyle='rgba(70,70,68,0.9)'; c.fillRect(-13.5,-9.6,27,2.2); c.fillRect(-13.5,7.4,27,2.2); // die Schuerzen ueber den Ketten
    c.fillStyle='#3A3A3A'; c.beginPath(); c.arc(-0.5,0,5.4,0,7); c.fill(); // der Rundturm in der Mitte
    c.fillStyle='rgba(120,120,116,0.8)'; c.beginPath(); c.arc(-0.5,-1.4,1.4,0,7); c.fill(); // die Kuppel auf dem Turm
    c.strokeStyle=pal.weapon; c.lineWidth=2.2; c.beginPath(); c.moveTo(3,0); c.lineTo(18,0); c.stroke(); // das lange Rohr
    c.fillStyle=pal.weapon; c.fillRect(17,-1.6,3.2,3.2); // die verdickte Muendung
    c.strokeStyle='rgba(255,246,214,0.25)'; c.lineWidth=1; c.beginPath(); c.moveTo(-13.5,-6.8); c.lineTo(13.5,-6.8); c.stroke(); // der helle Schein auf der Kante
  } else if(S.fac==='usa'){ // der M4 Sherman der USA: hohe Wanne, groesstes Rad vorne, kleiner Rang-Stern, Turm vor der Mitte
    c.beginPath(); c.arc(10.5,-7.3,2.6,0,7); c.stroke(); c.beginPath(); c.arc(10.5,7.3,2.6,0,7); c.stroke(); // das groesste Rad vorne
    c.beginPath(); c.arc(-11,-7.3,1.4,0,7); c.stroke(); c.beginPath(); c.arc(-11,7.3,1.4,0,7); c.stroke(); // die kleine Rolle hinten
    for(let r22b=-5;r22b<=5;r22b+=2.5){ c.beginPath(); c.arc(r22b,-7.3,1.5,0,7); c.stroke(); c.beginPath(); c.arc(r22b,7.3,1.5,0,7); c.stroke(); }
    c.fillStyle=hg; cRoundRect(c,-13.5,-7,27,14,2.5); c.fill(); // die hohe Wanne, das Heck steht hoch an
    c.fillStyle=pal.cloth2; cRoundRect(c,5,-6.5,8,13,1.5); c.fill(); // die Fahrerhaube vorne auf dem Bug
    c.fillStyle='#5d7a1f'; c.beginPath(); c.arc(2,0,5.2,0,7); c.fill(); // der Turm vor der Mitte
    c.strokeStyle=pal.weapon; c.lineWidth=2.2; c.beginPath(); c.moveTo(6,0); c.lineTo(16,0); c.stroke(); // das mittellange Rohr
    c.fillStyle='#f2f2f0'; c.beginPath(); // der kleine Rang-Stern auf der Wanne
    for(let i22st=0;i22st<5;i22st++){ const aA22=-Math.PI/2+i22st*2*Math.PI/5, aB22=aA22+Math.PI/5; c.lineTo(-8+Math.cos(aA22)*3, Math.sin(aA22)*3); c.lineTo(-8+Math.cos(aB22)*1.2, Math.sin(aB22)*1.2); }
    c.closePath(); c.fill();
    c.strokeStyle='rgba(255,246,214,0.25)'; c.lineWidth=1; c.beginPath(); c.moveTo(-13.5,-6.8); c.lineTo(13.5,-6.8); c.stroke(); // der helle Schein auf der Kante
  } else { // V22ao: der Cromwell der Briten und Kanadier genau nach dem Panzer-Bild des Nutzers: schlanker Kasten-Koerper, Kasten-Turm mit Luke, weisser Kreis am Rohr-Ansatz, sechs Rollen je Seite
    c.fillStyle='#2e2b24'; c.fillRect(-14,-6.2,28,2.6); c.fillRect(-14,3.6,28,2.6); // die Ketten als schmale dunkle Baender wie im Bild
    for(let r22d=-8.75;r22d<=8.75;r22d+=3.5){ c.fillStyle='#4a473f'; c.beginPath(); c.arc(r22d,-4.9,1,0,7); c.fill(); c.strokeStyle='rgba(150,144,130,0.55)'; c.lineWidth=0.9; c.stroke(); c.fillStyle='#4a473f'; c.beginPath(); c.arc(r22d,4.9,1,0,7); c.fill(); c.stroke(); } // die sechs Rollen je Seite wie im Bild
    c.fillStyle=hg; cRoundRect(c,-13.5,-4.8,27,9.6,1.4); c.fill(); // die flache Wanne wie im Bild
    c.strokeStyle='rgba(30,26,18,0.3)'; c.lineWidth=0.8; c.stroke(); // die dunkle Kante um die Wanne
    c.fillStyle=pal.cloth2; cRoundRect(c,9.5,-4.8,4,9.6,1.2); c.fill(); // die geneigte Frontplatte vorne
    c.fillStyle=pal.helm; cRoundRect(c,-5.8,-5,10.8,10,1.6); c.fill(); // der Kasten-Turm wie im Bild statt der runden Wulst
    c.strokeStyle='rgba(30,26,18,0.3)'; c.lineWidth=0.8; c.stroke(); // die dunkle Kante um den Kasten-Turm
    c.fillStyle=pal.cloth2; c.beginPath(); c.arc(-1.2,-5,1.5,Math.PI,Math.PI*2); c.fill(); // die Luke oben auf dem Turm wie im Bild
    c.fillStyle='#f2f2ec'; c.beginPath(); c.arc(4.6,0,1.3,0,7); c.fill(); // der weisse Kreis am Rohr-Ansatz wie im Bild
    c.strokeStyle=pal.weapon; c.lineWidth=1.8; c.beginPath(); c.moveTo(4.6,0); c.lineTo(15,0); c.stroke(); // das duenne Rohr, es ragt kaum ueber die Wanne hinaus
    c.strokeStyle='rgba(200,195,180,0.6)'; c.lineWidth=0.9; c.beginPath(); c.moveTo(-4.6,-5); c.lineTo(-6.2,-9.5); c.stroke(); // die Antenne hinten am Turm wie im Bild
    c.strokeStyle='rgba(255,246,214,0.25)'; c.lineWidth=1; c.beginPath(); c.moveTo(-13,-4.8); c.lineTo(13,-4.8); c.stroke(); // der helle Schein auf der Kante der schlanken Wanne
  }
}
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
    if(sq.key==='tank'){ drawTank22an(c,sq,pal); } // V22an: der Kampfpanzer zeichnet sein eigenes Bild wie im Betrachter
    else if(sq.key==='jeep'||sq.key==='car'||sq.key==='htank'){ drawVeh22al(c,sq,pal); } // V22al: die drei neuen Fahrzeuge zeichnen ihr eigenes Bild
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
    if(sq.key==='lvt'){ // Schwimmpanzer: hohe Bordwand und Laderampe vorn
      c.strokeStyle=pal.weapon; c.lineWidth=1.4; c.strokeRect(-16,-7.5,32,15);
      c.fillStyle='rgba(230,225,205,0.35)'; c.fillRect(8,-5.5,7,11);
      c.strokeStyle='rgba(90,130,150,0.9)'; c.lineWidth=1;
      c.beginPath(); c.arc(-11,-3,1.4,0,7); c.arc(-11,3,1.4,0,7); c.stroke();
    }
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
        c.lineTo(fx+Math.cos(a2)*(sq.key==='at'?13:10), fy+Math.sin(a2)*(sq.key==='at'?13:10)); c.stroke();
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
  }
  for(const w of S.werks){
    if(w.side==='e'&&!(tileFog(S,Math.floor(w.x/TILE),Math.floor(w.y/TILE))&2)) continue;
    drawWerk(ctx,w);
  }
  for(const h of S.houses){
    if(h.side==='e'&&!(tileFog(S,Math.floor(h.x/TILE),Math.floor(h.y/TILE))&2)) continue;
    drawHouse(ctx,h);
  }
  for(const k of S.kasernes){
    if(k.side==='e'&&!(tileFog(S,Math.floor(k.x/TILE),Math.floor(k.y/TILE))&2)) continue;
    drawKaserne(ctx,k);
  }
  for(const nb of (S.nebens||[])){ // V22ak: die Nebengebaeude in der flachen Karte
    if(nb.side==='e'&&!(tileFog(S,Math.floor(nb.x/TILE),Math.floor(nb.y/TILE))&2)) continue;
    drawNeben(ctx,nb);
  }
  for(const t of S.towers){
    if(t.side==='e'&&!(tileFog(S,Math.floor(t.x/TILE),Math.floor(t.y/TILE))&2)) continue;
    drawTower(ctx,t);
  }
  for(const sq of drawList) drawSquad(ctx,sq);
  drawCmdAura22p(ctx,drawList); // V22p: die goldene Raute ueber der Truppe zeigt den Offiziers-Bonus auch in der flachen Karte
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
function drawWerk(c,w){
  const p=worldToScreen(w.x,w.y);
  if(p.x<-60||p.y<-60||p.x>vwpx()+60||p.y>vhpx()+60) return;
  const fs=Math.max(zoom,0.72);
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
  if(p.x<-60||p.y<-60||p.x>vwpx()+60||p.y>vhpx()+60) return;
  const fs=Math.max(zoom,0.72);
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
  if(p.x<-70||p.y<-70||p.x>vwpx()+70||p.y>vhpx()+70) return;
  const fs=Math.max(zoom,0.72);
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
  c.fillStyle=k.side==='p'?'#4a6b8a':'#a45240';
  c.beginPath(); c.moveTo(12,-26); c.lineTo(19,-23.5); c.lineTo(12,-21); c.closePath(); c.fill();
  // Team-Ring
  c.strokeStyle=(k.side==='p')?'rgba(159,194,236,0.85)':'rgba(226,149,131,0.85)';
  c.lineWidth=1.2; c.beginPath(); c.ellipse(0,4,24,12,0,0,7); c.stroke();
  c.restore();
}
function drawNeben(c,nb){ // V22ak: das Nebengebaeude in der flachen Karte: Bretterschuppen mit Pultdach, Kammertuer und Feuerholz
  const p=worldToScreen(nb.x,nb.y);
  if(p.x<-50||p.y<-50||p.x>vwpx()+50||p.y>vhpx()+50) return;
  const fs=Math.max(zoom,0.72);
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
cv.addEventListener('contextmenu',function(e){ e.preventDefault(); });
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
      else pioOrderBuild(PLACINGK==='tower'?'tower':'bunker',w.x,w.y); // V18: Pionier läuft erst hin
      downInfo=null; return;
    }
    const hit=hitSquad(w.x,w.y);
    if(!SEL.length){ // Gebaeude-Prioritaet: Kaserne/Werkstatt/Nachschubhaus ohne Auswahl oeffnen ihr Menue
      const ksT=ownKasAt(S,w.x,w.y), wsT=ownWerkAt(S,w.x,w.y), hsT=ownHouseAt(S,w.x,w.y);
      if(ksT){ openBuildPop('kas'); downInfo=null; return; }
      if(wsT){ openBuildPop('werk'); downInfo=null; return; }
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
let BUIOPEN=false, BARSLIM=false;
let TOPMIN=false; // V18d: Spielübersicht (obere Leiste) verkleinert?
$('btnTopFold').onclick=function(){ // V18d: Uebersicht zu, kleiner Oeffnen-Knopf bleibt
  TOPMIN=true; $('top').style.display='none'; $('btnTopOpen').style.display='block';
};
$('btnTopOpen').onclick=function(){ // V18d: Uebersicht zurueckholen
  TOPMIN=false; $('top').style.display='flex'; $('btnTopOpen').style.display='none';
};
function closeBuildPop(){ BUIOPEN=false; BUILDMODE='hq'; $('buildPop').style.display='none'; $('btnBui').classList.remove('on'); }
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
$('zin').onclick=function(){ applyZoom(1.3); };
$('zout').onclick=function(){ applyZoom(1/1.3); };
// ==== Nachschub: Truppen im Hauptquartier bauen ====
const BNAMES={inf:'Schützen', mg:'MG', at:'Panzerabw.', tank:'Panzer', art:'Haubitze', lvt:'Buffalo', medi:'Sanitäter', pionier:'Pioniere', jeep:'Jeep', car:'Spähwagen', htank:'Schw. Panzer'}; // V22al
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
    add('Kaserne',KP.mun+' 🔩 · '+KP.fuel+' ⛽ · Platz wählen','Kaserne: baut Schützen, MG, Panzerabwehr, Sanitäter, Pioniere.',KP.mun,KP.fuel,startKasPlace);
    add('Werkstatt',WP.mun+' 🔩 · '+WP.fuel+' ⛽ · Platz wählen','Werkstatt: baut und repariert Jeep, Spähwagen, Panzer, schweren Panzer, Haubitzen, Buffalo (110 m).',WP.mun,WP.fuel,startWerkPlace);
    add('Nebengebäude',NP.mun+' 🔩 · '+NP.fuel+' ⛽ · Platz wählen','Nebengebäude: kleiner Schuppen, eigene Truppen daneben erhalten 20 % Deckung (70 m).',NP.mun,NP.fuel,startNebenPlace); // V22ak
  } else if(BUILDMODE==='kas'){
    for(const key of ['inf','mg','at','medi','pionier']){
      const c=PROD[key];
      add(((FMODS[curFac]&&FMODS[curFac][key])||BNAMES[key]),c.mun+' 🔩 · '+c.fuel+' ⛽ · '+c.t+' s','Wird in der Kaserne gebaut.',c.mun,c.fuel,function(){ tryBuild(key); });
    }
    add('📍 Sammelpunkt','Punkt auf der Karte wählen','Frisch gebaute Truppen laufen zuerst dorthin.',0,0,function(){ startRallyPlace(); }).dataset.rally='1'; // V22ah: Sammelpunkt-Knopf der Kaserne
  } else if(BUILDMODE==='werk'){
    for(const key of ['jeep','car','tank','htank','art','lvt']){ // V22al: Jeep und Spähwagen vorn, der schwere Panzer nach dem Kampfpanzer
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
function startPioBuild(kind){
  if(!S||!started) return;
  if(S.over){ pushMsg(S,'Die Schlacht ist entschieden.'); return; }
  const p=pioSel();
  if(!p){ pushMsg(S,'Wähle einen Pioniertrupp, um Bunker oder Wachturm zu bauen.'); return; }
  const cost=(kind==='tower')?TP:BP;
  if(S.mun<cost.mun||S.fuel<cost.fuel){ pushMsg(S,'Nicht genug Munition oder Treibstoff für das Bauwerk.'); return; }
  PLACING=true; PLACINGK=kind;
  closeBuildPop();
  pushMsg(S,'Bauplatz antippen: der Pioniertrupp baut den '+((kind==='tower')?'Wachturm (hohe Sicht, +35 % Reichweite)':'Bunker (50 % Schutz)')+' vor Ort (220 m um eigene Truppen oder Orte). ESC bricht ab.');
}
// V18: Pionier-Bauaufträge: Der Pioniertrupp läuft erst zur Baustelle und errichtet
// das Bauwerk, sobald er höchstens 2 Felder (Umkreis 2) davon entfernt steht.
let PIOBUILD=null; // {kind:'bunker'/'tower', x, y, id}: laufender Bauauftrag
function pioRefund(st){
  if(!PIOBUILD) return;
  const c=(PIOBUILD.kind==='tower')?TP:BP;
  if(st){ st.mun+=c.mun; st.fuel+=c.fuel; }
  PIOBUILD=null;
}
function pioOrderBuild(kind,wx,wy){
  PLACING=false;
  const p=pioSel();
  if(!p){ pushMsg(S,'Wähle einen Pioniertrupp, um Bunker oder Wachturm zu bauen.'); return; }
  if(!canPlaceF(S,wx,wy)){ pushMsg(S,'Hier nicht möglich: zu weit weg oder unpassierbares Gelände.'); return; }
  const cost=(kind==='tower')?TP:BP;
  if(S.mun<cost.mun||S.fuel<cost.fuel){ pushMsg(S,'Nicht genug Munition oder Treibstoff für das Bauwerk.'); return; }
  if(Math.hypot(p.x-wx,p.y-wy)<=2*TILE){ // Pionier steht schon am Bauort: sofort errichten
    S.mun-=cost.mun; S.fuel-=cost.fuel;
    if(kind==='tower') makeTower(S,'p',wx,wy); else makeBunker(S,'p',wx,wy);
    pushMsg(S,(kind==='tower')?'Wachturm errichtet. Eine Fuß-Truppe kann ihn besetzen: sieht und schiesst 35 % weiter, 40 % Schutz.':'Bunker errichtet. Truppen daneben graben sich bald ein.');
    return;
  }
  pioRefund(S); // alten Auftrag erstatten
  S.mun-=cost.mun; S.fuel-=cost.fuel;
  PIOBUILD={kind:kind,x:wx,y:wy,id:p.id};
  commandMove(S,[p.id],wx,wy,'p'); // Pionier läuft zur Baustelle
  pushMsg(S,'Der Pioniertrupp rückt zur Baustelle und errichtet den '+((kind==='tower')?'Wachturm':'Bunker')+', sobald er 2 Felder entfernt steht.');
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
function placeWerk(wx,wy){
  PLACING=false;
  if(!canPlaceF(S,wx,wy)){ pushMsg(S,'Hier nicht möglich: zu weit weg oder unpassierbares Gelände.'); return; }
  if(S.mun<WP.mun||S.fuel<WP.fuel){ pushMsg(S,'Nicht genug Munition oder Treibstoff.'); return; }
  S.mun-=WP.mun; S.fuel-=WP.fuel;
  makeWerk(S,'p',wx,wy);
  pushMsg(S,'Werkstatt errichtet: Panzer, Haubitzen und Buffalo in '+WP_R+' m werden mit '+WP_REP+' HP/s repariert.');
}
function ownWerkAt(S,x,y){
  for(const w of S.werks){ if(w.side==='p'&&Math.hypot(w.x-x,w.y-y)<=26) return w; }
  return null;
}
function ownHouseAt(S,x,y){ for(const h of S.houses){ if(h.side==='p'&&Math.hypot(h.x-x,h.y-y)<=26) return h; } return null; }
function ownKasAt(S,x,y){ for(const k of S.kasernes){ if(k.side==='p'&&Math.hypot(k.x-x,k.y-y)<=26) return k; } return null; }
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
      boxC(V,x0+2,x1-2,yr-1.2,yr+0.4,zm-1.4,zm+1.4,hx('#6e5230')); // der Firstbalken ueber dem Dach wie im Betrachter
      const tor=hx('#4a4038'), lam=hx('#6a563f');
      boxC(V,x0+5,x1-5,y0+0.4,y0+6.2,z1+0.15,z1+0.5,tor); // das breite Rolltor in der Kamera-Wand
      boxC(V,x0+5,x1-5,y0+2.6,y0+3.0,z1+0.2,z1+0.55,lam); boxC(V,x0+5,x1-5,y0+4.7,y0+5.1,z1+0.2,z1+0.55,lam); // die zwei Lamellen des Rolltors
      boxC(V,x1-13,x1-7,y0,y0+4.4,z1+2,z1+7,hx('#8a6a3f')); boxC(V,x1-11,x1-8,y0+4.4,y0+7.2,z1+2.5,z1+5.5,hx('#a5824f')); // der Kistenstapel am Tor
      boxC(V,x0+7,x0+10,y0,y0+3.4,z1+2.5,z1+5.5,hx('#5c4a35')); // das Fass vor dem Rolltor
    } else {
      detailB(V,x0,x1,z0,z1,y0,y1,yr,zm,rpx); // V21q: Firstband, Fenster, Tür, Schornstein
    }
  }
    function townHouseB(V,x,z,w,d,rn){ // V21o: Dorfhäuser, etwas breiter als der gemalte Grundriss, damit die Farbe nie durchschaut; V21v: jede Ortschaft mischt vier Paletten und Höhen
    const PAL=[['#7d7466','#8a5f4a'],['#8a8272','#6d5647'],['#6f6a5e','#96604a'],['#958a76','#5c5852']]; // V21v: vier Haus-Paletten, keine Zwillinge mehr
    const pv=PAL[Math.floor((rn?rn():0)*PAL.length)%PAL.length];
    const wpx=hx(pv[0]), rpx=hx(pv[1]);
    const w2=w+4, d2=d+4, hw=14+(rn?rn():0)*5, hr=8+(rn?rn():0)*4; // V22a: Hoehe wie ein richtiges Haus, weit ueber Figuren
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
  function flagB(V,x,z,t){ // V22c: gehisste Fahne als echter Koerper am Ort, Farbe nach Besitzer, Tuch in drei Segmenten
    const gy=hAt(x,z), pc=(t&&t.owner==='p')?hx(FACTIONS[S.fac].tint):hx('#a33c2e');
    boxC(V,x-1.1,x+1.1,gy,gy+27,z-1.1,z+1.1,[0.23,0.21,0.17]);
    quadC(V,[x+1,gy+17,z].concat(pc),[x+6,gy+18,z-1.6].concat(pc),[x+6,gy+25,z-1.6].concat(pc),[x+1,gy+24,z].concat(pc));
    quadC(V,[x+6,gy+18,z-1.6].concat(pc),[x+11,gy+19,z].concat(pc),[x+11,gy+26,z].concat(pc),[x+6,gy+25,z-1.6].concat(pc));
    quadC(V,[x+11,gy+19,z].concat(pc),[x+15,gy+20,z+1.6].concat(pc),[x+15,gy+27,z+1.6].concat(pc),[x+11,gy+26,z].concat(pc));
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
    const x0=x-17,x1=x+17,z0=z-13,z1=z+13,yw=gy+10,yb=gy+16.5; // V22ak: das Pultdach faellt nach Westen ab, die Ostwand steht hoch wie die Fabrik im Betrachter
    shadowQ(V,x,z,44,34);
    const wN=mulC(wall,1.14), wS=mulC(wall,0.66), rN=mulC(roof,1.15), rS=mulC(roof,0.58), rW=mulC(roof,0.85);
    quadC(V,[x0,gy,z0].concat(wN),[x1,gy,z0].concat(wN),[x1,yb,z0].concat(wN),[x0,yw,z0].concat(wN)); // die Nordwand schliesst bis zur schraegen Dachkante
    quadC(V,[x0,gy,z1].concat(wS),[x0,yw,z1].concat(wS),[x1,yb,z1].concat(wS),[x1,gy,z1].concat(wS)); // die Suedwand ebenfalls
    quadC(V,[x0,gy,z0].concat(wN),[x0,yw,z0].concat(wN),[x0,yw,z1].concat(wN),[x0,gy,z1].concat(wN)); // die niedrige Westwand
    quadC(V,[x1,gy,z0].concat(wS),[x1,gy,z1].concat(wS),[x1,yb,z1].concat(wS),[x1,yb,z0].concat(wS)); // der hohe Ost-Giebel
    quadC(V,[x0,yw,z0].concat(rN),[x0,yw,z].concat(rN),[x1,yb,z].concat(rN),[x1,yb,z0].concat(rN)); // das Pultdach: Nord-Haelfte hell
    quadC(V,[x0,yw,z].concat(rS),[x0,yw,z1].concat(rS),[x1,yb,z1].concat(rS),[x1,yb,z].concat(rS)); // das Pultdach: Sued-Haelfte dunkel
    const zf=z1+0.35, dk=[0.10,0.11,0.13], gl=[1.0,0.85,0.4];
    quadC(V,[x-8,gy+0.5,zf].concat(dk),[x+8,gy+0.5,zf].concat(dk),[x+8,gy+7,zf].concat(dk),[x-8,gy+7,zf].concat(dk));
    quadC(V,[x+9,gy+3,zf].concat(gl),[x+15,gy+3,zf].concat(gl),[x+15,gy+9,zf].concat(gl),[x+9,gy+9,zf].concat(gl));
    const wing=hx('#8a7452'), kran=hx('#4a3f2e');
    boxB(V,x-21,z,12,14,7,wing);
    boxC(V,x+17,x+19,gy+6,gy+19,z-1,z+1,kran);
    boxC(V,x+17,x+31,gy+17.5,gy+19,z-1,z+1,kran);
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
    figK(V,Q,0,0,'stand',py-0.9,uni,hel,skn,(o.side==='e')?'wm':(S.fac==='usa'?'us':'brit'),'waffe',x*7.31+z*3.7,0,null);
    if(t.mgF&&typeof S.time==='number'&&(S.time-t.mgF)<0.1){ // V22aj: das Gewehr der Wache blitzt, sobald sie eben gefeuert hat
      const fz2=z+19.8, fy2=py+25.8, g1=hx('#ffd76a'), g2=hx('#fff3c4');
      tri(V,x,fy2,fz2,g1[0],g1[1],g1[2], x+2.2,fy2+1.1,fz2,g1[0],g1[1],g1[2], x,fy2+2.9,fz2,g2[0],g2[1],g2[2]);
      tri(V,x,fy2,fz2,g1[0],g1[1],g1[2], x,fy2+2.9,fz2,g2[0],g2[1],g2[2], x-2.2,fy2+1.1,fz2,g1[0],g1[1],g1[2]);
    }
  }
  function mgB(V,b){ // V22aj: das MG des Bunkers steckt in der Scharte und blitzt beim Feuern wie im 3D-Betrachter
    const x=b.x, z=b.y, gy=hAt(x,z)-1, st=hx('#3f4348');
    boxC(V,x-0.45,x+0.45,gy+3.6,gy+4.2,z+8.6,z+16.0,st); // das Rohr durch die Scharte nach Sueden
    boxC(V,x-1.2,x+1.2,gy+3.35,gy+4.45,z+8.6,z+11.0,mulC(st,1.3)); // der Lauf-Mantel mit den Kuehlrippen hinter der Scharte
    boxC(V,x-1.0,x+1.0,gy+1.7,gy+3.35,z+8.4,z+9.6,mulC(st,0.72)); // der Untersatz traegt das MG hinter der Wand
    if(b.mgF&&typeof S.time==='number'&&(S.time-b.mgF)<0.1){ // V22aj: der Muendungs-Blitz am Rohr, solange die Besatzung eben gefeuert hat
      const fz2=z+16.6, fy2=gy+3.9, g1=hx('#ffd76a'), g2=hx('#fff3c4');
      tri(V,x,fy2,fz2,g1[0],g1[1],g1[2], x+2.6,fy2+1.3,fz2,g1[0],g1[1],g1[2], x,fy2+3.4,fz2,g2[0],g2[1],g2[2]);
      tri(V,x,fy2,fz2,g1[0],g1[1],g1[2], x,fy2+3.4,fz2,g2[0],g2[1],g2[2], x-2.6,fy2+1.3,fz2,g1[0],g1[1],g1[2]);
    }
  }
  function nebenB(V,nb){ // V22ak: das Nebengebaeude wie im 3D-Betrachter: kleiner Bretterschuppen mit Pultdach, Kammertuer und Feuerholz vor der Kamera-Seite
    const wall=hx(nb.side==='p'?'#7a6f5c':'#6b6152'), roof=hx(nb.side==='p'?'#8a7a5e':'#7c6d55');
    const x=nb.x, z=nb.y, gy=hAt(x,z)-1;
    const x0=x-12,x1=x+12,z0=z-9,z1=z+9,yw=gy+7,yb=gy+10.5; // 24 auf 18 Welt-Einheiten, das Dach faellt nach Westen ab
    shadowQ(V,x,z,30,22);
    const wN=mulC(wall,1.14), wS=mulC(wall,0.66), rN=mulC(roof,1.15), rS=mulC(roof,0.58);
    quadC(V,[x0,gy,z0].concat(wN),[x1,gy,z0].concat(wN),[x1,yb,z0].concat(wN),[x0,yw,z0].concat(wN));
    quadC(V,[x0,gy,z1].concat(wS),[x0,yw,z1].concat(wS),[x1,yb,z1].concat(wS),[x1,gy,z1].concat(wS));
    quadC(V,[x0,gy,z0].concat(wN),[x0,yw,z0].concat(wN),[x0,yw,z1].concat(wN),[x0,gy,z1].concat(wN));
    quadC(V,[x1,gy,z0].concat(wS),[x1,gy,z1].concat(wS),[x1,yb,z1].concat(wS),[x1,yb,z0].concat(wS));
    quadC(V,[x0,yw,z0].concat(rN),[x0,yw,z].concat(rN),[x1,yb,z].concat(rN),[x1,yb,z0].concat(rN));
    quadC(V,[x0,yw,z].concat(rS),[x0,yw,z1].concat(rS),[x1,yb,z1].concat(rS),[x1,yb,z].concat(rS));
    boxC(V,x-2.5,x+2.5,gy,gy+5.4,z1+0.1,z1+0.45,hx('#4a4038')); // die Kammertuer nach Sueden
    boxC(V,x-6,x-3,gy,gy+2.2,z1+1.5,z1+4.5,hx('#5c4a35')); boxC(V,x-5.6,x-3.4,gy+2.2,gy+4.2,z1+1.8,z1+4.2,hx('#8a6a3f')); // die zwei Feuerholz-Lagen
  }
  function antennaB(V,ax,az){ // V22ak: die Funk-Antenne des HQ wie im 3D-Betrachter: Mast mit drei Querstreben und heller Spitze
    const gy=hAt(ax,az)-1, st=hx('#4a3f2e');
    boxC(V,ax-0.5,ax+0.5,gy,gy+56,az-0.5,az+0.5,st); // der Mast bis in gute Hoehe
    for(const yy of [18,34,50]) boxC(V,ax-2.6,ax+2.6,gy+yy,gy+yy+0.8,az-0.35,az+0.35,mulC(st,1.35)); // die drei Querstreben
    boxC(V,ax-0.35,ax+0.35,gy+56,gy+61,az-0.35,az+0.35,hx('#d8c89a')); // die helle Spitze
  }
  function buildBldg(){
    const V=[];
    const vis=function(o){ if(o.side!=='e') return 1; return (tileFog(S,Math.floor(o.x/TILE),Math.floor(o.y/TILE))&2)?1:0; };
    for(const h of S.houses){ if(!vis(h)) continue; houseB(V,h,1,1); }
    for(const k of S.kasernes){ if(!vis(k)) continue; houseB(V,k,1.3,0); } // V22ak: die Kaserne behaelt Fenster und Tuer, dep=0
    for(const b of S.bunkers){ if(!vis(b)) continue; boxB(V,b.x,b.y,26,20,8,hx('#6a675a'),1); slitB(V,b.x,b.y); sandbagB(V,b.x,b.y); mgB(V,b); } // V21q: Bunker mit Schießscharte; V22a: staerker bemessen; V22d: Sandsaecke davor; V22aj: das MG steckt in der Scharte und blitzt beim Feuern
    for(const w of S.werks){ if(!vis(w)) continue; werkB(V,w); } // V22d: Halle mit Dach, Tor, Fenster, Anbau und Kran statt kahlen Kasten
    for(const t of S.towers){ if(!vis(t)) continue; towerB(V,t); wacheB(V,t); } // V21q: Wachturm mit Spitzdach; V22d: Holzbeine und Bruestung; V22aj: Betrachter-Hoehe, die Wache steht oben auf der Plattform
    for(const nb of (S.nebens||[])){ if(!vis(nb)) continue; nebenB(V,nb); } // V22ak: die Nebengebaeude als kleine Schuppen mit Pultdach
    for(const t of S.towns){ // V21o: jeder Ort bekommt seine fünf Häuser als echte 3D-Körper
      if(!(tileFog(S,t.x,t.y)&1)) continue;
      const tcx=t.x*TILE+16, tcy=t.y*TILE+16, trnd=mulberry32(t.x*31+t.y);
      const toff=[[-58,-8],[0,-40],[58,-4],[-30,26],[24,28]]; // V22a: gleiche Stellen wie in der flachen Karte
      for(const h of toff){ townHouseB(V,tcx+h[0],tcy+h[1],34+trnd()*8,20+trnd()*6,trnd); } // V22a: groessere Grundrisse; V21v: Zufalls-Generator mitgeben für Paletten und Höhen
      flagB(V,tcx-50,tcy-26,t); // V22c: die Fahne des Besitzers weht als Koerper ueber dem Ort
      if(t.hq) antennaB(V,tcx-34,tcy-24); // V22ak: die Funk-Antenne am Hauptquartier wie im 3D-Betrachter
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
    if(key==='tank'||key==='lvt'){
      c.fillStyle='#2e2b24'; c.fillRect(12,74,40,5); c.fillRect(12,81,40,5);
      c.strokeStyle='rgba(150,144,130,0.55)'; c.lineWidth=1.6; // V22b: Laufrollen in den Ketten
      for(let w2=0;w2<5;w2++){ const wx2=15+w2*8.6; c.beginPath(); c.arc(wx2,77.5,2.1,0,7); c.stroke(); c.beginPath(); c.arc(wx2,84.5,2.1,0,7); c.stroke(); }
      const hg=c.createLinearGradient(0,66,0,86); hg.addColorStop(0,pal.cloth2); hg.addColorStop(1,pal.cloth);
      c.fillStyle=hg; cRoundRect(c,14,68,36,14,4); c.fill();
      c.strokeStyle='rgba(255,246,214,0.30)'; c.lineWidth=1.2; c.beginPath(); c.moveTo(14,69.5); c.lineTo(50,69.5); c.stroke(); // V22b: Lichtkante auf der Wanne
      c.fillStyle=HKIND[key]||pal.helm; cRoundRect(c,24,65.5,15,10,3); c.fill(); // V22b: Turm mit echten Kanten
      c.strokeStyle='rgba(0,0,0,0.35)'; c.lineWidth=1; cRoundRect(c,24,65.5,15,10,3); c.stroke();
      c.strokeStyle=pal.weapon; c.lineWidth=3; c.beginPath(); c.moveTo(36,75); c.lineTo(56,75); c.stroke();
      c.fillStyle=pal.weapon; c.fillRect(55.5,73.4,4,3.2); // V22b: Muendungsbremsse am Rohr
      c.strokeStyle='rgba(200,195,180,0.65)'; c.lineWidth=1; c.beginPath(); c.moveTo(18,64); c.lineTo(17,57); c.stroke(); // V22b: Antenne
    } else if(key==='jeep'){ // V22al: der offene Jeep als Bild: Haube vorn, Windschutzscheibe, Helm des Fahrers hinter dem Glas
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
    } else if(key==='htank'){ // V22al: der schwere Panzer als Bild: breite Wanne, grosser Turm, langes Rohr
      c.fillStyle='#2e2b24'; c.fillRect(12,72,40,5); c.fillRect(12,83,40,5); // die breiten Ketten
      const hg22al=c.createLinearGradient(0,58,0,80); hg22al.addColorStop(0,pal.cloth2); hg22al.addColorStop(1,pal.cloth);
      c.fillStyle=hg22al; cRoundRect(c,13,61,38,15,3); c.fill(); // die hohe Wanne
      c.fillStyle=HKIND[key]||pal.helm; cRoundRect(c,22,54,20,12,4); c.fill(); // der grosse Turm
      c.strokeStyle=pal.weapon; c.lineWidth=3.2; c.beginPath(); c.moveTo(34,59); c.lineTo(60,56); c.stroke(); // das lange Rohr
      c.fillStyle=pal.weapon; c.fillRect(59,54.5,4.5,4); // die dicke Mündung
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
      const lng=(key==='at'||key==='art')?26:16;
      c.beginPath(); c.moveTo(36,64); c.lineTo(40+lng,58); c.stroke();
      c.strokeStyle='rgba(230,225,210,0.55)'; c.lineWidth=1; c.beginPath(); c.moveTo(37,63.4); c.lineTo(40+lng,57.6); c.stroke(); // V22b: Glanz auf dem Lauf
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
  function limbK(V,Q,ax,az,ay,bx,bz,by,r0,r1,c){ // V22k: schmale geformte Glieder wie Nacken und Wade, dunkles Ende
    const A=Q(ax,az,ay), B=Q(bx,bz,by);
    const dx=B[0]-A[0], dy=B[1]-A[1], dz=B[2]-A[2];
    const L=Math.hypot(dx,dy,dz)||1;
    const ux=dx/L, uy=dy/L, uz=dz/L;
    let px,py2,pz;
    if(Math.abs(uy)<0.99){ px=uz; py2=0; pz=-ux; } else { px=1; py2=0; pz=0; }
    const pl=Math.hypot(px,py2,pz)||1; px/=pl; py2/=pl; pz/=pl;
    const qx=uy*pz-uz*py2, qy=uz*px-ux*pz, qz=ux*py2-uy*px;
    const N=12, a00=0.4; // V22m: schlanke Rundung, V22z: neun Seiten, V22aa: zwoelf, auch duenne Glieder ohne sichtbare Kanten
    const rA=[], rB=[];
    for(let i=0;i<=N;i++){
      const a=i/N*6.2832+a00;
      rA.push([A[0]+(Math.cos(a)*px+Math.sin(a)*qx)*r0, A[1]+(Math.cos(a)*py2+Math.sin(a)*qy)*r0, A[2]+(Math.cos(a)*pz+Math.sin(a)*qz)*r0]);
      rB.push([B[0]+(Math.cos(a)*px+Math.sin(a)*qx)*r1, B[1]+(Math.cos(a)*py2+Math.sin(a)*qy)*r1, B[2]+(Math.cos(a)*pz+Math.sin(a)*qz)*r1]);
    }
    for(let i=0;i<N;i++){
      const a0=i/N*6.2832+a00, a1=(i+1)/N*6.2832+a00;
      const cc=mulC(c,li22j((a0+a1)/2)*0.96);
      quadC(V,rA[i].concat(cc),rA[i+1].concat(cc),rB[i+1].concat(cc),rB[i].concat(cc));
    }
    const cE=mulC(c,0.55);
    for(let i=0;i<N;i++){
      const i2=i+1;
      tri(V,B[0],B[1],B[2],cE[0],cE[1],cE[2], rB[i2][0],rB[i2][1],rB[i2][2],cE[0],cE[1],cE[2], rB[i][0],rB[i][1],rB[i][2],cE[0],cE[1],cE[2]);
    }
  }
  function walkPh22q(sq){ // V22v: der Schritt-Takt mit acht fliessenden Takt-Bildern je Schritt (Aufsatz, Abrollen, Stuetz, Abdruck und drei Schwung-Bilder), fuenf Takt-Wechsel je Sekunde, stehende Truppen ohne Takt
    return sq.path?(Math.floor(S.time*5)%8):0;
  }
  function kugel22u(V,Q,x,z,y,r,c){ // V22u: das Kugel-Gelenk wie bei der Holzpuppe, rund und sichtbar an Schultern, Ellbogen und Knien
    torsoK(V,Q,x,z,y-0.32,x,z,y+0.32,r,r,c);
  }
  function figK(V,Q,fx,fz,pose,gy,uni,hel,skn,style,mode,sd2,ph,hnd){ // V22o: der Soldat mit echten Proportionen: Schulterlinie, Tornister, Knie, Stiefel und Schritt-Stellung, V22z: der vierzehnte Punkt hnd gibt den Waffe-Griff vor
    fx+=(fr22j(sd2)-0.5)*2.2; fz+=(fr22j(sd2+0.5)-0.5)*1.6;
    const dk=mulC(uni,0.66), bt=mulC(uni,0.5);
    let sch22u=0; // V22u: die Schultern drehen sich im Takt gegen die Huefte, die Arme haengen an
    const stief=function(x,z,fy){ // kurzer dunkler Stiefel, die Spitze zeigt in Blickrichtung, V22s: die Fuss-Hoehe gehoert zum Schritt-Schwung, V22z: der ganze Fuss steht mit runder Sohle auf, keine Zehenspitzen mehr
      const yb=(fy===undefined? gy+1.8: fy);
      torsoK(V,Q,x-0.9,z,yb-0.95,x+1.9,z,yb-0.85,0.66,0.5,bt); // V22z: die Sohle als liegende Rundung von der Ferse bis zur Spitze, unten flach am Boden
      limbK(V,Q,x,z,yb+0.45,x-0.1,z,yb-0.55,0.62,0.6,bt); // V22z: der Knoechel als weiche Bruecke vom Schienbein in den Fuss
    };
    const armSet=function(shY){ // die Arme je Haltung: Gewehr, Tragegriff nach vorn oder entspannt
      if(mode==='waffe'){
        rodR(V,Q,fx+2.4,fz+0.4,gy+shY-6,fx+8,fz+0.3,gy+shY+0.5,0.55,hx('#6e5230')); // der Holzschaft an der Schulter
        rodR(V,Q,fx+8,fz+0.3,gy+shY+0.5,fx+10.4,fz+0.2,gy+shY+2.2,0.42,hx('#4a4033')); // der Verschluss aus Stahl
        rodR(V,Q,fx+10.4,fz+0.2,gy+shY+2.2,fx+17.2,fz,gy+shY+6.4,0.28,hx('#33383d')); // der Lauf, insgesamt 1,13 m wie ein Lee-Enfield
        const wp22q=0.55*[1,0.71,0,-0.71,-1,-0.71,0,0.71][ph|0]; // V22v: die Gewehr-Arme schwingen sinusfoermig, die Haende bleiben an der Waffe
        kugel22u(V,Q,fx+5.8+wp22q,fz+1.0,gy+shY-3.2,0.6,uni); kugel22u(V,Q,fx+6.4-wp22q,fz-0.8,gy+shY-2.4,0.6,uni); // V22w: die Ellbogen-Kugeln am Pump, etwas voller
        limbK(V,Q,fx+sch22u,fz+2.9,gy+shY-0.3,fx+5.8+wp22q,fz+1.0,gy+shY-3.2,0.75,0.55,uni);
        limbK(V,Q,fx+5.8+wp22q,fz+1.0,gy+shY-3.2,fx+6.0,fz+0.34,gy+shY-1.4,0.55,0.45,uni); // V22z: der Unterarm endet in der Hand am Vordergriff, die Finger liegen am Schaft
        kugel22u(V,Q,fx+6.0,fz+0.34,gy+shY-1.4,0.62,skn); // V22w: die Hand umschliesst den Vordergriff, V22z: sie ruht auf dem Schaft, das Gewehr liegt drin
        limbK(V,Q,fx-sch22u,fz-2.9,gy+shY-0.3,fx+6.4-wp22q,fz-0.8,gy+shY-2.4,0.75,0.55,uni);
        limbK(V,Q,fx+6.4-wp22q,fz-0.8,gy+shY-2.4,fx+9.8,fz+0.23,gy+shY+1.5,0.55,0.45,uni); // V22z: der Unterarm endet in der Hand am Abzug, die Finger am Buegel
        kugel22u(V,Q,fx+9.8,fz+0.23,gy+shY+1.5,0.62,skn); // V22w: die zweite Hand am Abzug, V22z: sie greift am Verschluss, die Waffe ruht in beiden Haenden
      } else if(mode==='mp'){ // V22aj: die Maschinenpistole der Pioniere: kurzer Lauf, Stangen-Magazin, beide Haende am Griff
        rodR(V,Q,fx+2.4,fz+0.4,gy+shY-6,fx+5.6,fz+0.35,gy+shY-2.2,0.6,hx('#6e5230')); // der kurze Holzschaft an der Schulter
        rodR(V,Q,fx+5.6,fz+0.35,gy+shY-2.2,fx+9.6,fz+0.2,gy+shY+0.6,0.42,hx('#4a4033')); // das Gehaeuse aus Stahl
        rodR(V,Q,fx+9.6,fz+0.2,gy+shY+0.6,fx+11.8,fz+0.15,gy+shY+1.6,0.3,hx('#33383d')); // der kurze Lauf vorn
        boxR(V,Q,fx+6.9,fz+0.28,0.85,1.5,gy+shY-6.6,gy+shY-2.9,hx('#3f4348')); // das Stangen-Magazin aus dem Gehaeuse
        kugel22u(V,Q,fx+4.6,fz+0.9,gy+shY-3.4,0.6,uni); kugel22u(V,Q,fx+6.6,fz-0.6,gy+shY-2.8,0.6,uni); // die Ellbogen-Kugeln am Griff
        limbK(V,Q,fx+sch22u,fz+2.9,gy+shY-0.3,fx+4.6,fz+0.9,gy+shY-3.4,0.75,0.55,uni);
        limbK(V,Q,fx+4.6,fz+0.9,gy+shY-3.4,fx+6.2,fz+0.5,gy+shY-4.4,0.55,0.45,uni); // der Unterarm zum Vordergriff
        kugel22u(V,Q,fx+6.2,fz+0.5,gy+shY-4.4,0.62,skn); // die Hand am Vordergriff
        limbK(V,Q,fx-sch22u,fz-2.9,gy+shY-0.3,fx+6.6,fz-0.6,gy+shY-2.8,0.75,0.55,uni);
        limbK(V,Q,fx+6.6,fz-0.6,gy+shY-2.8,fx+8.4,fz+0.2,gy+shY-2.2,0.55,0.45,uni); // die zweite Hand am Abzug
        kugel22u(V,Q,fx+8.4,fz+0.2,gy+shY-2.2,0.62,skn); // die Hand am Abzugsbuegel
      } else if(mode==='offz'){ // V22p: der Offizier zieht die Pistole, er kann sich wehren
        limbK(V,Q,fx+sch22u,fz+2.9,gy+shY-0.3,fx+4.4,fz+2.4,gy+shY-3.6,0.74,0.52,uni);
        limbK(V,Q,fx+4.4,fz+2.4,gy+shY-3.6,fx+7.4,fz+1.4,gy+shY-3.2,0.5,0.42,uni); // der Arm winkelt zum Griff
        rodR(V,Q,fx+7.4,fz+1.4,gy+shY-3.2,fx+10.6,fz+1.1,gy+shY-3.6,0.3,hx('#2c2f33')); // die Pistole, rund 20 cm wie ein Enfield-Revolver
        rodR(V,Q,fx+7.6,fz+1.4,gy+shY-3.4,fx+7.2,fz+1.3,gy+shY-5.4,0.34,hx('#4a3f30')); // der Griff aus Holz
        const sw22o=[1,0.71,0,-0.71,-1,-0.71,0,0.71][ph|0]; // V22v: die freie Hand des Offiziers schwingt sinusfoermig im Takt
        kugel22u(V,Q,fx+4.4,fz+2.4,gy+shY-3.6,0.6,uni); // V22w: die Ellbogen-Kugel am gezogenen Arm
        kugel22u(V,Q,fx+7.4,fz+1.4,gy+shY-3.4,0.6,skn); // V22w: die Hand um den Pistolen-Griff, die Waffe liegt drin
        limbK(V,Q,fx-sch22u,fz-2.9,gy+shY-0.3,fx+1.4+2.4*sw22o,fz-3.6,gy+shY-9.2+1.2*sw22o,0.75,0.55,uni);
        kugel22u(V,Q,fx+1.4+2.4*sw22o,fz-3.6,gy+shY-9.2+1.2*sw22o,0.55,skn); // V22w: die freie Hand als Kugel am Unterarm-Ende
      } else if(mode==='vorn'){ // V22s: der Arm winkelt am Ellbogen wie bei der Holzpuppe, die Hand bleibt an der Waffe, V22z: die Haende greifen genau dorthin, wo die Waffe laeuft
        const h1x=(hnd?hnd[0]:7), h1z=(hnd?hnd[1]:1.5), h1y=(hnd?hnd[2]:shY-4), h2x=(hnd&&hnd.length>3?hnd[3]:h1x), h2z=(hnd&&hnd.length>4?hnd[4]:-h1z), h2y=(hnd&&hnd.length>5?hnd[5]:h1y); // V22z: der Waffe-Punkt je Team, ohne ihn greifen die Haende wie bisher ins Leere
        limbK(V,Q,fx+sch22u,fz+2.9,gy+shY-0.3,fx+3.6,fz+2.2,gy+shY-3.0,0.78,0.55,uni);
        limbK(V,Q,fx+3.6,fz+2.2,gy+shY-3.0,fx+h1x,fz+h1z,gy+h1y,0.55,0.45,uni); // V22z: der Unterarm endet in der Hand direkt an der Waffe
        limbK(V,Q,fx-sch22u,fz-2.9,gy+shY-0.3,fx+3.6,fz-2.2,gy+shY-3.0,0.78,0.55,uni);
        limbK(V,Q,fx+3.6,fz-2.2,gy+shY-3.0,fx+h2x,fz+h2z,gy+h2y,0.55,0.45,uni);
        kugel22u(V,Q,fx+3.6,fz+2.2,gy+shY-3.0,0.62,uni); kugel22u(V,Q,fx+3.6,fz-2.2,gy+shY-3.0,0.62,uni); // V22w: die Ellbogen-Kugeln unter der Waffe
        kugel22u(V,Q,fx+h1x,fz+h1z,gy+h1y,0.6,skn); kugel22u(V,Q,fx+h2x,fz+h2z,gy+h2y,0.6,skn); // V22w: beide Haende greifen die Waffe, V22z: beide sitzen auf ihr, kein Abstand mehr
      } else {
        const sw22q=[1,0.71,0,-0.71,-1,-0.71,0,0.71][ph|0]; // V22v: die freien Arme schwingen sinusfoermig gegen die Beine
        kugel22u(V,Q,fx+0.6+1.2*sw22q,fz+3.8,gy+shY-4.6,0.55,uni); kugel22u(V,Q,fx+0.6-1.2*sw22q,fz-3.8,gy+shY-4.6,0.55,uni); // die Ellbogen-Kugeln der haengenden Arme
        limbK(V,Q,fx+sch22u,fz+2.9,gy+shY-0.3,fx+0.6+1.2*sw22q,fz+3.8,gy+shY-4.6,0.72,0.5,uni);
        limbK(V,Q,fx+0.6+1.2*sw22q,fz+3.8,gy+shY-4.6,fx+1.4+2.6*sw22q,fz+3.6,gy+shY-9.2+1.4*sw22q,0.55,0.45,uni); // V22s: der Unterarm schwingt aus dem Ellbogen weiter
        limbK(V,Q,fx-sch22u,fz-2.9,gy+shY-0.3,fx+0.6-1.2*sw22q,fz-3.8,gy+shY-4.6,0.72,0.5,uni);
        limbK(V,Q,fx+0.6-1.2*sw22q,fz-3.8,gy+shY-4.6,fx+1.4-2.6*sw22q,fz-3.6,gy+shY-9.2-1.4*sw22q,0.55,0.45,uni); // V22q: die haengenden Arme pendeln im Takt
        kugel22u(V,Q,fx+1.4+2.6*sw22q,fz+3.6,gy+shY-9.2+1.4*sw22q,0.55,skn); kugel22u(V,Q,fx+1.4-2.6*sw22q,fz-3.6,gy+shY-9.2-1.4*sw22q,0.55,skn); // V22w: die freien Haende als Kugeln
      }
    };
    const ober=function(swH){ // der gemeinsame Oberkoerper: Ruecken mit Tornister, Schulterlinie, Kopf mit Helm; V22s: die Huefte wippt im Takt
      torsoK(V,Q,fx,fz+0.45*(swH||0),gy+9.6,fx,fz,gy+12.2,1.5,2.05,uni); // V22q: die Huefte laeuft kegelig zu, die Beine fleissen aus dem Becken, kein Kasten mehr
      torsoK(V,Q,fx,fz,gy+12.2,fx,fz,gy+13.0,2.08,2.0,hx('#54432c')); // V22q: der Leder-Guertel als runder Reif um die Huefte statt des Blocks
      torsoK(V,Q,fx,fz,gy+11.5,fx,fz,gy+20.5,2.0,2.5,uni);
      torsoK(V,Q,fx,fz,gy+16.6,fx,fz,gy+17.2,2.06,2.1,mulC(uni,0.55)); // V22x: das Webbing als dunkler Brustgurt wie beim echten Battle Dress
      boxR(V,Q,fx+1.6,fz+2.35,1.1,1.5,gy+12.2,gy+14.6,mulC(uni,0.5)); // V22x: die linke Patronen-Tasche am Guertel
      boxR(V,Q,fx+1.6,fz-2.35,1.1,1.5,gy+12.2,gy+14.6,mulC(uni,0.5)); // V22x: die rechte Patronen-Tasche am Guertel
      torsoK(V,Q,fx-1.7,fz,gy+16.6,fx-1.7,fz,gy+20.2,1.35,1.25,dk); // der Tornister auf dem Ruecken
      sch22u=0.55*(swH||0); // V22u: die Schulterpartie dreht sich im Takt, keine starre Linie mehr
      torsoK(V,Q,fx+sch22u,fz+2.7,gy+20.3,fx-sch22u,fz-2.7,gy+20.3,1.35,1.35,uni); // die Schulterlinie traegt die Arme
      kugel22u(V,Q,fx+sch22u,fz+2.7,gy+20.3,0.8,uni); kugel22u(V,Q,fx-sch22u,fz-2.7,gy+20.3,0.8,uni); // V22w: die runden Gelenk-Kugeln an beiden Schultern
      kugel22u(V,Q,fx,fz,gy+20.6,0.85,skn); // V22w: das Kugel-Gelenk am Halsansatz wie bei der Holzpuppe
      torsoK(V,Q,fx,fz,gy+20.2,fx,fz,gy+22.6,1.02,0.84,skn); // V22w: der Hals traegt den Kopf, sichtbar zwischen Schultern und Helm, V22z: laenger und schmaler, der Hals liest sich als eigene Saeule
      torsoK(V,Q,fx,fz,gy+22.5,fx,fz,gy+25.6,1.42,1.12,skn); // V22z: der Kopf sitzt hoeher auf dem langen Hals, das Gesicht bleibt frei
      kugel22u(V,Q,fx+1.3,fz+0.5,gy+24.15,0.34,hx('#23262a')); kugel22u(V,Q,fx+1.3,fz-0.5,gy+24.15,0.34,hx('#23262a')); // V22z: die zwei Augen unter dem Helmschirm, die Figur hat ein Gesicht
      kugel22u(V,Q,fx+1.5,fz,gy+23.5,0.42,mulC(skn,0.88)); // V22z: die Nase ueber dem Kinn, der Blick geht zur Waffe
      if(mode==='offz'){ // V22p: der Offizier traegt die Schirmmuetze mit Schirm und goldenem Abzeichen statt des Gefechtshelms
        torsoK(V,Q,fx,fz,gy+25.5,fx,fz,gy+27.3,1.28,1.18,dk);
        boxR(V,Q,fx+1.6,fz,1.8,3.1,gy+25.3,gy+25.9,hx('#3a3126')); // der Schirm vorn
        boxR(V,Q,fx+0.9,fz,1.1,0.6,gy+26.1,gy+26.9,hx('#caa969')); // das Abzeichen aus Gold
        boxR(V,Q,fx,fz+2.5,1.5,2.3,gy+20.6,gy+21.3,hx('#caa969')); // V22p: Schulterstuecke aus Gold, der Offizier ist sofort zu erkennen
        boxR(V,Q,fx,fz-2.5,1.5,2.3,gy+20.6,gy+21.3,hx('#caa969'));
        kugel22u(V,Q,fx+2.1,fz+0.55,gy+17.3,0.32,dk); kugel22u(V,Q,fx+2.1,fz-0.55,gy+17.3,0.32,dk); // V22x: das Fernglas vor der Brust
      } else {
        helmK(V,Q,fx,fz,2.55,gy+25.4,2.3,hel,style); // V22w: der Helm sitzt auf dem Kopf mit Hals, V22z: ueber den Augen, V22ab: gross als Markenzeichen wie im Zeichentrick
      }
    };
    if(pose==='bauch'){ // die Bauchlage bleibt als Haltung im Repertoire, V22u: aufgestuetzt auf die Ellbogen, nicht flach am Boden
      torsoK(V,Q,fx-6,fz,gy+1.9,fx+2.5,fz,gy+5.2,1.75,1.5,uni); // der Oberkoerper steigt schraeg hoch zum Gehaeuse
      torsoK(V,Q,fx-6,fz+1.15,gy+1.7,fx-14,fz+1.5,gy+1.0,1.1,0.6,uni);
      torsoK(V,Q,fx-6,fz-1.15,gy+1.7,fx-14,fz-1.5,gy+1.0,1.1,0.6,uni); // beide Beine liegen nach hinten am Boden
      kugel22u(V,Q,fx-14,fz+1.5,gy+1.1,0.7,uni); kugel22u(V,Q,fx-14,fz-1.5,gy+1.1,0.7,uni); // die Fuss-Kugeln am Ende der Beine
      torsoK(V,Q,fx+3.0,fz,gy+5.4,fx+3.4,fz,gy+5.8,0.7,0.6,skn); // V22w: der Hals streckt sich zur Waffe
      torsoK(V,Q,fx+3.4,fz,gy+5.7,fx+4.0,fz,gy+6.2,0.8,0.6,skn); // der Kopf ueber der Waffe, der Blick geht ueber den Lauf
      kugel22u(V,Q,fx+3.75,fz+0.28,gy+6.0,0.22,hx('#23262a')); kugel22u(V,Q,fx+3.75,fz-0.28,gy+6.0,0.22,hx('#23262a')); // V22z: auch am Boden im Liegen ein Gesicht mit zwei Augen
      kugel22u(V,Q,fx+3.85,fz,gy+5.75,0.25,mulC(skn,0.88)); // V22z: die Nase unterm Helmschirm
      helmK(V,Q,fx+4.3,fz,2.2,gy+5.8,2.0,hel,style); // V22ab: auch am Boden grosser Helm
      if(mode==='vorn'){
        limbK(V,Q,fx+2.5,fz+1.7,gy+4.9,fx+2.2,fz+2.6,gy+1.3,0.7,0.5,uni);
        limbK(V,Q,fx+2.2,fz+2.6,gy+1.3,fx+9,fz+1.1,gy+8.2,0.55,0.45,uni);
        kugel22u(V,Q,fx+2.2,fz+2.6,gy+1.3,0.62,uni); // das Ellbogen-Gelenk stuetzt auf dem Boden
        limbK(V,Q,fx+2.5,fz-1.7,gy+4.9,fx+2.2,fz-2.6,gy+1.3,0.7,0.5,uni);
        limbK(V,Q,fx+2.2,fz-2.6,gy+1.3,fx+9,fz-1.1,gy+8.2,0.55,0.45,uni);
        kugel22u(V,Q,fx+2.2,fz-2.6,gy+1.3,0.62,uni); // beide Haende am Lauf, die Arme winkeln am Ellbogen
      } else {
        limbK(V,Q,fx+2.5,fz+1.7,gy+4.9,fx+3.2,fz+2.6,gy+1.3,0.7,0.5,uni);
        limbK(V,Q,fx+3.2,fz+2.6,gy+1.3,fx+7,fz+2.2,gy+4.2,0.55,0.45,uni);
        kugel22u(V,Q,fx+3.2,fz+2.6,gy+1.3,0.62,uni);
        limbK(V,Q,fx+2.5,fz-1.7,gy+4.9,fx+3.2,fz-2.6,gy+1.3,0.7,0.5,uni);
        limbK(V,Q,fx+3.2,fz-2.6,gy+1.3,fx+7,fz-2.2,gy+4.2,0.55,0.45,uni);
        kugel22u(V,Q,fx+3.2,fz-2.6,gy+1.3,0.62,uni); // die Unterarme stuetzen vorn auf, der Ellbogen am Boden
      }
    } else if(pose==='knie'){ // V22s: das Knien nach der Holzpuppe: ein Knie am Boden, der andere Fuss steht vorne auf
      torsoK(V,Q,fx,fz+1.45,gy+9,fx-2.1,fz+1.9,gy+1.4,1.35,1.0,uni);
      limbK(V,Q,fx-2.1,fz+1.9,gy+1.4,fx-7.4,fz+2.5,gy+0.9,0.95,0.6,uni); // das hintere Bein kniet, der Schenkel liegt am Boden
      torsoK(V,Q,fx-7.5,fz+2.5,gy+1.05,fx-10.1,fz+2.7,gy+1.15,0.62,0.46,bt); // V22z: der hintere Fuss zeigt nach hinten und liegt mit runder Sohle am Boden
      torsoK(V,Q,fx,fz-1.45,gy+9,fx+5.2,fz-1.9,gy+5.4,1.35,1.0,uni);
      limbK(V,Q,fx+5.2,fz-1.9,gy+5.4,fx+6.4,fz-2.1,gy+1.6,0.95,0.6,uni); // das vordere Bein steht auf, es stuetzt den Koerper
      kugel22u(V,Q,fx-2.1,fz+1.9,gy+1.5,0.8,uni); kugel22u(V,Q,fx+5.2,fz-1.9,gy+5.4,0.8,uni); // die Kugel-Gelenke an beiden Knien
      stief(fx+6.4,fz-2.1,gy+1.6);
      torsoK(V,Q,fx,fz,gy+9,fx,fz,gy+18.5,1.85,2.35,uni);
      kugel22u(V,Q,fx,fz,gy+18.6,0.82,skn); // V22w: das Kugel-Gelenk am Halsansatz auch beim Knien
      torsoK(V,Q,fx,fz,gy+18.3,fx,fz,gy+20.5,0.98,0.82,skn); // V22w: der Hals auch beim Knien, V22z: laenger und schmaler, deutlich sichtbar
      torsoK(V,Q,fx,fz,gy+20.4,fx,fz,gy+23.5,1.38,1.08,skn); // V22z: der Kopf sitzt hoeher auf dem langen Hals
      kugel22u(V,Q,fx+1.25,fz+0.48,gy+22.05,0.33,hx('#23262a')); kugel22u(V,Q,fx+1.25,fz-0.48,gy+22.05,0.33,hx('#23262a')); // V22z: die Augen auch beim Knien, das Gesicht schaut ueber die Waffe
      kugel22u(V,Q,fx+1.45,fz,gy+21.45,0.4,mulC(skn,0.88)); // V22z: die Nase zwischen den Augen
      helmK(V,Q,fx,fz,2.4,gy+23.3,2.2,hel,style); // V22w: der Helm sitzt auf dem Kopf mit Hals, V22z: ueber den Augen, V22ab: gross als Markenzeichen
      torsoK(V,Q,fx,fz,gy+9.2,fx,fz,gy+10.0,1.95,1.9,hx('#54432c')); // V22q: der runde Guertel-Reif auch beim Knien, ohne Kasten
      armSet(18.2);
    } else if(pose==='marsch'){ // V22v: der Schritt in acht fliessenden Takt-Bildern, das Gelenk wandert ohne Ruck
      const sw22q=[1,0.71,0,-0.71,-1,-0.71,0,0.71][ph|0]; // V22v: der Pendel schwingt sinusfoermig durch alle acht Bilder
      const schritt22t=[ // V22v: je Takt-Bild [Fuss-x, Fuss-y, Knie-x, Knie-y, Wippe], Stuetz und Schwung mit Zwischenbildern
        [5.0,1.7,3.4,6.0,0.0], // Aufsatz vorn: das Bein ist fast gestreckt, der Koerper unten
        [3.4,1.7,2.8,6.2,0.4], // der Fuss rollt flach ab, der Koerper wandert darueber
        [1.2,1.7,2.0,6.4,0.7], // Mitte Stuetz: der Koerper steht hoch, das Gelenk bleibt leicht gebeugt
        [-0.9,2.2,0.8,6.6,0.5], // die Ferse loest sich, der Fuss kippt vorwaerts
        [-2.4,3.2,0.2,6.8,0.0], // Abdruck hinten: der Koerper ist wieder unten
        [-0.4,4.6,1.8,8.2,-0.5], // Schwung Anfang: das Gelenk knickt stark ab, der Fuss steigt
        [1.8,5.0,3.2,8.4,-0.6], // Schwung Mitte: der Fuss wandert vorn hoch vorbei
        [4.2,3.2,3.6,7.0,-0.3] // Schwung Ende: das Bein streckt zum naechsten Aufsatz
      ];
      const bein=function(s){ // V22v: das Bein folgt der Takt-Tabelle, das Knie sitzt als echtes Gelenk dazwischen wie bei der Holzpuppe
        const t=schritt22t[((ph|0)+(s>0?0:4))%8], kz=fz+1.9*s;
        torsoK(V,Q,fx,fz+1.7*s,gy+11.5+t[4],fx+t[2],kz,gy+t[3],1.25,0.85,uni);
        kugel22u(V,Q,fx,fz+1.7*s,gy+11.5+t[4],0.72,uni); // V22w: das runde Hueft-Gelenk wandert mit der Wippe
        kugel22u(V,Q,fx+t[2],kz,gy+t[3],0.68,uni); // V22w: das Knie als volle runde Kugel, die Beugung ist sichtbar
        limbK(V,Q,fx+t[2],kz,gy+t[3],fx+t[0],kz+0.2*s,gy+t[1],0.72,0.5,uni);
        stief(fx+t[0],kz+0.2*s,gy+t[1]);
      };
      bein(1); bein(-1);
      ober(sw22q);
      armSet(20.3);
    } else { // die stehende Figur mit leichtem Stand und Stiefeln
      torsoK(V,Q,fx,fz+1.7,gy+11.5,fx,fz+2.2,gy+1.8,1.25,0.8,uni);
      torsoK(V,Q,fx,fz-1.7,gy+11.5,fx,fz-2.2,gy+1.8,1.25,0.8,uni); // beide Beine tragen die Figur
      kugel22u(V,Q,fx,fz+1.7,gy+11.5,0.72,uni); kugel22u(V,Q,fx,fz-1.7,gy+11.5,0.72,uni); // V22w: die runden Hueft-Gelenke wie bei der Holzpuppe
      stief(fx,fz+2.2);
      stief(fx,fz-2.2);
      ober(0);
      armSet(20.3);
    }
  }
  function footBody(V,sq){ // V22l: jedes Fuss-Team als echte Figuren mit Armen und Beinen, Nation-Farben aus der Armee-Palette
    const cr=Math.cos(sq.face), sr=Math.sin(sq.face);
    const Q=function(lx,lz,y){ return [sq.x+lx*cr-lz*sr, y, sq.y+lx*sr+lz*cr]; };
    const gy=meshH(sq.x,sq.y);
    const sd=sq.x*7.31+sq.y*3.7;
    const pal=squadPal(S,sq);
    const uni=hx(pal.cloth), hel=hx(pal.helm), skn=hx(pal.skin);
    const style=(sq.side==='e')?'wm':(S.fac==='usa'?'us':'brit'); // V22l: Briten und Kanadier tragen den Brodie, die US-Truppen den runden Helm
    const hpF=sq.hp/sq.maxhp;
    const pl=KINDS[sq.key].pl;
    const n=Math.max(1,Math.round(pl*(0.25+0.75*hpF)));
    const waffe=!(sq.key==='medi'||sq.key==='cmd');
    const pose=sq.path?'marsch':((sq.key==='at'||sq.key==='art')?'knie':'stand'); // V22r: unterwegs geht auch die Panzerabwehr, erst im Stand kniet sie
    // V22m: kein Boden-Rechteck mehr unter der Gruppe, die Figuren stehen direkt auf der Karte
    for(let i=0;i<n;i++){
      const lz=(sq.key==='at')?(i===0?0:-7):(i-(n-1)/2)*8.5; // V22aa: der Panzerabwehr-Schuetze unterm Rohr, der Lader daneben
      const md22p=(sq.key==='cmd')?'offz':((sq.key==='pionier')?'mp':((sq.key==='at')?'vorn':(waffe?'waffe':'frei'))); // V22p: der Offizier mit Pistole, die Panzerabwehr stuetzt das Rohr; V22aj: die Pioniere halten die Maschinenpistole
      const hnd22z=(sq.key!=='at')?null:(i===0?[7,0.55,15.7,9.5,-0.55,15.9]:[4,0.6,13.15,6.3,-0.6,13.45]); // V22aa: der Schuetze greift das Rohr mit beiden Haenden, der Lader das Geschoss
      figK(V,Q,0,lz,pose,gy,uni,hel,skn,style,md22p,sd+i*5.7,(walkPh22q(sq)+i)%8,hnd22z); // V22q: jede Figur im eigenen Versatz, die Panzerabwehr stuetzt das Rohr
    }
    if(sq.key==='medi'){ // V22x: das Rot-Kreuz auf weissem Grund, weithin sichtbar wie beim echten Sanitaeter
      for(let i=0;i<n;i++){ const lz22x=(i-(n-1)/2)*8.5;
        boxR(V,Q,3.4,lz22x,3.0,1.6,gy+16.4,gy+18.6,hx('#dedad0'));
        boxR(V,Q,3.7,lz22x,0.55,1.75,gy+16.55,gy+18.45,hx('#a03028')); // der senkrechte Kreuz-Balken
        boxR(V,Q,3.7,lz22x,1.85,0.55,gy+17.2,gy+17.8,hx('#a03028')); // der waagerechte Kreuz-Balken
      }
    }
    if(sq.key==='pionier'){ // V22x: die Pioniere tragen Werkzeug am Ruecken, jeder sieht sofort: hier wird gebaut; V22aj: die MP in der Hand und abwechselnd Schaufel, Spitzhacke oder Axt wie im 3D-Betrachter
      for(let i=0;i<n;i++){ const lz22p=(i-(n-1)/2)*8.5; const wzAJ=i%3;
        rodR(V,Q,-2.6,lz22p,gy+13.5,-1.5,lz22p,gy+22.5,0.35,hx('#6e5230')); // der Stiel schraeg am Ruecken
        if(wzAJ===0) boxR(V,Q,-2.9,lz22p,1.6,2.0,gy+12.6,gy+14.6,hx('#565550')); // die Schaufel: das Stahl-Blatt unten
        else if(wzAJ===1){ boxR(V,Q,-3.1,lz22p,1.3,0.5,gy+20.6,gy+22.4,hx('#565550')); boxR(V,Q,-3.1,lz22p,0.5,1.9,gy+20.6,gy+22.4,hx('#565550')); } // die Spitzhacke: zwei Schneiden quer zum Stiel
        else boxR(V,Q,-3.2,lz22p,1.4,0.9,gy+19.4,gy+21.0,hx('#565550')); // die Axt: ein Blatt seitlich am Stiel
        if(i===0) boxR(V,Q,-1.6,lz22p+2.4,1.2,1.2,gy+17.6,gy+18.8,hx('#8a7444')); // der Sprengladungs-Block am Fuehrer
      }
    }
    if(sq.key==='at'){ // V22n: PIAT und Panzerschreck als Rohr, V22aa: der Schuetze traegt das Rohr, der Lader hilft und reicht die Geschosse
      const at22x=(sq.side==='e')?'pschreck':((S.fac==='usa')?'bazooka':'piat'); // V22x: jede Armee mit ihrer echten Panzerabwehr-Waffe
      if(at22x==='pschreck'){ // V22x: der Panzerschreck der Wehrmacht mit Schildchen vor dem Rohr
        rodR(V,Q,-2,0,gy+15,21,0,gy+17,1.3,hx('#3f4348')); // V22aa: EIN Rohr am Schuetzen, nicht zwei
        boxR(V,Q,17.5,0,1.2,6.5,gy+15.4,gy+18.2,mulC(hx('#565342'),0.9)); // das Schildchen schuetzt den Schuetzen
      } else if(at22x==='bazooka'){ // V22x: die Bazooka der US-Truppen, schlanke Roehre ohne Rueckstoss
        rodR(V,Q,-2,0,gy+15,21,0,gy+16.8,0.75,hx('#4a4a45')); // V22aa: EIN Rohr am Schuetzen, nicht zwei
      } else { // V22x: der PIAT der Briten und Kanadier, dickes Gehaeuse mit kurzem Lauf
        rodR(V,Q,-2,0,gy+15,19,0,gy+17,1.15,hx('#3f4348')); // V22aa: EIN Rohr am Schuetzen, nicht zwei
        boxR(V,Q,15,0,3.4,1.6,gy+15.2,gy+16.4,hx('#4a4033')); // das dicke Gehaeuse um die Feder
      }
      rodR(V,Q,9,0,gy+13.4,14,0,gy+15.6,0.5,hx('#4a3f30'));
      if(n>1){ // V22aa: der Lader hilft dem Schuetzen und reicht die Geschosse weiter
        rodR(V,Q,3.8,-7,gy+13.1,8.6,-7,gy+13.7,0.8,hx('#4a4033')); // das Geschoss in beiden Haenden des Laders, bereit zum Weitergeben
        kugel22u(V,Q,8.9,-7,gy+13.75,0.95,hx('#8a7444')); // die Sprengladung an der Geschoss-Spitze
        boxR(V,Q,0.6,-9.5,2.6,2.4,gy+12.6,gy+15.4,hx('#6e5230')); // die Kiste am Lader mit weiteren Geschossen
      }
    }
    if(sq.key==='art'){ artBody(V,Q,gy,sq.side==='e'); } // V22x: die Haubitze im Look der jeweiligen Armee
  }
  function artBody(V,Q,gy,wm){ // V22x: die Haubitze je Armee wie auf den Bildern: leFH 18 mit 3,33 m Rohr, 25-Pfaender der Alliierten
    const sch22x=wm?hx('#41503f'):hx('#3f4a38'); // der Schild in Feldgrau oder Olive je Armee
    const rad22x=wm?6:5; // die Raeder: die leFH mit grossen Scheiben, der 25-Pfaender etwas kleiner
    rodR(V,Q,-2,10.2,gy+rad22x+0.5,-2,13.2,gy+rad22x+0.5,rad22x,hx('#3a352c')); // das rechte Rad als Scheibe quer zur Fahr-Richtung
    rodR(V,Q,-2,-10.2,gy+rad22x+0.5,-2,-13.2,gy+rad22x+0.5,rad22x,hx('#3a352c')); // das linke Rad
    kugel22u(V,Q,-2,13.2,gy+rad22x+0.5,1.4,hx('#2c2f33')); kugel22u(V,Q,-2,-13.2,gy+rad22x+0.5,1.4,hx('#2c2f33')); // die Rad-Naben
    limbK(V,Q,-2,5,gy+3.5,-32,9,gy+2,1.3,1.1,hx('#4a4033')); // V22x: der rechte Kastenholm als dicker Traeg nach hinten
    limbK(V,Q,-2,-5,gy+3.5,-32,-9,gy+2,1.3,1.1,hx('#4a4033')); // V22x: der linke Kastenholm, gespreizt wie die Spreizlafette
    boxR(V,Q,-32,9,2.6,3.0,gy+1.0,gy+3.2,hx('#4a4033')); // V22x: der rechte Klappsporn am Holm-Ende
    boxR(V,Q,-32,-9,2.6,3.0,gy+1.0,gy+3.2,hx('#4a4033')); // V22x: der linke Klappsporn, das Geschuetz gräbt sich beim Schuss fest
    boxR(V,Q,3,0,2.2,26,gy+3,gy+25,sch22x); // der Schild, rund 1,8 m hoch
    torsoK(V,Q,3,0,gy+24.4,3,0,gy+26.6,3.2,2.6,sch22x); // die abgerundete Schild-Kante oben
    rodR(V,Q,2,0,gy+19,46,0,gy+23.5,1.5,hx('#2c2f33')); // das Rohr, 3,33 m wie das der leFH 18
    if(wm){ rodR(V,Q,46,0,gy+23.5,49,0,gy+23.8,2.1,hx('#23262a')); } // V22x: die Rohr-Muedung der leFH 18
    else { rodR(V,Q,46,0,gy+23.5,48.5,0,gy+23.7,2.0,hx('#23262a')); rodR(V,Q,30,0,gy+21.7,33,0,gy+22.1,2.0,mulC(hx('#2c2f33'),1.5)); } // V22x: der 25-Pfaender mit Muedungs-Bremse und Haltering am Rohr
    rodR(V,Q,44,0,gy+24.0,45.4,0,gy+24.3,0.8,hx('#23262a')); // V22y: der kleine Richtaufsatz vor dem Rohr
    boxR(V,Q,-13,11.5,3.2,2.6,gy+1.0,gy+3.4,hx('#6e5230')); // V22y: die Munitionskiste neben dem Holm, der Kanonier greift nebenbei
  }
  // ============ V22ac: Fahrzeuge als echte KI-Bilder (Stil C), gemalte Tafeln nur in der Raum-Ansicht ============
  // Drei Motive aus den Vorlage-Bildern: Panzer IV (Wehrmacht), Sherman (alle Alliierten) und das LVT Buffalo.
  const vehQ23b={ // V22ac: die gemalten Fahrzeuge als PNG mit Alpha, Magenta weggekeyt, Palette mit Transparenz
    panzer4:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAACdCAMAAABsI1Z9AAAC/VBMVEUjISIlIiaKj2KPkW3Qyrnq5NpYXmBkYFwYFhwgFhowNjofXC6Bfmu8v61mYVIVFh4wMzltdGxenV2fmImwrpBeWEtlXkwcDRAeFhIwLi8wLzZkaVlja2ptaVVzbGBwg3x9hISJjYd/rIRQT0dOTVJUWEtQXF8PCQ0PEA8REhIRExkmJyguKCcmKTEtKjI5MDBCODA2OT1DOjhBPkBCSz5KS0JaVkAAAAMFAAMGAgMFCwMIBgYIBQsJDAkKDREbGhocHR0gIB4oIB4bHyggISkqIiIlIyx7jV58jGzIvq/Z08lYW1hdX10ZFRcbFhonNSsjPC52emu0saZjXVEVFRovMjZldGtlhF6WlounpI5cVElgXEwXDw8YFRMwLiowLjJjaE9jamJqaFVtbF1teHp+hHyJjXiKloNOS0ZESlFTU0pQWFkMCg0ODA8PDxIREhUnJiQqJycmKC0sKi00Ly88NjA1NDs+OTo6PkBDRT5KSjxVTD8AAAEDAAIEAgQGBQQHAwYEAwsJCQkJCRAcGhYZHR4fHB4oHhkcHSMgICUlIiIlIyh6elh7e2OeoaCvqaBaWVJdX1IVExcWFhglMiQvMjNldFNqdGBmfFdse2qWknqjlnqin4Ohn5JYUUhYV0tbXEpbXE4UCw4UEREVFBEVFBUiLiMrLi8oLzQsLzRXZ0xcZ1pZZmReaWVqZ05qZ1Npalpoa2ZqdHNugHN5g3WFg3R2jHt/jYCJkniKk4o/QEdFSkdCR0tNTUtJVUtQVUpNVlJUWFIOBQgOCgkPDgoPDw0NDBIQDREQDxQQDxcTKBMhJyYsJyErJyUkJyooKCorKSsvKio2KSY4MCk3NS03NTM1MTY2Nzc7ODc6OD48PjdEPjdBQjhBQkBKQTdKRD9PSzxQTUIAAAAAAAACAAECAAMCAgICAgQDAwQGAwQDAwcFBAcFBAgIBQgHBwkKCAgICQwLCQwMHwkWGxgYGR0cGhwgHBcgHRsjHBojIB0ZHCEdHiEgHiIgIiIAAAAYc5lQAAAA/3RSTlP//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wBm/IpZAABYDklEQVR42uy8B1iTa7Y2TBORjQGkKB02RaoQMLgxKEWEYMARAhhAQu+9B5AiKhJ6GQgECCCw6QIJPbSIIkiVEnqJ196oIE0BBcHrf5hTvjllzpn5/pn/7JnzLy5epYis+7nXve71vM8bhu//y4Ph/wfgtxtVP/xLVJ37Q/zYLPG/B4DjigqlkW9HRmIkEjeyswdZbXG3tcDw1Klbp279IwNw+YfXd+7cYRf/4Yc7AZ2n0akpzkIeajRbmAfVKJfckspyCsSPZ0H8AzPgwus7r1/fiEusHOk47OikdiaG6AtSutNO4xE8pgCAW7cMDQku537k/ccuAQFa4k8//eR19Coz3l1QMAvWSbXnRhBSb4ECOGsJopX53I//wAAA2fs5sLI9PkPOdydy1+8SF4WSZp/bWgAYcMvQ1LCgAMHM/OM/NgO+00b6tMrKyrx81830bKcondRqPKLA9NYJAKkFecytP37/Bwfg++uxvQx5Jd/+d36BgbMAAHuya8rZW0ABUgta/3rr/xsGIF5+wFubSy/wvuDYnTs//NBVQ0annmVhMU3hyctH/PXy/+0CMBMq8BzHFf8qMXbwJvjQ/S4CbXoW8J+HQCD8FfP/7QJQ9TJoalQwPiPTRy8eF4iZXylyRHC48BTko/PO/W9wgj/mpopyBI1eKr+k3384yCn/uGtxOmhF+jK9KR/9v8EKdxTwIGH0zAH5jx/7+l9tbD3N0HzIydk7vCTUra6j+48OwO9fvx5nEuG9dcpUbSeWLaRW2NMd2u7eQUGSqNCHD/WxHf/oABDdOHhq5PX9VERNcLtaYc4m6WGTk1mT2EVKj5RUOzQUe/ofAoAf/1jLX1++/Ppfh9/LSwaIJjXOBw/W7q9d7//Y593v0+/z8Pqriw8bC86myD0v//kT+Oa753j/bgH48cfmu+Tm5h9//PFcVXZVV1d19V0QFrXOuc18Dohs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',
    sherman:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAP8AAAC7CAMAAACdH7iCAAAC/VBMVEUIAAcHBQpCQTlEQj1KQzlOQz1LST1SSj1UTz5gXDuFhW6GiIWol3iqnYy7rYy+uq3XyrLs5uQhHB0hICAhIiMhIiwlIiEsICAlIystIyg+OTZFODM/PTtIOztsb2BrhlR3gV2QjWIcGB0eHR4aHSIbHyomKjApKjExKi0uLDQ1NC81NTc0OTkVWiVUR0JWTkJVTEdTTE9bWEpfWVBgXk5QgWARDhASEw0RDxQRFBUYExUYFhYbGBUgGhQCAAIJAAQMAAYMAAYDAwQIAwUIBQUDFwIHBAcMBAcLBggKDwgMCA0MDg0MDxAJDRw6Njo5PD1mZ1pyZ14aGRodHBouKSYxKikuMTUzMDdJR0FJSUtcVENbVFEQDA4QDBIVEhUWFxMBAAABAAEEAQQJAQQNAAYOAQcNCAsLDgs6OTNrZ0wbFRkoKCkzMC9CREhSU1IRCQwVEBUAAAADAQMNAAYNBgpCQTI+QT5JQzFIQz1MSDZRSjdUTzhXVjp6dG6GgnaYj3eZlIuYr4uiv6nUvZje1skhGBwhHxwgHSMhISclHR8nICElIiYoIyk+Ny5ANzM/OTtCOztqb09seFR3cmCDfWEWFh4ZHB4YGCEaHSUiKDApKS0tKi0vKzApNSovNTcmOSYZQSFOR0JQTUJPS0dTTEpTWU5fWUVXXk5ZY1MRDgwREA4RDxIRERQYCxAYFxIbDxIjDBACAAAEAAIMAAUMAAYCAwEFAwQDBQMGCAQEAwgJBAcHBggKCAgHBg0MCg0KCBAKDRQ6NTY6PDhlXllrZVsWGBodGBouKSIsKSopMDUzMTJIQkFJR0VZU0NbVEoRCQ0QDBAVExEWFBQAAAABAAEEAQIGAQQNAAYOAAYJCAsMCgs5MjNlZUwZFRkjKCkzMClDQkFUU0oQCQkVDxMAAAABAQMNAAYKBgo5Lyw6NyxlWUplX0oTERoVFRoTKRYnJyMiMCIsMC80PEU+QURQUkRWUkQRAQYRAwkVCAwVDxAAAAAAAAAAAQECAQEAAABuRLCwAAAA/3RSTlP//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wBm/IpZAABfv0lEQVR42uy8CVCTabo23ISQBDCAbCJCRHYSmiUgIkFmChBttAkkLCEEFKYOHQigULITQEUSZN8h0LQkGAUU7T4FCgQQwr5EQ5XWxxYSKYtdDMu0VKn1Py92z5zvr+87p/+Z7vPPmemb7At5r3u97md5v/j0ry1f/I7/d/y/4/8d/+/4f8f/O/7f8f+O/3f8v+P/Hf/v+H/H/zv+3/H/jv93/L/j/x3/7/j/e0T1xo23/6r4D9+4oXryy7f/evhzbmSrMgHys2ffjvyz+z/6/pEb11XP/gz8xo2TkMkh+SeN/5MZX3755ds73528e//t2bd3vnx38t27fKb6jZwb10++/erUmTOP30tDPmH+afMfQomL4pNNDP3KKZmqqve5/iYmckXYu7d33p49tS/+58//CEQq0tY1v5yPVY2NlDbFjHtdWFgICrKX/ovUP4QSAmE7TBJyYeMW0vslRTHu7peXa/516j/K1oaLII+mooLjJK3GdIqPQmiNqfHbfxn8xwxtqPij7LTSRffvLzxOTSa5X/7e5WH0vwx+kP2/vPP2HZa88lHB/dlFs9gCKx3JnS//xfjvscSA1faIN1+9P/Xo1Fc//vlfjv8nFxomdiokPP706c+n/iX7n6++6uzo7X008fb0P23/p/2fJfV3dlita48fv31r8s/b/4L+5f/63uJuasxZ8IG3n/558X96/58oYKjH7enDgn/u8Y9sv7jgkypGd0Gb81n+w3tSrQcXH336J8SvehLI3Xu72PKTvsK1tbshISG7b7H+71+/fvz41Nu3dz7Xemqypomx8T8j/kxm6foUYrVQ/K08Ri5nfMvY2tLOl2ibmpgMVZpsVpmyLQbAp+aTtKve5f9lFCDg5fLS85/01//t/2j888rIVGRqGoxsubiKjZEz6hiMUYk2m62tVTV0erOazTbfnvh0GJ3p0F/g89NXlDO8N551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',
    lvt:'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAACMCAMAAACkqYdDAAAC/VBMVEV6kjx/jVFlXEhmZ0hicEhrcElgZlpsa1tcZGlsbGpkfFVtflZofV5rfG1ojExenE1okmZfw3K3roS4toe3sZu4vJ7isoHmwYbhvZvmzZ7BvK3Ex7DEw77E1sjf393p8Ov39PH5+vticjNicT9ifTViizJqjixqizdsiD1sjz2zmXSypHXCn3XYonSvooOupZu8pY7Npoo2JBk2KCE7Jx1IJRxCNCFCQyBKPyFaQCBKRy9KTy9RSy9eTC1MSD9LSktXS0BYTUqFe0WEe2CSe1G1ekOThkaShmKmhlDEhUqOk2eYkmaUmWaXoGfCllHCnGXcnFfboWZbWj5bZT5lWj1kZj2KjImQnYqPmZKRmaIcJxYpJx0QPg0mOhg2ODdCQTc+QD09QEl0hlZ7hlZ3hl94hmd9kWCHkl6ElWGEnGJXZ0deakhpYlJqcFJsfUdsfU5mh1lvh12fuJKTzpDJs5rMwZyyurqx18DY2L/s3bpdbzldgS9qdT9qfz+jo3Cio3qhoZWioacvKxovKiI2OR83Qx5NPC5WPS1SSjlbSjmSaDqtZTiEh1uFhmeSkVySmlyqlGWqoWdbYDRkXzSImX+VnH4oHxYoIB8/PTFARzF1h0l6iEmFjlmGjmROWS9PWzxUWD1UYT2KgXKMi3KTlHGVnnESDRIWFRYdFhkkFxg1Lio/MClDOilCSCp3eTN3eUZ3e1N4e2N5j0iDkEiBkVKDl1JcW0hhZ1JlfEtuh0uqrovLt42xyKvXx7xEiippeTihm3WjpYYuISA3MiRJPy5MTDmFcEqDh0+SlVSqllthXy6Oi30hHh49NDF3iUJ6jWZIWjFUWzV8inOJlnMSEQohFxAvKyk8Pyp3aj1UWUhYYVJdfEplh0yXr47LtH6ut6vdxatNcDVqeCyhkHShmoUwHhY1MhtJNSxLQTiFXDeDh0CUlUaslUthXyR/hn8cHxEvLTF2hzh4jVovXCJUWyt7e3J+lHMMBwgfEQ4lJSkzPCp4VzN3bFN3b2EAAABkoGZzAAAA/3RSTlP//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wBm/IpZAABZnUlEQVR42uS8d1yT6bY2TAkw0nSo0pWAdFBhAAnSaygBIsVBhQklCoSiYAFCaCogNRBq6GChk9DRkV4EQq/SBBQURImABfD33nFm9p45s88+M39839nv9y1ITAjBrOu+1rWu9STPTff1/+dB91d+6fvvv/8ffuPa9/+Mw99/P/f/MQDogn4+ISN5+PDP/woJWu5HRlNGd3ddOWcbGthcBweprrOzs76HDx/+BZH/+wEA0X97bRrz4oPkFXfSr4kd+f7ajRvXrl2da1Xi4eW96urj52Y/Nzc3ujuakmK/6zY4SggNnZu7coR6JYWQkvL9tWsAqWvXUlJE/u8E4OsF2tXYx7ELF1ejzzEw6RvjcHBqQ6O7yyihaeGq/VURkccLo26jhKtNu4AEc48Xrs7N2acQrj5+/HhhgXZ19erVOYBWK6F47tp/EDP+MgC/IABiIDw8QuX0SxAqd88dHBzEwZt4cQRO1ODuKCHFvs8+VEhERPiq/dzVX/J+TAveq49/iV/uLiws8F6du3atmMYJcPl+98b/BQBc/O3Gj6nj446paWmPHo2nnv7hB5WXnz69jPYqXOFtAlldvTI4Ohg3GrogLCIqAuIGyPnGjRv/yP4G+Mlj2gNCQr8gw0sLHiWAECiSGzf+gwH4jQJDUa/UytJTw0E4pn66P/ZpPDX1tPLp04AVKqsMB3FFTQRCE6gPJh+2bEJrE6+QsIjQ43/GgpDwP+8K/RaCAIWrV7+pxI0bC1ev/UcC8Gt01ne++HDh9sVXr8JfgVCNjGyPbE8df/gwte3ltzgNQnUtKpoRU1VIIIC8rlKphIUbQCSERH6fPY0JwiB1wV8woN0VUiKMFhFGC/8zGfALBV64dYbNDLy7cOHibVXVV6q31SIBDqoq6mWqAJDw9vDx+w8AKcZTX55WVqHF6dOrNvv6cDg6C06jg9Djb7kCLEREhXh5f00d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'
  };
  const vehW23b={ panzer4:78, sherman:76, lvt:107 }; // V22ac: Breite in Welt-Einheiten entlang des Bildes, die Hoehe folgt dem Seitenverhaeltnis; V22aj: das LVT im Echtmass wie im 3D-Betrachter (7,65 m gegen 5,9 m Panzer IV)
  const vehLoad23b=(function(){ // V22ac: einmal laden, im Kopf-Testraum gibt es kein Image und der Baukasten bleibt
    const imgs={_any:false};
    for(const k in vehQ23b){
      if(typeof Image==='undefined'){ imgs[k]=null; continue; } // V22ac: ohne DOM laufen die Ersatz-Koerper weiter
      const im=new Image();
      im.onload=function(){ imgs._any=true; }; // V22ac: geladen setzt das Zeichen, der naechste Bildlauf baut die Tafeln
      im.src=vehQ23b[k]; imgs[k]=im;
    }
    return imgs;
  })();
  function vehPick23b(fac,key){ // V22ac: die Wehrmacht faehrt den Panzer IV, alle Alliierten teilen den Sherman-Look, das LVT bleibt das LVT
    if(key==='lvt') return vehLoad23b.lvt||null;
    if(key==='tank') return (fac==='wm')?(vehLoad23b.panzer4||null):(vehLoad23b.sherman||null);
    return null;
  }
  function vehBill23b(G,BV,sq,cc,fac){ // V22ac: das gemalte Fahrzeug als Kamera-Tafel mit weichem Schatten am Boden
    const im=vehPick23b(fac,sq.key);
    if(!im||!(im.complete&&im.naturalWidth)) return false; // V22ac: erst wenn das Bild wirklich da ist (nie eine leere Textur cachen)
    const k2=fac+'|'+sq.key+'|veh23b';
    let g=G[k2]; if(!g){ g=G[k2]={verts:[],img:im}; } // V22ac: eigene Gruppe, denn die Textur ist das gemalte Bild
    const wid=vehW23b[sq.key]||76, hgt=wid*im.naturalHeight/im.naturalWidth;
    const gy=meshH(sq.x,sq.y); // V22ac: der Fusspunkt steht auf dem geglaetteten Gelaende
    const rx=cc.r, ux=cc.u, hw=wid/2, hh=hgt/2, fx=sq.x, fz=sq.y, fy=gy+1.1;
    const flip=(Math.cos(sq.face)>0); // V22ac: alle Motive zeigen nach links, Fahrt nach Osten spiegelt das Bild
    let u0=0, u1=1; if(flip){ u0=1; u1=0; }
    const v0=0, v1=1, sh=1; // V22ac: FLIP-Y ist an, v=0 ist der Bildrand unten
    const bl=[fx-rx[0]*hw,fy-rx[1]*hw,fz-rx[2]*hw], br=[fx+rx[0]*hw,fy+rx[1]*hw,fz+rx[2]*hw],
          tl=[bl[0]+ux[0]*hgt,bl[1]+ux[1]*hgt,bl[2]+ux[2]*hgt], tr=[br[0]+ux[0]*hgt,br[1]+ux[1]*hgt,br[2]+ux[2]*hgt];
    g.verts.push(bl[0],bl[1],bl[2],u0,v0,sh, br[0],br[1],br[2],u1,v0,sh, tr[0],tr[1],tr[2],u1,v1,sh,
                 bl[0],bl[1],bl[2],u0,v0,sh, tr[0],tr[1],tr[2],u1,v1,sh, tl[0],tl[1],tl[2],u0,v1,sh);
    const sc=0.05, w2=wid*0.46, d2=hgt*0.26, ox=2.6, oz=1.4; // V22ac: weicher Schatten aus zwei gestapelten Flecken, das Fahrzeug schwebt nicht
    BV.push(fx-w2+ox,gy+0.25,fz-d2+oz,sc,sc,sc,0.15, fx+w2+ox,gy+0.25,fz-d2+oz,sc,sc,sc,0.15, fx+w2+ox,gy+0.25,fz+d2+oz,sc,sc,sc,0.15,
            fx-w2+ox,gy+0.25,fz-d2+oz,sc,sc,sc,0.15, fx+w2+ox,gy+0.25,fz+d2+oz,sc,sc,sc,0.15, fx-w2+ox,gy+0.25,fz+d2+oz,sc,sc,sc,0.15);
    const w3=wid*0.34, d3=hgt*0.18;
    BV.push(fx-w3+ox,gy+0.3,fz-d3+oz,sc,sc,sc,0.22, fx+w3+ox,gy+0.3,fz-d3+oz,sc,sc,sc,0.22, fx+w3+ox,gy+0.3,fz+d3+oz,sc,sc,sc,0.22,
            fx-w3+ox,gy+0.3,fz-d3+oz,sc,sc,sc,0.22, fx+w3+ox,gy+0.3,fz+d3+oz,sc,sc,sc,0.22, fx-w3+ox,gy+0.3,fz+d3+oz,sc,sc,sc,0.22);
    return true;
  }

  function tankBody(V,sq){ // V22x: der Panzer je Armee wie auf den Bildern: Panzer IV mit Schuerzen, Sherman/Cromwell mit hohem Heck
    const cr=Math.cos(sq.face), sr=Math.sin(sq.face);
    const Q=function(lx,lz,y){ return [sq.x+lx*cr-lz*sr, y, sq.y+lx*sr+lz*cr]; };
    const gy=meshH(sq.x,sq.y);
    const pal=squadPal(S,sq);
    const hull=hx(pal.cloth), hull2=hx(pal.cloth2), track=hx('#2b2a24'), gun=hx('#33383d');
    const wm=(sq.side==='e'); // V22x: die Wehrmacht faehrt den Panzer IV, die Alliierten Sherman und Cromwell
    const laenge=wm?85:84, breite=wm?16:15; // V22x: beide rund 5,9 bis 6,0 m lang, aber der Sherman ist schmaler
    boxR(V,Q,0,breite,laenge,8,gy+0.5,gy+13,track); // die rechte Kette, rund 40 cm breit und 90 cm hoch
    boxR(V,Q,0,-breite,laenge,8,gy+0.5,gy+13,track); // die linke Kette
    boxR(V,Q,0,breite-1.4,laenge-1,5.5,gy+6.3,gy+7.3,mulC(track,1.35)); // der helle Laufrollen-Streifen ueber den Ketten
    boxR(V,Q,0,-(breite-1.4),laenge-1,5.5,gy+6.3,gy+7.3,mulC(track,1.35));
    if(wm){ // V22x: der Panzer IV Ausf. H mit Blechschuerzen ueber den Ketten, das Markenzeichen der Spaetkriegs-Wagen
      boxR(V,Q,-1,0,78,23,gy+6,gy+20,hull); // die Wanne zwischen den Ketten, der Bug steigt an
      boxR(V,Q,34,0,10,23,gy+20,gy+26,hull); // der vordere Aufbau mit Fahrerluk
      boxR(V,Q,0,19.4,74,0.8,gy+9.5,gy+20.5,mulC(hull,0.85)); // die rechte Schuerze haengt seitlich ueber der Kette
      boxR(V,Q,0,-19.4,74,0.8,gy+9.5,gy+20.5,mulC(hull,0.85)); // die linke Schuerze
      boxR(V,Q,-40,17.5,4,3.5,gy+9,gy+12,hx('#3a3a34')); // V22x: die Ersatzketten am Heck
      kugel22u(V,Q,18,breite,gy+5.6,4.4,mulC(track,1.7)); kugel22u(V,Q,18,-breite,gy+5.6,4.4,mulC(track,1.7)); // V22y: die vorderen Laufrollen
      kugel22u(V,Q,5,breite,gy+5.6,4.4,mulC(track,1.7)); kugel22u(V,Q,5,-breite,gy+5.6,4.4,mulC(track,1.7));
      kugel22u(V,Q,-8,breite,gy+5.6,4.4,mulC(track,1.7)); kugel22u(V,Q,-8,-breite,gy+5.6,4.4,mulC(track,1.7));
      kugel22u(V,Q,-21,breite,gy+5.6,4.4,mulC(track,1.7)); kugel22u(V,Q,-21,-breite,gy+5.6,4.4,mulC(track,1.7)); // V22y: die hinteren Laufrollen
      kugel22u(V,Q,31,breite,gy+10.5,4.2,mulC(track,1.55)); kugel22u(V,Q,31,-breite,gy+10.5,4.2,mulC(track,1.55)); // V22y: das Antriebsrad vorn wie beim echten Panzer IV
      kugel22u(V,Q,-33,breite,gy+10.5,4.2,mulC(track,1.55)); kugel22u(V,Q,-33,-breite,gy+10.5,4.2,mulC(track,1.55)); // V22y: das Leitrad hinten
      kugel22u(V,Q,38.4,2.4,gy+22.4,1.7,gun); // V22y: das Bug-MG in der Kugelblende
      rodR(V,Q,38.4,2.4,gy+22.4,41.5,2.4,gy+22.6,0.42,gun); // V22y: der kurze MG-Lauf aus der Blende
      torsoK(V,Q,0,0,gy+20,0,0,gy+28.5,9.6,8.2,hull2); // der Turm als runder Kessel mit weicher Kuppe
      kugel22u(V,Q,0,0,gy+28.5,3.4,hull2); // die Kommandanten-Kuppel
      rodR(V,Q,8,0,gy+24.5,60,0,gy+27.5,1.8,gun); // die KwK 40, das Rohr ragt weit vor wie beim echten Panzer IV, 5,92 m lang
      rodR(V,Q,60,0,gy+27.5,64,0,gy+27.8,2.4,mulC(gun,0.8)); // die Muedungs-Bremse am Rohr-Ende, V22ab: so weit vor wie auf dem Vorlage-Bild
    } else { // V22x: der Sherman der US-Truppen und der Cromwell der Briten mit hohem Heck und Turm mittig
      boxR(V,Q,0,0,80,22,gy+6,gy+21,hull); // die hohe Wanne, beim Sherman steht der Motorraum hoch an
      boxR(V,Q,28,0,8,22,gy+21,gy+24.5,hull); // die vordere Fahrer-Haube
      torsoK(V,Q,2,0,gy+21,2,0,gy+29.5,8.6,7.4,hull2); // V22ab: der Turm sitzt leicht vor der Mitte wie beim Sherman
      kugel22u(V,Q,2,1.8,gy+29.5,2.4,hull2); // die Kommandanten-Kuppel
      boxR(V,Q,2,0,1.8,20,gy+23,gy+24,hull); // der Turmkorb als schmales Band unter der Kuppel
      rodR(V,Q,10.5,0,gy+25,50,0,gy+27,1.7,gun); // die 75-mm-Kanone ragt weit vorn, V22ab: Rohr-Laenge wie auf dem Vorlage-Bild
      rodR(V,Q,-36,6,gy+8,-38,6,gy+12,1.1,hx('#3a3a34')); // V22x: die Auspuff-Rohre am Heck
      rodR(V,Q,-36,-6,gy+8,-38,-6,gy+12,1.1,hx('#3a3a34'));
      kugel22u(V,Q,20,breite,gy+5.8,4.6,mulC(track,1.7)); kugel22u(V,Q,20,-breite,gy+5.8,4.6,mulC(track,1.7)); // V22y: die vorderen Laufrollen der Bugie-Gruppen
      kugel22u(V,Q,7,breite,gy+5.8,4.6,mulC(track,1.7)); kugel22u(V,Q,7,-breite,gy+5.8,4.6,mulC(track,1.7));
      kugel22u(V,Q,-6,breite,gy+5.8,4.6,mulC(track,1.7)); kugel22u(V,Q,-6,-breite,gy+5.8,4.6,mulC(track,1.7));
      kugel22u(V,Q,-19,breite,gy+5.8,4.6,mulC(track,1.7)); kugel22u(V,Q,-19,-breite,gy+5.8,4.6,mulC(track,1.7)); // V22y: die hinteren Laufrollen
      kugel22u(V,Q,-33,breite,gy+8.8,3.2,mulC(track,1.55)); kugel22u(V,Q,-33,-breite,gy+8.8,3.2,mulC(track,1.55)); // V22ab: die Spannrolle hinten, das grosse Rad sitzt vorn
      kugel22u(V,Q,32,breite,gy+10.6,4.4,mulC(track,1.55)); kugel22u(V,Q,32,-breite,gy+10.6,4.4,mulC(track,1.55)); // V22ab: der Antriebs-Kranz vorn, das groesste Rad am Bug
      kugel22u(V,Q,38.6,4.2,gy+15.6,1.5,gun); // V22y: das Bug-MG in der Wannen-Front
      rodR(V,Q,38.6,4.2,gy+15.6,41.8,4.2,gy+15.8,0.4,gun); // V22y: der kurze MG-Lauf aus der Blende
    }
  }
  function lvtBody(V,sq){ // V22w: das Landungsboot LVT-4 Buffalo in echten Proportionen: 7,95 m lang, 3,25 m breit, die Ketten laufen um den Rumpf
    const cr=Math.cos(sq.face), sr=Math.sin(sq.face);
    const Q=function(lx,lz,y){ return [sq.x+lx*cr-lz*sr, y, sq.y+lx*sr+lz*cr]; };
    const gy=meshH(sq.x,sq.y);
    const pal=squadPal(S,sq);
    const hull=hx(pal.cloth), hull2=hx(pal.cloth2), track=hx('#2b2a24');
    boxR(V,Q,0,17.5,108,8,gy+0.5,gy+16,track); // die rechte Schwimm-Kette um den ganzen Rumpf
    boxR(V,Q,0,-17.5,108,8,gy+0.5,gy+16,track); // die linke Schwimm-Kette
    boxR(V,Q,-2,0,92,28,gy+5,gy+16,hull); // der Laderaum zwischen den Ketten
    boxR(V,Q,36,0,16,18,gy+16,gy+27,hull2); // der Fahrerstand vorn
    boxR(V,Q,43.5,0,2.5,15,gy+19,gy+26,hx('#9fb3b8')); // die Panzerglasscheibe vor dem Fahrer
    rodR(V,Q,-46,0,gy+7,-56,0,gy+7,1.0,hull2); // die Heckrampe-Anlenkung
    kugel22u(V,Q,36,0,gy+28.0,2.0,hull2); // V22y: der Waffen-Ring auf dem Fahrerstand
    rodR(V,Q,36,0,gy+29.3,43,0,gy+29.7,0.45,hx('#3f4348')); // V22y: das MG auf dem Ring, seitenbereit gegen Angreifer
  }
  function jeepBody(V,sq){ // V22al: der Willys Jeep im Echtmass wie im 3D-Betrachter: 3,36 m lang (47 Welt-Einheiten) und 1,58 m breit, offen mit Windschutzscheibe und Ersatzrad
    const cr=Math.cos(sq.face), sr=Math.sin(sq.face);
    const Q=function(lx,lz,y){ return [sq.x+lx*cr-lz*sr, y, sq.y+lx*sr+lz*cr]; };
    const gy=meshH(sq.x,sq.y);
    const pal=squadPal(S,sq);
    const hull=hx(pal.cloth), hull2=hx(pal.cloth2), rad=hx('#2b2a24');
    kugel22u(V,Q,14,11.5,gy+5.3,5.3,rad); kugel22u(V,Q,14,-11.5,gy+5.3,5.3,rad); // V22al: die vier Räder vorn, 0,75 m im Durchmesser
    kugel22u(V,Q,-13,11.5,gy+5.3,5.3,rad); kugel22u(V,Q,-13,-11.5,gy+5.3,5.3,rad); // V22al: die vier Räder hinten
    boxR(V,Q,10,0,15,15,gy+4.5,gy+12,hull); // die flache Motorhaube vorn
    boxR(V,Q,-9,0,28,19,gy+2.5,gy+12,hull2); // der offene Wagenkasten mit den Sitzen
    boxR(V,Q,5.5,0,1.2,16,gy+12,gy+18.5,hx('#4a3f2e')); // der Holzrahmen der Windschutzscheibe
    boxR(V,Q,7.2,0,0.8,14,gy+12.5,gy+17.5,hx('#9fb3b8')); // die getönte Glasscheibe darin
    kugel22u(V,Q,-21.5,0,gy+8,4.6,rad); // das Ersatzrad am Heck, halb versenkt in der Kuhle
    boxR(V,Q,-19,0,4,17,gy+11,gy+13,hull2); // der kleine Kasten hinten für den Kraftstoff
    const sd=sq.x*7.31+sq.y*3.7;
    const uni=hx(pal.cloth), hel=hx(pal.helm), skn=hx(pal.skin);
    const style=(sq.side==='e')?'wm':(S.fac==='usa'?'us':'brit');
    figK(V,Q,-6.5,3.5,'marsch',gy-4,uni,hel,skn,style,'vorn',sd+5,(sq.path?walkPh22q(sq):0)); // V22al: der Fahrer hinter der Windschutzscheibe, Kopf und Schultern über dem Kasten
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
  function schwerBody(V,sq){ // V22al: der schwere Panzer im Echtmass wie im 3D-Betrachter: Hülle 6,32 m (88 Welt-Einheiten), 3,74 m breit über die Ketten, der Tiger I der Wehrmacht
    const cr=Math.cos(sq.face), sr=Math.sin(sq.face);
    const Q=function(lx,lz,y){ return [sq.x+lx*cr-lz*sr, y, sq.y+lx*sr+lz*cr]; };
    const gy=meshH(sq.x,sq.y);
    const pal=squadPal(S,sq);
    const hull=hx(pal.cloth), hull2=hx(pal.cloth2), track=hx('#2b2a24'), gun=hx('#3f4348');
    const wm=(sq.side==='e'); // die Wehrmacht faehrt den Tiger I, die Alliierten Churchill und Pershing
    boxR(V,Q,0,26,88,12,gy+0.5,gy+15,track); // die rechte breite Kette, einen Meter breit wie beim echten Tiger
    boxR(V,Q,0,-26,88,12,gy+0.5,gy+15,track); // die linke breite Kette
    boxR(V,Q,0,25,84,6,gy+7.5,gy+8.8,mulC(track,1.35)); // der helle Streifen der Stützrollen über der rechten Kette
    boxR(V,Q,0,-25,84,6,gy+7.5,gy+8.8,mulC(track,1.35)); // über der linken Kette
    boxR(V,Q,-2,0,84,40,gy+6,gy+21,hull); // die hohe Wanne, beim Tiger fast einen Meter über den Ketten
    kugel22u(V,Q,32,26,gy+9,3.4,mulC(track,1.7)); kugel22u(V,Q,32,-26,gy+9,3.4,mulC(track,1.7)); // die vordersten Rollen
    kugel22u(V,Q,17,26,gy+9,3.4,mulC(track,1.7)); kugel22u(V,Q,17,-26,gy+9,3.4,mulC(track,1.7));
    kugel22u(V,Q,2,26,gy+9,3.4,mulC(track,1.7)); kugel22u(V,Q,2,-26,gy+9,3.4,mulC(track,1.7));
    kugel22u(V,Q,-13,26,gy+9,3.4,mulC(track,1.7)); kugel22u(V,Q,-13,-26,gy+9,3.4,mulC(track,1.7));
    kugel22u(V,Q,-28,26,gy+9,3.4,mulC(track,1.7)); kugel22u(V,Q,-28,-26,gy+9,3.4,mulC(track,1.7)); // die hintersten Rollen
    torsoK(V,Q,(wm?-3:3),0,gy+21,(wm?-3:3),0,gy+34,11,9.6,hull2); // der grosse Turm, beim Tiger leicht vor der Wannen-Mitte
    kugel22u(V,Q,(wm?-3:3),0,gy+34,3.1,hull2); // die Beobachtungs-Warze auf dem Turm
    rodR(V,Q,(wm?7:14),0,gy+25.5,(wm?68:56),0,gy+28,2.1,gun); // die lange Kanone, beim Tiger reicht das Rohr bis 8,45 m Gesamtlaenge
    rodR(V,Q,(wm?68:56),0,gy+28,(wm?71:59),0,gy+29.2,2.8,mulC(gun,0.85)); // die dicke Mündung am Rohr-Ende
    kugel22u(V,Q,-42,12,gy+23.5,5,hx('#3a3a34')); kugel22u(V,Q,-42,-12,gy+23.5,5,hx('#3a3a34')); // die Auspuff-Töpfe am Heck
    if(wm){ rodR(V,Q,40,9,gy+16,43,9,gy+16.2,0.5,gun); } // das Fahrer-MG in der Wannen-Front des Tiger
    else { boxR(V,Q,34,0,8,36,gy+21,gy+25,hull2); } // die hohe Fahrerhaube von Churchill und Pershing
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
      figK(V,Q,4.5,0,'marsch',gy,uni,hel,skn,style,'vorn',sd+1,walkPh22q(sq),[4,0.9,19.8,6.5,0.7,19.9]); // V22z: der vordere Mann im Takt, beide Haende am Gehaeuse
      if(b>=3){ // bei Verlusten faellt der zweite Mann zuerst weg, die Munitionskiste bleibt weg
        figK(V,Q,-4.5,0,'marsch',gy,uni,hel,skn,style,'vorn',sd+3,(walkPh22q(sq)+4)%8,[7,0.9,19.5,4.5,0.8,19.55]); // V22z: der zweite Mann dahinter im Gegentakt, die Haende an der Schulterstuetze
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
      figK(V,Q,5.8,0,'knie',gy,uni,hel,skn,style,'vorn',sd+1,0,[2,0.8,10.7,4.5,0.6,10.85]); // V22y: der Schuetze kniet hinter dem Lauf, beide Haende am Gehaeuse, V22z: die Finger liegen am Gehaeuse
      if(b>=3){ // bei Verlusten faellt der zweite Mann zuerst weg
        figK(V,Q,-3.8,5.6,'knie',gy,uni,hel,skn,style,'frei',sd+3,0); // der Lader kniet daneben und reicht die Gurtbox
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
      if(sq.side==='p'||squadVisibleF(S,sq)) s+=sq.id+'|'+Math.round(sq.x*0.5)+','+Math.round(sq.y*0.5)+'|'+sq.face.toFixed(2)+'|'+Math.round(sq.hp)+'|'+(sq.path?('m'+walkPh22q(sq)):'s')+';'; // V22o: der Schritt gehoert in den Stempel, Ankommen baut neu
    }
    return s;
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
      else if(sq.key==='tank'){ if(!vehBill23b(G,BV,sq,cc,fac)) tankBody(BV,sq); } // V22ac: die gemalte Tafel, solange das Bild fehlt der Baukasten
      else if(sq.key==='lvt'){ if(!vehBill23b(G,BV,sq,cc,fac)) lvtBody(BV,sq); } // V22ac: das LVT ebenfalls als gemalte Tafel
      else if(sq.key==='jeep'){ jeepBody(BV,sq); } // V22al: der Jeep als Baukasten-Koerper, es gibt kein gemaltes Bild fuer ihn
      else if(sq.key==='car'){ carBody(BV,sq); } // V22al: der Spähwagen als Baukasten-Koerper
      else if(sq.key==='htank'){ schwerBody(BV,sq); } // V22al: der schwere Panzer als Baukasten-Koerper
      else { footBody(BV,sq); } // alle Fuss-Teams als Figuren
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
        if(sp.x0!==undefined){ streak(sp.x0,sp.y0,sp.x1,sp.y1,meshH(sp.x0,sp.y0)+11,1.25,[1,0.86,0.44],f*0.75); bb(sp.x0,meshH(sp.x0,sp.y0)+11.5,sp.y0,2.6+2*k,[1,0.92,0.6],f*0.85); }
        bb(sp.x1!==undefined?sp.x1:sp.x,meshH(sp.x1!==undefined?sp.x1:sp.x,sp.y1!==undefined?sp.y1:sp.y)+11,sp.y1!==undefined?sp.y1:sp.y,2.2+2.5*k,[1,0.88,0.5],f*0.9);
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
      if(vehLoad23b._any){ vehLoad23b._any=false; st.unitKey=''; } // V22ac: sind die gemalten Fahrzeug-Bilder fertig, baut der naechste Bildlauf die Tafeln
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
    camCalc:camCalc, hAt:hAt, meshH:meshH, setBtn:function(b){ st.btn=b; syncBtn(); }, setChip:function(c){ st.chip=c; syncBtn(); }, _st:st, _veh:vehLoad23b };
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
