import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {resorts} from '../docs/catalog.js';
import {resortLogo} from '../docs/logos.js';
import {placeEn,noteEn} from '../docs/locations.js';

const sources=JSON.parse(readFileSync(new URL('../docs/logo-sources.json',import.meta.url),'utf8'));

test('Resort names, places and notices are available in English',()=>{
  for(const r of resorts){
    assert(r.en?.trim(),r.id);
    for(const label of [r.en,placeEn(r.region),placeEn(r.group),placeEn(r.place),noteEn(r.note)]){
      assert.doesNotMatch(label,/\p{Script=Han}/u,r.id+' '+label);
    }
  }
});

test('Every resort logo has a distinct documented slot, and unverified resorts stay text-only',()=>{
  const slots=new Set(),sheets=new Set();
  for(const r of resorts){
    const item=sources[r.id],html=resortLogo(r);
    if(!item){
      assert.equal(html,'',r.id);
      continue;
    }
    const {page,asset,slot}=item;
    assert.equal(new URL(page).protocol,'https:',r.id);
    assert.equal(new URL(asset).protocol,'https:',r.id);
    assert(Number.isInteger(slot)&&slot>=0&&!slots.has(slot),r.id);
    slots.add(slot);
    const sheet='marks-'+Math.floor(slot/30)+'.png';
    sheets.add(sheet);
    assert(html.includes('./logos/'+sheet),r.id);
    assert(html.includes('background-position:'+slot%5*25+'% '+Math.floor(slot/5)%6*20+'%'),r.id);
  }
  assert.equal(slots.size,Object.keys(sources).length);
  for(const sheet of sheets){
    const png=readFileSync(new URL('../docs/logos/'+sheet,import.meta.url));
    assert.equal(png.toString('ascii',1,4),'PNG');
    assert.equal(png.readUInt32BE(16),960);
    assert.equal(png.readUInt32BE(20),576);
  }
});

test('Brighton and APPI use the resort header marks',()=>{
  assert.equal(new URL(sources.brighton.page).hostname,'www.brightonresort.com');
  assert.match(sources.brighton.asset,/\/brighton\/40b26058aaed08458906eb3ad435357ec0d119be-/);
  assert.equal(new URL(sources.appi.asset).hostname,'www.appi.co.jp');
  assert.match(sources.appi.asset,/\/appi-logo-main\.svg$/);
});
