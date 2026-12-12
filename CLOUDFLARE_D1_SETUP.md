# 共有検索ランキングのCloudflare設定（無料枠）

このアプリは検索文・実践記録・児童生徒の情報を送らず、同意した利用者が検索結果から開いた標準カードのIDを日別件数に集計します。ランキングは直近30日間の件数を共通表示し、3回以上のカードだけを表示します。Cloudflare D1が未接続なら、アプリは「準備中」と表示し、データを集計しません。

## 料金

- Cloudflare Workers Freeでは、D1の読み込みは1日500万行、書き込みは1日10万行、合計5GBのストレージ、10個のD1データベースが含まれます。
- Pages FunctionsもWorkersの料金体系で、Freeでは1日10万リクエストまで含まれます。
- 無料枠を超えるとFreeプランではクエリやリクエストが制限され、Paidへ自動切替・自動課金されません。
- 今回の設定でWorkers Paidへ切り替える必要はありません。画面に有料プランへの変更が表示されたら選ばずに中断してください。

詳細：[D1料金](https://developers.cloudflare.com/d1/platform/pricing/)・[Workers／Pages Functions料金](https://developers.cloudflare.com/workers/platform/pricing/)

## 一度だけ必要な設定

1. [Cloudflare Dashboard](https://dash.cloudflare.com/)にログインし、Workers & Pagesから `jiritsukatsudou` のPagesプロジェクトを開きます。
2. D1で新しいデータベースを作成します（名前の例：`jiritsu-search-ranking`）。Free枠のまま進めます。
3. D1のSQL画面で `migrations/0001_shared_search_rankings.sql` の内容を実行します。単独ファイルは `outputs/共有検索ランキング_D1作成SQL.sql` です。
4. Pagesプロジェクトの Settings → Bindings → Add → D1 database binding を開き、Variable nameを `RANKINGS_DB` にして、手順2のDBを選びます。Productionに設定してください。Previewでも動作確認する場合はPreviewにも追加します。
5. 保存後、最新のPagesデプロイを再実行します。Freeを超えるプランを要求されたら進めず、そこで止めてください。
6. `https://jiritsukatsudou.pages.dev/api/rankings` が `available: true` を返すことを確認します。アプリのトップにも「みんなの検索ランキング」が表示されます。

CloudflareのPages FunctionsはDashboardまたはWrangler設定からD1をバインドできます。バインディング後、再デプロイが必要です。詳しくは[Cloudflare Pages Bindings](https://developers.cloudflare.com/pages/functions/bindings/)と[D1 migrations](https://developers.cloudflare.com/d1/reference/migrations/)を参照してください。

## 集計の扱い

- 参加は利用者がチェックボックスで選びます。初期状態は未同意です。
- 送信する値は標準カードのIDだけです。検索文、氏名、匿名事例記号、検査情報、自由記述、実践記録は送信しません。
- 同じブラウザーから同じカードを送る回数は1日1回までにします。次の集計書き込み時に90日より古い日別合計を削除します。
- 集計はカードID別・日別の合計値だけを保存し、利用者IDを保存しません。送信済みの件数は合計に混ざるため、個々の件数だけを後から取り消すことはできません。
- 順位は検索結果からカードを開いた回数で、効果や満足度のレビューではありません。投稿は利用者認証を行わない参考集計です。
