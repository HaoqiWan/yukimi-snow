<p align="center"><a href="README.md">简体中文</a> &nbsp; · &nbsp; <strong>English</strong> &nbsp; · &nbsp; <a href="README.ja.md">日本語</a></p>

<p align="center">
  <a href="https://haoqiwan.github.io/yukimi-snow/?lang=en"><img width="100%" src="media/cover.en.svg" alt="YUKIMI · Snow forecasts for 384 ski resorts and ski areas in Japan and North America"></a>
</p>

<p align="center">
  <strong><a href="https://haoqiwan.github.io/yukimi-snow/?lang=en">Open YUKIMI ↗</a></strong>
  &nbsp; · &nbsp; <a href="https://haoqiwan.github.io/yukimi-snow/?compare=hakkoda,us-palisades,us-mammoth&amp;days=7&amp;level=mid&amp;bars=8h&amp;lang=en&amp;units=metric">7 days · cm / °C</a>
  &nbsp; · &nbsp; <a href="https://haoqiwan.github.io/yukimi-snow/?compare=brighton,appi&amp;days=7&amp;level=mid&amp;bars=8h&amp;lang=en&amp;units=imperial">7 days · in / °F</a>
  &nbsp; · &nbsp; <a href="#choose-resorts">Resorts</a>
  &nbsp; · &nbsp; <a href="#how-the-forecast-works">Method</a>
  &nbsp; · &nbsp; <a href="#run-locally">Run locally</a>
</p>

**YUKIMI is an open source project, free to use and supported without ads.** The site is for learning and discussion. Explore how the [MIT-licensed code](LICENSE) estimates snowfall and visualizes forecast data.

YUKIMI covers **384 resorts and ski areas** across Japan, the United States and Canada. Start with one resort and select **＋ Add resort** to add another row. Read across a row to find the snowiest day on one mountain, or down a column to compare mountains on the same day.

<p align="center">
  <a href="https://haoqiwan.github.io/yukimi-snow/?compare=hakkoda,us-palisades,us-mammoth&amp;days=7&amp;level=mid&amp;bars=8h&amp;lang=en&amp;units=metric"><img width="100%" src="media/compare.en.jpg" alt="Seven days of snowfall at Hakkoda, Palisades Tahoe and Mammoth Mountain. Each cell shows a daily total and three eight-hour bars."></a>
  <br>
  <sub>Hakkoda · Palisades Tahoe · Mammoth Mountain　|　English, metric units · 29 December 2026. Select the image for the latest forecast.</sub>
</p>

## Read the chart

**The number shows the daily total. The three bars show when the snow is expected.** Each resort uses local time. Purple covers 00–08, blue 08–16 and teal 16–24. Hover over a cell or focus it with the keyboard to see each amount. Select it for details, or switch to [one bar per day](https://haoqiwan.github.io/yukimi-snow/?compare=hakkoda,us-palisades,us-mammoth&days=7&level=mid&bars=daily&lang=en&units=metric).

All bars in a chart share one scale. A **blue label** marks the most new snow in a column and purple marks the most overnight snow. Highlights appear when at least two resorts have data and the displayed values differ. Tied leaders share the highlight. Gusts of 40 km/h (about 25 mph) or more appear in orange.

| What you want to see | Where to look |
| :--- | :--- |
| Which resort to visit each day | Open a [7-day comparison](https://haoqiwan.github.io/yukimi-snow/?compare=hirafu,happo,rusutsu&days=7&lang=en) and switch between Snow, [Overnight](https://haoqiwan.github.io/yukimi-snow/?compare=hirafu,happo,rusutsu&days=7&metric=night&lang=en) and [Gusts](https://haoqiwan.github.io/yukimi-snow/?compare=hirafu,happo,rusutsu&days=7&metric=gust&lang=en). |
| When snow will fall | Select a **date** to compare all resorts that day. Start with 8-hour periods or switch to 3-hour or hourly forecasts. |
| One resort in detail | Select the **resort name** for temperatures, wind speeds and gusts. Select a **snow bar** to open that day. Use **All resorts** to return to the list. |
| Snow further ahead | Open the [15-day outlook](https://haoqiwan.github.io/yukimi-snow/?compare=ca-whistler,ca-lake-louise,us-palisades&days=15&lang=en). Swipe sideways on mobile. Recheck days 8–15 closer to your trip. |

<p align="center">
  <a href="https://haoqiwan.github.io/yukimi-snow/?resort=hirafu&amp;days=7&amp;bars=8h&amp;lang=en&amp;units=metric"><img src="media/niseko.en.jpg" width="48%" alt="Niseko seven-day forecast with snowfall bars and lines for daily highs and lows"></a>
  &nbsp;
  <a href="https://haoqiwan.github.io/yukimi-snow/?resort=hirafu&amp;days=1&amp;step=8&amp;lang=en&amp;units=metric"><img src="media/hourly.en.jpg" width="48%" alt="Niseko snowfall, temperature, wind and gusts in eight-hour periods"></a>
  <br>
  <sub>Niseko Grand Hirafu · Seven days and one day · English, metric units · 29 December 2026</sub>
</p>

## Language and units

This guide is available in Chinese, English and Japanese. The website supports **Chinese and English**. Use **EN / 中文** and **Metric / Imperial** independently in the upper right. On mobile, **cm / in** switches all measurements. Your browser remembers your preferences, and shared links include your view settings.

| Try a forecast | Snow | Temperature | Wind and gusts | Elevation |
| :--- | :---: | :---: | :---: | :---: |
| [中文 · Metric](https://haoqiwan.github.io/yukimi-snow/?compare=hakkoda,us-palisades,us-mammoth&days=7&level=mid&bars=8h&lang=zh&units=metric) | cm | °C | km/h | m |
| [English · Imperial](https://haoqiwan.github.io/yukimi-snow/?compare=brighton,appi&days=7&level=mid&bars=8h&lang=en&units=imperial) | in | °F | mph | ft |

## Choose resorts

Search in Chinese, English or Japanese, or filter by country and region. Select the title in a single-resort view to switch mountains. **＋ Add resort** keeps the current selection. Use **×** to remove a row. Your list stays in this browser. Copy the URL to share a comparison.

Flags beside resort names indicate the country. The picker, comparison chart and detail view use local vector graphics without extra image requests. Select a name for details, then use **Resort site** to check opening information. [Compare seven days at Brighton and APPI](https://haoqiwan.github.io/yukimi-snow/?compare=brighton,appi&days=7&level=mid&bars=8h&lang=en&units=metric).

| Country | Resorts and ski areas | Open a forecast |
| :--- | ---: | :--- |
| Japan | 139 | [Niseko](https://haoqiwan.github.io/yukimi-snow/?resort=hirafu&days=7&lang=en) · [Hakuba Happo-One](https://haoqiwan.github.io/yukimi-snow/?resort=happo&days=7&lang=en) · [Okushiga Kogen](https://haoqiwan.github.io/yukimi-snow/?resort=okushiga&days=7&lang=en) · [Appi Kogen](https://haoqiwan.github.io/yukimi-snow/?resort=appi&days=7&lang=en) |
| United States | 172 | [Snowbird](https://haoqiwan.github.io/yukimi-snow/?resort=snowbird&days=7&lang=en) · [Palisades Tahoe](https://haoqiwan.github.io/yukimi-snow/?resort=us-palisades&days=7&lang=en) · [Mammoth Mountain](https://haoqiwan.github.io/yukimi-snow/?resort=us-mammoth&days=7&lang=en) · [Vail](https://haoqiwan.github.io/yukimi-snow/?resort=us-vail&days=7&lang=en) |
| Canada | 73 | [Cypress Mountain](https://haoqiwan.github.io/yukimi-snow/?resort=ca-cypress&days=7&lang=en) · [Whistler](https://haoqiwan.github.io/yukimi-snow/?resort=ca-whistler&days=7&lang=en) · [Lake Louise](https://haoqiwan.github.io/yukimi-snow/?resort=ca-lake-louise&days=7&lang=en) · [Banff Sunshine](https://haoqiwan.github.io/yukimi-snow/?resort=ca-sunshine&days=7&lang=en) |

<details>
<summary><strong>Why does a seven-day chart sometimes have eight dates?</strong></summary>

Each forecast starts on the resort’s local date. When it’s Wednesday in Japan and Tuesday in Utah, the chart puts both Wednesdays in one column. Eight dates may appear, but each row still covers seven days. The same rule applies to the 15-day outlook. Shorter periods align by local clock time.

- **0** means no new snow is expected. **&lt;0.1** means a trace.
- **–** means insufficient data. **Stripes** mark periods outside the local forecast window.
- Only resorts with data for the same local date are compared. Open **Forecast guide** to check each resort’s data source and retrieval time.

</details>

## How the forecast works

YUKIMI gets hourly forecasts from [Open-Meteo](https://open-meteo.com/en/docs) for [ECMWF IFS](https://open-meteo.com/en/docs/ecmwf-api) and [GFS](https://open-meteo.com/en/docs/gfs-api), plus [JMA](https://open-meteo.com/en/docs/jma-api) for Japan or [ICON](https://open-meteo.com/en/docs/dwd-api) for North America. Your browser calculates the results. Expand the panel below the day view to see each model’s snowfall estimate.

| Measure | Calculation |
| :--- | :--- |
| Daily snow | Sum snowfall from local midnight to midnight for each model, then take the median of complete totals. Missing data never counts as zero. |
| 8-hour snow | Calculate the median of model totals separately for 00–08, 08–16 and 16–24. Daily rankings use the full-day result. The first period may span seven or nine hours when clocks change. |
| Overnight snow | From 16:00 the previous day to 08:00 today. This overlaps the daily total, so avoid adding the two. |
| Daytime gusts | Highest gust across available models from 08:00 to 16:00 local time. Orange highlights start at 40 km/h. |
| Temperature and wind | Multi-day charts show daily highs and lows and peak daytime wind speeds. Shorter periods show temperature at the start and peak wind speed during the period. |

> [!NOTE]
> **Do not rely on this site alone for safety decisions.** Model estimates of snowfall may differ substantially from measured snow depth. Check the forecast dates and retrieval time. Before travelling, consult official local weather warnings, avalanche bulletins and the resort’s trail and lift notices.
>
> We cannot guarantee the accuracy, completeness or timeliness of forecasts. To the extent permitted by applicable law, the maintainers disclaim liability for losses arising from use of or reliance on the site’s content.

<details>
<summary><strong>Worked example, snow ratios and updates</strong></summary>

- **Model spread.** If three models predict 6, 10 and 22 cm, the median is 10 cm. If the third model lacks an hour, the remaining two give 8 cm. The medians of individual periods may add up to a different amount than the daily median.
- **Snow-to-liquid ratio.** The default 7∶1 converts 10 mm of water equivalent to 7 cm of new snow. Try 10∶1 or 15∶1 in **Forecast guide** to compare depths for the same amount of water.
- **Time and elevation.** YUKIMI converts UTC to local resort time. Days may span 23 or 25 hours during daylight saving changes. Choose the top, middle or base of the mountain. Elevation mainly affects temperature estimates.
- **On-demand forecasts.** Your browser reuses valid cached data and fetches only the selected elevation for the required 7 or 15 days. Resorts that use the same set of forecast models share a request.
- **Updates and caching.** The browser reuses forecasts less than 30 minutes old from the same local day. It checks every 10 minutes while the page is visible. You can refresh manually. Timestamps indicate retrieval time. If an update fails, YUKIMI shows only forecasts retrieved on the current local day at the resort and less than six hours ago. It identifies the source or marks the forecast unavailable if no data qualifies.

</details>

## Run locally

The site uses plain HTML, CSS and JavaScript. No npm dependencies are required. From the repository root, start a static server.

```sh
python3 -m http.server 8080 --directory docs
```

Open [localhost:8080](http://localhost:8080/). Run the offline tests with Node.js 20 or later.

```sh
npm test
```

<details>
<summary><strong>Code and deployment</strong></summary>

| File | Purpose |
| :--- | :--- |
| [catalog.js](docs/catalog.js) | Resorts, aliases, time zones, coordinates and elevations |
| [weather.js](docs/weather.js) | API requests, local time conversion and validation |
| [engine.js](docs/engine.js) | Period totals, model aggregation and snow ratios |
| [timeline.js](docs/timeline.js) | Local dates, repeated hours and the shared snow scale |
| [locale.js](docs/locale.js) · [locations.js](docs/locations.js) | Chinese and English labels, place names and resort notes |
| [units.js](docs/units.js) | Metric values converted only for display |
| [store.js](docs/store.js) | Request batching, cache reuse and forecast freshness checks |
| [app.js](docs/app.js) | Charts, resort selection and navigation |
| [engine.test.mjs](checks/engine.test.mjs) | 1,152 elevation points, time zones, missing models and snowfall |
| [timeline.test.mjs](checks/timeline.test.mjs) | Eight-hour periods, year boundaries, time zones, snapshots, missing data and scaling |
| [store.test.mjs](checks/store.test.mjs) | Request batching, cache reuse and handling of expired forecasts |
| [units.test.mjs](checks/units.test.mjs) · [display.test.mjs](checks/display.test.mjs) | Unit conversions and English place names |

GitHub Pages publishes `/docs` from `main`. The browser requests weather data directly, so live updates need no redeployment. The [bundled forecasts](docs/seed) were retrieved on 29 December 2026 and compressed in batches with [pack.mjs](checks/pack.mjs) for offline tests.

</details>

## License and data credits

**Code.** The [MIT License](LICENSE) permits copying, modification, distribution and commercial use of the code. Include the copyright and permission notices in all copies or substantial portions of the software. Separate terms apply to third-party data, services and trademarks. See [Third-party notices](THIRD_PARTY_NOTICES.md).

**Weather data.** [Open-Meteo](https://open-meteo.com/) and its upstream weather agencies supply forecast data under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). YUKIMI aggregates periods, combines model outputs and converts units. The [Open-Meteo terms](https://open-meteo.com/en/terms) limit the free API to noncommercial use. For ads, subscriptions or other commercial activities, use a data service that permits your intended use.

Resort details draw on resort websites, [SnowJapan](https://www.snowjapan.com/), [Hakuba Valley](https://www.hakubavalley.com/), [Shiga Kogen](https://www.shigakogen-ski.or.jp/), [Ski Utah](https://www.skiutah.com/resorts), [Ski California](https://skicalifornia.org/resorts), [PNSAA](https://pnsaa.org/membership/member-resorts/), [Ski Idaho](https://www.skiidaho.us/resorts/faq) and [CWSAA](https://cwsaa.org/cwsaa-members/bc-yukon-alpine-nordic-division/).

Sources for resort locations and elevations include the following datasets.

[OpenSkiData](https://openskidata.org/#license) / [OpenSkiMap.org](https://openskimap.org/) · [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) · [Skimap.org](https://skimap.org/) · [Who's On First](https://whosonfirst.org/) · [© Mapterhorn](https://mapterhorn.com/)

The [resort database](docs/catalog.js) is available under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/).

**Independence and privacy.** YUKIMI operates independently of the listed resorts, without partnerships or sponsorships. Resort names identify the locations. Trademarks belong to their respective owners. Your browser stores preferences and cached forecasts locally. [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) logs visitor IP addresses. Your browser sends selected resort coordinates and elevations to [Open-Meteo](https://open-meteo.com/en/terms), which may log IP addresses and requests.

<p align="center"><a href="https://haoqiwan.github.io/yukimi-snow/?lang=en"><strong>Check the latest forecast on YUKIMI ↗</strong></a></p>
