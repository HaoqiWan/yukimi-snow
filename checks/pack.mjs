import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
import {resorts} from '../docs/catalog.js';
import {validate} from '../docs/weather.js';
const base=process.argv[2];
if(!base)throw Error('Expected a directory of Open-Meteo JSON snapshots.');
mkdirSync('docs/seed',{recursive:true});
for(const [index,region] of [...new Set(resorts.map(r=>r.region))].entries()){
 const map={};
 for(const r of resorts.filter(r=>r.region===region)){
   const {raw,ts}=JSON.parse(readFileSync(base+'/'+r.id+'.json'));
   map[r.id]=validate(r,raw,ts);
 }
 writeFileSync('docs/seed/region-'+index+'.bin',gzipSync(JSON.stringify(map),{level:9}));
}
