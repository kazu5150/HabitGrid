# 02. データレイヤー構築 - 開発チケット

## 概要
習慣とレコードのデータ管理システムの構築。ローカルストレージ（AsyncStorage）を使用したCRUD操作の実装。

## 要件
### データ構造
```typescript
interface Habit {
  id: string;
  name: string;
  createdAt: Date;
  isActive: boolean;
}

interface Record {
  id: string;
  habitId: string;
  date: string; // YYYY-MM-DD
  completed: boolean;
}
```

### 機能要件
- 習慣の作成・読み取り・更新・削除
- レコードの作成・読み取り・更新
- データの永続化（AsyncStorage）

## 技術仕様
### ファイル構成
```
/src/
  /types/
    - index.ts (データ型定義)
  /services/
    - habitService.ts (習慣管理)
    - recordService.ts (記録管理)  
    - storageService.ts (ストレージ操作)
  /hooks/
    - useHabits.ts
    - useRecords.ts
```

### Context設計
- HabitContext: 習慣データの状態管理
- RecordContext: 記録データの状態管理

## タスク詳細
- [ ] データ型定義の作成（types/index.ts）
- [ ] AsyncStorageサービスの実装
- [ ] 習慣管理サービスの実装
- [ ] 記録管理サービスの実装
- [ ] カスタムフックの作成
- [ ] Context Providerの実装
- [ ] 単体テストの作成

## 見積もり
- **作業時間**: 4-6時間
- **優先度**: High

## 依存関係
- 前提: プロジェクト環境セットアップ
- 後続: 画面実装、状態管理