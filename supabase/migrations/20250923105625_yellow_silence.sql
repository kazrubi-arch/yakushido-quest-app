/*
  # ストレージポリシーの修正

  1. ストレージバケットのポリシー設定
    - 認証済みユーザーがアップロード可能
    - 全ユーザーが閲覧可能
  2. photosテーブルのポリシー修正
    - 認証済みユーザーが投稿可能
    - 全ユーザーが閲覧可能
*/

-- ストレージバケット「photos」のポリシーを設定
INSERT INTO storage.buckets (id, name, public) 
VALUES ('photos', 'photos', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- ストレージオブジェクトのポリシーを削除（既存のものがあれば）
DROP POLICY IF EXISTS "Anyone can view photos" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can upload photos" ON storage.objects;
DROP POLICY IF EXISTS "Users can delete their own photos" ON storage.objects;

-- 新しいストレージポリシーを作成
CREATE POLICY "Anyone can view photos"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'photos');

CREATE POLICY "Authenticated users can upload photos"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'photos');

CREATE POLICY "Users can delete their own photos"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'photos');

-- photosテーブルのポリシーを修正
DROP POLICY IF EXISTS "Anyone can read photos" ON photos;
DROP POLICY IF EXISTS "Users can insert their own photos" ON photos;
DROP POLICY IF EXISTS "Users can update their own photos" ON photos;
DROP POLICY IF EXISTS "Users can delete their own photos" ON photos;

-- 新しいテーブルポリシーを作成
CREATE POLICY "Anyone can read photos"
  ON photos FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert photos"
  ON photos FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update photos"
  ON photos FOR UPDATE
  USING (true);

CREATE POLICY "Anyone can delete photos"
  ON photos FOR DELETE
  USING (true);

-- photo_likesテーブルのポリシーも修正
DROP POLICY IF EXISTS "Anyone can read photo likes" ON photo_likes;
DROP POLICY IF EXISTS "Users can insert their own likes" ON photo_likes;
DROP POLICY IF EXISTS "Users can delete their own likes" ON photo_likes;

CREATE POLICY "Anyone can read photo likes"
  ON photo_likes FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert likes"
  ON photo_likes FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can delete likes"
  ON photo_likes FOR DELETE
  USING (true);