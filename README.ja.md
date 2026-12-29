<p align="center"><a href="README.md">简体中文</a> &nbsp; · &nbsp; <a href="README.en.md">English</a> &nbsp; · &nbsp; <strong>日本語</strong></p>

<p align="center">
  <a href="https://haoqiwan.github.io/yukimi-snow/"><img width="100%" src="media/cover.ja.svg" alt="YUKIMI · 日本と北米のスキー場・エリア 384 か所の降雪予報"></a>
</p>

<p align="center">
  <strong><a href="https://haoqiwan.github.io/yukimi-snow/">YUKIMI を開く ↗</a></strong>
  &nbsp; · &nbsp; <a href="https://haoqiwan.github.io/yukimi-snow/?compare=hakkoda,us-palisades,us-mammoth&amp;days=7&amp;level=mid&amp;bars=8h&amp;lang=zh&amp;units=metric">7 日間の比較</a>
  &nbsp; · &nbsp; <a href="https://haoqiwan.github.io/yukimi-snow/?compare=brighton,appi&amp;days=7&amp;level=mid&amp;bars=8h&amp;lang=en&amp;units=imperial">English · in / °F</a>
  &nbsp; · &nbsp; <a href="#スキー場を選ぶ">スキー場一覧</a>
  &nbsp; · &nbsp; <a href="#予報の計算方法">予報の計算方法</a>
  &nbsp; · &nbsp; <a href="#ローカルでの実行">ローカルでの実行</a>
</p>

**週末、どこで滑る？**　行きたい日の列を見れば、新雪が多いスキー場をひと目で見比べられます。

YUKIMI は日本・アメリカ・カナダの **384 か所のスキー場と滑走エリア** をカバーしています。初めて開いたときは 1 か所だけを表示します。**＋ 添加雪场 / Add resort** でスキー場を追加すると、1 行ずつ増えていきます。横に読むと日ごとの変化が、縦に読むと同じ日のスキー場ごとの違いがわかります。

日本語版はこのドキュメントのみです。サイトの表示言語は中国語と英語です。

<p align="center">
  <a href="https://haoqiwan.github.io/yukimi-snow/?compare=hakkoda,us-palisades,us-mammoth&amp;days=7&amp;level=mid&amp;bars=8h&amp;lang=zh&amp;units=metric"><img width="100%" src="media/compare.jpg" alt="八甲田、パリセーズ・タホ、マンモス・マウンテンの 7 日間の比較。各マスに 1 日の降雪量と 8 時間ごとの棒グラフを表示"></a>
  <br>
  <sub>八甲田 · パリセーズ・タホ · マンモス・マウンテン　｜　2026 年 12 月 29 日撮影。画像をクリックすると最新の予報が開きます。</sub>
</p>

## 週間予報の見方

**数字は 1 日の合計、3 本の棒は時間帯ごとの降雪量です。** 左から順に、現地時間の 0〜8 時を紫、8〜16 時を青、16〜24 時を青緑で示します。マスにマウスを合わせるか、キーボードでフォーカスを移すと、各時間帯の数値を確認できます。クリックすると詳しい予報が開きます。日ごとの合計だけを見たいときは [1 日 1 本の表示](https://haoqiwan.github.io/yukimi-snow/?compare=hakkoda,us-palisades,us-mammoth&days=7&level=mid&bars=daily&lang=zh&units=metric) に切り替えられます。

グラフ全体で目盛りを統一しています。**青地の数字**は同じ列で最も多い新雪、紫地の数字は夜間の降雪量が最も多い場所を示します。2 か所以上のデータがあり、表示値に差がある場合に限り、同率首位をすべて強調します。最大瞬間風速が 40 km/h（約 25 mph）以上の場合はオレンジで表示します。

| 知りたいこと | 操作 |
| :--- | :--- |
| どの日にどこで滑るか | [7 日間の比較](https://haoqiwan.github.io/yukimi-snow/?compare=hirafu,happo,rusutsu&days=7) で、新雪・[夜間の降雪量](https://haoqiwan.github.io/yukimi-snow/?compare=hirafu,happo,rusutsu&days=7&metric=night)・[最大瞬間風速](https://haoqiwan.github.io/yukimi-snow/?compare=hirafu,happo,rusutsu&days=7&metric=gust) を切り替えます。 |
| 何時ごろ降るか | 列の上の**日付**を選ぶと、その日の予報を複数のスキー場で比較できます。最初は 8 時間ごとに表示し、3 時間ごと、1 時間ごとにも切り替えられます。 |
| 1 か所の詳しい予報 | **スキー場名**を選ぶと、気温・風速・最大瞬間風速を表示します。**降雪量の棒**を選ぶと、その日の時間帯別予報が開きます。「全部雪场 / All resorts」で一覧に戻れます。 |
| 今後 2 週間の傾向 | [15 日間の予報](https://haoqiwan.github.io/yukimi-snow/?compare=ca-whistler,ca-lake-louise,us-palisades&days=15) を開きます。スマートフォンでは横にスクロールできます。8 日目以降の予報は出発前に再確認してください。 |

<p align="center">
  <a href="https://haoqiwan.github.io/yukimi-snow/?resort=hirafu&amp;days=7"><img src="media/niseko.jpg" width="48%" alt="ニセコの 7 日間の予報。棒グラフは降雪量、折れ線は最高・最低気温"></a>
  &nbsp;
  <a href="https://haoqiwan.github.io/yukimi-snow/?resort=hirafu&amp;days=1&amp;step=8"><img src="media/hourly.jpg" width="48%" alt="ニセコの 8 時間ごとの降雪量、気温、風速、最大瞬間風速"></a>
  <br>
  <sub>ニセコ東急 グラン・ヒラフ · 7 日間の予報と 1 日の時間帯別予報 · 2026 年 12 月 29 日撮影</sub>
</p>

## 言語と単位

右上の **EN / 中文** で言語を、**公制 / 英制** で単位を個別に選べます。スマートフォンでは **cm / in** で全項目の単位を切り替えます。設定はブラウザーに保存され、表示中のリンクを共有すると選択した言語と単位で開きます。

| 表示例 | 新雪 | 気温 | 風速・最大瞬間風速 | 標高 |
| :--- | :---: | :---: | :---: | :---: |
| [中国語 · メートル法](https://haoqiwan.github.io/yukimi-snow/?compare=hakkoda,us-palisades,us-mammoth&days=7&level=mid&bars=8h&lang=zh&units=metric) | cm | °C | km/h | m |
| [English · Imperial](https://haoqiwan.github.io/yukimi-snow/?compare=brighton,appi&days=7&level=mid&bars=8h&lang=en&units=imperial) | in | °F | mph | ft |

## スキー場を選ぶ

中国語・英語・日本語で検索したり、国や地域で絞り込んだりできます。1 か所だけ表示しているときは、タイトルを選ぶと別のスキー場に切り替わります。選択を残して追加するには「＋ 添加雪场 / Add resort」を、削除するには各行の × を選びます。リストはブラウザーに保存されます。アドレスバーの URL をコピーすると、同じリストを共有できます。

**238 か所**のロゴにはスキー場や運営会社の公式サイトの画像を使用しています。出典を確認できなかった場合は、施設名と所在地を表示します。[ロゴの出典一覧](docs/logo-sources.json) は各画像の入手先を記録したものです。転載や再利用の許諾を示すものではありません。[ブライトンと安比高原を比較する](https://haoqiwan.github.io/yukimi-snow/?compare=brighton,appi&days=7&level=mid&bars=8h&lang=zh&units=metric)

| 地域 | スキー場・エリア数 | 予報を見る |
| :--- | ---: | :--- |
| 日本 | 139 | [ニセコ](https://haoqiwan.github.io/yukimi-snow/?resort=hirafu&days=7) · [白馬八方尾根](https://haoqiwan.github.io/yukimi-snow/?resort=happo&days=7) · [奥志賀高原](https://haoqiwan.github.io/yukimi-snow/?resort=okushiga&days=7) · [安比高原](https://haoqiwan.github.io/yukimi-snow/?resort=appi&days=7) |
| アメリカ | 172 | [ソルトレークシティ · スノーバード](https://haoqiwan.github.io/yukimi-snow/?resort=snowbird&days=7) · [パリセーズ・タホ](https://haoqiwan.github.io/yukimi-snow/?resort=us-palisades&days=7) · [マンモス・マウンテン](https://haoqiwan.github.io/yukimi-snow/?resort=us-mammoth&days=7) · [ベイル](https://haoqiwan.github.io/yukimi-snow/?resort=us-vail&days=7) |
| カナダ | 73 | [バンクーバー · サイプレス・マウンテン](https://haoqiwan.github.io/yukimi-snow/?resort=ca-cypress&days=7) · [ウィスラー](https://haoqiwan.github.io/yukimi-snow/?resort=ca-whistler&days=7) · [レイク・ルイーズ](https://haoqiwan.github.io/yukimi-snow/?resort=ca-lake-louise&days=7) · [バンフ・サンシャイン](https://haoqiwan.github.io/yukimi-snow/?resort=ca-sunshine&days=7) |

<details>
<summary><strong>時差のある地域を比べると、日付が 1 列増えるのはなぜ？</strong></summary>

各スキー場の現地の今日から 7 日間または 15 日間を表示します。日本がすでに水曜日でユタ州がまだ火曜日の場合も、両地域の水曜日は同じ列に並びます。この場合、7 日間のグラフ全体には 8 日分の日付が並びますが、各行の予報は 7 日分です。時間帯別のグラフも現地時刻に合わせて並べます。

- **0** は降雪の見込みなし、**&lt;0.1** はごくわずかな降雪を示します。
- **–** はデータ不足、**斜線**はその場所の予報期間外を示します。
- 保存済みの予報と一部の日付だけが重なる場合は、重なる日付だけを比較します。「预报说明 / Forecast guide」でスキー場ごとの取得時刻と出典を確認できます。

</details>

## 予報の計算方法

YUKIMI は [Open-Meteo](https://open-meteo.com/en/docs) を通じて [ECMWF IFS](https://open-meteo.com/en/docs/ecmwf-api) と [米国の GFS](https://open-meteo.com/en/docs/gfs-api) の 1 時間ごとの予報を取得します。日本では [気象庁のモデル（JMA）](https://open-meteo.com/en/docs/jma-api)、北米では [ドイツの ICON](https://open-meteo.com/en/docs/dwd-api) も利用します。計算はブラウザーで行います。1 日表示の下部を開くと、モデル別の降雪量がわかります。

| 項目 | 計算方法 |
| :--- | :--- |
| 1 日の降雪量 | 現地の午前 0 時を境に、各モデルの降雪量を合計し、全時間のデータがそろったモデルの中央値を取ります。欠測値をゼロとして扱うことはありません。 |
| 8 時間ごとの降雪量 | 現地の 0・8・16・24 時を区切りに各モデルの降雪量を合計し、時間帯ごとに中央値を取ります。日別の順位には 1 日の値を使います。夏時間の切り替え日には、最初の区間が 7 時間または 9 時間になることがあります。 |
| 夜間の降雪量 | 前日の 16 時から当日の 8 時までを集計します。1 日の降雪量と一部が重複するため、両者を足すことはできません。 |
| 日中の最大瞬間風速 | 現地の 8 時から 16 時までを対象に、利用可能なモデルの最大値を取ります。40 km/h 以上の値はオレンジで示します。 |
| 気温と風速 | 複数日表示では各日の最高・最低気温と日中の最大風速、時間帯別表示では各時間帯の開始時の気温と時間帯内の最大風速を表示します。 |

> [!NOTE]
> 新雪の数値はこれから降る雪の量を示します。実際の積雪の深さは、雪の圧縮や風、融雪によって変化します。山間部では隣り合う斜面の違いが予報に反映されないことがあります。リフトの運行状況は各スキー場の公式情報をご確認ください。過去の予報が表示された場合は、取得した年と日時をご確認ください。お出かけ前には現地の気象警報と雪崩情報もご確認ください。

<details>
<summary><strong>計算例・雪水比・更新頻度</strong></summary>

- **モデルごとの差**　3 つのモデルがそれぞれ 6、10、22 cm と予測した場合、表示は 10 cm です。3 つ目のモデルで 1 時間分が欠測なら、残る 2 つの中央値は 8 cm です。時間帯ごとの中央値を合計しても 1 日の値と一致しないことがあります。
- **雪水比**　初期設定は API と同じ 7 対 1 で、水に換算した降水量 10 mm を新雪 7 cm として扱います。「预报说明 / Forecast guide」で 10 対 1 または 15 対 1 に切り替えると、同じ水量でも雪の厚さがどのくらい変わるかを比較できます。
- **時差と標高**　UTC の時系列を現地時間で区切ります。夏時間が切り替わる日の長さは 23 時間または 25 時間です。各スキー場の 3 つの標高で予報を取得し、標高差は主に気温の推定に反映されます。
- **更新とキャッシュ**　現地の当日に取得した 30 分以内のキャッシュを優先します。ページを表示している間は 10 分ごとに更新の必要性を確認します。手動更新も可能です。画面の時刻はデータの取得時刻です。取得に失敗した場合は、キャッシュまたはサイトに同梱した過去の予報を表示します。

</details>

## ローカルでの実行

HTML、CSS、JavaScript だけで動作し、npm パッケージのインストールは不要です。リポジトリのルートで静的サーバーを起動します。

```sh
python3 -m http.server 8080 --directory docs
```

[localhost:8080](http://localhost:8080/) を開きます。オフラインテストは Node.js 20 以降で実行できます。

```sh
npm test
```

<details>
<summary><strong>コードの構成とデプロイ</strong></summary>

| ファイル | 役割 |
| :--- | :--- |
| [catalog.js](docs/catalog.js) | スキー場一覧、別名、タイムゾーン、参照座標、標高 |
| [weather.js](docs/weather.js) | 予報の取得、現地時刻への変換、データ検証 |
| [engine.js](docs/engine.js) | 時間帯別の集計、複数モデルの統合、雪水比の換算 |
| [timeline.js](docs/timeline.js) | 各地の日付の整列、夏時間終了時の重複時刻の処理、共通の降雪量目盛りの計算 |
| [locale.js](docs/locale.js) · [locations.js](docs/locations.js) | 中国語・英語の画面表示、地域名、スキー場の注記 |
| [units.js](docs/units.js) | メートル法の元の値を保持し、表示時に換算 |
| [logos.js](docs/logos.js) · [出典](docs/logo-sources.json) | スキー場の ID とローカルのロゴ画像の対応付け |
| [store.js](docs/store.js) | キャッシュ、オンライン更新、過去の予報の読み込み |
| [app.js](docs/app.js) | 日別・時間帯別グラフの描画、スキー場一覧の管理、詳細画面への移動 |
| [engine.test.mjs](checks/engine.test.mjs) | 標高別の計 1,152 地点、日付の境界、モデル欠測、降雪量計算の検証 |
| [timeline.test.mjs](checks/timeline.test.mjs) | 8 時間の区切り、年越し、時差、過去の予報、欠測、共通目盛りの検証 |
| [units.test.mjs](checks/units.test.mjs) · [display.test.mjs](checks/display.test.mjs) | 単位換算、英語地名、ロゴの対応関係の検証 |

GitHub Pages で `main` ブランチの `/docs` を公開しています。ブラウザーが直接気象データを取得するため、予報の更新時にサイトを再デプロイする必要はありません。同梱の [過去の予報](docs/seed) は 2026 年 12 月 29 日に取得し、[pack.mjs](checks/pack.mjs) でグループごとに圧縮したものです。

</details>

## データとクレジット

気象データは [Open-Meteo](https://open-meteo.com/) と各気象機関から提供され、[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) に基づいて利用しています。YUKIMI は時間帯別の集計、複数モデルの統合、単位換算を行っています。無料 API の利用は非商用プロジェクトに限られます。[利用規約](https://open-meteo.com/en/terms) をご確認ください。

スキー場情報は各スキー場の公式サイト、[SnowJapan](https://www.snowjapan.com/)、[Hakuba Valley](https://www.hakubavalley.com/)、[志賀高原](https://www.shigakogen-ski.or.jp/)、[Ski Utah](https://www.skiutah.com/resorts)、[Ski California](https://skicalifornia.org/resorts)、[PNSAA](https://pnsaa.org/membership/member-resorts/)、[Ski Idaho](https://www.skiidaho.us/resorts/faq)、[CWSAA](https://cwsaa.org/cwsaa-members/bc-yukon-alpine-nordic-division/) を参照しています。

位置と標高の一部は、次のデータに基づきます。

[OpenSkiData](https://openskidata.org/#license) / [OpenSkiMap.org](https://openskimap.org/) · [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright) · [Skimap.org](https://skimap.org/) · [Who's On First](https://whosonfirst.org/) · [© Mapterhorn](https://mapterhorn.com/)

[スキー場データベース](docs/catalog.js)は [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) で提供しています。

各スキー場のロゴと商標はそれぞれの権利者に帰属し、スキー場の識別に使用しています。YUKIMI は独立したプロジェクトです。

<p align="center"><a href="https://haoqiwan.github.io/yukimi-snow/"><strong>YUKIMI で次の雪をチェック ↗</strong></a></p>
