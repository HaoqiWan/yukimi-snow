import {api,levels,names,local,num,dateAt,short,pts,western,country} from './weather.js?v=5';
import {series,max,min} from './engine.js?v=5';
import {dailyTimeline,hourlyTimeline,snowPercent,splitEight} from './timeline.js?v=5';
import {resorts} from './catalog.js?v=2';
import {flag,flagSymbols} from './flags.js?v=5';
import {icon,weather} from './icons.js?v=4';
import {read,save,entry as cachedEntry,load,fresh} from './store.js?v=5';
import {en,t,changeLanguage,applyLanguage,resortName} from './locale.js?v=5';
import {placeEn,noteEn} from './locations.js?v=4';
import {unitSystem} from './units.js?v=4';

applyLanguage();
document.body.insertAdjacentHTML('afterbegin',flagSymbols);
const $=q=>document.querySelector(q);
document.querySelectorAll('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon));
const lookup=new Map(resorts.map(r=>[r.id,r]));
const prefs=read('yukimi-prefs')||{};
const params=new URLSearchParams(location.search);
const valid=(a,x,fallback)=>a.includes(x)?x:fallback;
const resolveList=ids=>[...new Set(Array.isArray(ids)?ids.map(k=>lookup.get(k)).filter(Boolean):[])];
let units=valid(['metric','imperial'],params.get('units'),read('yukimi-units')==='imperial'?'imperial':'metric');
let u=unitSystem(units==='imperial');
const saved=resolveList(read('yukimi-manual-comparison'));
const linked=resolveList((params.get('compare')||'').split(','));
const direct=lookup.get(params.get('resort'));
let current=direct||lookup.get(prefs.id)||resorts[0];
let selected=linked.length?linked:direct?[direct]:saved.length?saved:[current];
let focus=selected.length>1&&selected.includes(direct)?direct:null;
current=focus||selected[0];
let mode=valid([1,7,15],Number(params.get('days')),7);
let listMode=valid([1,7,15],Number(params.get('from')),mode);
let step=valid([1,3,8],Number(params.get('step')),8);
let bars=valid(['daily','8h'],params.get('bars'),prefs.bars==='daily'?'daily':'8h');
let date=params.get('date'),listDate=date;
let metric=valid(['snow','night','gust'],params.get('metric'),'snow');
const urlLevel=['top','mid','base'].indexOf(params.get('level'));
let level=urlLevel<0?valid([0,1,2],prefs.level,0):urlLevel;
let ratio=valid([7,10,15],Number(params.get('ratio')),valid([7,10,15],prefs.ratio,7));
let activeCountry='',area='',replacing=false;
const multi=()=>!focus&&selected.length>1;
const shown=()=>multi()?selected:[current];
const pad=n=>String(n).padStart(2,'0');
const decimal=n=>num(n)?n>0&&n<.05?'&lt;0.1':(Math.round((n+1e-9)*10)/10).toFixed(1).replace(/\.0$/,''):'–';
const snow=n=>decimal(u.snow(n));
const wind=n=>whole(u.wind(n));
const height=n=>whole(u.height(n))+' '+u.heightUnit;
const whole=n=>num(n)?String(Math.round(n)):'–';
const textTemp=n=>num(n)?whole(u.temp(n))+'°':'–';
const md=s=>Number(s.slice(5,7))+'/'+Number(s.slice(8,10));
const week=s=>{
 const day=new Date(s+'T00:00Z').getUTCDay();
 return t('周'+'日一二三四五六'[day],['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][day]);
};
const labelTime=(r,ts)=>md(local(r,ts))+' '+local(r,ts).slice(11,16)+' '+short(r);
const btn=(key,value,label,sel)=>`<button data-${key}="${value}" aria-pressed="${sel===value}">${label}</button>`;
const note=r=>r.note?`<span class="advice">${t(r.note,noteEn(r.note))}</span>`:'';
const place=s=>en?placeEn(s):s;
const flagFor=r=>flag(country(r),place(country(r)));
const localLabel=r=>['盐湖城','白马山谷','志贺高原','太浩湖','温哥华周边','温哥华岛','卑诗省内陆','卑诗省北部','加州'].includes(r.region)?r.region:r.place.replace('不列颠哥伦比亚省','卑诗省');
const locationName=r=>place(localLabel(r));
const elevation=r=>height(pts(r)[level][2]);
// The day picker may jump straight into the second week.
function horizon(){
 if(mode===15)return 15;
 if(mode===1&&date&&shown().some(r=>date>=dateAt(local(r).slice(0,10),7)))return 15;
 return 7;
}
const entry=r=>cachedEntry(r,level,horizon());
const gridCache=new WeakMap();
function forecast(r){
 const data=entry(r).data;
 if(!data)return null;
 const row=data.raw[0],old=gridCache.get(row);
 if(old&&old.ratio===ratio)return old.s;
 const s=series(row,r,data.ts,ratio);
 gridCache.set(row,{ratio,s});
 return s;
}
function remember(changed=false){
 save('yukimi-prefs',{id:current.id,level,ratio,bars});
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
 if(mode===1)query.set('step',step);
 query.set('bars',bars);
 query.set('ratio',ratio);
 query.set('level',['top','mid','base'][level]);
 query.set('lang',en?'en':'zh');
 query.set('units',units);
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
 updateAddress();
});

const searchTerms={
 '盐湖城':'Salt Lake City SLC Cottonwood','北海道':'Hokkaido','白马山谷':'白馬村 Hakuba Valley',
 '志贺高原':'志賀高原 Shiga Kogen','日本东北':'Tohoku','帕克城':'Park City','奥格登':'Ogden',
 '汤泽及周边':'越后汤泽 Yuzawa','妙高及周边':'Myoko','太浩湖':'太浩湖 塔霍湖 Tahoe Lake Tahoe'
};
const clean=str=>str.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[\s·\-.'’・/（）()]/g,'');
const keywords=new Map(resorts.map(r=>[r,clean([r.name,r.en,r.jp,r.id,r.region,r.group,r.place,placeEn(r.region),placeEn(r.place),placeEn(r.group),r.alias||'',searchTerms[r.region]||'',country(r),r.place==='犹他州'?'Utah Salt Lake 周边':'',country(r)==='加拿大'?'Canada 加拿大':'',country(r)==='美国'?'USA United States':country(r)==='日本'?'Japan 日本':'',r.en.includes('Niseko')?'新雪谷 二世古':'',r.place==='新潟县'?'新泻 Niigata':'',r.region.includes('太浩')||r.region.includes('塔霍')?'太浩湖 塔霍湖 太浩 Tahoe Lake Tahoe':'',r.region.includes('温哥华')?'Vancouver 温哥华':'',r.rockies?'落基山脉 Rockies Rocky Mountains':'',r.coast?'西海岸 美西 West Coast':''].join(' '))]));
const topPicks=['hirafu','happo','okushiga','kiroro','appi','alta','snowbird','brighton','solitude','rusutsu','furano','hakuba47','goryu','nozawa','jp4109'];
const popular=[...new Set([current,...resorts.filter(r=>/Whistler Blackcomb|Cypress Mountain|Grouse Mountain|Mount Seymour|Mt\.? Seymour|^Vail$|Mammoth Mountain|Lake Louise|Palisades Tahoe|Sunshine Village/i.test(r.en)),...topPicks.map(id=>lookup.get(id)).filter(Boolean)])];
function openPicker(replace=false,preset=''){
 replacing=replace;
 activeCountry=preset?country(resorts.find(r=>r.region===preset)||current):'';area=preset;
 $('#chooseTitle').textContent=replace?t('切换雪场','Switch resort'):t('添加雪场','Add resort');
 $('#query').value='';renderFilters();list();$('#chooser').showModal();
}
function renderFilters(){
 $('#countries').innerHTML=['','日本','加拿大','美国'].map(c=>btn('country',c,place(c||'全部'),activeCountry)).join('');
 const regions=[...new Set(resorts.filter(r=>!activeCountry||country(r)===activeCountry).map(r=>r.region))];
 $('#area').innerHTML='<option value="">'+place('所有地区')+'</option>'+regions.map(k=>`<option ${k===area?'selected':''} value="${k}">${place(k)}</option>`).join('');
}
function list(){
 const q=clean($('#query').value);
 const all=[...new Set([current,...popular,...resorts])].filter(r=>(!activeCountry||country(r)===activeCountry)&&(!area||area===r.region)&&(!q||keywords.get(r).includes(q)));
 if(q)all.sort((a,b)=>rank(a)-rank(b));
 function rank(r){return [r.name,r.en].some(x=>clean(x)===q)?0:[r.name,r.en].some(x=>clean(x).startsWith(q))?1:2}
 $('#choices').innerHTML=`<div class="count">${all.length} ${t('个雪场及滑区',all.length===1?'resort':'resorts')}</div>`+all.map(r=>{
  const used=selected.includes(r);
  return `<button data-pick="${r.id}" ${used?'disabled':''}><span class="flag-slot">${flagFor(r)}</span><span class="choice-name">${resortName(r)} ${note(r)}<small>${en?place(country(r)):r.en} · ${locationName(r)}</small></span><span class="resultAction">${used?t('已添加','Added'):replacing?t('切换','Switch'):icon('plus')}</span></button>`;
 }).join('')+(!all.length?'<p class="blank">'+t('未找到雪场，试试其他名称或地区。','No matches. Try a different name or region.')+'</p>':'');
 $('#choices').scrollTop=0;
}
$('#query').addEventListener('input',()=>{list()});
$('#area').addEventListener('change',e=>{area=e.target.value;list()});


const metrics={
 snow:{get name(){return t('新雪','Snow')},get unit(){return u.snowUnit},symbol:'snow'},
 night:{get name(){return t('隔夜','Overnight')},get unit(){return u.snowUnit},symbol:'moon'},
 gust:{get name(){return t('阵风','Gusts')},get unit(){return u.windUnit},symbol:'gust'}
};
const field=()=>multi()&&!(mode===1&&metric==='night')?metric:'snow';
const splitView=()=>mode>1&&field()==='snow'&&bars==='8h';
const valueOf=(p,k)=>k==='gust'&&mode>1?p?.skiGust:p?.[k];
const metricName=k=>`${icon(metrics[k].symbol)}${metrics[k].name}`;
const switcher=(label,items)=>`<div class="switch" role="group" aria-label="${label}">${items.join('')}</div>`;
const selectBox=(id,label,options)=>`<div class="pick"><select id="${id}" aria-label="${label}">${options}</select>${icon('down')}</div>`;
function hero(){
 const r=current,name=resortName(r),change=t('切换雪场','Switch resort');
 const back=focus?`<button class="back" data-list>${icon('back')}${t('全部雪场','All resorts')} · ${selected.length}</button>`:'';
 const title=multi()?`${t('我的雪场','My resorts')} <small>${selected.length}</small>`:
  `<button data-switch title="${change}" aria-label="${change} · ${name}">${name} ${icon('down')}</button>${note(r)}`;
 const subtitle=multi()?`<div class="metrics" role="group" aria-label="${t('对比指标','Compare')}">
  ${Object.keys(metrics).filter(k=>k!=='night'||mode!==1).map(k=>btn('metric',k,metricName(k)+'<small>'+metrics[k].unit+'</small>',field())).join('')}</div>`:
  `<div class="subtitle"><span>${flagFor(r)}${place(country(r))} · ${locationName(r)}</span>${en?'':`<span class="english">${r.en}</span>`}</div>`;
 return `<div class="hero">${back}
  <h1 class="${!multi()&&name.length>(en?19:7)?'long':''}">${title}</h1>${subtitle}
  ${multi()?'':`<a class="official" href="${r.lift}" target="_blank" rel="noopener">${icon('lift')}${t('雪场官网','Resort site')}${icon('external')}</a>`}
 </div>`;
}
const blocks=['00–08','08–16','16–24'];
function controls(){
 const key=field();
 const legend=multi()&&key!=='gust'?`<span class="legend ${key}" hidden>${mode===1?t('时段最多','Most snow'):t('当日最多','Most snow')}</span>`:'';
 const periods=[1,7,15].map(n=>btn('mode',n,n===1?t('单日','Day'):n+t(' 日',' days'),mode));
 const options=levels.map((k,i)=>`<option value="${i}" ${i===level?'selected':''}>${t(k,['Top','Mid','Base'][i])}${multi()?'':' · '+height(pts(current)[i][2])}</option>`).join('');
 const resolution=key==='snow'&&mode>1?switcher(t('新雪时段','Snowfall intervals'),[
  btn('bars','daily',t('全天','Daily'),bars),btn('bars','8h',t('8 小时','8 hr'),bars)
 ]):'';
 const strip=splitView()?`<div class="slot-key">${blocks.map((a,i)=>`<span><i class="s${i}"></i>${a}</span>`).join('')}</div>`:'';
 return `<div class="tools">${switcher(t('预报天数','Forecast range'),periods)}
  ${resolution?`<div class="chart-tools">${resolution}${strip}</div>`:''}
  ${legend}<div class="altitude">${icon('mountain')}${selectBox('level',t('海拔高度','Elevation'),options)}</div></div>`;
}
function dayNav(dates){
 const idx=dates.indexOf(date);
 const nav=(n,label,disabled)=>`<button data-shift="${n}" aria-label="${label}" ${disabled?'disabled':''}>${icon('arrow')}</button>`;
 const options=dates.map(d=>`<option value="${d}" ${d===date?'selected':''}>${md(d)} · ${week(d)}</option>`).join('');
 return `<div class="daynav"><div class="arrows">${nav(-1,t('前一天','Previous day'),idx<=0)}${selectBox('dayChoice',t('选择日期','Select date'),options)}${nav(1,t('后一天','Next day'),idx===dates.length-1)}</div>
 ${switcher(t('时间间隔','Interval'),[8,3,1].map(i=>btn('step',i,i+t(' 小时',' hr'),step)))}</div>`;
}
function dailyStats(d){
 if(!d)return '';
 const data=[['snow',t('全天新雪','Daily snow'),snow(d.snow),u.snowUnit],['moon',t('隔夜新雪','Overnight'),snow(d.night),u.snowUnit],['gust',t('日间阵风','Daytime gusts'),wind(d.skiGust),u.windUnit]];
 return `<div class="stats">${data.map(([symbol,label,value,unit])=>`<div>${icon(symbol)}<span>${label}</span><b>${value}<small>${unit}</small></b></div>`).join('')}</div>`;
}
function modelDetails(d){
 const modelNames=en?['ECMWF IFS',western(current)?'ICON':'JMA','GFS']:names(western(current));
 return `<details id="models"><summary>${t('各模式全天降雪量','Daily snowfall by model')}</summary><div>${modelNames.map((k,i)=>
  `<div>${k}<b>${num(d.totals[i])?snow(d.totals[i])+' '+u.snowUnit:t('时次不足','Incomplete')}</b></div>`).join('')}</div></details>`;
}
const label=(symbol,title,unit='')=>`<div class="label">${icon(symbol)}<span>${title}${unit?` <small>${unit}</small>`:''}</span></div>`;
function headerRow(columns,active){
 const m=metrics[field()];
 const head=multi()?label(m.symbol,m.name,m.unit):mode===1?label('time',t('时段','Time')):label('calendar',t('日期','Date'));
 const today=new Set(active.map(r=>local(r).slice(0,10)));
 return `<div class="grid dates">${head}${columns.map((col,j)=>{
  if(mode===1)return `<span data-col="${j}">${pad(col.hour)}${col.occurrence>1?'②':''}<small>${step===1?':00':'–'+pad(col.end)}</small></span>`;
  const now=today.size===1&&today.has(col);
  return `<button class="${now?'today':''}" data-col="${j}" data-date="${col}" title="${t('查看分时预报','Time slots')} · ${md(col)}">${now?t('今天','Today'):week(col)}<small>${md(col)}</small></button>`;
 }).join('')}</div>`;
}
function resortLabel(r){
 const name=resortName(r),remove=t('移除','Remove ')+name;
 return `<div class="resort">
  <button class="resort-name" data-resort="${r.id}" title="${name} · ${t('详情','Details')}">
   <span class="flag-slot">${flagFor(r)}</span><span class="identity"><strong>${name}${icon('arrow')}</strong>
   <small>${locationName(r)} · ${elevation(r)}</small>${note(r)}</span>
  </button>
  <button class="remove" data-remove="${r.id}" aria-label="${remove}" title="${remove}">${icon('close')}</button>
 </div>`;
}
// Daily numbers and leaders use the full-day median. The three bars use
// independently computed period medians and one scale across all resorts.
function groupedBars(parts,peak){
 return `<span class="grouped">${parts.map((p,i)=>`<span class="slot s${i} ${!num(p.snow)?'missing':p.snow>0?'wet':''}" style="--amount:${snowPercent(p.snow,peak)||0}%"><i></i></span>`).join('')}</span>`;
}
function barCell(p,j,r,peak,leader,parts){
 if(!p){
  const outside=t('不在预报范围内','Outside forecast range');
  return `<span class="outside" data-col="${j}" aria-label="${outside}" title="${outside}"></span>`;
 }
 const k=field(),v=valueOf(p,k),m=metrics[k],isGust=k==='gust';
 const pct=snowPercent(v,peak),amount=isGust?wind(v):snow(v);
 const when=mode===1?md(date)+' '+pad(p.hour)+':00':md(p.date);
 const hot=isGust&&v>=40;
 const most=!isGust&&amount===leader;
 const classes=['cell',k,mode===1&&step===8&&!isGust&&'s'+j,most&&'leader',hot&&'hot',v>0&&'wet',v===peak&&v>0&&'peak'].filter(Boolean).join(' ');
 const tag=multi()||mode>1?'button':'div';
 const breakdown=parts?parts.map((part,i)=>blocks[i]+'  '+snow(part.snow)+' '+u.snowUnit).join(' · '):'';
 const title=`${resortName(r)} · ${when} · ${m.name} ${num(v)?amount+' '+m.unit:t('缺测','No data')}${most?t(' · 同列最多',' · Column high'):''}`;
 const head=`<span class="cell-top">${weather(p.sky,en)}<b>${amount}</b></span>`;
 const plot=parts?groupedBars(parts,peak):`<span class="plot"><span class="bar" style="--amount:${pct||0}%"></span></span>`;
 return `<${tag} class="${classes}" data-col="${j}" data-cell="${r.id}" data-when="${p.date||date}" aria-label="${title} ${breakdown}" ${parts?`data-blocks="${parts.map(q=>snow(q.snow)).join(',')}"`:`title="${title}"`}>${head}${plot}</${tag}>`;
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
 return `<div class="grid thermal">${label('temp',daily?t('高 / 低','Hi / Lo'):t('气温','Temp'),u.tempUnit)}
  <div class="trace"><svg viewBox="0 0 ${points.length*100} 54" preserveAspectRatio="none" aria-hidden="true">${line}</svg>
  ${points.map((p,j)=>`<span data-col="${j}">${keys.map(k=>num(p?.[k])?`<b class="${k}" style="--y:${100*y(p[k])/54}%"><em>${textTemp(p[k])}</em></b>`:'').join('')}${num(p?.[keys[0]])?'':'–'}</span>`).join('')}</div>
 </div>`;
}
function readings(points){
 const daily=mode!==1;
 const extra=daily?readingRow('moon',t('隔夜','Overnight'),u.snowUnit,points,p=>snow(p.night),'night'):null;
 const gust=p=>daily?p.skiGust:p.gust;
 return (extra||'')+temperature(points)+
  readingRow('wind',t('风速','Wind'),u.windUnit,points,p=>wind(daily?p.skiWind:p.wind))+
  readingRow('gust',t('阵风','Gusts'),u.windUnit,points,p=>`<b class="${gust(p)>=40?'hot':''}">${wind(gust(p))}</b>`);
}
function unavailable(r){
 return `<div class="unavailable">${entry(r).error?t('预报暂不可用','Forecast unavailable')+' <button data-retry="'+r.id+'">'+t('重试','Retry')+'</button>':t('正在获取预报…','Loading forecast…')}</div>`;
}
function chart(active,all,timeline){
 const k=field(),hourly=mode===1;
 const periods=splitView()?timeline.rows.map((row,i)=>
  row.map(p=>p?splitEight(all[i],all[i].days.indexOf(p)):null)):null;
 const peak=periods?max(periods.flat(2).map(p=>p?.snow)):
  k==='snow'?timeline.peak:max(timeline.rows.flat().map(p=>valueOf(p,k)));
 // Only call out the highest comparable snow values within each date.
 const leaders=timeline.columns.map((_,j)=>{
  if(!multi()||k==='gust')return;
  const values=timeline.rows.map(row=>valueOf(row[j],k)).filter(num);
  const best=max(values);
  if(values.length>1&&best>0&&values.some(v=>snow(v)!==snow(best)))return snow(best);
 });
 const size=timeline.columns.length;
 const rows=active.map((r,i)=>{
  const points=timeline.rows[i];
  const left=multi()?resortLabel(r):label('snow',t('新雪','Snow'),u.snowUnit);
  let content;
  if(!all[i])content=unavailable(r);
  else if(!points.some(Boolean))content='<div class="unavailable">'+t('此日期暂无预报','No forecast for this date')+'</div>';
  else content=points.map((p,j)=>barCell(p,j,r,peak,leaders[j],periods?.[i][j])).join('');
  return `<div class="grid bars">${left}${content}</div>`;
 }).join('');
 const compact=size>8?'wide':'';
 return `<div class="scroll" tabindex="0" aria-label="${hourly?t('分时预报','Hourly forecast'):t('逐日预报','Daily forecast')}">
  <div class="board ${multi()?'many':'one'} ${compact} ${hourly?'hourly':''} ${periods?'segments':''} ${hourly&&step===8?'thirds':''}" style="--n:${size}">
   ${headerRow(timeline.columns,active)}${rows}${multi()?'':readings(timeline.rows[0])}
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
    return hero()+controls()+'<section class="panel loading">'+t('正在对齐当地日期…','Aligning local dates…')+'</section>';
   }
   date=dates.find(d=>all.every(s=>!s||s.days.some(day=>day.date===d)))||dates.at(-15);
  }
  const timeline=hourly?hourlyTimeline(all,date,step):dailyTimeline(all,mode);
  const day=hourly&&!multi()&&all[0].days.find(d=>d.date===date);
  body=(hourly?dayNav(dates)+dailyStats(day):'')+chart(active,all,timeline);
  if(hourly&&day)extras=modelDetails(day);
  const far=mode===15||hourly&&all.some(s=>s?.days.findIndex(d=>d.date===date)>=7);
  if(far)extras+='<p class="hint">'+t('第 8–15 日仅供趋势参考','Days 8–15 are a long-range outlook.')+'</p>';
  if(timeline.rows.some(row=>row.includes(null))&&all.every(Boolean))extras+='<p class="hint"><i class="outside"></i>'+t('超出当地预报范围','Outside local forecast range')+'</p>';
 }
 return hero()+controls()+`<section class="panel" aria-label="${t('雪况预报','Snow forecast')}">${body}</section>`+extras;
}

function renderPreferences(){
 $('#units').setAttribute('aria-label',t('单位制','Measurement system'));
 for(const b of document.querySelectorAll('[data-units]')){
  const metric=b.dataset.units==='metric';
  const title=metric?t('公制','Metric'):t('英制','Imperial');
  b.title=title+(metric?' · cm, °C, km/h, m':' · in, °F, mph, ft');
  b.setAttribute('aria-label',b.title);
  b.setAttribute('aria-pressed',b.dataset.units===units);
  b.querySelector('span').textContent=title;
 }
 $('#mobileGuide span').textContent=t('预报说明','Forecast guide');
 $('#ratioExample').textContent=units==='metric'?t('10 mm 雪水当量对应 7 cm 新雪','10 mm of water to 7 cm of snow'):t('1 in 雪水当量对应 7 in 新雪','1 in of water to 7 in of snow');
 $('#windLimit').textContent=units==='metric'?'40 km/h':t('约 25 mph','about 25 mph');
 if($('#windHeight'))$('#windHeight').textContent=units==='metric'?'10 米':'33 ft';
}
function render(reset=false){
 tip.hidden=true;
 const active=shown(),latest=active.map(r=>entry(r));
 // Midnight or a change of region can invalidate a previously visible slot.
 const empty=active.filter((r,i)=>!latest[i].data&&!latest[i].loading&&!latest[i].error);
 if(empty.length)load(empty,level,horizon(),onData);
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
 $('#time').textContent=loading?t('更新中','Updating'):multi()?t('刷新预报','Refresh'):time?local(first,time).slice(11)+' '+short(first):t('重新获取','Retry');
 $('#tz').textContent=multi()||!time?t('雪场当地时间','Local resort time'):t(labelTime(first,time)+' 获取','Fetched '+labelTime(first,time));
 const stale=active.filter(r=>{
  const {data,error}=entry(r);
  return data&&(error||!fresh(r,data));
 });
 const warnings=[];
 if(stale.length){
  const r=stale[0],ts=entry(r).data.ts;
  const same=stale.every(s=>labelTime(s,entry(s).data.ts)===labelTime(r,ts));
  const who=stale.length===1?resortName(r):stale.length+t(' 个雪场',' resorts');
  warnings.push(who+' · '+(same?local(r,ts).replace('T',' ')+' '+short(r)+' ':'')+t('上次预报','Saved forecast'));
 }
 if(ratio!==7)warnings.push(t('雪水比 ','Snow ratio ' )+ratio+'∶1');
 $('#notice').hidden=!warnings.length;
 $('#notice').innerHTML=warnings.join(' · ')+' <button data-dialog="method">'+t('查看说明','Details')+'</button>';
 $('#ratios').innerHTML=[7,10,15].map(i=>btn('ratio',i,i+'∶1'+(i===7?t(' 默认',' default'):''),ratio)).join('');
 $('#raw').href=api([first],level,horizon());
 $('#raw').textContent=t('查看'+first.name+'的原始预报','Raw forecast for '+first.en);
 $('#origin').textContent=active.map(r=>{
  const v=entry(r);
  const origin=t(v.origin,{'缓存':'Cache','在线更新':'Online'}[v.origin]||'');
  return v.data?resortName(r)+' · '+local(r,v.data.ts).replace('T',' ')+' '+short(r)+' '+origin:'';
 }).filter(Boolean).join(' / ');
 document.title=(multi()?t('我的雪场','My resorts'):resortName(current))+' · YUKIMI';
}
function onData(resorts){
 const active=shown();
 if(resorts.some(r=>active.includes(r)))render();
}
function request(force=false,reset=false){
 load(shown(),level,horizon(),onData,force);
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
 if(e.target.id==='level'){level=+e.target.value;remember();request();updateAddress()}
 if(e.target.id==='dayChoice'){date=e.target.value;request();updateAddress()}
});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b||b.disabled)return;
 const d=b.dataset;
 if('dialog' in d){
  const panel=d.dialog==='about'?$('#about'):$('#method');
  panel.showModal();panel.scrollTop=0;return;
 }
 if('close' in d){b.closest('dialog').close();return}
 if('add' in d||'switch' in d){openPicker('switch' in d);return}
 if('country' in d){activeCountry=d.country;area='';$('#query').value='';renderFilters();list();return}
 if('retry' in d){load([lookup.get(d.retry)],level,horizon(),onData,true);render();return}
 if(b.id==='language'){changeLanguage();renderPreferences();render();updateAddress();return}
 if('units' in d){
  units=d.units;
  u=unitSystem(units==='imperial');
  save('yukimi-units',units);
  renderPreferences();render();updateAddress();
  if(e.detail===0)b.focus({preventScroll:true});
  return;
 }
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
 if('bars' in d)bars=d.bars;
 if('date' in d||'cell' in d){
  if(splitView())step=8;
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
 if(fetchNew||reset||'shift' in d)request(false,reset);else render(reset);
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
// Keep the precise values on demand, outside the horizontally scrolling grid.
const tip=document.createElement('div');
tip.id='breakdown';
tip.hidden=true;
tip.setAttribute('aria-hidden','true');
document.body.append(tip);
function showBreakdown(cell){
 const amounts=cell.dataset.blocks.split(',');
 tip.innerHTML=blocks.map((label,i)=>`<span><i class="s${i}"></i>${label}<b>${amounts[i]} ${u.snowUnit}</b></span>`).join('');
 tip.hidden=false;
 const rect=cell.getBoundingClientRect();
 const x=Math.min(innerWidth-tip.offsetWidth-8,Math.max(8,rect.left+(rect.width-tip.offsetWidth)/2));
 const y=rect.top>tip.offsetHeight+8?rect.top-tip.offsetHeight-6:rect.bottom+6;
 tip.style.left=x+'px';
 tip.style.top=y+'px';
}
for(const event of ['scroll','resize','focusout'])window.addEventListener(event,()=>tip.hidden=true,true);
document.addEventListener('keydown',event=>{if(event.key==='Escape')tip.hidden=true});
// A single highlight connects all resorts and readings for the same date.
function highlight(e){
 const board=$('.board');
 if(!board)return;
 const cell=e.target.closest('[data-blocks]');
 if(cell&&(e.pointerType==='mouse'||e.type==='focusin'&&cell.matches(':focus-visible')))showBreakdown(cell);
 else if(!cell)tip.hidden=true;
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
renderPreferences();
request();
document.body.classList.remove('starting');
const preset={slc:'盐湖城',hokkaido:'北海道',hakuba:'白马山谷',shiga:'志贺高原'}[params.get('compare')];
if(typeof preset==='string')openPicker(false,preset);
function check(){if(!document.hidden&&shown().some(r=>!fresh(r,entry(r).data)))request()}
setInterval(check,10*60*1000);
document.addEventListener('visibilitychange',check);
