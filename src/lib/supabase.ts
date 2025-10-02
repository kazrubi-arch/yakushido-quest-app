import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Supabase環境変数が設定されていません');
  console.error('VITE_SUPABASE_URL:', supabaseUrl);
  console.error('VITE_SUPABASE_ANON_KEY:', supabaseAnonKey ? '設定済み' : '未設定');
}

export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Supabase接続チェック関数
export const checkSupabaseConnection = async () => {
  if (!supabase) {
    throw new Error('Supabaseが設定されていません。画面右上の「Connect to Supabase」ボタンをクリックしてSupabaseを設定してください。');
  }
  
  try {
    // まずストレージバケットの存在確認
    const { data: buckets, error: bucketError } = await supabase.storage.listBuckets();
    if (bucketError) {
      console.error('ストレージバケット確認エラー:', bucketError);
    } else {
      console.log('利用可能なバケット:', buckets?.map(b => b.name));
    }
    
    // テーブル接続確認
    const { data, error } = await supabase.from('photos').select('id').limit(1);
    if (error) throw error;
    console.log('Supabase接続確認成功');
    return true;
  } catch (error) {
    console.error('Supabase接続エラー:', error);
    throw new Error(`Supabase接続エラー: ${error.message || error}`);
  }
};

// 写真データの型定義
export interface Photo {
  id: string;
  title: string;
  mission: string;
  author: string;
  likes: number;
  badge?: string;
  contest?: string;
  location_lat?: number;
  location_lng?: number;
  is_special_location: boolean;
  storage_path: string;
  created_at: string;
  updated_at: string;
  url?: string; // フロントエンド用の画像URL
}

export interface PhotoLike {
  id: string;
  photo_id: string;
  user_email: string;
  created_at: string;
}