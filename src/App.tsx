import React, { useState } from 'react';
import { MapPin, Camera, Gift, Sparkles, Users, Calendar, Share2, Trophy, Star, ChevronRight, User, LogOut, Home, HelpCircle, Eye, Construction } from 'lucide-react';
import PhotoGallery from './components/PhotoGallery';
import DigitalOmikuji from './components/DigitalOmikuji';
import Auth from './components/Auth';
import QuestSystem from './components/QuestSystem';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [user, setUser] = useState<any>(null);

  const handleLogin = (userData: any) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
    setActiveTab('home');
  };

  // Show auth screen if user is not logged in
  if (!user) {
    return <Auth onLogin={handleLogin} />;
  }

  const features = [
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "謎解きクエスト",
      description: "薬師堂の歴史と伝説を巡る冒険",
      color: "from-purple-500 to-pink-500",
      action: () => setActiveTab('quest')
    },
    {
      icon: <Camera className="w-8 h-8" />,
      title: "フォトミッション",
      description: "特別な瞬間を撮影してポイント獲得",
      color: "from-blue-500 to-cyan-500",
      action: () => setActiveTab('gallery')
    },
    {
      icon: <Gift className="w-8 h-8" />,
      title: "デジタルおみくじ",
      description: "薬師如来のご利益をデジタルで体験",
      color: "from-green-500 to-emerald-500",
      action: () => setActiveTab('omikuji')
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "AR体験（開発中）",
      description: "過去の風景と伝説の人物に出会う",
      color: "from-gray-500 to-slate-500",
      action: () => alert('AR体験は現在開発中です。お楽しみに！'),
      disabled: true
    }
  ];

  const badges = [
    { name: "歴史探究者", icon: "🏛️", rarity: "レア" },
    { name: "写真マスター", icon: "📸", rarity: "エピック" },
    { name: "謎解き名人", icon: "🧩", rarity: "レジェンド" },
    { name: "巡礼者", icon: "⛩️", rarity: "コモン" }
  ];

  if (activeTab === 'gallery') {
    return <PhotoGallery onBack={() => setActiveTab('home')} user={user} />;
  }

  if (activeTab === 'omikuji') {
    return <DigitalOmikuji onBack={() => setActiveTab('home')} />;
  }

  if (activeTab === 'quest') {
    return <QuestSystem user={user} onBack={() => setActiveTab('home')} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      {/* Top Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/30 backdrop-blur-md border-b border-white/10">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="text-white font-bold text-lg">薬師堂</div>
            
            {/* User Info */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full border-2 border-purple-400 bg-white/10 backdrop-blur-sm flex items-center justify-center">
                <span className="text-lg">{user.avatar}</span>
              </div>
              <button
                onClick={handleLogout}
                className="p-2 text-purple-200 hover:text-white transition-colors"
                title="ログアウト"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-black/30 backdrop-blur-md border-t border-white/10">
        <div className="px-2 py-2">
          <div className="flex items-center justify-around">
            <button
              onClick={() => setActiveTab('home')}
              className={`flex flex-col items-center p-3 rounded-xl transition-all duration-200 ${
                activeTab === 'home' 
                  ? 'bg-purple-600/80 text-white' 
                  : 'text-purple-200 hover:text-white hover:bg-white/10'
              }`}
            >
              <Home className="w-6 h-6 mb-1" />
              <span className="text-xs font-medium">ホーム</span>
            </button>
            
            <button
              onClick={() => setActiveTab('quest')}
              className={`flex flex-col items-center p-3 rounded-xl transition-all duration-200 ${
                activeTab === 'quest' 
                  ? 'bg-purple-600/80 text-white' 
                  : 'text-purple-200 hover:text-white hover:bg-white/10'
              }`}
            >
              <HelpCircle className="w-6 h-6 mb-1" />
              <span className="text-xs font-medium">クエスト</span>
            </button>
            
            <button
              onClick={() => setActiveTab('gallery')}
              className={`flex flex-col items-center p-3 rounded-xl transition-all duration-200 ${
                activeTab === 'gallery' 
                  ? 'bg-purple-600/80 text-white' 
                  : 'text-purple-200 hover:text-white hover:bg-white/10'
              }`}
            >
              <Camera className="w-6 h-6 mb-1" />
              <span className="text-xs font-medium">写真</span>
            </button>
            
            <button
              onClick={() => setActiveTab('omikuji')}
              className={`flex flex-col items-center p-3 rounded-xl transition-all duration-200 ${
                activeTab === 'omikuji' 
                  ? 'bg-purple-600/80 text-white' 
                  : 'text-purple-200 hover:text-white hover:bg-white/10'
              }`}
            >
              <Gift className="w-6 h-6 mb-1" />
              <span className="text-xs font-medium">おみくじ</span>
            </button>
            
            <button
              onClick={() => alert('AR体験は現在開発中です。お楽しみに！')}
              className="flex flex-col items-center p-3 rounded-xl transition-all duration-200 text-gray-400 cursor-not-allowed"
            >
              <Construction className="w-6 h-6 mb-1" />
              <span className="text-xs font-medium">AR</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative overflow-hidden pt-16 pb-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 px-6 py-20 text-center text-white">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4 mr-2" />
                新感覚デジタル参拝体験
              </div>
              <h1 className="text-3xl md:text-3xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
                宝性院白岡堂　薬師堂クエスト
              </h1>
              <p className="text-xl md:text-2xl text-purple-100 mb-8 leading-relaxed">
                歴史と現代が交差する<br />
                謎解きアドベンチャーの世界へ
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <button 
                onClick={() => setActiveTab('quest')}
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold text-lg hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
              >
                クエストを始める
              </button>
              <button 
                onClick={() => setActiveTab('gallery')}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full font-semibold text-lg hover:from-blue-700 hover:to-cyan-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
              >
                フォトミッション
              </button>
              <button 
                onClick={() => setActiveTab('omikuji')}
                className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full font-semibold text-lg hover:bg-white/20 transition-all duration-200"
              >
                今日の運勢
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 max-w-md mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold text-white">1,247</div>
                <div className="text-purple-200 text-sm">参加者数</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">15</div>
                <div className="text-purple-200 text-sm">クエスト数</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">98%</div>
                <div className="text-purple-200 text-sm">満足度</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              4つの特別な体験
            </h2>
            <p className="text-xl text-purple-200">
              薬師堂の魅力を現代的な方法で発見しよう
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className={`group ${feature.disabled ? 'cursor-not-allowed' : 'cursor-pointer'}`} 
                onClick={feature.action}
              >
                <div className={`bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 transition-all duration-300 ${
                  feature.disabled 
                    ? 'opacity-60' 
                    : 'hover:bg-white/10 hover:transform hover:scale-105'
                }`}>
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.color} flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-purple-200 leading-relaxed">
                    {feature.description}
                  </p>
                  {feature.disabled && (
                    <div className="mt-4 flex items-center text-gray-400 text-sm">
                      <Construction className="w-4 h-4 mr-2" />
                      開発中
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quest Preview */}
      <div className="py-20 px-6 bg-black/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              現在開催中のクエスト
            </h2>
            <p className="text-xl text-purple-200">
              歴史の謎を解き明かし、特別な報酬を手に入れよう
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "見沼区御蔵 薬師堂 歴史・文化クエスト",
                difficulty: "初級",
                reward: "歴史探究者バッジ",
                participants: 234,
                image: "🏛️"
              }
            ].map((quest, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-300 group cursor-pointer">
                <div className="p-6">
                  <div className="text-6xl mb-4 text-center">{quest.image}</div>
                  <div className="flex items-center justify-between mb-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      quest.difficulty === '初級' ? 'bg-green-500/20 text-green-300' :
                      quest.difficulty === '中級' ? 'bg-yellow-500/20 text-yellow-300' :
                      'bg-red-500/20 text-red-300'
                    }`}>
                      {quest.difficulty}
                    </span>
                    <div className="flex items-center text-purple-200 text-sm">
                      <Users className="w-4 h-4 mr-1" />
                      {quest.participants}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    {quest.title}
                  </h3>
                  <p className="text-purple-200 text-sm mb-4">
                    報酬: {quest.reward}
                  </p>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveTab('quest');
                    }}
                    className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-semibold text-white hover:from-purple-700 hover:to-pink-700 transition-all duration-200 group-hover:scale-105"
                  >
                    挑戦する
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Badges Collection */}
      <div className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              コレクションバッジ
            </h2>
            <p className="text-xl text-purple-200">
              クエストをクリアして特別なバッジを集めよう
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {badges.map((badge, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 transition-all duration-300 hover:scale-105 cursor-pointer">
                <div className="text-4xl mb-3">{badge.icon}</div>
                <h3 className="font-bold text-white mb-2">{badge.name}</h3>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  badge.rarity === 'レジェンド' ? 'bg-yellow-500/20 text-yellow-300' :
                  badge.rarity === 'エピック' ? 'bg-purple-500/20 text-purple-300' :
                  badge.rarity === 'レア' ? 'bg-blue-500/20 text-blue-300' :
                  'bg-gray-500/20 text-gray-300'
                }`}>
                  {badge.rarity}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 px-6 bg-gradient-to-r from-purple-600/20 to-pink-600/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            今すぐ冒険を始めよう
          </h2>
          <p className="text-xl text-purple-200 mb-8">
            薬師堂の歴史と伝説が織りなす<br />
            特別な体験があなたを待っています
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => setActiveTab('quest')}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold text-lg hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-200 shadow-lg flex items-center justify-center"
            >
              アプリをダウンロード
              <ChevronRight className="w-5 h-5 ml-2" />
            </button>
            <button className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full font-semibold text-lg hover:bg-white/20 transition-all duration-200 flex items-center justify-center text-white">
              <Share2 className="w-5 h-5 mr-2" />
              友達に教える
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-white mb-4">薬師堂クエスト</h3>
              <p className="text-purple-200 text-sm">
                伝統と革新が融合した<br />
                新しい参拝体験
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-3">機能</h4>
              <ul className="space-y-2 text-purple-200 text-sm">
                <li>謎解きクエスト</li>
                <li>AR体験</li>
                <li>フォトミッション</li>
                <li>デジタルおみくじ</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-3">コミュニティ</h4>
              <ul className="space-y-2 text-purple-200 text-sm">
                <li>イベント情報</li>
                <li>ライブ配信</li>
                <li>地域コラボ</li>
                <li>SNS連携</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-3">サポート</h4>
              <ul className="space-y-2 text-purple-200 text-sm">
                <li>ヘルプセンター</li>
                <li>お問い合わせ</li>
                <li>利用規約</li>
                <li>プライバシー</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 mt-8 pt-8 text-center text-purple-200 text-sm">
            © 2024 薬師堂クエスト. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;