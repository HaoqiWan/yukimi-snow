export const levels=['山顶','山腰','山脚'];
export const names=us=>['ECMWF IFS',us?'德国 ICON':'日本 JMA','美国 GFS'];
export const ids=us=>['ecmwf_ifs',us?'icon_seamless':'jma_seamless','gfs_seamless'];
const vars=['snowfall','temperature_2m','wind_speed_10m','wind_gusts_10m','weather_code'];
export const country=r=>r.country||(r.place==='犹他州'?'美国':'日本');
export const western=r=>country(r)!=='日本';
export const zone=r=>r.tz||(r.place==='犹他州'?'America/Denver':'Asia/Tokyo');
const fixedZones={'America/Vancouver':'Etc/GMT+7','America/Edmonton':'Etc/GMT+6','America/Dawson_Creek':'Etc/GMT+7'};
export const short=r=>({'America/Vancouver':'PCT','America/Edmonton':'ABT','America/Dawson_Creek':'MST','America/Phoenix':'MST','America/Los_Angeles':'PT','America/Anchorage':'AKT','America/Juneau':'AKT','America/Denver':'MT','America/Boise':'MT','Asia/Tokyo':'JST'}[zone(r)]||zone(r).split('/').pop().replaceAll('_',' '));
export const HOUR=3600000;
export const num=Number.isFinite;
export const pts=r=>r.points||[r.top,Math.round((r.top+r.base)/2),r.base].map(h=>[r.lat,r.lon,h]);
const formats={};
export function local(r,ts=Date.now()){
 const region=(ts>=Date.UTC(2026,2,9)&&fixedZones[zone(r)])||zone(r);
 formats[region]??=new Intl.DateTimeFormat('sv-SE',{timeZone:region,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
 const parts=Object.fromEntries(formats[region].formatToParts(ts).map(p=>[p.type,p.value]));
 return parts.year+'-'+parts.month+'-'+parts.day+'T'+parts.hour+':'+parts.minute;
}

export const dateAt=(day,n)=>new Date(Date.parse(day+'T00:00Z')+n*24*HOUR).toISOString().slice(0,10);
export function epoch(r,day,h=0){
 const target=Date.parse(day+'T00:00Z')+h*HOUR;
 let value=target;
 for(let iter=0;iter<3;iter++){
   const diff=target-Date.parse(local(r,value)+'Z');
   if(!diff)break;
   value+=diff;
 }
 return value;
}
// The browser requests one elevation. Offline fixtures contain all three.
function selected(r,level){
 if(level===null)return pts(r);
 if(![0,1,2].includes(level))throw Error('未知海拔');
 return [pts(r)[level]];
}
// Two past UTC days cover overnight snow. One extra forecast day covers
// local midnight in western time zones, including the final accumulation.
function forecastDays(days){
 if(![7,15].includes(days))throw Error('预报范围异常');
 return days+1;
}
export function api(list,level=null,days=15){
 const points=list.flatMap(r=>selected(r,level));
 if(!list.length||list.some(r=>western(r)!==western(list[0])))throw Error('不能合并不同模式');
 return 'https://api.open-meteo.com/v1/forecast?'+new URLSearchParams({
  latitude:points.map(a=>a[0]),longitude:points.map(a=>a[1]),elevation:points.map(a=>a[2]),
  hourly:vars,models:ids(western(list[0])),timezone:'GMT',wind_speed_unit:'kmh',temperature_unit:'celsius',
  precipitation_unit:'mm',past_days:2,forecast_days:forecastDays(days)
 });
}
export function validate(r,raw,ts,level=null,days=15) {
  const points=selected(r,level);
  const hours=(2+forecastDays(days))*24;
  if(!Array.isArray(raw)||raw.length!==points.length||!num(ts))throw Error('预报点数量异常');
  const start=Math.floor(ts/86400000)*86400000-48*HOUR;
  const expected=Array.from({length:hours},(_,i)=>new Date(start+i*HOUR).toISOString().slice(0,16));
  for (const [i,rec] of raw.entries()) {
    const h=rec?.hourly;
    if(rec?.utc_offset_seconds!==0||rec.elevation!==points[i][2]||h?.time?.length!==hours||
      expected.some((k,j)=>k!==h.time[j])) throw Error('数据时间或海拔不符');
    for(const key of vars.slice(0,3)){
      if(!ids(western(r)).some(id=>h[key+'_'+id]?.slice(48,72).some(num)))throw Error('核心预报数据暂缺');
    }
    for (const id of ids(western(r))) for(const [n,key] of vars.entries()) {
      const field=key+'_'+id, arr=h[field];
      if(!arr?.some(num))continue;
      if(arr.length!==hours||rec.hourly_units?.[field]!==['cm','°C','km/h','km/h','wmo code'][n])
        throw Error('单位或时次不符');
    }
  }
  return {ts,raw};
}
export {vars};
export const archiveKey=i=>'snow-'+Math.floor(i/10)+'.bin';
