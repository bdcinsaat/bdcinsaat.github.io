/* Güvence: JavaScript'te bir sorun olsa bile açılış ekranı 4,5 sn sonra kalkar */
setTimeout(function(){if(document.body)document.body.classList.add('ready')},4500);
/* Güvence: HTML'de bir öğe eksikse (ör. eski index.html) sayfa çökmesin */
function bdcQ(s){
  var e=document.querySelector(s);if(e)return e;
  var n=function(){};
  return{addEventListener:n,removeEventListener:n,setAttribute:n,removeAttribute:n,appendChild:n,focus:n,remove:n,
    closest:function(){return null},querySelectorAll:function(){return[]},
    getBoundingClientRect:function(){return{top:0,left:0,width:1,height:1}},
    classList:{add:n,remove:n,toggle:n,contains:function(){return false}},
    style:{setProperty:n,removeProperty:n},dataset:{},parentNode:{dataset:{}},
    offsetWidth:0,textContent:'',innerHTML:'',value:'',checked:false,hidden:false};
}
(function(){
'use strict';
var root=document.documentElement,body=document.body;
function $(s){return bdcQ(s)}
function $$(s){return document.querySelectorAll(s)}

/* ---------- AYARLAR ---------- */
var KEY='bdc-set',def={accent:'',fs:'1',calm:false,noglow:false,hc:false},S=Object.assign({},def),saved=false;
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
  root.classList.toggle('calm',S.calm);root.classList.toggle('noglow',S.noglow);root.classList.toggle('hc',S.hc);
  root.style.setProperty('--fs',S.fs);
  if(S.accent)root.style.setProperty('--accent',S.accent);else root.style.removeProperty('--accent');
}
function sync(){
  $('#theme').textContent=isDark()?'Açık tema':'Koyu tema';
  mark('theme',mode());mark('fs',S.fs);
  $$('#sw button').forEach(function(b){b.classList.toggle('on',b.dataset.c===S.accent)});
  $('#anim').checked=!S.calm;$('#glowc').checked=!S.noglow;$('#hcc').checked=S.hc;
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
$('#hcc').addEventListener('change',function(e){S.hc=e.target.checked;save();apply()});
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

/* ===== EKLENEN ÖZELLİKLER ===== */
(function(){
'use strict';
function $(s){return bdcQ(s)}
var PHONE='905302646585',SHOW='0530 264 65 85';
function wa(t){window.open('https://wa.me/'+PHONE+'?text='+encodeURIComponent(t),'_blank','noopener')}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var toastEl=$('#toast'),tmr;
function toast(m){toastEl.textContent=m;toastEl.classList.add('show');clearTimeout(tmr);tmr=setTimeout(function(){toastEl.classList.remove('show')},2400)}

/* ---- Yapı tipleri ---- */
function Wn(x,y,c,r,w,h,gx,gy,seed){var o='';for(var j=0;j<r;j++)for(var i=0;i<c;i++)o+='<rect class="ts-w'+((i*3+j*5+seed)%4===0?' off':'')+'" x="'+(x+i*gx)+'" y="'+(y+j*gy)+'" width="'+w+'" height="'+h+'" rx="2"/>';return o}
var GR='<line class="ts-g" x1="20" y1="230" x2="380" y2="230"/>';
function villa(){return GR+'<rect class="ts-b" x="236" y="78" width="18" height="40"/><rect class="ts-b" x="90" y="130" width="200" height="100"/><path class="ts-b" d="M72 132L190 58L308 132Z"/><circle class="ts-w" cx="190" cy="104" r="11"/><rect class="ts-w" x="110" y="156" width="36" height="30" rx="2"/><rect class="ts-w" x="234" y="156" width="36" height="30" rx="2"/><rect class="ts-d" x="170" y="178" width="40" height="52" rx="3"/><circle class="ts-t" cx="338" cy="190" r="34"/><rect class="ts-k" x="334" y="214" width="8" height="16"/>'}
function apart(){return GR+'<rect class="ts-b" x="110" y="28" width="180" height="10"/><rect class="ts-b" x="120" y="38" width="160" height="192"/>'+Wn(138,54,3,4,30,22,44,36,1)+'<rect class="ts-d" x="176" y="196" width="48" height="34" rx="3"/>'}
function site(){return GR+'<rect class="ts-b" x="30" y="110" width="84" height="120"/>'+Wn(42,124,2,3,28,20,40,32,0)+'<rect class="ts-b" x="146" y="56" width="108" height="174"/>'+Wn(160,72,3,4,26,20,34,36,2)+'<rect class="ts-b" x="286" y="90" width="84" height="140"/>'+Wn(298,104,2,3,28,20,40,32,3)+'<circle class="ts-t" cx="130" cy="212" r="14"/><circle class="ts-t" cx="270" cy="212" r="14"/>'}
var T=[
 {n:'Villa',d:'Tek aileye özel, müstakil ve ferah konutlar. Yaşam tarzınıza göre planlanır.',l:['Size özel plan ve yerleşim','Bahçe ve açık alanlara uygun tasarım','Kaliteli malzeme, titiz işçilik'],s:villa},
 {n:'Apartman',d:'Çok katlı ve çok daireli yapılar. Sağlam taşıyıcı sistem ve deprem yönetmeliğine uygun yapım.',l:['Deprem yönetmeliğine uygun yapım','Kontrollü malzeme ve düzenli denetim','Söz verilen tarihte teslim'],s:apart},
 {n:'Site projeleri',d:'Birden fazla blok ve ortak alandan oluşan projeler. Büyük işlerde de tek muhatapla ilerlersiniz.',l:['Ortak alanlara göre planlama','Aşamalı ve düzenli ilerleme','Baştan sona tek muhatap'],s:site}
];
var tabs=document.querySelectorAll('.tabs button'),tp=$('#tpanel');
function tab(i,focus){
  tabs.forEach(function(b,k){b.setAttribute('aria-selected',k===i);b.tabIndex=k===i?0:-1});
  var t=T[i];$('#tsvg').innerHTML=t.s();$('#tt').textContent=t.n;$('#td').textContent=t.d;
  $('#tl').innerHTML=t.l.map(function(x){return'<li>'+x+'</li>'}).join('');
  tp.classList.remove('swap');void tp.offsetWidth;tp.classList.add('swap');
  if(focus)tabs[i].focus();
}
tabs.forEach(function(b,i){
  b.addEventListener('click',function(){tab(i)});
  b.addEventListener('keydown',function(e){
    if(e.key==='ArrowRight'){e.preventDefault();tab((i+1)%tabs.length,true)}
    if(e.key==='ArrowLeft'){e.preventDefault();tab((i+tabs.length-1)%tabs.length,true)}
  });
});
tab(0);

/* ---- Kontrol listesi ---- */
var CK=[
['Zemin etüdü yaptırıldı mı?','Arsanın taşıma gücünü ve zemin yapısını gösterir.'],
['Mimari ve statik projeler hazır mı?','Yapının ölçüleri ve güvenliği projeyle belirlenir.'],
['Yapı ruhsatı alındı mı?','Ruhsat olmadan inşaata başlanmamalıdır.'],
['Yapı denetim süreci belli mi?','İnşaatı bağımsız olarak denetleyecek kuruluş bilinmelidir.'],
['Beton ve demir kontrol edilecek mi?','Beton numunesi ve donatı denetimi yapının dayanımını gösterir.'],
['Yalıtım planlandı mı?','Isı, su ve ses yalıtımı konforu ve yapı ömrünü etkiler.'],
['Yazılı sözleşme var mı?','Kapsam, bütçe ve teslim tarihi yazılı olmalıdır.'],
['Teslim takvimi netleşti mi?','Aşamalar ve tarihler baştan konuşulmalıdır.']
];
var ckEl=$('#ck'),saved=[];
try{saved=JSON.parse(localStorage.getItem('bdc-ck')||'[]')}catch(e){saved=[]}
ckEl.innerHTML=CK.map(function(c,i){return'<li><label><input type="checkbox"'+(saved.indexOf(i)>-1?' checked':'')+'><span class="bx"></span><span><b>'+c[0]+'</b><small>'+c[1]+'</small></span></label></li>'}).join('');
function ckBoxes(){return ckEl.querySelectorAll('input')}
function ckUpdate(){
  var on=0;ckBoxes().forEach(function(x){if(x.checked)on++});
  var ids=[];ckBoxes().forEach(function(x,i){if(x.checked)ids.push(i)});
  try{localStorage.setItem('bdc-ck',JSON.stringify(ids))}catch(e){}
  $('#ckn').textContent=on;$('#ckbar').style.width=on/CK.length*100+'%';
  $('#ckmsg').textContent=on===CK.length?'Harika, hazırsınız! Ücretsiz keşif için bizi arayabilirsiniz.':on?'Devam edin, '+(CK.length-on)+' madde kaldı.':'';
}
ckEl.addEventListener('change',ckUpdate);ckUpdate();
$('#ckwa').addEventListener('click',function(){
  var miss=[];ckBoxes().forEach(function(x,i){if(!x.checked)miss.push(CK[i][0])});
  wa(miss.length?'Merhaba, ev yaptırma kontrol listesinde şu konularda bilgi almak istiyorum:\n- '+miss.join('\n- '):'Merhaba, kontrol listemi tamamladım. Ücretsiz keşif için görüşmek istiyorum.');
});
$('#ckreset').addEventListener('click',function(){ckBoxes().forEach(function(x){x.checked=false});ckUpdate()});

/* ---- Teklif sihirbazı ---- */
var W={step:0,type:'',size:300,unk:false,when:'',name:'',tel:''};
var wb=$('.wbody'),wn=$('#wn'),wnext=$('#wnext'),wback=$('#wback'),wp=$('#wprog');
var TYPES=['Villa','Apartman','Site projesi','Henüz bilmiyorum'],WHEN=['Hemen','1-3 ay içinde','3-6 ay içinde','Sadece bilgi alıyorum'];
function chips(list,key){return'<div class="chips2">'+list.map(function(v){return'<button type="button" class="chip'+(W[key]===v?' on':'')+'" data-k="'+key+'" data-v="'+v+'">'+v+'</button>'}).join('')+'</div>'}
function wCheck(){wnext.disabled=!(W.step===0?W.type:W.step===2?W.when:W.step===3?W.name.trim().length>1:true)}
function wRender(){
  var h;
  if(W.step===0)h='<p class="wq">Ne yaptırmak istiyorsunuz?</p>'+chips(TYPES,'type');
  else if(W.step===1)h='<p class="wq">Yaklaşık büyüklük?</p><div class="wr"><input type="range" id="wr" min="50" max="3000" step="50" value="'+W.size+'"'+(W.unk?' disabled':'')+' aria-label="Metrekare"><output id="wo">'+(W.unk?'—':W.size+' m²')+'</output></div><div class="chips2"><button type="button" class="chip'+(W.unk?' on':'')+'" id="wunk">Henüz bilmiyorum</button></div>';
  else if(W.step===2)h='<p class="wq">Ne zaman başlamak istersiniz?</p>'+chips(WHEN,'when');
  else h='<p class="wq">Son adım: iletişim</p><label class="wl">Adınız<input id="wname" autocomplete="name" value="'+esc(W.name)+'"></label><label class="wl">Telefon (isteğe bağlı)<input id="wtel" type="tel" autocomplete="tel" value="'+esc(W.tel)+'"></label>';
  wb.innerHTML=h;wn.textContent=W.step+1;wp.style.width=(W.step+1)*25+'%';
  wback.style.visibility=W.step?'visible':'hidden';
  wnext.textContent=W.step===3?'WhatsApp ile gönder':'İleri';
  wCheck();
}
wb.addEventListener('click',function(e){
  var c=e.target.closest('.chip');if(!c)return;
  if(c.id==='wunk'){W.unk=!W.unk}else{W[c.dataset.k]=c.dataset.v}
  wRender();
});
wb.addEventListener('input',function(e){
  var id=e.target.id;
  if(id==='wr'){W.size=+e.target.value;$('#wo').textContent=W.size+' m²'}
  else if(id==='wname'){W.name=e.target.value;wCheck()}
  else if(id==='wtel'){W.tel=e.target.value}
});
wnext.addEventListener('click',function(){
  if(W.step<3){W.step++;wRender();return}
  wa('Merhaba, ben '+W.name.trim()+'. Teklif almak istiyorum.\nYapı tipi: '+W.type+'\nYaklaşık büyüklük: '+(W.unk?'bilmiyorum':W.size+' m²')+'\nBaşlama zamanı: '+W.when+(W.tel.trim()?'\nTelefon: '+W.tel.trim():''));
  toast('WhatsApp açılıyor…');
});
wback.addEventListener('click',function(){if(W.step){W.step--;wRender()}});
wRender();

/* ---- Rehbere ekle, kopyala, paylaş ---- */
function copy(t,m){
  function fb(){var x=document.createElement('textarea');x.value=t;x.style.cssText='position:fixed;opacity:0';document.body.appendChild(x);x.select();try{document.execCommand('copy');toast(m)}catch(e){toast('Kopyalanamadı')}x.remove()}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(function(){toast(m)},fb);else fb();
}
$('#copy').addEventListener('click',function(){copy(SHOW,'Numara kopyalandı')});
$('#share').addEventListener('click',function(){
  var d={title:'BDC İnşaat',text:'BDC İnşaat – sağlam temel, kalıcı yapı. Tel: '+SHOW,url:location.href.split('#')[0]};
  if(navigator.share)navigator.share(d).catch(function(){});else copy(d.url,'Bağlantı kopyalandı');
});
$('#vcf').addEventListener('click',function(){
  var v='BEGIN:VCARD\r\nVERSION:3.0\r\nFN:Bülent Çaylak\r\nN:Çaylak;Bülent;;;\r\nORG:BDC İnşaat\r\nTITLE:İşletme Sahibi\r\nTEL;TYPE=CELL:+'+PHONE+'\r\nURL:https://bdcinsaat.github.io\r\nEND:VCARD\r\n';
  var u=URL.createObjectURL(new Blob([v],{type:'text/vcard;charset=utf-8'})),a=document.createElement('a');
  a.href=u;a.download='BDC-Insaat-Bulent-Caylak.vcf';document.body.appendChild(a);a.click();a.remove();
  setTimeout(function(){URL.revokeObjectURL(u)},1000);toast('Kişi kartı indirildi');
});

/* ---- Sohbet balonu ---- */
var bub=$('#bubble'),seen=false;
try{seen=sessionStorage.getItem('bdc-b')==='1'}catch(e){}
if(!seen)setTimeout(function(){bub.hidden=false},9000);
$('#bclose').addEventListener('click',function(){bub.hidden=true;try{sessionStorage.setItem('bdc-b','1')}catch(e){}});
})();
