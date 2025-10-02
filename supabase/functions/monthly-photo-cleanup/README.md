# Monthly Photo Cleanup Function

この関数は毎月1日0時（JST）に前月までの写真を自動削除します。

## 機能

- JST基準で前月末までに作成された写真を削除
- Supabaseストレージとデータベースの両方から削除
- 関連するいいねデータも自動削除（外部キー制約により）

## 使用方法

### 手動実行
```bash
curl -X POST https://your-project.supabase.co/functions/v1/monthly-photo-cleanup
```

### 自動実行（推奨）
GitHub ActionsやVercel Cronなどの外部サービスを使用して、毎月1日0時（JST）に実行するように設定してください。

例：GitHub Actions
```yaml
name: Monthly Photo Cleanup
on:
  schedule:
    - cron: '0 15 1 * *' # 毎月1日15:00 UTC = 翌日0:00 JST
jobs:
  cleanup:
    runs-on: ubuntu-latest
    steps:
      - name: Call cleanup function
        run: |
          curl -X POST https://your-project.supabase.co/functions/v1/monthly-photo-cleanup
```

## 注意事項

- この操作は元に戻せません
- 実行前にバックアップを取ることを推奨します
- JST（日本標準時）基準で動作します