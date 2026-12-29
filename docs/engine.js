import {ids,western,num,HOUR,vars,dateAt,epoch,local} from './weather.js?v=5';
export function median(xs) {
  const good=xs.filter(num).sort((a,b)=>a-b);
  const n=good.length;
  return n?(good[(n-1)>>1]+good[n>>1])/2:null;
}
export const max=xs=>xs.some(num)?Math.max(...xs.filter(num)):null;
export const min=xs=>xs.some(num)?Math.min(...xs.filter(num)):null;
export const sum=xs=>xs.length&&xs.every(num)?xs.reduce((a,b)=>a+b,0):null;
const seq=(a,b,fn)=>Array.from({length:b-a},(_,i)=>fn(i+a));

// Compute a period for each model first. An incomplete snowfall series is not a zero.
export function series(record,r,ts,ratio=7){
  const h=record.hourly;
  const models=ids(western(r)).map(id=>vars.map(k=>h[k+'_'+id]||[]));
  const aggregate=(v,i,fn=median)=>fn(models.map(m=>m[v][i]));
  const snow=(a,b)=>models.map(m=>b>m[0].length-1||a<0?null:sum(seq(a+1,b+1,i=>num(m[0][i])?m[0][i]*ratio/7:null)));
  const temp=i=>aggregate(1,i),wind=i=>aggregate(2,i),gust=i=>aggregate(3,i,max);
  const peak=(a,b,f)=>max(seq(a,b,f));
  function sky(a,b){
    const codes=seq(a,b,i=>models.map(m=>m[4][i])).flat().filter(num);
    const counts={};
    for(const c of codes){
      const k=c>=95?'storm':c>=85||c>=71&&c<=77?'snow':c>=51?'rain':c>=45?'fog':c>=3?'cloud':c>=1?'part':'sun';
      counts[k]=(counts[k]||0)+1;
    }
    return Object.keys(counts).sort((a,b)=>counts[b]-counts[a])[0]||'na';
  }
  function period(a,b){
    const totals=snow(a,b);
    const temps=seq(a,b,temp);
    return {totals,snow:median(totals),lo:min(temps),hi:max(temps),temp:temp(a),
       wind:peak(a,b,wind),gust:peak(a+1,b+1,gust),sky:sky(a+1,b+1)};
  }
  const start=Date.parse(h.time[0]+'Z');
  const today=local(r,ts).slice(0,10);
  const pos=(n,hour=0)=>(epoch(r,dateAt(today,n),hour)-start)/HOUR;
  const clock=i=>Number(local(r,start+i*HOUR).slice(11,13));
  const now=Math.floor((ts-start)/HOUR);
  function day(n){
    const a=pos(n),b=pos(n+1),morning=pos(n,8),close=pos(n,16);
    return {...period(a,b),date:dateAt(today,n),night:median(snow(pos(n-1,16),morning)),
      skiWind:peak(morning,close+1,wind),skiGust:peak(morning+1,close+1,gust),sky:sky(morning+1,close+1)};
  }
  function split(n,step){
    const a=pos(n),end=pos(n+1);
    const parts=[];
    for(let i=a;i<end;i+=step){
      const b=Math.min(end,i+step);
      parts.push({hour:clock(i),end:b===end?24:clock(b),...period(i,b)});
    }
    return parts;
  }
  return {now,pos,day,period,snow,days:seq(0,15,day),split};
}
export function summary(days){
 const peak=max(days.map(d=>d.snow));
 return {
  total:sum(days.map(d=>d.snow)),
  peak,peakDay:peak>0?days.find(d=>d.snow===peak).date:null,
  gust:max(days.map(d=>d.skiGust)),wind:max(days.map(d=>d.skiWind)),
  lo:min(days.map(d=>d.lo)),hi:max(days.map(d=>d.hi)),
  start:days[0].date,end:days.at(-1).date
 };
}
