# 薬師堂クエスト・アドベンチャーアプリ

宝性院白岡堂 薬師堂の歴史と文化を学ぶデジタル参拝体験アプリです。

## 機能

- **謎解きクエスト**: 薬師堂の歴史と伝説を巡る冒険
- **フォトミッション**: 特別な瞬間を撮影してポイント獲得
- **デジタルおみくじ**: 薬師如来のご利益をデジタルで体験
- **AR体験**: 過去の風景と伝説の人物に出会う（開発中）

## 自動写真削除機能

このアプリには毎月のフォトコンテスト写真を自動削除する機能が組み込まれています。

### 仕組み
- **実行タイミング**: 毎月1日0時（JST）
- **削除対象**: 前月末までに投稿された全ての写真
- **削除範囲**: Supabaseストレージの画像ファイル + データベースレコード + 関連いいねデータ

### 技術実装
1. **Supabaseエッジ関数**: `/supabase/functions/monthly-photo-cleanup/`
2. **GitHub Actions**: `.github/workflows/monthly-photo-cleanup.yml`
3. **自動実行**: GitHub Actionsのcronスケジュール

### 必要な設定

GitHub Actionsが動作するために、以下のシークレットをGitHubリポジトリに設定してください：

1. **SUPABASE_URL**: あなたのSupabaseプロジェクトURL
2. **SUPABASE_ANON_KEY**: SupabaseのAnonymous Key

#### シークレット設定手順
1. GitHubリポジトリの「Settings」タブを開く
2. 左メニューから「Secrets and variables」→「Actions」を選択
3. 「New repository secret」をクリック
4. 以下を追加：
   - Name: `SUPABASE_URL`, Value: `https://your-project.supabase.co`
   - Name: `SUPABASE_ANON_KEY`, Value: `your-anon-key`

### 手動実行

緊急時や テスト時には手動で削除を実行できます：

```bash
# Supabaseエッジ関数を直接呼び出し
curl -X POST https://your-project.supabase.co/functions/v1/monthly-photo-cleanup \
  -H "Authorization: Bearer YOUR_ANON_KEY"
```

または、GitHub Actionsの「Actions」タブから「Monthly Photo Cleanup」ワークフローを手動実行できます。

### 注意事項

⚠️ **重要**: この削除処理は元に戻せません
- 削除前にバックアップを取ることを推奨
- テスト環境での動作確認を推奨
- 削除は日本時間（JST）基準で実行

## 開発

```bash
npm install
npm run dev
```

## デプロイ

このアプリはNetlifyにデプロイされています。