(function(){
'use strict';
const key='ehsan-studio.locale.v1', table=window.EE_STUDIO_TRANSLATIONS||{}, root=document.documentElement;
const norm=s=>String(s).trim().replace(/\s+/g,' ');
const lower=new Map(Object.keys(table).map(k=>[k.toLowerCase(),table[k]]));
let lang='ru';
try{const v=localStorage.getItem(key);if(['ru','tg','en'].includes(v))lang=v}catch{}
const texts=new WeakMap(), attrs=new WeakMap();
const attrList=['aria-label','title','alt','placeholder','content'];
function t(raw){
 const s=norm(raw);if(lang==='ru'||!s)return raw;
 const i=lang==='en'?0:1, val=Object.hasOwn(table,s)?table[s]:lower.get(s.toLowerCase());
 if(val)return val[i];
 const price=s.match(/^от ([0-9\s.,]+ ₽)$/);if(price)return t('от')+' '+price[1];
 const choose=s.match(/^Выбрать услугу: (.+)$/);if(choose)return t('Выбрать услугу:')+' '+t(choose[1]);
 return raw;
}
function excluded(n){return n?.closest('script,style,textarea,[data-no-translate],#cartItems,#cartText,[data-lang-switch]')}
function trans(n){
 if(n.nodeType!==3||excluded(n.parentElement)||!n.nodeValue.trim())return;
 const old=texts.get(n),raw=old&&old.last===n.nodeValue?old.raw:n.nodeValue;
 const result=raw.replace(/\S[\s\S]*\S|\S/,v=>t(v));
 texts.set(n,{raw,last:result});
 if(n.nodeValue!==result)n.nodeValue=result;
}
function attribute(el,a){
 if(el.closest('script,style,#cartItems,[data-no-translate]')||!el.hasAttribute(a))return;
 if(el.closest('[data-lang-switch]')&&a!=='aria-label')return;
 const m=attrs.get(el)||{},current=el.getAttribute(a),old=m[a],raw=old&&old.last===current?old.raw:current,result=t(raw);
 m[a]={raw,last:result};attrs.set(el,m);
 if(current!==result)el.setAttribute(a,result);
}
function scan(el){
 if(!el)return;
 if(el.nodeType===3){trans(el);return}
 if(el.nodeType!==1&&el.nodeType!==9)return;
 if(el.nodeType===1)for(const a of attrList)attribute(el,a);
 const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;
 while(n=walker.nextNode())trans(n);
 for(const item of el.querySelectorAll(attrList.map(a=>'['+a+']').join(',')))for(const a of attrList)attribute(item,a);
}
function apply(emit=true){
 root.lang=lang;
 for(const label of document.querySelectorAll('.sr-local'))label.textContent=t('Язык сайта');
 for(const select of document.querySelectorAll('[data-studio-lang]'))select.value=lang;
 scan(document.body);scan(document.head);
 if(emit)window.dispatchEvent(new CustomEvent('ee-studio-locale',{detail:{lang}}));
}
window.EEStudioLocale={t,get language(){return lang}};
function init(){
 for(const el of document.querySelectorAll('[data-studio-lang]'))el.addEventListener('change',()=>{if(!['ru','tg','en'].includes(el.value))return;lang=el.value;try{localStorage.setItem(key,lang)}catch{}apply()});
 apply();
 const observer=new MutationObserver(records=>{
  for(const r of records){
   if(r.type==='attributes')attribute(r.target,r.attributeName);
   else if(r.type==='characterData')trans(r.target);
   else for(const n of r.addedNodes)scan(n);
  }
 });
 observer.observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attrList});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
window.addEventListener('storage',e=>{if(e.key===key){lang=['ru','en','tg'].includes(e.newValue)?e.newValue:'ru';apply()}});
})();
