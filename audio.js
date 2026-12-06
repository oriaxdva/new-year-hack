/* ═══ HU::2027 · аудио уровней 2-3 · кнопка AUDIO: OFF/ON ═══ */
'use strict';
(function(){
  var p=location.pathname, tr=null;
  if(/santa-server/i.test(p)) tr='audio/audio2.mp3';
  else if(/vault|the-end|manifest/i.test(p)) tr='audio/audio3.mp3';
  if(!tr) return;
  var b=document.createElement('button');
  b.id='fx-audio'; b.textContent='AUDIO: OFF';
  b.style.cssText='position:fixed;right:14px;bottom:14px;z-index:90;font-family:inherit;font-size:15px;padding:8px 14px;background:rgba(10,20,12,.88);color:#f0c060;border:1px solid rgba(240,192,96,.45);cursor:pointer;border-radius:6px;letter-spacing:1px';
  document.body.appendChild(b);
  var a=new Audio(tr); a.loop=true; a.volume=.55;
  b.addEventListener('click',function(){
    if(a.paused){ a.play().catch(function(){ b.textContent='AUDIO: ?'; }); b.textContent='AUDIO: ON'; }
    else { a.pause(); b.textContent='AUDIO: OFF'; }
  });
})();