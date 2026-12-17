# IgxDataChart ツールチップに表示される内容をカスタマイズする

IgxDataChart のツールチップに表示される内容を、`ng-template` で作ったテンプレートに差し替えるサンプルです。
シリーズの `tooltipTemplate` にテンプレートの参照を設定し、`showDefaultTooltip` を `false` にすると、既定のツールチップの代わりに、そのテンプレートが表示されます。
テンプレートの中では、`series` でシリーズの情報を、`item` でバインドされているデータの情報を取得できます。

詳しい解説は、KB 記事「[IgxDataChart ツールチップに表示される内容をカスタマイズする](https://kb.jp.infragistics.com/?p=5957)」を参照してください。

## ポイント

- [src/app/home/home.html](src/app/home/home.html): `ng-template` でツールチップ用のテンプレートを作り、散布図 (折れ線) シリーズの `tooltipTemplate` に指定しています。同じシリーズで `showDefaultTooltip` を `false` にしています。
- [src/app/home/home.ts](src/app/home/home.ts): チャートに表示するデータと、チャートのモジュールの import を定義しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
