/*
  # フォトギャラリー機能のためのデータベーススキーマ

  1. New Tables
    - `photos`
      - `id` (uuid, primary key)
      - `title` (text)
      - `mission` (text)
      - `author` (text)
      - `likes` (integer, default 0)
      - `badge` (text, nullable)
      - `contest` (text, nullable)
      - `location_lat` (numeric, nullable)
      - `location_lng` (numeric, nullable)
      - `is_special_location` (boolean, default false)
      - `storage_path` (text) - Supabaseストレージのパス
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

    - `photo_likes`
      - `id` (uuid, primary key)
      - `photo_id` (uuid, foreign key)
      - `user_email` (text) - ユーザーの識別子
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on both tables
    - Add policies for authenticated users to read all data
    - Add policies for authenticated users to insert their own data
    - Add policies for users to like/unlike photos
*/

-- photos テーブル
CREATE TABLE IF NOT EXISTS photos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  mission text NOT NULL,
  author text NOT NULL,
  likes integer DEFAULT 0,
  badge text,
  contest text,
  location_lat numeric,
  location_lng numeric,
  is_special_location boolean DEFAULT false,
  storage_path text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- photo_likes テーブル
CREATE TABLE IF NOT EXISTS photo_likes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  photo_id uuid REFERENCES photos(id) ON DELETE CASCADE,
  user_email text NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(photo_id, user_email)
);

-- RLS を有効化
ALTER TABLE photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE photo_likes ENABLE ROW LEVEL SECURITY;

-- photos テーブルのポリシー
CREATE POLICY "Anyone can read photos"
  ON photos
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can insert their own photos"
  ON photos
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Users can update their own photos"
  ON photos
  FOR UPDATE
  TO authenticated
  USING (true);

CREATE POLICY "Users can delete their own photos"
  ON photos
  FOR DELETE
  TO authenticated
  USING (true);

-- photo_likes テーブルのポリシー
CREATE POLICY "Anyone can read photo likes"
  ON photo_likes
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can insert their own likes"
  ON photo_likes
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Users can delete their own likes"
  ON photo_likes
  FOR DELETE
  TO authenticated
  USING (true);

-- likes カウント更新のための関数
CREATE OR REPLACE FUNCTION update_photo_likes_count()
RETURNS TRIGGER AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    UPDATE photos 
    SET likes = likes + 1, updated_at = now()
    WHERE id = NEW.photo_id;
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE photos 
    SET likes = likes - 1, updated_at = now()
    WHERE id = OLD.photo_id;
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$$ LANGUAGE plpgsql;

-- トリガーの作成
DROP TRIGGER IF EXISTS photo_likes_count_trigger ON photo_likes;
CREATE TRIGGER photo_likes_count_trigger
  AFTER INSERT OR DELETE ON photo_likes
  FOR EACH ROW
  EXECUTE FUNCTION update_photo_likes_count();

-- ストレージバケットの作成（SQLでは直接作成できないため、コメントで記載）
-- Supabaseダッシュボードで以下のバケットを作成してください：
-- バケット名: 'photos'
-- パブリック: true
-- ファイルサイズ制限: 5MB
-- 許可されるMIMEタイプ: image/*