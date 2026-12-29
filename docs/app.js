import {api,levels,names,local,num,HOUR,short,pts,western,country} from './weather.js?v=2';
import {series,max,min,summary} from './engine.js?v=2';
import {resorts} from './catalog.js?v=2';
import {icon,weather} from './icons.js';
import {read,save,entry,load,fresh} from './store.js?v=2';

const $=q=>document.querySelector(q);
document.querySelectorAll('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon));
const lookup=new Map(resorts.map(r=>[r.id,r]));
const prefs=read('yukimi-prefs')||{};
const url=new URL(location.href);
const valid=(a,x,fallback)=>a.includes(x)?x:fallback;
let current=lookup.get(url.searchParams.get('resort'))||lookup.get(prefs.id)||resorts[0];
let mode=valid([1,7,15],Number(url.searchParams.get('days')),7);
let compare=url.searchParams.has('compare'),compMode=7,day=0,compareDay=0,step=3;
let level=valid([0,1,2],prefs.level,0),ratio=valid([7,10,15],prefs.ratio,7);
let activeCountry='',area='';
const savedList=read('yukimi-manual-comparison');
let selected=Array.isArray(savedList)?[...new Set(savedList.map(k=>lookup.get(k)).filter(Boolean))]:[];
const shown=()=>compare?selected:[current];
const pad=n=>String(n).padStart(2,'0');
const cm=n=>num(n)?n>0&&n<.05?'&lt;0.1':(Math.round((n+1e-9)*10)/10).toFixed(1).replace(/\.0$/,''):'–';
const whole=n=>num(n)?String(Math.round(n)):'–';
const textTemp=n=>num(n)?whole(n)+'°':'–';
const md=s=>Number(s.slice(5,7))+'/'+Number(s.slice(8,10));
const calendar=s=>Number(s.slice(5,7))+' 月 '+Number(s.slice(8,10))+' 日';
const week=s=>'周'+'日一二三四五六'[new Date(s+'T00:00Z').getUTCDay()];
const weekday=(s,r)=>s===local(r).slice(0,10)?'今天':week(s);
const labelTime=(r,ts)=>md(local(r,ts))+' '+local(r,ts).slice(11,16)+' '+short(r);
const btn=(key,value,label,sel)=>`<button data-${key}="${value}" aria-pressed="${sel===value}">${label}</button>`;
const note=r=>r.note?`<span class="advice">${r.note}</span>`:'';
const locationName=r=>['盐湖城','白马山谷','志贺高原','太浩湖','温哥华周边','温哥华岛','卑诗省内陆','卑诗省北部','加州'].includes(r.region)?r.region:r.place.replace('不列颠哥伦比亚省','卑诗省');
const elevation=r=>pts(r)[level][2];
const gridCache=new WeakMap();
function forecast(r){
 const data=entry(r).data;
 if(!data)return null;
 const row=data.raw[level],old=gridCache.get(row);
 if(old&&old.ratio===ratio)return old.s;
 const s=series(row,r,data.ts,ratio);
 gridCache.set(row,{ratio,s});return s;
}
function remember(){
 save('yukimi-prefs',{id:current.id,level,ratio});
 save('yukimi-manual-comparison',selected.map(r=>r.id));
}
function updateAddress(){
 const params=new URLSearchParams();
 if(compare)params.set('compare','');
 else {params.set('resort',current.id);params.set('days',mode)}
 history.replaceState(null,'',location.pathname+'?'+params.toString());
}
const searchTerms={
 '盐湖城':'Salt Lake City SLC Cottonwood','北海道':'Hokkaido','白马山谷':'白馬村 Hakuba Valley',
 '志贺高原':'志賀高原 Shiga Kogen','日本东北':'Tohoku','帕克城':'Park City','奥格登':'Ogden',
 '汤泽及周边':'越后汤泽 Yuzawa','妙高及周边':'Myoko','太浩湖':'太浩湖 塔霍湖 Tahoe Lake Tahoe'
};
const clean=str=>str.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[\s·\-.'’・/（）()]/g,'');
const keywords=new Map(resorts.map(r=>[r,clean([r.name,r.en,r.jp,r.id,r.region,r.group,r.place,r.alias||'',searchTerms[r.region]||'',country(r),r.place==='犹他州'?'Utah Salt Lake 周边':'',country(r)==='加拿大'?'Canada 加拿大':'',country(r)==='美国'?'USA United States':country(r)==='日本'?'Japan 日本':'',r.en.includes('Niseko')?'新雪谷 二世古':'',r.place==='新潟县'?'新泻 Niigata':'',r.region.includes('太浩')||r.region.includes('塔霍')?'太浩湖 塔霍湖 太浩 Tahoe Lake Tahoe':'',r.region.includes('温哥华')?'Vancouver 温哥华':'',r.rockies?'落基山脉 Rockies Rocky Mountains':'',r.coast?'西海岸 美西 West Coast':''].join(' '))]));
const topPicks=['hirafu','happo','okushiga','kiroro','appi','alta','snowbird','brighton','solitude','rusutsu','furano','hakuba47','goryu','nozawa','jp4109'];
const popular=[...new Set([current,...resorts.filter(r=>/Whistler Blackcomb|Cypress Mountain|Grouse Mountain|Mount Seymour|Mt\.? Seymour|^Vail$|Mammoth Mountain|Lake Louise|Palisades Tahoe|Sunshine Village/i.test(r.en)),...topPicks.map(id=>lookup.get(id)).filter(Boolean)])];
function openPicker(preset=''){
 activeCountry=preset?country(resorts.find(r=>r.region===preset)||current):'';area=preset;
 $('#chooseTitle').textContent=compare?'添加雪场':'选择雪场';
 $('#query').value='';renderFilters();list();$('#chooser').showModal();
}
function renderFilters(){
 $('#countries').innerHTML=['','日本','加拿大','美国'].map(c=>btn('country',c,c||'全部',activeCountry)).join('');
 const regions=[...new Set(resorts.filter(r=>!activeCountry||country(r)===activeCountry).map(r=>r.region))];
 $('#area').innerHTML='<option value="">所有地区</option>'+regions.map(k=>`<option ${k===area?'selected':''} value="${k}">${k}</option>`).join('');
}
function list(){
 const q=clean($('#query').value);
 const all=[...new Set([current,...popular,...resorts])].filter(r=>(!activeCountry||country(r)===activeCountry)&&(!area||area===r.region)&&(!q||keywords.get(r).includes(q)));
 if(q)all.sort((a,b)=>rank(a)-rank(b));
 function rank(r){return [r.name,r.en].some(x=>clean(x)===q)?0:[r.name,r.en].some(x=>clean(x).startsWith(q))?1:2}
 $('#choices').innerHTML=`<div class="count">${all.length} 个雪场及滑区</div>`+all.map(r=>{
  const used=compare&&selected.includes(r);
  return `<button data-pick="${r.id}" ${used?'disabled':''}><span>${r.name} ${note(r)}<small>${r.en} · ${locationName(r)}</small></span><span class="resultAction">${used?'已添加':compare?'+ 添加':current===r?icon('check'):r.top+' m'}</span></button>`;
 }).join('')+(!all.length?'<p class="blank">未找到雪场，试试其他名称或地区。</p>':'');
 $('#choices').scrollTop=0;
}
$('#query').addEventListener('input',()=>{list()});
$('#area').addEventListener('change',e=>{area=e.target.value;list()});

function rangeControls(){
 const n=compare?compMode:mode;
 return `<div class="toolbar"><div class="switch" aria-label="预报天数">${[1,7,15].map(i=>btn('mode',i,i===1?'单日':i+' 日',n)).join('')}</div>
  <div class="pick height"><select id="level" aria-label="海拔高度">${levels.map((k,i)=>`<option value="${i}" ${i===level?'selected':''}>${k}${compare?'':' · '+pts(current)[i][2]+' m'}</option>`).join('')}</select>${icon('down')}</div></div>`;
}
function metric(label,value,unit=''){
 return `<div><span>${label}</span><strong>${value}<small>${unit}</small></strong></div>`;
}
function hero(s){
 const r=current,d=s?.days[day],a=s&&mode>1?summary(s.days.slice(0,mode)):null;
 const stats=mode===1?
 metric('全天新雪',cm(d?.snow),'cm')+metric('隔夜新雪',cm(d?.night),'cm')+metric('日间最大阵风',whole(d?.skiGust),'km/h'):
 metric(mode+' 日新雪',cm(a?.total),'cm')+metric('单日最多',cm(a?.peak),'cm')+metric('日间最大阵风',whole(a?.gust),'km/h');
 return `<section class="hero">
  <div class="place">${icon('pin')}${country(r)} · ${locationName(r)} <span>${r.en}</span></div>
  <h1><button class="select ${r.name.length>6?'long':''}" data-choose aria-label="切换雪场，当前${r.name}">${r.name} ${icon('down')}</button>${note(r)}</h1>
  <div class="metrics">${stats}</div>
  <a class="lift" href="${r.lift}" target="_blank" rel="noopener">${icon('lift')}雪场官网</a>
 </section>`;
}
const bar=(n,peak)=>`<span class="snowbar"><b>${cm(n)}</b><i><u style="width:${n>0?Math.max(2,100*n/(peak||1)):0}%"></u></i></span>`;
const gust=n=>`<b class="${num(n)&&Math.round(n)>=40?'hot':''}">${whole(n)}</b>`;
const temp=(a,b)=>`<span class="temps">${textTemp(a)} <em>${textTemp(b)}</em></span>`;
const heading=(title,unit)=>`<span>${title} <small>${unit}</small></span>`;
function schedule(s){
 const days=s.days.slice(0,mode),peak=max(days.map(d=>d.snow));
 return `<div class="panel">
 <div class="line head"><span>日期</span>${heading('新雪','cm')}${heading('隔夜','cm')}${heading('高 / 低','°C')}${heading('阵风','km/h')}<span></span></div>
 ${days.map((d,i)=>`<button class="line daily" data-day="${i}" title="查看 ${md(d.date)} 单日预报">
   <span class="date">${weather(d.sky)}<span>${weekday(d.date,current)}<small>${md(d.date)}</small></span></span>
   ${bar(d.snow,peak)}<span>${cm(d.night)}</span>${temp(d.hi,d.lo)}${gust(d.skiGust)}
   ${icon('down')}</button>`).join('')}
 </div>`;
}
function dayPicker(s){
 const isMulti=compare&&new Set(selected.map(r=>local(r,entry(r).data?.ts).slice(0,10))).size>1;
 const n=compare?compareDay:day;
 const dates=s.days.map((d,i)=>isMulti?'当地第 '+(i+1)+' 天':calendar(d.date)+' · '+weekday(d.date,compare?selected[0]:current));
 return `<div class="daynav"><button aria-label="前一天" data-shift="-1" ${n===0?'disabled':''}>${icon('down')}</button><div class="pick"><select aria-label="选择日期" id="dayChoice">${dates.map((d,i)=>`<option value="${i}" ${i===n?'selected':''}>${d}</option>`).join('')}</select>${icon('down')}</div><button aria-label="后一天" data-shift="1" ${n===14?'disabled':''}>${icon('down')}</button></div>`;
}
function detail(s){
 const d=s.days[day],parts=s.split(day,step),peak=max(parts.map(p=>p.snow));
 return `<section class="panel">
  <div class="sub">${dayPicker(s)}<div class="switch">${btn('step',3,'3 小时',step)}${btn('step',1,'1 小时',step)}</div></div>
  <div class="line hourly head"><span>时段</span>${heading('新雪','cm')}${heading('气温','°C')}${heading('风速','km/h')}${heading('阵风','km/h')}</div>
  ${parts.map(p=>`<div class="line hourly">
    <span class="date">${weather(p.sky)}<span>${pad(p.hour)}–${pad(p.end)}</span></span>${bar(p.snow,peak)}
    <span>${textTemp(p.temp)}</span><span>${whole(p.wind)}</span>${gust(p.gust)}
  </div>`).join('')}
 </section><details class="extra"><summary>各模式全天降雪量</summary>
 <div>${names(western(current)).map((k,i)=>`<div>${k}<b>${num(d.totals[i])?cm(d.totals[i])+' cm':'时次不足'}</b></div>`).join('')}</div></details>`;
}
function hint(n,index){
 if(n===15||n===1&&index>=7)return '<p class="hint">第 8–15 日仅供趋势参考，远期可能只有一套完整预报。</p>';
 if(compare&&n===1)return '<p class="hint">隔夜新雪从前日 16 时算到当日 8 时，阵风取日间 8–16 时最大值。</p>';
 if(compare)return '<p class="hint">各行日期均为雪场当地日期，阵风取日间 8–16 时最大值。</p>';
 if(n===1)return '<p class="hint">气温取时段起点，风速及阵风取时段最大值。</p>';
 return '<p class="hint">隔夜新雪为前日 16 时至当日 8 时的降雪。阵风取 8–16 时最大值。</p>';
}
const emptyError=r=>`<div class="load">${entry(r).error?'预报暂不可用。<button data-retry="'+r.id+'">重试</button>':'正在获取预报…'}</div>`;
function single(){
 const s=forecast(current);
 return hero(s)+rangeControls()+(s?(mode===1?detail(s):schedule(s))+hint(mode,day):emptyError(current));
}
function comparison(){
 const add=`<button class="add" data-choose><span>＋</span>添加雪场</button>`;
 if(!selected.length)return `<section class="empty"><div><h1>雪场对比</h1><p>逐个添加你想比较的雪场。</p>${add}</div></section>`;
 const items=selected.map(r=>{
  const s=forecast(r),a=s&&(compMode===1?s.days[compareDay]:summary(s.days.slice(0,compMode)));
  return {r,s,a,snow:compMode===1?a?.snow:a?.total};
 });
 const peak=max(items.map(t=>t.snow)),example=items.find(t=>t.s)?.s;
 return `<div class="compTitle"><h1>雪场对比</h1>${add}</div>${rangeControls()}
 <section class="panel">${compMode===1&&example?`<div class="sub">${dayPicker(example)}</div>`:''}
 <div class="line comparison head"><span>雪场</span>${heading(compMode===1?'新雪':'累计','cm')}${heading(compMode===1?'隔夜':'单日最多','cm')}${heading('高 / 低','°C')}${heading('阵风','km/h')}<span></span></div>
 ${items.map(({r,a,snow})=>{
  const when=!a?'':compMode===1?md(a.date):md(a.start)+'–'+md(a.end);
  return `<div class="line comparison"><button class="compName" data-resort="${r.id}">${r.name}<small>${when} · ${elevation(r)} m</small>${note(r)}</button>
  ${a?bar(snow,peak)+'<span>'+cm(compMode===1?a.night:a.peak)+'</span>'+temp(a.hi,a.lo)+gust(compMode===1?a.skiGust:a.gust):emptyError(r)}
  <button data-remove="${r.id}" aria-label="移除${r.name}">${icon('close')}</button></div>`;
 }).join('')}</section>${hint(compMode,compareDay)}`;
}
function render(){
 document.querySelectorAll('nav button').forEach(b=>+b.dataset.page===+compare?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
 const active=shown(),latest=active.map(r=>entry(r));
 const loading=latest.some(v=>v.loading);
 const first=active[0],time=first&&entry(first).data?.ts;
 $('#main').innerHTML=compare?comparison():single();
 $('#refresh').hidden=!first;
 $('#refresh').disabled=loading;
 $('#time').textContent=loading?'更新中':compare?'更新预报':time?labelTime(first,time):'重新获取';
 $('#tz').textContent=compare?'按各雪场当地时间显示':time?labelTime(first,time)+' 获取':'雪场当地时间';
 const warnings=[];
 for(const r of active){
  const {data,error,origin}=entry(r);
  if(data&&(error||!fresh(r,data,6*HOUR)))warnings.push(r.name+' 显示 '+local(r,data.ts).replace('T',' ')+' '+short(r)+' 的预报快照。');
 }
 if(active.length&&ratio!==7)warnings.push('按 '+ratio+'∶1 雪水比试算。');
 $('#notice').hidden=!warnings.length;
 $('#notice').innerHTML=warnings.join(' ')+' <button data-dialog="method">查看说明</button>';
 $('#ratios').innerHTML=[7,10,15].map(i=>btn('ratio',i,i+'∶1'+(i===7?' 默认':''),ratio)).join('');
 $('#raw').hidden=!first;
 if(first)$('#raw').href=api([first]);
 $('#raw').textContent=first?'查看'+first.name+'的原始预报':'';
 $('#origin').textContent=active.map(r=>{const v=entry(r);return v.data?r.name+' · '+labelTime(r,v.data.ts)+' '+v.origin:''}).filter(Boolean).join(' / ');
 document.title=compare?'雪场对比 · 雪见 YUKIMI':current.name+' · 雪见 YUKIMI';
}
function onData(r){
 if(shown().includes(r))render();
}
function request(force=false){
 shown().forEach(r=>load(r,onData,force));
 render();
}
function showResort(r){
 current=r;compare=false;day=0;
}
function changeDay(i){
 if(compare)compareDay=i;
 else{day=i;mode=1}
}
document.addEventListener('change',e=>{
 if(e.target.id==='level'){level=+e.target.value;remember();render()}
 if(e.target.id==='dayChoice'){changeDay(+e.target.value);render()}
});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;
 const d=b.dataset;
 if('dialog' in d){$('#method').showModal();return}
 if('close' in d){b.closest('dialog').close();return}
 if('choose' in d){openPicker();return}
 if('country' in d){activeCountry=d.country;area='';$('#query').value='';renderFilters();list();return}
 if('retry' in d){load(lookup.get(d.retry),onData,true);render();return}
 if(b.id==='refresh'){request(true);return}
 let top=false,fetchNew=false;
 if('page' in d){compare=!!+d.page;top=fetchNew=true}
 if('pick' in d){
  const r=lookup.get(d.pick);
  if(compare){if(!selected.includes(r))selected.push(r)}
  else{showResort(r);top=true}
  $('#chooser').close();fetchNew=true;
 }
 if('remove' in d){selected=selected.filter(r=>r.id!==d.remove);if(!selected.length){compareDay=0;compMode=7}}
 if('resort' in d){showResort(lookup.get(d.resort));mode=compMode;day=mode===1?compareDay:0;top=fetchNew=true}
 if('mode' in d){if(compare)compMode=+d.mode;else mode=+d.mode}
 if('day' in d){changeDay(+d.day);top=true}
 if('shift' in d)changeDay(Math.max(0,Math.min(14,(compare?compareDay:day)+Number(d.shift))));
 if('step' in d)step=+d.step;
 if('ratio' in d)ratio=+d.ratio;
 remember();updateAddress();
 if(fetchNew)request();else render();
 if(top)window.scrollTo({top:0,behavior:'instant'});
 if(e.detail===0&&!top){const k=Object.keys(d)[0];document.querySelector('[data-'+k+'="'+d[k]+'"]')?.focus({preventScroll:true})}
});
for(const dlg of document.querySelectorAll('dialog'))dlg.addEventListener('click',e=>{
 const a=dlg.getBoundingClientRect();if(e.target===dlg&&(e.clientX<a.left||e.clientX>a.right||e.clientY<a.top||e.clientY>a.bottom))dlg.close();
});
request();
function check(){if(!document.hidden&&shown().some(r=>!fresh(r,entry(r).data)))request()}
setInterval(check,10*60*1000);
document.addEventListener('visibilitychange',check);
