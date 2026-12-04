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
      <div class="sub" style="margin-top:8px;margin-bottom:0;font-size:11px">Spiel-Stand: V22ad · 4. Dezember 2026</div>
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
      <div class="sub" style="margin-top:8px;margin-bottom:10px;font-size:11px">Spiel-Stand: V22ad · 4. Dezember 2026</div>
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
  if(t.hq){ c.fillStyle='#8d6b4f'; c.fillRect(cx-12,cy-8,24,16); c.fillStyle='#6e4f35'; c.fillRect(cx-15,cy-13,30,6); }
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
  // Halle mit Satteldach
  c.fillStyle=w.side==='p'?'#7d7466':'#6d6357';
  c.beginPath(); c.moveTo(-15,4); c.lineTo(-15,-6); c.lineTo(0,-12); c.lineTo(15,-6); c.lineTo(15,4); c.closePath(); c.fill();
  c.fillStyle=w.side==='p'?'#948a79':'#857a6d';
  c.beginPath(); c.moveTo(-12,-5.4); c.lineTo(0,-10.6); c.lineTo(12,-5.4); c.lineTo(0,-0.6); c.closePath(); c.fill();
  c.strokeStyle='rgba(30,26,20,0.5)'; c.lineWidth=1;
  for(let i=2;i>=-2;i--){ c.beginPath(); c.moveTo(i*4.6-1.6,-5.6-Math.abs(i)*0.9); c.lineTo(i*4.6-1.6,-1.4-Math.abs(i)*0.9); c.stroke(); }
  // Werkstor und beleuchtetes Fenster
  c.fillStyle='#3a352c'; c.fillRect(-4,0.5,8,3.5);
  c.fillStyle='rgba(255,214,140,0.9)'; c.fillRect(6.5,-8.5,3,4);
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
  c.strokeStyle='rgba(255,246,214,0.28)'; c.lineWidth=1.4; // V21h: Lichtkante am Dach nach Nordwest
  c.beginPath(); c.moveTo(0,-13); c.lineTo(-15,-6); c.stroke();
  c.strokeStyle='rgba(20,24,14,0.30)'; c.lineWidth=1.4; // V21h: Schattenkante am Dach nach Suedost
  c.beginPath(); c.moveTo(0,-13); c.lineTo(15,-6); c.stroke();
  c.strokeStyle='rgba(28,24,18,0.5)'; c.lineWidth=0.8;
  for(let i=1;i<4;i++){ c.beginPath(); c.moveTo(-15+i*7.5,-6.4); c.lineTo(-15+i*7.5,-0.4); c.stroke(); }
  // Kistenstapel vor dem Tor
  c.fillStyle='#8a6a3f'; c.fillRect(-6,5,6,4); c.fillRect(-2,5,6,4);
  c.fillStyle='#a5824f'; c.fillRect(-7,9,7,3); c.fillRect(3,8,5,3);
  c.fillStyle='#3a352c'; c.fillRect(7,0,5,5);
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
    if(PLACING){
      if(PLACINGK==='werk') placeWerk(w.x,w.y);
      else if(PLACINGK==='house') placeHouse(w.x,w.y);
      else if(PLACINGK==='kas') placeKaserne(w.x,w.y);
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
      } else if(SEL.length===1&&SEL[0]===hit.id){
        SEL=[]; // gleiche Truppe noch mal antippen: abwaehlen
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
  if(e.key==='Escape'){ SEL=[]; if(BUIOPEN) closeBuildPop(); if(PLACING){ PLACING=false; pushMsg(S,'Bau abgebrochen.'); } if(PIOBUILD){ pioRefund(S); pushMsg(S,'Bauauftrag abgebrochen: Kosten zurückerstattet.'); } if(GROUP){ groupOff(); } }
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
const BNAMES={inf:'Schützen', mg:'MG', at:'Panzerabw.', tank:'Panzer', art:'Haubitze', lvt:'Buffalo', medi:'Sanitäter', pionier:'Pioniere'};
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
    add('Werkstatt',WP.mun+' 🔩 · '+WP.fuel+' ⛽ · Platz wählen','Werkstatt: baut und repariert Panzer, Haubitzen, Buffalo (110 m).',WP.mun,WP.fuel,startWerkPlace);
  } else if(BUILDMODE==='kas'){
    for(const key of ['inf','mg','at','medi','pionier']){
      const c=PROD[key];
      add(((FMODS[curFac]&&FMODS[curFac][key])||BNAMES[key]),c.mun+' 🔩 · '+c.fuel+' ⛽ · '+c.t+' s','Wird in der Kaserne gebaut.',c.mun,c.fuel,function(){ tryBuild(key); });
    }
  } else if(BUILDMODE==='werk'){
    for(const key of ['tank','art','lvt']){
      const c=PROD[key];
      add(((FMODS[curFac]&&FMODS[curFac][key])||BNAMES[key]),c.mun+' 🔩 · '+c.fuel+' ⛽ · '+c.t+' s','Wird in der Werkstatt gebaut. Reparatur im Umkreis inklusive.',c.mun,c.fuel,function(){ tryBuild(key); });
    }
  }
}
let PLACING=false, PLACINGK='';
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
    if(BUILDMODE!=='hq'){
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
    d.innerHTML='<div class="flag">'+f.flag+'</div><div class="nm">'+f.land+' · '+f.name+'</div><div class="ds">'+f.desc+'</div>';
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
  $('armyChip').innerHTML=FACTIONS[S.fac].flag+' '+FACTIONS[S.fac].land;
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
  function houseB(V,o,sc){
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
    detailB(V,x0,x1,z0,z1,y0,y1,yr,zm,rpx); // V21q: Firstband, Fenster, Tür, Schornstein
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
    const y0=hAt(x,z)-1, y1=y0+5, zf=z+8.35, dk=[0.08,0.09,0.10];
    quadC(V,[x-8,y1-1.6,zf].concat(dk),[x+8,y1-1.6,zf].concat(dk),[x+8,y1-0.6,zf].concat(dk),[x-8,y1-0.6,zf].concat(dk));
  }
  function sandbagB(V,x,z){ // V22d: Sandsack-Ring um den Bunker wie in der flachen Karte
    const gy=hAt(x,z), sc=hx('#6d6353');
    for(let i=0;i<8;i++){ const a2=i/8*Math.PI*2+0.39, sx=x+Math.cos(a2)*15, sz=z+Math.sin(a2)*10.5;
      boxC(V,sx-3,sx+3,gy,gy+2.6,sz-2.3,sz+2.3,sc); }
  }
  function roofT(V,x,z){ // V21q: kleines Spitzdach für den Wachturm
    const y0=hAt(x,z)-1, yb=y0+24, yt=yb+6, c=hx('#4d4238');
    tri(V,x-7,yb,z-7,c[0],c[1],c[2], x+7,yb,z-7,c[0],c[1],c[2], x,yt,z,c[0],c[1],c[2]);
    tri(V,x-7,yb,z+7,c[0],c[1],c[2], x,yt,z,c[0],c[1],c[2], x+7,yb,z+7,c[0],c[1],c[2]);
    tri(V,x-7,yb,z-7,c[0],c[1],c[2], x,yt,z,c[0],c[1],c[2], x-7,yb,z+7,c[0],c[1],c[2]);
    tri(V,x+7,yb,z-7,c[0],c[1],c[2], x+7,yb,z+7,c[0],c[1],c[2], x,yt,z,c[0],c[1],c[2]);
  }
  function werkB(V,w){ // V22d: Werkstatt als echte Halle mit Satteldach, Werkstor, Fenster, Anbau und Kran
    const px=(w.side==='p'), wall=hx(px?'#7d7466':'#6d6357'), roof=hx(px?'#948a79':'#857a6d');
    const x=w.x, z=w.y, gy=hAt(x,z)-1;
    const x0=x-17,x1=x+17,z0=z-13,z1=z+13,y1=gy+10,yr=gy+17;
    shadowQ(V,x,z,44,34);
    const wN=mulC(wall,1.14), wS=mulC(wall,0.66), rN=mulC(roof,1.15), rS=mulC(roof,0.58), rW=mulC(roof,0.85);
    quadC(V,[x0,gy,z0].concat(wN),[x1,gy,z0].concat(wN),[x1,y1,z0].concat(wN),[x0,y1,z0].concat(wN));
    quadC(V,[x0,gy,z1].concat(wS),[x0,y1,z1].concat(wS),[x1,y1,z1].concat(wS),[x1,gy,z1].concat(wS));
    quadC(V,[x0,gy,z0].concat(wN),[x0,y1,z0].concat(wN),[x0,y1,z1].concat(wN),[x0,gy,z1].concat(wN));
    quadC(V,[x1,gy,z0].concat(wS),[x1,gy,z1].concat(wS),[x1,y1,z1].concat(wS),[x1,y1,z0].concat(wS));
    quadC(V,[x0,y1,z0].concat(rN),[x1,y1,z0].concat(rN),[x1,yr,z].concat(rN),[x0,yr,z].concat(rN));
    quadC(V,[x0,y1,z1].concat(rS),[x0,yr,z].concat(rS),[x1,yr,z].concat(rS),[x1,y1,z1].concat(rS));
    tri(V,x0,y1,z0,rW[0],rW[1],rW[2], x0,y1,z1,rW[0],rW[1],rW[2], x0,yr,z,rW[0],rW[1],rW[2]);
    tri(V,x1,y1,z0,rW[0],rW[1],rW[2], x1,yr,z,rW[0],rW[1],rW[2], x1,y1,z1,rW[0],rW[1],rW[2]);
    const zf=z1+0.35, dk=[0.10,0.11,0.13], gl=[1.0,0.85,0.4];
    quadC(V,[x-8,gy+0.5,zf].concat(dk),[x+8,gy+0.5,zf].concat(dk),[x+8,gy+7,zf].concat(dk),[x-8,gy+7,zf].concat(dk));
    quadC(V,[x+9,gy+3,zf].concat(gl),[x+15,gy+3,zf].concat(gl),[x+15,gy+9,zf].concat(gl),[x+9,gy+9,zf].concat(gl));
    const wing=hx('#8a7452'), kran=hx('#4a3f2e');
    boxB(V,x-21,z,12,14,7,wing);
    boxC(V,x+17,x+19,gy+6,gy+19,z-1,z+1,kran);
    boxC(V,x+17,x+31,gy+17.5,gy+19,z-1,z+1,kran);
  }
  function towerB(V,t){ // V22d: Holzturm mit schraegen Beinen, Streben, Plattform und Bruestung wie in der flachen Karte
    const x=t.x, z=t.y, gy=hAt(x,z), leg=hx('#6b4f33'), plt=hx('#8a6b45'), bra=hx('#a5825a');
    shadowQ(V,x,z,30,22);
    quadC(V,[x-9,gy,z-7].concat(leg),[x-5.5,gy+19,z-4].concat(leg),[x-4.1,gy+19,z-4].concat(leg),[x-7.6,gy,z-7].concat(leg));
    quadC(V,[x+9,gy,z-7].concat(leg),[x+7.6,gy,z-7].concat(leg),[x+4.1,gy+19,z-4].concat(leg),[x+5.5,gy+19,z-4].concat(leg));
    quadC(V,[x-9,gy,z+7].concat(leg),[x-7.6,gy,z+7].concat(leg),[x-4.1,gy+19,z+4].concat(leg),[x-5.5,gy+19,z+4].concat(leg));
    quadC(V,[x+9,gy,z+7].concat(leg),[x+5.5,gy+19,z+4].concat(leg),[x+4.1,gy+19,z+4].concat(leg),[x+7.6,gy,z+7].concat(leg));
    quadC(V,[x-6,gy+8,z-6].concat(leg),[x+6,gy+8,z-6].concat(leg),[x+6,gy+9.2,z-6].concat(leg),[x-6,gy+9.2,z-6].concat(leg));
    quadC(V,[x-6,gy+8,z+6].concat(leg),[x-6,gy+9.2,z+6].concat(leg),[x+6,gy+9.2,z+6].concat(leg),[x+6,gy+8,z+6].concat(leg));
    quadC(V,[x-6,gy+8,z-6].concat(leg),[x-6,gy+9.2,z-6].concat(leg),[x-6,gy+9.2,z+6].concat(leg),[x-6,gy+8,z+6].concat(leg));
    quadC(V,[x+6,gy+8,z-6].concat(leg),[x+6,gy+8,z+6].concat(leg),[x+6,gy+9.2,z+6].concat(leg),[x+6,gy+9.2,z-6].concat(leg));
    boxC(V,x-12,x+12,gy+19,gy+23,z-6,z+6,plt);
    boxC(V,x-12,x+11.4,gy+23,gy+26,z-6,z-5.4,bra);
    boxC(V,x-12,x+11.4,gy+23,gy+26,z+5.4,z+6,bra);
    boxC(V,x-12,x-11.4,gy+23,gy+26,z-6,z+6,bra);
    boxC(V,x+11.4,x+12,gy+23,gy+26,z-6,z+6,bra);
  }
  function buildBldg(){
    const V=[];
    const vis=function(o){ if(o.side!=='e') return 1; return (tileFog(S,Math.floor(o.x/TILE),Math.floor(o.y/TILE))&2)?1:0; };
    for(const h of S.houses){ if(!vis(h)) continue; houseB(V,h,1,1); }
    for(const k of S.kasernes){ if(!vis(k)) continue; houseB(V,k,1.3,1); }
    for(const b of S.bunkers){ if(!vis(b)) continue; boxB(V,b.x,b.y,26,20,8,hx('#6a675a'),1); slitB(V,b.x,b.y); sandbagB(V,b.x,b.y); } // V21q: Bunker mit Schießscharte; V22a: staerker bemessen; V22d: Sandsaecke davor
    for(const w of S.werks){ if(!vis(w)) continue; werkB(V,w); } // V22d: Halle mit Dach, Tor, Fenster, Anbau und Kran statt kahlen Kasten
    for(const t of S.towers){ if(!vis(t)) continue; towerB(V,t); roofT(V,t.x,t.y); } // V21q: Wachturm mit Spitzdach; V22d: Holzbeine und Bruestung
    for(const t of S.towns){ // V21o: jeder Ort bekommt seine fünf Häuser als echte 3D-Körper
      if(!(tileFog(S,t.x,t.y)&1)) continue;
      const tcx=t.x*TILE+16, tcy=t.y*TILE+16, trnd=mulberry32(t.x*31+t.y);
      const toff=[[-58,-8],[0,-40],[58,-4],[-30,26],[24,28]]; // V22a: gleiche Stellen wie in der flachen Karte
      for(const h of toff){ townHouseB(V,tcx+h[0],tcy+h[1],34+trnd()*8,20+trnd()*6,trnd); } // V22a: groessere Grundrisse; V21v: Zufalls-Generator mitgeben für Paletten und Höhen
      flagB(V,tcx-50,tcy-26,t); // V22c: die Fahne des Besitzers weht als Koerper ueber dem Ort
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
      const md22p=(sq.key==='cmd')?'offz':((sq.key==='at')?'vorn':(waffe?'waffe':'frei')); // V22p: der Offizier mit Pistole, die Panzerabwehr stuetzt das Rohr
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
    if(sq.key==='pionier'){ // V22x: die Pioniere tragen Schaufel und Sprengladung, jeder sieht sofort: hier wird gebaut
      for(let i=0;i<n;i++){ const lz22p=(i-(n-1)/2)*8.5;
        rodR(V,Q,-2.6,lz22p,gy+13.5,-1.5,lz22p,gy+22.5,0.35,hx('#6e5230')); // der Schaufel-Stiel schraeg am Ruecken
        boxR(V,Q,-2.9,lz22p,1.6,2.0,gy+12.6,gy+14.6,hx('#565650')); // das Stahl-Blatt unten
        boxR(V,Q,-1.6,lz22p+2.4,1.2,1.2,gy+17.6,gy+18.8,hx('#8a7444')); // der Sprengladungs-Block an der Seite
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
  const vehW23b={ panzer4:78, sherman:76, lvt:90 }; // V22ac: Breite in Welt-Einheiten entlang des Bildes, die Hoehe folgt dem Seitenverhaeltnis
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

  const solQ23d={ // V22ad: die gemalten Soldaten je Armee und Rolle, Stil der Nutzer-Vorlage, Magenta weggekeyt
    'usa|inf':[ 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFMAAADICAMAAACjzS2yAAABg1BMVEUSAgIaAwQjAwUnCgYiBwwjDhYuDQ0uERY1Cg41EQ82EhU2FRs8EhJGEhE8FhtGFhw2IBI5IBtCGxxDJRlMIBhKICBMKR9OMB40IipBJytHISdHMzNPJyNNKy5PMzJPQzFbHxZdICBXLh9mLR5XKSlXNCtjKClkMi1aQCdoQCdcQDRnQjVbTzVeUztqTjVrVzl8MB55Myx7QCl6QzZ2UTF2VDp0XTp9YTyMNyCMOCeNQCyLUTiXOyKXPyuYTzapUThSQEJnT0JzVEF2YUJ/WkJ/ZUOAakSFbUVbSEt0WkuDZUqFcEpeUFd9X1ZhXXN8aXGPVkSLakaJcUiNc0iLbkuNdEuNcU2PaV2gV0OhaUega1KgbGuyYkmybl/IaU/PcWKQd02Yek+YfFaWfnevglnDfVq4f3W/mHTUf2Hng2Tfi3Htk3PhoXrronrvoXvvrYGXh5C2jZGqmqisqMvSlJfaspbZsrLVyNPvqorvtIvvuo/ww5buvK7xzajz3ML38O4AAACDn+rBAAAAgXRSTlP//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wCSyONPAAAeAUlEQVR42qWbiV9p2xfAicxDQqaSIXMRp+GijClC6JaZBqKkLkKT6E//rX2O7q3evb/c99a79epTfa1pr73WPhvpdTJJ3N3d3911Ond3d63WF79LmoAXvru/v7/rtBKJg4NEItHq3HXuEv+NeXc/ugdgPOb3ryyvrMRiBwnQt/UfmC1ErCQikZWVZZDFN+pdp/JvmR1AthIR/wqBRLKy7ANo6+6u/a+Ysc5o1G/FQUeExLEroCqCHrTu7jv/hkkg/QRwZZkggwMWF5H9kAl/z7wDZDtuW/kliLiyuLi86AvH/qjp/2WCL9vxyPKYZyPgy4sri+ZFgB4c3P0eSvrCcgJpQxK0EdRl3HgCen//d8zE/ahfCSJP2gAaDAbhA9cU2Y6gPuTS/l8xO6NhO2Jbti2v2IKB4D5Ag5GVyDipFhcVixB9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', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAADICAMAAABI+paxAAABg1BMVEUMAQEXAgIYBAUZCAsiAgQjCgYlBgwlEBMuBgsvDgw3CAs6EAswDhQ2DhM6ERQ/EBUmHBYxHhc5Fhc4IBlAFxM/GBw/HRtAJRsxICU9IiRCISVBJSUyLiU1NDFCKilBOjJOFRFQFxpLIhlZJBlKJCVKKS9WIyNVKC1NMyNaMyRMMjdWMzZWQiZYRi9RQzhXUTlsJB50MB5nMCx2LytoQS95Py9sTzRvWziLNSCIOy6UOySgPimQRzGRVTekTC6yUDVIQEFYQ0FWVUJeWkNuREJqWUJnYUVyZUNYTkprX0p1YUp3bUtgVVN5ZVJoXGBtaHmJTkOIZUeBcUyNc0mHalKJd1OKaVuLbnGhWEWjZU2eclChcmu9WkXAbk23cGTVc12SfU+RfladgFKmhVSOfl6Zg12jh1mliWK3gGXMgGa0kmLLlW3phmHmjXDmnnPuoHSThIi6j4aXjqW/pqjck4PfrIXcqJ7ew8Luo4LvsIbvuYrxxZLxwZ7z1aLy07X37OUAAADivjrDAAAAgXRSTlP//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wCSyONPAAAd8UlEQVR42qWbB0Ma2deHh95VmoCF3pHeJIKCgqACDhq6YFcQUQhFNMT40d9zZ8Bk/zEJu+9ZzSab7JPfKffce+4M2NtfLV388qX3pdP5At/Fv/5p7C+/f4hgXzrFQiaTyR4WO53O4f8L2Ov1Op2rzEHy4GB392BvL3t42PnS+a/ANIk7QAa43Z3dvd29bBZEF/8TsNp76nWu8kdHwEseJBFyd3dnJ42IX/4D8MsTwTsA3tFEJOB2d7ZTqcPD3xOxv/COJgZBPEAub+9sb2+n/0D8HbA31UfaQZ6IIkjc2d12bkezvyX+Blic6kNfV1cHR/mDJIjc2dnbdW47tqPRLFTTvwH2vhO8g3w+f35+hZBI4w587Ti2t6PbKiB+OZwd2AWB16AO/jm/vT66ur5CmYGsHDh3drZ3oqpoNPUbp7HfCHzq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', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGUAAADICAMAAADGIN/NAAABg1BMVEUPAAMQAwMZAQQbBQUVAgkVBw8dBAoeCRAlBAgmCwsvBQkxDAsmDRMtDRIxDhM3DhQoFxIyFxU4FhU4FxkmFx8yGR85GRw5GiArJBw1Ihw6Hh86JB8xICg5ICc1LSo4Ny1CEA9CEhhDGhVDHBpAGyFIHCFEJCNDJSxELSBFLyU/MS1ILitAOSlJOylBOzBHQjBUGRdaIxlWIiRXKidWNCZUOC5QRC9aRy9sJRhpJyJqLyVrPSp6LR6DMh+CPiiQPyg8MTVJMjZHQzROSDVaODZXSTZVTzdcUTdCOD5XQj5YUz1gVz5LQkheTEZUSlRZVGZtPDlsTDtpWT1sYUBrVUZvZEdtVlFtYGh+QTp+UEV7YUF+X1iOTD2NX1OeUkG1VkZ7a0V+b1F2bnGHdHSWbVetcFmgbnKkfnTCc1nFfW3cdV3dgW3ZkHbolXXtlHTtonmGfIifhImMh6CmmqjGjY/Ln5jKq7DKvs/pnIXsp4bssIjwsovpspznvb3v2tD38fMAAAD+L4oAAAAAgXRSTlP//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wCSyONPAAAeY0lEQVR42rWcB19aSxOHUVF6UxCUIkWaiFIlolEQRFCqhSLFhI5iAlLUBJCP/s7uQc3NNd4ovmPQWH7n4T8zOzu7Z4E0fN0at7e3LcJub4bvNdJrvywA4vbmJp9PJBL5xk0LeB9Oad6AjEY+cXgY8Pk8nmA40ri57TY/lNJoYUb89BAIng2PZ28vgDmtD6SAs7qNAjAOffsbwPCse/bW9/aAA7/4KEoBCzk7AgaYB9n63vrq3l4wAiJbH0NpwhMupE+PDg4OICQ+FBbfOtjq2hrGND+CUr596BbyAPEd7PsIDvbY+trS3lowDE4rj09p3j7ctr4iJYc+H5aDxIDPVvfWVteWgpE3p8BLlNuHQacAkH0gAMoHGYDV7IGapaUl19sxL1Cag4d+8+vR0T547AiFBnIAidnb8yyt7i2tLbn84LPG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' ],
    'usa|medi':[ 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAADICAMAAAAgCRSJAAABg1BMVEUmBQYqDAo8Cwg7EBEzHxVDHRc3KRtALx5ODg5PIBdcGxZuHBlTLhtYNx5hOh9yLh1IKilYLSxpJihrNC16Kih7Myh+OCd+Oi5XQShlRCZ0QSlwTSttTzB9QTJnREd7SkiJLCWIOC6FPCyHPjSiIyObPTHIDRXKKCqJSTWcSzWSUkmWamyqVj7GX0izcW3NdGmmgYG7gnTEe2DGhHunkJe1kpnCjpXDnJ3WgGrYkHDrgmfulnHSiYfTmJzqkn/klJW8p6zLqKfaq53Zr6/zqIP0t4/ssKjzy6fJtLrSuL7bt7zcxcTsvb3uyMDz0MD22sTMwtXfzNHozdHp19b01tDx2Nn139j25tf739D64dj659T659r66tf67Nv67N76797j2OX14eP36uL26+r65uL67uL67OX58Or86OL77eH78OH78eP77eX78eb77+f78Oz69eX69ej69un79er59ez79uz6+Oz7+ez59vD79vD6+fD7+/D69/P6+Pf7+/X7+vkAAABi0AcgAAAAgXRSTlP//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wCSyONPAAAbzklEQVR42q2bB0MaTROADZYgaAggmpggoBKlqEe3gJQzhE4oIoJisBELKAKKBN/cT/9m9g5ExVg+J4oRdZ6dsrOze3c9zIuEsvhi+Vgs8SuRiAV/+V3mJ/+i5yXa3bH8zd9OudlLxFzUWwFcv27uqieIv82Y+U0Avtit9v/+415viOz5Lf8/wLb3t4vc3DSbTXj5Zfl/Aezw/+sUfKPZvL6+BkTzl+v/AwRR/39//oDeJnw06jBwhNwQwtnZ2d6e6/8B+G9w9H8A0NhNJBLriWRyHb4m8s16s87q30tYXg9w7d3coHqQWrDUaJyGvOFQod68ToAtCNjby+f3gq8HxIj+KxZQ+a+ZnZuZmcsTAHEQjD//69cjYXgGwAW5DvpBEFCoFZIzIMm9wlnihgAO91H/I4SnAeb1v38bV6z+P7Vwzhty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' ],
    'usa|cmd':[ 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAF0AAADICAMAAAC9BB0BAAABg1BMVEUSAwIeAwIbBwYcERMnBAQpDQYqEQ0pGBc3CQk2Fws3Ehg4Gx5EEg1UFA5GFxtUGBwvJhg9JxYuKSw9KCpJKBhXJhlMKCxaKCo/NyJAPzRPOSVQRzBaOx9aQCpYQzRaUDZlIRhzJBhnJyd1JSVnOCN7MyNmOTN3ODJmSihzTihkTjV0TTRqWTZ2WjJ+WSt8XzaILR2GMSqMOSOHOy+SOSOTPCaVOyW0LimFVS+FXi6GZDKGaDmPWTOQbzmiSTGnXjVJOkBWUkBjREJlXkBySUJvX0BxZkN3aUSJSUCDZUGAbkWJbkCGc0SQdkKXd0GafURbUE1yYk1/ZUyBd02KckyNe0yPf06agUtmVVaFdFaTe1aXhlZmYGSOdGODc3SKgo2oaVGkf03Ia1TTfmOmhkuniVa2jlvjjmesf3vIgHmui5HGjZLgg3TnlHbZiozpjorGporjqpDvpXzusI/0p370qo31uo71xpvCp6zHuMboua7kxcjz2r3z4trz6Or59vAAAACURGaYAAAAgXRSTlP//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wCSyONPAAAfJElEQVR42q2ciSNibxfHQ7sWaZXSom4bipgxg0qF7GQpS4nErRRZRovoT3/PeW7CyIzxe8/MSNLnnr7Pec5znnPvHVbjs5YrV2q1Cho+HH3qPazPofO1Wq1avsrRYLkcHAis/H+i52v1WvmKPjg42CeWSB4dkSPk/ju9XKs/VK8ygD7IXZXhKHtocACQqvxf6TmAl64ysd39cr1erT7UnioHW1tbyM9V6uX/RkfPbwi8+vT08P3799rTU53eQj64X6lV/gu9Un9swR8fq0CvPgI+sbW1sLB5mDyq1Ctfp+cfn+r3AF/fv6qXLtLf0U5OsvUrQt/cTP7Z+7/Q60/1h6vM+tr6Qa1+8r1ltQooszA/HyLe575IL4PU92extbVY5uE1vV7ZY+gEX/sana4TXdZW144zD4+1h+oF6g4T6/Fqb29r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' ],
    'usa|at':[ 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAG4AAADICAMAAAA+wCQ6AAABg1BMVEUIAQELAwkgBAYiDg4rBwgsCQ4sDw4tGxc1CAo3EAs3EBE3Exk4GhM5Gxw6Hxg5KR9BEBBBGxRBFx1BHx1IFhJIHB1PGRhcGhZHJRhHJh5LKhxMMB1XLh5pKh5bOiBlPyI5JSlIJCpBNCxERDRZJyxaNS1dPy1dSjFvKittNi5mRCptRCxqSy1wTC1tUTF3VjJHPjxaPj5OUD5bUz9qPD5sTT1oWT93Xj9XSEtvTUppZUp2aktkUFZ0bVZqX2RtaXuBMiiCQzyBXTiHaz6DVFKCZ1iFd02Dd16WTTKVZVKWd0WWeFalXzuldFa+UTzKdFqTgVCag1GngUyohVOLgl2bh1uphlyrkWK3i1S4k2G5l2m6oGnPi2XviWbBn2rUpGeSdXqXhXyuf32umXuah42wjo2akaaylJrEgXvGoHTDiY/Cnp/iinfsnnjWkpLpmpLMp3bNqoTbroHhtJHzq371r431uI71w5S/ra7asa3tt6j00anBtsXXxs3rzsr259kAAAD0cRNbAAAAgXRSTlP//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wCSyONPAAAcoklEQVR42rXciTuiXRsAcJMULaZd0qKmorI1iiLRTmoYSyaDeUppI0vMVJT+9O++z1PkffHW6DvXXDPmsvzc99nPc6qv0WVJViqFxl+Xvs6/NF+hS7r8UC4/VArU/5MrVOqVQjp9mjjdS6RSZ5nyw0Mh/X/iimidnu7v729u7wdXQnt7VCJ1BlEW/h9csVq/Pj3Y39/e3g4Gt4PLwRApVOrsodB7rlKvXh/GvgMWhgIiKSsrCJYf0j3mqvX7G1prgjS3vLyysrIKAZZ7ylXq9yXUwt+b3o6vySG4CvFleshVHu9LV7Hv4fB3UsLhX79+hFve0hLxUj3jivX7PzeHO2HC7e/u7Pz61fIIB97Zw0OvuGwdgsvFiLa7G9vd+XX7Kx6/ipG2Qrgl92oX1df3n6n8cxOH4La/78ZiMYytUqj+udkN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' ],
    'wm|inf':[ 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAADICAMAAAAp4rTzAAABg1BMVEURAQccAggWCRAeCRAmAggkBw0kCREoERg0Bwo0DxU+DBBIDhE0FhpBGRdOFhVOHxksGSE2GiIyHiYwIyw6HSU8IytFIihQISU3KzNDKzJMLC9MMTc8NkVKOkNRNjxSQUhcHBZeHiFfJSBiLyRhKi5kNi9XOUBiOkBfQUJeQ0hfR0xlSE1hS1FpTVFlVFZrU1R1JRpzLip1OS1zQDpzRUlwUFRuVlZwWFqCLiSFPS6DREGFVEyVQjioSjyhW0m8ZElRUGRlX2hvWV9uZWl1XF52X2N4ZWR3a2x7ZWeEYmZ9a2uCbGx/b26BcnCFcW6Fc3FnZnl6c3l2dYRzeZmFc3OGdnWEe3+EhJOJd3iKe3qJfXyMf32OgoWNiY2OjJWMjKGic2ymgHOahIWugYeYjoyZkpKnkoqllZPFfmPDhYTeg2nbi3zSnYXjpIXso4TsspCWk5edl5ebl5qal6qkmZilnaGwmp3Slp26pqXWqqe4r8HdvsPut5n1yKTtxML03tAAAACFsFBDAAAAgXRSTlP//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wCSyONPAAAfuElEQVR42q2cB0Ma2xKAsSDSwUZTkbKgFBUWVIpEFAtWJGIvNEGiJlZgxQA//c2cXSwJJph35xrlKu7H9DlnD/LqLYvP5/LNzn75Uv+08D7x3JJLLDa6fMHgLEjQ7zb7C/85pFQtuGWi7u5ukVQul4lE3XJvmfyANv9nkFKpev3F75JLpUJhF58vHPBE02WaNpvNBsN/BWGY6M/ri4tQ0O2iKEqrpazWUbvTCgyz6z8zV5VJMc+X3759CwWDARCaDnicC+Fx+j/0SalWzqWufv64Bs7FRf0ihZJ4ejpL/4eQSrWcSx+Uqz+fr68vLy9ACqmjx6ezs8f/DlKqMcVs+ihdrNaqz6DO5WUhk396+hr7+nTzX0FKVVAke3ycSOTK1VoN1LliKpX72Nxc7Ow+/f9DCplMhqnVmHw2m00vjC8cP5Rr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', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAE4AAADICAMAAABxnSfqAAABg1BMVEUMAQQVAgUUBAwXDBQiBQgtBgkoEBYpGiA3Cg03EhhBEBRREhQ6HiBHISBWHRtXJyImJTI1KjZBKC9CNT1LLDFXLDBUNzdTPkM9QVNKRllYSE5XUV5OVWxYVm1VXnZaYHdmHBtmJyFmKCxoMzJnOTlpQTtnQ0pmTlBmU1pjV2VqYWNnY25eXXdlaHllZ4BqcIR7JyF6LC16OzN6SUCHLy2JRDiYQTimVUB4UFF4YGF6aWx4b3uGXVOFa2qVZmOwZVp/f22De3l0d4OFfIFveox5fY6DfoyEho+UgV6Uim+Rf3+Si4GOh4uTh4uSi4+VlI+zemWuhm7Ael/Bf2WmgoK3g4Wnk4i6mIbJgWLcg2bPiHrjiXfcmHvapovunH3wroxwhZx7ip2CipiCkKSKipeKj5uKkqGKmKqSkJiXkZeUlZubl5qVlqKYnqeYoKuao7alm5uooqKnpKilp7Cxo6Kxq67DnqDan6LJs6nquKD0vZz20Ky1us7YyM/qy8nz59wAAAC+FjjUAAAAgXRSTlP//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wCSyONPAAAZgklEQVR42qWbB0NaTdOGIdKrUhVsdBWll4MUHxu8wRKQpoi9YcdGMYL+9G9mDyhRVJJvjAIBLu+Z2Z2dXY6Ml+8sXa3WaavWS9+9mPH10+V6/Rk4D2BPT/VnuH//77gqsB5K2aWfaEtLvy7vAFmv/hsuXX+uln7+/B98tWzpFwHe/wOu3GiUf/6P2M83Wzq7e3p+rv417o32s93+mz26Bl79L3GV58ZWsglLtuOavIe/wzWeazlCS+bAssk33H+z+9ef+sv4jPZ7q0Xb2gJe9g333xzRl+4eV31+rhFXkwCr1ZBHhgoY4R0/PXUOX0dcGsUlaXFAQx7IW/qFRniLJzBest3iQNxjriUulyM4HMYtnHXuANytdotrEF9DNC6ZrFVbuPPzX79m/5uemAJ5Hb3tiHtGX0OA+4mJqNaq5T9w/02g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', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGQAAADICAMAAAAp4rTzAAABg1BMVEUOAQUUAwgfAQYiBgoWCxMgDBQfFh4mGSEvBgouDhQ9Cws8DhMyFRc/FxYwGyA9HiAhHywqIiwwJCwxKTY4JSw/JSw8LDU7MTgxMUM6M0M9NUVAOUg9OVBCO1E+QFQ/RVtJEhFKFxtKISBKJypKLTNJNTtKP0NHP05FP1RHQFhFRVpJRVlGR15KR15JSWBKSmNWGhhXHiRaKCFXLSxXLzVZODpXQEVWSVVpHyRpLS5pOzVoQ0h5Kyt5Pz6FOjSZQjxMUlJcWFZLUGRYVmVsVkxuaU5oV19tamRSV21UX3FZWm5ZYHJdX3FkYXBhZ3VvaXGLVEKHV05+aFCQYk98ZGWLYmJ6cm2KdmqbXESdYU6ha1KgfW67d2LYe2XSiHDrjW5cY35hb4JqcX9rc4d2c3yDdn1zd4d6eIp7fYZ/foWDfoSLgIJ8gY2MhY58iauSlrOmf4G7goPbk4Dum3+sjZKom6jDk5nXmJrFq6vmrqP0rIv2uJy3uNLax9DrztD17uoAAADYpQFjAAAAgXRSTlP//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wCSyONPAAAa20lEQVR42q2ciSNi7RfHS6K0XLQpQnVDllHaVMqQX8hSjZIlhshWUb2tRulP/53z3BgTY6k572jmjbkf37M9z7n3Maz6+5avVmtVtFr1IV9v0VjvfbJcrT0+VqsPYNXq4+NjrVr+15BCFa9aSDN2d/fwAJxq4V9C8oAo55PR3VXGds9TwKm2hPkbpFwDRPTH/17Y6mogRTDlfwQpPz5Wsn8y/ve/paXVi1t0WuGfQIq1x1r2sMH48eMFJQ5ivqzlTUgeGCWG8YOxJ8jS0ubZ1ylvQiDmlewPBhFFa1CA8f27FynVtiEQkIYQYBweHkYbKYaU70C5AEq+XUgNo77zxMgAZbeRyAgZ+76eAimZ9iBFRsjKyv+IDkYKGmhByNj3k9vql6LCeisij7XcMyT6ErLKQNZASq09COOtlSclmWfIbgMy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' ],
    'wm|medi':[ 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGMAAADICAMAAADLPq+KAAABg1BMVEUZBwYhBwgfCQ4hERMnCAsoDhIoFhEpGBovERAvFhg2ExVEEhU0HhYzHh1AIRpFLBstHyQ3JCVAIiNBLCVJJCVJLSVLMyVPOSU2KC1GMS5OMC1QOi1BMjdPOTZLPD9LQUxXIR1ZMC1WPChXPC9WQSdXRChXQzBdRTFZPDZbQzdaSDdfSTdZQj9bS0BaSkhZTVZlNytkSTRlTjVmTTlkSDxlUD1lTkJlTkluPi1sUThtSEJsU0J6QSt7TESZNTG8My9zVjJuVj5pVkNxWEJoV0htWkhxW0hzYEloWk5oXFVxX09yZFJ2YU92ZFB3Z1J2a1l7WS59XC99XT18Zk97aFV8bFd9b1h9cV2DYT2EbFSCcV2Ed1+LcFajb1DfbVDng1txZm2Hd2iicXSehW+PfoeUi6Oviouwm6bWh27tjWrhmnHwnnHKiYvNoJfsm3/rm5PVsJjqtJTwroHwu5T0s4j0uZb0yJf00KHNs7XMwMzwv7Xvy8z248T26dX06t/39PUAAADQaKOMAAAAgXRSTlP//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wCSyONPAAAemElEQVR42q2ciV/pWRTAlTUh+06hh6K0UCIthBbqTbQpJclSiFZRnj99zrk/LW+G5s3zznzmZZh3v7+z3nPu7yda639LtlF7fs7larVaLvNLf4H2PwG1RqNRy6XPUTKXQMr9aUa20ayX0hGPc3psbMw+uZECzH9T/g8jXWs2KtnYwvSUEcVkstodG5nLWi3z5xiN5kvlwueempoyIsX0Rsk95/4QI4uIJBKm3CDTFosJRKOzO1KXX0N+ndF4fUwujowAYWUXZHVhYdbpHDMZNLr/gvwyo/5S/H6YPETK4u5h6+goFosEZqfcPp/bMAmQbO+M2mtpKn8Lcn+VT+6isdwrRxeV6t3dXbXkA0itd0bjJZl8vAbE/d0jyt3d49PTE3n1UK2GHF8pQvtVNZ6Sj3fIgFWfPsnj48ND9SHtgOA675FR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' ],
    'wm|cmd':[ 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAE4AAADICAMAAABxnSfqAAABg1BMVEUGAQANAwMfAgcgCw4pBgsrDBMuFhYvISM8DxE7HB9LFBhbGxk+KSE+Ly1dKCVbOys9NTpPNjlJRURWSERlNTpnQUBoS0JqWUdVTlVZW1tmVVlrZFthZGpsaG1tdHRveX99Qjp7Xkt+XVaAZFeBcEqBaVWCaFmDb12LYk+Ka12MdFKMdWOYZ1WcfF27aU7melV/cHB+eXaAgHh6foB7f4J7gIeAgYSDgoqPeGmSfWqTf3GTgXqZgm6XgnijfXnGfXaWh3iZiHeNioKYj4OEiYmVkIiXkIiZkoiGi4uLjo2WkYuVk4yXkYuYk4uYlIualYupi2mmjXWjkn2vl3+clImdloyflYmvnYnYjmnXlXnukGfwonPamYXVqIjtnoXys4eLkI+OkZCTkpCUlZCTk5KSkJiUl5OUmpialJGal5CamZKfnJGcm5igopqho52ioaOsnJOrp5qrp5+so6e2pZO4oaLKnJvooJqxrJ/MsJjytpL0xpqxrajTurzxxbb25sMAAADLDOk4AAAAgXRSTlP//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wCSyONPAAAYAElEQVR42p2biSNiXxTHU5Totb32TcuEJEqUMGUfy5ihiKwzzM+gRYgaKv703zn3vteCMHNsafn0Pfecu5x7X4KnlhaN3dXtNp+PPr1vgtfvJqQ/YKVSqVAolcpgt2jRv8cha3t7OxGfmZn+/PnzJNjs3JetdPYamfn8X+GKxbuNqWhk3OPpdbl6e8dvJ/y3k35igdmFs+zlzU0++VHcXfHO53E5HHpiDqfDA+ac9JvNZhOY2WoNhJb/y2TOPoIrFg/WHQ6dFk2n0+n1OmfUPn7r0UWtCDMZ0IAJyLNXQ9OEu6umfA6tBo3ydFrNINzQav0sj2PBDCaLbfS/m8W3cdVqqt+u1SiacBq7J6/TmQzGBhwSLdbw5c1buBilaTQKBU8DHN7Q6gImI8+rA0dvbt/A3RWh3ex2LWc6ynOiuawWIzVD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' ],
    'wm|at':[ 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFcAAADICAMAAACqJo3IAAABg1BMVEUPAwMYBAUeAwceDQ0oBAQoBwwoDAsoFA8zCgszEw04Eg5BEw46HBA7IhJGHhBLKhMoFBouHRs8GRo+JxlKFhpIJxlKLhtMNBwuICU/JyVKJyNNOiM1Ki9GLy9BODtGPkdXGB1ZKhxaNhtZOCNYPiFaQihkQR9lRSZcOS1fSS1gTS9nTy9hRTRlVjVhSj5dU1VwOCRwSCRyTih1VSlxTTJxWjVwWTxzW0h+TSl/XS1/Uj1/YTuIWCyJWECRVjquWEN3aECAaz6IaDOIbD57bkqCc0uHckqIe0+QajOPbjqQbz+RdkKRdEqRe0yTgEySgVSdcD6geUOfd0yhfkyehE+ehlWnhU6nilatfkeuh02vi1KujFe0hky2jlO9jE/VgVJ+cWqVf2Ofe2afkWarfGSrjFuvkFuqmW3Dd2jBimfffWbji2m/l1nAmmDZm2buoG+gfX2ei5G7f4W9lZTTjYDpmX/QlZnnmJPSrYnvr4fzsYn0v5Dcs6f0x6PevsDy4dEAAAB7qKubAAAAgXRSTlP//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wCSyONPAAAZk0lEQVR42tXb+Tui3RsAcBXti3aJVKjUhKi0kDbJkkoq68ig0KBVluj507/3Oc8TmTFN4/L+8D3vNa4m5uPuPtt9Tr19xNe0ynNy7/qgUIiXqvjvfV/mRnePDgr38fDdl7p3z9G1ZOq0sPrFLvGciiY3Tk/8X5wH4mUvsZe+L6yUiC92M4lMulpYqXy1mwL3/uvdVvK/iRe796f/P24i+Z+5WXCrX+uWWjDdwKWm2xeuD9g9CX9xvLA+JFPnsOx8cX6byD39evcFu9X/G7fVDJLuF/db8z6Y3AF35YvH2Qvprv4nbqHw5W6LcnNf7V5TbvXL3RRyT756nF1id+Wf3VL17q5a+bObJ90f/7If3zVfms3m/f09fG1W/7AdR7FLsb24jebzw8310f7+/sH5eaFQbd6VPtqO/9G9QOr3wz2yZTLZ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' ],
    'british|inf':[ 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAADICAMAAABBETbLAAABg1BMVEUbBQYqCAk1Cgg4Cw8vFw08FQ0vFhs1JB5EDg1EFA5GFRRGGB1IIBVJIB9IKhlJLSNTFhRSIRpTHSJSJyFeHRReISNqIhx1IhlUMRpUMCJTLiZTNSdgLyFgPCN1KyFyOSRDKy9GOi9ULS1UPC9fKi9eOC5fQS9gSTNrLDB5LjBoQTBzQS9sSTFuUDN6TDJ7VDRTQT1kST5uSD1uVz56Rzt7VD15Wz6BXT5eUEhwU0h8WkaAZEdkV1B7Yk9yX1d1aGeMNCiQPDeIVTqMXz2MVEaMYkWQZkOKZ0qNa0iKbE6UakaUcEuLblKRcVKRdVWWd1WbVkCbcky1Qjq5ZEebd1CaeFWfd1Gkd0+ee1SdfFije1GjfVaofVKof1esgFSzglWUdF2fflyig12qhV2YeGWih2Wdf22df3+vg1yyil2yiWOxh3bAh2XjgWfIhXzjhXutkmu2k2i7lmS7lnDBmmfCmXPOnHbrnHW/oIPTpIProIPtsYTVqJPQsrHytJHyx6IAAAAG8wBJAAAAgXRSTlP//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wCSyONPAAAfU0lEQVR42q2bB0Oa29K2LSCKgIBCUIqK0kGadLAjRVDJEUQBpYkUQ1QOBI0x/PTvXgs0iYmJnveb7BA38lzMzJq2njLUe6M8PNw9PDTe9tmhNzKbrU67kV///wZtfvv2/fv3x68PD9+oNP7v0OYDgHd3d51Op93tdh++ff/2rft/gwL5eNf5L5UW5KbV6hKFH/4v0IfHAZHIDeQa0uj+Q9m/Qu+ftSRy22deXFxcX0LZ/xX68BPyWVNAK5XL7t+oQ3/z56/MH5qWy4Ta/V+g93f/vb39DXpBoHlK/V+ghHn7E/b2SdHCfj5fvrx8XdXXoZ87t69C92Pr66A23g+9rf0CvR1Ai4U+dB0hYLVa3wVtdgbQ2180vQD0YAC9/GZZUL4Pelur1V4w+9DiAApV1xcW3gXtgFm7oarePMl136fFQv7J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', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAADICAMAAABBETbLAAABg1BMVEUYBAUnBwc0CQY0CQ4rFw4sHyA5FAw5IB5BDQxDEw5BFBVIFBZFHhJGIRlIJCFGMyRTFBBTIRZTHCFTJSJgHxhgICR0IRRwJSJULB1SLSZUMiVTOSZgLyJgOyVyLiRsPidELTBHPTJUNC5UQjJcLTBbOC9dPzFcSjVoKzF3LTBlQDJyQDFnSzVvTDV5SjJ5VDZURT9gTD9nST5oV0FzRT51VD5yXEJ7XUFdUUpwWEl6W0h7ZUtiWVB2YlBwYVdzaWeHMSaHODWFUDeHWzqHUESIX0OLY0GHZEqGaUqFa0+QaUaQbk2EbFKMb1KLc1WQdFWWTzyXa0eWdE+VdlacZUWcdlKsSDusbkyYeleeelWieVKhfVenelGogFasgFW2glWQcF2cfVyagl6ng12Xd2SgiWOZf22af3+vgluxiF2zh2KyhXDEgmTKgnbqgGbog3etkmGqkmu1kmS2lXLAlWrBmXfXmnXunXa7m4LOoILtnoLssoPRpJPNsbDwtZDxxqIAAACSLV+iAAAAgXRSTlP//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wCSyONPAAAeSElEQVR42q2bB0NaW9O2wQJKlRZRQUFBiiAI0hSxICBVAUlQLCgWRIxRIMFyEn76e8/eaBLT9Pm+ydFjgYt71syamcXecjqvs0ey9isfzHnVo9qP7Vbj5rz93/n/L+jjf99gEPofvvjvNdx/QS8Berxrt1oNsnYb5P/++3+EPn77dte4vb39dHtDdgrDIvwL+1fo1eMjgwT006cu8/j47PxfVM7fQ84iGWiXekzU879T/wZ9vCPYz0yCZpaX/079C/SuxcC6dvPpCZrJpP5B/TP0itX5A/RJaCYVIur5/wC9a3760Z5XNENQhvq/KL29eEFloYzSUHD5vP126FXzU+WCwvQd+13pUij4NyrnL0IrPwl9gh5nUgw0eH7+VuhV66LyE5SQz+4z0OU/Uv8IvX1mnr60M9gy7I/+/wnaarXvWGt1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', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFYAAADICAMAAABF5Ob2AAABg1BMVEUWBQYnBgcjEwslGxwzCgg0CxE0GxE1ISJADAxBEw5DEhJEFBhDHhNEICBEKyBENCVPFBNPHxdQGyJOJCJbGxRuIBRaHyJpISJSLhpQLyNQLChQNylhKyJwKyJfOCRqPCY8LTBNMC9BPDJNPzFWKjBWNjBXPzJXSDVjLzFwLjBiQjJvQS9lSDRnTzZzSTNzUjZIREBTSUFeREBgVkJsRj9vVT9sXER1XUNXSk9aWFBtUVJuXk5sY0x3ZUttaFVtamh/LiSENjR/TTWDVziCSUGCWkGFYEGBYEp+Z0p+aU6JaESHa0x/a1KHbVGGcVSLc1ORSDqQZUWRbEiQcFGXTTyXa0etQzupZ0eTdFGadlGRdlaZeFWgdk6fe1Sle1GsfVOAbWCRcV6QelyaelqMgmGYg2GeflyeimKmfVuogVyoiV2njWOvg16xjmO8imbhgWKTeXCljXOzjXG2mHbFhHHDmnbiiHTqnnavkYKqmJzSloXVsKrvnYfwsIjzt5jwya8AAADXdwKWAAAAgXRSTlP//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wCSyONPAAAe2ElEQVR42q2biyNibdfGExU60yQ6SJJKiZIk51Q6oWImJVIjNdJUZIzxzPSnf9faO4zhMTzvt8Y4pH6uvU73utt7c9pvs1vYzU39jc9uc95IvWk0GvX69/r/H/bHL9gPxvD114/v/x9YBtm6JIPgm+8/3gT+C5YgrcsL2DnZ2dlZo/GddP9P2B+/bsE8Z5kEPT39/PlzHZq//w9YHH2zo/Me+5ksX/8b9zXsD0g9P/+dymLz+dXVv3A5r6XqxcWXL0+pDHY7vwLu9+//CXt7W/vy5RF79hs2trKysvpfsa2LDvbLU+rnbVCXVl/l/iv2+pahfnku9nMeWK/3v2E7Yp9gzx58sOR9nfvv2NqXypcvD+SzR+7/gr1tVSu5UunsidzT09+xr3E5r4gtwToiO0Y+KGznyblL/wV7e9tsUndpNhuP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' ],
    'british|medi':[ 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFgAAADICAMAAABbLdZFAAABg1BMVEUWAgIrCQk3DA04ExdDDQ5DEhlGGhxIJiBTGBRTHyVlGRRoHyBSMCZhMCRwLCJxOidTLjJdLzNSQDdgQjlsMDVsOzlrQzpuTzxdSEVsTUZzSkdzWUhrU092WU9rVldjXn2CJh+HOSeKOy6JPjWHSSyGSTyJUjmIW0GuKSWgRzXkGB/eJy2kTzqiXjyyVT60bkCBU0+BXlF/ZlSJZ1OEYVmIbVqHbV+Eb3CVaViWc1uXcWGVc2qnbValc27IalPLdHCXfGSVf22gfWSggmupgGOohGqphW2tjG6chnakinaqi3WqknqwjHWwkXawlHixl323imu3k3e4lXq8m3q2ln65m365nYC+nn/Mg13oh2bfj3Pwm3TCm37ZlX3EoYDuqH2ojYW7nYXDmoTFp4atk43EpIyfkKK/oJ/XmIfUqYfLrYzpr4fPqo/PoqHkoJnjp6zQtJHYtZHSt5nhuaPytoryv4/zwKD0zZ3XwMPwx7/v3tDy6+n55NX5+PT6+Pn7+/sAAABDKe1VAAAAgXRSTlP//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wCSyONPAAAd8klEQVR42q2bi0Nh2xfHiwolhZRHmlR63OnlmTeRZyQlpPIIQzXoNY1Ddc+f/ltrH5qUmVv3/ta9NYiP5bvWXnvts7c++qNWbDQbjTpYtdpslK3/9PS+j1Fz1cYzGPUVjK4/PT+3GsX/A7jRbCH2+any9etfX7/WyZ0WfID/CC4+PT3//fz0SNW//gX2NU09Mm/Uyv0XcK7cfP77iTp2gAp/EYMbDmcd2d+2/gO4Wm49/91aR2obzNDr8Cm+bX37t+Dz6m0RfGt9JdYNfn7+svXl278E18ulAIAfv/4iMze+Ugj+8mVr61+Bi9Vc0IgeO50URT0w4HqznnauNyGeMzNfvnz78i/A4Wp+12UAjZ9akBhPjwz4ERKv9YjJLJ35MvMbMf4MLudLBpcWsoLYU5MBU8zdv59bIqlU+uXbt8+Dq+WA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' ],
    'british|cmd':[ 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEwAAADICAMAAAB1aPfXAAABg1BMVEUUBAUcBwYkAwMkDwwtBgUxCQ0wEg0xHRE8Cwo9DRBDDxBLEBNAGBFOFxRAJBNPKBQvGR05Jh9HGR1GLx5SGBxTIB5TKh5SNyA+KSdMNyhTKiZSQSk/LjBVPS5HNjdJPUxfHBhfIyRdLx1eLideOSNeOypfQCpeRixpHh9qLidqPSdqSitzKiJ0RimJMSaBTSxmMDJlQTJiSzJuTzJnNThtUTdoQD5lTFF6OTp8STl8UzN7VD6HUDKHTj2OUDqpSTxwXDx6Xz6BXTmBY0OKWziJYjuKY0WKcEiSXDiWYzqXYz+XZESVbkOdbEGVcUyYfE+ia0CjcUKkbkmkdUupcUaqd0qvdUvEbU2ofUungFKqhVOti1W1gFC1jFa9h1TJi1WFa2KLdXqpdW+sjm68g169lF69iW68j4zMhF/Ll17MnGLSn2LNhXHNhIbRomnNp47fgGbkkGrhjnjmmXrhonDqoYHqqn7rtoLln47io6Pxt43stqLvxpb1yJnw0bL049UAAACLiib6AAAAgXRSTlP//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wCSyONPAAAZF0lEQVR42qWbiT+iXxfAI7K1aSWkTRSRSnvRokh7pAhJSaaFRBvpT3/PvQ8zZvjpmXnPx66+ne2ee87z3Cj9b6Vcrz881svlarVcLuf6A4TyHeixUb0tFM7Ozk5PTk7O8vnr6+vcv8DKDw+N0vl5JhELBQP7uyDBYDgcjqRzub+G1R9vM+ep0P6eF8SOxIrE7fb5POG/g5Ufy5lUDJHsH1gakFW9fmvLZrORh7XqmcPQHmYgxbxgo9fttlr1q6tKLJtGI1lYpRzb926AAGpvPxS8Al/5/f6wG2jKJYUQyYKRHKxSjno3NBrE2t8PxRKJYu2ydpWtRXyYphAKBCyBcNaUIwFrleMEC2kVS6RS6aturXhZrPl9Hpf1DcZiiQzZ4mBYPW7XqAHm3Q/EYkcgh+mrS5Csy+127eiXlQBjMjl8kTE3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' ],
    'british|at':[ 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIkAAADICAMAAADr/jIyAAABg1BMVEUIAQENBAcZBAIbCg0nBgMqBwwpDw4qFxQ0DQg8DAozDxQ8DxQ6GQ45GRo7HxM8JhZIFRFIFhlHIRNIIxpPHhRPIBtbGRZZJBpNKRZNKhxNLhtONBxYKxhbLRxZNBtjNx0yHyM/IyVLISNNNCJWKCJWNSJXNyNXPCQ2KC5FLS48LzY5NEdRKi5SOy9POztTRExgJiRiMiRdOCNmOCNfPSVgRCdpPiRqRCdjMC9kQC5lSS1pTjBiOz5iTUJkT01lV2J0Jx9yPiVzOy11PTV0SCZzSitzTC52STZzUTB6US94VTJ3VzR3WDZ4Vzp7XTh8XzyFPDCETzeFWTSDXTyEYTmEYjyFZD+IakCSRDKRXTqdUDmyTzmTaj6UcEaebUKucEN0VVWIW1OScU+feU98ZWmRcGuBdoSYfYOqdU6pgVCteF2re3y+eVbZdljAfXLcgG3Cj2S9kIDZkXbap3/sk2/tn3zvqoLvuIugk5+1nqXJoqjip6LqvqD0yKHfwsXz4tMAAAD+p/jCAAAAgXRSTlP//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wCSyONPAAAi60lEQVR42sWcB0Na2fa3IyIiVUCkI1U0IkWkIwpKsyBNFEQEAVFQpERpinz0d+1z0OTeZOaqgf+7ZsxkIIbH3yp7rX32Od+GQ92KTF8sD/9/27dhcXVlZU1/Xb7+9PfWarV6rQG/1sZCUi1v675/X/m+Vrz+DMtDE6yOWwWsWv1rklJxa2tLBzDf17avyx+mgM+/LRSyF5lMMh6OJ5OnV1f5vyRxr+q23G73FmL5/hEWhHF7U8ikYiHfntVqtcCX2exwOp3Bo9zfkLhkq6s63RvLmn77uvNvGI/N+k02E/PteSwm09LSBpgUTI1Mo9HYXV+G+ZaT6VbBkDBbeMBsl/9RmGbrNpsKeSxAgdmSZXMTQxEKMBMKlTrXlyNWV9zW695Y9G8B8yeYx1Y9m9qzLIGZLB6Lx2O1Ohxbdod5U6MWCgUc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' ],
    'canada|inf':[ 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFoAAADICAMAAABf2AZ4AAABg1BMVEUPBAMYBQQfAgUfDAcnAwMpBggpCgcoFAouBgUuBwk1BQk2CgowEAo4Dww0FAwxGgwlFBUuFxMzEhMzHBI5Ew85HBA5FBY4HhQxIBMxJhU5IBM6JBU0Jxw2MR01JCU3KC1DCwhGEQpAEhJKExE+HhNJHhVBJRZDKxhGHxxCLBxAMR5JMh5IKyFINyFJLiRELzFVFA1YGxZaIxdZLhpbHCNaJyhYNCNbNDFtHxVuKxptLSVtMDF+Lxt8MiqMMyK5FhlJPiVQQSdUQihWSixdQilpQihaTS1kUC1MQ0FbTDZhSzhjVzZrSDhqVzhrXTdsXz6DPSN+Sy58RkB7Uz5zYTt/YTt5Y0WGaEaQPx6TQSaVSCyTaEWhSjGzTTioZEHAXT9qV1V0ZmqScViTdnGje1epi16sg26qiYrXdlregmLJkmbrjWrChH/FkJbtlXPjkY7KomzKp4DeqHDirYHvonrwqYHxsYfyxJDGqqnbr6fsuKnyzqTXxMjtysfz4tf38e0AAADqZ9E6AAAAgXRSTlP//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wCSyONPAAAcx0lEQVR42q3ciUNh+xcAcFIoiXalZIm0KEv2NBFR3IQwRaVra2HKzDRDof703znfS5mm3kvvd+ZNNU3zcZzvfi+P9fTRKN+3o3Ff+8g/YH3Qbdzf12r39w8YRK/+n+ha475SaTSbj48N+NhsNh4e/h3/CF1qNGq3txWAHxtnX27g0+PD74dGo178r/R946FydXv747F5f3P/5ctZrdR4bPz+DYk3qv+NrjcfKvnb2++1x8aXVpw9Nn8z9n+iy81GJQ/0j9pj84KRT2qEBrtZL3+erjWaRP4ONJS6VLoolaDohIZ6N+ufpxuP9/kXGsw6+dT4zdjNx+pn6WoTkyb070fGJh8fHpiKNJqNz9LNx4dKjqF/PLxE84FJ+uGf0v43ulkrtOlfv1/iofXpofH4WPwUDR2ug+60n+nmY/1TdP0Rel6b/jPvtt18bH6GLkN7ddLfv79+hE/TMDQeKoXK7dVV7jR9cLCxYbfZ7RsYx+nc1a/fpEUfH8ufoBtAQw9JRVy2N2LjIPfrAafD+idoeLL3ubjDqDcYVHK5XGFooXqFQqEnX6UqjU/RURgvSYtArjco+HKVQaUwkGJs2OBR5PwBvc0g71XTtfdGzT/RxWYhMc/uVRgMcqOLxOYRxOYmfmlXDOgNcjZbGS03i93StWYhJmWxkEbZ4To4OkqfnJyk08cHBy7Xhk1vU/SwWEJnrVHrjr4vWkNaFovdqzLYXS5nNGp2HKdPzp7Ozs6Onc7owdHmhk3RCz+gdoaq5W7oWqPgtXJZkLXKaHeF6OwMWxA5Obu4vLy4UPaMlEvHJ0cbeqB7hGZn+a2FkvXu1qAQWuHyewjt8MWK52x20nV2dnl9fX0lXFspNkoXJ8f6Xja7ly90REq18ofp+0LUxO7t7wPaYHdE6XJ2RGhMnz1dXn/79tOkXak2f11enth7QeazBa5oufZRulRN+ozcXoGgh91rdLjST6Ubpz19+XRxDfRdzkE3Gt+ury9d/B6+gM+W2w+iH866Vog6jEKBQsjv4zsOjk+hxNfwC7KGtH/e/fh19/Mb2CfyAT10cYUN6MIH6XIWaIXRpBDI5dAxTp+esMgXTK1/3t3d/QT62/WZ3rZh39Drba5o4aP0E9J6u0OtUBhc6TTJ9vrshNT6+vruF8n627czG3b0I73dFS1+uBlLQBttNqNKbnc9kea7PsMBc3ZxcX357dfvX7/QPvt6cfH0dLHhiEZLXQwZp9Fh0xvUCoOjdNKmjzZPzk5OLn/+btEnSF9eu1xvyP9EO1wOvV6tUkRb9PXFxcXZxfXdT6jHrzusyA0+iafrG1e02+mJLtjAltMoXF5fYNe4Iwvkr7tv19CONzc4Nq+/3US7n69vNmxGi6pwfwrJfsOMvzEZ/7y8/Pbz58+b+xto3Z83N59YCm5uYMIzFRtEhZ5xfYkdBVRI/RfSJXiI9+R/24eUoIWyzZuTC6w1opg1E3dIQzVuPr8JLkWb96ekGVt4SycFuflP++sSXW2cnjFp49zUShyTrt2U/tupoBxtlk4viA1duZX1HSZdrv3HA0e5UL0naWPK7WJD0rWb2n88cOBc1aidgd0qBg5FTLpWrf33w10528ydnT2PGTI53dTKtf/DubEUhWFzcnbZ6iBkrr75N/mjp91UqgI2WWNwnoahc1P+Px2kn0qpVBq2CrjYwLwB098n6SJGFaJcLldJ1KzJ6MEm2eGQuLijQ2U4tNfw7A5fQJRLH6LX5ubW1tasexCBDESxtjrkcznssD3d2EyfXd/dXfkyxUKhQFd+/KjQJLLlj9DZmakp+G/K4/V6F1fXVlcrxV3OkMVhh901wNCUtxF/JptNJiNX379X4okkRqH0AfpcQmLU7fV6pEury94a7eFxhkyOo/Qp6YJXcT+VOS8n4v48nBSS8Xgc6Gz13+lSRiKZHJVIRJC1ZXHRmqgUE0sSyfRC5JSMyR+5yOE+BWWqVpI5OICk4iRr+t/pUnYPU5aIRBavN5Yt14qVpGdpacvt9Z+ifBU/PDzc3w9nzgsVOHH87oIu0x6RCHIWDZoslUohl6QOPTqde3t7JxiJX+XjFMiHCbDDhyk4Nz38zjEFSX6APteNDg+LRLwFulJJ5ehU3OPe2t6mE7tBivJpFvYTh4liNRymwlScnMkeaoVEIh5PfIDOropEovFwpVa7zcVz+VxuZ3t3l07UkkHKmwhzJOEE3SwmwuF9KgL0berqx/19JZn4AF2qrg6NJWu1fMLv9edT+as8tb0dLFSzVHA7cUhNsThUgq7WEm3aZ/HFC7X7bOwDPaTq1DtqhUP/fiIcv71KXV0ldVBnejc45YEqh3ksXiJBZ8OH1L4f6O9xivKafJXa5kfoaHrD598/TCT8qe9o08vunZ2d3VnWNrbgDo8lTUC9wy80Rfkdti/vD5nn0VSrHdl8FNIeGBEV3WHOu+TZ8W+7eZj14f6uhNj7VNh/C82Y3IegKJvty3u01Rxtrc83aZsvGAb6cBnHsV+ToHQ6PxR8iaH3dzksXWKf2if0d3ofvkntx2CCeZu2BmInZ2TxL4Hsxx9PhBfgn1aC2wt7Hl8qv7+z5YHOgaNlm8Px78OP+OGhv+egg2PiPmex+BYdWrPCdAw4JJ3c2wnCvwMB6Vt/cGcheXV7e3u47fZkG1lQwjtulA/JFIJ08DAchuH5Jm2dj8IO/ezs5OmG3tkJUjjedpeWK99vb/0gUbfwxa3fvUtlYRzi4x7Gn2msNMiJbLVefYM2G4/TuIzggdPvx6QTQd2UJ5f7jnR4J4lVzW0hS+j48XE8fujP4XeD1F4wUaw3Hxt/XBtp09rIcds+SUf2sXvsTvGofL6ShwcKh705tElNkY6k01/Sx3F/7gfQ/t1EFS+kNW2NZvkv2mk8PjpGnOR9ChNC4nCLI8lWbvPZRBCnIuyH32+xDYGOpclVymN/CmkGfnysfflSrv9Fm114zeDoJfF4IjzFmgl7lxfCNKHD3quWjfQRuQJ6TB1Cv6az9UazRZ/UXtNRw9HXr4x9jGchtCkeSxYQuXcz9A5WJLzvr4CdZypyjGkfxegirI25TLWOF7XxMjHEn7Rz3QE04MC3qgIF57Jk57CUhHXbTNo7hzisk/tBLPYx5BGhMpXK9x/3mSKk3dhsXSb+g86YjQckZ8IjjomnHVzOzJ6FpqQ7iEHn9VCVSuU27g8Gg9DdqBhFZbK+WLKYOa/WG42TFl3upEPayFcCE/trO/H08dh4PkcnlnaAgv4WDkvpZLJyu482PhoVzFTDlIcO7hXBrjG27fm6M9AZrYMUgyTe1tO4mzm2n6bo+IIXKahIeFciW6Mr+R38M4UfZs6rxVp11w2DBUoCzfglna7Xn+k9reOIKTNTD/IESGc5gf6SPj7YOPDNzMGeZysYkMnE0kSF9pO8g8FdXaKgS9BbS+eYdrNZbtTKjXr7UhQrqjUffG25TMbtR8CeSPDjiCVAYk02k81oqUqCoXd2dMk8nae3JLBvqNfrzUajnoVPrdHOWtUeMOTB14N2MDj2RRJHx5GQlcFlwMv2Cn5G3gY6n09uSQJZpJmotivCmjAevApfSyeFOT5iek3EupZZWwNbJhvmUdni+S7I2zoR0PtbElIRjOI5PHS2RavWNzaI6Nrw+fwREj6fr5V7K3t8Aj6rbC4QyKwN74YLmfM9gLe3tyT5fG5LNzVFKlI8DywtLa1l2rV+ctlcLrvLZFTPW/yw0aBw0kvGI3hd9pknD+CyyiDtTCaQ3ZXN7QVBdgOdA3qGF8iiu7W1BXag+MccUtOKRNLdHX/QTx3iRiiejJvURtA3X9r2KLI6dx5Yy5yvzckmEzTSOil0/K2lWc5aQDKztKTTAT0byHbSpXIisQ15wCJwCBnHT3PwRH1Gg/3g60vX+RrRBM5XIfPzwBzMtocet3tpCjbWOqA5HMnU7Ows5Lw0u9ZabBj6ppbY2nbjtg7k+BVzQvx594O5yHRxeky6kGU1cx5xrsjWMpm1MNj+HbcUtplLs7NsFpsHW1DYlc/CnzKddK3k1+1ubbndwUQ8ckUOtcR+jm8XR18PDJmM7+AoYtXOQeJUIR+LeRcXZwKQLYvF4vB4PLGE5A6F76SDW0Bvbe/HI6eXrXMtQ5OjLcbVsUppcGHJncTezdKhVenMVJtGmzcsmZltV4Sh70vUDmx0dduwNOUunu279lWEX+Scexvb+PoV2vUgYoGKrwWyiUXpjKRFs9FmspYxDdnKunIYhMbVbVOxCJ70L5matOXfv+8ur3/C54sDpMEOzQQygbVz2YwE6RkWqQgWG+SZKdl5R9aVBIVd0kNRkVOwLzptcna+xAtav35fHWHem5C3BBszsyYRB2ZmkOaQRsSYGhaTrt3uITS1vTS75A767enTU5J469hMOgn8Pts8Qfzi6ybEwUHEOimDxAOBmQCc1aAeJOFZkvSwmIz19pApUMHFxUXY2RkPYDY9hcP+Rdv+dXcN5bje0NvSlz9/Hn1FGSKkmVnLBOYyDC1py2APi8XnL/RNOZlYWFxc2qZM9iOcSU/IBTjSmNCIF3A6P1X1Ko4ur9NQbJL3QWRVPBfAokxJWOIXeRYmd1kH/XRToD1Lixo35VW4mIn6hDnJkQs312dnl1Elp0dxcApzC8h4o8PlG5ZBUebEsrlOeXZGLAt00mWwdUuLy/7gvNDuikYdJuPxCWPjhaHLk7SDJ2axe/t7+MZne2V4GHuhTDwz0yHP/FlrMo/Qbt2CbtfDY/eQWC2c4DWQn9d4gyAt6JFwWKT/9qvgpL6BuMthclpXYPWBxF/kGYlMHHh14CjFvO4FnWeR18NGXVog1ykg8ZOzUzV8QwZpi8Vi2YjAwNwJ29iw2x3OFegpYrFkmAxG7IIy2dza67NMKRqyWla0Y9xe7jiXPZwNraptR2fX15fGwR54MI54WCIWz8nA1tvbtN3hW10LTE5yuaLJ0UEYklCkuTUs9l/HpGjUmUyGfJZB9jBNrc6wewyOqIVNAp4MmwPNPzc3LBAa7S3a7nBYfA6jJZaIxWLW8R4OFztO9p3jfyHuswyxhxPhGXimw73sdnDYLBnKsD6ODOhxHbIz4fA5wYYIWSd7evvEAZyg3rxoUYhg1oO7CQ70fjY0HaAcDJYYZQiwBQqb/TkcPp/RFAXap+2FVll7ly7FfL69vSRN762OiqYXPV4qcagT8XhzjEzylo0IVQYb6ja8wWly+CxqaywWjVpH2D2vOl/nrZNSpFIp5ZMhy5DFe5jM5fK3qTzlkcqYchB5YkKtNuiNLdtoBNuqVkePT5+y1h7xu/TTTSqXiPl9/nFNIpnK5XJXV7nbXGxlcg5x/E+m7VcbDEaD3oDlsAENuNVqlBthdiuMDL9/Ma5Ew+nY70+MW2ga5NxtHvL2zWtf5BG+GjmjvlUUo9FgNFmsWoEjnXZMjPwDnYMtL3VIL3uJnMOjXdKkXnkpB3/AALBaq9a37sqiDbh2wOByTmjfpMuNRq0Kq05iJ57MmXy5HJUk9BVsTMxWWSvpMYHc6DAahT1jBr3+IG23H7gMGGq1ki+wOt+8slBv1imLZTmZ2BPFczmLP0drKGjFFq3tGyay1iJUqCN2oLGbPF2kj55OHXo90up5gUBbfItuPGY4HO44lQh7k4WUzwenArxFDzRl0gLdN4J0KKRWG30wPSpVKr395GTz5DR94HLp9XqVSqkcE1jLf9PVx+qoxrOy7EuE92IROmahKI/Xl4JTXV7K7QVbuwpb0cllKU/ti9jVSqNKIbelj47wju9p2oG0SqFUCs1/zyH1R5pHhb1+r3eb54vn46ZEeDGZyyO9wONxR0b6+rijkiXdLG/Bl4v5FCqDSq7f3IBF6QjPJ4pW3sqRkdBrutncEyUT/pCXCkqTqXzSFE/46XweOkh+QcLj4WAXLbu3gDZZcrmYw4i0zQ6L0iahVUArGNz6mq5qFuhkiPJRyWQqladNOBQJDWvQglQklUiW3B731pLIAnQq5jMZ5AajfuNoczOdPrLLMW0FYw++LkhhyJ9LUpQvBHIqnwMaX2mB3drt1umm3LgxBFonQTqXijhgAELYNvDu/QbekCO4Agr+J12qxQBLHlI+XwrpPGYNeQMd92xvexbwLOCB3e+WxOJDOhUB2m602fR63J+k03Z5y5bLX2Vd8B7SuWQ85jWRguRNsRSOx9urWz9svneWdndatHTZl8qdnkLaClgL7HaDXA6ni+OjTYNB38r8FW3dgzSBtgxR8VgsDh0b5vdIJJXLe5FegMMR4G7YtGt8seNI5MDlIC9ncJgVcpXLBYk/Pa2r9CrEX9FOqkVzODqvBUI9D9OQWm2ydNLbHrduSK2GLiyXy9U4wJV8pULhcDqcKkDWmcRf0eYEDaeTeMzEZs1IuT09ZHHpYfMWPCjvSHf9LXpLM8jl8rlcbl8vE0IYn0APkPnDgXm/otVJ6MV0MrbAZs/OQkfGY4RIItW5Cb0r3Q36Sd6Q9pJGOjkyONjfh3hPL9diMiG9zkDrKtUr2kDjAYmOaVg8sl3Bkw+4nm2SNKH9DL2lW16YHx8ahOSR7uld8fkcjqhA1aYcr2gjDpB8LjbPYg5UOujH2yQIPbVD6B3sJUBrgO7vb9VkPhQKOaITqvcu12pz+SukRSw4BgIMhWi7JOttUhCmIsvLmvmhQUF/fz/afWPQmZxRrfI92gwTKNgxHoek7H5FT20Hn4vtJhURIs0Hmi/wxpJRp3ngPdqSv7oFO8bhkbMrDmsIDwY+wpS7RXteit3P53Oh1v182D+dO63y92hr/hYjxpmCA7fnJV2IYHB3d2orCPbubjttrAgf6d4eLt8YS2Sj0XezzhL5NsmdbdWZof34y+8PSnVI/9GQQgHY/f293H51JJnMZibeo2ulFg2HD8Q9z5X2Q7LBpSW85PRCQ9pjQsGAYKC/j8Odj8SS2fPQe3SjkL+CaseUTu3g4JBofHJao1lZ1lmw3F7P7qJ0b29nb8cL4YFZYHlFq1aCLRAIlRP9ygjMZeXye3S5nIyl8lexdaeZOwi/oPlhMHP5OKS5ODwG4RHxN8SYEAISHoAwP2kFKtdxNPpy/871ekWv1WqlVNrlcJqHRofB6G8Fn0Rfr3awl9tHgnyL/M3AQL8WRva6M0oX2ncdYTL8e/dUZm5KOqVS6eTk6FCLB5bf19/bq5ro4fbBvNFH2P7+gX4+pD1ihVljvVxtvbTK5cB49wbsqnRxEfDR0SHQmaT7YGisa3uYrFvPhikI0h9/wYxFA6ffRen06PgQThRtGrOGFkCc3w/Nh20oEHRFl0OLhJZOT5I5CG0Y0HzMmgloyzEM1EcC3dMLGo10+tnm9w6sr/e03KGxcQi0BYKJbuiSdXFpsaVLic3vh4IMONZ7OUQeZ6KVdTcFKVhAXWaCzMvMDKd8cvZzuJDy+Pj0dJsWdkc/reJQh4CNDcxwIAwKYLZQPTkHOFzeoGh0cnoc7PlPZE0DvazDGdsN41kzT9Lj8w1PT0qgRaJxmAOmXwoS6pKGrHG2hrliQTNPcAHQ60iPQj1a9Fi3BXlFQ09BXAnrtZnLa9Hjz7Sga3qZKQhMnow9pnJ00tOfo59IDwFaR2i0kcbJZZDHG+2gsYcIu6KthMYgNLHHcf8SHQF6cvpP2twNvbfY6n06XatzQ0nI1kgL9Zgk9jzQQhJd0bFVvDj3TC+80GakSdbYssLus456yHDspOf/ynr+U1kX9paZkc7YRFYTwSp6yZoptWCiOzrh7kibSVpLdrjOIZEIaSkWm2nF7ugS7dVAz27TKM+vEzo6LxrFtKVM1mQ976rzlQpUu4u0k55nciuZRcNtepyhJ5xdvTiplFhu0ww83qZDolHJ6CixGZq5SNEFTbsZmikHDI8W/RSFgpCSPNPmLuncHtms6ph5D+lWRelREeLYAQkt7Ja+KSR0eCrQLZCUIbStimZFouFhkvjkJFkZtdZuadqLBVmUtpbB+TYdE4FNMkdaODIx1y19lQtD11vRjJMVBStrbW1ReKTYw2iPC4UTsrW9LunbfHJreVEz/RIMndXwRBK0Me9xkOe6pe9/VPLuRdiHSKXwQYObHaa1rCKkJRKCjwkn8DZkd3Tj4Z4GEgM/Aj2tJa/QXYVVBk6q07DZFA1BPQKBQKZLulFYhsVESnY5C0iPz2M7llaJjM8Ctpqwmq9lzrNd0bVGcloEu3fRJBSE7M9gUcGKRCfx4jpukXGHDHvVkdbttA/T9/T4MI/sG4dGSUGmYdOKtFlEkoac4ZRANu6y82I3b1kol1eG8eo/jzcEcxEkTrJeb03X+Mo5ODNwWzt4WbbaBX1jncT+JZHOzEiZAFmEg2aF0KPMnp6L+9cBgeyttN/N2goazKpw6F1aYjba46NIx7RQD5w+YJRjtZmzzFo3dIiwJOCLFg27pyjSzNOYxuMItCSeOLJd0NnVFkzsRZRHR5VmbEa8+YL0JEMP8gf6+63drDLWZ3t5aVGDB6YxpQGXRu0IQ0+2aDwtTXQ1ZKJmjbT9xPFqzYjWYG79xbqWOZSSwxnUo9tV5ukptDI5iCdcLh+m+zFz512neXLqJ91jYEDV/Qt3o6E9KZyyhgbn1RCd1UzBn81KPNYNyFXrzs/QsXkNrIzzFovPYul88wBtVBsNSoFKpRLKHY5P0GBbBjXL4/M+jE66YDSZLGaBYFw4sG5zuLqnS9GQF9YYjfZvGmSvZV7IH5Cv252feZF0NLY8DgT8/pv2LqiF2hX1gN7xKZqOeYd0Xs2Q982sVwXzWqVg3fHJrEPz4yKN5q2C+Lyr6jG+UOV4r9T/TKdiIZF0USQKvUWHVmAbyX+/g/zLC9JjlnHPnmd62fIGvTI+trLy6YIUYiHNqGZ68q1a+/ZWhmC6Vjuc0c/QpVhsWcQb1exhReg/6VAIr2D3qN9N+l/oaGh0ybMqsnhjQJc79mzQ+SzjkysarsD5SToU1vGgIUMxyh/qeH/aTcjkDYVWBzk9vWan81Pv272hV2GDxOPBJOL1drzT6yamNq7MD/VwOOw+rfVTdNlqWcGrQRaVQqHMvGRdM8sVCq2W28Nmi+fEn6JrtHVxaHRwfEwpV0xkXjYE5SjSuFnoEQeqn3q38X31fHF8cHBCKZfLO+laUqFQCCe0XA5HnP0UXWwUM5NwDFcKBXJlJ92g8Q4aps3hBIr17t8SXK6XQyvqsUGtUjkBEeigCyZnNLQ6j7dOxOfV7t+36wyFnA6jWi00T+Ad+Y5dTKOSLFaLIYFQrhgbEYsz3dHlWr1USDnsRqNZOzwXCMxNzL30hEat1nwsZxLJECyZ58VivdoFXW40Yia8kWgwmK2wfz5fm5C9bJAa9+SFuo2iBUo+oT2v17vYqTYKFpPJYbSbjQa1OXBeBHrihb7H/8VAsxxb0WrVKqVyZC5b//Cba+9hXbU6zSZr1GmAxFYCmT/pcvOxnlDPa1dXoY2VSsFI5sN0zak2ms1GoyXkNOphJGoDayNrHXSx3qTVCsW8FmShUikfGC5+8A2fpbJZpcY6Gx1mg14hlysDmcD5S2LNer3mUyjkY0ol3nGEGDmvfowul4y4X1Kr1K37lcrAeSBT7Lgl3qybFHIhczUEb0OMBD5KF81jI5MzsBXVTpCLS3CAm8ucd2RdrVnGYDAO8gb7+vp6evqGP5p1vSgTi2dksmHZnGwYr90PB8TijsNhs2Zt0JMcNkcsFnOY11/NfbDWtYyYw2ZzWq/tIVMnhyNbe+maZWt9D36CxWaRF3Cx2cxLZD5ARyf6ejqir69/ZGJCu/789w6n06ns7/yZ/n7tx+j19XWtdt28jqFd/0DAD3e7D/nrEZ/jCX/9c/wPF6IMg3wvadgAAAAASUVORK5CYII=', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFkAAADICAMAAAC07717AAABg1BMVEUUAgIXCQUjBAQjEAktBAMsDAUuBwotEww2BgY2EAc4DQ03Fg5DDwhPEAlEEhRQExYvHg47HhA4IhU3JB1BIRNLIBFGJRhLISE6LhpDLhpMLBlOMxxBMy1PMidHPCpSQShbGBJoHBNeLBluKxlcISdqJClfMyZuMihaPiNnQCRdRS1rRC5jTy1mVjVvUjJwXDZ/JhiALCp9OimOOyiBRiuURyp5WDWFWTWfPiidSivLHSC2SC6kUDCwVDK6VjPHVzNPPD9gU0lxUkRzY0OGSEKDXEOCZDyEZUh6bEGEbEGNbEKPcESDcEmSdEiLdk6Jd2SkVEOcbEyad0ideFOYgk+hg1GfhFahhGPAVj/BXj+/aEbSbEfFeVrEfHzffFzhhGykjFanj16rj1uyklumkWuvk2a5mWO6mnDWlWjUl3ntk27un3vOrXngtX3vqn/vuoS4nJPYq5XpqZPryJPzt4/zw5T0zZn12p3YsbLuurP026bw2Mf266337bz37d/5+PYAAADZBFHbAAAAgXRSTlP//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wCSyONPAAAdVElEQVR42q3biSOq2xYA8AhRSYZQieZRRSUcIZUypEFp0mAoUUmToTiOP/2ttb84cc8g5+37rvPuwa/V2sO39v6+aC+fa6nmz1b91G/QPvVTVfDqd3et1uPjI/zbbFb+P/LDY7N6XX98hka+PH///vh3+xNy87FaKpUefvz48Vz7lnrEP78/gf2vcurxsZQvXYP83GzGvn1rNh8ff3x/egK7+k9yBeALSk59a7cHSv7++PAPcvOxWcrlQL5++PEYo+DYM8rfoT1W/kWu5k5zAF9XIb+pFYBTzz9+fP9O5Ofml+XmczV/egoh3xD5x/MDjIwfKFPtT/n4swxJzkY75B+P5Oub/Pz4RfkBQo5GiFyvfn/jcEC//v+Hr8mPj9UsyBcg39Tv7u/vW62nJ6rz/h70n+Tqc7OUjRD5+ub27if91BF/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', 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAHIAAADICAMAAAADUkVcAAABg1BMVEUWBAIjBQQrBAQrDwoyBQY0BQo0Cwk0Fww9Cgs9Ew1GDgtUEQxAGQ9AIBFQGxBRJRE5Fxo7JB1IGRtJJxxXGx1WJB5SKxlVLCVNNR5WNh9cNSBdPSNVNS9bRy1VOj1bSEZrHRBsHx9rLxprMSRqPSNoQCpmSSltTCtrNDhrQjpvTS9tTD9uUzB1VDFxVjZsVUqAIhuFLyCGNyWGRCiEODiDRzx8VjSDU0aaMiWdRTDBIB+wRi6qUC6mUz25UzHAVTxxXDVzYDx6XTZ6Yzx9XzmCXzp/aT+EaT16aUWCb0V6aE92ZF+Ia0SJc0aKdEmIcFeeYTu4XDyZZVC3ZEmTdkmWeFOwdlS2h13HZkfZa0zJeF3Zel3Kg17KkV/jgWLkjWSLdXKpg3WlhIWtk5bIfXfIlXPFjZLGoaHgjXDwk2/ao3Pvn3bklILup4DekZTjo6DYs4TmtoLttXvtu4rys4PzuI3zwI/zy5PTtK3suKzwy6jy16XmxMfx2tX37N349PMAAAAZQs1jAAAAgXRSTlP//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wCSyONPAAAfnklEQVR42rWciUPpTRfHK11rliwpOz8KiWzhljbtFFGokJ2UKC0U5U9/z8xPy73vXermOc9z6/bw+PQ9c+bMOTPDQPdDVqy1Xq1W7H7JBj7wnAzJe0CGvrfbzf8YWWo/1OutztPTU6f1hL4+ALT0XyLb7Va9Un96fn5uxt35DnwH5legA3+V2KlVKlf1p/blZe379++1y06n8wjMTqf03yCbnU6jAsjGU+d7z9ydp8dHgHba2f8CWSSJ1zeAPCaJ87Xnp8f7+/t/1/lnZLvzUEHIRgOGsOae/f59FgYTqQRm56ndf2Tp6aFeAOJ14w7C56nTaT6hMMJI5NqnZr+RzafOXSX5ikRQ9PW500O2O51sn5Gd58erQg/ZQRxsr38Dmc/N/iKLT8ivPeR9zx7fDGQ+PeX6imzDnK8ke8i7V+j94wsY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' ],
    'canada|medi':[ 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFsAAADICAMAAACwGm1GAAABg1BMVEUMAgIXBQMfBQQgDQgpBwYqEAgsDxAtHBM6Dww6Gw87Fhk7IhxIGRRUGhJLHyBaHyM6KhpGKxk+LiVILyVOLhxaLh1WLydYLzFNOiNaOyNQPC5eOzJaRClaRTNdTC9cWz1rJxxtNiJrLjJrPDNmRyxuSCxmSDZwSDZpUTFxUjJoUzhyUzhtXzdtYD91Wjh0ZT58OCp+TTZ7Wjd8Wz1+Yjt+ZEB/aUCAb0GLRDKKXj6IakCJckKsQTXiNzyaXTuwYT1hT0d1XUZ9Xkd/cEeGYUaGb0aFdEiKdkdvWE6Dbk2IcE2Kek1pV1aGaFV0ZGJ4cHuSZEeQdUmOekuSekuRc1CTflCRdFaUdGalZkmkeVKjeF2jeW7JX0jCdF65e2TXe2CVg1GbhFKYhVqZhX2rimK8iGa2iIK8noHbiWDvjmvWkYLxl3zhqYTxq3/1qoL1t4mmkJbMnJatpLbNsbLeoJzhuZzjt6/jysrztpv0wqD3zaD107b22ML03tT48dr49fEAAACF1BHBAAAAgXRSTlP//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wCSyONPAAAf7ElEQVR42q3bB0Ma2xIAYJVeRJEu4AWRbqEogslFBFQUUWw0AybSFDWyoUkQ5ae/mbNYYkk0950UjUk+xjltzu4y0Ht/q1JUtZrvt3f8+4F3uqVaq0blkxvb/bbzDv59NtVqtconobm5UDKfTya3t2dmtrZ3dvL/B5vq3rby0bm5uZl8twmtVftnZmYGg9/5r3bt7rZZgKCh5Tv//vvv53pr5h/4sfUH/M92rXV32yB0KJYs34D9b7O1vR2Z+ecfzEt15+9tqnt310F6Jn/T7HTO0T7udJqtH/8QvPo2PvDnhNx1y2uYj2rr3yetWfsH8Z2dH9W/tYG+bZx40C43X7G3d368if/B/gF0p7w499KmiA2BV9/E/2C3MOxDQofKLareJH6l2aQebAj8x9/YmJEOPfw8ofJtt9vtkHzgZ7QN+I+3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' ],
    'canada|cmd':[ 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAE8AAADICAMAAACeX0zUAAABg1BMVEUVBAMeBgQmBgUoDQYkDAsiFBYtEA0tFxk1Cww1GA8+Fw9LGg45Fho5IB5FGxtRGx84Kh5CKx08Kik+OClPKxtQLydNOihQQik6MzRHODJSMjNROzRGRTVOSDdWRTVVUDpiIhhjJCRkMCFkPSNfLDJpLTNkPTFjPDxfSy5pTC9dTTloTTpiVjhsVzVlWUBqYkF3Nyd1Pjt0UzN2VTuDOzCDUDiPSTaiUTl4Xjh4Xz92aEF/Zz+EYz+GbEKNbUKnZUBdSElqZEh3W0d4bkqEXkiFbUiIcUmJdkpqXlB/cFCJcVCJf1FyZVeIdVd4aV54a3SUaUiUdUmSeUqZekqUelCVgVGVfVWWemiqbU2kf1Kte2Cte3bAdVHSe1XBfWrVfW2Sh1SYiVSfiFarjFmWiWWkkGWxkV6ykW3AkGXWi17Pi3XMn3fokGXoknbsnnXuqnywlI22o6bRmInRs6zkmovos47jqabnzLzyp4jztInzvI/1xpX0xaT227T37+P6+foAAAArcRerAAAAgXRSTlP//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wCSyONPAAAbnUlEQVR42qWbiT+iXxfAs1RaKRUVobQipRVFaJWoiDahCSlLWu2//vT3nPtkGWNmMu/5mIYnz7dz7z33bM9Fa/9ZMplzIqen5+eZTPuvQvsTq0PKnxwnwvsghcLBwcE/8nKElD9BOT7eD1MSAfkjk/YbzdL5xMlJ/iQRDoD4fZHABiWhUAhet7e3v8Ernafi8UQiHnC7l5eXl3ynhXKtVolEluYpWVtbmzdubXfJq5b2A/G4H1BOSpbLrcLpaahWmZ+dnTWgzM4ajRMTnq+Qv/CqZX8s4AbWHApFPK/c1gqFkdlZnU6nGCEyDiL3bP2V1yzv+19hr8C5/VatVovoEEd4EskwiHRs7FfgJ16zeRZzLizo9fo5/RtwsVpt1SqVN/UAJxAIhcOjAPwbr/xjGWkobyrOgXaV28qIQacbecUBTygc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' ],
    'canada|at':[ 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGcAAADICAMAAADC1Q/wAAABg1BMVEUUAwYdBQQmBwYpCA0iDAssDA0pExEqHhU0DwozEhI/EAo/FBQ3GxRBGxU6IxZEJBcsGB4uKx85HB86KR9FHR5FJB1FKiBFMCE0JCdFKiY7NSdINic3KTNGLjFEOi5EO0BRGxZSJxtRIyZRLCVSMyFSMylSOylVQypgJhxfMShgPClhRixrLSRpRCt2NCWHOiZPNjVbNzRXRTVhSDVUOUBYRD9XREhWSFVqPjNpSzRpRjxqR0h6RTV6R0OJRzmTSDtgVDVpUzZuUzZxWzhkU0dwVURvYT9vZUh6WTl5WkF6aEJ8bUR6WU56aUl8b0h9ck2GVj2EbEKGWkyEbUuGdUaFdkqFdk6He1GRVz2PX02PdUmPeVKaXEObfVKna0q/ck9iWWN2Y2ODY2OIdmNzaHSLd3aEd3+AeY2edGeehWedfYOeiIq0gGuyhInWg2XNhoKplIK+mYLdmnjUpY3vnnXxpoLzsoX0vY6xlpqzoKrVoKHkp6bfvafyxKfdxcj06tsAAAALlFykAAAAgXRSTlP//////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////wCSyONPAAAgbElEQVR42r3cB0MaWdcAYEFAqiCKgoJUlaEoSG+KNAFRigUQNFRFBBFJoYn89O/cGTRmdxOjyfvdbNRkI0/Ouee2mSFT47/T+t3etfQX/3/qLznDbq9i/X9wRrfdSuH/wemDU/zfO81u/cr2P3b63W63aSy7rELD/9TpdsdjjwIcnsT4v3SazYkjtv7P+wecgJVn/p87doVLKub9WTzNdrsJP1rNX3ZS/Ur6B/XWaHTa7fubm5tcOn1z32z+1GrWK7+adn7ptFotQC5ubtKnp6c5JN3c/Ac16Hs87XaxYDNLDB9xGu12uwMvnT44TefODkLpg/3yWfz+X9CoqbS372M2m5jH+4DTaHfaw5uLm9zp6dnZwdlRPJ4+i5fL5Zv6P6BBU4lly9tSqfAjTgs6pg3MyclpOn10dppLx0Nn+950/LD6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' ],
  };
  const solH23d=28; // V22ad: ein Mann ist rund 28 Welt-Einheiten hoch wie die Vektor-Figuren
  const solLoad23d=(function(){ // V22ad: einmal laden, im Kopf-Testraum gibt es kein Image und die Vektor-Figuren bleiben
    const imgs={_any:false};
    for(const k in solQ23d){
      imgs[k]=[];
      for(let i=0;i<solQ23d[k].length;i++){
        if(typeof Image==='undefined'){ imgs[k].push(null); continue; } // V22ad: ohne DOM laufen die Vektor-Figuren weiter
        const im=new Image();
        im.onload=function(){ imgs._any=true; }; // V22ad: geladen setzt das Zeichen, der naechste Bildlauf baut die Tafeln
        im.src=solQ23d[k][i]; imgs[k].push(im);
      }
    }
    return imgs;
  })();
  function solList23d(fac,key){ // V22ad: Pioniere stehen als Schuetzen, jede Armee hat ihre eigene Liste
    const k2=fac+'|'+((key==='pionier')?'inf':key);
    return solLoad23d[k2]||solLoad23d[fac+'|inf']||null;
  }
  function solPick23d(fac,key,idx){ // V22ad: der Mann bekommt sein gemaltes Bild, stabil je Truppe und Platz
    const list=solList23d(fac,key);
    if(!list) return null;
    return list[idx%list.length]||null;
  }
  function solBill23d(G,BV,sq,cc,fac){ // V22ad: das stehende Fuss-Team als gemalte Figuren zur Kamera, unterwegs laufen die Vektor-Figuren
    if(sq.key==='mg'||sq.key==='art'||sq.path) return false; // V22ad: MG und Haubitze bleiben am Geraet, der Marsch bleibt Vektor
    const list=solList23d(fac,sq.key);
    if(!list) return false;
    const pl=KINDS[sq.key].pl, hpF=sq.hp/sq.maxhp;
    const n=Math.max(1,Math.round(pl*(0.25+0.75*hpF))); // V22ad: dieselbe Mannschaftszahl wie bei den Vektor-Figuren
    for(let i=0;i<n;i++){ // V22ad: erst wenn jedes Bild wirklich da ist, nie eine leere Textur
      const im=solPick23d(fac,sq.key,sq.id+i);
      if(!im||!(im.complete&&im.naturalWidth)) return false;
    }
    const cr=Math.cos(sq.face), sr=Math.sin(sq.face), gy=meshH(sq.x,sq.y);
    for(let i=0;i<n;i++){
      const im=solPick23d(fac,sq.key,sq.id+i);
      const lz=(sq.key==='at')?((i===0)?0:-7):(i-(n-1)/2)*8.5; // V22ad: dieselben Plaetze wie bei den Vektor-Figuren
      const vr=(sq.id+i)%list.length;
      const k2=fac+'|'+sq.key+'|'+vr+'|sol23d';
      let g=G[k2]; if(!g){ g=G[k2]={verts:[],img:im}; } // V22ad: eigene Gruppe, denn die Textur ist das gemalte Bild
      const hgt=solH23d, wid=hgt*im.naturalWidth/im.naturalHeight;
      const fx=sq.x-lz*sr, fz=sq.y+lz*cr, fy=gy+0.9;
      const rx=cc.r, ux=cc.u, hw=wid/2, hh=hgt/2;
      const bl=[fx-rx[0]*hw,fy-rx[1]*hw,fz-rx[2]*hw], br=[fx+rx[0]*hw,fy+rx[1]*hw,fz+rx[2]*hw],
            tl=[bl[0]+ux[0]*hgt,bl[1]+ux[1]*hgt,bl[2]+ux[2]*hgt], tr=[br[0]+ux[0]*hgt,br[1]+ux[1]*hgt,br[2]+ux[2]*hgt];
      g.verts.push(bl[0],bl[1],bl[2],0,0,1, br[0],br[1],br[2],1,0,1, tr[0],tr[1],tr[2],1,1,1,
                   bl[0],bl[1],bl[2],0,0,1, tr[0],tr[1],tr[2],1,1,1, tl[0],tl[1],tl[2],0,1,1);
      const sc=0.05, w2=wid*0.28, d2=2.2; // V22ad: ein weicher Schattenfleck je Mann, die Fuesse stehen sicher
      BV.push(fx-w2,gy+0.22,fz-d2,sc,sc,sc,0.15, fx+w2,gy+0.22,fz-d2,sc,sc,sc,0.15, fx+w2,gy+0.22,fz+d2,sc,sc,sc,0.15,
              fx-w2,gy+0.22,fz-d2,sc,sc,sc,0.15, fx+w2,gy+0.22,fz+d2,sc,sc,sc,0.15, fx-w2,gy+0.22,fz+d2,sc,sc,sc,0.15);
    }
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
      else { if(!solBill23d(G,BV,sq,cc,fac)) footBody(BV,sq); } // V22ad: stehende Mannschaften als gemalte Figuren, unterwegs und ohne Bild die Vektor-Figuren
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
    camCalc:camCalc, hAt:hAt, meshH:meshH, setBtn:function(b){ st.btn=b; syncBtn(); }, setChip:function(c){ st.chip=c; syncBtn(); }, _st:st, _veh:vehLoad23b, _sol:solLoad23d };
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
