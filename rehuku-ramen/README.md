# Rehuku Ramen (麺屋 Rehuku)

福島県福島市にある架空のラーメン店「麺屋 Rehuku」のWebサイトです。
React + Vite + Tailwind CSS で構築されています。

## 特徴

- **モダンなデザイン**: 黒と木目調をベースにした高級感のある和風デザイン
- **レスポンシブ対応**: スマートフォンからPCまで快適に閲覧可能
- **アニメーション**: Framer Motionを使用した滑らかな動き
- **高速な動作**: Viteによる高速なビルドと動作

## 技術スタック

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide React](https://lucide.dev/) (アイコン)

## 開発環境のセットアップ

このプロジェクトをローカル環境で実行するには、以下の手順に従ってください。

### 前提条件

- Node.js (v18以上推奨)
- npm

### インストールと実行

1. リポジトリをクローンします
   ```bash
   git clone https://github.com/YOUR_USERNAME/rehuku-ramen.git
   cd rehuku-ramen
   ```

2. 依存関係をインストールします
   ```bash
   npm install
   ```

3. 開発サーバーを起動します
   ```bash
   npm run dev
   ```

4. ブラウザで `http://localhost:5173` (または表示されたURL) にアクセスします

## ビルド

本番環境用にビルドするには以下のコマンドを実行します。

```bash
npm run build
```

`dist` ディレクトリに静的ファイルが生成されます。

## ライセンス

Apache-2.0
