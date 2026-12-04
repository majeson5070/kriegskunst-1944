'use strict';
// ============================================================
// strict_head.js: Browser-Mock fuer KRIEGSKUNST 1944 (Node-Tests)
// Concat-Reihenfolge: strict_head.js + game.js + <tail>.js
// Namen hier duerfen game.js nicht kollidieren (HSTORE statt memStore!)
// ============================================================
const fs=require('fs');
const HSTORE={}; // localStorage-Ersatz
globalThis.HSTORE_THROW=false; // V21d: true = Safari mit gesperrtem Speicher simulieren
const NC={ok:0,fail:0,sections:0};
function ok(cond,msg){ NC.ok++; if(!cond){ NC.fail++; console.error('  FAIL: '+msg); } }
function section(t){ NC.sections++; console.log('== '+t); }
function done(){
  console.log('CHECKS '+NC.ok+(NC.fail?('  FEHLER '+NC.fail):' PASS')+' (Sektionen '+NC.sections+')');
  if(NC.fail>0) process.exit(1);
}
function count(hay,needle){ return hay.split(needle).length-1; }

// ---- 2D-Kontext-Rekorder (setTransform Pflicht, Gradienten-Objekte) ----
function mkCtx(el){
  const ops=[], texts=[], grads=[];
  const grad={ addColorStop:function(p,c){ this.stops=this.stops||[]; this.stops.push([p,c]); } };
  const ctx={
    canvas:el, _ops:ops, _texts:texts, _grads:grads,
    fillStyle:'#000', strokeStyle:'#000', lineWidth:1, font:'12px x',
    textAlign:'left', textBaseline:'alphabetic', lineCap:'butt', lineJoin:'miter',
    miterLimit:10, globalAlpha:1, shadowColor:'', shadowBlur:0,
    shadowOffsetX:0, shadowOffsetY:0, imageSmoothingEnabled:true, filter:'none',
    save:function(){ ops.push(['save']); }, restore:function(){ ops.push(['restore']); },
    beginPath:function(){ ops.push(['beginPath']); }, closePath:function(){ ops.push(['closePath']); },
    moveTo:function(x,y){ ops.push(['moveTo',x,y]); }, lineTo:function(x,y){ ops.push(['lineTo',x,y]); },
    arc:function(x,y,r,a0,a1){ ops.push(['arc',x,y,r,a0,a1]); },
    arcTo:function(){ ops.push(['arcTo']); },
    ellipse:function(x,y,rx,ry,rot,a0,a1){ ops.push(['ellipse',x,y,rx,ry,rot,a0,a1]); },
    rect:function(x,y,w,h){ ops.push(['rect',x,y,w,h]); },
    quadraticCurveTo:function(){ ops.push(['quad']); }, bezierCurveTo:function(){ ops.push(['bez']); },
    fill:function(){ ops.push(['fill']); }, stroke:function(){ ops.push(['stroke']); },
    fillRect:function(x,y,w,h){ ops.push(['fillRect',x,y,w,h]); },
    strokeRect:function(x,y,w,h){ ops.push(['strokeRect',x,y,w,h]); },
    clearRect:function(x,y,w,h){ ops.push(['clearRect',x,y,w,h]); },
    fillText:function(t,x,y){ ops.push(['fillText',String(t),x,y]); texts.push([String(t),x,y]); },
    strokeText:function(t,x,y){ ops.push(['strokeText',String(t),x,y]); },
    measureText:function(t){ return {width:String(t).length*6.5}; },
    translate:function(x,y){ ops.push(['translate',x,y]); }, rotate:function(a){ ops.push(['rotate',a]); },
    scale:function(x,y){ ops.push(['scale',x,y]); },
    setTransform:function(a,b,c,d,e,f){ ops.push(['setTransform',a,b,c,d,e,f]); },
    drawImage:function(){ ops.push(['drawImage']); },
    createLinearGradient:function(){ grads.push('lin'); return grad; },
    createRadialGradient:function(){ grads.push('rad'); return grad; },
    createPattern:function(){ return {}; },
    setLineDash:function(a){ ops.push(['setLineDash',a?a.length:0]); },
    clip:function(){ ops.push(['clip']); },
    isPointInPath:function(){ return false; }
  };
  return ctx;
}

// ---- Element-Mock: className UND classList gepflegt, dataset, children ----
function mkEl(tag,id){
  const el={
    tagName:String(tag||'div').toUpperCase(), id:id||'',
    children:[], parentNode:null, style:{}, dataset:{}, _ev:{},
    value:'', disabled:false, width:0, height:0,
    clientWidth:390, clientHeight:700, scrollWidth:390, scrollHeight:700,
    _txt:'', _html:'', onclick:null
  };
  const classes=new Set();
  Object.defineProperty(el,'className',{
    get:function(){ return Array.from(classes).join(' '); },
    set:function(v){ classes.clear(); String(v||'').split(/\s+/).forEach(function(c){ if(c) classes.add(c); }); },
    configurable:true
  });
  el.classList={
    add:function(){ for(let i=0;i<arguments.length;i++) classes.add(arguments[i]); },
    remove:function(){ for(let i=0;i<arguments.length;i++) classes.delete(arguments[i]); },
    contains:function(c){ return classes.has(c); },
    toggle:function(c){ if(classes.has(c)) classes.delete(c); else classes.add(c); }
  };
  Object.defineProperty(el,'textContent',{
    get:function(){ return el._txt; },
    set:function(v){ el._txt=String(v); el.children=[]; el._html=''; },
    configurable:true
  });
  Object.defineProperty(el,'innerHTML',{
    get:function(){ return el._html; },
    set:function(v){ el._html=String(v); el._txt=''; el.children=[]; },
    configurable:true
  });
  el.appendChild=function(ch){ ch.parentNode=el; el.children.push(ch); return ch; };
  el.removeChild=function(ch){ const i=el.children.indexOf(ch); if(i>=0) el.children.splice(i,1); ch.parentNode=null; return ch; };
  el.addEventListener=function(t,fn){ (el._ev[t]=el._ev[t]||[]).push(fn); };
  el.removeEventListener=function(t,fn){ if(!el._ev[t]) return; el._ev[t]=el._ev[t].filter(function(f){ return f!==fn; }); };
  el.getBoundingClientRect=function(){
    return {left:0, top:0, right:el.clientWidth, bottom:el.clientHeight, width:el.clientWidth, height:el.clientHeight};
  };
  el.setPointerCapture=function(){}; el.releasePointerCapture=function(){};
  el.focus=function(){}; el.blur=function(){}; el.remove=function(){};
  el.scrollIntoView=function(){};
  el.getContext=function(){ if(!el._ctx) el._ctx=mkCtx(el); return el._ctx; };
  return el;
}

// ---- TAGS-Registry aus allen id="..." der CANVAS.md ----
const TAGS={};
['wrap','cv','top','armyChip','sqP','cntP','sqE','cntE','twnP','twnE','mun','fuel','eProd','eProdTxt','tTime',
 'btnPause','btnSpeed','btnSnd','btnHome','btnHelp','btnTopFold','btnTopOpen','log','bottom','btnBar','sel','selName',
 'selState','selHpL','selHpB','selHp','selMoL','selMoB','selMo','selTer','pioActs','forms','btnGrp','prodcol',
 'prodB','prodI','btnBui','zoomcol','zin','zout','miniwrap','mini','buildPop','buiHead','buiCap','buiClose',
 'buildBtns','prodHint','err','scrHome','armyRow','diffRow','heroInp','btnStart','btnCareer','scrMapGen',
 'mapChips','mapName','btnMap','dirChips','btnGenStart','btnGenBack','ovEnd','endTitle','endSub','stats',
 'btnCarBack','btnAgain','btnMenu','scrCareer','carTitle','carSub','carCv','carZoomBtns','carZout','carZin',
 'carInfo','carMore','carEnd','carNew','carHard','carMenu','scrTheater','theaterRow','btnTheaterBack','ovHelp','btnHelpClose',
 'homeDocs','btnTask','ovTask','btnTaskBack','btnNums','ovNums','btnNumsBack',
 'btnDio','dioBar','dioName','dioArmy','dioMarch','btnDioBack'
].forEach(function(id){
  const cvTag=(id==='cv'||id==='mini'||id==='carCv');
  TAGS[id]=mkEl(cvTag?'canvas':'div',id);
});
// Anfangs-Zustand wie im HTML: diese Overlays starten verdeckt
['scrMapGen','ovEnd','scrCareer','scrTheater','ovHelp','ovTask','ovNums','dioBar'].forEach(function(id){ TAGS[id].classList.add('hide'); });
TAGS.scrHome.classList.remove('hide');
if(TAGS.cv) { TAGS.cv.width=780; TAGS.cv.height=1400; }
if(TAGS.mini){ TAGS.mini.width=220; TAGS.mini.height=125; }
if(TAGS.carCv){ TAGS.carCv.width=704; TAGS.carCv.height=512; }

// ---- document / window / rAF ----
const document={
  getElementById:function(id){ return TAGS[id]||null; },
  createElement:function(tag){ return mkEl(tag,'dyn'); },
  addEventListener:function(){}, removeEventListener:function(){},
  body:mkEl('body','body'), documentElement:mkEl('html','html'), hidden:false
};
const window={
  innerWidth:390, innerHeight:844, devicePixelRatio:2,
  localStorage:{
    getItem:function(k){ if(globalThis.HSTORE_THROW) throw new Error('Speicher gesperrt (Safari-Test)'); return Object.prototype.hasOwnProperty.call(HSTORE,k)?HSTORE[k]:null; },
    setItem:function(k,v){ if(globalThis.HSTORE_THROW) throw new Error('Speicher gesperrt (Safari-Test)'); HSTORE[k]=String(v); },
    removeItem:function(k){ delete HSTORE[k]; }
  },
  addEventListener:function(){}, removeEventListener:function(){},
  location:{ reload:function(){} }
};
const requestAnimationFrame=function(){}; // Tests rufen gameLoop(t) selbst

// ---- Test-Helfer fuer Eingaben ----
function fire(el,type,arg){
  const l=el._ev[type]; let n=0;
  if(l) for(let i=0;i<l.length;i++){ l[i].call(el,arg); n++; }
  if(type==='click'&&typeof el.onclick==='function'){ el.onclick.call(el,arg); n++; }
  return n;
}
function ptEv(x,y,extra){
  const e={ pointerId:7, pointerType:'touch', isPrimary:true, button:0, buttons:1,
    clientX:(x||0), clientY:(y||0),
    preventDefault:function(){}, stopPropagation:function(){}, stopImmediatePropagation:function(){} };
  if(extra) for(const k in extra) e[k]=extra[k];
  return e;
}
function sizeEl(el,w,h){ el.clientWidth=w; el.clientHeight=h; el.width=w; el.height=h; }
function hclear(){ for(const k of Object.keys(HSTORE)) delete HSTORE[k]; }
