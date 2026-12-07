(function(){
'use strict';
var RM=false;try{RM=window.matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
var IO='IntersectionObserver' in window;
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function money(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ')}
function plural(n,a,b,c){n=Math.abs(n)%100;var m=n%10;if(n>10&&n<20)return c;if(m>1&&m<5)return b;if(m===1)return a;return c}
function days(d){var w=plural(d[1],'день','дня','дней');return (d[0]===d[1]?d[1]:d[0]+'–'+d[1])+' '+w}
var ARROW='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function fontsReady(fn){if(document.fonts&&document.fonts.ready){document.fonts.ready.then(fn)}}


const page=document.body.dataset.page;
if(page==='index'){
  const legacy = new Map([
    ['#uslugi','services.html#uslugi'],['#ceny','services.html#uslugi'],
    ['#qa','services.html#qa'],['#bezopasnost','services.html#bezopasnost'],
    ['#zakaz','services.html#zakaz'],['#korzina','services.html#korzina'],
    ['#telegram-boty','services.html#telegram-boty'],['#redizain','works.html#redizain'],
    ['#process','works.html#process'],['#doverie','works.html#doverie'],
    ['#voprosy','works.html#voprosy'],['#kontakty','contacts.html#kontakty']
  ]);
  if(legacy.has(location.hash)){
    const target=new URL(legacy.get(location.hash),location.href);
    target.search=location.search;
    location.replace(target.href);
    return;
  }
}
if(page!=='services'){
  function refreshCartCount(){
    let count=0;
    try{
      const data=JSON.parse(localStorage.getItem('ehsan-studio.cart.v1')||'[]');
      if(Array.isArray(data)) count=data.reduce((n,x)=>n+(x&&Number.isInteger(x.qty)&&x.qty>0&&x.qty<=99?x.qty:0),0);
    }catch(e){}
    $('#cartCount').textContent=count;
  }
  refreshCartCount();
  window.addEventListener('pageshow',refreshCartCount);
  window.addEventListener('storage',e=>{if(e.key==='ehsan-studio.cart.v1'||e.key===null)refreshCartCount()});
}
var topbar=$('#topbar'),prog=$('#prog'),ticking=false;
function onScroll(){ticking=false;var h=document.documentElement,max=h.scrollHeight-window.innerHeight,p=max>0?Math.min(1,window.scrollY/max):0;prog.style.transform='scaleX('+p.toFixed(4)+')';topbar.classList.toggle('scrolled',window.scrollY>8)}
window.addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
onScroll();
if($('#bench')){
/* инспектор кода */
var site=$('#site'),ov=$('#ov'),ovTag=$('#ovTag'),codeLines=$$('#code li[data-t]'),bench=$('#bench');
var TAGS={nav:'header.nav',h1:'h1',p:'p',btn:'a.btn',img:'img',cards:'ul.menu'};
var ORDER=['nav','h1','p','btn','img','cards'],idx=1,cur='h1',timer=null,resumeT=null;
function inspect(t){
  var el=site.querySelector('[data-t="'+t+'"]');if(!el)return;cur=t;
  var sr=site.getBoundingClientRect(),r=el.getBoundingClientRect(),x=r.left-sr.left,y=r.top-sr.top;
  ov.style.left=x+'px';ov.style.top=y+'px';ov.style.width=r.width+'px';ov.style.height=r.height+'px';
  ov.classList.add('show');ov.classList.toggle('below',y<28);
  ovTag.innerHTML='<b>'+TAGS[t]+'</b>'+Math.round(r.width)+' × '+Math.round(r.height);
  codeLines.forEach(function(li){li.classList.toggle('on',li.getAttribute('data-t')===t)});
}
function tick(){idx=(idx+1)%ORDER.length;inspect(ORDER[idx])}
function play(){if(RM||timer)return;timer=setInterval(tick,2100)}
function stop(){clearInterval(timer);timer=null}
function hoverT(t){stop();clearTimeout(resumeT);var i=ORDER.indexOf(t);if(i>-1)idx=i;inspect(t)}
inspect('h1');
fontsReady(function(){inspect(cur)});
window.addEventListener('resize',function(){inspect(cur)});
codeLines.forEach(function(li){var t=li.getAttribute('data-t');li.addEventListener('mouseenter',function(){hoverT(t)});li.addEventListener('click',function(){hoverT(t)})});
$$('[data-t]',site).forEach(function(el){el.addEventListener('mouseenter',function(){hoverT(el.getAttribute('data-t'))})});
bench.addEventListener('mouseleave',function(){clearTimeout(resumeT);resumeT=setTimeout(play,1400)});
if(IO){new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)play();else stop()})}).observe(bench)}else{play()}


}
if($('#ba') && $('#baRange')){
/* до/после */
var ba=$('#ba'),baRange=$('#baRange'),touched=false;
function setCut(v){ba.style.setProperty('--cut',v+'%');baRange.value=Math.round(v)}
baRange.addEventListener('input',function(){touched=true;ba.style.setProperty('--cut',baRange.value+'%')});
function peek(){
  if(RM||touched)return;
  var keys=[[0,50],[.32,77],[.68,25],[1,50]],D=2800,t0=null;
  function ease(x){return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2}
  function f(ts){if(touched)return;if(t0===null)t0=ts;var p=Math.min(1,(ts-t0)/D);
    for(var i=1;i<keys.length;i++){if(p<=keys[i][0]){var a=keys[i-1],b=keys[i],q=(p-a[0])/(b[0]-a[0]);setCut(a[1]+(b[1]-a[1])*ease(q));break}}
    if(p<1)requestAnimationFrame(f)}
  requestAnimationFrame(f);
}
if(IO){var baObs=new IntersectionObserver(function(es){if(es[0].isIntersecting){baObs.disconnect();setTimeout(peek,350)}},{threshold:.6});baObs.observe(ba)}


}
/* подсветка под курсором */
$$('.plan,.ch').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')})});

/* появление при прокрутке (только то, что ниже первого экрана) */
if(!RM&&IO){
  var vh=window.innerHeight;
  var rvObs=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('rv-play');rvObs.unobserve(e.target)}})},{rootMargin:'0px 0px 60px 0px'});
  $$('.rv').forEach(function(el){if(el.getBoundingClientRect().top>vh)rvObs.observe(el)});
}

const menu=$('#siteMenu');
menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>menu.open=false));
document.addEventListener('click',e=>{if(!menu.contains(e.target))menu.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}});

function copyText(text,btn,sel){
  var old=btn.textContent;
  function ok(){btn.textContent='Скопировано';setTimeout(function(){btn.textContent=old},1600)}
  function bad(){if(sel){var r=document.createRange();r.selectNodeContents(sel);var s=window.getSelection();s.removeAllRanges();s.addRange(r)}btn.textContent='Текст выделен';setTimeout(function(){btn.textContent=old},2200)}
  try{navigator.clipboard.writeText(text).then(ok,bad)}catch(e){bad()}
}
$$('[data-copy]').forEach(function(b){b.addEventListener('click',function(){copyText(b.getAttribute('data-copy'),b,b.closest('.ch').querySelector('.ch-v'))})});


})();
