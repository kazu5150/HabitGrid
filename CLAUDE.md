# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

HabitGrid is an Expo/React Native application built with:
- **Expo SDK 53** with the new architecture enabled
- **Expo Router** for file-based navigation with typed routes
- **React Native 0.79.5** with React 19
- **TypeScript** with strict mode enabled
- Cross-platform support (iOS, Android, Web)

## Development Commands

```bash
# Install dependencies
npm install

# Start development server
npm start
# or
npx expo start

# Platform-specific development
npm run android    # Start Android development
npm run ios        # Start iOS development  
npm run web        # Start web development

# Code quality
npm run lint       # Run ESLint

# Reset project to blank state
npm run reset-project
```

## Architecture

### File-Based Routing Structure
- **app/_layout.tsx**: Root layout with theme provider and font loading
- **app/(tabs)/_layout.tsx**: Tab navigation layout with haptic feedback
- **app/(tabs)/index.tsx**: Home screen
- **app/(tabs)/explore.tsx**: Explore screen
- **app/+not-found.tsx**: 404 error screen

### Core Component System
- **ThemedText**: Typography component with light/dark theme support and predefined styles (title, subtitle, default, defaultSemiBold, link)
- **ThemedView**: Container component with automatic theme-aware background colors
- **ParallaxScrollView**: Scroll view with parallax header effect
- **HapticTab**: Tab bar component with haptic feedback
- **IconSymbol**: Cross-platform icon system with iOS-specific variants

### Theme System
- **Colors.ts**: Centralized color definitions for light/dark modes
- **useColorScheme**: Hook for detecting system color scheme
- **useThemeColor**: Hook for resolving theme-aware colors
- Automatic dark/light mode switching based on system preferences

### Path Aliases
- `@/*` maps to root directory for clean imports (e.g., `@/components/ThemedText`)

## Key Features

### Cross-Platform Development
- iOS: Supports tablets, blur effects on tab bar
- Android: Edge-to-edge display, adaptive icon
- Web: Metro bundler with static output

### Platform-Specific Components
- IconSymbol has iOS-specific implementation (`IconSymbol.ios.tsx`)
- TabBarBackground has iOS-specific blur effects
- Platform-specific styling using `Platform.select()`

### Asset Management
- Custom fonts: SpaceMono loaded via expo-font
- Images stored in `/assets/images/` with multiple resolutions
- App icons and splash screens configured in app.json

## Development Notes

### TypeScript Configuration
- Strict mode enabled
- Extends expo/tsconfig.base
- Path aliases configured for clean imports

### ESLint Setup
- Uses expo/flat config
- Ignores dist directory
- Run `npm run lint` to check code quality

### Project Reset
- Use `npm run reset-project` to get a fresh start
- Script moves current code to `/app-example/` or deletes it
- Creates minimal app structure for new development

---

# HabitGrid - 習慣トラッカーアプリ要件定義書

## 1. プロジェクト概要

### 1.1 プロジェクト名
**HabitGrid**

### 1.2 プロジェクトの目的
GitHubの草（コントリビューショングラフ）のような視覚的フィードバックを提供し、習慣継続のモチベーション維持を支援する習慣トラッカーアプリの開発

### 1.3 対象プラットフォーム
React Native（iOS/Android対応）

### 1.4 開発方針
- ローカルストレージで十分（初期はクラウド不要）
- 比較的シンプルなUI
- カレンダーライブラリを活用

## 2. 機能要件

### 2.1 MVP機能（最小限）

#### 2.1.1 習慣管理機能
- **習慣の追加・削除**
  - 習慣名の設定のみ（シンプル）
  - 複数習慣の管理

#### 2.1.2 記録機能
- **今日の記録**
  - タップで完了/未完了を切り替え
  - 当日分のみ記録可能

#### 2.1.3 視覚化機能
- **グリッド表示（GitHub草風）**
  - 年間カレンダービューで継続日数を確認
  - 色の濃淡で達成状況を表現（グレー/薄緑/濃緑）

- **ストリーク表示**
  - 現在の連続達成日数のみ

## 3. 非機能要件

### 3.1 パフォーマンス要件
- アプリ起動時間：3秒以内
- 画面遷移時間：1秒以内
- データ読み込み時間：2秒以内

### 3.2 使いやすさ要件
- 直感的な操作（タップで記録完了）
- シンプルで分かりやすいUI
- 日本語・英語対応

### 3.3 信頼性要件
- データ損失防止機能
- アプリクラッシュ時の自動復旧
- ローカルデータの定期バックアップ

### 3.4 セキュリティ要件
- ローカルデータの暗号化
- 個人情報の適切な管理

## 4. 技術要件

### 4.1 開発技術
- **フレームワーク**: Expo (React Native)
- **Expo SDK**: 最新安定版
- **言語**: TypeScript
- **状態管理**: Context API + useReducer（MVPのため軽量）
- **ローカルストレージ**: @react-native-async-storage/async-storage
- **カレンダーライブラリ**: react-native-calendars（Expo対応）
- **ナビゲーション**: @react-navigation/native

### 4.2 対応OS
- Expo Go対応範囲に準拠
- iOS 13.0以上
- Android 6.0（API Level 23）以上

### 4.3 Expo設定
- **開発モード**: Expo Go（開発中）
- **ビルド**: EAS Build（リリース時）
- **必要な権限**: なし（MVPでは通知機能なし）

## 5. 画面構成

### 5.1 MVP画面構成（3画面のみ）
1. **ホーム画面**: 習慣一覧 + 今日の記録ボタン
2. **グリッド画面**: 選択した習慣の年間表示
3. **習慣追加画面**: 名前入力のみのシンプル画面

## 6. データ構造

### 6.1 習慣データ（MVP版）
```typescript
interface Habit {
  id: string;
  name: string;
  createdAt: Date;
  isActive: boolean;
}
```

### 6.3 MVPデータ構造（簡略版）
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

## 7. MVP（最小実用プロダクト）の範囲

### 7.1 MVPに含める機能
**必須機能のみに絞り込み**

#### コア機能
- ✅ 習慣の追加・削除（名前のみ、色は固定）
- ✅ 今日の習慣記録（完了/未完了の2択）
- ✅ 年間グリッド表示（GitHub草風）
- ✅ 連続達成日数（ストリーク）の表示
- ✅ ローカルデータ保存

#### 画面構成（MVP）
1. **メイン画面**: 習慣一覧 + 今日の記録
2. **グリッド画面**: 年間カレンダー表示
3. **習慣追加画面**: シンプルな名前入力のみ

### 7.2 MVPでは実装しない機能
- 統計・分析機能
- 通知機能
- カスタム色設定
- データエクスポート
- バッジシステム
- 複雑な設定画面

## 8. Expo開発の利点とMVPでの活用

### 8.1 Expo使用のメリット
- **高速開発**: ネイティブ設定不要で即座に開発開始
- **簡単テスト**: Expo Goでリアルデバイステスト
- **クロスプラットフォーム**: iOS/Android同時開発
- **豊富なライブラリ**: Expo SDK内蔵ライブラリの活用

### 8.2 MVPでのExpo活用
- **AsyncStorage**: 簡単なローカルデータ保存
- **React Navigation**: スムーズな画面遷移
- **Expo Constants**: デバイス情報取得
- **Expo Updates**: 将来的なOTAアップデート

### 8.3 主要依存パッケージ（Expo対応）
```json
{
  "expo": "~51.0.0",
  "@react-native-async-storage/async-storage": "^1.21.0",
  "@react-navigation/native": "^6.1.0",
  "@react-navigation/stack": "^6.3.0",
  "react-native-calendars": "^1.1302.0",
  "react-native-svg": "^15.0.0",
  "react-native-screens": "*",
  "react-native-safe-area-context": "*"
}
```