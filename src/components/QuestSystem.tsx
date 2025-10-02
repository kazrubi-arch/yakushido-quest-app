import React, { useState } from 'react';
import { MapPin, CheckCircle, Circle, Star, Trophy, ArrowLeft, ArrowRight, Eye, Book } from 'lucide-react';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number; // 正解の選択肢のインデックス（0から始まる）
  points: number;
  explanation?: string; // 解説文を追加
}

interface Chapter {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  questions: Question[];
  color: string;
}

interface QuestSystemProps {
  user: any;
  onBack: () => void;
}

// ローカルストレージのキー
const QUEST_PROGRESS_KEY = 'yakushido_quest_progress';

// 進捗データの型定義
interface QuestProgress {
  completedQuestions: number[];
  selectedAnswers: { [key: number]: number };
}

// 進捗データを保存
const saveQuestProgress = (completedQuestions: Set<number>, selectedAnswers: { [key: number]: number }) => {
  const progress: QuestProgress = {
    completedQuestions: Array.from(completedQuestions),
    selectedAnswers
  };
  localStorage.setItem(QUEST_PROGRESS_KEY, JSON.stringify(progress));
};

// 進捗データを読み込み
const loadQuestProgress = (): QuestProgress => {
  try {
    const saved = localStorage.getItem(QUEST_PROGRESS_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (error) {
    console.error('クエスト進捗の読み込みに失敗しました:', error);
  }
  return { completedQuestions: [], selectedAnswers: {} };
};

const QuestSystem: React.FC<QuestSystemProps> = ({ user, onBack }) => {
  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<{ [key: number]: string }>({});
  
  // 初期化時に保存された進捗を読み込み
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number }>(() => {
    const progress = loadQuestProgress();
    return progress.selectedAnswers;
  });
  
  const [completedQuestions, setCompletedQuestions] = useState<Set<number>>(() => {
    const progress = loadQuestProgress();
    return new Set(progress.completedQuestions);
  });

  const chapters: Chapter[] = [
  {
    id: 1,
    title: "御蔵の薬師堂 歴史・文化",
    description: "御蔵の薬師堂の歴史と文化について学ぼう",
    icon: <Book className="w-8 h-8" />,
    color: "from-blue-500 to-cyan-500",
    questions: [
      {
        id: 1,
        question: "御蔵の薬師堂が位置するのは、さいたま市の何区でしょうか？",
        options: ["中央区", "岩槻区（いわつきく）", "見沼区", "大宮区", "浦和区（うらわく）"],
        correctAnswer: 2,
        points: 10
      },
      {
        id: 2,
        question: "通称「宝性院（ほうしょういん）白岡堂（しらおかどう）」の「白岡（しらおか）」とは、何に由来するでしょう？",
        options: [
          "薬師堂を建てた石工（いしく）の一族の名前",
          "庚申塔（こうしんとう）の建立（こんりゅう）に協力した村の名前",
          "この土地の古い地名",
          "建立を指導した僧侶の出身地",
          "宝性院（ほうしょういん）があった山の名前"
        ],
        correctAnswer: 1,
        points: 10
      },
      {
        id: 3,
        question: "境内で重要な文化財である庚申塔（こうしんとう）は、江戸時代の宝永（ほうえい）4年に造立。西暦に直すと何年？",
        options: ["1650年", "1688年", "1707年", "1789年", "1839年"],
        correctAnswer: 2,
        points: 15
      },
      {
        id: 4,
        question: "庚申塔（こうしんとう）の正面に彫られている、6本の腕を持つ主尊の名前は？",
        options: ["地蔵菩薩（じぞうぼさつ）", "青面金剛（しょうめんこんごう）", "大日如来（だいにちにょらい）", "薬師如来（やくしにょらい）", "不動明王（ふどうみょうおう）"],
        correctAnswer: 1,
        points: 10
      },
      {
        id: 5,
        question: "青面金剛（しょうめんこんごう）が左上の手に持っている、人間をかたどった小鬼の名称は？",
        options: ["邪鬼（じゃき）", "精螻蛄（しょけら）", "眷属（けんぞく）", "天邪鬼（あまのじゃく）", "鬼"],
        correctAnswer: 1,
        points: 15
      },
      {
        id: 6,
        question: "庚申塔（こうしんとう）の基壇部には三猿のほかに、何という動物が2羽彫られている？",
        options: ["蛇", "狛犬（こまいぬ）", "二鶏（にわとり）", "亀", "狐（きつね）"],
        correctAnswer: 2,
        points: 15
      },
      {
        id: 7,
        question: "庚申塔（こうしんとう）は、御蔵村と、もう一つの村が協力して建立。もう一つはどこ？",
        options: ["岩槻（いわつき）村", "白岡（しらおか）村", "杉戸（すぎと）村", "幸手（さって）村", "片柳（かたやなぎ）村"],
        correctAnswer: 1,
        points: 20
      },
      {
        id: 8,
        question: "碑文（ひぶん）には「宝性院（ほうしょういん）」と、御蔵地区に現存するもう一つの寺院名が刻まれています。どれ？",
        options: ["慈照寺（じしょうじ）", "眞蔵院（しんぞういん）", "薬王寺（やくおうじ）", "宝性院（ほうしょういん）", "長福寺（ちょうふくじ）"],
        correctAnswer: 1,
        points: 10
      },
      {
        id: 9,
        question: "この庚申塔（こうしんとう）は「岩槻（いわつき）型」に分類。どの地域の文化的影響を示す？",
        options: ["大宮", "川越（かわごえ）", "岩槻（いわつき）", "浦和", "江戸"],
        correctAnswer: 2,
        points: 15
      },
      {
        id: 10,
        question: "正徳（しょうとく）3年（1713年）に「大乗妙典（だいじょうみょうてん）供養塔（くようとう）」を建立した御蔵村の僧侶は？",
        options: ["性海（しょうかい）", "空然（くうぜん）", "徳道（とくどう）", "日蓮（にちれん）", "道元（どうげん）"],
        correctAnswer: 0,
        points: 15
      },
      {
        id: 11,
        question: "天保（てんぽう）10年（1839年）の念仏供養塔（ねんぶつくようとう）を建立した「念佛講中（ねんぶつこうちゅう）」は何をするグループ？",
        options: [
          "経典を66部書き写す",
          "庚申の日に徹夜で過ごす",
          "阿弥陀仏（あみだぶつ）の名号（みょうごう）を唱える",
          "四国八十八箇所を巡礼する",
          "山に籠って修行する"
        ],
        correctAnswer: 2,
        points: 15
      },
      {
        id: 12,
        question: "杉戸（すぎと）町の「宝性院（ほうしょういん）」の本尊は何如来？",
        options: ["大日如来（だいにちにょらい）", "阿弥陀如来（あみだにょらい）", "薬師如来（やくしにょらい）", "釈迦如来（しゃかにょらい）", "観音菩薩（かんのんぼさつ）"],
        correctAnswer: 0,
        points: 15
      },
      {
        id: 13,
        question: "幸手（さって）市の宝性院（ほうしょういん）は「千塚不動尊（せんづかふどうそん）」として知られています。では、杉戸（すぎと）町の宝性院（ほうしょういん）の通称は？",
        options: ["島の薬師様", "杉戸（すぎと）不動尊（ふどうそん）", "御蔵不動尊", "千塚不動尊（せんづかふどうそん）", "片柳（かたやなぎ）観音（かんのん）"],
        correctAnswer: 1,
        points: 15
      },
      {
        id: 14,
        question: "本尊の薬師如来（やくしにょらい）は、主に人々のどのような苦しみを癒すと信仰されている？",
        options: ["貧しさ", "病（やまい）", "争い", "無知・愚かさ", "天災"],
        correctAnswer: 1,
        points: 10
      },
      {
        id: 15,
        question: "御蔵の薬師堂へ公共交通機関で行く場合、最寄りのバス停はどれ？",
        options: ["御蔵自治会館", "大宮片柳（かたやなぎ）郵便局", "小松台（こまつだい）", "御蔵中央", "薬師堂入口"],
        correctAnswer: 2,
        points: 15
      },
      {
        id: 16,
        question: "薬師堂の近くにある、さいたま市の指定天然記念物の植物は？",
        options: ["サクラソウ", "クマガイソウ", "彼岸花（ひがんばな）", "カタクリ", "アジサイ"],
        correctAnswer: 1,
        points: 15
      },
      {
        id: 17,
        question: "御蔵の薬師堂に設置された解説板（かいせつばん）の「問題点」はどれ？",
        options: [
          "書かれている内容が古すぎる",
          "色褪せてほとんど読めない",
          "設置場所が悪く見つけにくい",
          "記載に誤りが多い",
          "外国語の表記がない"
        ],
        correctAnswer: 1,
        points: 15
      },
      {
        id: 18,
        question: "「宝性院（ほうしょういん）白岡堂（しらおかどう）」という名称について、最も正しい説明は？",
        options: [
          "薬師堂の正式な寺院名である",
          "庚申塔（こうしんとう）の建立者から生まれた通称である",
          "眞蔵院（しんぞういん）の古い名前である",
          "薬師堂を建立した人物の名前である",
          "この地域一帯の古い地名である"
        ],
        correctAnswer: 1,
        points: 20
      },
      {
        id: 19,
        question: "1707年の庚申塔（こうしんとう）建立にあたり、碑文（ひぶん）に名前が刻まれた寄進者は合計で何名？",
        options: ["15名", "28名", "29名", "43名", "66名"],
        correctAnswer: 3,
        points: 20
      },
      {
        id: 20,
        question: "御蔵の庚申塔（こうしんとう）に関する説明として、最も正しい組み合わせはどれ？",
        options: [
          "建立年：正徳（しょうとく）3年 / 関わった村：御蔵村のみ / 文化圏：杉戸（すぎと）文化圏",
          "建立年：宝永（ほうえい）4年 / 関わった村：御蔵村と白岡（しらおか）村 / 文化圏：岩槻（いわつき）文化圏",
          "建立年：天保（てんぽう）10年 / 関わった村：白岡（しらおか）村と杉戸（すぎと）村 / 文化圏：大宮文化圏",
          "建立年：宝永（ほうえい）4年 / 関わった村：御蔵村と幸手（さって）村 / 文化圏：岩槻（いわつき）文化圏",
          "建立年：宝永（ほうえい）4年 / 関わった村：御蔵村と白岡（しらおか）村 / 文化圏：江戸（えど）文化圏"
        ],
        correctAnswer: 1,
        points: 25
        }
      ]
    },
    {
      id: 2,
      title: "御蔵地域の歴史と地理",
      description: "御蔵地域の古代から近世までの歴史と地理について学ぼう",
      icon: <MapPin className="w-8 h-8" />,
      color: "from-green-500 to-emerald-500",
      questions: [
        {
          id: 21,
          question: "御蔵の地名の意味として本文が強調するのは？",
          options: [
            "将軍の別荘があった",
            "公儀（こうぎ）の御蔵（おくら）という機能と結びつく",
            "鋳造所（ちゅうぞうしょ）があった",
            "漁業の集積地だった"
          ],
          correctAnswer: 1,
          points: 10,
          explanation: "御蔵の地名と景観は「享保の改革」の直接的産物で、この地域全体が江戸を支えるための機能的な「蔵」へ変貌したとある。見沼新田の米は浅草の御蔵へ送られ、地名と幕府の御蔵との類似は偶然ではなく、トップダウンの機能的名称と説明されている。"
        },
        {
          id: 22,
          question: "御蔵付近で、縄文（じょうもん）時代の痕跡としあったものは？",
          options: [
            "御蔵山中（みくらやまなか）遺跡の城跡",
            "深作（ふかさく）の貝塚（かいづか）",
            "見沼通船堀（みぬまつうせんぼり）",
            "掛渡井（かけとい）"
          ],
          correctAnswer: 1,
          points: 10,
          explanation: "深作にある貝塚の存在は、この地域がかつて縄文海進により東京湾の入り江に近かったことを示す証拠として挙げられている。"
        },
        {
          id: 23,
          question: "御蔵付近で、弥生（やよい）・古墳（こふん）時代の集落跡がある場所は？",
          options: [
            "寿能城（すのうじょう）跡",
            "御蔵山中（みくらやまなか）遺跡",
            "鎌倉公園（かまくらこうえん）遺跡",
            "大門宿（だいもんじゅく）"
          ],
          correctAnswer: 2,
          points: 10,
          explanation: "御蔵地区内の鎌倉公園遺跡は弥生期の集落跡として言及され、稲作農耕の定着を示唆する例として本文に示されている。"
        },
        {
          id: 24,
          question: "御蔵付近で、奈良（なら）・平安（へいあん）時代に土器（どき）生産の工房跡が見つかっているのは？",
          options: [
            "御蔵山中（みくらやまなか）遺跡",
            "深作（ふかさく）貝塚",
            "松野（まつの）氏館",
            "愛宕（あたご）神社"
          ],
          correctAnswer: 0,
          points: 15,
          explanation: "御蔵山中遺跡は土器生産に特化した工房跡で、単なる自給自足を超えた専門的産業を持つ共同体の存在を物語るとされている。"
        },
        {
          id: 25,
          question: "江戸初期に築造された見沼（みぬま）溜井（ためい）を代表する大構造は？",
          options: [
            "可動堰（かどうぜき）",
            "八丁堤（はっちょうづつみ）",
            "砂防ダム",
            "橋脚群"
          ],
          correctAnswer: 1,
          points: 15,
          explanation: "見沼は伊奈氏によって堰き止められた巨大貯水池（見沼溜井）として利用され、その実現に「八丁堤」と呼ばれる巨大な土手の築造があったと述べられている。"
        },
        {
          id: 26,
          question: "見沼溜井（みぬまためい）（八丁堤（はっちょうづつみ）など）を主導した一族は？",
          options: [
            "松野氏（まつのし）",
            "伊奈氏（いなし）",
            "井沢氏（いざわし）",
            "太田氏（おおたし）"
          ],
          correctAnswer: 1,
          points: 15,
          explanation: "伊奈氏は徳川幕府の代官として既存の水系を堰き止める「関東流」による利水・治水を担い、見沼溜井を造成したと記されている。"
        },
        {
          id: 27,
          question: "御蔵付近で、享保（きょうほ）年間の改革で新田開発を強力に進めた将軍は？",
          options: [
            "家康（いえやす）",
            "家光（いえみつ）",
            "吉宗（よしむね）",
            "慶喜（よしのぶ）"
          ],
          correctAnswer: 2,
          points: 15,
          explanation: "第八代将軍徳川吉宗は享保の改革に着手し、その柱の一つとして新田開発による米の増産を強力に推進。見沼溜井はその政策の対象地となったとある。"
        },
        {
          id: 28,
          question: "見沼代用水で用いられた技術で紀州流（きしゅうりゅう）を現地で実行した人物は？",
          options: [
            "伊奈（いな）忠次（ただつぐ）",
            "井沢（いざわ）弥惣兵衛（やそべえ）",
            "太田（おおた）道灌（どうかん）",
            "松野（まつの）氏当主（とうしゅ）"
          ],
          correctAnswer: 1,
          points: 20,
          explanation: "吉宗は関東流の伊奈氏に代えて、出身地の紀州藩で用いられた革新的な「紀州流」を持つ井沢弥惣兵衛を抜擢し、計画を実行させたと述べられている。"
        },
        {
          id: 29,
          question: "当初、紀州流（きしゅうりゅう）の水源として選ばれたのは？",
          options: [
            "芝川（しばかわ）",
            "見沼（みぬま）の湧水",
            "荒川（あらかわ）",
            "利根川（とねがわ）"
          ],
          correctAnswer: 3,
          points: 20,
          explanation: "紀州流の計画では、当初は、北方の水量豊富で安定した利根川から取水すると明記されている。"
        },
        {
          id: 30,
          question: "紀州流（きしゅうりゅう）の核心となる考え方は？",
          options: [
            "溜井（ためい）の拡大",
            "用水（ようすい）と排水（はいすい）の完全分離（ぶんり）",
            "地下水の利用",
            "ため池の連結"
          ],
          correctAnswer: 1,
          points: 20,
          explanation: "古い溜井を干拓し、台地の高みに沿って見沼代用水（東縁・西縁）を掘って重力で給水、底を流れる芝川を排水専用に再整備する「用水と排水の完全分離」が核心と述べられている。"
        }
      ]
    }
  ];

  const handleAnswerSubmit = (questionId: number, selectedOption: number) => {
    const question = selectedChapter?.questions.find(q => q.id === questionId);
    if (!question) return;

    const isCorrect = selectedOption === question.correctAnswer;
    
    let newCompletedQuestions = completedQuestions;
    let newSelectedAnswers = selectedAnswers;
    
    if (isCorrect) {
      newCompletedQuestions = new Set([...completedQuestions, questionId]);
      setCompletedQuestions(newCompletedQuestions);
    }
    
    newSelectedAnswers = { ...selectedAnswers, [questionId]: selectedOption };
    setSelectedAnswers(newSelectedAnswers);
    
    // 進捗を保存
    saveQuestProgress(newCompletedQuestions, newSelectedAnswers);
  };

  const handleOptionSelect = (questionId: number, optionIndex: number) => {
    if (completedQuestions.has(questionId)) return;
    const newSelectedAnswers = { ...selectedAnswers, [questionId]: optionIndex };
    setSelectedAnswers(newSelectedAnswers);
    
    // 選択状態も保存
    saveQuestProgress(completedQuestions, newSelectedAnswers);
  };

  const getChapterProgress = (chapter: Chapter) => {
    const completed = chapter.questions.filter(q => completedQuestions.has(q.id)).length;
    return Math.round((completed / chapter.questions.length) * 100);
  };

  const getTotalPoints = () => {
    return Array.from(completedQuestions).reduce((total, questionId) => {
      const question = chapters.flatMap(c => c.questions).find(q => q.id === questionId);
      return total + (question?.points || 0);
    }, 0);
  };

  if (selectedChapter) {
    const currentQuestion = selectedChapter.questions[currentQuestionIndex];
    const isCompleted = completedQuestions.has(currentQuestion.id);
    const selectedOption = selectedAnswers[currentQuestion.id];

    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 py-8">
        <div className="max-w-4xl mx-auto px-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <button
              onClick={() => setSelectedChapter(null)}
              className="flex items-center text-purple-200 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              チャプター選択に戻る
            </button>
            <div className="text-white text-right">
              <div className="text-sm text-purple-200">獲得ポイント</div>
              <div className="text-2xl font-bold">{getTotalPoints()}</div>
            </div>
          </div>

          {/* Chapter Info */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 mb-8">
            <div className="flex items-center mb-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${selectedChapter.color} flex items-center justify-center text-white mr-4`}>
                {selectedChapter.icon}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">{selectedChapter.title}</h1>
                <p className="text-purple-200">{selectedChapter.description}</p>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="text-purple-200">
                問題 {currentQuestionIndex + 1} / {selectedChapter.questions.length}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentQuestionIndex(Math.max(0, currentQuestionIndex - 1))}
                  disabled={currentQuestionIndex === 0}
                  className="p-2 bg-white/10 rounded-lg text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/20 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setCurrentQuestionIndex(Math.min(selectedChapter.questions.length - 1, currentQuestionIndex + 1))}
                  disabled={currentQuestionIndex === selectedChapter.questions.length - 1}
                  className="p-2 bg-white/10 rounded-lg text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-white/20 transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Question */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
            <div className="flex items-start justify-between mb-6">
              <div className="flex-1">
                <h2 className="text-xl font-bold text-white mb-4">
                  Q{currentQuestion.id}: {currentQuestion.question}
                </h2>
              </div>
              <div className="ml-4 text-right">
                <div className="text-purple-200 text-sm">獲得ポイント</div>
                <div className="text-xl font-bold text-white">{currentQuestion.points}</div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-3">
                {currentQuestion.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleOptionSelect(currentQuestion.id, index)}
                    disabled={isCompleted}
                    className={`w-full text-left px-4 py-3 rounded-xl border transition-all duration-200 ${
                      selectedOption === index
                        ? isCompleted
                          ? index === currentQuestion.correctAnswer
                            ? 'bg-green-500/20 border-green-500/50 text-green-200'
                            : 'bg-red-500/20 border-red-500/50 text-red-200'
                          : 'bg-purple-500/20 border-purple-500/50 text-white'
                        : isCompleted && index === currentQuestion.correctAnswer
                        ? 'bg-green-500/20 border-green-500/50 text-green-200'
                        : 'bg-white/10 border-white/20 text-purple-200 hover:bg-white/20'
                    } ${isCompleted ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                  >
                    <span className="font-medium">
                      {['①', '②', '③', '④', '⑤'][index]} {option}
                    </span>
                  </button>
                ))}
              </div>

              <div className="flex gap-4 mt-6">
                <button
                  onClick={() => handleAnswerSubmit(currentQuestion.id, selectedOption)}
                  disabled={selectedOption === undefined || isCompleted}
                  className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-semibold text-white hover:from-purple-700 hover:to-pink-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isCompleted ? '回答済み' : '回答する'}
                </button>
              </div>

              {isCompleted && (
                <div className={`rounded-xl p-4 flex items-center ${
                  selectedOption === currentQuestion.correctAnswer
                    ? 'bg-green-500/20 border border-green-500/50'
                    : 'bg-red-500/20 border border-red-500/50'
                }`}>
                  <CheckCircle className={`w-5 h-5 mr-2 mt-0.5 flex-shrink-0 ${
                    selectedOption === currentQuestion.correctAnswer ? 'text-green-300' : 'text-red-300'
                  }`} />
                  <div className={selectedOption === currentQuestion.correctAnswer ? 'text-green-200' : 'text-red-200'}>
                    <div className="font-semibold mb-2">
                      {selectedOption === currentQuestion.correctAnswer 
                        ? `正解！${currentQuestion.points}ポイント獲得しました！`
                        : `不正解。正解は「${currentQuestion.options[currentQuestion.correctAnswer]}」でした。`
                      }
                    </div>
                    {currentQuestion.explanation && (
                      <div className="text-sm leading-relaxed">
                        <strong>解説：</strong> {currentQuestion.explanation}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Progress */}
          <div className="mt-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-4">進捗状況</h3>
            <div className="grid grid-cols-5 md:grid-cols-10 gap-2">
              {selectedChapter.questions.map((question, index) => (
                <button
                  key={question.id}
                  onClick={() => setCurrentQuestionIndex(index)}
                  className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold transition-all duration-200 ${
                    completedQuestions.has(question.id)
                      ? 'bg-green-500 text-white'
                      : index === currentQuestionIndex
                      ? 'bg-purple-600 text-white'
                      : 'bg-white/10 text-purple-200 hover:bg-white/20'
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          </div>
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
          <div className="text-white text-right">
            <div className="text-sm text-purple-200">総獲得ポイント</div>
            <div className="text-2xl font-bold">{getTotalPoints()}</div>
          </div>
        </div>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">見沼区御蔵 薬師堂 歴史・文化クエスト</h1>
          <p className="text-xl text-purple-200">御蔵の薬師堂の歴史と文化を学ぼう</p>
        </div>

        {/* Chapters */}
        <div className="grid md:grid-cols-2 gap-8">
          {chapters.map((chapter) => {
            const progress = getChapterProgress(chapter);
            const completedCount = chapter.questions.filter(q => completedQuestions.has(q.id)).length;
            
            return (
              <div
                key={chapter.id}
                onClick={() => setSelectedChapter(chapter)}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 cursor-pointer group"
              >
                <div className="flex items-center mb-6">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${chapter.color} flex items-center justify-center text-white mr-6 group-hover:scale-110 transition-transform duration-300`}>
                    {chapter.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      第{chapter.id}章: {chapter.title}
                    </h3>
                    <p className="text-purple-200">
                      {chapter.description}
                    </p>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-purple-200 text-sm">進捗状況</span>
                    <span className="text-white font-bold">{completedCount}/{chapter.questions.length}</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full bg-gradient-to-r ${chapter.color} transition-all duration-500`}
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-purple-200 text-sm">
                    {chapter.questions.length}問のクイズ
                  </div>
                  {progress === 100 && (
                    <div className="flex items-center text-yellow-300">
                      <Trophy className="w-4 h-4 mr-1" />
                      <span className="text-sm font-bold">完了</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* User Stats */}
        <div className="mt-12 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4">あなたの実績</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-white">{completedQuestions.size}</div>
              <div className="text-purple-200 text-sm">回答済み問題</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">{getTotalPoints()}</div>
              <div className="text-purple-200 text-sm">獲得ポイント</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">
                {chapters.filter(c => getChapterProgress(c) === 100).length}
              </div>
              <div className="text-purple-200 text-sm">完了チャプター</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">
                {chapters.reduce((total, c) => total + c.questions.length, 0) > 0 
                  ? Math.round((completedQuestions.size / chapters.reduce((total, c) => total + c.questions.length, 0)) * 100)
                  : 0}%
              </div>
              <div className="text-purple-200 text-sm">全体進捗</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestSystem;