# 07. ストリークカウンター機能 - 開発チケット

## 概要
現在の連続達成日数（ストリーク）を計算・表示する機能。モチベーション維持のための重要な指標を提供。

## 要件
### 機能要件
- 現在のストリーク（連続達成日数）の計算
- 最長ストリークの記録・表示
- 今日の記録でストリークが途切れる場合の警告
- ストリーク復活の表示

### 計算ロジック
- 今日から過去に遡って連続した完了日数をカウント
- 未記録日は完了扱いしない
- 今日が未完了の場合はカウントしない

## 技術仕様
### コンポーネント構成
```
/components/
  /streak/
    - StreakDisplay.tsx (ストリーク表示)
    - StreakBadge.tsx (バッジ表示)
    - StreakWarning.tsx (警告表示)
```

### 計算関数
```typescript
// utils/streakCalculator.ts
function calculateCurrentStreak(records: Record[]): number
function calculateLongestStreak(records: Record[]): number
function isStreakAtRisk(records: Record[]): boolean
```

### 表示仕様
- 大きな数字でストリーク数を表示
- 火のアイコンやバッジでの装飾
- 最長記録との比較表示
- ストリーク継続への励ましメッセージ

## タスク詳細
- [ ] ストリーク計算ロジックの実装
- [ ] StreakDisplayコンポーネントの実装
- [ ] 最長ストリーク記録機能
- [ ] StreakBadgeコンポーネント
- [ ] ストリーク警告機能
- [ ] 励ましメッセージの実装
- [ ] アニメーション効果（数字カウントアップ）
- [ ] ストリーク更新時の祝福演出

## 見積もり
- **作業時間**: 3-4時間
- **優先度**: Medium

## 依存関係
- 前提: データレイヤー構築、日次記録機能
- 後続: UI統合、最終調整