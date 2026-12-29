# 雪见 · YUKIMI
 
[打开雪见](https://haoqiwan.github.io/yukimi-snow/) · [盐湖城四场](https://haoqiwan.github.io/yukimi-snow/?compare=slc) · [白马](https://haoqiwan.github.io/yukimi-snow/?compare=hakuba) · [志贺高原](https://haoqiwan.github.io/yukimi-snow/?compare=shiga)

面向滑雪者的七日预报。覆盖日本 139 个雪场及滑区、美国犹他州 16 个公众雪场。支持中英日文检索、分海拔预报、逐小时天气、同一时区内的雪场对比及雪水比试算。

## 使用

在「全部雪场」中按名称、区域或英文名搜索。进入「雪场对比」后，点选地区可切换预设组合，点卡片中的雪场名称可以更换该列。下列查询参数可用于直接打开相应页面。

| 查询参数 | 视图 |
| --- | --- |
| `?compare=slc` | Alta、Snowbird、Brighton、Solitude |
| `?compare=hakuba` | 白马山谷 |
| `?compare=shiga` | 志贺高原 |
| `?compare=hokkaido` | 北海道 |
| `?resort=hirafu` | 二世谷 Grand Hirafu |

## 本地开发

这是无需构建的静态前端。需要本地 HTTP 服务以加载 ES 模块。浏览器直接向 Open-Meteo 请求预报，使用本地存储缓存。无需账户、API 密钥或第三方 npm 依赖。使用 Node.js 20 或更新版本运行测试。

```sh
python3 -m http.server 8080 --directory docs
# 在另一终端执行
node --test checks/engine.test.mjs
```

## 预报方法

- 逐小时预报使用 ECMWF IFS、GFS，日本另用 JMA，犹他州另用 ICON。按目标海拔请求数据。网格可能无法分辨相邻山峰，没有使用雪场实测纠偏。
- 先分别累加各模式的降雪，再取完整模式结果的中位数。默认雪水比 7∶1，其他比例是敏感性试算。模式最大与最小值反映模式间差异，不能当作概率区间。
- 时间使用 Asia/Tokyo 和 America/Denver。全天按当地午夜划分，隔夜指前一天 16 时至当天 8 时，日间指 8 时至 16 时。美国夏令时切换日依当地实际时长计算。阵风采用各可用模式的高值，40 km/h 为颜色提醒阈值。缆车实际状态请查雪场公告。
- 在线请求失败时优先使用本机缓存，其次尝试带有获取时间的归档预报。内置归档是 2026 年 12 月 29 日取得的历史预报，按区域以 gzip 压缩存放。界面会标示旧数据。只有打开页面时才会更新预报。

## 数据与署名

气象数据来自 [Open-Meteo](https://open-meteo.com/) 及其上游气象机构，经分时段聚合和换算，按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 使用。免费接口面向非商业应用，正式商用前请查看 [使用条款](https://open-meteo.com/en/terms)。

雪场资料参考 [Ski Utah](https://www.skiutah.com/resorts/)、[Hakuba Valley](https://www.hakubavalley.com/)、[志贺高原](https://www.shigakogen-ski.or.jp/)、[SnowJapan](https://www.snowjapan.com/) 和各雪场官网。部分位置、海拔源于 [OpenSkiMap](https://openskimap.org/)，© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)、Skimap.org。雪场目录数据库按 [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 提供。收录不保证当季营业。
