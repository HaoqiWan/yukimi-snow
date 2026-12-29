import {dateAt,num} from './weather.js?v=2';
import {max} from './engine.js?v=2';

// A null cell is outside that resort's window. A cell with snow:null is a
// forecast period without a complete snowfall estimate. Zero is valid snow.
function timeline(columns,rows){
  return {columns,rows,peak:max(rows.map(row=>max(row.map(cell=>cell?.snow))))};
}

export function snowPercent(value,peak){
  if(!num(value)||!num(peak))return null;
  return peak>0?Math.min(100,Math.max(0,value/peak*100)):0;
}

export function dailyTimeline(seriesList,count){
  const windows=seriesList.map(s=>s?.days.slice(0,count)??[]);
  const latest=windows.map(days=>days[0]?.date).filter(Boolean).sort().at(-1);
  if(!latest)return timeline([],windows);

  // Japan and western North America can differ by one calendar day. Older
  // snapshots may fill matching dates but must not extend the chart further.
  const previous=dateAt(latest,-1);
  const extra=windows.some(days=>days[0]?.date===previous)?1:0;
  const columns=Array.from({length:count+extra},(_,i)=>dateAt(latest,i-extra));
  const rows=windows.map(days=>columns.map(date=>days.find(d=>d.date===date)??null));
  return timeline(columns,rows);
}

function localParts(s,date,step){
  const index=s?.days.findIndex(d=>d.date===date)??-1;
  if(index<0)return [];
  if(step===1||s.pos(index+1)-s.pos(index)===24)return s.split(index,step);

  // On DST transitions, 00–03 can cover 2 or 4 elapsed hours. Keep the local
  // boundaries aligned and aggregate each model before taking its median.
  const cuts=Array.from({length:9},(_,i)=>s.pos(index,i*3));
  return cuts.slice(0,-1).map((a,i)=>({
    hour:i*3,end:(i+1)*3,...s.period(a,cuts[i+1])
  }));
}

export function hourlyTimeline(seriesList,date,step=3){
  if(step!==1&&step!==3)throw new RangeError('Expected a 1 or 3 hour interval');
  const parts=seriesList.map(s=>localParts(s,date,step));
  const columns=[],rows=parts.map(()=>[]);
  for(let hour=0;hour<24;hour+=step){
    const slots=parts.map(row=>row.filter(p=>p.hour===hour));
    const count=Math.max(0,...slots.map(slot=>slot.length));
    for(let i=0;i<count;i++){
      columns.push({hour,end:hour+step,occurrence:i+1});
      rows.forEach((row,r)=>row.push(slots[r][i]??null));
    }
  }
  return timeline(columns,rows);
}
