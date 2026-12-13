(function(){
var d=document,r=d.documentElement;r.classList.add('js');
// Family image choice: set data-family-image on the figure in index.html to "photo" or "sketch".
var fam=d.querySelector('[data-family-image="sketch"]');
if(fam){fam.classList.add('sketch');fam.querySelectorAll('source,img').forEach(function(el){['src','srcset'].forEach(function(a){if(el.hasAttribute(a)){el.setAttribute(a,el.getAttribute(a).replace(/\/family(-800)?\.(webp|jpg)/g,'/family-sketch$1.$2'))}})});var fi=fam.querySelector('img');fi.setAttribute('width','1152');fi.setAttribute('height','864');}
var bar=d.querySelector('.bar');
function onScroll(){bar.classList.toggle('solid',window.scrollY>40)}
onScroll();window.addEventListener('scroll',onScroll,{passive:true});
var rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// reveal
var els=[].slice.call(d.querySelectorAll('.reveal'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')})}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.12});els.forEach(function(e){io.observe(e)})}
// statement: words brighten with scroll
var s=d.querySelector('[data-words]');
if(s&&!rm){
  var words=s.textContent.trim().split(/\s+/);s.setAttribute('aria-label',s.textContent.trim());
  s.innerHTML=words.map(function(w){return '<span class="w" aria-hidden="true">'+w+'</span>'}).join(' ');
  var ws=[].slice.call(s.querySelectorAll('.w')),tick=false;
  var upd=function(){tick=false;var b=s.getBoundingClientRect(),h=window.innerHeight;
    var p=(h*.88-b.top)/(h*.5+b.height*.6);p=Math.max(0,Math.min(1,p));
    var n=p*ws.length;ws.forEach(function(w,i){var o=Math.max(.46,Math.min(1,.46+(n-i)*.54));w.style.setProperty('--o',o.toFixed(2))})};
  window.addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});
  window.addEventListener('resize',upd);upd();
}
})();
