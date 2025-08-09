# 📊 HabitGrid - 習慣追跡アプリ

**HabitGrid**は、毎日の習慣を楽しく継続できるモバイルアプリです。GitHub風のコントリビューショングリッドで、あなたの努力を視覚的に確認できます。

![React Native](https://img.shields.io/badge/React%20Native-0.79.5-blue)
![Expo](https://img.shields.io/badge/Expo-53.0.0-000020)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-3178c6)

## ✨ 特徴

- 🎨 **美しいダークテーマ**: 目に優しいモダンなデザイン
- 📱 **簡単操作**: タップするだけで習慣を記録
- 📊 **GitHub風グリッド**: 年間の活動を一目で確認
- 🔥 **ストリーク機能**: 連続達成日数で継続をモチベート
- 💾 **オフライン対応**: インターネット接続不要で使用可能
- 🌍 **クロスプラットフォーム**: iOS・Android・Webで動作

## 📱 スクリーンショット

### ホーム画面
- 今日の習慣一覧
- 完了状況の確認
- ワンタップで記録

### 習慣追加画面
- 新しい習慣を簡単登録
- 分かりやすい入力フォーム

### グリッド画面
- GitHub風の年間活動表示
- ストリーク統計
- 詳細な達成履歴

## 🚀 始め方（初心者向け）

### 必要なもの
- **Node.js** (バージョン18以上) - [ダウンロード](https://nodejs.org/)
- **Expo Go**アプリ (スマートフォン) - [iOS](https://apps.apple.com/jp/app/expo-go/id982107779) / [Android](https://play.google.com/store/apps/details?id=host.exp.exponent)

### 1. プロジェクトのダウンロード
```bash
# GitHubからプロジェクトをクローン
git clone https://github.com/kazu5150/HabitGrid.git

# プロジェクトフォルダに移動
cd HabitGrid
```

### 2. 必要なライブラリをインストール
```bash
# パッケージをインストール（少し時間がかかります）
npm install
```

### 3. アプリを起動
```bash
# 開発サーバーを起動
npx expo start
```

### 4. スマートフォンで確認
1. ターミナルにQRコードが表示されます
2. スマートフォンのExpo Goアプリを開く
3. QRコードをスキャン
4. アプリが起動します！

## 💻 技術スタック

| 技術 | 用途 |
|------|------|
| **React Native** | スマートフォンアプリ開発 |
| **Expo** | 開発環境・ビルドツール |
| **TypeScript** | 型安全なJavaScript |
| **AsyncStorage** | データ保存 |
| **Expo Router** | 画面遷移管理 |
| **React Native Reanimated** | アニメーション |

## 📂 プロジェクト構造

```
HabitGrid/
├── app/                    # 画面コンポーネント
│   ├── (tabs)/            # タブ画面
│   │   ├── index.tsx      # ホーム画面
│   │   └── add-habit.tsx  # 習慣追加画面
│   └── grid/              # グリッド画面
├── src/                   # ビジネスロジック
│   ├── contexts/          # データ管理
│   ├── services/          # データ操作
│   ├── hooks/             # カスタムフック
│   └── types/             # TypeScript型定義
├── constants/             # 色・設定
└── components/            # 再利用可能なコンポーネント
```

## 🎯 主な機能

### 習慣管理
- ✅ 習慣の追加・削除
- ✅ 長押しで削除確認
- ✅ 習慣名のカスタマイズ

### 日次記録
- ✅ タップで完了/未完了を切り替え
- ✅ ハプティックフィードバック
- ✅ リアルタイム統計更新

### 視覚化
- ✅ GitHub風コントリビューショングリッド
- ✅ 現在のストリーク表示
- ✅ 最長ストリーク記録
- ✅ 総完了日数

## 🛠️ 開発者向け情報

### 利用可能なスクリプト
```bash
npm start          # 開発サーバー起動
npm run lint       # コードチェック
npm run typecheck  # 型チェック
```

### データ構造
```typescript
interface Habit {
  id: string;
  name: string;
  createdAt: string;
}

interface Record {
  id: string;
  habitId: string;
  date: string;
  completed: boolean;
}
```

## 🤝 コントリビューション

プロジェクトへの貢献を歓迎します！

1. このリポジトリをフォーク
2. 新しいブランチを作成 (`git checkout -b feature/amazing-feature`)
3. 変更をコミット (`git commit -m 'Add amazing feature'`)
4. ブランチにプッシュ (`git push origin feature/amazing-feature`)
5. プルリクエストを作成

## 📝 ライセンス

このプロジェクトはMITライセンスの下で公開されています。詳細は[LICENSE](LICENSE)ファイルをご覧ください。

## 🙏 謝辞

- [Expo](https://expo.dev/) - 素晴らしい開発体験
- [React Native](https://reactnative.dev/) - クロスプラットフォーム開発
- GitHub - コントリビューショングリッドのインスピレーション

## 📞 サポート

質問や問題がありましたら、以下の方法でお気軽にお問い合わせください：

- 🐛 [Issues](https://github.com/kazu5150/HabitGrid/issues) - バグ報告・機能要望
- 💬 [Discussions](https://github.com/kazu5150/HabitGrid/discussions) - 質問・相談

---

**HabitGrid**で毎日の小さな成長を記録し、継続の力を実感してください！ 🌱✨