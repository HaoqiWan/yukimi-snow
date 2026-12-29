import {api,validate,local,HOUR,archiveKey} from './weather.js?v=2';
import {resorts} from './catalog.js?v=2';

export const read=key=>{try{return JSON.parse(localStorage.getItem(key))}catch{return null}};
export const save=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value))}catch{}};
const key=r=>'yukimi-15-v2-'+r.id;
const entries=new Map(),packs=new Map();
export function entry(r){
 if(!entries.has(r.id)){
   const v=read(key(r));
   let data=null;
   if(v&&v.ts<=Date.now()){
    try{data=validate(r,v.raw,v.ts)}catch{}
   }
   entries.set(r.id,{data,loading:false,error:false,origin:data?'缓存':''});
 }
 return entries.get(r.id);
}
export function fresh(r,d,age=HOUR/2){
 return !!d&&Date.now()-d.ts<age&&local(r).slice(0,10)===local(r,d.ts).slice(0,10);
}
async function request(url,zip,signal){
 const response=await fetch(url,{signal,credentials:'omit',cache:zip?'default':'no-store'});
 if(!response.ok)throw Error('HTTP '+response.status);
 if(!zip)return response.json();
 return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json();
}
async function snapshot(r){
 const archive=archiveKey(resorts.indexOf(r));
 if(!packs.has(archive)){
   const c=new AbortController(),t=setTimeout(()=>c.abort(),10000);
   const p=request('./seed/'+archive,true,c.signal).finally(()=>{clearTimeout(t);packs.delete(archive)});
   packs.set(archive,p);
 }
 const v=(await packs.get(archive))[r.id];
 return validate(r,v.raw,v.ts);
}
export async function load(r,change,force=false){
 const item=entry(r);
 if(item.loading||!force&&fresh(r,item.data)&&!item.error)return;
 item.loading=true;item.error=false;
 const initial=!item.data?snapshot(r).then(v=>{
  if(!item.data&&fresh(r,v,3*HOUR)){item.data=v;item.origin='内置预报';change(r)}
  return v;
 }).catch(()=>null):null;
 const controller=new AbortController(),t=setTimeout(()=>controller.abort(),20000);
 try{
  const raw=await request(api([r]),false,controller.signal);
  item.data=validate(r,raw,Date.now());item.origin='在线更新';
  save(key(r),item.data);
 }catch{
  const backup=await initial;
  if(!item.data&&backup){item.data=backup;item.origin='内置预报'}
  item.error=true;
 }finally{
  clearTimeout(t);item.loading=false;change(r);
 }
}
