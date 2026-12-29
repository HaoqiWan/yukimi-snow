import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {series,median} from '../docs/engine.js';
import {resorts} from '../docs/catalog.js';
import {ids,us,local,epoch,validate,pts,api,HOUR} from '../docs/weather.js';
import {gunzipSync} from 'node:zlib';
const groups=[...new Set(resorts.map(r=>r.region))];
const archives=groups.map((g,i)=>JSON.parse(gunzipSync(readFileSync(new URL('../docs/seed/region-'+i+'.bin',import.meta.url)))));
const seed=r=>structuredClone(archives[groups.indexOf(r.region)][r.id]);
const jp=resorts[0],ut=resorts.find(r=>r.id==='alta');
const close=(x,y)=>assert.ok(Math.abs(x-y)<1e-8,String(x)+' != '+String(y));
test('155 unique entries, 16 in Utah, Salt Lake 4, Hakuba 10, Shiga 18',()=>{
 assert.equal(new Set(resorts.map(r=>r.id)).size,155);
 assert.equal(resorts.filter(us).length,16);
 for(const [key,n] of [['白马山谷',10],['志贺高原',18],['盐湖城',4]])assert.equal(resorts.filter(r=>r.region===key).length,n);
 for(const r of resorts){
  assert.ok(r.top>r.base&&r.base>0&&/^https:/.test(r.lift));
  for(const [lat,lon,el] of pts(r)){
   assert.ok(lat>33&&lat<46&&(us(r)?lon>-115&&lon<-109:lon>130&&lon<146));
   assert.ok(el>=r.base&&el<=r.top);
  }
 }
 assert.throws(()=>api([ut,jp]));
});
test('Seven local days for all 465 forecast points, correct precipitation end times',()=>{
 for(const r of resorts){
  const {ts,raw}=seed(r);
  validate(r,raw,ts);
  for(const record of raw){
   const s=series(record,r,ts);
   assert.equal(s.days.length,7);
   assert.equal(s.days[0].date,local(r,ts).slice(0,10));
   assert.equal(s.split(0,3).length,8);
   for(const [i,d] of s.days.entries()){
    assert.ok([d.snow,d.night,d.hi,d.lo,d.skiWind,d.skiGust].every(Number.isFinite),r.id);
    const a=s.pos(i),b=s.pos(i+1);
    for(const [j,id] of ids(us(r)).entries()){
     const values=record.hourly['snowfall_'+id].slice(a+1,b+1);
     if(values.every(Number.isFinite))close(d.totals[j],values.reduce((x,y)=>x+y,0));
     else assert.equal(d.totals[j],null);
    }
    close(d.snow,median(d.totals));
   }
  }
 }
});
test('Local time across New Year and both Utah daylight saving transitions',()=>{
 const t=Date.parse('2026-12-31T15:00Z');
 assert.equal(local(jp,t),'2027-01-01T00:00');assert.equal(local(ut,t),'2026-12-31T08:00');
 for(const [date,len] of [['2027-03-14',23],['2027-11-07',25]]){
  const ts=epoch(ut,date,10),record=seed(ut).raw[0];
  record.hourly.time[0]=new Date(ts-48*HOUR).toISOString().slice(0,16);
  for(const id of ids(true))record.hourly['snowfall_'+id].fill(1);
  const s=series(record,ut,ts);
  assert.equal(s.split(0,1).length,len);close(s.days[0].snow,len);close(s.days[0].night,len-8);
 }
});
test('Missing snowfall excludes model, missing never counts as zero',()=>{
 const {raw,ts}=seed(jp),r=raw[0],s=series(r,jp,ts),a=s.pos(0);
 for(const [i,id] of ids(false).entries()){
   const v=r.hourly['snowfall_'+id];v.fill(0);v[a+1+i]=i+1;
 }
 close(s.day(0).snow,2);
 r.hourly.snowfall_gfs_seamless[a+24]=null;
 close(s.day(0).snow,1.5);
 for(const id of ids(false))r.hourly['snowfall_'+id][a+24]=null;
 assert.equal(s.day(0).snow,null);
 assert.equal(s.day(1).snow,0);
});
test('Overnight boundary, snow ratio and daytime gust window',()=>{
 const {raw,ts}=seed(jp),r=raw[0],s=series(r,jp,ts),a=s.pos(0);
 for(const id of ids(false)){
  const arr=r.hourly['snowfall_'+id];
  arr.fill(0);arr[a-8]=100;arr[a-7]=1;arr[a+8]=2;arr[a+9]=100;
 }
 close(s.day(0).night,3);close(series(r,jp,ts,15).days[0].night,3*15/7);
 for(const id of ['ecmwf_ifs','gfs_seamless']){
  const v=r.hourly['wind_gusts_10m_'+id];
  v.fill(0);v[a+8]=80;v[a+16]=35;v[a+17]=70;
 }
 r.hourly.wind_gusts_10m_ecmwf_ifs[a+9]=41;
 assert.equal(s.day(0).skiGust,41);assert.equal(s.day(0).gust,80);
});
test('Reject invalid time axes, altitude or units',()=>{
 const {raw,ts}=seed(jp);
 assert.throws(()=>validate(jp,raw,ts+86400000));
 assert.throws(()=>validate(ut,raw,ts));
 raw[0].hourly_units.wind_speed_10m_ecmwf_ifs='mph';
 assert.throws(()=>validate(jp,raw,ts));
});
