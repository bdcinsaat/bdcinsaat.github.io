(function(){
'use strict';
var root=document.documentElement,body=document.body;
function $(s){return document.querySelector(s)}
function $$(s){return document.querySelectorAll(s)}

/* ---------- AYARLAR ---------- */
var KEY='bdc-set',def={accent:'',fs:'1',calm:false,noglow:false},S=Object.assign({},def),saved=false;
try{var raw=localStorage.getItem(KEY);if(raw){S=Object.assign({},def,JSON.parse(raw));saved=true}}catch(e){}
if(!saved&&matchMedia('(prefers-reduced-motion: reduce)').matches)S.calm=true;
try{var th=localStorage.getItem('bdc-theme');if(th)root.setAttribute('data-theme',th)}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function mode(){try{return localStorage.getItem('bdc-theme')||'auto'}catch(e){return 'auto'}}
function isDark(){var t=root.getAttribute('data-theme');return t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches}
function setMode(m){
  if(m==='auto'){root.removeAttribute('data-theme');try{localStorage.removeItem('bdc-theme')}catch(e){}}
  else{root.setAttribute('data-theme',m);try{localStorage.setItem('bdc-theme',m)}catch(e){}}
  sync();
}
function mark(k,v){$$('.seg[data-k="'+k+'"] button').forEach(function(b){b.classList.toggle('on',b.dataset.v===String(v))})}
function apply(){
  root.classList.toggle('calm',S.calm);root.classList.toggle('noglow',S.noglow);
  root.style.setProperty('--fs',S.fs);
  if(S.accent)root.style.setProperty('--accent',S.accent);else root.style.removeProperty('--accent');
}
function sync(){
  $('#theme').textContent=isDark()?'Açık tema':'Koyu tema';
  mark('theme',mode());mark('fs',S.fs);
  $$('#sw button').forEach(function(b){b.classList.toggle('on',b.dataset.c===S.accent)});
  $('#anim').checked=!S.calm;$('#glowc').checked=!S.noglow;
}
apply();sync();
$('#theme').addEventListener('click',function(){setMode(isDark()?'light':'dark')});
var panel=$('#panel'),gear=$('#gear');
function toggle(open){panel.classList.toggle('show',open);gear.setAttribute('aria-expanded',open)}
gear.addEventListener('click',function(e){e.stopPropagation();toggle(!panel.classList.contains('show'))});
$('#pclose').addEventListener('click',function(){toggle(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){toggle(false);$('#nav').classList.remove('open')}});
document.addEventListener('click',function(e){if(!panel.contains(e.target))toggle(false)});
$$('.seg button').forEach(function(b){b.addEventListener('click',function(){
  var k=b.parentNode.dataset.k;
  if(k==='theme'){setMode(b.dataset.v);return}
  S.fs=b.dataset.v;save();apply();sync();
})});
$$('#sw button').forEach(function(b){b.addEventListener('click',function(){S.accent=b.dataset.c;save();apply();sync()})});
$('#anim').addEventListener('change',function(e){S.calm=!e.target.checked;save();apply()});
$('#glowc').addEventListener('change',function(e){S.noglow=!e.target.checked;save();apply()});
$('#reset').addEventListener('click',function(){S=Object.assign({},def);save();apply();setMode('auto')});

/* ---------- AÇILIŞ EKRANI ---------- */
var pct=$('#pct'),bar=$('.lbar'),n=0,done=document.readyState==='complete',went=false;
function ready(){if(went)return;went=true;body.classList.add('ready')}
var lt=setInterval(function(){
  n=Math.min(done?100:92,n+Math.ceil(Math.random()*7));
  pct.textContent=n;bar.style.width=n+'%';
  if(n>=100){clearInterval(lt);setTimeout(ready,300)}
},60);
addEventListener('load',function(){done=true});
setTimeout(function(){done=true},2500);
setTimeout(ready,4000);

/* ---------- BİNA ÇİZİMİ ---------- */
function crane(){
  var o='<g class="crane"><path pathLength="1" d="M352 520V40M372 520V40"/>';
  for(var y=520;y>60;y-=40)o+='<path pathLength="1" d="M352 '+y+'L372 '+(y-40)+'M372 '+y+'L352 '+(y-40)+'"/>';
  o+='<path pathLength="1" d="M190 40H440M362 40V12M362 12L200 40M362 12L440 40"/>';
  o+='<rect class="cw" x="404" y="40" width="30" height="24" rx="2"/>';
  o+='<g class="hook"><path pathLength="1" d="M240 40V108"/><rect class="cw" x="230" y="108" width="20" height="14" rx="2"/></g></g>';
  return o;
}
function building(svg){
  var F=8,fh=52,o='<line class="g" pathLength="1" x1="30" y1="520" x2="440" y2="520"/>';
  for(var k=0;k<F;k++){
    var y=520-(k+1)*fh;
    o+='<g class="fl" style="--k:'+k+'"><rect class="slab" x="90" y="'+y+'" width="240" height="'+fh+'"/>';
    for(var i=0;i<4;i++){
      if(k===0&&(i===1||i===2))continue;
      o+='<rect class="win'+((k*3+i)%5===0?' off':'')+'" style="--w:'+(k*4+i)+'" x="'+(108+i*56)+'" y="'+(y+14)+'" width="32" height="26" rx="2"/>';
    }
    if(k===0)o+='<rect class="door" x="178" y="476" width="64" height="44" rx="3"/>';
    o+='</g>';
  }
  o+='<rect class="slab" x="82" y="96" width="256" height="10"/>'+crane();
  svg.innerHTML=o;
}
building($('#b1'));building($('#b2'));

/* ---------- KAYDIRMA ---------- */
var pbar=$('.progress'),art=$('.hero-art'),proc=$('.proc'),steps=$$('.step'),fls=$$('#b2 .fl'),fc=$('#fc'),up=$('#top-btn'),ticking=false;
function frame(){
  ticking=false;
  var st=scrollY,max=document.documentElement.scrollHeight-innerHeight;
  pbar.style.width=(max>0?st/max*100:0)+'%';
  if(st<innerHeight*1.2&&!S.calm)art.style.transform='translateY('+(st*.1)+'px)';
  up.classList.toggle('vis',st>600);
  var r=proc.getBoundingClientRect(),vh=innerHeight;
  var p=Math.max(0,Math.min(1,(vh*.65-r.top)/(r.height-vh*.1)));
  var c=Math.round(p*fls.length);
  fls.forEach(function(f,i){f.classList.toggle('on',i<c)});
  fc.textContent=c;
  var a=Math.min(steps.length-1,Math.floor(p*steps.length));
  steps.forEach(function(s,i){s.classList.toggle('act',p>0&&i===a)});
}
addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(frame)}},{passive:true});
addEventListener('resize',frame);frame();
up.addEventListener('click',function(){scrollTo({top:0,behavior:'smooth'})});

/* ---------- BELİRİŞ + SAYAÇ ---------- */
function count(el){var end=+el.dataset.n,v=0,step=Math.max(1,Math.ceil(end/50));
  var t=setInterval(function(){v=Math.min(end,v+step);el.textContent=v;if(v>=end)clearInterval(t)},28)}
var io=new IntersectionObserver(function(es){es.forEach(function(e){
  if(!e.isIntersecting)return;
  e.target.classList.add('in');io.unobserve(e.target);
  e.target.querySelectorAll('[data-n]').forEach(count);
})},{threshold:.15});
$$('.rv').forEach(function(el,j){el.style.setProperty('--d',(j%4)*.08+'s');io.observe(el)});

/* ---------- AKTİF MENÜ ---------- */
var io2=new IntersectionObserver(function(es){es.forEach(function(e){
  if(e.isIntersecting)$$('#nav a').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id)})
})},{rootMargin:'-40% 0px -55% 0px'});
$$('main section[id]').forEach(function(s){io2.observe(s)});

/* ---------- FARE EFEKTLERİ ---------- */
var glow=$('.glow'),svg1=$('#b1'),hero=$('.hero');
addEventListener('mousemove',function(e){glow.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)'});
hero.addEventListener('mousemove',function(e){
  if(S.calm)return;
  var r=hero.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
  svg1.style.transform='rotateY('+px*-9+'deg) rotateX('+py*6+'deg)';
});
hero.addEventListener('mouseleave',function(){svg1.style.transform=''});
$$('.tilt').forEach(function(c){
  c.addEventListener('mousemove',function(e){if(S.calm)return;var r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
    c.style.transform='perspective(700px) rotateY('+px*10+'deg) rotateX('+(-py*10)+'deg)'});
  c.addEventListener('mouseleave',function(){c.style.transform=''});
});
$$('.mag').forEach(function(m){
  m.addEventListener('mousemove',function(e){if(S.calm)return;var r=m.getBoundingClientRect();
    m.style.transform='translate('+(e.clientX-r.left-r.width/2)*.2+'px,'+(e.clientY-r.top-r.height/2)*.3+'px)'});
  m.addEventListener('mouseleave',function(){m.style.transform=''});
});

/* ---------- MENÜ, FORM, YIL ---------- */
var nav=$('#nav');
$('#burger').addEventListener('click',function(){nav.classList.toggle('open')});
$$('#nav a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open')})});
$('#yil').textContent=new Date().getFullYear();
$('#wa-form').addEventListener('submit',function(e){
  e.preventDefault();var f=e.target;
  var t='Merhaba, ben '+f.ad.value.trim()+'.'+(f.tel.value?' Telefonum: '+f.tel.value.trim()+'.':'')+'\n'+f.msg.value.trim();
  window.open('https://wa.me/905302646585?text='+encodeURIComponent(t),'_blank','noopener');
});
})();
