<p align="center">
  <a href="https://haoqiwan.github.io/yukimi-snow/"><img width="100%" src="media/cover.svg" alt="雪见 YUKIMI · 日本与北美雪场预报，覆盖 384 个雪场及滑区"></a>
</p>

<p align="center">
  <strong><a href="https://haoqiwan.github.io/yukimi-snow/">打开雪见 ↗</a></strong>
  &nbsp; · &nbsp; <a href="https://haoqiwan.github.io/yukimi-snow/?compare=">对比雪场</a>
  &nbsp; · &nbsp; <a href="#选择雪场">选择雪场</a>
  &nbsp; · &nbsp; <a href="#预报怎么算">预报怎么算</a>
  &nbsp; · &nbsp; <a href="#本地运行">本地运行</a>
</p>

**明早第一趟缆车前，能下多少雪？山顶的风有多大？**

雪见把多套气象模式的逐小时预报，整理成滑雪者关心的新雪、气温和阵风。打开后先看一个雪场的 **7 日预报**，点任意一天就能查分时变化。准备跨区出行时，还可以看 **15 日趋势**，把候选雪场逐个加到一起比较。

<p align="center">
  <a href="https://haoqiwan.github.io/yukimi-snow/?resort=hirafu&amp;days=7"><img src="media/niseko.jpg" width="48%" alt="二世谷七日预报，按天查看新雪、隔夜降雪、气温和阵风"></a>
  &nbsp;
  <a href="https://haoqiwan.github.io/yukimi-snow/?resort=hirafu&amp;days=1"><img src="media/hourly.jpg" width="48%" alt="二世谷单日预报，按一小时或三小时查看雪量和风况"></a>
  <br>
  <sub>二世谷 Grand Hirafu · 2026 年 12 月 29 日页面截图 · 点击图片查看最新预报</sub>
</p>

## 选择雪场

点页面上方的雪场名称，可按国家和地区筛选，也可以输入中文、英文或日文。选好雪场后，用右侧的海拔菜单切换山顶、山腰和山脚。

| 地区 | 雪场及滑区 | 直接查看预报 |
| :--- | ---: | :--- |
| 日本 | 139 | [二世谷](https://haoqiwan.github.io/yukimi-snow/?resort=hirafu&days=7) · [白马八方尾根](https://haoqiwan.github.io/yukimi-snow/?resort=happo&days=7) · [奥志贺高原](https://haoqiwan.github.io/yukimi-snow/?resort=okushiga&days=7) · [安比高原](https://haoqiwan.github.io/yukimi-snow/?resort=appi&days=7) |
| 美国 | 172 | [盐湖城 · 雪鸟](https://haoqiwan.github.io/yukimi-snow/?resort=snowbird&days=7) · [太浩湖](https://haoqiwan.github.io/yukimi-snow/?resort=us-palisades&days=7) · [猛犸山](https://haoqiwan.github.io/yukimi-snow/?resort=us-mammoth&days=7) · [韦尔](https://haoqiwan.github.io/yukimi-snow/?resort=us-vail&days=7) |
| 加拿大 | 73 | [温哥华 · 柏树山](https://haoqiwan.github.io/yukimi-snow/?resort=ca-cypress&days=7) · [惠斯勒](https://haoqiwan.github.io/yukimi-snow/?resort=ca-whistler&days=7) · [露易丝湖](https://haoqiwan.github.io/yukimi-snow/?resort=ca-lake-louise&days=7) · [班夫阳光村](https://haoqiwan.github.io/yukimi-snow/?resort=ca-sunshine&days=7) |

### 怎么挑滑雪日

- **出发前两周**　用 [15 日趋势](https://haoqiwan.github.io/yukimi-snow/?resort=ca-whistler&days=15) 找可能降雪的几天。第 8–15 天有时只有一套完整预报，临近出发再确认。
- **出发前一周**　用 [7 日预报](https://haoqiwan.github.io/yukimi-snow/?resort=happo&days=7) 看隔夜新雪和日间阵风。蓝条越长，当天预计新雪越多。
- **滑雪当天**　打开 [单日预报](https://haoqiwan.github.io/yukimi-snow/?resort=appi&days=1)，在 3 小时和 1 小时之间切换。点「雪场官网」核对缆车运行公告。

<details>
<summary><strong>还没决定去哪？展开看惠斯勒、露易丝湖和太浩湖的对比示例</strong></summary>

[雪场对比](https://haoqiwan.github.io/yukimi-snow/?compare=) 首次打开时列表为空。点「＋ 添加雪场」逐个选择，点行尾的 × 移除，点雪场名称进入详情。列表保存在当前浏览器里。跨时区比较时，请看每行标注的当地日期。

[![三个自选雪场的七日对比，2026 年 12 月 29 日页面截图](media/compare.jpg)](https://haoqiwan.github.io/yukimi-snow/?compare=)

</details>

## 预报怎么算

雪见通过 [Open-Meteo](https://open-meteo.com/en/docs) 获取 [ECMWF IFS](https://open-meteo.com/en/docs/ecmwf-api) 和 [美国 GFS](https://open-meteo.com/en/docs/gfs-api) 的逐小时预报。日本另用 [日本气象厅 JMA](https://open-meteo.com/en/docs/jma-api)，北美另用 [德国 ICON](https://open-meteo.com/en/docs/dwd-api)。计算在浏览器中完成，单日页底部可以展开查看各模式的降雪量。

| 指标 | 计算方式 |
| :--- | :--- |
| 全天新雪 | 以雪场当地午夜为界。各模式分别累计，取完整结果的中位数。缺失值不按零处理。 |
| 隔夜新雪 | 前一天 16:00 至当天 08:00。与全天新雪有重叠，两项不能相加。 |
| 日间阵风 | 当地 08:00 至 16:00，取各可用模式的最大阵风。橙色提示达到 40 km/h 的时段。 |
| 多日新雪 | 从当地今天起，逐日相加。若有整天缺少可用预报，累计栏显示「–」。 |

> [!NOTE]
> 新雪指预计落下的雪量，实际雪深还会受压实、风吹和融化影响。山地格点预报可能无法区分相邻雪坡。缆车开停以雪场公告为准。

<details>
<summary><strong>计算示例、雪水比和更新频率</strong></summary>

- **模式差异**　例如三套模式分别报 6、10、22 cm，页面显示 10 cm。若第三套缺少一小时，剩下两套的中位数为 8 cm。各时段的中位数相加可能与全天结果不同。
- **雪水比**　默认沿用接口的 7∶1，即 10 mm 雪水当量折合 7 cm 新雪。可在「预报说明」中切换到 10∶1 或 15∶1，对比相同水量在不同假设下的厚度。
- **时区与海拔**　从 UTC 时间轴按雪场时区切分，夏令时切换日可能有 23 或 25 小时。每个雪场查询三个参考海拔，海拔差异主要影响气温估算。
- **更新与缓存**　浏览器优先复用当地当天 30 分钟内的缓存。页面可见时每 10 分钟检查一次，也可手动刷新。页面时间指获取时间。在线请求失败时显示带时间的缓存或随站发布的历史快照。

</details>

## 本地运行

纯 HTML、CSS 和 JavaScript，无需安装 npm 依赖。在仓库根目录启动静态服务。

```sh
python3 -m http.server 8080 --directory docs
```

打开 [localhost:8080](http://localhost:8080/)。用 Node.js 20 或更新版本运行离线测试。

```sh
node --test checks/engine.test.mjs
```

<details>
<summary><strong>代码结构与部署</strong></summary>

| 文件 | 职责 |
| :--- | :--- |
| [catalog.js](docs/catalog.js) | 雪场目录、别名、时区、参考坐标与海拔 |
| [weather.js](docs/weather.js) | 预报请求、当地时间转换和数据校验 |
| [engine.js](docs/engine.js) | 分时段统计、模式聚合和多日汇总 |
| [store.js](docs/store.js) | 缓存、在线刷新和历史快照读取 |
| [app.js](docs/app.js) | 选择雪场、切换视图和手动对比 |
| [engine.test.mjs](checks/engine.test.mjs) | 校验 1,152 个海拔点、时区边界、模式缺失和新雪计算 |

GitHub Pages 从 `main` 分支的 `/docs` 目录发布。浏览器直接请求气象数据，更新在线预报无需重新部署网站。仓库内的 [历史快照](docs/seed) 采集于 2026 年 12 月 29 日，由 [pack.mjs](checks/pack.mjs) 按组压缩。

</details>

## 数据与署名

气象数据由 [Open-Meteo](https://open-meteo.com/) 及其上游气象机构提供，按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 使用。雪见进行了时段汇总、模式聚合和单位换算。免费接口用于非商业项目，另见[使用条款](https://open-meteo.com/en/terms)。

雪场信息参考各雪场官网、[SnowJapan](https://www.snowjapan.com/)、[Hakuba Valley](https://www.hakubavalley.com/)、[志贺高原](https://www.shigakogen-ski.or.jp/)、[Ski Utah](https://www.skiutah.com/resorts)、[Ski California](https://skicalifornia.org/resorts)、[PNSAA](https://pnsaa.org/membership/member-resorts/)、[Ski Idaho](https://www.skiidaho.us/resorts/faq) 和 [CWSAA](https://cwsaa.org/cwsaa-members/bc-yukon-alpine-nordic-division/)。部分位置和海拔来自 [OpenSkiMap](https://openskimap.org/)，© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)、Skimap.org。雪场目录数据库按 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。

<p align="center"><a href="https://haoqiwan.github.io/yukimi-snow/"><strong>回到雪见，查下一场雪 ↗</strong></a></p>
