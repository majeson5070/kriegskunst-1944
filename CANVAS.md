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
      <div class="sub" style="margin-top:8px;margin-bottom:0;font-size:11px">Spiel-Stand: V22v · 4. Dezember 2026</div>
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
        <li><b>Karte neu würfeln:</b> Nach <b>EINZELSCHLACHT BEGINNEN</b> stellst du im <b>Karten-Generator</b> dein Spielfeld ein: Die Knöpfe wählen den Kartentyp (Flussland, Seenplatte, Waldland, Bergland oder Steppe), mit <b>KARTE WÜRFELN</b> würfelst du <b>Typ, Nummer und Angriffsrichtung komplett neu</b>. Bei <b>ANGRIFFSRICHTUNG</b> kannst du die gewürfelte Richtung noch von Hand ändern: West nach Ost (Standard), oder gedreht (du unten gegen oben, oder du oben gegen unten). Jede Karte ist garantiert begehbar.</li>
        <li><b>Dein Offizier:</b> Er ist dein Kommandant mit eigenem Namen, stärkt nahe Truppen im Kampf (+20 %) und sammelt Geflüchtete. Fällt er, verlieren die Truppen ihren Halt.</li>
        <li><b>Sichtnebel:</b> Deine Truppen sehen nur ihre Umgebung. Alles andere erkundest du erst. Feinde sind nur in Sichtweite sichtbar. <b>Eigene Orte und eigene Bunker halten ihre Umgebung immer klar</b>, auch wenn keine Truppe dort steht. <b>Was einmal aufgeklärt ist, bleibt aufgedeckt:</b> Bei Rekrut bleibt es taghell, bei Veteran kaum getrübt, nur bei Elite dunkelt es wieder ein.</li>
        <li><b>Mehrere Truppen wählen:</b> Finger auf die Karte legen, kurz ruhig halten, bis der gestrichelte Ring erscheint, dann einen Rahmen um die Truppen ziehen. Kurzes Ziehen ohne Halten bewegt die Karte. Ein Verband marschiert in <b>Dreier-Reihen</b>: immer drei Truppen nebeneinander, Reihe hinter Reihe (drei, dann drei, dann drei und so weiter). Fuss-Truppen laufen vorne, Fahrzeuge folgen dahinter. Das Ziel direkt antippen: Die gewählte Gruppe marschiert sofort los, ohne den Auswahl-Modus vorher zu beenden.</li>
        <li><b>Nur der Buffalo schwimmt:</b> Das Landungsvehicle Buffalo-LVT durchquert auch Flüsse und Seen. Alle anderen Truppen brauchen Brücken. Truppen in eigenen Orten oder neben Bunkern graben sich ein und stecken 35 % weniger Schaden weg.</li>
        <li><b>Sanitäter:</b> Der <b>Sanitätertrupp</b> heilt laufend die verwundetste eigene Truppe in seiner Nähe und kratzt auch die Moral hoch. Panzer repariert er nicht. Er greift niemals von selbst an und bekommt auch keinen Angriffsbefehl. Briten: Feldsanitäter (RAMC), Kanada: Feldsanitäter, USA: Medic-Trupp.</li>
        <li><b>Artillerie braucht Zielsicht:</b> Die <b>Feldhaubitze</b> feuert sehr weit (300 m), sieht selbst aber nur 2 Felder weit. Feuern kann sie nur auf Ziele, die eigene Truppen sehen. Schick die Infanterie als Vortrupp vor, dann feuert die Artillerie aus der Deckung. Sie folgt Feinden nicht, sondern hält ihre Stellung.</li>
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
        <li>Im Hauptmenü erzeugt <b>NEUE KARTE WÜRFELN</b> einen neuen Kartentyp mit neuer Zufallskarte: Flussland, Seenplatte, Waldland, Bergland, Steppe.</li>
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
      <div class="sub" style="margin-top:8px;margin-bottom:10px;font-size:11px">Spiel-Stand: V22v · 4. Dezember 2026</div>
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
