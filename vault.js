/* ═══ ХРАНИЛИЩЕ · уровень 3 · вся логика ═══ */
'use strict';
(function(){
  /* ── страж: вход только при 7/7 на сервере Санты ── */
  var santaCount=0;
  try{ santaCount=JSON.parse(localStorage.getItem('santa_flags')||'[]').length; }catch(e){}
  if(santaCount<7){
    document.body.innerHTML='<div class="guard-screen"><h1>ДОСТУП ЗАПРЕЩЁН</h1>'+
      '<p>хранилище открывается только после вскрытия сервера Санты — сдано 7/7.</p>'+
      '<p class="dim">сейчас сдано: '+santaCount+'/7</p>'+
      '<a class="btn-primary" href="santa-server.html">→ НА СЕРВЕР САНТЫ</a></div>';
    return;
  }

  var FLAGS=[
    {flag:'FLAG{M4NF3ST_TRUCK_2027}'},
    {flag:'FLAG{AUD1T_N3V3R_L13S}'},
    {flag:'FLAG{CAM3RA_R0LL_0213}'},
    {flag:'FLAG{V4ULT_PL4NS_LEAKED}'},
    {flag:'FLAG{C0MB0_LOCK_4444}'},
    {flag:'FLAG{X0R_N0T_H4RD_2027}'},
    {flag:'FLAG{B64_J0URNEY_2027}'},
    {flag:'FLAG{R0LE_UPGR4DED}'}
  ];
  var KEY='vault_flags';
  function getFlags(){ try{return JSON.parse(localStorage.getItem(KEY)||'[]');}catch(e){return [];} }
  function hasFlag(f){ return getFlags().indexOf(f)>-1; }
  function saveFlag(f){
    var a=getFlags();
    if(a.indexOf(f)===-1){ a.push(f); try{localStorage.setItem(KEY,JSON.stringify(a));}catch(e){} }
    renderFlags();
  }
  function $(id){ return document.getElementById(id); }
  function show(id){ var e=$(id); if(e) e.classList.remove('hidden'); }

  /* ── счётчик и рендер (вызывается и на старте) ── */
  function renderFlags(){
    var a=getFlags(), c=$('flag-counter');
    if(c) c.textContent='СДАНО ФЛАГОВ: '+a.length+' / '+FLAGS.length;
    FLAGS.forEach(function(x){
      var li=$('fl_'+x.flag.replace(/[^A-Z0-9]/gi,'_'));
      if(li) li.classList.toggle('done', hasFlag(x.flag));
    });
    if(a.length>=FLAGS.length) show('evac-sec');
  }

  /* ── часы ── */
  (function clock(){
    var c=$('clock'); if(!c) return;
    function tick(){
      var d=new Date();
      c.textContent=('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2)+':'+('0'+d.getSeconds()).slice(-2);
    }
    tick(); setInterval(tick,1000);
  })();

  /* ── навигация ── */
  document.querySelectorAll('.crt-nav button').forEach(function(b){
    b.addEventListener('click',function(){
      document.querySelectorAll('.crt-nav button').forEach(function(x){ x.classList.remove('active'); });
      b.classList.add('active');
      ['brief','audit','cam','safe','term','flags'].forEach(function(id){
        var e=$(id); if(e) e.classList.toggle('hidden', id!==b.getAttribute('data-nav'));
      });
      if(b.getAttribute('data-nav')==='flags'){ show('evac-sec'); }
    });
  });

  /* ── сейф ── */
  var safeTries=0;
  function trySafe(){
    if(hasFlag('FLAG{C0MB0_LOCK_4444}')) return;
    var v=($('safe-inp').value||'').trim();
    if(v==='4444'){
      saveFlag('FLAG{C0MB0_LOCK_4444}');
      $('safe-err').textContent='';
      show('safe-open'); show('extract-sec');
    }else{
      safeTries++;
      $('safe-err').textContent='✘ не то. механизму не нравится грубость ('+safeTries+')';
    }
  }

  /* ── выемка баз ── */
  var extracting=false;
  function startExtract(){
    if(extracting) return; extracting=true;
    var bases=['LEDGER · реестр подарков','COOKIE · зимняя бухгалтерия','SLED · маршрут оленей','STAR · звезда на макушке'];
    var i=0;
    function next(){
      if(i>=bases.length){ setTimeout(surrender,900); return; }
      var bar=$('base-bar-'+i), lab=$('base-lab-'+i), p=0;
      var iv=setInterval(function(){
        p+=Math.random()*14+6;
        if(p>=100){ p=100; clearInterval(iv); i++; setTimeout(next,300); }
        if(bar) bar.style.width=p+'%';
        if(lab) lab.textContent=bases[i-1]+' · '+Math.floor(p)+'%';
      },160);
    }
    show('extract-sec'); next();
  }
  function surrender(){ show('surrender-sec'); show('choice-sec'); }

  /* ── конец 1: коробка ── */
  function chooseBox(){
    try{ localStorage.setItem('vault_fate','box'); }catch(e){}
    $('choice-sec').classList.add('hidden');
    var r=$('result-box'); r.classList.remove('hidden');
    r.innerHTML='<h3>ПОСЫЛКА ОТПРАВЛЕНА</h3>'+
      '<p class="crt-text">самая большая коробка со склада, в которую Санта помещается целиком. олени, и без GPS знающие дорогу, уже запряжены.</p>'+
      '<p class="dim">адрес: Дед Мороз, Великий Устюг. пометка: «перевоспитать». возврату не подлежит.</p>'+
      '<p class="ok">сдача принята. тройка не пострадала.</p>';
    show('exit-sec');
  }

  /* ── конец 2: взрыв (единственный в финале) ── */
  function chooseBoom(){
    try{ localStorage.setItem('vault_fate','boom'); }catch(e){}
    $('choice-sec').classList.add('hidden');
    var cd=$('countdown'); cd.classList.remove('hidden');
    var n=3; cd.textContent=n;
    var iv=setInterval(function(){
      n--;
      if(n>0){ cd.textContent=n; return; }
      clearInterval(iv); cd.classList.add('hidden');
      boom();
    },1000);
  }
  function boom(){
    var fx=$('boom-fx'); if(fx) fx.classList.remove('hidden');
    var fl=$('boom-flash'); if(fl) fl.classList.add('on');
    [8,16,26].forEach(function(k){
      setTimeout(function(){
        if(fx){ var r=document.createElement('div'); r.className='ring r'+(k/8); fx.appendChild(r); }
      },k);
    });
    for(var i=0;i<42;i++){
      (function(){
        setTimeout(function(){
          if(!fx) return;
          var s=document.createElement('span'); s.className='particle';
          var an=Math.random()*Math.PI*2, d=80+Math.random()*160;
          s.style.left='50%'; s.style.top='50%';
          s.style.setProperty('--dx',Math.cos(an)*d+'px');
          s.style.setProperty('--dy',Math.sin(an)*d+'px');
          fx.appendChild(s);
        },300+Math.random()*700);
      })();
    }
    document.body.classList.add('shake');
    setTimeout(function(){
      document.body.classList.remove('shake');
      if(fl) fl.classList.remove('on');
    },900);
    setTimeout(function(){
      var r=$('result-box'); r.classList.remove('hidden');
      r.innerHTML='<h3>ПРОЩАЙ, САНТА!</h3>'+
        '<p class="crt-text">хранилище снесено бонусом. на второй заряд не хватило бюджета Санты.</p>'+
        '<p class="dim">кольца, 42 частицы, тряска — всё как заказывали.</p>';
      show('exit-sec');
    },1100);
  }

  /* ── терминал ── */
  function print(t){
    var out=$('term-out'); if(!out) return;
    var d=document.createElement('div'); d.textContent=t;
    out.appendChild(d); out.scrollTop=out.scrollHeight;
  }
  function shift(s,k){
    return s.replace(/[a-zA-Z]/g,function(c){
      var base=(c<='Z')?65:97;
      return String.fromCharCode((c.charCodeAt(0)-base+k)%26+base);
    });
  }
  function caesarAll(s){
    var res=[];
    for(var i=0;i<26;i++){ var d=shift(s,i); if(/^FLAG\{[^}]+\}$/.test(d)) res.push({sh:i,t:d}); }
    return res;
  }
  function unvig(s,key){
    key=(key||'').toLowerCase().replace(/[^a-z]/g,''); if(!key) return null;
    var j=0,out='';
    for(var i=0;i<s.length;i++){
      var c=s[i];
      if(/[a-zA-Z]/.test(c)){
        var base=(c<='Z')?65:97, k=key.charCodeAt(j%key.length)-97;
        out+=String.fromCharCode((c.charCodeAt(0)-base-k+26)%26+base); j++;
      } else out+=c;
    }
    return out;
  }
  function b64(s){ try{ return atob(s.replace(/\s+/g,'')); }catch(e){ return null; } }

  function runCmd(line){
    var parts=(line||'').trim().split(/\s+/);
    var cmd=(parts[0]||'').toLowerCase();
    if(!cmd) return;
    if(cmd==='help'){ print('команды: status · submit FLAG{...} · decrypt caesar <текст> · decrypt base64 <текст> · decrypt rot13 <текст> · decrypt vigenere <текст> <ключ> · role santa · clear'); return; }
    if(cmd==='status'){ print('флагов сдано: '+getFlags().length+'/'+FLAGS.length+' · санта: под наблюдением'); return; }
    if(cmd==='clear'){ $('term-out').innerHTML=''; return; }
    if(cmd==='role'){
      if((parts[1]||'').toLowerCase()==='santa'){ saveFlag('FLAG{R0LE_UPGR4DED}'); print('роль принята: santa. доступ расширен.'); }
      else print('usage: role santa');
      return;
    }
    if(cmd==='submit'){
      var f=line.slice(line.indexOf(' ')).trim();
      if(/^FLAG\{[^}]+\}$/.test(f)){ saveFlag(f); print('✔ принято: '+f); }
      else print('✘ это не похоже на FLAG{...}');
      return;
    }
    if(cmd==='decrypt'){
      var rest=line.slice(line.indexOf(' ')+1).trim();
      var m=rest.match(/^(\S+)\s+(.*)$/);
      if(!m){ print('usage: decrypt <шифр> <текст> [ключ]'); return; }
      var kind=m[1].toLowerCase(), data=m[2].trim(), body=data, key='';
      var km=data.match(/^(\S+)\s+(.+)$/);
      if(kind==='vigenere'&&km){ key=km[1]; body=km[2]; }
      var out;
      if(kind==='caesar'){
        var r=caesarAll(body);
        if(r.length){
          r.forEach(function(x){ print('сдвиг '+x.sh+': '+x.t); });
          saveFlag(r[0].t); print('✔ флаг сохранён');
        } else print('ничего похожего на FLAG{...} не нашлось');
        return;
      }
      if(kind==='rot13') out=shift(body,13);
      if(kind==='base64'||kind==='b64') out=b64(body);
      if(kind==='vigenere') out=unvig(body,key);
      if(out && /^FLAG\{[^}]+\}$/.test(out)){ saveFlag(out); print(out); print('✔ флаг сохранён'); }
      else print(out?('результат: '+out+'\n(на флаг не похож — проверь вход)'):'не смог расшифровать');
      return;
    }
    print('unknown: '+cmd+' — попробуй help');
  }

  /* ── wiring ── */
  if($('safe-btn')) $('safe-btn').addEventListener('click',trySafe);
  if($('safe-inp')) $('safe-inp').addEventListener('keydown',function(e){ if(e.key==='Enter') trySafe(); });
  if($('extract-btn')) $('extract-btn').addEventListener('click',startExtract);
  if($('pick-box')) $('pick-box').addEventListener('click',chooseBox);
  if($('pick-boom')) $('pick-boom').addEventListener('click',chooseBoom);
  if($('exit-btn')) $('exit-btn').addEventListener('click',function(){ location.href='the-end.html'; });
  if($('term-in')) $('term-in').addEventListener('keydown',function(e){
    if(e.key==='Enter'){ var v=this.value; print('santa@vault:~$ '+v); this.value=''; runCmd(v); }
  });

  renderFlags();
})();