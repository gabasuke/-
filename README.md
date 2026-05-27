# わがままきまま 集客LP

石垣島の居酒屋「わがままきまま」向けの、来店・予約・Instagramフォロー誘導に特化したNext.jsサイトです。

## 起動

```bash
npm run dev
```

## 運用時に差し替える主な箇所

- 店舗電話番号、予約URL、Instagram URL、住所、営業時間: `data/site.ts`
- ファーストビュー、メニュー、ギャラリー画像: `data/site.ts`
- 日本語/英語コピー: `messages/ja.json`, `messages/en.json`
- SEO title / description: `data/site.ts`
- OGP画像: `app/layout.tsx`

## 予約リンク

`data/site.ts` の `reservationLinks` を変更すると、PC右下固定CTA、スマホ下部固定ナビ、予約セクション、Instagram導線へ反映されます。

## 確認コマンド

```bash
npm run lint
npm run typecheck
npm run build
```
