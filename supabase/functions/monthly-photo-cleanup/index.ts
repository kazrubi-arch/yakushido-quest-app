import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    // Supabaseクライアントを初期化
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    
    const supabase = createClient(supabaseUrl, supabaseServiceKey)

    // 現在の日時をJSTで取得
    const now = new Date()
    const jstOffset = 9 * 60 * 60 * 1000 // JST = UTC+9
    const jstNow = new Date(now.getTime() + jstOffset)
    
    // 前月の最終日を計算（JST基準）
    const currentYear = jstNow.getFullYear()
    const currentMonth = jstNow.getMonth() // 0-based (0=January, 11=December)
    
    // 前月の最終日の23:59:59を計算
    const lastMonthEnd = new Date(currentYear, currentMonth, 0, 23, 59, 59, 999)
    
    // JSTからUTCに変換（データベースはUTCで保存されているため）
    const lastMonthEndUTC = new Date(lastMonthEnd.getTime() - jstOffset)
    
    console.log(`Deleting photos created before: ${lastMonthEndUTC.toISOString()}`)

    // 削除対象の写真を取得
    const { data: photosToDelete, error: fetchError } = await supabase
      .from('photos')
      .select('id, storage_path')
      .lt('created_at', lastMonthEndUTC.toISOString())

    if (fetchError) {
      throw new Error(`Failed to fetch photos: ${fetchError.message}`)
    }

    if (!photosToDelete || photosToDelete.length === 0) {
      return new Response(
        JSON.stringify({ 
          success: true, 
          message: 'No photos to delete',
          deletedCount: 0,
          cutoffDate: lastMonthEndUTC.toISOString()
        }),
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 200 
        }
      )
    }

    console.log(`Found ${photosToDelete.length} photos to delete`)

    // ストレージから画像ファイルを削除
    const storagePaths = photosToDelete
      .map(photo => photo.storage_path)
      .filter(path => path) // null/undefinedを除外

    if (storagePaths.length > 0) {
      const { error: storageError } = await supabase.storage
        .from('photos')
        .remove(storagePaths)

      if (storageError) {
        console.error('Storage deletion error:', storageError)
        // ストレージエラーがあってもデータベースの削除は続行
      } else {
        console.log(`Deleted ${storagePaths.length} files from storage`)
      }
    }

    // データベースから写真レコードを削除
    const { error: dbError } = await supabase
      .from('photos')
      .delete()
      .lt('created_at', lastMonthEndUTC.toISOString())

    if (dbError) {
      throw new Error(`Failed to delete photos from database: ${dbError.message}`)
    }

    console.log(`Successfully deleted ${photosToDelete.length} photos`)

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: `Successfully deleted ${photosToDelete.length} photos`,
        deletedCount: photosToDelete.length,
        cutoffDate: lastMonthEndUTC.toISOString(),
        jstCutoffDate: lastMonthEnd.toISOString()
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200 
      }
    )

  } catch (error) {
    console.error('Error in monthly photo cleanup:', error)
    
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message || 'Unknown error occurred' 
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500 
      }
    )
  }
})