// One set of local vector symbols, shared by the picker, the chart and the detail view.
// The stars are laid out on nine alternating rows of six and five.
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const stripes=repeat(7,i=>`<rect y="${i*200/13}" width="190" height="${100/13}"/>`);
const stars=repeat(9,y=>repeat(y%2?5:6,x=>
 `<use href="#us-star" x="${(2*x+1+y%2)*76/12}" y="${(y+1)*70/13}"/>`));
const leaf='M100 6 93.2 19.2Q92.3 21 90.5 20L83.4 16.2 87.5 37.1Q88 40.5 85.4 38.3L76.4 28 74.7 33.2Q74.2 35 72.4 34.5L58.9 31.6 62.4 44.3Q63 46.1 61.6 46.9L56.1 49.1 78.4 67.4Q80 68.7 79.2 70.8L77.3 76.1 97.3 73.6Q99 73.4 98.8 75.3L98 94H100Z';
export const flagSymbols=`<svg aria-hidden="true" width="0" height="0" style="position:absolute"><defs>
 <symbol id="flag-jp" viewBox="0 0 150 100"><path fill="white" d="M0 0H150V100H0Z"/><circle fill="#bc002d" cx="75" cy="50" r="30"/></symbol>
 <symbol id="flag-ca" viewBox="0 0 200 100"><path fill="white" d="M0 0H200V100H0Z"/>
  <g fill="#f00"><path d="M0 0H50V100H0ZM150 0H200V100H150Z"/><path d="${leaf}"/><path transform="translate(200 0) scale(-1 1)" d="${leaf}"/></g></symbol>
 <path id="us-star" fill="white" d="M0-3.08 .69-.95 2.93-.95 1.12.36 1.81 2.49 0 1.18-1.81 2.49-1.12.36-2.93-.95-.69-.95Z"/>
 <symbol id="flag-us" viewBox="0 0 190 100"><path fill="white" d="M0 0H190V100H0Z"/><g fill="#b31942">${stripes}</g>
  <rect fill="#0a3161" width="76" height="${700/13}"/>${stars}</symbol>
</defs></svg>`;

const flags=new Map([['美国',['us',190]],['日本',['jp',150]],['加拿大',['ca',200]]]);
export function flag(name,label){
 const spec=flags.get(name);
 if(!spec)return '';
 const [code,width]=spec;
 return `<svg class="flag" role="img" aria-label="${label}" viewBox="0 0 ${width} 100"><title>${label}</title><use href="#flag-${code}"/></svg>`;
}
