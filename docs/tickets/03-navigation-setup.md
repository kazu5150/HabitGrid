# 03. ナビゲーション設定 - 開発チケット

## 概要
React NavigationとExpo Routerを使用した3画面構成のナビゲーション実装。

## 要件
### 画面構成
1. **ホーム画面** (`/home`): 習慣一覧 + 今日の記録ボタン
2. **グリッド画面** (`/grid/[habitId]`): 選択した習慣の年間表示
3. **習慣追加画面** (`/add-habit`): 名前入力のみのシンプル画面

### ナビゲーション要件
- タブナビゲーションまたはスタックナビゲーション
- 型安全なルーティング（TypeScript）
- 戻るボタンの適切な動作

## 技術仕様
### ファイル構成
```
/app/
  - _layout.tsx (Root layout)
  - (tabs)/
    - _layout.tsx (Tab layout)
    - index.tsx (Home screen)
    - add-habit.tsx (Add habit screen)
  - grid/
    - [habitId].tsx (Grid screen with dynamic route)
```

### 使用技術
- Expo Router (file-based routing)
- TypedRoutes for type safety

## タスク詳細
- [ ] app/(tabs)/_layout.tsxの更新（タブ設定）
- [ ] ホーム画面の基本構造作成
- [ ] 習慣追加画面の作成
- [ ] グリッド画面の動的ルート実装
- [ ] ナビゲーション間でのパラメータ受け渡し
- [ ] 型安全なナビゲーションフックの実装
- [ ] 各画面での基本レイアウト確認

## 見積もり
- **作業時間**: 3-4時間
- **優先度**: High

## 依存関係
- 前提: プロジェクト環境セットアップ
- 後続: 各画面の詳細実装