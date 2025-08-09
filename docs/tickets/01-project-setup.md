# 01. プロジェクト環境セットアップ - 開発チケット

## 概要
HabitGridアプリ開発のための初期環境構築とプロジェクト設定を行います。

## 要件
- Expo SDK 53環境の構築
- 必要なパッケージのインストール
- 開発環境の動作確認

## 技術仕様
### 主要パッケージ
```json
{
  "@react-native-async-storage/async-storage": "^1.21.0",
  "@react-navigation/native": "^6.1.0",
  "@react-navigation/bottom-tabs": "^6.5.0",
  "react-native-calendars": "^1.1302.0"
}
```

### ファイル構成
- パッケージ依存関係の更新
- TypeScript設定の確認

## タスク詳細
- [ ] 必要パッケージのpackage.jsonへの追加
- [ ] npm installの実行
- [ ] Expo Goでの動作確認（iOS/Android）
- [ ] TypeScript設定の確認

## 見積もり
- **作業時間**: 1-2時間
- **優先度**: High

## 依存関係
- 前提: Expo CLI環境
- 後続: 全ての開発タスク