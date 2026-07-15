# React Leaflet Map Sample

React + Leafletで、地図表示・マーカー・ポップアップ・現在地取得を試すサンプルです。

Vite + React + TypeScript環境で、React Leafletを使って地図UIの基本機能を確認します。

## 概要

このリポジトリでは、React Leafletを使って以下の地図機能を実装しています。

* OpenStreetMapの地図タイルを表示する
* 複数の地点にマーカーを表示する
* マーカークリック時にポップアップを表示する
* 地図クリックで任意の地点にマーカーを追加する
* ブラウザのGeolocation APIで現在地を取得する
* 取得した現在地へ地図を移動する

Leafletの基本機能を、Reactコンポーネントとして扱う流れを確認するためのサンプルです。

## 使用技術

* React
* TypeScript
* Vite
* Leaflet
* React Leaflet
* OpenStreetMap
* Geolocation API

## このサンプルで確認できること

* `MapContainer` で地図を表示する
* `TileLayer` でOpenStreetMapのタイルを表示する
* `Marker` で地図上にマーカーを表示する
* `Popup` でマーカーに吹き出しを表示する
* 配列データから複数マーカーを表示する
* `useMapEvents` で地図クリックイベントを取得する
* `useMap` で地図インスタンスを操作する
* `map.flyTo()` で指定位置へ地図を移動する
* `navigator.geolocation` で現在地を取得する

## セットアップ

依存関係をインストールします。

```cmd
npm install
```

## 起動方法

開発サーバーを起動します。

```cmd
npm run dev
```

ブラウザで以下を開きます。

```txt
http://localhost:5173
```

## 動作確認

画面を開いたら、以下を確認します。

* 地図が表示される
* 東京駅、皇居外苑、日本橋のマーカーが表示される
* マーカーをクリックするとポップアップが表示される
* 地図をクリックすると、その地点にマーカーが追加される
* 「現在地へ移動」ボタンを押すと、位置情報の許可ダイアログが表示される
* 現在地取得を許可すると、現在地へ地図が移動する

## 主なファイル構成

```txt
src/
├─ App.tsx
├─ main.tsx
├─ index.css
├─ data/
│  └─ locations.ts
└─ components/
   ├─ MapView.tsx
   └─ CurrentLocationButton.tsx
```

主な役割は以下です。

```txt
src/main.tsx
Leaflet CSSとアプリ全体の読み込み

src/App.tsx
画面全体のレイアウト

src/data/locations.ts
地図上に表示する地点データ

src/components/MapView.tsx
地図表示、マーカー、ポップアップ、クリック地点追加

src/components/CurrentLocationButton.tsx
現在地取得と地図移動ボタン

src/index.css
地図サイズやボタン配置などのスタイル
```

## 補足

### LeafletのCSSについて

Leafletを使う場合は、LeafletのCSSを読み込む必要があります。

```tsx
import 'leaflet/dist/leaflet.css';
```

このサンプルでは `src/main.tsx` で読み込んでいます。

CSSを読み込まないと、地図やマーカーの表示が崩れることがあります。

### 地図の高さについて

地図を表示する要素には高さを指定する必要があります。

```css
.map-container {
  height: 560px;
  width: 100%;
}
```

高さがない場合、地図が表示されないことがあります。

### 現在地取得について

現在地取得には、ブラウザのGeolocation APIを使用しています。

現在地を取得する際は、ブラウザで位置情報の利用許可が必要です。

また、現在地取得はHTTPSまたは `localhost` などの安全なコンテキストでのみ利用できる場合があります。

### OpenStreetMapタイルについて

このサンプルでは、学習用としてOpenStreetMapのタイルを使用しています。

```tsx
<TileLayer
  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
/>
```

実運用で利用する場合は、OpenStreetMapのタイル利用ポリシーを確認してください。

アクセス数が多いサービスや商用利用では、用途や規模に応じて、専用のタイル配信サービスや地図APIの利用も検討します。

### マーカーが表示されない場合

環境によっては、Leafletのデフォルトマーカー画像のパスが正しく解決されないことがあります。

その場合は、マーカーアイコンを明示的に設定する方法を検討してください。

## 参考

* React Leaflet - Installation
  https://react-leaflet.js.org/docs/start-installation/

* React Leaflet - Events example
  https://react-leaflet.js.org/docs/example-events/

* Leaflet - Quick Start Guide
  https://leafletjs.com/examples/quick-start/

* Leaflet - Reference
  https://leafletjs.com/reference.html

* OpenStreetMap Tile Usage Policy
  https://operations.osmfoundation.org/policies/tiles/

## 関連記事

* Qiita: https://qiita.com/hiro92196/items/01077753215b3ec64d7f
