# TOBESUKI v13 — Cloudflare Workers + D1

この版は Pages Functions の `/functions` 構成から、Cloudflare Workers の「Worker script + Static Assets」構成へ移行しています。

## 1. D1

既存のD1をそのまま使います。

`schema.sql` を既存D1の Console で実行してください。

作成されるテーブル:

- `stamp_backups`

## 2. Workerをデプロイ

Wranglerを使う場合:

```bash
npx wrangler deploy
```

Cloudflare Dashboardから設定する場合は、このプロジェクトをWorkerとしてデプロイしてください。

重要: この版では `worker.js` があるため、以前の「static assets only」Workerではありません。

## 3. D1 Binding

デプロイ後:

Workers & Pages → tobesuki → Settings → Bindings → Add binding → D1 database

Variable name:

```text
DB
```

Database:

```text
作成済みのTOBESUKI用D1
```

を選択して保存してください。

## 4. 確認

ブラウザで:

```text
/api/backup-stamps?device=16文字以上の任意のID
```

を開いて、`found:false` が返ればWorkerからD1へ接続できています。

## 注意

このZIPはD1の接続基盤を直すものです。既存フロントに存在する `/api/stamps` `/api/me` `/api/journeys` などの別APIは、このZIPには元々実装が入っていないため、この版では新規実装していません。

## パイロットの週次集計

Worker 公開前に `schema.sql` を既存の D1 に適用します。閲覧・旅程の保存とリンク共有・端末への味印保存は登録なしで使えます。Cloudflare 版はアカウント同期 API がないため、対応する認証サービスとバックエンドを確認できる場合に限り、味印帳に登録・ログインを表示します。

運営側の週次レポートを使う場合は、32文字以上のランダムな値を `npx wrangler secret put PILOT_REPORT_TOKEN` で登録します。運営担当者がパイロット事業者ごとに以下を取得し、その事業者分だけを共有します。トークンは配布しません。

```sh
curl --fail --silent --show-error \
  --header "Authorization: Bearer $TOBESUKI_REPORT_TOKEN" \
  "$TOBESUKI_BASE_URL/api/pilot-report?store=store-028"
```

日本時間の前週（月曜から日曜）を集計します。過去週は `&week=YYYY-MM-DD` に月曜の日付を指定します。イベントは物語閲覧、次の一軒のタップ（起点と選んだ店）、旅程追加、訪問意向の選択、アプリ内カメラによる味印QRの読取、外部購入案内を開いた回数です。デモボタンと外部からのQRリンクの直接表示はカメラ読取に含めません。氏名・連絡先・端末ID・現在地はこの集計に送信しません。

数値は行動の延べ回数です。訪問の事実や購入完了の記録には使えません。成功報酬に使う場合は、店舗と別途合意した注文コード・注文記録などで照合します。

公開情報で補完した店舗情報は `public/trip-tools.js` で管理します。営業時間内の絞り込みには、曜日・営業時間を確認できた店舗のみ出します。臨時休業・在庫は公式案内を参照してください。
