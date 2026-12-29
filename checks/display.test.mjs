import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {resorts} from '../docs/catalog.js';
import {flag,flagSymbols} from '../docs/flags.js';
import {country} from '../docs/weather.js';
import {placeEn,noteEn} from '../docs/locations.js';


test('Resort names, places and notices are available in English',()=>{
  for(const r of resorts){
    assert(r.en?.trim(),r.id);
    for(const label of [r.en,placeEn(r.region),placeEn(r.group),placeEn(r.place),noteEn(r.note)]){
      assert.doesNotMatch(label,/\p{Script=Han}/u,r.id+' '+label);
    }
  }
});

test('Resorts are identified by name and notices are accessible in both languages',()=>{
  const read=path=>readFileSync(new URL('../docs/'+path,import.meta.url),'utf8');
  const app=read('app.js'),locale=read('locale.js');
  assert.doesNotMatch(app+read('style.css'),/resortLogo|resort-logo|logos\/marks/);
  assert.match(read('index.html'),/data-dialog="about"/);
  assert.match(locale,/免责声明与相关协议/);
  assert.match(locale,/Disclaimer & licences/);
  assert.match(locale,/OpenStreetMap contributors/);
  assert.doesNotMatch(read('index.html'),/id="purpose"|id="source"|免费公益|MIT 开源/);
});

test('The bilingual disclaimer includes the complete repository licence',()=>{
  const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8').replaceAll('\r\n','\n');
  const locale=read('docs/locale.js');
  assert.equal(locale.split('${mit}').length,3);
  assert(locale.includes(read('LICENSE').trim()));
  assert(locale.includes('blob/main/LICENSE'));
});

test('Every ski area has the correct local flag with a localized country label',()=>{
 const ids={'美国':'us','加拿大':'ca','日本':'jp'};
 for(const r of resorts){
  const name=country(r),en=placeEn(name);
  const markup=flag(name,en);
  assert(ids[name],r.id);
  assert(markup.includes('href="#flag-'+ids[name]+'"'),r.id);
  assert(markup.includes('aria-label="'+en+'"'),r.id);
 }
 assert.equal(flag('',''),'');
 assert.equal(flagSymbols.match(/href="#us-star"/g).length,50);
 assert.doesNotMatch(flagSymbols,/https?:\/\//);
});
