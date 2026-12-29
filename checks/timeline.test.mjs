import {test} from 'node:test';
import assert from 'node:assert/strict';
import {dailyTimeline,hourlyTimeline,snowPercent,splitEight} from '../docs/timeline.js';
import {series} from '../docs/engine.js';
import {dateAt,HOUR} from '../docs/weather.js';

const windowFrom=(date,snow)=>({
  days:Array.from({length:15},(_,i)=>({date:dateAt(date,i),snow}))
});

test('7 and 15 day rows line up by calendar date across New Year with one shared scale',()=>{
  for(const n of [7,15]){
    const jp=windowFrom('2027-01-01',2),us=windowFrom('2026-12-31',4);
    us.days[2].snow=0;
    us.days[3].snow=null;
    const {columns,rows,peak}=dailyTimeline([jp,null,us],n);
    assert.equal(columns.length,n+1);
    assert.equal(columns[0],'2026-12-31');
    assert.equal(columns[1],'2027-01-01');
    assert.deepEqual(rows[0],[null,...jp.days.slice(0,n)]);
    assert.deepEqual(rows[1],Array(n+1).fill(null));
    assert.deepEqual(rows[2],[...us.days.slice(0,n),null]);
    assert.equal(peak,4);
    assert.equal(snowPercent(rows[0][1].snow,peak),50);
    assert.equal(snowPercent(rows[2][1].snow,peak),100);
    assert.equal(snowPercent(rows[2][2].snow,peak),0);
    assert.equal(snowPercent(rows[2][3].snow,peak),null);
  }
});

test('historical snapshots only contribute overlapping dates and visible snow to the scale',()=>{
  const past=windowFrom('2026-10-01',99),recent=windowFrom('2026-12-30',5);
  recent.days[0].snow=88;
  const current=windowFrom('2027-01-01',1);
  current.days[7].snow=77;
  const {columns,rows,peak}=dailyTimeline([past,current,recent],7);
  assert.deepEqual(columns,current.days.slice(0,7).map(d=>d.date));
  assert.deepEqual(rows[0],Array(7).fill(null));
  assert.deepEqual(rows[2],[...recent.days.slice(2,7),null,null]);
  assert.equal(peak,5);
  assert.equal(dailyTimeline([past],7).peak,99);
});

test('loading, no usable estimates and a dry forecast remain distinct',()=>{
  assert.deepEqual(dailyTimeline([null],7),{columns:[],rows:[[]],peak:null});
  assert.equal(dailyTimeline([windowFrom('2027-01-01',null)],7).peak,null);
  assert.equal(dailyTimeline([windowFrom('2027-01-01',0)],7).peak,0);
  assert.equal(snowPercent(0,0),0);
  assert.equal(snowPercent(null,0),null);
  assert.deepEqual(hourlyTimeline([null],'2027-01-01',1),{columns:[],rows:[[]],peak:null});
});

// Synthetic model: one centimetre for each elapsed hour, including repeated hours.
function forecast(date,tz){
  const ts=Date.parse(date+'T12:00Z');
  const hourly={time:[new Date(ts-48*HOUR).toISOString().slice(0,16)],
    snowfall_gfs_seamless:Array(432).fill(1)};
  return series({hourly},{tz},ts);
}

test('single day uses the requested local date, preserving spring gaps and fall repeats',()=>{
  for(const [date,hours] of [['2027-03-14',23],['2027-11-07',25]]){
    const us=forecast(dateAt(date,-1),'America/Denver'),jp=forecast(date,'Asia/Tokyo');
    const list=[us,jp,forecast(dateAt(date,1),'Asia/Tokyo'),null];
    const {columns,rows}=hourlyTimeline(list,date,1);
    assert.equal(columns.length,Math.max(hours,24));
    assert.equal(rows[0].filter(Boolean).length,hours);
    assert.equal(rows[1].filter(Boolean).length,24);
    assert.ok(rows[2].every(cell=>cell===null)&&rows[3].every(cell=>cell===null));
    if(hours===23){
      assert.equal(rows[0][2],null);
      assert.equal(rows[1][2].hour,2);
    }else{
      assert.deepEqual(columns[2],{hour:1,end:2,occurrence:2});
      assert.equal(rows[0][2].hour,1);
      assert.equal(rows[1][2],null);
    }
    const blocks=hourlyTimeline(list,date,3);
    assert.equal(blocks.columns.length,8);
    assert.deepEqual(blocks.rows[0].map(p=>p.snow),[hours-21,3,3,3,3,3,3,3]);
    assert.deepEqual(blocks.rows[1].map(p=>p.snow),Array(8).fill(3));
    assert.equal(blocks.peak,Math.max(hours-21,3));

    const thirds=hourlyTimeline(list,date,8);
    assert.deepEqual(thirds.columns.map(c=>[c.hour,c.end]),[[0,8],[8,16],[16,24]]);
    assert.deepEqual(thirds.rows[0].map(p=>p.snow),[hours-16,8,8]);
    assert.deepEqual(thirds.rows[1].map(p=>p.snow),[8,8,8]);
    assert.deepEqual(thirds.rows[2],[null,null,null]);
    assert.deepEqual(thirds.rows[3],[null,null,null]);
    assert.equal(thirds.peak,Math.max(hours-16,8));
  }
});

test('8-hour bars aggregate models per interval, distinguishing missing data and zero',()=>{
  const ts=Date.parse('2027-01-01T00:00Z');
  const a=Array(432).fill(0),b=a.slice(),c=a.slice();
  // Start at index 48. The first two models disagree on when snow falls.
  a[49]=6;b[56]=10;c[56]=2;
  a[57]=b[57]=c[57]=null;
  const hourly={time:['2026-12-30T00:00'],snowfall_ecmwf_ifs:a,
    snowfall_jma_seamless:b,snowfall_gfs_seamless:c};
  const s=series({hourly},{tz:'Etc/UTC'},ts);
  let calls=0;
  const counted={...s,period:(a,b)=>{calls++;return s.period(a,b)}};
  assert.deepEqual(splitEight(null,0),[]);
  for(const index of [-1,0.5,15,null])assert.deepEqual(splitEight(counted,index),[]);
  assert.equal(calls,0);
  const parts=splitEight(counted,0);
  assert.deepEqual(parts.map(p=>[p.hour,p.end,p.snow]),[[0,8,6],[8,16,null],[16,24,0]]);
  assert.deepEqual(parts[0].totals,[6,10,2]);
  const chart=hourlyTimeline([counted],'2027-01-01',8);
  assert.deepEqual(chart.rows[0],parts);
  assert.equal(chart.peak,6);
  assert.equal(calls,3);
  assert.equal(splitEight(series({hourly},{tz:'Etc/UTC'},ts,14),0)[0].snow,12);
});
