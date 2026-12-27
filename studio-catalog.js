(function(){
'use strict';
const L=s=>window.EEStudioLocale?.t(s)||s;
var RM=false;try{RM=window.matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
var IO='IntersectionObserver' in window;
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function money(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ')}
function plural(n,a,b,c){n=Math.abs(n)%100;var m=n%10;if(n>10&&n<20)return c;if(m>1&&m<5)return b;if(m===1)return a;return c}
function days(d){var w=plural(d[1],'день','дня','дней');return (d[0]===d[1]?d[1]:d[0]+'–'+d[1])+' '+L(w)}
var ARROW='<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function fontsReady(fn){if(document.fonts&&document.fonts.ready){document.fonts.ready.then(fn)}}

/* вкладки цен */
var tabs=$$('.tabs [role=tab]'),ink=$('#tabInk');
function moveInk(){var b=$('.tabs [aria-selected="true"]');if(!b)return;ink.style.width=b.offsetWidth+'px';ink.style.transform='translateX('+b.offsetLeft+'px)'}
function selTab(id,focus){
  tabs.forEach(function(b){
    var on=b.id===id,p=document.getElementById(b.getAttribute('aria-controls'));
    b.setAttribute('aria-selected',on?'true':'false');b.tabIndex=on?0:-1;
    if(on){if(p.hidden){p.hidden=false;p.classList.remove('enter');void p.offsetWidth;p.classList.add('enter')}if(focus)b.focus()}else{p.hidden=true}
  });
  moveInk();
}
tabs.forEach(function(b,i){
  b.addEventListener('click',function(){selTab(b.id)});
  b.addEventListener('keydown',function(e){if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;e.preventDefault();var n=tabs[(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length];selTab(n.id,true)});
});
function openLinkedService(){
  if(location.hash==='#telegram-boty')selTab('t-ai');
  else if(location.hash==='#qa')selTab('t-qa');
  else if(location.hash==='#bezopasnost'){
    selTab('t-sec');
    $('#bezopasnost').open=true;
  }else return;
  document.getElementById(location.hash.slice(1)).scrollIntoView({block:'start'});
}
window.addEventListener('hashchange',openLinkedService);
openLinkedService();
moveInk();fontsReady(moveInk);window.addEventListener('resize',moveInk);

/* демо-сканер */
var scanItems=$$('#scanList li'),scanFill=$('#scanFill'),scanStatus=$('#scanStatus'),scanRun=$('#scanRun'),scanning=false;
function scanDone(){
  scanItems.forEach(function(li){li.classList.remove('wait','pend')});
  scanFill.style.width='100%';
  var n=$$('#scanList li[data-s="crit"],#scanList li[data-s="warn"]').length;
  scanStatus.textContent=L('Готово:')+' '+scanItems.length+' '+L('из')+' '+scanItems.length+' '+L('проверок · найдено')+' '+n+' '+L(plural(n,'проблема','проблемы','проблем'));
  scanning=false;scanRun.disabled=false;scanRun.textContent='Запустить проверку ещё раз';
}
function runScan(){
  if(scanning)return;scanning=true;scanRun.disabled=true;
  if(RM){scanDone();return}
  scanItems.forEach(function(li){li.classList.add('wait');li.classList.remove('pend')});
  scanFill.style.width='0%';scanStatus.textContent='Подключаюсь к shop.example.com…';
  var i=0;
  (function next(){
    if(i>0)scanItems[i-1].classList.remove('pend');
    if(i>=scanItems.length){scanDone();return}
    var li=scanItems[i];li.classList.remove('wait');li.classList.add('pend');
    scanStatus.textContent=L('Проверяю:')+' '+li.querySelector('.nm').textContent+'…';
    scanFill.style.width=((i+1)/scanItems.length*100)+'%';
    i++;setTimeout(next,i===1?650:520);
  })();
}
scanRun.addEventListener('click',runScan);
if(!RM&&IO){var scObs=new IntersectionObserver(function(es){if(es[0].isIntersecting){scObs.disconnect();runScan()}},{threshold:.55});scObs.observe($('#scan'))}

/* калькулятор */
var D={
  landing:{name:'Лендинг',free:'демо лендинга',pay:'20% до начала работ, 80% после завершения',hint:'Вы ничего не платите, пока не увидите демо.',packs:[
    {id:'l5',name:'Старт',price:5000,d:[3,3],note:'до 5 блоков'},
    {id:'l10',name:'Стандарт',price:10000,d:[5,5],note:'до 8 блоков, свой дизайн'},
    {id:'l15',name:'Бизнес',price:15000,d:[7,7],note:'до 12 блоков, тексты, квиз',top:1},
    {id:'l20',name:'Премиум',price:20000,d:[10,10],note:'до 20 блоков, оплата, CRM'}]},
  site:{name:'Сайт',free:'демо сайта',pay:'20% до начала работ, 80% после завершения',hint:'Вы ничего не платите, пока не увидите демо.',packs:[
    {id:'s21',name:'Сайт-визитка или редизайн',price:21000,market:30000,d:[7,10],note:'3–7 страниц',top:1},
    {id:'s70',name:'Корпоративный сайт',price:70000,market:100000,d:[14,21],note:'до 15 страниц'},
    {id:'s105',name:'Интернет-магазин',price:105000,market:150000,d:[21,30],note:'каталог и оплата'}]},
  ai:{name:'Telegram-боты и ИИ',free:'демо-сценарий бота',pay:'20% до начала работ, 80% после завершения',hint:'Сначала покажу, как бот будет отвечать.',packs:[
    {id:'a9',name:'Telegram-бот для заказов с сайта',price:9000,d:[3,5],note:'одна форма и один чат'},
    {id:'a10',name:'Telegram-бот для поиска объявлений',price:10000,d:[5,5],note:'одна площадка и одна категория, после получения доступа к данным'},
    {id:'a14',name:'Бот для заявок',price:14000,market:20000,d:[5,5],note:'Telegram или WhatsApp'},
    {id:'a56',name:'ИИ-бот для Telegram или сайта',price:56000,market:80000,d:[10,14],note:'отвечает как менеджер',top:1},
    {id:'a140',name:'ИИ-бот на 3 канала + CRM',price:140000,market:200000,d:[21,30],note:'Telegram, VK, MAX или сайт'}]},
  qa:{name:'Тестирование сайтов и ПО',free:'оценка объёма проверки',pay:'20% до начала работ, 80% после завершения',hint:'Согласуем сценарии и окружение перед проверкой.',packs:[{"id": "qbugs", "name": "Проверка на баги", "price": 2880, "market": 4800, "d": [1, 1], "note": "До трёх сценариев на сайте"}, {"id": "qlag", "name": "Проверка на лаги", "price": 4800, "market": 8000, "d": [2, 2], "note": "До трёх страниц или экранов"}, {"id": "qsoft", "name": "Тестирование ПО", "price": 9600, "market": 16000, "d": [3, 3], "note": "Одна сборка, до восьми сценариев"}]},
  sec:{name:'Тест на взлом',free:'оценка объёма работ',pay:'20% до начала работ, 80% после завершения',hint:'Сначала бесплатно оценю объём работ.',packs:[
    {id:'x10',name:'Экспресс-проверка',price:10000,d:[2,2],note:'сканирование и ручная проверка'},
    {id:'x42',name:'Тест на взлом сайта',price:42000,market:60000,d:[5,7],note:'ручной пентест',top:1},
    {id:'x105',name:'Полный пентест по OWASP',price:105000,market:150000,d:[10,14],note:'отчёт и повторная проверка'}]}
};
const customPrice='По договорённости';
Object.values(D).forEach(service=>service.packs.push({
  id:'custom',name:'Свой вариант',price:null,d:null,note:'Опишите задачу для индивидуальной оценки'
}));
function isCustom(state=S){return state.pack==='custom'}
var ADDS=[
  {id:'copy',name:'Тексты под ключ',hint:'Напишу продающие тексты и подберу фото',price:3000,on:['landing','site'],excl:['l15','l20']},
  {id:'pay',name:'Онлайн-оплата',hint:'Оплата картой и по СБП прямо на сайте',price:5000,on:['landing','site'],excl:['l20','s105']},
  {id:'crm',name:'Заявки в CRM или таблицу',hint:'Каждая заявка сразу попадает в базу',price:2500,on:['landing','site','ai'],excl:['l20','s70','a140']},
  {id:'fix',name:'Исправить уязвимости',hint:'Закрою всё, что найду при проверке',price:0,label:'после отчёта',on:['sec']},
  {id:'sup',name:'Поддержка 3 месяца',hint:'Правки и обновления без доплат',price:4500,on:['landing','site','ai']},
  {id:'fast',name:'Срочно',hint:'Сделаю в 2 раза быстрее',pct:30,on:['landing','site','ai','sec']}
];
var STEP_NAMES=['Услуга','Пакет','Дополнительно','Контакты'];
var S={svc:'landing',pack:'l15',adds:{},step:1};
var stepEls=$$('.step'),bars=$$('.cfg-progress i'),stepLabel=$('#stepLabel'),prevBtn=$('#prevBtn'),nextBtn=$('#nextBtn');
var shown=15000,tw=0;

function svc(){return D[S.svc]}
function pack(){var ps=svc().packs;for(var i=0;i<ps.length;i++){if(ps[i].id===S.pack)return ps[i]}return ps[0]}
function packLabel(p){return S.svc==='landing'&&p.id!=='custom'?L('Лендинг')+' «'+L(p.name)+'»':L(p.name)}
function addsFor(state=S){var pid=state.pack;if(isCustom(state))return [];return ADDS.filter(function(a){return a.on.indexOf(state.svc)>-1&&(!a.excl||a.excl.indexOf(pid)<0)})}
function calc(state=S){
  var p=D[state.svc].packs.find(item=>item.id===state.pack),sum=p.price,fast=false,list=[];
  if(isCustom(state))return {p:p,list:list,fast:false,total:null,d:null,from:false};
  addsFor(state).forEach(function(a){if(!state.adds[a.id])return;if(a.pct){fast=true;return}list.push(a);sum+=a.price||0});
  var total=fast?Math.round(sum*1.3):sum;
  var d=fast?[Math.ceil(p.d[0]/2),Math.ceil(p.d[1]/2)]:p.d.slice();
  return {p:p,list:list,fast:fast,total:total,d:d,from:state.svc!=='landing'};
}
function renderPacks(){
  $('#packOpts').innerHTML=svc().packs.map(function(p){
    var price=p.id==='custom'?L(customPrice):(S.svc!=='landing'?'<small>'+L('от')+'</small> ':'')+money(p.price)+' ₽';
    return '<label class="opt"><input type="radio" name="pack" id="pack-'+p.id+'" value="'+p.id+'"'+(p.id===S.pack?' checked':'')+'>'+
      '<span class="opt-box"><span class="opt-txt"><b>'+L(p.name)+(p.top?'<em>'+L('Чаще берут')+'</em>':'')+'</b><small>'+L(p.note)+(p.d?' · '+days(p.d):'')+'</small></span>'+
      '<span class="opt-price"><span>'+price+'</span>'+(p.market?'<s>'+(L(S.svc==='qa'?'ориентир':'рынок')+' ')+money(p.market)+' ₽</s>':'')+'</span></span></label>';
  }).join('');
}
function renderAdds(){
  if(editing!==null)stepEls[2].hidden=isCustom();
  if(isCustom()){$('#addOpts').textContent='Дополнения и сроки обсудим после описания задачи.';return}
  if(S.svc==='qa'){$('#addOpts').textContent='Отчёт включён в стоимость. На следующем шаге укажите, что нужно проверить.';return}
  $('#addOpts').innerHTML=addsFor().map(function(a){
    var pr=a.pct?'+'+a.pct+'%':(a.price?'+'+money(a.price)+' ₽':L(a.label));
    return '<label class="opt"><input type="checkbox" name="add" id="add-'+a.id+'" value="'+a.id+'"'+(S.adds[a.id]?' checked':'')+'>'+
      '<span class="opt-box"><span class="opt-txt"><b>'+L(a.name)+'</b><small>'+L(a.hint)+'</small></span><span class="opt-price"><span>'+pr+'</span></span></span></label>';
  }).join('');
}
function setTotal(txt){$('#billTotal').textContent=txt;$('#miniTotal').textContent=txt}
function tweenTo(v,from){
  var pre=from?L('от')+' ':'';cancelAnimationFrame(tw);
  if(RM||shown===v){shown=v;setTotal(pre+money(v)+' ₽');$('#liveTotal').textContent=L('Итого')+' '+pre+money(v)+' '+L('рублей');return}
  var a=Number.isFinite(shown)?shown:v,t0=null,DUR=520;
  function f(ts){if(t0===null)t0=ts;var q=Math.min(1,(ts-t0)/DUR),e=1-Math.pow(1-q,3);
    setTotal(pre+money(Math.round((a+(v-a)*e)/100)*100)+' ₽');
    if(q<1){tw=requestAnimationFrame(f)}else{shown=v;setTotal(pre+money(v)+' ₽');$('#liveTotal').textContent=L('Итого')+' '+pre+money(v)+' '+L('рублей')}}
  tw=requestAnimationFrame(f);
}
function renderBill(){
  var c=calc(),p=c.p,s=svc();
  if(isCustom()){
    cancelAnimationFrame(tw);shown=NaN;
    const row=document.createElement('div'), label=document.createElement('dt'), price=document.createElement('dd');
    label.textContent=L(s.name)+' · '+L(p.name);price.textContent=L(customPrice);
    row.append(label,price);$('#billRows').replaceChildren(row);
    setTotal(L(customPrice));$('#billDays').textContent='После обсуждения';
    $('#billFree').textContent='Первичное обсуждение';
    $('#billPay').textContent='Согласуем после оценки';
    $('#billHint').textContent='Расскажите о задаче. Сайт не выставляет счёт.';
    $('#liveTotal').textContent='Цена по договорённости';
    return;
  }
  var rows='<div><dt>'+packLabel(p)+'</dt><dd>'+(c.from?L('от')+' ':'')+money(p.price)+' ₽</dd></div>';
  c.list.forEach(function(a){rows+='<div><dt>'+L(a.name)+'</dt><dd>'+(a.price?'+'+money(a.price)+' ₽':L(a.label))+'</dd></div>'});
  if(c.fast)rows+='<div><dt>'+L('Срочно')+'</dt><dd>+30%</dd></div>';
  if(p.market)rows+='<div class="saving"><dt>'+L(S.svc==='qa'?'Экономия к ориентиру':'Экономия к рынку')+'</dt><dd>−'+money(p.market-p.price)+' ₽</dd></div>';
  $('#billRows').innerHTML=rows;
  $('#billDays').textContent=days(c.d);$('#billFree').textContent=s.free;$('#billPay').textContent=payment(c.total).join(' · ');$('#billHint').textContent=s.hint;
  tweenTo(c.total,c.from);
}
function goStep(n,dir){
  if(n<1||n>4)return;var prev=S.step;S.step=n;
  stepEls.forEach(function(el){var on=+el.getAttribute('data-step')===n;el.hidden=!on;el.classList.remove('fwd','back');if(on&&!RM&&prev!==n){void el.offsetWidth;el.classList.add(dir<0?'back':'fwd')}});
  bars.forEach(function(b,i){b.classList.toggle('on',i<n)});
  stepLabel.textContent=L('Шаг')+' '+n+' '+L('из 4 ·')+' '+L(STEP_NAMES[n-1]);
  prevBtn.disabled=n===1;
  nextBtn.innerHTML=L(n===4?(editing?'Сохранить изменения':'Добавить в корзину'):'Далее')+' '+ARROW;
}
prevBtn.addEventListener('click',function(){goStep(isCustom()&&S.step===4?2:S.step-1,-1)});
nextBtn.addEventListener('click',function(){if(S.step<4)goStep(isCustom()&&S.step===2?4:S.step+1,1);else build()});
$('#cfg').addEventListener('change',function(e){
  var t=e.target;
  if(t.name==='svc'){S.svc=t.value;var ps=svc().packs,top=ps.filter(function(p){return p.top})[0]||ps[0];S.pack=top.id;renderPacks();renderAdds();renderBill()}
  else if(t.name==='pack'){S.pack=t.value;S.adds={};clearFormError();renderAdds();renderBill()}
  else if(t.name==='add'){S.adds[t.value]=t.checked;renderBill()}
});
$('#cfg').addEventListener('submit',function(e){e.preventDefault()});
$('#f-msg').addEventListener('input',clearFormError);
function selectPack(value){
  if(typeof value!=='string')return false;
  var v=value.split(':');
  if(v.length!==2||!Object.hasOwn(D,v[0])||!D[v[0]].packs.some(p=>p.id===v[1]))return false;
  if(editing!==null)resetOrder();
  S.adds={};S.svc=v[0];S.pack=v[1];
  var r=document.getElementById('svc-'+v[0]);if(r)r.checked=true;
  clearFormError();renderPacks();renderAdds();renderBill();goStep(isCustom()?4:3,1);
  $('#h-order').focus({preventScroll:true});
  return true;
}
$$('[data-pick]').forEach(function(b){
  b.addEventListener('click',function(){
    if(selectPack(b.getAttribute('data-pick'))&&b.tagName!=='A')$('#zakaz').scrollIntoView({behavior:isCustom()||RM?'instant':'smooth',block:'start'});
  });
});
function val(id){return cleanText(document.getElementById(id).value,LIMITS[id]).trim()}
const cartKey='ehsan-studio.cart.v1';
const LIMITS={'f-name':80,'f-biz':100,'f-link':240,'f-msg':520};
const fields=Object.keys(LIMITS);
function cleanText(value,limit){
  if(typeof value!=='string')return '';
  return Array.from(value).slice(0,limit).map(ch=>ch.length===1&&ch.charCodeAt(0)>=0xD800&&ch.charCodeAt(0)<=0xDFFF?'�':ch).join('');
}
function clearFormError(){$('#f-err').hidden=true;$('#f-msg').removeAttribute('aria-invalid')}
function showFormError(text){$('#f-err').textContent=text;$('#f-err').hidden=false;$('#f-msg').setAttribute('aria-invalid','true');$('#f-msg').focus()}

let editing=null;
function readCart(){
  try{
    const rows=JSON.parse(localStorage.getItem(cartKey)||'[]');
    if(!Array.isArray(rows))return [];
    const used=new Set();
    return rows.filter(row=>{
      if(!row||typeof row.id!=='string'||row.id.length>120||used.has(row.id)||typeof row.svc!=='string'||!Object.hasOwn(D,row.svc)||!D[row.svc].packs.some(p=>p.id===row.pack)||!Number.isSafeInteger(row.qty)||row.qty<1||row.qty>99)return false;
      used.add(row.id);return true;
    }).map(row=>({
      id:row.id,svc:row.svc,pack:row.pack,qty:row.qty,
      adds:Object.fromEntries(addsFor(row).filter(a=>row.adds?.[a.id]===true).map(a=>[a.id,true])),
      fields:Object.fromEntries(fields.map(key=>[key,cleanText(row.fields?.[key],LIMITS[key])]))
    }));
  }catch(e){return []}
}
let cart=readCart();
function persist(){
  try{localStorage.setItem(cartKey,JSON.stringify(cart))}
  catch(e){$('#cartNotice').textContent='Хранилище браузера недоступно. Корзина сохранится только до закрытия страницы.'}
  renderCart();
}
function rub(n){return money(n)+' ₽'}
function breakdown(c){
  const lines=[L(c.p.name)+' — '+(c.total===null?L('цена по договорённости'):rub(c.p.price))];
  c.list.forEach(a=>lines.push(L(a.name)+' — '+(a.price?rub(a.price):L('по согласованию, отдельно'))));
  if(c.fast)lines.push(L('Срочность —')+' '+rub(c.total-c.p.price-c.list.reduce((sum,a)=>sum+(a.price||0),0)));
  return lines;
}
function payment(total){
  const advance=Math.round(total*.2);
  return [L('20% до начала работ —')+' '+rub(advance),L('80% после завершения —')+' '+rub(total-advance)]
}
function renderCart(){
  const list=$('#cartItems');list.replaceChildren();
  let total=0,fixedQty=0,customQty=0;const message=[L('Здравствуйте! Хочу согласовать заказ.')];
  function element(tag,text,parent){const el=document.createElement(tag);el.textContent=text;parent.appendChild(el);return el}
  cart.forEach((row,index)=>{
    const c=calc(row),subtotal=c.total===null?null:c.total*row.qty;
    if(subtotal===null)customQty+=row.qty;else{total+=subtotal;fixedQty+=row.qty;}
    const card=element('article','',list);card.className='cart-item';
    element('h3',L(D[row.svc].name)+' · '+L(c.p.name),card);
    const lines=breakdown(c);
    element('p',lines.join('\n'),card);
    const summary=subtotal===null?L('Количество:')+' '+row.qty+' '+L('· срок после обсуждения'):row.qty+' × '+rub(c.total)+' = '+rub(subtotal);
    element('strong',summary,card);
    message.push('',(index+1)+'. '+L(D[row.svc].name)+' · '+L(c.p.name),...lines,summary);
    const captions=['Имя','Компания','Ссылка','Комментарий'];
    fields.forEach((key,i)=>{if(row.fields[key]){const line=L(captions[i])+': '+row.fields[key];element('div',line,card);message.push(line)}});
    const controls=element('div','',card);controls.className='cart-controls';
    function action(label,fn,disabled=false){const b=element('button',L(label),controls);b.type='button';b.className='btn btn-line btn-sm';b.disabled=disabled;b.onclick=fn;return b}
    action('−',()=>{row.qty--;persist()},row.qty===1).setAttribute('aria-label',L('Уменьшить количество:')+' '+L(c.p.name));
    element('span',row.qty+' '+L('шт.'),controls);
    action('+',()=>{row.qty++;persist()},row.qty===99).setAttribute('aria-label',L('Увеличить количество:')+' '+L(c.p.name));
    action('Изменить',()=>{
      clearFormError();editing=row.id;S.svc=row.svc;S.pack=row.pack;S.adds={...row.adds};
      fields.forEach(key=>document.getElementById(key).value=row.fields[key]||'');
      $('#svc-'+row.svc).checked=true;renderPacks();renderAdds();renderBill();
      setEditing(true);
      location.hash='zakaz';
      $('#h-order').focus();
    });
    action('Удалить',()=>{cart=cart.filter(item=>item.id!==row.id);if(editing===row.id)resetOrder();persist()});
  });
  const count=cart.reduce((sum,row)=>sum+row.qty,0);
  $('#cartCount').textContent=count;$('#cartEmpty').hidden=!!count;$('#cartSummary').hidden=!count;
  const amounts=fixedQty?payment(total):[];
  const label=L(customQty&&fixedQty?'Итого по готовым пакетам':customQty?'Стоимость:':'Расчётная стоимость');
  const display=customQty&&!fixedQty?L('по договорённости'):rub(total);
  const customLine=L(customQty&&fixedQty?'Индивидуальные позиции не входят в сумму и аванс.':customQty?'Цену, сроки и условия оплаты согласуем отдельно.':'');
  $('#cartTotalLabel').textContent=label;$('#cartTotal').textContent=display;
  $('#cartSplit').textContent=[...amounts,customLine].filter(Boolean).join('\n');
  message.push('',label.replace(/:$/,'')+' — '+display,...amounts);
  if(customLine)message.push(customLine);
  const text=message.join('\n');$('#cartText').textContent=text;
  const encoded=encodeURIComponent(text);
  const long=encoded.length>3600;
  $('#cartLinkNote').hidden=!long;
  for(const [selector,url] of [['#cartWA','https://wa.me/79966004550'],['#cartTG','https://t.me/Ehsandin8']]){
    const link=$(selector);link.hidden=long;
    if(long)link.removeAttribute('href');else link.href=url+'?text='+encoded;
  }
}
function setEditing(active){
  $('.cfg-progress').hidden=active;
  stepLabel.hidden=active;
  $('#nextBtn').closest('.cfg-nav').hidden=active;
  $('#editActions').hidden=!active;
  $('#buildBtn').hidden=active;
  $('#cartEditing').hidden=!active;
  $('#cartWA').parentElement.hidden=active;
  $('#h-order').textContent=active?'Редактирование позиции':'Настройки заказа';
  if(active)stepEls.forEach(el=>{el.hidden=isCustom()&&+el.dataset.step===3;el.classList.remove('fwd','back')});
  else goStep(S.step,1);
}
function endEdit(){
  if(editing===null)return;
  editing=null;
  setEditing(false);
}
function resetOrder(){
  endEdit();
  clearFormError();
  S.adds={};
  fields.forEach(key=>document.getElementById(key).value='');
  renderAdds();renderBill();goStep(1,1);
}
function build(){
  const contact=Object.fromEntries(fields.map(key=>[key,val(key)]));
  if(isCustom()&&!contact['f-msg']){
    if(editing===null)goStep(4,1);
    showFormError('Опишите задачу, чтобы согласовать цену и срок.');
    return;
  }
  const existing=cart.find(row=>row.id===editing);
  const row={id:existing?existing.id:crypto.randomUUID(),qty:existing?existing.qty:1,svc:S.svc,pack:S.pack,adds:{...S.adds},fields:contact};
  if(existing)cart[cart.indexOf(existing)]=row;else cart.push(row);
  resetOrder();persist();location.hash='korzina';$('#cartTitle').focus();
}
$('#buildBtn').addEventListener('click',build);
$('#saveEdit').addEventListener('click',build);
$('#cancelEdit').addEventListener('click',()=>{
  resetOrder();
  location.hash='korzina';
  $('#cartTitle').focus();
});
$('#copyCart').onclick=function(){copyText($('#cartText').textContent,this,$('#cartText'))};
$('#shopMore').onclick=resetOrder;
window.addEventListener('storage',e=>{if(e.key===cartKey||e.key===null){cart=readCart();if(editing!==null)resetOrder();renderCart()}});
renderCart();
window.addEventListener('pageshow',e=>{
  if(e.persisted){cart=readCart();if(editing!==null)resetOrder();renderCart();}
});
function copyText(text,btn,sel){
  var old=btn.textContent;
  function ok(){btn.textContent='Скопировано';setTimeout(function(){btn.textContent=old},1600)}
  function bad(){if(sel){var r=document.createRange();r.selectNodeContents(sel);var s=window.getSelection();s.removeAllRanges();s.addRange(r)}btn.textContent='Текст выделен';setTimeout(function(){btn.textContent=old},2200)}
  try{navigator.clipboard.writeText(text).then(ok,bad)}catch(e){bad()}
}
var checked=document.querySelector('input[name=svc]:checked');if(checked&&checked.value!==S.svc){S.svc=checked.value;S.pack=(svc().packs.filter(function(p){return p.top})[0]||svc().packs[0]).id}
var incoming=location.hash==='#zakaz'?new URLSearchParams(location.search).getAll('pick'):[];
if(incoming.length!==1||!selectPack(incoming[0])){
  renderPacks();renderAdds();renderBill();
}

window.addEventListener("ee-studio-locale",()=>{renderPacks();renderAdds();renderBill();renderCart();if(editing===null)goStep(S.step,1);else setEditing(true);moveInk()});
})();
