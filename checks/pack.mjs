import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
import {resorts} from '../docs/catalog.js';
import {validate,archiveKey} from '../docs/weather.js';
const base=process.argv[2];
if(!base)throw Error('Expected a directory of Open-Meteo JSON snapshots.');
mkdirSync('docs/seed',{recursive:true});
const groups=new Map();
for(const [i,r] of resorts.entries()){
 const key=archiveKey(i);
 if(!groups.has(key))groups.set(key,{});
 const {raw,ts}=JSON.parse(readFileSync(base+'/'+r.id+'.json'));
 groups.get(key)[r.id]=validate(r,raw,ts);
}
for(const [key,map] of groups)writeFileSync('docs/seed/'+key,gzipSync(JSON.stringify(map),{level:9}));
