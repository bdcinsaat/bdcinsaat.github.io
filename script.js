(function(){
var root=document.documentElement,body=document.body;
/* TEMA */
var btn=document.getElementById('theme');
function dark(){var t=root.getAttribute('data-theme');return t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches}
function label(){btn.textContent=dark()?'Açık tema':'Koyu tema'}
try{var s=localStorage.getItem('bdc-theme');if(s)root.setAttribute('data-theme',s)}catch(e){}
btn.addEventListener('click',function(){var n=dark()?'light':'dark';root.setAttribute('data-theme',n);try{localStorage.setItem('bdc-theme',n)}catch(e){}label()});
label();
document.getElementById('yil').textContent=new Date().getFullYear();

/* AÇILIŞ */
function start(){setTimeout(function(){body.classList.add('ready')},900)}
if(document.readyState==='complete')start();else addEventListener('load',start);
setTimeout(function(){body.classList.add('ready')},3000);

/* ŞEHİR SİLÜETİ */
var sky=document.getElementById('sky'),NS='http://www.w3.org/2000/svg',x=10,i=0,k=0,out='';
var h=[150,230,180,290,200,260,170,310,220,190,270,160,240,200];
for(var n=0;n<h.length;n++){
  var w=70+(n%3)*18,ht=h[n];
  out+='<rect class="b'+(n%2?' d':'')+'" style="--i:'+i+'" x="'+x+'" y="'+(360-ht)+'" width="'+w+'" height="'+ht+'"/>';
  for(var r=0;r<Math.floor(ht/46);r++)for(var c=0;c<Math.floor(w/26);c++){
    if((r*7+c*3+n)%3===0){out+='<rect class="w" style="--k:'+(k++%7)+'" x="'+(x+10+c*24)+'" y="'+(360-ht+14+r*40)+'" width="9" height="13"/>'}
  }
  x+=w+14;i++;
}
out+='<g class="crane"><path d="M880 120H1060M880 120L860 150M1040 120V170M880 120V360"/></g>';
sky.innerHTML=out;

/* SCROLL: ilerleme çubuğu + paralaks */
var bar=document.querySelector('.progress');
function onScroll(){
  var st=scrollY,max=document.documentElement.scrollHeight-innerHeight;
  bar.style.width=(max>0?st/max*100:0)+'%';
  if(st<innerHeight)sky.style.transform='translateY('+(st*.25)+'px)';
}
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* ORTAYA ÇIKMA + SAYAÇ */
var io=new IntersectionObserver(function(es){es.forEach(function(e){
  if(!e.isIntersecting)return;
  e.target.classList.add('in');io.unobserve(e.target);
  e.target.querySelectorAll('[data-n]').forEach(count);
})},{threshold:.2});
document.querySelectorAll('.rv').forEach(function(el,j){el.style.setProperty('--d',(j%4)*.08+'s');io.observe(el)});
function count(el){var end=+el.dataset.n,v=0,st=Math.max(1,Math.ceil(end/50));
  var t=setInterval(function(){v=Math.min(end,v+st);el.textContent=v;if(v>=end)clearInterval(t)},28)}

/* FARE: parıltı, eğilme, manyetik düğme */
var glow=document.querySelector('.glow');
addEventListener('mousemove',function(e){glow.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)'});
document.querySelectorAll('.tilt').forEach(function(c){
  c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
    c.style.transform='perspective(700px) rotateY('+px*10+'deg) rotateX('+(-py*10)+'deg)'});
  c.addEventListener('mouseleave',function(){c.style.transform=''});
});
document.querySelectorAll('.mag').forEach(function(m){
  m.addEventListener('mousemove',function(e){var r=m.getBoundingClientRect();
    m.style.transform='translate('+(e.clientX-r.left-r.width/2)*.2+'px,'+(e.clientY-r.top-r.height/2)*.3+'px)'});
  m.addEventListener('mouseleave',function(){m.style.transform=''});
});
})();
