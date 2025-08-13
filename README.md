# Eagle Slideshow Plugin

Eagle画像管理ソフト用のスライドショープラグインです。選択した画像を自動再生し、評価（★）を付けることができます。

## 📦 機能概要

- 選択画像のスライドショー表示
- 自動再生・一時停止
- 前後移動（ボタン・キーボード操作）
- 評価（★1〜5）付与
- インジケーター表示
- UIの自動非表示（マウス操作で再表示）

## 🖥️ 動作環境

- Eagle バージョン：すべてのプラットフォーム対応
- プラグインウィンドウサイズ：592 × 1056（非フレーム）

## 🚀 インストール方法

1. `manifest.json` を含むフォルダを Eagle のプラグインフォルダに配置
2. Eagle を再起動
3. プラグイン一覧から「Eagle Slideshow Plugin」を起動

## 📁 ディレクトリ構成
```
eagle-slideshow-plugin/
├── index.html
├── manifest.json
├── js/
│   ├── effects/
│   │   ├── animation-controller.js
│   │   ├── animations.css
│   │   ├── cinemagraph.js
│   │   ├── crossfade.css
│   │   ├── crossfade.js
│   │   ├── glitch.css
│   │   ├── kenburns.css
│   │   ├── scroll-sync.js
│   │   ├── parallax.js
│   │   ├── particles.js
│   │   ├── svg-mask.js
│   │   └── tilt3d.js
│   ├── config.js
│   ├── eagle-api.js
│   ├── music-controller.js
│   ├── plugin.js
│   ├── rating.js
│   ├── slideshow-core.js
│   ├── slideshow-controls.js
│   └── ui-controller.js 
├── src/
│   └── styles/
│       ├── layout.css
│       └── responsive.css
├── assets/
│   ├── audio/
│   │   └── BGM.mp3
│   ├── icons/
│   │   ├── film.svg
│   │   ├── music.svg
│   │   ├── music2.svg
│   │   ├── pause.svg
│   │   └── play.svg
│   ├── video/
│   │   └── loop.mp4
│   └── logo.png
└── README.md
```
## 🛠️ 開発者向け情報

- `plugin.js`：Eagleイベントのエントリーポイント
- `eagle-api.js`：Eagle APIとの通信（選択・評価）
- `ui-controller.js`：UI構築・イベント管理
- `slideshow.css`：スタイル定義（レスポンシブ対応）

## 📄 ライセンス

MIT License