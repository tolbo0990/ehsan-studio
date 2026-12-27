(function(){
'use strict';
const key='ehsan-studio.theme.v1';
const root=document.documentElement;
let explicit=null;
const media=window.matchMedia('(prefers-color-scheme: dark)');
function read(){try{const value=localStorage.getItem(key);return value==='dark'||value==='light'?value:null}catch{return null}}
function preferred(){return media.matches?'dark':'light'}
function apply(theme){
  root.dataset.theme=theme;
  for(const button of document.querySelectorAll('[data-theme-choice]')) button.setAttribute('aria-pressed',String(button.dataset.themeChoice===theme));
  for(const meta of document.querySelectorAll('meta[name="theme-color"]')) meta.content=theme==='dark'?'#0A1F3A':'#F2F5F9';
}
explicit=read();
apply(explicit||preferred());
function init(){
  for(const group of document.querySelectorAll('[data-theme-control]')) group.hidden=false;
  for(const button of document.querySelectorAll('[data-theme-choice]')) button.addEventListener('click',()=>{
    const choice=button.dataset.themeChoice;
    if(choice!=='light'&&choice!=='dark')return;
    explicit=choice;
    apply(choice);
    try{localStorage.setItem(key,choice)}catch{}
  });
  apply(explicit||preferred());
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true});else init();
function refresh(){
  const stored=read();
  if(stored!==null||explicit===null){explicit=stored;apply(explicit||preferred())}
}
window.addEventListener('pageshow',refresh);
window.addEventListener('storage',e=>{
  if(e.key===key||e.key===null){explicit=read();apply(explicit||preferred())}
});
if(media.addEventListener)media.addEventListener('change',()=>{if(explicit===null)apply(preferred())});
else if(media.addListener)media.addListener(()=>{if(explicit===null)apply(preferred())});
})();
