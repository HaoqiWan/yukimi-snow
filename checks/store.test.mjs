import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {resorts} from '../docs/catalog.js';
import {api,archiveKey,epoch,pts,validate,HOUR} from '../docs/weather.js';
import {series} from '../docs/engine.js';
import {entry,load,fresh} from '../docs/store.js';

const fixtures=new Map();
const pick=id=>resorts.find(r=>r.id===id);
const japan=[pick('appi'),pick('hirafu')],ut=[pick('brighton'),pick('alta')];
const seed=r=>{
 const pack=archiveKey(resorts.indexOf(r));
 if(!fixtures.has(pack))fixtures.set(pack,JSON.parse(gunzipSync(readFileSync(new URL('../docs/seed/'+pack,import.meta.url)))));
 return fixtures.get(pack)[r.id];
};
function point(r,level,span){
 const row=structuredClone(seed(r).raw[level]);
 delete row.location_id;
 for(const key of Object.keys(row.hourly))row.hourly[key]=row.hourly[key].slice(0,(span+3)*24);
 return row;
}
test('A week at one elevation uses the same local-day and overnight windows as the full data',()=>{
 for(const r of [...japan,...ut,pick('ca-whistler')]){
  for(const level of [0,1,2]){
   const {ts,raw}=seed(r),row=point(r,level,7);
   validate(r,[row],ts,level,7);
   const a=series(row,r,ts),b=series(raw[level],r,ts);
   assert.deepEqual(a.days.slice(0,7),b.days.slice(0,7));
   assert.throws(()=>validate(r,[row],ts,level,15));
  }
 }
 const query=new URL(api(japan,1,7)).searchParams;
 assert.equal(query.get('elevation'),japan.map(r=>pts(r)[1][2]).join(','));
 assert.equal(query.get('forecast_days'),'8');
 assert.throws(()=>api(ut,1,6));assert.throws(()=>api(ut,3,7));
});

test('Batch by model, deduplicate in flight, reuse a longer range, isolate altitudes and bad data',async t=>{
 const calls=[],people=[...japan,...ut];
 let now=Date.parse('2026-12-29T09:00Z'),offline=false,corrupt=false;
 t.mock.method(Date,'now',()=>now);
 t.mock.method(globalThis,'fetch',async url=>{
  calls.push(url);
  if(offline)throw Error('offline');
  const p=new URL(url).searchParams,days=Number(p.get('forecast_days'))-1;
  const rows=p.get('latitude').split(',').map((lat,i)=>{
   const elev=Number(p.get('elevation').split(',')[i]);
   const match=pt=>pt[2]===elev&&pt[0]===Number(lat);
   const r=people.find(r=>pts(r).some(match));
   const row=point(r,pts(r).findIndex(match),days);
   if(corrupt&&!i)row.elevation=-999;
   return {...row,location_id:i};
  });
  return {ok:true,json:async()=>rows.length===1?rows[0]:rows};
 });
 const get=(rs,lv=1,n=7,force=false)=>load(rs,lv,n,()=>{},force);
 await Promise.all([get(people),get(people)]);
 assert.equal(calls.length,2);
 for(const r of people)assert.equal(entry(r,1,7).data.raw[0].elevation,pts(r)[1][2]);
 await get(people);assert.equal(calls.length,2);
 await get(people,1,15);assert.equal(calls.length,4);
 await get(people,1,7);assert.equal(calls.length,4);
 assert.equal(entry(ut[0],1,7).data.raw[0].hourly.time.length,432);
 await get([ut[0]],2);assert.equal(calls.length,5);
 assert.equal(entry(ut[0],2,7).data.raw[0].elevation,pts(ut[0])[2][2]);
 corrupt=true;await get(japan,2);
 assert.equal(entry(japan[0],2,7).data,null);assert(entry(japan[0],2,7).error);
 assert(entry(japan[1],2,7).data);
 now+=HOUR;offline=true;
 await get(people);
 assert(entry(japan[0],1,7).error&&entry(japan[0],1,7).data);
 now+=5*HOUR;
 await get(people);
 assert(people.every(r=>!entry(r,1,7).data&&entry(r,1,7).error));
});
test('Reject future timestamps, a previous local day and forecasts six hours old',()=>{
 for(const r of [...japan,...ut]){
  const ts=epoch(r,'2026-12-29',23);
  assert(fresh(r,{ts},6*HOUR,ts+HOUR-1));
  assert(!fresh(r,{ts},6*HOUR,ts+HOUR));
  assert(!fresh(r,{ts},6*HOUR,ts-1));
  assert(!fresh(r,{ts:ts-7*HOUR},6*HOUR,ts-HOUR));
 }
});

test('A successful longer forecast replaces an earlier error without a repeat request',async t=>{
 const r=japan[0],calls=[];
 t.mock.method(Date,'now',()=>seed(r).ts);
 t.mock.method(globalThis,'fetch',async url=>{
  calls.push(url);
  if(calls.length===1)throw Error('offline');
  return {ok:true,json:async()=>point(r,0,15)};
 });
 await load([r],0,7,()=>{});
 assert(entry(r,0,7).error);
 await load([r],0,15,()=>{});
 await load([r],0,7,()=>{});
 assert.equal(calls.length,2);
 assert.equal(entry(r,0,7).error,false);
 assert.equal(entry(r,0,7).origin,'在线更新');
});
