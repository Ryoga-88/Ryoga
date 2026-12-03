# Ryoga.io — Blog・写真の運用

## Blog：記事作成のskill

- 新しいBlog・noteの執筆や推敲では、利用できる場合は `$ryoga-blog-writing` を使う。本文に必要な表紙・線画は `$ryoga-blog-images`、比較図・経過・概念グラフは `$ryoga-blog-diagrams` を併用する。
- 3つのskillは、公開note4本の本文・見出し画像・本文画像を確認して作成した。2026年10月の個人エッセイと、2025年の研究報告を題材に応じて使い分ける。本人の最新の依頼・草稿・提供素材を優先する。
- 本人が提供していない経験や、測っていない効果を補作しない。生成画像と体験の実写真、概念図と実測データを区別する。
- 草稿作成と、公開済みnoteのBlogへの追加は別の作業。記事を追加する場合は下記のメタデータ・画像・確認手順に従う。

## Blog：クラウドでの作成

- 文章・画像・図解のskillと参照資料は `.agents/skills/ryoga-blog-writing/`・`.agents/skills/ryoga-blog-images/`・`.agents/skills/ryoga-blog-diagrams/` に同梱している。このリポジトリでは同梱版を参照し、Mac個人用フォルダの絶対パスに依存しない。
- セットアップ・起動・保存の手順は `docs/blog-cloud.md`。依存導入は `npm run cloud:setup`、プレビューは `npm run blog:dev`、本番相当のビルドは `npm run blog:build`。ブログ執筆用環境では `PHOTO_CURATION=0` を維持する。
- 草稿は原則 `.local/blog/<slug>/` に保存し、クラウド作業を終える前に成果物を渡す。Git保存を依頼された場合だけ `drafts/blog/<slug>/draft.md` を使う。草稿作成の依頼だけで、サイト掲載対象の `app/contents/blogs/` へ追加しない。
- ローカルの草稿・画像・個人用skill・秘密値はクラウドへ自動同期されない。画像生成ツールが使えない場合は生成済みとせず、作成可能な図と画像仕様を渡す。写真の取り込み・復旧は引き続きMac専用。

## Blog：note記事の追加とプレビュー画像

- noteの記事を追加するときは、既存記事と同じく `app/contents/blogs/YYYY-MM-DD-<slug>.ja.md` にタイトル・公開日・概要を保存する。日付は下書き作成日ではなく公開日を使う。`externalUrl` は共有用クエリを除いた正規URLにし、自動取得したnote記事と重複させない。
- リンク先が `note.com` で、見出し画像がある記事は、確認した見出し画像（`eyecatch`）のURLをfront matterの `image` に明示する。カテゴリが「研究」の記事も対象。noteの記事取得に失敗してもプレビュー画像が表示されるよう、自動取得だけに依存しない。
- noteの見出し画像URLはプレビュー用に `width=240` とする。`app/components/post-card.jsx` の小さなページ型プレビュー内で、タイトル・画像・概要の順に表示する。`2025-11-02-ijcnn.ja.md` と `2026-10-13-memory-driven-life.ja.md` を例にする。
- 見出し画像がない記事には、推測したURLや別の記事の画像を設定しない。
- 追加後はトップページのBlog欄と `/blogs` で画像・公開日・重複の有無を確認し、紹介ページから元のnote記事へ移動できることも確認する。

## 写真の運用方針

- 写真の掲載候補はMacの「写真」アプリから取り込む。写真ライブラリ自体には書き込まない。
- 選別画面は必要なときだけ起動するローカル専用の道具。公開サイトに管理機能を追加する必要はない。
- Photosの掲載元は `app/contents/curated-photos.json` の掲載対象だけとする。2026-10-08時点の選別済み603枚はR2へ移行済み。新しく取り込んだ写真は「未選別・未掲載」から始める。
- ユーザーの依頼により旧Gyazo一覧・画像URL参照・アップロード処理は廃止した。`app/contents/photos.js`、`scripts/uploadPhotos.js`、`upload:photos` は使用しない。Gyazoサーバー上の画像は変更・削除しない。
- ユーザーが決めた「掲載」「見送り」を写真のUUIDで保存し、再取り込み・再起動・R2移行でも引き継ぐ。選別結果や掲載画像を初期化しない。
- 写真の画像ファイルはローカルとCloudflare R2で保持し、Git・GitHubに追加しない。UUIDによる選別結果と掲載一覧のJSONをバージョン管理する。
- 現在は日本（JP）・スペイン（ES）・アルバニア（AL）を対象外にしている。中国（CN）は2026-10-31にユーザーの依頼で対象に加えた。除外国の変更時はインポーターと保存処理の両方をそろえる。
- 撮影国・日時・緯度経度はローカルに保持する。公開する地図（`/maps`）には、近い写真をまとめた「場所」の名前と、0.05°（約5km）単位に丸めた中心座標だけを出す。写真ごとのGPS・住所は公開しない。
- Photos・R2確認・選別画面の国フィルターは、すべての国名の左に国旗を表示する（「すべて」は対象外）。国を追加するときも国旗を省略しない。
- Photos・R2確認の拡大表示では、国名・取得できた州県／市区名・撮影日を下部に小さく控えめに表示する。写真を切り替えると表示も更新する。詳しい地名や日付がなければ、その項目は省略して推測しない。正確なGPS・住所・番地・元画像の保存場所は表示しない。
- Photos・R2確認は上から下へ古い→新しい撮影日順。同じ日は撮影時刻がある写真を時刻順、その後に時刻不明の写真を元の順で表示する。日付不明は最後。国で絞った一覧と拡大画面の「次」も同じ順にする。選別画面の新しい順／古い順切り替えは維持する。

## 新しい旅行写真を選別する手順

1. Macの写真アプリへの取り込み・同期が済んでいることを確認する。
2. プロジェクトのルートで `npm run photos:import` を実行する。
3. `npm run photos:curate` で起動し、`http://127.0.0.1:3000/photos/curate` を開く。
4. 選別画面がすでに開いている場合は、取り込み後にページを再読み込みする。
5. 「未選別」に絞り、国・撮影日で対象の旅行を探す。「掲載」「見送り」で自動保存される。
6. `http://127.0.0.1:3000/photos` で掲載プレビューを確認する。
7. `http://127.0.0.1:3000/maps` で、新しい旅・場所・順路が地図に出ていることを確認する（下記「旅の地図：写真が増えたとき」）。

画面の「チェック中」は操作対象の選択、「掲載対象」は `included` として確定・保存した写真を表す。「掲載に決定」が確定ボタン。掲載対象は緑の「掲載対象・保存済み」ラベルと専用タブで確認できる。上部の「掲載対象の○枚を見る」は国・検索条件を解除して全対象を表示する。公開サイトへのデプロイ状態は追跡していないため、「公開済み」「掲載中」とは表示しない。掲載対象の一覧は掲載プレビューで確認する。

チェックした写真のUUIDはブラウザのローカルストレージ（`ryoga:photo-curation:selection:v1`）に保存する。ページ・国・状態・検索・並び順の切り替えで解除しない。再読み込みや別ページからの再訪でも復元し、同じオリジンのブラウザタブ間でも同期する。ブラウザ・ホスト名・ポートが違う場合は別の保存先で、サイトデータ削除時には未確定のチェックが失われる。確定した掲載・見送りは引き続きJSONファイルに保存し、ブラウザの保存領域には依存しない。

まとめての操作は全ページのチェックが対象。画面外の選択枚数も明示する。「このページを選択」の解除は現在ページだけ、「すべてのチェックを解除」はチェック全体だけを解除し、確定した選別結果を変更しない。複数ページ分の保存は60枚ずつ順番に送信し、成功した分だけチェックを解除する。途中で失敗した場合は未保存分を残して再試行できるようにする。チェックの保存に失敗した場合は画面内の選択を保持し、再読み込み前に確定するよう通知する。

インポーターは候補カタログを再作成するが、選別結果や公開用画像には触れない。既存UUIDの決定は維持し、新規UUIDは未選別として追加される。以前から未選別の写真も引き続き未選別として表示する。新規UUIDには、新しく撮った写真に加え、今回初めて撮影国が判明した写真も含まれる。

新しい旅行先も除外リストにない国なら取り込まれる。未登録の国名は現状ISO国コードで表示されるため、必要に応じて `scripts/importApplePhotos.py` の `COUNTRIES` に日本語名とカテゴリ名を追加する。国不明の写真は現在の取り込み対象外。位置情報のない写真を旅行期間から分類する機能は未実装。

国旗は共通の `app/components/country-flag.jsx` で表示する。ISO 2文字の `countryCode` を優先し、既存写真やR2確認ではカテゴリ名からも解決する。現在の12か国はローカルSVGを使い、未登録の国コードには国旗絵文字を表示する。新しい国の日本語名・カテゴリ名を登録するときは、このコンポーネントの対応表とSVGも追加し、各画面で国名の左に表示されることを確認する。SVGの出典・ライセンスも保持する。国旗SVGはサイトのUI素材としてGit管理し、Git対象外の旅行写真とは区別する。

詳しい地名は、写真アプリ内の既存 `ZREVERSELOCATIONDATA` から、`CNPostalAddress` の `_state`・`_city` だけを読み、重複を除いた `locationLabel` として取り込む。外部の逆ジオコーディングは使わない。`$null` は欠損扱い。公開用JSONとR2確認に渡す追加情報は `scripts/lib/publicPhotoMetadata.cjs` の許可リスト（`locationLabel`、並び替え用の `capturedAt`）を通す。地名や撮影時刻がない写真に、他の写真の情報を推測・自動対応付けしない。

別のライブラリを使う場合：

```bash
python3 scripts/importApplePhotos.py --library "/path/to/Photos Library.photoslibrary"
```

## 本番表示のローカル確認

- `npm run preview` は `SITE_PREVIEW=1`・`PHOTO_CURATION=0` でWebpackの本番用ビルドを作り、`http://127.0.0.1:3002/photos` で起動する。デプロイは行わない。
- 本番用ビルドでは「選んだ写真を掲載しています」の案内や選別用リンク・操作を表示しない。`/photos/curate`・選別API・`/photos/r2-preview` は404となる。
- 出力先は専用の `.next-preview`。通常の `.next` と分け、ポート3000の選別サーバーは起動したまま並行して使える。
- コードや掲載一覧の変更を反映するには、ポート3002のプレビューを終了して `npm run preview` を再実行する。ブラウザの再読み込みだけでは再ビルドしない。

## 旅の地図：写真が増えたとき

Maps（`/maps`）はPhotos（`/photos`）から独立したページ。旧URLの`/photos/map`は`/maps`へ転送する。地図は、掲載一覧 `app/contents/curated-photos.json` と地図データ `app/contents/photo-map.json` から毎回組み立てる。写真を追加しても、通常はコードを直す必要はない。

1. いつもどおり取り込み・選別する。「掲載」「見送り」「未選別に戻す」を保存すると、掲載一覧と同じロックの中で `photo-map.json` も作り直される。
2. `npm run photos:map -- --check` で地図データが最新か確認する。「一致しません」と出たら `npm run photos:map` で作り直す。
3. 地図で新しい旅・場所・順路を確認する。選別サーバーなら `http://127.0.0.1:3000/maps`、本番相当なら `npm run preview` 後に `http://127.0.0.1:3002/maps`。
4. `curated-photos.json` と `photo-map.json` を一緒にコミット・デプロイする。片方だけだと新しい写真が地図に出ない。

自動で対応すること：

- 旅：7日以上写真のない期間で区切る。旅の名前（例：2027年3月）、日数、国、順路、場所の番号も自動で付く。
- 場所：約20km以内の写真を1か所にまとめる。以前の旅と同じ場所なら同じ場所への再訪として扱う。2枚以下の写真は、40km以内に主な場所があればそこへ含める（空港・道中）。それ以外の2枚以下の場所は番号なしの経由地として表示する。
- 地名：写真アプリの州・市名から自動で選ぶ。区・地区名がばらつく都市は州名（例：バンコク）を使う。同じ国で同名の場所が2つあれば、写真の少ない方を「〇〇近郊」とする。
- 年の色：直近3年を青（最新）・オレンジ・緑で塗り分け、それより前の年はまとめてグレー（凡例は「〜2024」など）。新しい年が加わると色は1つずつ古い側へずれる。
- 訪れた国の塗り：場所の座標から国を判定する。
- 画像URLの変更（R2移行・高解像度化）：UUIDで対応するため作り直し不要。

手作業が必要な場合：

- 地名が読みにくい・不正確：`scripts/lib/photoMap.cjs` の `PLACE_NAMES` に「写真アプリの地名 → 表示名」を追加し、`npm run photos:map`。同じ地名を持つすべての場所に効くため、州名（例：京畿道）を書き換えるときは他の場所への影響を確認する。
- 新しい国：取り込みの `COUNTRIES` と国旗（上記）に加え、シンガポールやバチカンのような面積の小さい国は `app/maps/WorldMap.jsx` の `COUNTRY_IDS` にISO 3166の数字コードを追加する。追加しないと国の塗りが付かないことがある（点と順路は表示される）。
- 選別画面を通さずにスクリプトで掲載写真を追加・削除した場合：`npm run photos:map` を実行する。
- まとめる距離・旅の区切りを変える場合：`photoMap.cjs` の `PLACE_RADIUS_KM`・`ABSORB_RADIUS_KM`・`MAIN_PLACE_PHOTOS`、`app/lib/travel-log.mjs` の `TRIP_GAP_DAYS`・`MAIN_PLACE_PHOTOS` を変え、`npm run photos:map` と `npm run test:photos` を実行する。`MAIN_PLACE_PHOTOS` は両方で同じ値にする。
- 年の色を変える・増やす場合：色は `app/maps/travel-map.css`、色分けする年数は `travel-log.mjs` の `DISTINCT_YEARS`。地図ではどの2色も隣り合うため、ライト・ダーク両方で色覚シミュレーションの全組み合わせ検証を通す。4色以上は見分けにくくなるため、増やさずに古い年をまとめる。

地図に出ないもの：位置情報のない写真（`--check` が枚数を表示する）と、撮影日のない写真。どちらも写真一覧には表示される。

守ること：公開する座標は場所の中心を0.05°単位に丸めた値だけとし、写真ごとの緯度経度・住所・元画像の場所を `photo-map.json`・ページ・APIに含めない（`npm run test:photos` が検証する）。`photo-map.json` は手で編集しない。次の保存で上書きされるため、表示名は `PLACE_NAMES` で変える。

## 保存先と公開範囲

| 保存先 | 役割 |
| --- | --- |
| `.local/photos/catalog.json` | 未掲載を含む全候補、UUID、元画像の場所、国・日時・GPS。Git対象外。本番配布対象外。 |
| `.local/photos/cache/` | 選別画面用の縮小画像。Git対象外。 |
| `.local/photos/high-resolution/` | 明示的なPhotoKit復旧で取得した高解像度画像と `export-results.json`。Git・本番配布対象外。 |
| `.local/photos/high-resolution-backups/` | 高解像度への更新前の公開画像と掲載一覧のバックアップ。Git・本番配布対象外。 |
| `app/contents/curated-photos.json` | 選別結果と掲載対象の写真一覧。単一ファイルへの原子的な保存。Gitでバージョン管理する。 |
| `app/contents/photo-map.json` | 地図用の場所（国・名前・丸めた中心座標）と掲載写真UUIDの対応。選別の保存時に自動で作り直す。Gitでバージョン管理する。 |
| `public/images/photos/` | ユーザーが「掲載」にした写真だけの公開用WebP。大小2サイズ。ローカル確認・R2送信用に保持し、Git対象外。 |

`curated-photos.json` はバージョン管理し、掲載画像はGit対象外のローカル保存先に保持する。選別画面を閉じても選別結果とローカルの掲載プレビューは残る。新たに選別した写真は `/images/photos/` のローカルURLから始まる。`npm run photos:r2:upload -- --upload` は掲載対象のWebPをR2へ送り、公開配信の内容照合が済んだ写真から掲載一覧をR2のURLに更新する。移行済みの掲載一覧をデプロイすると、Gitに画像を含めずに本番で表示できる。ローカルURLのままの写真は、画像を含まないGitからのデプロイだけでは表示できない。地図は公開写真のUUIDとローカルの位置情報から `photo-map.json` を作って対応させる。R2移行などでURLだけが変わる場合は作り直し不要。`.local` を削除すると候補・位置情報・キャッシュが失われるため、掃除の対象にしない。

非公開カタログ、元画像の絶対パス、正確なGPSをGit・公開API・公開用画像へ含めない。公開用画像はメタデータを除去する。編集済み画像があれば優先し、未編集の場合はローカル原本、なければプレビューから生成する。通常の取り込み・選別はiCloud上の原本を自動ダウンロードしない。高解像度の復旧は明示的に実行するPhotoKitヘルパーで行い、必要に応じてiCloudから取得する。今回の移行ではユーザーが高解像度画像の取得を依頼している。取得先は非公開の `.local/photos/high-resolution/` とし、写真ライブラリの編集・削除は行わない。

## キーと取り消し

- 取り込み・選別・保存・掲載プレビュー・取り消しにはAPIキーは不要。R2のキーはアップロード用CLIだけで使う。
- R2への掲載対象全体の移行は `npm run photos:r2:upload -- --upload`。お試しアップロードは `npm run photos:r2:preview -- --upload` で、最大3枚・大小6ファイル。どちらも引数なしは送信しない確認モード。秘密値はGit対象外の `.env.local` に置き、ログ・チャット・クライアントへ出さない。
- 「掲載」を「見送り」または「未選別に戻す」に変えると、掲載一覧から外れ、生成済みの公開用画像も削除される。写真アプリの原本は変更しない。
- 「見送り」から「掲載」に変更できる。「未選別に戻す」は選別前の状態に戻す操作。操作履歴をさかのぼるUndo機能ではない。
- 再掲載時はMac内の画像から公開用WebPを生成し直す。元画像またはプレビューをMac内に残しておく。
- 現時点の変更はローカルのPhotos欄に反映される。追加写真の本番掲載にはR2移行とデプロイが必要。本番の掲載解除はデプロイ時に反映される。

## 実装と検証

- 取り込み：`scripts/importApplePhotos.py`。SQLiteを `mode=ro` / `query_only` で読む。Appleの非公開スキーマなのでmacOS更新後はカラムと件数を確認する。
- 保存・画像処理：`scripts/lib/photoCuration.cjs`。掲載一覧と選別状態を一緒に保存し、変換失敗時は既存状態を維持する。選別保存・高解像度更新・R2移行の掲載一覧更新は `scripts/lib/photoManifestLock.cjs` の共有ロックで直列化する。
- 高解像度更新：`scripts/refreshHighResolutionPhotos.cjs` / `scripts/lib/photoHighResolution.cjs`。取得済みのPhotoKit書き出しを使い、掲載対象の低解像度なローカル公開画像を再生成する。`npm run photos:refresh` は確認のみ、`npm run photos:refresh -- --write` が保存。
- R2移行：`scripts/migrateR2Photos.cjs` / `scripts/lib/r2Migration.cjs`。現在の掲載対象だけを送り、大小の公開画像を照合した写真から原子的に掲載URLを保存する。配信Workerは `workers/photos/index.mjs`。
- 選別画面：`app/photos/curate/`。国・日付・状態で絞り込み、60枚ずつ表示・ページをまたいでまとめて選択できる。`usePhotoSelection.js` / `selectionStorage.mjs` がチェックの復元・同期、`saveSelection.mjs` が分割保存を担う。
- 選別API：`app/api/photo-curation/`。開発モード、`PHOTO_CURATION=1`、ループバック、同一オリジンの更新だけを許可。本番は404。これらの制限を保つ。
- 地図：`/maps`（`app/maps/`）。`scripts/lib/photoMap.cjs` が掲載写真を約20km以内の「場所」にまとめ、2枚以下の空港・道中の写真は40km以内の主な場所へ寄せる。地名は写真アプリの州・市名から選び、読みにくい地名は `PLACE_NAMES` で表示名を付ける（同じ地名の全場所に効く）。7日以上写真のない期間で旅を区切る処理は `app/lib/travel-log.mjs`。地名・グループ化を変えたら `npm run photos:map` で作り直し、`npm run photos:map -- --check` で最新か確認できる。年の色分けは `travel-log.mjs` の `yearTone` / `yearLegend`。陸地は `world-atlas` の50m国境データを地図表示時だけ読み込み、外部の地図タイルやAPIキーは使わない。
- 本番へのファイル混入防止：`next.config.mjs` の `outputFileTracingExcludes` で `.local/` を除外している。
- 保存処理等の検証：`npm run test:photos`。一時的な合成画像を使い、ユーザーの選別結果を変更しない。
- 地名の取り込み検証：`PYTHONDONTWRITEBYTECODE=1 python3 scripts/test_importApplePhotos.py`。合成したplistだけを使い、写真ライブラリにはアクセスしない。
- 実行環境：`.nvmrc` のNode.js 24.22.1（24系LTS）、`package.json` の `engines.node` は `24.x`。依存更新はnpm 12.2.1を基準とする。
- lint確認：`npm run lint`。`eslint.config.mjs` のNext.js対応flat configを使い、`.local/`・ビルド出力を検査対象に含めない。
- ビルド確認：`npx next build --webpack`。Next.jsの仕様確認はインストール済みの `node_modules/next/dist/docs/` を優先する。

R2移行時も写真のUUIDと既存の選別結果を維持し、掲載済み画像の配信URLを更新する。取り込み・選別がR2キーに依存しない構成を保つ。

## 掲載対象全体のR2移行

- 使用先は専用バケット `ryoga-photos` とHTTPSの `workers.dev` 配信。Workerの `PHOTOS` バインディングを `ryoga-photos` に接続する。`workers/photos/index.mjs` はGET/HEADだけを許可し、従来の3枚確認用キーと以下のUUID・SHA256形式の画像パスだけを配信する。preenのドメイン・DNS・サービスは変更しない。
- `app/contents/curated-photos.json` の掲載一覧にあり、選別結果が `included` の写真だけを送信する。JP・ES・ALは移行時にも拒否する。未選別・見送りの候補、原本、非公開カタログは送信しない。
- 公開用WebPは拡大用が長辺最大2400px・品質86、一覧用が長辺最大500px・品質76。拡大は行わず、EXIF・GPS・ICC等を除去する。移行時にも画像形式・メタデータ・サイズ・公開フォルダ内の保存先を検証する。
- `npm run photos:r2:upload` は対象枚数・容量・画質不足の確認だけ。`npm run photos:r2:upload -- --upload` で送信する。拡大用の長辺1200px未満がある場合は送信前に停止する。`--ready-only` を加えると画質条件を満たす写真だけを移行し、原本待ちの写真と選別結果はそのまま残す。`--allow-preview` は低解像度を明示的に許容するための例外で、通常の移行には付けない。
- 2026-10-08、選択済み603枚を大小1206ファイル・約305MiBとしてR2へ移行した。うち128枚はPhotoKitから編集後の高解像度版を取得して再生成した。全拡大画像の長辺は2364〜2400pxで、大小すべての公開画像を内容照合済み。UUID・選別結果・撮影情報は保持した。移行完了後、ユーザーの依頼により旧Gyazo写真の一覧とURL参照をサイトから除去し、Photosを選別済み603枚だけに統一した。Gyazoサーバー上の画像には触れていない。これは移行・切り替え時点の記録であり、以降の追加・更新分は各コマンドで確認する。本番サイトへのデプロイはこの移行とは別工程。
- 高解像度が必要な写真はPhotoKitの復旧ヘルパーで取得する。権限確認用のローカルアプリは `.local/photos/Ryoga Photo Export.app`。取得済み画像と結果は `.local/photos/high-resolution/` に保持する。`npm run photos:refresh -- --write` で対象のローカルWebPを更新した後、R2移行を再実行する。通常の `photos:import` と `photos:refresh` 自体はiCloudへダウンロード要求を出さない。
- 復旧の準備は `npm run photos:recover:prepare`（`-- --dry-run` なら確認のみ）。`scripts/preparePhotoRecovery.cjs` が掲載対象の実際のWebP寸法から不足分だけを選び、Swiftヘルパーをローカルアプリとして生成・署名する。起動・権限変更は自動実行しない。Finder等でアプリを開いてmacOSの写真アクセス確認に対応する。PhotoKit `.current` で編集後の画像を取得し、成功分は `export-results.json` に随時保存する。再実行では同じ更新日時の取得済み画像を再利用する。実行中のアプリは上書きしない。
- Cursor経由のCLIには写真ライブラリのentitlementがなく、許可ダイアログ前にPhotoKitが拒否する場合がある。Cursorの権限・TCCは変更せず、専用アプリを使う。HEICの `sips` 変換は制限環境で終了コード0でも破損JPEGになることがあるため、変換後のデコードを検証し、必要なら通常環境で実行する。
- 大量の変換・移行では開発サーバーを一時停止し、完了後に再起動する。掲載JSON更新ごとの再ビルドによる負荷を避ける。共有ロックは終了したPIDの正常なロックだけを回収する。実行中・権限不明・破損したロックを推測で削除しない。
- R2のキーは `photos/<UUID>/<画像ごとのSHA256・64桁>/full.webp` と `photos/<UUID>/<画像ごとのSHA256・64桁>/thumb.webp`。内容が変わるとURLも変わり、旧画像を上書きしない。キャッシュは `public, max-age=31536000, immutable`。元画像の場所・GPS・秘密値をR2のメタデータへ入れない。
- 条件付きPUT（`If-None-Match: *`）を使い、同名がある場合はR2上の内容が同じときだけ再利用する。全オブジェクトについてWorkerの公開URLから取得し、`image/webp` とSHA256の一致を確認する。削除操作は行わない。
- 1枚の大小両方を検証した後、共有ロック内で最新の掲載一覧を読み直し、その写真のURL・サムネイル・寸法だけを原子的に保存する。UUID・選別結果・地名・撮影日時・他の写真の変更は維持する。掲載解除や元画像の変更があれば古い計画では保存しない。ネットワーク処理はロック外で最大4枚ずつ進める。
- 途中で失敗しても保存済みの写真は維持される。同じコマンドの再実行では同じ画像を再利用して照合するため、原本待ちの復旧後も続行できる。`--pending-only` を加えると、現在のローカル画像から求めた配信URL・寸法が保存済みの掲載情報と一致する写真を省略し、未保存・内容更新の写真だけを送る。省略した写真の公開URLはその実行では再確認しない。`--pending-only` を付けずに `--upload` すると、移行済みを含めて全対象を再照合する。3枚確認の `.local/photos/r2-preview.json` は書き換えない。移行コマンドだけで本番サイトのデプロイは行わない。

## R2の3枚確認

- ブログの正規URLは `https://ryoga-hanafusa.com/`。旧 `https://ryoga-hanafusa.vercel.app/` は転送用に維持する。preenは無関係で、そちらのドメイン・DNS・サービスを変更しない。
- `scripts/previewR2Photos.cjs` / `scripts/lib/r2Preview.cjs` は `.env.local` のR2設定を使用する。専用バケット `ryoga-photos` とHTTPSの `workers.dev` 配信を使い、R2キーはCLIだけで読み込む。
- 送信するのは掲載対象の `public/images/photos/` 内のWebPだけ。元画像や非公開カタログは送らない。R2のキーは `photos/<UUID>.webp` と `photos/<UUID>-thumb.webp`。
- 同名のR2オブジェクトは条件付きPUTで上書きを防ぎ、内容が同じ場合だけ再利用する。削除操作は行わない。6ファイルすべての公開URLの取得・内容照合が成功してから `.local/photos/r2-preview.json` を保存する。
- `/photos/r2-preview` はローカル開発・選別モード専用。本番404。最初に確認した最大3枚のUUIDだけを表示し、現在の掲載対象から外れたものは表示しない。最新の掲載一覧に同じUUIDのR2画像があれば、そのURL・サムネイル・寸法を優先する。配信元は非公開の確認ファイルと完全一致するオリジンに限定し、従来のキーまたはUUID・ハッシュ形式の画像パスを検証する。不完全なURLは元の確認画像へ戻す。画面を開いても掲載一覧・UUID・選別結果は変更しない。
- 再実行では前回の確認写真を再利用する。前回の写真が掲載対象から外れていた場合は停止し、別の写真を自動送信しない。ローカルでの掲載解除によるR2上の画像削除は未実装。

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
