import React, { useState, useEffect } from 'react';
import { User, Mail, Lock, Eye, EyeOff, LogIn, UserPlus, Check } from 'lucide-react';

interface AuthProps {
  onLogin: (user: any) => void;
}

interface LoginData {
  email: string;
  password: string;
  name: string;
  avatar: string;
}

// フリーのアバター画像（Pexelsから）
const AVATAR_OPTIONS = [
  // 動物系 (40種類)
  '🐱', '🐶', '🐰', '🐹', '🐨', '🐼', '🦊', '🐻',
  '🐯', '🦁', '🐸', '🐵', '🐺', '🐗', '🦝', '🐴',
  '🦄', '🐮', '🐷', '🐭', '🐻‍❄️', '🐾', '🦔', '🐿️',
  '🦘', '🦒', '🐘', '🦏', '🦛', '🐪', '🐫', '🦌',
  '🐆', '🐅', '🦓', '🐃', '🐂', '🐄', '🐎', '🐖',

  // 鳥類 (20種類)
  '🐦', '🐧', '🐤', '🐣', '🐥', '🦆', '🦅', '🦉',
  '🦚', '🦜', '🐓', '🦃', '🕊️', '🦢', '🦩', '🐦‍⬛',
  '🪶', '🥚', '🐔', '🦤',

  // 海洋生物 (20種類)
  '🐟', '🐠', '🐡', '🦈', '🐙', '🦑', '🦐', '🦞',
  '🦀', '🐚', '🐬', '🐳', '🐋', '🦭', '🐢', '🦕',
  '🦖', '🐊', '🐍', '🦎',

  // 昆虫・小動物 (20種類)
  '🦋', '🐛', '🐜', '🐝', '🪲', '🐞', '🦗', '🕷️',
  '🦂', '🐌', '🐚', '🪱', '🦠', '🪰', '🪳', '🦟',
  '🕸️', '🐾', '🦴', '🪶'
];

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    avatar: AVATAR_OPTIONS[0]
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showSaveOption, setShowSaveOption] = useState(false);
  const [saveLogin, setSaveLogin] = useState(false);

  // ページ読み込み時に保存されたログイン情報をチェック
  useEffect(() => {
    const savedLoginData = localStorage.getItem('yakushido_login_data');
    if (savedLoginData) {
      try {
        const loginData: LoginData = JSON.parse(savedLoginData);
        setFormData(prev => ({
          ...prev,
          email: loginData.email,
          password: loginData.password,
          name: loginData.name,
          avatar: loginData.avatar
        }));
      } catch (error) {
        console.error('保存されたログイン情報の読み込みに失敗しました:', error);
      }
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (!isLogin && formData.password !== formData.confirmPassword) {
        throw new Error('パスワードが一致しません');
      }

      // 初回ログイン時に保存オプションを表示
      if (isLogin && !localStorage.getItem('yakushido_login_data')) {
        setShowSaveOption(true);
        return;
      }
      // シミュレートされた認証（実際のSupabase実装時に置き換え）
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const user = {
        id: Math.random().toString(36).substr(2, 9),
        email: formData.email,
        name: formData.name || formData.email.split('@')[0],
        avatar: formData.avatar,
        level: 1,
        points: 0,
        badges: []
      };

      // ログイン情報を保存（選択された場合）
      if (saveLogin) {
        const loginData: LoginData = {
          email: formData.email,
          password: formData.password,
          name: formData.name,
          avatar: formData.avatar
        };
        localStorage.setItem('yakushido_login_data', JSON.stringify(loginData));
      }
      onLogin(user);
    } catch (err: any) {
      setError(err.message || 'エラーが発生しました');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveChoice = async (shouldSave: boolean) => {
    setSaveLogin(shouldSave);
    setShowSaveOption(false);
    
    // 認証処理を続行
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const user = {
        id: Math.random().toString(36).substr(2, 9),
        email: formData.email,
        name: formData.name || formData.email.split('@')[0],
        avatar: formData.avatar,
        level: 1,
        points: 0,
        badges: []
      };

      if (shouldSave) {
        const loginData: LoginData = {
          email: formData.email,
          password: formData.password,
          name: formData.name,
          avatar: formData.avatar
        };
        localStorage.setItem('yakushido_login_data', JSON.stringify(loginData));
      }

      onLogin(user);
    } catch (err: any) {
      setError(err.message || 'エラーが発生しました');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-6">
      {/* ログイン情報保存確認モーダル */}
      {showSaveOption && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl max-w-md w-full p-6 text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
              <Lock className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-4">ログイン情報の保存</h2>
            <p className="text-purple-200 mb-6">
              次回から自動でログインできるよう、<br />
              ログイン情報をこのデバイスに保存しますか？
            </p>
            <div className="bg-yellow-500/20 border border-yellow-500/50 rounded-xl p-3 mb-6">
              <p className="text-yellow-200 text-sm">
                ⚠️ 共用デバイスでは「保存しない」を選択してください
              </p>
            </div>
            <div className="flex gap-4">
              <button
                onClick={() => handleSaveChoice(false)}
                className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl font-semibold text-white hover:bg-white/20 transition-all duration-200"
              >
                保存しない
              </button>
              <button
                onClick={() => handleSaveChoice(true)}
                className="flex-1 px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-semibold text-white hover:from-purple-700 hover:to-pink-700 transition-all duration-200"
              >
                保存する
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
            <User className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            {isLogin ? 'ログイン' : '新規登録'}
          </h1>
          <p className="text-purple-200">
            薬師堂クエストへようこそ
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                お名前
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-purple-300" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="お名前を入力"
                  required={!isLogin}
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-white text-sm font-medium mb-2">
              メールアドレス
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-purple-300" />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="メールアドレスを入力"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-white text-sm font-medium mb-2">
              パスワード
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-purple-300" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full pl-12 pr-12 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="パスワードを入力"
                required
                minLength={6}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-purple-300 hover:text-white"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {!isLogin && (
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                パスワード確認
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-purple-300" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="パスワードを再入力"
                  required={!isLogin}
                  minLength={6}
                />
              </div>
            </div>
          )}

          {!isLogin && (
            <div>
              <label className="block text-white text-sm font-medium mb-2">
                プロフィール画像を選択
              </label>
              <div className="grid grid-cols-6 gap-2 mb-4 max-h-64 overflow-y-auto">
                {AVATAR_OPTIONS.map((avatar, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setFormData({ ...formData, avatar })}
                    className={`relative w-12 h-12 rounded-full overflow-hidden border-2 transition-all duration-200 flex-shrink-0 ${
                      formData.avatar === avatar
                        ? 'border-purple-400 ring-2 ring-purple-400/50'
                        : 'border-white/20 hover:border-purple-300'
                    } bg-white/10 backdrop-blur-sm flex items-center justify-center`}
                  >
                    <span className="text-2xl">{avatar}</span>
                    {formData.avatar === avatar && (
                      <div className="absolute inset-0 bg-purple-600/30 flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {error && (
            <div className="bg-red-500/20 border border-red-500/50 rounded-xl p-3 text-red-200 text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-semibold text-white hover:from-purple-700 hover:to-pink-700 transition-all duration-200 disabled:opacity-50 flex items-center justify-center"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                {isLogin ? <LogIn className="w-5 h-5 mr-2" /> : <UserPlus className="w-5 h-5 mr-2" />}
                {isLogin ? 'ログイン' : '新規登録'}
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-purple-200 hover:text-white transition-colors"
          >
            {isLogin ? 'アカウントをお持ちでない方はこちら' : 'すでにアカウントをお持ちの方はこちら'}
          </button>
          
          {/* 保存されたログイン情報がある場合の削除ボタン */}
          {localStorage.getItem('yakushido_login_data') && (
            <div className="mt-4 pt-4 border-t border-white/10">
              <button
                onClick={() => {
                  localStorage.removeItem('yakushido_login_data');
                  setFormData({
                    email: '',
                    password: '',
                    confirmPassword: '',
                    name: '',
                    avatar: AVATAR_OPTIONS[0]
                  });
                  alert('保存されたログイン情報を削除しました');
                }}
                className="text-red-300 hover:text-red-200 transition-colors text-sm"
              >
                保存されたログイン情報を削除
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Auth;