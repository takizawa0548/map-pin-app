# Map Pin App

Google Maps上に指定座標のピンを立て、吹き出しでピン情報を表示するReactアプリ。吹き出し内のボタンでピンIDをstateに保存できる。

**公開URL:** https://map-pin-app-rho.vercel.app

## 技術スタック

- React + TypeScript (Vite)
- [@vis.gl/react-google-maps](https://github.com/visgl/react-google-maps)
- Tailwind CSS
- Vercel (ホスティング)

## セットアップ

```bash
npm install
```

`.env` を作成してAPIキーを設定：

```
VITE_GOOGLE_MAPS_API_KEY=your_api_key_here
```

```bash
npm run dev
```

## ピンデータの追加・変更

`src/data/pins.ts` の配列を編集するだけで追加できる。

```ts
{
  id: 'pin-008',       // 一意なID
  lat: 35.6812,        // 緯度
  lng: 139.7671,       // 経度
  title: '場所の名前',
  description: '説明文',
}
```

`git push` するとVercelが自動デプロイする。

## APIキーのセキュリティ設定

[Google Cloud Console](https://console.cloud.google.com/apis/credentials) でAPIキーのHTTPリファラーを制限することを推奨：

```
https://map-pin-app-rho.vercel.app/*
http://localhost:5173/*
```

## Google Maps APIのコスト

### 基本的な考え方

課金されるのは**地図の表示（マップロード）**のみ。ピンの数・クリック・吹き出しは追加料金なし。

### 料金表

| 月間マップロード数 | 費用 |
|---|---|
| 〜28,000回 | **無料**（毎月$200クレジット自動付与） |
| 〜100,000回 | 約$560/月 |
| 100,000回〜 | ボリュームディスカウントあり（要Google営業） |

> 28,000回 = 毎日900回ページを開いても無料

### 商用利用

商用利用は最初から想定内で、追加申請は不要。無料枠を超えた分だけ課金される従量制。

社内ツール・業務アプリ程度のアクセス数であればほぼ確実に無料枠内におさまる。一般公開して大量アクセスが見込まれる場合は事前にコスト試算を推奨。

### 利用規約上の注意

Google マップ上に他の地図サービスへの誘導やGoogleの競合サービスの広告を表示することは規約違反となる。
