import {api,validate,local,HOUR,western} from './weather.js?v=5';

export const read=key=>{try{return JSON.parse(localStorage.getItem(key))}catch{return null}};
export const save=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value))}catch{}};

export function fresh(r,data,age=HOUR/2,now=Date.now()){
 return !!data&&data.ts<=now&&now-data.ts<age&&local(r,now).slice(0,10)===local(r,data.ts).slice(0,10);
}

// Bound request size, and keep different model sets in separate requests.
const batchSize=8;
const entries=new Map();
function slot(r,level,days){
 const key=['yukimi-forecast-v5',r.id,level,days].join(':');
 if(!entries.has(key)){
  const v=read(key);
  let data=null;
  if(fresh(r,v,6*HOUR)){
   try{data=validate(r,v.raw,v.ts,level,days)}catch{}
  }
  entries.set(key,{key,data,loading:false,error:false,origin:data?'缓存':''});
 }
 const item=entries.get(key);
 if(item.data&&!fresh(r,item.data,6*HOUR)){
  item.data=null;item.origin='';
 }
 return item;
}

export function entry(r,level,days){
 const item=slot(r,level,days);
 // Reuse a longer forecast when going back to the week or day view.
 if(days===7){
  const long=slot(r,level,15);
  if(long.data&&long.data!==item.data&&(!item.data||long.data.ts>=item.data.ts)){
   item.data=long.data;item.origin=long.origin;
   if(!long.error&&long.data.ts>=(item.lastRequest??0))item.error=false;
  }
 }
 return item;
}

async function fetchBatch(batch,level,days,change){
 const controller=new AbortController();
 const timer=setTimeout(()=>controller.abort(),20000);
 try{
  const url=api(batch.map(x=>x.r),level,days);
  const response=await fetch(url,{signal:controller.signal,credentials:'omit',cache:'no-store'});
  if(!response.ok)throw Error('HTTP '+response.status);
  const body=await response.json();
  const rows=Array.isArray(body)?body:[body];
  if(rows.length!==batch.length)throw Error('Unexpected forecast count');
  const ts=Date.now();
  // Open-Meteo returns points in request order. Never shift a bad point
  // onto a neighbouring resort, or discard the other valid forecasts.
  batch.forEach(({r,item},i)=>{
   try{
    const row=rows[i];
    if(row?.location_id!=null&&row.location_id!==i)throw Error('Unexpected location');
    item.data=validate(r,[row],ts,level,days);
    item.origin='在线更新';
    save(item.key,item.data);
   }catch{item.error=true}
  });
 }catch{
  for(const {item} of batch)item.error=true;
 }finally{
  clearTimeout(timer);
  for(const {item} of batch){
   item.loading=false;
   if(item.error&&item.data&&item.data.ts>item.lastRequest)item.error=false;
  }
  change(batch.map(x=>x.r));
 }
}

export function load(resorts,level,days,change,force=false){
 const groups=[[],[]];
 for(const r of resorts){
  const item=entry(r,level,days);
  if(item.loading||(!force&&fresh(r,item.data)&&!item.error))continue;
  item.lastRequest=Date.now();item.loading=true;
  item.error=false;
  groups[Number(western(r))].push({r,item});
 }
 const tasks=[];
 for(const group of groups){
  for(let i=0;i<group.length;i+=batchSize){
   tasks.push(fetchBatch(group.slice(i,i+batchSize),level,days,change));
  }
 }
 return Promise.all(tasks);
}
