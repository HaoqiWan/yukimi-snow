import {test} from 'node:test';
import assert from 'node:assert/strict';
import {unitSystem} from '../docs/units.js';

const metric=unitSystem(),imperial=unitSystem(true);
const labels=u=>[u.snowUnit,u.windUnit,u.tempUnit,u.heightUnit];
const close=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-12,`${actual} != ${expected}`);

test('metric is the default and keeps unrounded measurements',()=>{
  assert.deepEqual(labels(metric),['cm','km/h','°C','m']);
  assert.equal(metric.snow(0.001),0.001);
  assert.equal(metric.wind(39.99),39.99);
  assert.equal(metric.temp(-14.6),-14.6);
  assert.equal(metric.height(1879.35),1879.35);
});

test('imperial uses exact distance definitions, preserves trace snow and offsets temperatures',()=>{
  assert.deepEqual(labels(imperial),['in','mph','°F','ft']);
  close(imperial.snow(2.54),1);
  close(imperial.snow(0.001),0.0003937007874015748);
  close(imperial.wind(1.609344),1);
  close(imperial.wind(40),24.85484768949336);
  close(imperial.height(304.8),1000);
  close(imperial.height(1),3.280839895013123);
  assert.equal(imperial.temp(-40),-40);
  assert.equal(imperial.temp(0),32);
  close(imperial.temp(-4.1),24.62);
});

test('both unit systems preserve real zero and return null for missing or invalid inputs',()=>{
  for(const u of [metric,imperial]){
    for(const fn of [u.snow,u.wind,u.height,u.temp]){
      for(const value of [undefined,null,NaN,Infinity,-Infinity,'0','',false,{},[]]){
        assert.equal(fn(value),null);
      }
      assert.equal(fn(0),fn===imperial.temp?32:0);
    }
  }
});
