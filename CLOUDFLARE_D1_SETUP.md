# 共有検索ランキングのCloudflare設定

このアプリは検索文・実践記録・児童生徒の情報を送らず、同意した利用者が検索結果から開いた標準カードのIDを日別件数に集計します。ランキングは直近30日間の件数を共通表示し、3回以上のカードだけを表示します。Cloudflare D1が未接続なら、アプリは「準備中」と表示し、データを集計しません。

## 一度だけ必要な設定

1. Cloudflare Dashboardの Workers & Pages で `jiritsukatsudou` のPagesプロジェクトを開きます。
2. D1で新しいデータベースを作成します（名前の例：`jiritsu-search-ranking`）。
3. D1のSQL画面で `migrations/0001_shared_search_rankings.sql` のSQLを実行します。
4. Pagesプロジェクトの Settings → Bindings → Add → D1 database binding を開き、Variable nameを `RANKINGS_DB` にして、手順2のDBを選びます。Productionに設定してください。Previewでも動作確認する場合はPreviewにも追加します。
5. プロジェクトを再デプロイします。
6. `https://jiritsukatsudou.pages.dev/api/rankings` が `available: true` を返すことを確認します。アプリのトップにも「みんなの検索ランキング」が表示されます。

CloudflareのPages FunctionsはDashboardまたはWrangler設定からD1をバインドできます。バインディング後、再デプロイが必要です。詳しくは[Cloudflare Pages Bindings](https://developers.cloudflare.com/pages/functions/bindings/)と[D1 migrations](https://developers.cloudflare.com/d1/reference/migrations/)を参照してください。

## 集計の扱い

- 参加は利用者がチェックボックスで選びます。初期状態は未同意です。
- 送信する値は標準カードのIDだけです。検索文、氏名、匿名事例記号、検査情報、自由記述、実践記録は送信しません。
- 同じブラウザーから同じカードを送る回数は1日1回までにします。次の集計書き込み時に90日より古い日別合計を削除します。
- 集計はカードID別・日別の合計値だけを保存し、利用者IDを保存しません。送信済みの件数は合計に混ざるため、個々の件数だけを後から取り消すことはできません。
- 順位は検索結果からカードを開いた回数で、効果や満足度のレビューではありません。投稿は利用者認証を行わない参考集計です。
