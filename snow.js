/* ═══ HU::2027 · снег уровня 3 ═══ */
'use strict';
(function(){
  function init(){
    var box=document.querySelector('.snow-layer');
    if(!box){ box=document.createElement('div'); box.className='snow-layer'; document.body.appendChild(box); }
    for(var i=0;i<120;i++){
      var s=document.createElement('span');
      s.textContent='❄';
      s.style.left=Math.random()*100+'%';
      s.style.fontSize=(8+Math.random()*14)+'px';
      s.style.animationDuration=(6+Math.random()*10)+'s';
      s.style.animationDelay=(-Math.random()*12)+'s';
      s.style.opacity=(.25+Math.random()*.5).toFixed(2);
      box.appendChild(s);
    }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init);
  else init();
})();