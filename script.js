(function(){
var root=document.documentElement,btn=document.getElementById('theme');
function dark(){var t=root.getAttribute('data-theme');return t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches}
function label(){btn.textContent=dark()?'Açık tema':'Koyu tema'}
try{var s=localStorage.getItem('bdc-theme');if(s)root.setAttribute('data-theme',s)}catch(e){}
btn.addEventListener('click',function(){
var n=dark()?'light':'dark';root.setAttribute('data-theme',n);
try{localStorage.setItem('bdc-theme',n)}catch(e){}label()});
label();
document.getElementById('yil').textContent=new Date().getFullYear();
document.querySelectorAll('[data-n]').forEach(function(el){
var end=+el.dataset.n,i=0,step=Math.max(1,Math.ceil(end/40));
var t=setInterval(function(){i=Math.min(end,i+step);el.textContent=i;if(i>=end)clearInterval(t)},30)});
})();
