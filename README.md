<p align="center"><strong>简体中文</strong> &nbsp; · &nbsp; <a href="README.en.md">English</a> &nbsp; · &nbsp; <a href="README.ja.md">日本語</a></p>

<p align="center">
  <a href="https://haoqiwan.github.io/yukimi-snow/"><img width="100%" src="media/cover.svg" alt="YUKIMI · 日本与北美雪场预报，覆盖 384 个雪场及滑区"></a>
</p>

<p align="center">
  <strong><a href="https://haoqiwan.github.io/yukimi-snow/">打开 YUKIMI ↗</a></strong>
  &nbsp; · &nbsp; <a href="https://haoqiwan.github.io/yukimi-snow/?compare=hakkoda,us-palisades,us-mammoth&amp;days=7&amp;level=mid&amp;bars=8h&amp;lang=zh&amp;units=metric">七日对比</a>
  &nbsp; · &nbsp; <a href="https://haoqiwan.github.io/yukimi-snow/?compare=brighton,appi&amp;days=7&amp;level=mid&amp;bars=8h&amp;lang=en&amp;units=imperial">English · in / °F</a>
  &nbsp; · &nbsp; <a href="#选择雪场">雪场索引</a>
  &nbsp; · &nbsp; <a href="#预报怎么算">预报怎么算</a>
  &nbsp; · &nbsp; <a href="#本地运行">本地运行</a>
</p>

**YUKIMI 是免费、无广告的公益开源项目。** 本站仅供学习交流，项目代码采用 [MIT 许可证](LICENSE)，可用于研究雪量估算与数据可视化。

YUKIMI 把日本、美国和加拿大 **384 个雪场及滑区** 的预报放在同一张图里。第一次打开只显示一个雪场。点 **＋ 添加雪场**，每加一个就多一行。横着看一座山哪天雪大，竖着看同一天哪座山雪多。

<p align="center">
  <a href="https://haoqiwan.github.io/yukimi-snow/?compare=hakkoda,us-palisades,us-mammoth&amp;days=7&amp;level=mid&amp;bars=8h&amp;lang=zh&amp;units=metric"><img width="100%" src="media/compare.jpg" alt="八甲田、太浩湖帕利塞兹和猛犸山的七日新雪预报。每格显示全天新雪量与三个八小时的降雪柱"></a>
  <br>
  <sub>八甲田 · 太浩湖帕利塞兹 · 猛犸山　｜　2026 年 12 月 29 日截图，点图查看最新预报</sub>
</p>

## 读懂一周的雪

**数字看全天，三根柱看时段。** 默认按雪场当地时间分成三段。紫色是凌晨至早上（00–08），蓝色是日间（08–16），青色是傍晚到午夜（16–24）。悬停或用键盘选中一格可看分段雪量，点进去能看分时详情。只关心哪天雪大，切到[全天单柱](https://haoqiwan.github.io/yukimi-snow/?compare=hakkoda,us-palisades,us-mammoth&days=7&level=mid&bars=daily&lang=zh&units=metric)。

同一张图里的柱子共用刻度。**蓝底数字**标出每列新雪最多的雪场，紫底标出隔夜雪最多的雪场。至少两场有数据且显示值有差别时才标注，并列第一会一起标出。阵风达到 40 km/h（约 25 mph）时标橙。

| 想看什么 | 怎么点 |
| :--- | :--- |
| 每天去哪滑 | 选 [7 日对比](https://haoqiwan.github.io/yukimi-snow/?compare=hirafu,happo,rusutsu&days=7)，在新雪、[隔夜雪](https://haoqiwan.github.io/yukimi-snow/?compare=hirafu,happo,rusutsu&days=7&metric=night)和[阵风](https://haoqiwan.github.io/yukimi-snow/?compare=hirafu,happo,rusutsu&days=7&metric=gust)之间切换 |
| 哪个时段下雪 | 点列头的**日期**，一起看各场当天的变化。默认按 8 小时显示，也可细看 3 小时或 1 小时 |
| 某个雪场的详情 | 点**雪场名**看气温、风速和阵风。点**雪量柱**直达该场当天的分时预报。点「全部雪场」回到原列表 |
| 两周内哪几天可能下雪 | 看 [15 日趋势](https://haoqiwan.github.io/yukimi-snow/?compare=ca-whistler,ca-lake-louise,us-palisades&days=15)。手机上可左右滑动，第 8–15 日临近出发再确认 |

<p align="center">
  <a href="https://haoqiwan.github.io/yukimi-snow/?resort=hirafu&amp;days=7"><img src="media/niseko.jpg" width="48%" alt="二世谷七日详情，柱状图显示新雪，折线显示最高和最低气温"></a>
  &nbsp;
  <a href="https://haoqiwan.github.io/yukimi-snow/?resort=hirafu&amp;days=1&amp;step=8"><img src="media/hourly.jpg" width="48%" alt="二世谷分时预报，按八小时查看降雪、气温、风速和阵风"></a>
  <br>
  <sub>二世谷 Grand Hirafu · 七日详情与单日分时预报 · 2026 年 12 月 29 日截图</sub>
</p>

## 语言与单位

说明文档有中文、英文和日文三个版本。网站界面支持中文和英文。

右上角的 **EN / 中文** 与 **公制 / 英制** 可以分别切换。手机上用 **cm / in** 切换整套单位。浏览器会记住选择，也能用链接分享当前显示方式。

| 试用 | 新雪 | 气温 | 风速与阵风 | 海拔 |
| :--- | :---: | :---: | :---: | :---: |
| [中文 · 公制](https://haoqiwan.github.io/yukimi-snow/?compare=hakkoda,us-palisades,us-mammoth&days=7&level=mid&bars=8h&lang=zh&units=metric) | cm | °C | km/h | m |
| [English · Imperial](https://haoqiwan.github.io/yukimi-snow/?compare=brighton,appi&days=7&level=mid&bars=8h&lang=en&units=imperial) | in | °F | mph | ft |

## 选择雪场

可以用中文、英文或日文搜索，也可以按国家和地区筛选。点单场标题可换一座山，点「＋ 添加雪场」保留已有选择，点行尾的 × 移除。列表保存在当前浏览器中。选好后，复制地址栏链接就能分享同一组雪场。

雪场名称旁用国旗标出所在国家。添加雪场、对比和单场详情均使用本地矢量图，无需加载外部图片。点名称查看详情，点「雪场官网」核对开放信息。试试 [Brighton 和 APPI 的七日对比](https://haoqiwan.github.io/yukimi-snow/?compare=brighton,appi&days=7&level=mid&bars=8h&lang=zh&units=metric)。

| 地区 | 雪场及滑区 | 直接查看预报 |
| :--- | ---: | :--- |
| 日本 | 139 | [二世谷](https://haoqiwan.github.io/yukimi-snow/?resort=hirafu&days=7) · [白马八方尾根](https://haoqiwan.github.io/yukimi-snow/?resort=happo&days=7) · [奥志贺高原](https://haoqiwan.github.io/yukimi-snow/?resort=okushiga&days=7) · [安比高原](https://haoqiwan.github.io/yukimi-snow/?resort=appi&days=7) |
| 美国 | 172 | [盐湖城 · 雪鸟](https://haoqiwan.github.io/yukimi-snow/?resort=snowbird&days=7) · [太浩湖](https://haoqiwan.github.io/yukimi-snow/?resort=us-palisades&days=7) · [猛犸山](https://haoqiwan.github.io/yukimi-snow/?resort=us-mammoth&days=7) · [韦尔](https://haoqiwan.github.io/yukimi-snow/?resort=us-vail&days=7) |
| 加拿大 | 73 | [温哥华 · 柏树山](https://haoqiwan.github.io/yukimi-snow/?resort=ca-cypress&days=7) · [惠斯勒](https://haoqiwan.github.io/yukimi-snow/?resort=ca-whistler&days=7) · [露易丝湖](https://haoqiwan.github.io/yukimi-snow/?resort=ca-lake-louise&days=7) · [班夫阳光村](https://haoqiwan.github.io/yukimi-snow/?resort=ca-sunshine&days=7) |

<details>
<summary><strong>跨时区怎么看？为什么有时多出一列？</strong></summary>

每个雪场从当地今天开始，预报 7 或 15 天。比如日本已经是周三，犹他州还是周二，两地的周三会排在同一列。此时七日图会有八个日期，每行仍然只有七天。分时图也按各地的钟表时间对齐。

- **0** 表示预计无新雪，**&lt;0.1** 表示有微量降雪。
- **–** 表示该项数据不足，**斜纹**表示该时段超出了当地预报范围。
- 只有预报日期重叠的雪场才参与当天的比较。点「预报说明」可查各雪场的获取时间和来源。

</details>

## 预报怎么算

YUKIMI 通过 [Open-Meteo](https://open-meteo.com/en/docs) 获取 [ECMWF IFS](https://open-meteo.com/en/docs/ecmwf-api) 和 [美国 GFS](https://open-meteo.com/en/docs/gfs-api) 的逐小时预报。日本另用 [日本气象厅 JMA](https://open-meteo.com/en/docs/jma-api)，北美另用 [德国 ICON](https://open-meteo.com/en/docs/dwd-api)。计算在浏览器中完成，单日页底部可以展开查看各模式的降雪量。

| 指标 | 计算方式 |
| :--- | :--- |
| 全天新雪 | 以雪场当地午夜为界。各模式分别累计，取完整结果的中位数。缺失值不按零处理。 |
| 8 小时新雪 | 以当地 0、8、16、24 点为界，逐段计算各模式的累计量，再逐段取中位数。当天的排名使用全天值。夏令时切换日的第一段可能为 7 或 9 小时。 |
| 隔夜新雪 | 前一天 16:00 至当天 08:00。与全天新雪有重叠，两项不能相加。 |
| 日间阵风 | 当地 08:00 至 16:00，取各可用模式的最大阵风。橙色提示达到 40 km/h 的时段。 |
| 气温与风速 | 多日图显示全天高低温和日间最大风速。分时图显示时段起点的气温和时段内的最大风速。 |

> [!NOTE]
> **请勿仅凭本站内容做出安全决策。** 新雪量为模型估算，与实测雪深可能相差很大。请核对预报日期和获取时间。出行前请查当地官方气象预警、雪崩公报及雪场的雪道和缆车公告。
>
> 本站不保证预报准确、完整或及时。在适用法律允许的范围内，项目维护者不对使用或依赖本站内容造成的损失承担责任。

<details>
<summary><strong>计算示例、雪水比和更新频率</strong></summary>

- **模式差异**　例如三套模式分别报 6、10、22 cm，页面显示 10 cm。若第三套缺少一小时，剩下两套的中位数为 8 cm。各时段的中位数相加可能与全天结果不同。
- **雪水比**　默认沿用接口的 7∶1，即 10 mm 雪水当量折合 7 cm 新雪。可在「预报说明」中切换到 10∶1 或 15∶1，对比相同水量在不同假设下的厚度。
- **时区与海拔**　从 UTC 时间轴按雪场时区切分，夏令时切换日可能有 23 或 25 小时。可选山顶、山腰和山脚。海拔差异主要影响气温估算。
- **按需获取**　浏览器优先复用有效缓存，只为选中的海拔请求所需的 7 日或 15 日数据。使用同一组预报模式的雪场会合并请求。
- **更新与缓存**　缓存需在雪场当地当天获取且未满 30 分钟。页面可见时每 10 分钟检查一次，也可手动刷新。页面时间指获取时间。在线请求失败时，只显示雪场当地当天获取且未满 6 小时的预报，并标明来源。没有符合条件的数据时，页面会提示预报暂不可用。

</details>

## 本地运行

纯 HTML、CSS 和 JavaScript，无需安装 npm 依赖。在仓库根目录启动静态服务。

```sh
python3 -m http.server 8080 --directory docs
```

打开 [localhost:8080](http://localhost:8080/)。用 Node.js 20 或更新版本运行离线测试。

```sh
npm test
```

<details>
<summary><strong>代码结构与部署</strong></summary>

| 文件 | 职责 |
| :--- | :--- |
| [catalog.js](docs/catalog.js) | 雪场目录、别名、时区、参考坐标与海拔 |
| [weather.js](docs/weather.js) | 预报请求、当地时间转换和数据校验 |
| [engine.js](docs/engine.js) | 分时段统计、模式聚合和雪水比换算 |
| [timeline.js](docs/timeline.js) | 对齐各地日期、处理夏令时重复小时、计算全图共用的雪量刻度 |
| [locale.js](docs/locale.js) · [locations.js](docs/locations.js) | 中英文界面、地区名与雪场备注 |
| [units.js](docs/units.js) | 保留原始公制数值，仅在显示时换算 |
| [store.js](docs/store.js) | 合并请求、复用缓存和检查预报时效 |
| [app.js](docs/app.js) | 绘制逐日与分时图、管理雪场列表和详情导航 |
| [engine.test.mjs](checks/engine.test.mjs) | 校验 1,152 个海拔点、时区边界、模式缺失和新雪计算 |
| [timeline.test.mjs](checks/timeline.test.mjs) | 校验八小时分段、跨年、跨时区、旧快照、缺测和统一刻度 |
| [store.test.mjs](checks/store.test.mjs) | 校验请求合并、缓存复用及过期数据处理 |
| [units.test.mjs](checks/units.test.mjs) · [display.test.mjs](checks/display.test.mjs) | 校验单位换算和英文地名 |

GitHub Pages 从 `main` 分支的 `/docs` 目录发布。浏览器直接请求气象数据，更新在线预报无需重新部署网站。仓库内的 [历史快照](docs/seed) 采集于 2026 年 12 月 29 日，由 [pack.mjs](checks/pack.mjs) 按组压缩，供离线测试使用。

</details>

## 许可与数据来源

**项目代码**　[MIT 许可证](LICENSE)允许复制、修改、分发和商业使用项目代码。提供代码副本或其中的实质性部分时，请保留版权声明和许可声明。第三方数据、服务及商标另有适用条款，详见[第三方声明](THIRD_PARTY_NOTICES.md)。

**气象数据**　数据来自 [Open-Meteo](https://open-meteo.com/) 及其上游气象机构，按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 使用。YUKIMI 进行了时段汇总、模式聚合和单位换算。根据 [Open-Meteo 服务条款](https://open-meteo.com/en/terms)，免费接口仅限非商业用途。展示广告、收取订阅费或开展其他商业活动时，请使用允许相应用途的数据服务。

雪场信息参考各雪场官网、[SnowJapan](https://www.snowjapan.com/)、[Hakuba Valley](https://www.hakubavalley.com/)、[志贺高原](https://www.shigakogen-ski.or.jp/)、[Ski Utah](https://www.skiutah.com/resorts)、[Ski California](https://skicalifornia.org/resorts)、[PNSAA](https://pnsaa.org/membership/member-resorts/)、[Ski Idaho](https://www.skiidaho.us/resorts/faq) 和 [CWSAA](https://cwsaa.org/cwsaa-members/bc-yukon-alpine-nordic-division/)。

部分位置与海拔来自以下数据源。

[OpenSkiData](https://openskidata.org/#license) / [OpenSkiMap.org](https://openskimap.org/) · [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) · [Skimap.org](https://skimap.org/) · [Who's On First](https://whosonfirst.org/) · [© Mapterhorn](https://mapterhorn.com/)

[雪场目录](docs/catalog.js)按 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。

**独立性与隐私**　YUKIMI 独立运营，与所列雪场无隶属、合作或赞助关系。雪场名称仅用于识别，商标权归各自权利人所有。偏好与预报缓存保存在浏览器本地。[GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) 记录访问 IP。浏览器向 [Open-Meteo](https://open-meteo.com/en/terms) 发送所选雪场的坐标与海拔，服务方可能记录 IP 和请求日志。

<p align="center"><a href="https://haoqiwan.github.io/yukimi-snow/"><strong>回到 YUKIMI，查下一场雪 ↗</strong></a></p>
