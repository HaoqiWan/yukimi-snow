import {api,levels,names,validate,local,num,HOUR,us,short,pts} from './weather.js';
import {series,max,min} from './engine.js';
import {resorts} from './catalog.js';
import {icon,weather} from './icons.js';
const $=q=>document.querySelector(q);
document.querySelectorAll('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon));
const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const preferences=read('yukimi-prefs');
const index=id=>resorts.findIndex(r=>r.id===id);
const byRegion=k=>resorts.map((r,i)=>r.region===k?i:-1).filter(i=>i!==-1);
const presets={
 '盐湖城':['alta','snowbird','brighton','solitude'],
 '白马山谷':['happo','goryu','hakuba47','tsugaike'],
 '志贺高原':['okushiga','yakebitai','ichinose-family','yokoteyama'],
 '北海道':['hirafu','kiroro','rusutsu','furano'],
 '日本东北':['appi','zao','geto','hakkoda'],
 '汤泽及周边':['jp4109','jp7585','jp5971','jp10061'],
 '妙高及周边':['jp12003','jp8815','jp3651','jp7672'],
 '长野其他':['nozawa','madarao','karuizawa','ryuoo']
};
const groups=[...new Set([...Object.keys(presets),...resorts.map(r=>r.region)])];
const queryParams=new URLSearchParams(location.search);
let page=0,resort=Math.max(0,index(queryParams.get('resort')||preferences?.id)),level=0,day=0,step=3,ratio=7;
if([0,1,2].includes(preferences?.level))level=preferences.level;
if([7,10,15].includes(preferences?.ratio))ratio=preferences.ratio;
let snap,busy=false,error=false,source='',serial=0,filter='',replaceSlot=-1;
let panel=[],combo='';
const memo=new Map(),key=r=>'yukimi-data4-'+r.id;
const current=()=>resorts[resort];
const here=ts=>local(current(),ts);
const visible=()=>page?panel:[resort];
function setCombo(region,first){
 const picked=presets[region]?.map(index)||byRegion(region);
 panel=[...new Set([first,...picked,...byRegion(region)].filter(i=>Number.isInteger(i)&&i>=0))].slice(0,4);
 combo=region;
}
if(queryParams.get('compare')){
 const region={slc:'盐湖城',hakuba:'白马山谷',shiga:'志贺高原',hokkaido:'北海道'}[queryParams.get('compare')];
 if(Object.hasOwn(presets,region)){page=1;setCombo(region);resort=panel[0]}
}
if(!panel.length)setCombo(current().region,resort);
const grid=(i=resort)=>series(snap.data.get(i).raw[level],resorts[i],snap.ts,ratio);
const place=r=>r.region==='盐湖城'?'美国 · 盐湖城':us(r)?'美国 · '+r.group:['白马山谷','志贺高原'].includes(r.region)?r.region:r.place;
const note=r=>r.note?`<span class="advice">${r.note}</span>`:'';
const lift=r=>`<a class="lift" href="${r.lift}" target="_blank" rel="noopener">${icon('lift')}雪场官网</a>`;
const altitude=(i=resort)=>pts(resorts[i])[level][2]+' m';
const alias=r=>({'盐湖城':'盐湖城 Salt Lake City SLC Cottonwood','北海道':'Hokkaido','白马山谷':'白馬村 Hakuba Valley','志贺高原':'志賀高原 Shiga Kogen','日本东北':'Tohoku','帕克城':'Park City','奥格登':'Ogden','汤泽及周边':'越后汤泽 Yuzawa','妙高及周边':'Myoko'}[r.region]||'');
const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/[\s·\-.'’・]/g,'');
const keywords=resorts.map(r=>normalize([r.name,r.en,r.jp,r.id,r.region,r.group,r.place,alias(r),us(r)?'美国 Utah USA 犹他':'日本 Japan',r.en.includes('Niseko')?'新雪谷 二世古':'',r.place==='新潟县'?'新泻 Niigata':''].join(' ')));
function quick(){
 const primary=['盐湖城','白马山谷','志贺高原','北海道','日本东北','汤泽及周边','妙高及周边','帕克城'];
 const scope=page?combo:current().region;
 if(!primary.includes(scope)&&scope)primary.unshift(scope);
 $('#quick').innerHTML=`<button class="browse" data-area="all">${searchIcon}全部雪场 <b>${resorts.length}</b></button><div class="rail">${primary.map(k=>btn('area',k,k,scope)).join('')}</div>`;
}
const searchIcon='<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10.5" cy="10.5" r="7.2"/><path d="M16 16l5 5"/></svg>';
function choose(region='',slot=-1){
 filter=region;replaceSlot=slot;$('#query').value='';
 $('#chooseTitle').textContent=slot>=0?'替换对比雪场':'选择雪场';
 listing();$('#chooser').showModal();$('#choices').scrollTop=0;
}
function listing(){
 const q=normalize($('#query').value);
 const available=resorts.map((r,i)=>i).filter(i=>replaceSlot<0||us(resorts[i])===us(current()));
 const inGroup=(r,k)=>!k||r.region===k||k==='us'&&us(r)||k==='jp'&&!us(r);
 const matches=available.filter(i=>q?keywords[i].includes(q):inGroup(resorts[i],filter));
 const regions=['',...(replaceSlot<0?['jp','us']:[]),...groups.filter(k=>available.some(i=>resorts[i].region===k))];
 $('#groups').innerHTML=regions.map(k=>btn('group',k,({us:'美国 · 犹他',jp:'日本','':'全部'})[k]||k,filter)).join('');
 const preferred=filter&&presets[filter]?presets[filter].map(index):[0,1,2,...presets['盐湖城'].map(index),...presets['白马山谷'].map(index),...presets['志贺高原'].map(index)];
 const ordered=[...new Set([...preferred.filter(i=>matches.includes(i)),...matches])];
 $('#choices').innerHTML=`<div class="resultcount">${matches.length} 个雪场及滑区${replaceSlot>=0?' · 同一时区对比':''}</div>`+ordered.map(i=>{
  const r=resorts[i],active=(replaceSlot<0?resort:panel[replaceSlot])===i;
  const used=replaceSlot>=0&&panel.includes(i)&&!active;
  return `<button data-pick="${i}" ${used?'disabled':''}><span>${r.name} ${note(r)}<small>${place(r)} · ${r.en}</small></span><span class="h">${used?'已选':active?icon('check'):r.top+' m'}</span></button>`;
 }).join('')+(!matches.length?'<div class="noresults">未找到雪场，试试英文名或地区名。</div>':'');
 $('#choices').scrollTop=0;
}
$('#query').addEventListener('input',()=>{filter='';listing()});

const pad=n=>String(n).padStart(2,'0');
const cm=n=>num(n)?n>0&&n<.05?'&lt;0.1':(Math.round((n+1e-9)*10)/10).toFixed(1).replace(/\.0$/,''):'–';
const whole=n=>num(n)?String(Math.round(n)):'–';
const temp=n=>num(n)?whole(n)+'°':'–';
const warn=n=>num(n)&&Math.round(n)>=40?'hot':'';
const md=s=>Number(s.slice(5,7))+'/'+Number(s.slice(8,10));
const week=s=>'周'+'日一二三四五六'[new Date(s+'T00:00Z').getUTCDay()];
const wlabel=s=>s===here().slice(0,10)?'今天':week(s);
const stamp=ts=>md(here(ts))+' '+here(ts).slice(11,16);
const btn=(key,i,label,sel)=>`<button data-${key}="${i}" aria-pressed="${i===sel}">${label}</button>`;
function elevation(link=true){
 return `<div class="seg levels" role="group" aria-label="预报海拔">${levels.map((l,i)=>btn('level',i,l+(link?` <span>${pts(resorts[resort])[i][2]} m</span>`:''),level)).join('')}</div>`;
}
function metric(name,value,unit){
 return `<div><span>${name}</span><strong>${value}<small>${unit}</small></strong></div>`;
}
function hero(s){
 const r=resorts[resort],h=s.now,first=s.period(h,h+24);
 const dated=Date.now()-snap.ts>6*HOUR||here(snap.ts).slice(0,10)!==here().slice(0,10);
 return `<section class="hero">
  <div class="place">${icon('pin')}${place(r)} <em></em><span>${r.en}</span></div>
  <h1><button class="select ${r.name.length>=6?'long':''}" data-dialog="chooser" aria-label="切换雪场，当前${r.name}">${r.name} ${icon('down')}</button><span>${levels[level]} · ${altitude()}</span>${note(r)}</h1>
  <div class="metrics">
   ${metric((dated?'':'未来 ')+'24h 新雪',cm(first.snow),'cm')}
   ${metric((dated?'':'未来 ')+'72h 新雪',cm(s.period(h,h+72).snow),'cm')}
   ${metric('24h 最大阵风',whole(first.gust),'km/h')}
  </div>${lift(r)}
 </section>`;
}
const label=(k,t,unit)=>`<div class="rlabel">${icon(k)}<div>${t}<small>${unit}</small></div></div>`;
const bar=(d,top)=>`<span class="bar"><b>${cm(d.snow)}</b><i style="--height:${d.snow>0?Math.max(4,100*d.snow/top):0}%"></i></span>`;
function weekly(s){
 const top=max(s.days.map(d=>d.snow))||1;
 return `<section>
 <div class="sectiontitle"><h2>七日预报</h2>${elevation()}</div>
 <div class="panel chart">
 <div class="axis">${label('time','日期',short(current()))}${label('snow','全天新雪','cm')}${label('moon','隔夜新雪','cm')}${label('temp','最高 / 最低','°C')}${label('wind','日间风速','km/h')}${label('gust','日间阵风','km/h')}</div>
 ${s.days.map((d,i)=>`<button class="column" data-day="${i}" aria-pressed="${day===i}" aria-label="${d.date} 新雪 ${cm(d.snow)} 厘米，查看分时预报">
   <span class="date"><b>${wlabel(d.date)}</b><small>${md(d.date)}</small>${weather(d.sky)}</span>
   ${bar(d,top)}
   <span class="night">${cm(d.night)}</span>
   <span class="temps"><b>${temp(d.hi)}</b><small>${temp(d.lo)}</small></span>
   <span>${whole(d.skiWind)}</span>
   <span class="gust ${warn(d.skiGust)}">${whole(d.skiGust)}</span>
 </button>`).join('')}
 </div>
 <div class="hint"><span>隔夜新雪 · 前日 16 时至当日 8 时</span><span>日间 8–16 时 · <b>橙色</b>为阵风 ≥ 40 km/h</span></div>
 </section>`;
}
function hours(s){
 const d=s.days[day],parts=s.split(day,step);
 const fields=[['时段',p=>pad(p.hour)+'–'+pad(p.end)],['天气',p=>weather(p.sky)],['新雪 <small>cm</small>',p=>cm(p.snow)],['气温 <small>°C</small>',p=>temp(p.temp)],['风速 <small>km/h</small>',p=>whole(p.wind)],['阵风 <small>km/h</small>',p=>`<span class="${warn(p.gust)}">${whole(p.gust)}</span>`]];
 return `<div class="panel hourly">
  <div class="paneltitle"><h2>分时预报 <small>${md(d.date)} ${week(d.date)}</small></h2><div class="seg">${btn('step',3,'3 小时',step)}${btn('step',1,'1 小时',step)}</div></div>
  <div class="scroll"><table><tbody>${fields.map(([title,f])=>`<tr><th scope="row">${title}</th>${parts.map(p=>`<td>${f(p)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
  <p>气温取时段起点，风速和阵风取时段峰值。</p>
 </div>`;
}
function models(d){
 const top=max(d.totals)||1;
 return `<div class="panel models"><div class="paneltitle"><h2>各模式新雪 <small>${md(d.date)}</small></h2>${btn('dialog','method',icon('info')+'雪水比 '+ratio+'∶1','')}</div>
 <div class="range">${d.totals.filter(num).length>1?cm(min(d.totals))+' – '+cm(max(d.totals)):cm(d.snow)} <small>cm</small></div>
 ${names(us(current())).map((name,i)=>`<div class="mrow"><div>${name}<strong>${cm(d.totals[i])} cm</strong></div><div class="track"><i style="width:${(d.totals[i]||0)/top*100}%"></i></div></div>`).join('')}</div>`;
}
function compare(){
 const locations=panel.map(i=>resorts[i]),all=panel.map(i=>grid(i)),ds=all[0].days;
 const top=max(all.flatMap(s=>s.days.map(d=>d.snow)))||1;
 return `<div class="sectiontitle comparetitle"><h1>雪场对比 <small>${short(current())}</small></h1>${elevation(false)}</div>
 <div class="daypicker">${ds.map((d,i)=>btn('day',i,`<b>${wlabel(d.date)}</b><small>${md(d.date)}</small>`,day)).join('')}</div>
 <div class="comparisons n${panel.length}">${locations.map((r,i)=>{
   const d=all[i].days[day];
   return `<section class="panel resort"><div class="resorttitle"><div><h2><button data-swap="${i}" title="更换对比雪场">${r.name} ${icon('down')}</button></h2><small>${us(r)?r.en:place(r)} · ${levels[level]} ${altitude(panel[i])}</small>${note(r)}</div>${weather(d.sky)}</div>
   <div class="duo">${metric('隔夜新雪',cm(d.night),'cm')}${metric('全天新雪',cm(d.snow),'cm')}</div>
   <dl><dt>模式范围</dt><dd>${cm(min(d.totals))} – ${cm(max(d.totals))} cm</dd>
    <dt>最高 / 最低</dt><dd>${temp(d.hi)} / ${temp(d.lo)}</dd>
    <dt>日间最大风速</dt><dd>${whole(d.skiWind)} km/h</dd>
    <dt>日间最大阵风</dt><dd class="${warn(d.skiGust)}">${whole(d.skiGust)} km/h</dd></dl>
    <div class="rfoot"><button data-resort="${panel[i]}">查看预报</button>${lift(r)}</div></section>`;
 }).join('')}</div>
 <div class="hint"><span>隔夜新雪 · 前日 16 时至当日 8 时</span><span>日间 8–16 时 · <b>橙色</b>为阵风 ≥ 40 km/h</span></div>
 <div class="panel multi"><div class="paneltitle"><h2>七日新雪对比 <small>cm</small></h2></div>
 <div class="multichart">${ds.map((d,i)=>`<button data-day="${i}" aria-pressed="${i===day}"><span>${all.map(s=>`<i style="height:${(s.days[i].snow||0)/top*100}%" title="${cm(s.days[i].snow)} cm"></i>`).join('')}</span>${md(d.date)}</button>`).join('')}</div>
 <div class="legend">${locations.map((r,i)=>`<span>${r.name} <b>${cm(all[i].days[day].snow)}</b></span>`).join('')}</div></div>`;
}
function status(){
 $('#refresh').disabled=busy;
 $('#time').textContent=busy?'更新中':snap?stamp(snap.ts)+' '+short(current()):'重新获取';
 const old=snap&&(Date.now()-snap.ts>6*HOUR||here(snap.ts).slice(0,10)!==here().slice(0,10));
 const messages=[];
 if(old||error&&snap)messages.push((error?'刷新失败，':'')+'当前显示 '+here(snap.ts).replace('T',' ')+' '+short(current())+' 的预报快照。');
 if(source==='file'&&busy&&!old)messages.push('正在更新，暂时显示内置预报快照。');
 if(ratio!==7)messages.push('已按 '+ratio+'∶1 雪水比试算。');
 $('#notice').hidden=!messages.length;
 $('#notice').innerHTML=messages.join(' ')+(messages.length?` <button data-dialog="method">查看说明</button>`:'');
}
function render(){
 document.querySelectorAll('nav button').forEach((b,i)=>i===page?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
 const region=us(current())?'犹他州山地时间 MT':'日本时间 JST';
 $('#tz').textContent=region+(snap?' · '+stamp(snap.ts)+' 获取':'');
 $('#raw').href=api(visible().map(i=>resorts[i]));
 if(snap){
  if(page)$('#main').innerHTML=compare();
  else{
   const s=grid();
   $('#main').innerHTML=hero(s)+weekly(s)+`<div class="details" id="details">${hours(s)}${models(s.days[day])}</div>`;
  }
  $('#origin').textContent='获取时间（'+region+'） '+here(snap.ts).replace('T',' ')+' · '+({file:'内置预报快照',cache:'本机缓存',live:'在线更新'}[source]);
 }else{
  $('#main').innerHTML=error?'<div class="loading">暂时无法获取预报。<button data-retry>重新获取</button></div>':'<div class="loading">正在获取 '+(page?'对比雪场':current().name)+' 预报…</div>';
  $('#origin').textContent='';
 }
 $('#ratios').innerHTML=[7,10,15].map(i=>btn('ratio',i,i+'∶1'+(i===7?' 默认':''),ratio)).join('');
 status();
}
async function get(url,timeout,compressed=false){
 const ctrl=new AbortController(),limit=setTimeout(()=>ctrl.abort(),timeout);
 try{
   const response=await fetch(url,{signal:ctrl.signal,credentials:'omit',cache:'no-store'});
   if(!response.ok)throw Error('HTTP '+response.status);
   if(compressed){
     const stream=response.body.pipeThrough(new DecompressionStream('gzip'));
     return await new Response(stream).json();
   }
   return await response.json();
 }finally{clearTimeout(limit)}
}
const stale=t=>!t||Date.now()-t>HOUR/2||here().slice(0,10)!==here(t).slice(0,10);
const cached=i=>{
 const r=resorts[i],v=memo.get(i)||read(key(r));
 try{if(v&&v.ts<=Date.now())return validate(r,v.raw,v.ts)}catch{}
 return null;
};
function consistent(map){
 const items=[...map.values()];
 return items.every(v=>v&&here(v.ts).slice(0,10)===here(items[0].ts).slice(0,10));
}
const seedGroups=[...new Set(resorts.map(r=>r.region))];
async function fallbackData(list){
 const pending=new Map();
 return Promise.all(list.map(async r=>{
   const n=seedGroups.indexOf(r.region);
   if(!pending.has(n))pending.set(n,get('./seed/region-'+n+'.bin',9000,true));
   return (await pending.get(n))[r.id];
 }));
}
async function loadData(force=false){
 const ticket=++serial,slots=visible(),list=slots.map(i=>resorts[i]);
 busy=true;error=false;
 if(!force)snap=null;
 quick();
 const map=new Map(slots.map(i=>[i,cached(i)]));
 if(consistent(map)){
   snap={ts:min([...map.values()].map(v=>v.ts)),data:map};source='cache';
   if(!force&&!stale(snap.ts)){busy=false;render();return}
 }
 render();
 const fallback=snap?Promise.resolve():fallbackData(list).then(vs=>{
   if(ticket!==serial||snap)return;
   const data=new Map(vs.map((v,i)=>[slots[i],validate(list[i],v.raw,v.ts)]));
   if(!consistent(data))return;
   const backup={ts:min(vs.map(v=>v.ts)),data};
   if(stale(backup.ts))return backup;
   snap=backup;source='file';render();
 }).catch(()=>{});
 try{
   const raw=await get(api(list),25000),ts=Date.now();
   if(ticket!==serial)return;
   const data=new Map(list.map((r,j)=>[slots[j],validate(r,raw.slice(j*3,j*3+3),ts)]));
   for(const [i,v] of data){memo.set(i,v);save(key(resorts[i]),v)}
   snap={ts,data};source='live';
 }catch{
   const backup=await fallback;
   if(ticket!==serial)return;
   if(!snap&&backup){snap=backup;source='file'}
   error=true;
 }
 if(ticket===serial){busy=false;render()}
}
function switchResort(i){
 resort=i;page=0;
 if(!panel.includes(i))setCombo(current().region,i);
}
function remember(){
 save('yukimi-prefs',{id:current().id,level,ratio});
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b||b.disabled)return;
 const d=b.dataset;
 if('dialog' in d){if(d.dialog==='chooser')choose();else $('#method').showModal();return}
 if('close' in d){b.closest('dialog').close();return}
 if(b.id==='refresh'||'retry' in d){loadData(true);return}
 if('group' in d){filter=d.group;$('#query').value='';listing();return}
 let change=false;
 if('area' in d){
   if(d.area==='all'||!page){choose(d.area==='all'?'':d.area);return}
   setCombo(d.area);resort=panel[0];change=true;
 }
 if('swap' in d){choose('',+d.swap);return}
 if('pick' in d){
  const i=+d.pick;
  $('#chooser').close();
  if(replaceSlot>=0){
    panel[replaceSlot]=i;resort=panel[0];combo=panel.every(p=>resorts[p].region===current().region)?current().region:'';
  }else if(page){setCombo(resorts[i].region,i);resort=i}
  else switchResort(i);
  change=true;
 }
 if('page' in d){page=+d.page;change=true}
 if('resort' in d){switchResort(+d.resort);change=true}
 if('level' in d)level=+d.level;
 if('day' in d)day=+d.day;
 if('step' in d)step=+d.step;
 if('ratio' in d)ratio=+d.ratio;
 remember();
 if(change){window.scrollTo({top:0,behavior:'instant'});loadData();return}
 render();
 if('day' in d&&!page)$('#details')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'nearest'});
 if(e.detail===0){
  const k=Object.keys(d)[0];document.querySelector('[data-'+k+'="'+d[k]+'"]')?.focus({preventScroll:true});
 }
});
for (const dlg of document.querySelectorAll('dialog')) dlg.addEventListener('click',e=>{
 const a=dlg.getBoundingClientRect();if(e.target===dlg&&(e.clientX<a.left||e.clientX>a.right||e.clientY<a.top||e.clientY>a.bottom))dlg.close();
});
loadData();
function check(){if(!busy&&!document.hidden&&stale(snap?.ts))loadData(true)}
setInterval(check,10*60*1000);
document.addEventListener('visibilitychange',check);
