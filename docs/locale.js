import {read,save} from './store.js?v=5';

const locale=new URLSearchParams(location.search).get('lang');
export let en=(['zh','en'].includes(locale)?locale:read('yukimi-lang'))==='en';
export const t=(zh,english)=>en?english:zh;
export const resortName=r=>en?r.en:r.name;
export function changeLanguage(){
 en=!en;
 save('yukimi-lang',en?'en':'zh');
 applyLanguage();
}
export function applyLanguage(){
 const $=q=>document.querySelector(q);
 const aria=(q,label)=>$(q).setAttribute('aria-label',label);
 const help=t('预报说明','Forecast guide');
 document.documentElement.lang=t('zh-CN','en');
 aria('#home',t('YUKIMI 首页','YUKIMI home'));
 $('#language b').textContent=t('EN','中文');
 $('#language').lang=t('en','zh-CN');
 aria('#language',t('Switch to English','切换到中文'));
 $('#language').title=t('Switch to English','切换到中文');
 aria('#guide',help);
 $('#guide span').textContent=$('#methodtitle').textContent=help;
 $('#refresh').title=t('重新获取预报','Refresh forecast');
 aria('#refresh',$('#refresh').title);
 $('.primary span').textContent=t('添加雪场','Add resort');
 document.querySelectorAll('[data-close]').forEach(b=>b.setAttribute('aria-label',t('关闭','Close')));
 $('#chooseTitle').textContent=t('添加雪场','Add resort');
 aria('#query',t('搜索雪场','Search resorts'));
 $('#query').placeholder=t('输入中文、英文或日文名称','Search in English, Chinese or Japanese');
 aria('#area',t('筛选地区','Filter by region'));
 $('footer span').innerHTML=t('气象数据由 ','Weather by ')+
  '<a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo</a>'+
  t(' 提供','')+' · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a> · '+
  t('经时段汇总','Aggregated by YUKIMI')+' · '+link('https://www.openstreetmap.org/copyright','© OpenStreetMap contributors');
 $('#legal').textContent=$('#aboutTitle').textContent=t('免责声明与相关协议','Disclaimer & licences');
 $('#about .read').innerHTML=about();
 $('#method .read').innerHTML=(en?guideEn:guideZh)+'<p id="origin"></p><p><a id="raw" target="_blank" rel="noopener"></a></p>';
}

const guideEn=`
  <h3>Comparing resorts</h3>
  <p>Each resort has one row. All bars share a scale. Blue labels show the most new snow in each column and purple labels show the most overnight snow. Ties are highlighted together when there are at least two different readings. Select a date to compare time slots, or a cell for that resort’s day.</p>
  <h3>Reading the three bars</h3>
  <p>Switch between daily and 8-hour bars for new snow. The number always shows the daily forecast. The three bars represent 00–08, 08–16 and 16–24 in local time. The first block can last 7 or 9 hours on a daylight saving transition. Medians are computed separately, so the three blocks may not add up to the daily figure.</p>
  <h3>Weather data</h3>
  <p>Open-Meteo provides hourly data from <a href="https://open-meteo.com/en/docs/ecmwf-api" target="_blank" rel="noopener">ECMWF IFS</a> and <a href="https://open-meteo.com/en/docs/gfs-api" target="_blank" rel="noopener">GFS</a>, plus <a href="https://open-meteo.com/en/docs/jma-api" target="_blank" rel="noopener">JMA</a> in Japan or <a href="https://open-meteo.com/en/docs/dwd-api" target="_blank" rel="noopener">ICON</a> in North America. Times show when data was fetched. Model runs and forecast horizons vary. Some hours are interpolated. Only GFS may cover the full period.</p>
  <h3>Snow-to-liquid ratio</h3>
  <p>Snowfall is summed for each model before taking the median across complete forecasts. Missing hours exclude a model from that period. New snow is forecast snowfall before settling, drifting or melting.</p>
  <div class="ratios" id="ratios"></div>
  <p>The default 7:1 ratio converts <span id="ratioExample"></span>. Changing the ratio adjusts all snowfall amounts using the same water equivalent.</p>
  <h3>Dates and local time</h3>
  <p>Each day runs from midnight to midnight. Overnight snow runs from 16:00 the previous day to 08:00, overlapping the daily forecast. Each resort starts on its own local date. The chart may have an extra column across time zones. Stripes mark times outside a forecast window. A dash means data is unavailable. Past hours are model estimates, not observations.</p>
  <h3>Wind and lifts</h3>
  <p>Daytime wind covers 08:00–16:00. Temperature and wind speed use hourly medians. Gusts use the highest available model value, with orange at <span id="windLimit"></span> and above. JMA provides no gusts. Icons show the most common conditions in the period.</p>
  <p>Three reference elevations are used per resort. Elevation primarily affects temperature. Model grids may not distinguish nearby slopes, and actual winds along lifts can vary. Check the resort website for lift status and access restrictions.</p>
  <h3>Resort information</h3>
  <p>Sources include <a href="https://www.skiutah.com/resorts" target="_blank" rel="noopener">Ski Utah</a>, <a href="https://www.snowjapan.com/" target="_blank" rel="noopener">SnowJapan</a> and resort websites. Geographic data and licence details appear under Disclaimer &amp; licences.</p>`;

const guideZh=`
  <h3>怎么看对比图？</h3><p>添加雪场后，每行一个雪场，同一张图共用刻度。蓝底和紫底数字分别标出同一列最多的新雪和隔夜雪。只有两场以上有数据且显示值不全相同时才标出，并列时一起显示。点日期比较当天各时段，点雪量柱查看该场当天的详情。</p>
  <h3>三根小柱代表什么？</h3>
  <p>新雪图可在全天和 8 小时之间切换。数字始终表示全天新雪。三根柱从左到右依次对应当地 00–08、08–16、16–24 时，夏令时切换日的第一段可能是 7 或 9 个小时。各时段单独计算，三段相加可能与全天数字不同。</p>
  <h3>数据从哪来？</h3>
  <p>通过 Open-Meteo 读取 <a href="https://open-meteo.com/en/docs/ecmwf-api" target="_blank" rel="noopener">欧洲 ECMWF IFS</a> 和 <a href="https://open-meteo.com/en/docs/gfs-api" target="_blank" rel="noopener">美国 GFS</a> 的逐小时预报。日本另加入 <a href="https://open-meteo.com/en/docs/jma-api" target="_blank" rel="noopener">日本 JMA</a>，北美加入 <a href="https://open-meteo.com/en/docs/dwd-api" target="_blank" rel="noopener">德国 ICON</a>。页面显示的是获取时间，模式起报时间各不相同。各模式可预报的时长不同。远期有时只剩 GFS 一套完整结果，部分小时由较粗的时间间隔插值得出。</p>
  <h3>新雪与雪水比</h3>
  <p>先按模式累计时段降雪，再取可用结果的中位数。缺小时的模式不参与该时段累计。各时段中位数相加可能与全天值不同。模式范围仅表示预报分歧。新雪是预计降雪厚度，未扣除压实、吹移和融化。</p>
  <div class="ratios" id="ratios"></div>
  <p>默认用接口的 7∶1 换算，<span id="ratioExample"></span>。其余选项用同一雪水当量做假设换算，便于比较松雪厚度。调整会影响全站雪量。</p>
  <h3>如何看日期？</h3>
  <p>按雪场所在地的时区和夏令时规则，全天为 0 点到次日 0 点。隔夜新雪从前一天 16 点算到当日 8 点，与全天有重叠。每个雪场从当地今天起预报 7 或 15 天。对比时，同一列是相同的当地日期或时段。各地今天不同，日期轴会多一列。斜纹表示该时段不在预报范围内，短横线表示缺少数据。当天已过时段也用模式值，不能当作实测积雪。</p>
  <h3>风况与缆车</h3>
  <p>日间取 08:00–16:00 的近地 <span id="windHeight"></span> 网格风。气温、风速逐时取中位数，阵风取可用模式中的最大值，JMA 缺少阵风。天气图标表示时段内最常出现的天气类型。橙色标出达到 <span id="windLimit"></span> 的阵风，仅作风况提示。</p>
  <p>每个雪场按代表坐标查询山顶、山腰和山脚三个参考海拔，山顶指滑雪区上部，部分最高点需徒步抵达。海拔会影响气温估算，不保证风和降雪能分辨相邻山坡。同一格点可能有相同结果。这里没有用本地气象站纠偏，网格风与缆车沿线风况会有差异。缆车开停请查雪场公告。</p>
  <h3>雪场资料</h3><p>参考 <a target="_blank" rel="noopener" href="https://www.skiutah.com/resorts">Ski Utah</a>、<a target="_blank" rel="noopener" href="https://www.snowjapan.com/">SnowJapan</a> 和雪场官网。地理数据来源及许可见「免责声明与相关协议」。雪场收录不代表开放，设施与雪具限制以官网为准。</p>`;
const repo='https://github.com/HaoqiWan/yukimi-snow';
const link=(href,text)=>'<a href="'+href+'" target="_blank" rel="noopener">'+text+'</a>';
const mitText=`MIT License

Copyright (c) 2026 HaoqiWan

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`.replace(/([^\n])\n(?=[^\n])/g,'$1 ');

function about(){
 const license=link(repo+'/blob/main/LICENSE',t('GitHub 上的协议原文','View licence on GitHub'));
 const mit=`<details><summary>${t('MIT 协议全文（英文）','Full MIT licence')}</summary>
  <p class="license" lang="en">${mitText}</p></details>
  <p>${link(repo,t('项目源码','Source code'))} · ${license}</p>`;
 const notices=link(repo+'/blob/main/THIRD_PARTY_NOTICES.md',t('第三方声明','Third-party notices'));
 const terms=link('https://open-meteo.com/en/terms','Open-Meteo');
 const host=link('https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages','GitHub Pages');
 const data=link('https://creativecommons.org/licenses/by/4.0/','CC BY 4.0');
 const catalog=link('./catalog.js',t('雪场目录','Resort database'));
 const odbl=link('https://opendatacommons.org/licenses/odbl/1-0/','ODbL 1.0');
 const credits=[
  ['https://openskidata.org/#license','OpenSkiData'],['https://openskimap.org/','OpenSkiMap'],
  ['https://www.openstreetmap.org/copyright','© OpenStreetMap contributors'],
  ['https://skimap.org/','Skimap.org'],['https://whosonfirst.org/',"Who’s On First"],
  ['https://mapterhorn.com/','© Mapterhorn']
 ].map(a=>link(...a)).join(' · ');
 const contact=link(repo+'/issues','GitHub Issues');
 return (en?`
  <h3>For learning only</h3>
  <p>YUKIMI is a free, ad-free, independent open-source project. Resort names identify locations. Listing a resort does not imply a partnership, sponsorship or endorsement.</p>
  <h3>Forecasts and responsibility</h3>
  <p>Snowfall, wind and temperature are model estimates. Actual conditions may differ. Check the date and retrieval time, especially for saved forecasts. For trip and safety decisions, consult current local weather warnings, avalanche bulletins, road reports and resort notices.</p>
  <p>We make no guarantee of accuracy, completeness, timeliness or availability. You are responsible for your own decisions. To the extent permitted by law, the operators and contributors accept no liability for losses arising from reliance on this content or service interruptions. Mandatory legal rights and liabilities remain unaffected.</p>
  <h3>MIT licence</h3>
  <p>You may copy, modify, distribute and sell the original code and documentation. Include the copyright and permission notices in all copies or substantial portions. Separate terms apply to third-party data, services, fonts and trademarks.</p>
  ${mit}
  <h3>Privacy</h3>
  <p>No account, device location or advertising trackers are used. Your browser stores settings, resort selections and forecasts locally. You can clear them in site settings. Shared URLs may include resorts, dates and display preferences.</p>
  <p>${host} logs IP addresses for security. Your browser sends the selected resorts’ reference coordinates and elevations to ${terms}. The provider may log IP addresses and requests. See the linked policies for details.</p>
  <h3>Data and third-party licences</h3>
  <p>Weather data from ${terms} (${data}) are combined across models, grouped by local time and converted to your units. The free API is for non-commercial use. Third-party rights remain with their owners.</p>`:`
  <h3>仅供学习与交流</h3>
  <p>YUKIMI 是免费、无广告的公益开源项目，独立运营。雪场名称仅用于识别地点，不代表雪场与本站有合作、赞助或认可关系。</p>
  <h3>预报风险与责任</h3>
  <p>新雪量、风况和气温均为模型估算，可能与实况有较大差异。请核对预报日期和获取时间，尤其是缓存数据。请勿仅凭本站信息作出出行或滑雪安全决策。出发前请查询当地最新气象预警、雪崩公报、道路信息和雪场公告。</p>
  <p>本站不保证内容准确、完整、及时或服务持续可用。使用者应自行判断并对自己的决定负责。在法律允许的范围内，运营者及贡献者对因依赖本站内容或服务中断造成的损失不承担责任。依法不得免除的责任不受本声明影响。</p>
  <h3>MIT 开源协议</h3>
  <p>原创代码和随附文档允许复制、修改、分发及商业使用。提供副本或其中的实质性部分时，请保留版权声明和许可声明。第三方数据、服务、字体及商标另有适用条款。</p>
  ${mit}
  <h3>隐私与本地存储</h3>
  <p>本站无需注册，不读取设备定位，不使用广告跟踪器。浏览器在本地保存雪场列表、显示偏好和预报缓存，可在浏览器中清除本站数据。分享链接可能包含雪场、日期和显示选项。</p>
  <p>${host} 为安全目的记录访问 IP。浏览器将所选雪场的参考坐标和海拔发送给 ${terms} 获取预报，服务方可能记录 IP 和请求信息。详细规则见上述服务方的政策。</p>
  <h3>数据与第三方许可</h3>
  <p>气象数据来自 ${terms}（${data}），本站进行了多模式合成、时段汇总和单位换算。免费接口限非商业使用。第三方材料的权利归各自权利人所有。</p>`)+
  `<p>${catalog} · ${odbl}<br>${credits}</p><p>${notices} · ${contact}</p>`;
}
