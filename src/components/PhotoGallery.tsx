import React, { useState } from 'react';
import { Camera, Heart, Share2, Award, Upload, Filter, Grid, List, ArrowLeft, X, Check, MapPin, Trophy, Star, Crown, Medal, Trash2, MoreVertical } from 'lucide-react';
import { supabase, Photo as SupabasePhoto, PhotoLike } from '../lib/supabase';

// ローカルストレージのキー（バッジのみローカル保存）
const BADGES_STORAGE_KEY = 'yakushido_badges';

interface Photo {
  id: string;
  url: string;
  title: string;
  mission: string;
  author: string;
  likes: number;
  timestamp: string;
  badge?: string;
  location?: {
    lat: number;
    lng: number;
    isSpecialLocation?: boolean;
  };
  contest?: string;
}

interface PhotoGalleryProps {
  onBack: () => void;
  user?: any; // ユーザー情報を追加
}

const PhotoGallery: React.FC<PhotoGalleryProps> = ({ onBack, user }) => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [filter, setFilter] = useState('all');
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [userLikes, setUserLikes] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  
  const [isUploading, setIsUploading] = useState(false);
  const [userBadges, setUserBadges] = useState<string[]>(() => {
    // ローカルストレージからバッジを読み込み
    try {
      const saved = localStorage.getItem(BADGES_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error('バッジデータの読み込みに失敗しました:', error);
      return [];
    }
  });
  const [newBadge, setNewBadge] = useState<string>('');
  const [showBadgeModal, setShowBadgeModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState<string | null>(null);
  const [showPhotoMenu, setShowPhotoMenu] = useState<string | null>(null);
  const [showContestResult, setShowContestResult] = useState(false);
  const [contestWinner, setContestWinner] = useState<Photo | null>(null);

  // 薬師堂の座標
  const YAKUSHIDO_LOCATION = {
    lat: 35.91066317292744,
    lng: 139.66661082456338
  };

  // 現在の月を取得
  const getCurrentMonth = () => {
    const now = new Date();
    return `${now.getFullYear()}年${now.getMonth() + 1}月`;
  };

  // 現在の月のコンテスト名を取得
  const getCurrentContestName = () => {
    const now = new Date();
    return `${now.getFullYear()}年${now.getMonth() + 1}月フォトコンテスト`;
  };

  // Supabaseから写真を読み込み
  const loadPhotos = async () => {
    try {
      setLoading(true);
      
      // Supabase接続チェック
      if (!supabase) {
        throw new Error('Supabaseが設定されていません。画面右上の「Connect to Supabase」ボタンをクリックしてSupabaseを設定してください。');
      }
      
      const { data: photosData, error: photosError } = await supabase
        .from('photos')
        .select('*')
        .order('created_at', { ascending: false });

      if (photosError) {
        console.error('写真データ取得エラー:', photosError);
        throw new Error(`写真データ取得エラー: ${photosError.message}`);
      }
      
      console.log('取得した写真データ:', photosData?.length || 0, '件');

      // 各写真のパブリックURLを取得
      const photosWithUrls = await Promise.all(
        (photosData || []).map(async (photo: SupabasePhoto) => {
          const { data: urlData } = supabase.storage
            .from('photos')
            .getPublicUrl(photo.storage_path);

          return {
            id: photo.id,
            url: urlData.publicUrl,
            title: photo.title,
            mission: photo.mission,
            author: photo.author,
            likes: photo.likes,
            timestamp: formatTimestamp(photo.created_at),
            badge: photo.badge,
            location: photo.location_lat && photo.location_lng ? {
              lat: photo.location_lat,
              lng: photo.location_lng,
              isSpecialLocation: photo.is_special_location
            } : undefined,
            contest: photo.contest
          };
        })
      );

      setPhotos(photosWithUrls);
      console.log('写真リスト更新完了:', photosWithUrls.length, '件');

      // ユーザーのいいね情報を読み込み
      if (user?.email) {
        const { data: likesData, error: likesError } = await supabase
          .from('photo_likes')
          .select('photo_id')
          .eq('user_email', user.email);

        if (!likesError && likesData) {
          setUserLikes(new Set(likesData.map(like => like.photo_id)));
          console.log('いいね情報読み込み完了:', likesData.length, '件');
        }
      }
    } catch (error) {
      console.error('写真の読み込みに失敗しました:', error);
      alert(`写真の読み込みに失敗しました: ${error.message || error}`);
    } finally {
      setLoading(false);
    }
  };

  // タイムスタンプをフォーマット
  const formatTimestamp = (timestamp: string) => {
    const now = new Date();
    const photoDate = new Date(timestamp);
    const diffMs = now.getTime() - photoDate.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);

    if (diffHours < 1) return 'たった今';
    if (diffHours < 24) return `${diffHours}時間前`;
    if (diffDays < 7) return `${diffDays}日前`;
    return photoDate.toLocaleDateString('ja-JP');
  };

  // コンポーネント初期化時に写真を読み込み
  React.useEffect(() => {
    loadPhotos();
  }, [user]);

  // おめでとうメッセージ（10種類）
  const congratulationMessages = [
    "🎉 素晴らしい作品で見事優勝です！あなたの写真が多くの人の心を動かしました！",
    "🏆 圧倒的な支持を集めて堂々の第1位！芸術的センスが光る傑作でした！",
    "✨ 息を呑むような美しさで最優秀賞を獲得！あなたの才能に感動しました！",
    "🌟 心に響く素敵な写真で見事チャンピオンに！多くの人に愛される作品です！",
    "🎊 卓越した表現力で栄光の頂点へ！あなたの写真は真の芸術作品です！",
    "👑 圧巻の仕上がりで王者の座を獲得！技術と感性が見事に融合した名作です！",
    "🎈 心温まる素晴らしい写真で優勝おめでとう！見る人すべてを幸せにする力作です！",
    "🌈 色彩豊かで感動的な作品が第1位に輝きました！あなたの視点は本当に特別です！",
    "🎯 完璧な構図と光の使い方で見事勝利！プロ顔負けの素晴らしい技術です！",
    "💫 詩的で美しい瞬間を捉えた傑作が最高賞を受賞！あなたの感性に脱帽です！"
  ];

  // 距離計算（ハーバーサイン公式）
  const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number) => {
    const R = 6371; // 地球の半径（km）
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLng/2) * Math.sin(dLng/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c * 1000; // メートルに変換
  };

  // 位置情報取得
  const getCurrentLocation = (): Promise<{lat: number, lng: number}> => {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('位置情報がサポートされていません'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          reject(error);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000
        }
      );
    });
  };

  // バッジ付与システム
  const awardBadge = (badgeType: string) => {
    if (!userBadges.includes(badgeType)) {
      const newBadges = [...userBadges, badgeType];
      setUserBadges(newBadges);
      // ローカルストレージに保存
      localStorage.setItem(BADGES_STORAGE_KEY, JSON.stringify(newBadges));
      setNewBadge(badgeType);
      setShowBadgeModal(true);
    }
  };

  // アップロード数に応じたバッジチェック
  const checkUploadBadges = (uploadCount: number) => {
    if (uploadCount >= 1) awardBadge('初回投稿');
    if (uploadCount >= 5) awardBadge('写真愛好家');
    if (uploadCount >= 10) awardBadge('フォトマスター');
    if (uploadCount >= 20) awardBadge('写真の達人');
    if (uploadCount >= 50) awardBadge('レジェンドフォトグラファー');
  };

  // 写真削除権限チェック
  const canDeletePhoto = (photo: Photo) => {
    // 投稿者本人または管理者が削除可能
    return photo.author === (user?.name || user?.email || 'あなた') || user?.isAdmin;
  };

  // 写真削除処理
  const deletePhoto = async (photoId: string) => {
    try {
      const photo = photos.find(p => p.id === photoId);
      if (!photo) return;

      // Supabaseストレージから画像を削除
      const photoRecord = await supabase
        .from('photos')
        .select('storage_path')
        .eq('id', photoId)
        .single();

      if (photoRecord.data?.storage_path) {
        const { error: storageError } = await supabase.storage
          .from('photos')
          .remove([photoRecord.data.storage_path]);

        if (storageError) {
          console.error('ストレージからの削除エラー:', storageError);
        }
      }

      // データベースから写真レコードを削除
      const { error: dbError } = await supabase
        .from('photos')
        .delete()
        .eq('id', photoId);

      if (dbError) throw dbError;

      // ローカル状態を更新
      setPhotos(photos.filter(photo => photo.id !== photoId));
      setShowDeleteConfirm(null);
      setSelectedPhoto(null);
    } catch (error) {
      console.error('写真の削除に失敗しました:', error);
      alert('写真の削除に失敗しました。');
    }
  };

  // いいね機能
  const toggleLike = async (photoId: string) => {
    if (!user?.email) return;

    try {
      const isLiked = userLikes.has(photoId);

      if (isLiked) {
        // いいねを取り消し
        const { error } = await supabase
          .from('photo_likes')
          .delete()
          .eq('photo_id', photoId)
          .eq('user_email', user.email);

        if (error) throw error;

        const newLikes = new Set(userLikes);
        newLikes.delete(photoId);
        setUserLikes(newLikes);
      } else {
        // いいねを追加
        const { error } = await supabase
          .from('photo_likes')
          .insert({
            photo_id: photoId,
            user_email: user.email
          });

        if (error) throw error;

        const newLikes = new Set(userLikes);
        newLikes.add(photoId);
        setUserLikes(newLikes);
      }

      // ローカル状態のいいね数を更新
      setPhotos(photos.map(photo => {
        if (photo.id === photoId) {
          return {
            ...photo,
            likes: isLiked ? Math.max(0, photo.likes - 1) : photo.likes + 1
          };
        }
        return photo;
      }));
    } catch (error) {
      console.error('いいねの更新に失敗しました:', error);
    }
  };

  // コンテスト結果を表示
  const showContestResults = () => {
    const contestPhotos = photos.filter(p => p.contest);
    if (contestPhotos.length === 0) return;
    
    // いいね数で並び替えて1位を決定
    const sortedPhotos = [...contestPhotos].sort((a, b) => b.likes - a.likes);
    const winner = sortedPhotos[0];
    
    setContestWinner(winner);
    setShowContestResult(true);
  };

  // 画像リサイズ関数
  const resizeImage = (file: File, maxSize: number = 800): Promise<Blob> => {
    return new Promise((resolve) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d')!;
      const img = new Image();
      
      img.onload = () => {
        const { width, height } = img;
        let { width: newWidth, height: newHeight } = img;
        
        // 最大サイズに合わせてリサイズ
        if (width > height) {
          if (width > maxSize) {
            newWidth = maxSize;
            newHeight = (height * maxSize) / width;
          }
        } else {
          if (height > maxSize) {
            newHeight = maxSize;
            newWidth = (width * maxSize) / height;
          }
        }
        
        canvas.width = newWidth;
        canvas.height = newHeight;
        
        ctx.drawImage(img, 0, 0, newWidth, newHeight);
        canvas.toBlob((blob) => {
          resolve(blob!);
        }, 'image/jpeg', 0.8);
      };
      
      img.src = URL.createObjectURL(file);
    });
  };

  // ファイルアップロード処理
  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement> | { target: { files: FileList } }) => {
    const files = event.target.files;
    if (!files) {
      console.error('ファイルが選択されていません');
      alert('ファイルが選択されていません');
      return;
    }

    setIsUploading(true);
    
    // 位置情報取得を試行
    let currentLocation: {lat: number, lng: number} | null = null;
    try {
      currentLocation = await getCurrentLocation();
    } catch (error) {
      console.log('位置情報の取得に失敗しました:', error);
    }
    
    for (const file of Array.from(files)) {
      if (file.type.startsWith('image/')) {
        try {
          console.log('画像処理開始:', file.name, file.size);
          
          // 画像をリサイズしてBlobに変換
          const resizedBlob = await resizeImage(file);
          console.log('リサイズ完了:', resizedBlob.size);
          
          // 特別な場所かチェック
          let isSpecialLocation = false;
          if (currentLocation) {
            const distance = calculateDistance(
              currentLocation.lat,
              currentLocation.lng,
              YAKUSHIDO_LOCATION.lat,
              YAKUSHIDO_LOCATION.lng
            );
            isSpecialLocation = distance <= 100; // 100m以内
          }
          
          // ファイル名を生成
          const fileName = `${Date.now()}_${Math.random().toString(36).substr(2, 9)}.jpg`;
          console.log('アップロード開始:', fileName);
          
          // Supabaseストレージにアップロード
          const { data: uploadData, error: uploadError } = await supabase.storage
            .from('photos')
            .upload(fileName, resizedBlob, {
              contentType: 'image/jpeg',
              upsert: false
            });

          if (uploadError) {
            console.error('ストレージアップロードエラー:', uploadError);
            throw new Error(`ストレージエラー: ${uploadError.message}`);
          }
          
          console.log('ストレージアップロード成功:', uploadData);

          // データベースに写真情報を保存
          console.log('データベースに保存開始...');
          const { data: photoData, error: dbError } = await supabase
            .from('photos')
            .insert({
              title: file.name.replace(/\.[^/.]+$/, ""),
              mission: getCurrentContestName(),
              author: user?.name || user?.email || 'ゲストユーザー',
              badge: isSpecialLocation ? '聖地巡礼者' : '新着',
              contest: getCurrentContestName(),
              location_lat: currentLocation?.lat,
              location_lng: currentLocation?.lng,
              is_special_location: isSpecialLocation,
              storage_path: uploadData.path
            })
            .select()
            .single();

          if (dbError) {
            console.error('データベース保存エラー:', dbError);
            throw new Error(`データベースエラー: ${dbError.message}`);
          }
          
          console.log('データベース保存成功:', photoData);
          
          // バッジ付与チェック
          if (isSpecialLocation) {
            awardBadge('聖地巡礼者');
          }
          
          // アップロード数バッジチェック
          const userPhotos = photos.filter(p => p.author === (user?.name || user?.email || 'ゲストユーザー'));
          checkUploadBadges(userPhotos.length + 1);
          
        } catch (error) {
          console.error('画像のアップロードに失敗しました:', error);
          alert(`画像のアップロードに失敗しました: ${error.message || error}`);
        }
      } else {
        console.warn('サポートされていないファイル形式:', file.type);
        alert(`サポートされていないファイル形式です: ${file.type}`);
      }
    }
    
    // 写真リストを再読み込み
    try {
      await loadPhotos();
      console.log('写真リスト再読み込み完了');
    } catch (error) {
      console.error('写真リスト再読み込みエラー:', error);
    }
    
    setIsUploading(false);
    setShowUploadModal(false);
  };

  // カメラ撮影処理（モバイル対応）
  const handleCameraCapture = async () => {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        alert('このデバイスではカメラ機能がサポートされていません');
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          facingMode: 'environment', // 背面カメラを優先
          width: { ideal: 1280 },
          height: { ideal: 720 }
        } 
      });
      
      // カメラプレビューモーダルを表示する処理をここに追加
      // 簡易実装として、ファイル選択を促す
      alert('カメラ機能は開発中です。「写真を選択」ボタンからギャラリーの写真をお選びください。');
      
    } catch (error) {
      console.error('カメラアクセスエラー:', error);
      alert('カメラにアクセスできませんでした。「写真を選択」ボタンからギャラリーの写真をお選びください。');
    }
  };

  // ファイル選択のトリガー（クロスプラットフォーム対応）
  const triggerFileSelect = () => {
    const input = document.getElementById('photo-upload') as HTMLInputElement;
    if (input) {
      // モバイルデバイスでの対応を強化
      input.accept = 'image/*';
      input.multiple = true;
      input.click();
    }
  };

  const missions = [
    { id: 'all', name: 'すべて', count: photos.length },
    { id: 'contest', name: '10月フォトコンテスト', count: photos.filter(p => p.contest).length },
    { id: 'autumn', name: '秋の風景', count: photos.filter(p => p.mission.includes('秋')).length },
    { id: 'leaves', name: '紅葉', count: photos.filter(p => p.mission.includes('紅葉')).length },
    { id: 'harvest', name: '実りの季節', count: photos.filter(p => p.mission.includes('実り')).length },
    { id: 'sunset', name: '夕日', count: photos.filter(p => p.mission.includes('夕日')).length },
    { id: 'special', name: '聖地', count: photos.filter(p => p.location?.isSpecialLocation).length }
  ];

  // フィルタリング
  const filteredPhotos = photos.filter(photo => {
    if (filter === 'all') return true;
    if (filter === 'contest') return photo.contest;
    if (filter === 'special') return photo.location?.isSpecialLocation;
    if (filter === 'autumn') return photo.mission.includes('秋');
    if (filter === 'leaves') return photo.mission.includes('紅葉');
    if (filter === 'harvest') return photo.mission.includes('実り');
    if (filter === 'sunset') return photo.mission.includes('夕日');
    return photo.mission.toLowerCase().includes(filter);
  }).sort((a, b) => b.likes - a.likes); // いいね数で並び替え

  // バッジアイコン取得
  const getBadgeIcon = (badge: string) => {
    switch (badge) {
      case '聖地巡礼者': return <MapPin className="w-3 h-3" />;
      case '初回投稿': return <Star className="w-3 h-3" />;
      case '写真愛好家': return <Camera className="w-3 h-3" />;
      case 'フォトマスター': return <Award className="w-3 h-3" />;
      case '写真の達人': return <Trophy className="w-3 h-3" />;
      case 'レジェンドフォトグラファー': return <Crown className="w-3 h-3" />;
      default: return <Medal className="w-3 h-3" />;
    }
  };

  // ローディング表示
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-300 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white text-xl">写真を読み込み中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 py-8">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={onBack}
            className="flex items-center text-purple-200 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            ホームに戻る
          </button>
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white mb-2">フォトギャラリー</h1>
            <p className="text-xl text-purple-200">
              みんなの素敵な写真をシェアしよう
              <br />
              <span className="text-sm">📍 薬師堂付近で撮影すると特別なバッジがもらえます！</span>
            </p>
          </div>
          <div className="w-24"></div>
        </div>

        {/* User Badges */}
        {userBadges.length > 0 && (
          <div className="mb-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center">
              <Trophy className="w-5 h-5 mr-2 text-yellow-400" />
              獲得バッジ ({userBadges.length})
            </h3>
            <div className="flex flex-wrap gap-2">
              {userBadges.map((badge, index) => (
                <div key={index} className="flex items-center px-3 py-1 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full text-xs font-medium text-black">
                  {getBadgeIcon(badge)}
                  <span className="ml-1">{badge}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Monthly Contest Banner */}
        <div className="mb-8 bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-2xl p-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-white mb-2 flex items-center justify-center">
              <Trophy className="w-6 h-6 mr-2 text-yellow-400" />
              {getCurrentContestName()} 開催中！
            </h2>
            <p className="text-purple-200 mb-4">
              薬師堂の美しさを写真で表現しよう。月末に最優秀作品を発表します。
            </p>
            <div className="text-sm text-purple-300 mb-4">
              📸 テーマ: 「薬師堂の四季」- 季節の美しさ、建物、風景、参拝の様子など
            </div>
            <div className="bg-yellow-500/20 border border-yellow-500/50 rounded-xl p-3 mb-4">
              <p className="text-yellow-200 text-sm">
                ⚠️ 重要: コンテスト終了後（翌月1日）、投稿された写真は自動的に削除されます。<br />
                大切な写真は事前にご自身のデバイスに保存してください。
              </p>
            </div>
            <div className="flex justify-center gap-4 text-sm mb-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-white">{photos.filter(p => p.contest).length}</div>
                <div className="text-purple-200">参加作品</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">残り{new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate() - new Date().getDate()}</div>
                <div className="text-purple-200">日</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">{Math.max(...photos.filter(p => p.contest).map(p => p.likes), 0)}</div>
                <div className="text-purple-200">最高いいね数</div>
              </div>
            </div>
            <button
              onClick={showContestResults}
              className="px-6 py-2 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full font-semibold text-black hover:from-yellow-600 hover:to-orange-600 transition-all duration-200"
            >
              🏆 コンテスト結果を見る
            </button>
          </div>
        </div>
        {/* Upload Button */}
        <div className="text-center mb-8">
          <button 
            onClick={() => setShowUploadModal(true)}
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold text-white hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            <Upload className="w-5 h-5 mr-2" />
            写真をアップロード
          </button>
        </div>

        {/* Filters and View Toggle */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div className="flex flex-wrap gap-2">
            {missions.map((mission) => (
              <button
                key={mission.id}
                onClick={() => setFilter(mission.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  filter === mission.id
                    ? 'bg-purple-600 text-white'
                    : 'bg-white/10 text-purple-200 hover:bg-white/20'
                }`}
              >
                {mission.name} ({mission.count})
              </button>
            ))}
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-all duration-200 ${
                viewMode === 'grid' ? 'bg-purple-600 text-white' : 'bg-white/10 text-purple-200'
              }`}
            >
              <Grid className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-all duration-200 ${
                viewMode === 'list' ? 'bg-purple-600 text-white' : 'bg-white/10 text-purple-200'
              }`}
            >
              <List className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Photo Grid */}
        <div className={`grid gap-6 ${
          viewMode === 'grid' 
            ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
            : 'grid-cols-1'
        }`}>
          {filteredPhotos.map((photo) => (
            <div
              key={photo.id}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-300 group"
            >
              <div className="relative">
                <img
                  src={photo.url}
                  alt={photo.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300 cursor-pointer"
                  onClick={() => setSelectedPhoto(photo)}
                />
                {canDeletePhoto(photo) && (
                  <div className="absolute top-4 right-4">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowPhotoMenu(showPhotoMenu === photo.id ? null : photo.id);
                      }}
                      className="p-2 bg-black/50 backdrop-blur-sm rounded-full text-white hover:bg-black/70 transition-colors"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>
                    {showPhotoMenu === photo.id && (
                      <div className="absolute top-12 right-0 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-2 min-w-[120px]">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setShowDeleteConfirm(photo.id);
                            setShowPhotoMenu(null);
                          }}
                          className="w-full flex items-center px-3 py-2 text-red-300 hover:text-red-200 hover:bg-red-500/20 rounded-lg transition-colors text-sm"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          削除
                        </button>
                      </div>
                    )}
                  </div>
                )}
                {photo.badge && (
                  <div className="absolute top-4 left-4 bg-yellow-500/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-black flex items-center">
                    {getBadgeIcon(photo.badge)}
                    <span className="ml-1">{photo.badge}</span>
                  </div>
                )}
                {photo.location?.isSpecialLocation && (
                  <div className="absolute top-4 right-4 bg-red-500/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium text-white flex items-center">
                    <MapPin className="w-3 h-3 mr-1" />
                    聖地
                  </div>
                )}
                {photo.contest && (
                  <div className="absolute bottom-4 left-4 bg-purple-500/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-medium text-white flex items-center">
                    <Trophy className="w-3 h-3 mr-1" />
                    コンテスト
                  </div>
                )}
              </div>
              
              <div className="p-6" onClick={() => setSelectedPhoto(photo)}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-purple-300">{photo.mission}</span>
                  <span className="text-sm text-purple-300">{photo.timestamp}</span>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-2">{photo.title}</h3>
                <p className="text-purple-200 text-sm mb-4">by {photo.author}</p>
                
                {photo.location && (
                  <div className="text-xs text-purple-300 mb-2 flex items-center">
                    <MapPin className="w-3 h-3 mr-1" />
                    {photo.location.isSpecialLocation ? '薬師堂付近で撮影' : 'GPS情報付き'}
                  </div>
                )}
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleLike(photo.id);
                      }}
                      className={`flex items-center gap-1 transition-colors ${
                        userLikes.has(photo.id) 
                          ? 'text-pink-400 hover:text-pink-300' 
                          : 'text-pink-300 hover:text-pink-200'
                      }`}
                    >
                      <Heart className="w-4 h-4" />
                      <span className="text-sm">{photo.likes}</span>
                    </button>
                    <button className="flex items-center gap-1 text-purple-300 hover:text-purple-200 transition-colors">
                      <Share2 className="w-4 h-4" />
                      <span className="text-sm">シェア</span>
                    </button>
                  </div>
                  {photo.likes > 0 && (
                    <div className="flex items-center text-yellow-300 text-sm">
                      <Star className="w-4 h-4 mr-1" />
                      人気
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Delete Confirmation Modal */}
        {showDeleteConfirm && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl max-w-md w-full p-6 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-red-500 to-red-600 rounded-full flex items-center justify-center">
                <Trash2 className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-4">写真を削除</h2>
              <p className="text-purple-200 mb-6">
                この写真を削除しますか？<br />
                削除した写真は復元できません。
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => setShowDeleteConfirm(null)}
                  className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl font-semibold text-white hover:bg-white/20 transition-all duration-200"
                >
                  キャンセル
                </button>
                <button
                  onClick={() => deletePhoto(showDeleteConfirm)}
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-red-600 to-red-700 rounded-xl font-semibold text-white hover:from-red-700 hover:to-red-800 transition-all duration-200"
                >
                  削除する
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Badge Award Modal */}
        {showBadgeModal && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl max-w-md w-full p-6 text-center">
              <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                {getBadgeIcon(newBadge)}
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">🎉 バッジ獲得！</h2>
              <p className="text-purple-200 mb-4">
                「{newBadge}」バッジを獲得しました！
              </p>
              <button
                onClick={() => setShowBadgeModal(false)}
                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold text-white hover:from-purple-700 hover:to-pink-700 transition-all duration-200"
              >
                閉じる
              </button>
            </div>
          </div>
        )}

        {/* Upload Modal */}
        {showUploadModal && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl max-w-md w-full p-6 my-8 max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-white">写真をアップロード</h2>
                <button
                  onClick={() => setShowUploadModal(false)}
                  className="text-white hover:text-purple-200 text-2xl"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div className="border-2 border-dashed border-white/30 rounded-xl p-8 text-center hover:border-purple-400 transition-colors">
                  <Upload className="w-12 h-12 mx-auto mb-4 text-purple-300" />
                  <p className="text-white mb-2">写真を選択してください</p>
                  <p className="text-purple-200 text-sm mb-4">
                    📍 位置情報を許可すると特別なバッジがもらえます<br />
                    自動で800px以下にリサイズ・全ユーザーと共有
                  </p>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    capture="environment"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="photo-upload"
                    disabled={isUploading}
                  />
                  <div className="flex flex-col gap-3">
                    <button
                      onClick={triggerFileSelect}
                      disabled={isUploading}
                      className={`inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold text-white hover:from-purple-700 hover:to-pink-700 transition-all duration-200 ${
                        isUploading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
                      }`}
                    >
                      {isUploading ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                          アップロード中...
                        </>
                      ) : (
                        <>
                          <Camera className="w-5 h-5 mr-2" />
                          写真を選択
                        </>
                      )}
                    </button>
                    <button
                      onClick={handleCameraCapture}
                      disabled={isUploading}
                      className={`inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full font-semibold text-white hover:from-blue-700 hover:to-cyan-700 transition-all duration-200 ${
                        isUploading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
                      }`}
                    >
                      <Camera className="w-5 h-5 mr-2" />
                      カメラで撮影
                    </button>
                  </div>
                </div>
                
                <div className="bg-blue-500/20 border border-blue-500/50 rounded-xl p-4">
                  <div className="flex items-start">
                    <Check className="w-5 h-5 text-blue-300 mr-2 mt-0.5 flex-shrink-0" />
                    <div className="text-blue-200 text-sm">
                      <p className="font-semibold mb-1">{getCurrentMonth()}フォトミッション仕様</p>
                      <ul className="space-y-1">
                        <li>• 📍 薬師堂付近(100m以内)で撮影すると特別バッジ</li>
                        <li>• 🌸 季節テーマ写真で追加ポイント獲得</li>
                        <li>• 🌐 写真は全ユーザーと共有されます</li>
                        <li>• 👥 みんなでいいね！して投票しよう</li>
                        <li>• 縦横最大800ピクセルに自動リサイズ</li>
                        <li>• JPEG形式で圧縮保存</li>
                        <li>• 複数枚同時アップロード可能</li>
                        <li>• {getCurrentMonth()}フォトコンテスト自動エントリー</li>
                        <li>• 投稿者本人が削除可能</li>
                        <li>• ⚠️ 翌月1日に全写真自動削除</li>
                      </ul>
                    </div>
                  </div>
                </div>
                
                <div className="bg-green-500/20 border border-green-500/50 rounded-xl p-4">
                  <div className="flex items-start">
                    <Check className="w-5 h-5 text-green-300 mr-2 mt-0.5 flex-shrink-0" />
                    <div className="text-green-200 text-sm">
                      <p className="font-semibold mb-1">📱 アップロードのコツ</p>
                      <ul className="space-y-1">
                        <li>• iOS: 「写真を選択」→「写真ライブラリ」または「カメラ」</li>
                        <li>• Android: 「写真を選択」→「ギャラリー」または「カメラ」</li>
                        <li>• PC: 「写真を選択」→フォルダから画像ファイルを選択</li>
                        <li>• 複数選択可能（Ctrl+クリックまたは範囲選択）</li>
                        <li>• 対応形式: JPG, PNG, HEIC, WebP など</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Photo Modal */}
        {selectedPhoto && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-bold text-white">{selectedPhoto.title}</h2>
                  <button
                    onClick={() => setSelectedPhoto(null)}
                    className="text-white hover:text-purple-200 text-2xl"
                  >
                    ×
                  </button>
                </div>
                
                <img
                  src={selectedPhoto.url}
                  alt={selectedPhoto.title}
                  className="w-full h-96 object-cover rounded-xl mb-4"
                />
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-200">ミッション: {selectedPhoto.mission}</p>
                    <p className="text-purple-200">撮影者: {selectedPhoto.author}</p>
                    <p className="text-purple-200">{selectedPhoto.timestamp}</p>
                    {selectedPhoto.location && (
                      <p className="text-purple-200 flex items-center mt-1">
                        <MapPin className="w-4 h-4 mr-1" />
                        {selectedPhoto.location.isSpecialLocation ? '薬師堂付近で撮影' : 'GPS情報付き'}
                      </p>
                    )}
                    {selectedPhoto.contest && (
                      <p className="text-purple-200 flex items-center mt-1">
                        <Trophy className="w-4 h-4 mr-1" />
                        {selectedPhoto.contest}参加作品
                      </p>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-4">
                    {canDeletePhoto(selectedPhoto) && (
                      <button 
                        onClick={() => setShowDeleteConfirm(selectedPhoto.id)}
                        className="flex items-center gap-2 px-4 py-2 bg-red-600 rounded-full text-white hover:bg-red-700 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                        削除
                      </button>
                    )}
                    <button 
                      onClick={() => toggleLike(selectedPhoto.id)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-full text-white transition-colors ${
                        userLikes.has(selectedPhoto.id)
                          ? 'bg-pink-500 hover:bg-pink-600'
                          : 'bg-pink-600 hover:bg-pink-700'
                      }`}
                    >
                      <Heart className="w-4 h-4" />
                      {userLikes.has(selectedPhoto.id) ? 'いいね済み' : 'いいね'} ({selectedPhoto.likes})
                    </button>
                    <button 
                      onClick={() => {
                        if (navigator.share) {
                          navigator.share({
                            title: selectedPhoto.title,
                            text: `${selectedPhoto.title} - ${selectedPhoto.author}さんの作品`,
                            url: window.location.href
                          });
                        } else {
                          const text = `${selectedPhoto.title} - ${selectedPhoto.author}さんの作品\n#薬師堂クエスト #フォトミッション`;
                          navigator.clipboard.writeText(text);
                          alert('写真情報をクリップボードにコピーしました！');
                        }
                      }}
                      className="flex items-center gap-2 px-4 py-2 bg-purple-600 rounded-full text-white hover:bg-purple-700 transition-colors"
                    >
                      <Share2 className="w-4 h-4" />
                      シェア
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Contest Result Modal */}
        {showContestResult && contestWinner && (
          <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-gradient-to-br from-yellow-400/20 to-orange-500/20 backdrop-blur-md border-2 border-yellow-400/50 rounded-3xl max-w-2xl w-full p-8 text-center my-8 max-h-[90vh] overflow-y-auto">
              {/* 花火エフェクト */}
              <div className="absolute top-4 left-4 text-4xl animate-bounce">🎆</div>
              <div className="absolute top-4 right-4 text-4xl animate-bounce delay-300">🎇</div>
              <div className="absolute bottom-4 left-4 text-4xl animate-bounce delay-500">✨</div>
              <div className="absolute bottom-4 right-4 text-4xl animate-bounce delay-700">🌟</div>
              
              <div className="mb-6">
                <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center animate-pulse">
                  <Trophy className="w-12 h-12 text-white" />
                </div>
                <h2 className="text-4xl font-bold text-white mb-2 animate-bounce">
                  🏆 コンテスト結果発表 🏆
                </h2>
                <div className="text-2xl font-bold text-yellow-300 mb-4">
                  {getCurrentContestName()}
                </div>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 mb-6">
                <img
                  src={contestWinner.url}
                  alt={contestWinner.title}
                  className="w-full h-64 object-cover rounded-xl mb-4 border-4 border-yellow-400"
                />
                <h3 className="text-2xl font-bold text-white mb-2">{contestWinner.title}</h3>
                <p className="text-yellow-200 mb-2">撮影者: {contestWinner.author}</p>
                <div className="flex items-center justify-center gap-4 text-lg">
                  <div className="flex items-center text-pink-300">
                    <Heart className="w-5 h-5 mr-1" />
                    {contestWinner.likes} いいね
                  </div>
                  <div className="flex items-center text-yellow-300">
                    <Star className="w-5 h-5 mr-1" />
                    第1位
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-400/50 rounded-2xl p-4 mb-6">
                <p className="text-white text-lg leading-relaxed">
                  {congratulationMessages[Math.floor(Math.random() * congratulationMessages.length)]}
                </p>
              </div>
              
              <div className="text-center text-purple-200 mb-6">
                <p>参加者の皆様、素晴らしい作品をありがとうございました！</p>
                <p>次回のコンテストもお楽しみに！</p>
              </div>
              
              <button
                onClick={() => setShowContestResult(false)}
                className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold text-white hover:from-purple-700 hover:to-pink-700 transition-all duration-200 text-lg"
              >
                閉じる
              </button>
              
              <div className="mt-4">
                <button
                  onClick={() => {
                    setShowContestResult(false);
                    onBack();
                  }}
                  className="px-8 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full font-semibold text-white hover:bg-white/20 transition-all duration-200 text-lg"
                >
                  ホームに戻る
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PhotoGallery;