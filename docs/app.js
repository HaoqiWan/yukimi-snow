import {api,levels,names,local,num,HOUR,short,pts,western,country} from './weather.js?v=2';
import {series,max,min} from './engine.js?v=2';
import {dailyTimeline,hourlyTimeline,snowPercent} from './timeline.js?v=3';
import {resorts} from './catalog.js?v=2';
import {icon,weather} from './icons.js?v=3';
import {read,save,entry,load,fresh} from './store.js?v=2';

const $=q=>document.querySelector(q);
document.querySelectorAll('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon));
const lookup=new Map(resorts.map(r=>[r.id,r]));
const prefs=read('yukimi-prefs')||{};
const params=new URLSearchParams(location.search);
const valid=(a,x,fallback)=>a.includes(x)?x:fallback;
const resolveList=ids=>[...new Set(Array.isArray(ids)?ids.map(k=>lookup.get(k)).filter(Boolean):[])];
const saved=resolveList(read('yukimi-manual-comparison'));
const linked=resolveList((params.get('compare')||'').split(','));
const direct=lookup.get(params.get('resort'));
let current=direct||lookup.get(prefs.id)||resorts[0];
let selected=linked.length?linked:direct?[direct]:saved.length?saved:[current];
let focus=selected.length>1&&selected.includes(direct)?direct:null;
current=focus||selected[0];
let mode=valid([1,7,15],Number(params.get('days')),7);
let listMode=valid([1,7,15],Number(params.get('from')),mode);
let step=params.get('step')==='1'?1:3;
let date=params.get('date'),listDate=date;
let metric=valid(['snow','night','gust'],params.get('metric'),'snow');
let level=valid([0,1,2],prefs.level,0),ratio=valid([7,10,15],prefs.ratio,7);
let activeCountry='',area='',replacing=false;
const multi=()=>!focus&&selected.length>1;
const shown=()=>multi()?selected:[current];
const pad=n=>String(n).padStart(2,'0');
const cm=n=>num(n)?n>0&&n<.05?'&lt;0.1':(Math.round((n+1e-9)*10)/10).toFixed(1).replace(/\.0$/,''):'–';
const whole=n=>num(n)?String(Math.round(n)):'–';
const textTemp=n=>num(n)?whole(n)+'°':'–';
const md=s=>Number(s.slice(5,7))+'/'+Number(s.slice(8,10));
const week=s=>'周'+'日一二三四五六'[new Date(s+'T00:00Z').getUTCDay()];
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
 gridCache.set(row,{ratio,s});
 return s;
}
function remember(changed=false){
 save('yukimi-prefs',{id:current.id,level,ratio});
 // Reading a shared forecast must not overwrite the visitor's own list.
 if(changed)save('yukimi-manual-comparison',selected.map(r=>r.id));
}
function updateAddress(push=false){
 const query=new URLSearchParams();
 if(selected.length>1)query.set('compare',selected.map(r=>r.id).join(','));
 if(!multi())query.set('resort',current.id);
 query.set('days',mode);
 if(focus)query.set('from',listMode);
 if(selected.length>1&&metric!=='snow')query.set('metric',metric);
 if(mode===1&&date)query.set('date',date);
 if(mode===1&&step===1)query.set('step',1);
 const state={ids:selected.map(r=>r.id),focus:focus?.id,mode,listMode,step,metric,date,listDate,
  parent:push||!!(focus&&history.state?.parent),left:$('.scroll')?.scrollLeft||0,row:$('.scroll')?.scrollTop||0,top:window.scrollY};
 const address=location.pathname+'?'+query.toString().replaceAll('%2C',',');
 if(push)history.pushState(state,'',address);
 else history.replaceState(state,'',address);
}

// A drill-down is a browser history entry. Returning restores the visible days.
window.addEventListener('popstate',({state})=>{
 if(!state?.ids)return;
 selected=resolveList(state.ids);
 focus=lookup.get(state.focus)||null;
 current=focus||selected[0];
 ({mode,listMode,step,metric,date,listDate}=state);
 request(false,true);
 $('.scroll')?.scrollTo(state.left,state.row);
 window.scrollTo(0,state.top);
});

const searchTerms={
 '盐湖城':'Salt Lake City SLC Cottonwood','北海道':'Hokkaido','白马山谷':'白馬村 Hakuba Valley',
 '志贺高原':'志賀高原 Shiga Kogen','日本东北':'Tohoku','帕克城':'Park City','奥格登':'Ogden',
 '汤泽及周边':'越后汤泽 Yuzawa','妙高及周边':'Myoko','太浩湖':'太浩湖 塔霍湖 Tahoe Lake Tahoe'
};
const clean=str=>str.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[\s·\-.'’・/（）()]/g,'');
const keywords=new Map(resorts.map(r=>[r,clean([r.name,r.en,r.jp,r.id,r.region,r.group,r.place,r.alias||'',searchTerms[r.region]||'',country(r),r.place==='犹他州'?'Utah Salt Lake 周边':'',country(r)==='加拿大'?'Canada 加拿大':'',country(r)==='美国'?'USA United States':country(r)==='日本'?'Japan 日本':'',r.en.includes('Niseko')?'新雪谷 二世古':'',r.place==='新潟县'?'新泻 Niigata':'',r.region.includes('太浩')||r.region.includes('塔霍')?'太浩湖 塔霍湖 太浩 Tahoe Lake Tahoe':'',r.region.includes('温哥华')?'Vancouver 温哥华':'',r.rockies?'落基山脉 Rockies Rocky Mountains':'',r.coast?'西海岸 美西 West Coast':''].join(' '))]));
const topPicks=['hirafu','happo','okushiga','kiroro','appi','alta','snowbird','brighton','solitude','rusutsu','furano','hakuba47','goryu','nozawa','jp4109'];
const popular=[...new Set([current,...resorts.filter(r=>/Whistler Blackcomb|Cypress Mountain|Grouse Mountain|Mount Seymour|Mt\.? Seymour|^Vail$|Mammoth Mountain|Lake Louise|Palisades Tahoe|Sunshine Village/i.test(r.en)),...topPicks.map(id=>lookup.get(id)).filter(Boolean)])];
function openPicker(replace=false,preset=''){
 replacing=replace;
 activeCountry=preset?country(resorts.find(r=>r.region===preset)||current):'';area=preset;
 $('#chooseTitle').textContent=replace?'切换雪场':'添加雪场';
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
  const used=selected.includes(r);
  return `<button data-pick="${r.id}" ${used?'disabled':''}><span>${r.name} ${note(r)}<small>${r.en} · ${locationName(r)}</small></span><span class="resultAction">${used?'已添加':replacing?'切换':icon('plus')}</span></button>`;
 }).join('')+(!all.length?'<p class="blank">未找到雪场，试试其他名称或地区。</p>':'');
 $('#choices').scrollTop=0;
}
$('#query').addEventListener('input',()=>{list()});
$('#area').addEventListener('change',e=>{area=e.target.value;list()});


const metrics={
 snow:{name:'新雪',unit:'cm',symbol:'snow'},
 night:{name:'隔夜',unit:'cm',symbol:'moon'},
 gust:{name:'阵风',unit:'km/h',symbol:'gust'}
};
const field=()=>multi()&&!(mode===1&&metric==='night')?metric:'snow';
const valueOf=(p,k)=>k==='gust'&&mode>1?p?.skiGust:p?.[k];
const metricName=k=>`${icon(metrics[k].symbol)}${metrics[k].name}`;
const switcher=(label,items)=>`<div class="switch" role="group" aria-label="${label}">${items.join('')}</div>`;
const selectBox=(id,label,options)=>`<div class="pick"><select id="${id}" aria-label="${label}">${options}</select>${icon('down')}</div>`;
function hero(){
 const r=current;
 const back=focus?`<button class="back" data-list>${icon('back')}全部雪场 · ${selected.length}</button>`:'';
 const title=multi()?`我的雪场 <small>${selected.length}</small>`:
  `<button data-switch title="切换雪场" aria-label="切换雪场，当前${r.name}">${r.name} ${icon('down')}</button>${note(r)}`;
 const subtitle=multi()?`<div class="metrics" role="group" aria-label="对比指标">
  ${Object.keys(metrics).filter(k=>k!=='night'||mode!==1).map(k=>btn('metric',k,metricName(k)+'<small>'+metrics[k].unit+'</small>',field())).join('')}</div>`:
  `<div class="subtitle"><span>${icon('pin')}${country(r)} · ${locationName(r)}</span><span class="english">${r.en}</span></div>`;
 return `<div class="hero">${back}
  <h1 class="${!multi()&&r.name.length>7?'long':''}">${title}</h1>${subtitle}
  ${multi()?'':`<a class="official" href="${r.lift}" target="_blank" rel="noopener">${icon('lift')}雪场官网${icon('external')}</a>`}
 </div>`;
}
function controls(){
 const key=field();
 const legend=multi()&&key!=='gust'?`<span class="legend ${key}" hidden>${mode===1?'时段最多':'当日最多'}</span>`:'';
 const periods=[1,7,15].map(n=>btn('mode',n,n===1?'单日':n+' 日',mode));
 const options=levels.map((k,i)=>`<option value="${i}" ${i===level?'selected':''}>${k}${multi()?'':' · '+pts(current)[i][2]+' m'}</option>`).join('');
 return `<div class="tools">${switcher('预报天数',periods)}
 ${legend}<div class="altitude">${icon('mountain')}${selectBox('level','海拔高度',options)}</div></div>`;
}
function dayNav(dates){
 const idx=dates.indexOf(date);
 const nav=(n,label,disabled)=>`<button data-shift="${n}" aria-label="${label}" ${disabled?'disabled':''}>${icon('arrow')}</button>`;
 const options=dates.map(d=>`<option value="${d}" ${d===date?'selected':''}>${md(d)} · ${week(d)}</option>`).join('');
 return `<div class="daynav"><div class="arrows">${nav(-1,'前一天',idx<=0)}${selectBox('dayChoice','选择日期',options)}${nav(1,'后一天',idx===dates.length-1)}</div>
 ${switcher('时间间隔',[3,1].map(i=>btn('step',i,i+' 小时',step)))}</div>`;
}
function dailyStats(d){
 if(!d)return '';
 const data=[['snow','全天新雪',cm(d.snow),'cm'],['moon','隔夜新雪',cm(d.night),'cm'],['gust','日间阵风',whole(d.skiGust),'km/h']];
 return `<div class="stats">${data.map(([symbol,label,value,unit])=>`<div>${icon(symbol)}<span>${label}</span><b>${value}<small>${unit}</small></b></div>`).join('')}</div>`;
}
function modelDetails(d){
 return `<details id="models"><summary>各模式全天降雪量</summary><div>${names(western(current)).map((k,i)=>
  `<div>${k}<b>${num(d.totals[i])?cm(d.totals[i])+' cm':'时次不足'}</b></div>`).join('')}</div></details>`;
}
const label=(symbol,title,unit='')=>`<div class="label">${icon(symbol)}<span>${title}${unit?` <small>${unit}</small>`:''}</span></div>`;
function headerRow(columns,active){
 const k=field(),m=metrics[k];
 const head=multi()?label(m.symbol,m.name,m.unit):mode===1?label('time','当地时间'):label('calendar','日期');
 const today=new Set(active.map(r=>local(r).slice(0,10)));
 return `<div class="grid dates">${head}${columns.map((col,j)=>{
  if(mode===1)return `<span data-col="${j}">${pad(col.hour)}${col.occurrence>1?'②':''}<small>${step===1?':00':'–'+pad(col.end)}</small></span>`;
  const now=today.size===1&&today.has(col);
  return `<button class="${now?'today':''}" data-col="${j}" data-date="${col}" title="查看 ${md(col)} 分时预报">${now?'今天':week(col)}<small>${md(col)}</small></button>`;
 }).join('')}</div>`;
}
function resortLabel(r){
 return `<div class="resort">
  <button class="resort-name" data-resort="${r.id}" title="查看${r.name}详情">
   <span>${r.name}${icon('arrow')}</span>
   <small>${locationName(r)} · ${elevation(r)} m</small>${note(r)}
  </button>
  <button class="remove" data-remove="${r.id}" aria-label="移除${r.name}" title="移除${r.name}">${icon('close')}</button>
 </div>`;
}
function barCell(p,j,r,peak,leader){
 if(!p)return `<span class="outside" data-col="${j}" aria-label="不在预报范围内" title="不在预报范围内"></span>`;
 const k=field(),v=valueOf(p,k),m=metrics[k],isGust=k==='gust';
 const pct=snowPercent(v,peak),amount=isGust?whole(v):cm(v);
 const when=mode===1?md(date)+' '+pad(p.hour)+':00':md(p.date);
 const hot=isGust&&v>=40;
 const most=cm(v)===leader;
 const classes=['cell',k,most&&'leader',hot&&'hot',v>0&&'wet',v===peak&&v>0&&'peak'].filter(Boolean).join(' ');
 const tag=multi()||mode>1?'button':'div';
 const title=`${r.name} · ${when} · ${m.name} ${num(v)?amount+' '+m.unit:'缺测'}${most?' · 同列最多':''}`;
 return `<${tag} class="${classes}" data-col="${j}" data-cell="${r.id}" data-when="${p.date||date}" aria-label="${title}" title="${title}">
  ${weather(p.sky)}<span class="plot"><span class="bar" style="--amount:${pct||0}%"><b>${amount}</b></span></span>
 </${tag}>`;
}
function readingRow(symbol,title,unit,points,format,cls=''){
 return `<div class="grid reading ${cls}">${label(symbol,title,unit)}${points.map((p,j)=>`<span data-col="${j}">${format(p)}</span>`).join('')}</div>`;
}
// Points sit at column centres. Missing temperatures leave a gap in the line.
function temperature(points){
 const daily=mode!==1,keys=daily?['hi','lo']:['temp'];
 const temps=points.flatMap(p=>keys.map(k=>p?.[k]));
 const top=max(temps),span=top-min(temps);
 const y=v=>span?Math.round(10+(top-v)*34/span):27;
 const line=keys.map(k=>{
  const coords=points.map((p,j)=>num(p?.[k])?[j*100+50,y(p[k])]:null);
  const path=coords.map((xy,i)=>xy?(coords[i-1]?'L':'M')+xy.join(' '):'').join(' ');
  return `<path class="${k}" d="${path}" vector-effect="non-scaling-stroke"/>`;
 }).join('');
 return `<div class="grid thermal">${label('temp',daily?'高 / 低':'气温','°C')}
  <div class="trace"><svg viewBox="0 0 ${points.length*100} 54" preserveAspectRatio="none" aria-hidden="true">${line}</svg>
  ${points.map((p,j)=>`<span data-col="${j}">${keys.map(k=>num(p?.[k])?`<b class="${k}" style="--y:${100*y(p[k])/54}%"><em>${textTemp(p[k])}</em></b>`:'').join('')}${num(p?.[keys[0]])?'':'–'}</span>`).join('')}</div>
 </div>`;
}
function readings(points){
 const daily=mode!==1;
 const extra=daily?readingRow('moon','隔夜','cm',points,p=>cm(p.night),'night'):null;
 const gust=p=>daily?p.skiGust:p.gust;
 return (extra||'')+temperature(points)+
  readingRow('wind','风速','km/h',points,p=>whole(daily?p.skiWind:p.wind))+
  readingRow('gust','阵风','km/h',points,p=>`<b class="${gust(p)>=40?'hot':''}">${whole(gust(p))}</b>`);
}
function unavailable(r){
 return `<div class="unavailable">${entry(r).error?'预报暂不可用 <button data-retry="'+r.id+'">重试</button>':'正在获取预报…'}</div>`;
}
function chart(active,all,t){
 const k=field(),hourly=mode===1;
 const peak=k==='snow'?t.peak:max(t.rows.flat().map(p=>valueOf(p,k)));
 // Only call out the highest comparable snow values within each date.
 const leaders=t.columns.map((_,j)=>{
  if(!multi()||k==='gust')return;
  const values=t.rows.map(row=>valueOf(row[j],k)).filter(num);
  const best=max(values);
  if(values.length>1&&best>0&&values.some(v=>cm(v)!==cm(best)))return cm(best);
 });
 const size=t.columns.length;
 const rows=active.map((r,i)=>{
  const points=t.rows[i];
  const left=multi()?resortLabel(r):label('snow','新雪','cm');
  let content;
  if(!all[i])content=unavailable(r);
  else if(!points.some(Boolean))content='<div class="unavailable">此日期暂无预报</div>';
  else content=points.map((p,j)=>barCell(p,j,r,peak,leaders[j])).join('');
  return `<div class="grid bars">${left}${content}</div>`;
 }).join('');
 const compact=size>8?'wide':'';
 return `<div class="scroll" tabindex="0" aria-label="${hourly?'分时':'逐日'}预报">
  <div class="board ${multi()?'many':'one'} ${compact} ${hourly?'hourly':''}" style="--n:${size}">
   ${headerRow(t.columns,active)}${rows}${multi()?'':readings(t.rows[0])}
  </div></div>`;
}
function content(active){
 const all=active.map(forecast);
 const dates=dailyTimeline(all,15).columns;
 let body=multi()?active.map(r=>`<div class="pending">${resortLabel(r)}${unavailable(r)}</div>`).join(''):unavailable(current),extras='';
 if(dates.length){
  const hourly=mode===1;
  // Wait for all time zones before picking a default date for the hourly view.
  if(hourly&&!dates.includes(date)){
   if(active.some(r=>entry(r).loading&&!entry(r).data)){
    return hero()+controls()+'<section class="panel loading">正在对齐当地日期…</section>';
   }
   date=dates.find(d=>all.every(s=>!s||s.days.some(day=>day.date===d)))||dates.at(-15);
  }
  const timeline=hourly?hourlyTimeline(all,date,step):dailyTimeline(all,mode);
  const day=hourly&&!multi()&&all[0].days.find(d=>d.date===date);
  body=(hourly?dayNav(dates)+dailyStats(day):'')+chart(active,all,timeline);
  if(hourly&&day)extras=modelDetails(day);
  const far=mode===15||hourly&&all.some(s=>s?.days.findIndex(d=>d.date===date)>=7);
  if(far)extras+='<p class="hint">第 8–15 日仅供趋势参考</p>';
  if(timeline.rows.some(row=>row.includes(null))&&all.every(Boolean))extras+='<p class="hint"><i class="outside"></i>超出当地预报范围</p>';
 }
 return hero()+controls()+`<section class="panel" aria-label="雪况预报">${body}</section>`+extras;
}

function render(reset=false){
 const active=shown(),latest=active.map(r=>entry(r));
 const loading=latest.some(v=>v.loading);
 const first=active[0],time=entry(first).data?.ts;
 const old=$('.scroll'),left=old?.scrollLeft,top=old?.scrollTop,expanded=$('#models')?.open;
 const target=document.activeElement;
 const restore=target?.closest('#main')&&target.id;
 $('#main').innerHTML=content(active);
 if($('.legend')&&$('.leader'))$('.legend').hidden=false;
 if(!reset&&old)$('.scroll')?.scrollTo(left,top);
 if(!reset&&expanded&&$('#models'))$('#models').open=true;
 if(restore)document.getElementById(restore)?.focus({preventScroll:true});
 $('#refresh').disabled=loading;
 $('#time').textContent=loading?'更新中':multi()?'刷新预报':time?local(first,time).slice(11)+' '+short(first):'重新获取';
 $('#tz').textContent=multi()?'各雪场当地时间':time?labelTime(first,time)+' 获取':'雪场当地时间';
 const stale=active.filter(r=>{
  const {data,error,origin}=entry(r);
  return data&&(error||origin==='内置预报'||!fresh(r,data,6*HOUR));
 });
 const warnings=[];
 if(stale.length){
  const r=stale[0],ts=entry(r).data.ts;
  const same=stale.every(s=>labelTime(s,entry(s).data.ts)===labelTime(r,ts));
  const who=stale.length===1?r.name:stale.length+' 个雪场';
  warnings.push(who+' · '+(same?local(r,ts).replace('T',' ')+' '+short(r)+' ':'')+'历史快照');
 }
 if(ratio!==7)warnings.push('雪水比 '+ratio+'∶1');
 $('#notice').hidden=!warnings.length;
 $('#notice').innerHTML=warnings.join(' · ')+' <button data-dialog="method">查看说明</button>';
 $('#ratios').innerHTML=[7,10,15].map(i=>btn('ratio',i,i+'∶1'+(i===7?' 默认':''),ratio)).join('');
 $('#raw').href=api([first]);
 $('#raw').textContent='查看'+first.name+'的原始预报';
 $('#origin').textContent=active.map(r=>{
  const v=entry(r);
  return v.data?r.name+' · '+local(r,v.data.ts).replace('T',' ')+' '+short(r)+' '+v.origin:'';
 }).filter(Boolean).join(' / ');
 document.title=(multi()?'我的雪场':current.name)+' · 雪见 YUKIMI';
}
function onData(r){
 if(shown().includes(r))render();
}
function request(force=false,reset=false){
 shown().forEach(r=>load(r,onData,force));
 render(reset);
}
function showDetails(r){
 if(multi()){listMode=mode;listDate=date;focus=r}
 current=r;
}
function backToList(){
 if(focus){focus=null;mode=listMode;date=listDate}
 current=selected[0];
}
document.addEventListener('change',e=>{
 if(e.target.id==='level'){level=+e.target.value;remember();render()}
 if(e.target.id==='dayChoice'){date=e.target.value;render();updateAddress()}
});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b||b.disabled)return;
 const d=b.dataset;
 if('dialog' in d){$('#method').showModal();return}
 if('close' in d){b.closest('dialog').close();return}
 if('add' in d||'switch' in d){openPicker('switch' in d);return}
 if('country' in d){activeCountry=d.country;area='';$('#query').value='';renderFilters();list();return}
 if('retry' in d){load(lookup.get(d.retry),onData,true);render();return}
 if(b.id==='refresh'){request(true);return}
 if('list' in d&&history.state?.parent){history.back();return}
 const drill=multi()&&('resort' in d||'cell' in d);
 if(drill)updateAddress();
 let reset=false,fetchNew=false,changed=false;
 if('list' in d||b.id==='home'){
  backToList();
  if(b.id==='home'){mode=7;metric='snow';date=null}
  reset=fetchNew=true;
 }
 if('pick' in d){
  const r=lookup.get(d.pick);
  if(replacing){
   if(history.state?.parent)history.replaceState(null,'');
   selected=selected.map(s=>s===current?r:s);
   current=r;
   if(focus)focus=r;
  }else{
   backToList();
   if(!selected.includes(r))selected.push(r);
  }
  $('#chooser').close();
  reset=fetchNew=changed=true;
 }
 if('remove' in d){
  selected=selected.filter(r=>r.id!==d.remove);
  current=selected[0];
  changed=true;
 }
 if('resort' in d){showDetails(lookup.get(d.resort));reset=true}
 if('mode' in d){mode=+d.mode;reset=true}
 if('date' in d||'cell' in d){
  if(d.cell)showDetails(lookup.get(d.cell));
  date=d.date||d.when;
  mode=1;reset=true;
 }
 if('shift' in d){
  const nav=$('#dayChoice');
  date=nav.options[nav.selectedIndex+Number(d.shift)].value;
 }
 if('step' in d){step=+d.step;reset=true}
 if('ratio' in d)ratio=+d.ratio;
 if('metric' in d)metric=d.metric;
 remember(changed);
 if(fetchNew)request(false,reset);else render(reset);
 updateAddress(drill);
 if(reset)window.scrollTo({top:0,behavior:'instant'});
 if(e.detail===0){
  const k=Object.keys(d)[0];
  const next=k&&document.querySelector('[data-'+k+'="'+d[k]+'"]');
  (next||$('#main [aria-pressed="true"]'))?.focus({preventScroll:true});
 }
});
for(const dlg of document.querySelectorAll('dialog'))dlg.addEventListener('click',e=>{
 const a=dlg.getBoundingClientRect();
 if(e.target===dlg&&(e.clientX<a.left||e.clientX>a.right||e.clientY<a.top||e.clientY>a.bottom))dlg.close();
});
// A single highlight connects all resorts and readings for the same date.
function highlight(e){
 const board=$('.board');
 if(!board)return;
 const col=e.target.closest('[data-col]')?.dataset.col;
 if(board.dataset.active===col)return;
 board.querySelectorAll('.lit').forEach(node=>node.classList.remove('lit'));
 if(col==null){delete board.dataset.active;return}
 board.dataset.active=col;
 board.querySelectorAll('[data-col="'+col+'"]').forEach(node=>node.classList.add('lit'));
}
$('#main').addEventListener('pointerover',highlight);
$('#main').addEventListener('focusin',highlight);
$('#main').addEventListener('pointerleave',highlight);
request();
const preset={slc:'盐湖城',hokkaido:'北海道',hakuba:'白马山谷',shiga:'志贺高原'}[params.get('compare')];
if(typeof preset==='string')openPicker(false,preset);
function check(){if(!document.hidden&&shown().some(r=>!fresh(r,entry(r).data)))request()}
setInterval(check,10*60*1000);
document.addEventListener('visibilitychange',check);
