const paths={
  globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M2.5 12h19"/>',
  plus:'<path d="M5 12h14M12 5v14"/>',
  mountain:'<path d="M2 20 10 4l4 7 2-3 6 12H2Zm5-10 3 2 2-2"/>',
  back:'<path d="m10 5-7 7 7 7M4 12h17"/>',
  arrow:'<path d="m9 5 7 7-7 7"/>',
  external:'<path d="M7 17 18 6M7 6h11v11"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4m8-4v4"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.4"/>',
  sync:'<path d="M20 10a8.2 8.2 0 0 0-14-4L3 9m0-5v5h5m-4 5a8.2 8.2 0 0 0 14 4l3-3m0 5v-5h-5"/>',
  pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/>',
  close:'<path d="m6 6 12 12M6 18 18 6"/>',
  down:'<path d="m5 9 7 7 7-7"/>',
  lift:'<path d="m2 7 20-5M12 5v4m-2-5 4-1M4 16v-2q0-5 5-5h6q5 0 5 5v3q0 4-5 4H9q-5 0-5-5Zm0 0h16m-8 0V9"/>',
  snow:'<path d="M12 2v20m-3-17 3 3 3-3M9 19l3-3 3 3M3.4 7l17.2 10M4.5 10.9l4-1.1-1-4m9 12.4-1-4 4-1.1M3.4 17l17.2-10M7.5 18.2l1-4-4-1.1m15-2.2-4-1.1 1-4"/>',
  wind:'<path d="M3 8h10a3 3 0 1 0-3-3M2 12h17a3 3 0 1 0-3-3M5 16h9a3 3 0 1 1-3 3"/>',
  moon:'<path d="M20.8 14.4A9.3 9.3 0 0 1 9.6 3.2a9.1 9.1 0 1 0 11.2 11.2ZM17 3v5m-2.5-2.5h5"/>',
  temp:'<path d="M15 14a5 5 0 1 1-6 0V5a3 3 0 0 1 6 0Z M12 10v7"/><circle cx="12" cy="17.5" r="1.2"/>',
  time:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  trend:'<path d="M4 20V9m8 11V4m8 16v-7"/>',
  gust:'<path d="M3 22V3l9 2h9l-2 3 2 4h-9l-9-2m6-5v6m6-6v7"/>'
};
export const icon=k=>'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[k]+'</svg>';
const sun='<circle cx="20" cy="18" r="7.8" fill="#ffbb39" stroke="#f5a728" stroke-width="1.4"/><path d="M20 4v3m0 22v3m14-14h-3M9 18H6m24-10-2 2m-16 16-2 2m0-20 2 2m16 16 2 2" stroke="#f5a728" stroke-width="2.6" stroke-linecap="round"/>';
const cloud='<path d="M11.1 24A6.2 6.2 0 1 1 11.3 11.6a9.6 9.6 0 0 1 18.4 1.2A5.6 5.6 0 0 1 29.5 24Z" fill="#f8fdff" stroke="#6089ac" stroke-width="1.7"/><path d="M7 19q2 2 7 2h14q4 0 5-3.5Q34 23 29 23H11q-3 0-4-4" fill="#cce4f6"/>';
const chinese={snow:'降雪',rain:'雨',part:'晴间多云',cloud:'多云',sun:'晴',fog:'雾',storm:'雷暴',na:'暂无数据'};
const english={snow:'Snow',rain:'Rain',part:'Partly cloudy',cloud:'Cloudy',sun:'Clear',fog:'Fog',storm:'Thunderstorm',na:'Unavailable'};
const flake=x=>'<path d="M-3 0h6M-1.5-2.6l3 5.2M-1.5 2.6l3-5.2" stroke="#1777df" stroke-width="1.55" stroke-linecap="round" transform="translate('+x+' '+(x===20?34:30)+')"/>';
export function weather(k,en=false){
  const labels=en?english:chinese;
  let body=k==='sun'?sun:k==='na'?'<path d="M14 20h12" stroke="#8192aa" stroke-width="2"/>':
    (k==='part'?'<g transform="translate(14 -1) scale(.65)">'+sun+'</g>':'')+
    '<g transform="translate(0 '+(['cloud','part'].includes(k)?4:0)+')">'+cloud+'</g>'+
    ({snow:[11,20,29].map(flake).join(''),rain:'<path d="m12 28-2 5m11-5-2 5m11-5-2 5" stroke="#1474e5" stroke-linecap="round" stroke-width="2.7"/>',fog:'<path d="M7 29h26M11 34h18" stroke="#8da5b5" stroke-width="2.4"/>',storm:'<path d="M19 20h7l-5 8h5L15 38l3-8h-5Z" fill="#ffa912"/>'}[k]||'');
  return '<svg class="weather" viewBox="0 0 40 40" role="img" aria-label="'+labels[k]+'"><title>'+labels[k]+'</title>'+body+'</svg>';
}
