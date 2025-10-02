import React, { useState, useEffect } from 'react';
import {
  // base
  Sparkles, RefreshCw, Share2, Star, Gift, Heart, Zap, ArrowLeft,
  // all used in the dataset below
  Sun, CloudSun, Trophy, Crown, Gem, PartyPopper, ThumbsUp, Rocket,
  Sunrise, Smile, Leaf, Lightbulb, Clover, Rainbow, Flower2, Coffee, Globe,
  CheckCircle, TrendingUp, Medal, Compass, Map, Gauge, BarChart3, Target,
  Calendar, Navigation, Feather, BookOpen, Pencil, PenTool, Settings, Hammer,
  Wrench, Clipboard, Ruler, GraduationCap, Home, Inbox, MessageCircle, Camera,
  Music, Phone, Utensils, Wallet, Sprout, Cloud, Droplet, Umbrella, Wind, Flag,
  MapPin, Search, Ship, Plane, Clock, Anchor, AlertTriangle, CloudLightning,
  Skull, Octagon, Bug, EyeOff, Lock, Ghost, Shield, Slash, AlertCircle, CloudDrizzle,
  Snowflake, MinusCircle, Ban, Hourglass, Bell, Frown
} from 'lucide-react';

interface OmikujiResult {
  level:
    | '大吉'
    | '中吉'
    | '小吉'
    | '吉'
    | '末吉'
    | '半吉'
    | '末小吉'
    | '末凶'
    | '小凶'
    | '大凶';
  message: string;
  advice: string;
  blessing: string;
  color: string;
  icon: React.ReactNode;
}

interface DigitalOmikujiProps {
  onBack: () => void;
}

const DigitalOmikuji: React.FC<DigitalOmikujiProps> = ({ onBack }) => {
  const [isDrawing, setIsDrawing] = useState(false);
  const [result, setResult] = useState<OmikujiResult | null>(null);
  const [animation, setAnimation] = useState('');

  const LEVEL_WEIGHTS: Record<OmikujiResult['level'], number> = {
    '大吉': 15,
    '中吉': 20,
    '小吉': 20,
    '吉':   20,
    '半吉': 15,
    '末小吉': 8,
    '末吉': 15,
    '小凶': 3,
    '末凶': 2,
    '凶':   1,
    '大凶': 1,
  };

  function drawWeighted(results: OmikujiResult[]): OmikujiResult {
    const levels = Object.keys(LEVEL_WEIGHTS) as OmikujiResult['level'][];
    const total = levels.reduce((s, lv) => s + LEVEL_WEIGHTS[lv], 0);
    const r = Math.random() * total;
    let acc = 0;
    let chosenLevel = levels[0];

    for (const lv of levels) {
      acc += LEVEL_WEIGHTS[lv];
      if (r <= acc) { chosenLevel = lv; break; }
    }

    const candidates = results.filter(r => r.level === chosenLevel);
    if (candidates.length > 0) {
      return candidates[Math.floor(Math.random() * candidates.length)];
    }
    // フォールバック：候補が無ければ全体から一様ランダム
    return results[Math.floor(Math.random() * results.length)];
  }

  const omikujiResults: OmikujiResult[] = [
   {
  level: '大吉',
  message: '薬師如来の慈悲があまねく広がり、心の奥深くまで安らぎと力を与えてくれます。長らく願い続けてきたことが今こそ実を結び、叶う時が訪れるでしょう。',
  advice: '積極的に一歩を踏み出し、与えられたご縁や恵みに感謝の心を忘れないでください。その感謝の念がさらに大きな幸運を呼び込みます。',
  blessing: '大いなる願いが成就し、あなたの歩む道は光に満ちて輝き続けるでしょう。',
  color: 'from-yellow-400 to-orange-500',
  icon: <Sun className="w-8 h-8" />
},
{
  level: '大吉',
  message: 'どこまでも広がる雲ひとつない青空のように、澄み渡った運気があなたを包み込んでいます。心は晴れやかに澄み切り、希望にあふれています。',
  advice: '遠慮する必要はありません。胸を張り、思い切って挑戦することで、あなたの可能性は大きく羽ばたくでしょう。',
  blessing: '飛躍的な成功が訪れ、あなたの努力は輝かしい形で報われます。',
  color: 'from-sky-400 to-blue-500',
  icon: <CloudSun className="w-8 h-8" />
},
{
  level: '大吉',
  message: '四季折々の花々が咲き誇り、まるであなたを祝福するかのように香りと彩りを広げています。自然の調和があなたの心に喜びをもたらすでしょう。',
  advice: '美しいものに触れ、心を潤しましょう。芸術や自然に親しむことで、感性が磨かれ新しい縁が芽生えます。',
  blessing: '良縁が結ばれ、あなたの人生に温かな調和が加わるでしょう。',
  color: 'from-pink-300 to-rose-400',
  icon: <Sparkles className="w-8 h-8" />
},
{
  level: '大吉',
  message: '七福神を乗せた宝船が、波を越えあなたの元へと到着します。豊かさと喜びに満ちた幸運が、あなたを待ち受けています。',
  advice: '新たな好機を逃さぬよう、心の準備と備えを整えましょう。迎える姿勢が運をより確かなものにします。',
  blessing: '家内に平安が満ち、家庭は温かい光に包まれるでしょう。',
  color: 'from-amber-300 to-yellow-500',
  icon: <Trophy className="w-8 h-8" />
},
{
  level: '大吉',
  message: '天から一筋の光が差し込み、閉ざされていた道が大きく開かれていきます。あなたの未来は明るく照らされ、希望に導かれるでしょう。',
  advice: '自らの力を信じ、まっすぐ進みましょう。その誠実な心が確かな道を切り拓きます。',
  blessing: '健康と長寿がもたらされ、心身ともに安らぎの人生が続くでしょう。',
  color: 'from-indigo-300 to-purple-400',
  icon: <Crown className="w-8 h-8" />
},
{
  level: '大吉',
  message: '長く会えなかった古き友との再会が、思いがけない幸運を呼び込みます。懐かしさの中に新しい喜びが芽生えるでしょう。',
  advice: 'ご縁に感謝し、こちらから積極的に連絡を取りましょう。その一歩が新たな繁栄に繋がります。',
  blessing: '商売や仕事が大きく発展し、繁盛の兆しに満ちるでしょう。',
  color: 'from-emerald-400 to-green-500',
  icon: <Gem className="w-8 h-8" />
},
{
  level: '大吉',
  message: 'これまで積み重ねてきた努力がすべて報われる時が訪れます。忍耐と誠実さが花開き、栄光を手にするでしょう。',
  advice: 'これまで支えてくれた人々へ、心からの感謝を伝えましょう。その誠意がさらなる幸運を呼びます。',
  blessing: '学業や修練の成果が実を結び、確かな成就が訪れるでしょう。',
  color: 'from-lime-300 to-green-500',
  icon: <Star className="w-8 h-8" />
},
{
  level: '大吉',
  message: '新しい門出の時が訪れ、あなたの未来は祝福されています。希望の扉が開き、新しい世界へ踏み出す準備が整っています。',
  advice: '最初の一歩を勇気を持って踏み出しましょう。その勇気が繁栄への道を開くでしょう。',
  blessing: '金運が大きく高まり、財の流れがあなたのもとへ集まるでしょう。',
  color: 'from-cyan-300 to-blue-400',
  icon: <PartyPopper className="w-8 h-8" />
},
{
  level: '大吉',
  message: '家族の絆が深まり、心の安らぎが家の中に満ちています。互いに支え合い、温かな日々を重ねていけるでしょう。',
  advice: '身近な人への思いやりを、言葉や形にして伝えましょう。その小さな行為が大きな喜びを生みます。',
  blessing: '無病息災の恵みを受け、家族揃って健やかな日々が続くでしょう。',
  color: 'from-orange-300 to-red-400',
  icon: <ThumbsUp className="w-8 h-8" />
},
{
  level: '大吉',
  message: '心身ともに健やかで調和のとれた日々が続きます。穏やかな幸福が、あなたを優しく包み込んでくれるでしょう。',
  advice: '生活の基本リズムを大切に整えましょう。小さな積み重ねが大きな力となります。',
  blessing: '勝運が到来し、あらゆる挑戦で成功を手にするでしょう。',
  color: 'from-teal-300 to-emerald-400',
  icon: <Rocket className="w-8 h-8" />
},
{
  level: '吉',
  message: 'やわらかな日差しが心を温めるように、穏やかな運気があなたを包みます。肩の力を抜けば抜くほど、日常の小さな幸福が静かに満ちてくるでしょう。',
  advice: '無理をせず、自然体で過ごしましょう。等身大のペースが心身を整え、良い流れを呼び込みます。',
  blessing: '和やかな日々が続き、暮らしの中に穏やかな喜びがじんわりと広がるでしょう。',
  color: 'from-purple-400 to-pink-500',
  icon: <Sunrise className="w-8 h-8" />
},
{
  level: '吉',
  message: '積み上げてきた努力が、少しずつかたちとなって現れます。小さな成果でも確かな前進、やがて自信の灯となるでしょう。',
  advice: '焦らずコツコツ積み重ねましょう。今日の一歩が、明日の確かな成長につながります。',
  blessing: '徐々なる発展が訪れ、静かな手応えとともに歩幅が自然と広がるでしょう。',
  color: 'from-green-400 to-teal-500',
  icon: <Smile className="w-8 h-8" />
},
{
  level: '吉',
  message: '道端に咲く花にふと気づくような、ささやかな喜びが訪れます。小さな幸せほど、心を豊かに潤してくれるでしょう。',
  advice: '細やかな幸せに目を向けましょう。感謝の気持ちが、さらなる喜びを引き寄せます。',
  blessing: '人間関係の調和が進み、互いの思いやりが温かな空気を生み出すでしょう。',
  color: 'from-pink-300 to-rose-400',
  icon: <Leaf className="w-8 h-8" />
},
{
  level: '吉',
  message: '良き師や仲間との出会いが、あなたの視野を広げてくれます。学びは喜びとなり、日々に新しい光を灯すでしょう。',
  advice: '学びを大切にしましょう。得た気づきを小さく実践に移すことで、理解は確かな力へと変わります。',
  blessing: '小さな実りが重なり、経験はやがて確かな糧となるでしょう。',
  color: 'from-blue-300 to-indigo-400',
  icon: <Lightbulb className="w-8 h-8" />
},
{
  level: '吉',
  message: 'ささやかな挑戦が未来の扉を開きます。好奇心の火を絶やさずにいれば、日常は鮮やかに変わっていくでしょう。',
  advice: '好奇心を忘れず、気軽に一歩踏み出しましょう。小さな試みが大きな学びを運びます。',
  blessing: '仕事は順調に進み、着実な成果が信頼と安心を育ててくれるでしょう。',
  color: 'from-orange-300 to-yellow-400',
  icon: <Heart className="w-8 h-8" />
},
{
  level: '吉',
  message: '背中を押すような静かな追い風を感じられる時です。無理に漕がずとも、流れがあなたを正しい方向へ運んでくれるでしょう。',
  advice: '流れに身を任せつつ、必要な準備を地道に進めましょう。備えが風を味方にします。',
  blessing: '学びがいっそう充実し、積み重ねが確かな自信へと実ります。',
  color: 'from-emerald-300 to-teal-400',
  icon: <Clover className="w-8 h-8" />
},
{
  level: '吉',
  message: '丁寧な言葉は人と人の間に橋を架けます。真摯な対話が、思いがけない理解と共感を連れてくるでしょう。',
  advice: '丁寧な対話を心がけましょう。相手の立場に寄り添うひと言が、関係をやさしく結びます。',
  blessing: '心身は安定へと向かい、安心できる時間がゆっくりと流れるでしょう。',
  color: 'from-sky-300 to-cyan-400',
  icon: <Rainbow className="w-8 h-8" />
},
{
  level: '中吉',
  message: '追い風はまだ穏やかですが、機運は着実に高まりつつあります。積み重ねた努力が形となり、流れは良い方向へと整っていくでしょう。',
  advice: 'いま一度計画を見直し、実行へと滑らかに移しましょう。段取りの明確化が成功の確度をさらに高めます。',
  blessing: '上昇する機運があなたを支え、前進に確かな手応えをもたらすでしょう。',
  color: 'from-teal-300 to-cyan-500',
  icon: <CheckCircle className="w-8 h-8" />
},
{
  level: '中吉',
  message: '土台は整い、仕上げの段階に差しかかっています。見渡せば道筋は明瞭で、次の一手が自然と見えてくるでしょう。',
  advice: '締切と優先順位を明確にして、順序よく進めましょう。集中が質を引き上げ、歩みは軽くなります。',
  blessing: '段階的に成功を重ね、結果は堅実に積み上がっていくでしょう。',
  color: 'from-lime-300 to-green-500',
  icon: <TrendingUp className="w-8 h-8" />
},
{
  level: '中吉',
  message: 'これまでの真摯な姿勢が周囲に伝わり、信頼が実を結ぶ時です。人の温かさがあなたの味方となるでしょう。',
  advice: '小さな約束ほど丁寧に守り、信用をコツコツ積み上げましょう。信頼は最良の資産です。',
  blessing: '良き協力者に恵まれ、共に歩む力が未来を広げます。',
  color: 'from-amber-300 to-yellow-500',
  icon: <Medal className="w-8 h-8" />
},
{
  level: '中吉',
  message: '磨いてきた技術や知識が、確かな力として発揮されます。学びは実践の場で輝きを増すでしょう。',
  advice: '机上の理解を現場で試し、経験へと昇華させましょう。小さな検証が大きな確信を生みます。',
  blessing: '計画は順調に進み、実力が結果を後押しするでしょう。',
  color: 'from-blue-300 to-sky-500',
  icon: <Compass className="w-8 h-8" />
},
{
  level: '中吉',
  message: 'かすんでいた視界が澄み、遠くの輪郭がはっきりと見え始めます。先を読む力が冴え、選択は軽やかになるでしょう。',
  advice: '情報を整理し、要点を掴んで早めに判断しましょう。機を逃さぬ決断が道を拓きます。',
  blessing: '技能は着実に向上し、あなたの武器として頼もしく育つでしょう。',
  color: 'from-indigo-300 to-purple-400',
  icon: <Map className="w-8 h-8" />
},
{
  level: '中吉',
  message: '体の調子が整い、心にも明るさが戻ります。健やかなリズムは集中力と持続力を高めてくれるでしょう。',
  advice: '食と睡眠の質を上げ、暮らしの基本を丁寧に整えましょう。体調が運を底支えします。',
  blessing: '信頼の輪が広がり、あなたの評価は穏やかに高まっていくでしょう。',
  color: 'from-emerald-300 to-emerald-500',
  icon: <Gauge className="w-8 h-8" />
},
{
  level: '中吉',
  message: '備えを整えるほど、心は落ち着きます。堅実な管理が未来の安心を育てるでしょう。',
  advice: '貯蓄と投資のバランスを意識し、無理のない設計を続けましょう。長い目線が実を結びます。',
  blessing: '健康面も上向き、体も心も軽やかに整っていくでしょう。',
  color: 'from-cyan-300 to-blue-400',
  icon: <BarChart3 className="w-8 h-8" />
},
{
  level: '中吉',
  message: 'ご縁が連なり、人脈が自然と広がっていきます。挨拶一つが新しい扉を開く合図になるでしょう。',
  advice: '礼節と温かな言葉を忘れずに。小さな心配りが大きな信頼へと変わります。',
  blessing: '備えた財は守られ、必要な時に力を発揮するでしょう。',
  color: 'from-yellow-300 to-amber-400',
  icon: <Target className="w-8 h-8" />
},
{
  level: '中吉',
  message: '空気の流れが変わり、良い転機が近づいています。躊躇をほどき、爽やかな一歩を踏み出せる時です。',
  advice: '身近なところから小さな変化を始めましょう。最初の一歩が次の扉を呼び込みます。',
  blessing: '人脈が広がり、視界と可能性が同時に開けるでしょう。',
  color: 'from-green-300 to-emerald-400',
  icon: <Calendar className="w-8 h-8" />
},
{
  level: '中吉',
  message: '描いた目標が現実味を帯び、手の届く距離へ近づいています。道筋は明るく、足取りは確かです。',
  advice: '次に打つ具体的な一手を定めましょう。明確さが前進の速度を上げます。',
  blessing: '良き転機が訪れ、航路は穏やかに整っていくでしょう。',
  color: 'from-sky-300 to-sky-500',
  icon: <Navigation className="w-8 h-8" />
},

// —— 半吉 —— //
{
  level: '半吉',
  message: 'そよ風のような微かな追い風が吹いています。焦らず進めば、その風はやがて確かな推進力に変わるでしょう。',
  advice: '基礎を丁寧に固めましょう。土台の強さが後の伸びしろを決めます。',
  blessing: '小さくも確かな前進の兆しが、静かに芽生えるでしょう。',
  color: 'from-stone-300 to-stone-500',
  icon: <Feather className="w-8 h-8" />
},
{
  level: '半吉',
  message: '段取りが整い始め、準備は最終局面へ。慌てず丁寧に詰めるほど、完成度は高まるでしょう。',
  advice: '環境と道具を整備し、作業をしやすい形に整えましょう。準備が結果を左右します。',
  blessing: '必要な準備が整い、心は落ち着いて前を向けるでしょう。',
  color: 'from-slate-300 to-slate-500',
  icon: <BookOpen className="w-8 h-8" />
},
{
  level: '半吉',
  message: '大きな跳躍より、着実な一歩が未来へつながります。確かさが自信となり、次の歩幅を広げてくれるでしょう。',
  advice: '今日できる小さな行動を一つ。積み重ねが道をつくります。',
  blessing: '着実な一歩が道標となり、迷いを払ってくれるでしょう.',
  color: 'from-zinc-300 to-zinc-500',
  icon: <Pencil className="w-8 h-8" />
},
{
  level: '半吉',
  message: '理解は深まり、学びは身になりつつあります。知識は使ってこそ輝きを増すものです。',
  advice: '復習で土台を固め、アウトプットで定着させましょう。手を動かすほど理解は確かになります。',
  blessing: '学びの深化が実力となり、静かな自信を育てます。',
  color: 'from-neutral-300 to-neutral-500',
  icon: <PenTool className="w-8 h-8" />
},
{
  level: '半吉',
  message: 'いまは基礎固めの好機。土台を強くするほど、後の成長は伸びやかになります。',
  advice: '日々のルーティンを整え、続けやすい仕組みをつくりましょう。',
  blessing: '確かな基礎が築かれ、ぶれない足場となるでしょう。',
  color: 'from-gray-300 to-gray-500',
  icon: <Settings className="w-8 h-8" />
},
{
  level: '半吉',
  message: '続ける力が成功の鍵。小さな行動を日々重ねることで、結果は静かに積み上がります。',
  advice: '無理のない仕組み化を進め、習慣化を味方にしましょう。',
  blessing: '習慣の力が芽を育て、やがて豊かな実りへ繋がります。',
  color: 'from-blue-200 to-blue-400',
  icon: <Hammer className="w-8 h-8" />
},
{
  level: '半吉',
  message: '改善の歯車が動き出しています。小さな見直しが全体を整え、流れを軽やかにします。',
  advice: '振り返りの時間を確保し、よかった点も課題も言語化しましょう。',
  blessing: '改善の歩みが進み、日々は滑らかに回り始めるでしょう。',
  color: 'from-indigo-200 to-indigo-400',
  icon: <Wrench className="w-8 h-8" />
},
{
  level: '半吉',
  message: '小さな和合が大きな力を生みます。互いの思いやりが、穏やかな調和を育てるでしょう。',
  advice: '感謝の言葉を増やし、良い循環をつくりましょう。言葉は温かな橋となります。',
  blessing: '小さな和合が広がり、周囲との関係が優しく結ばれるでしょう。',
  color: 'from-emerald-200 to-emerald-400',
  icon: <Clipboard className="w-8 h-8" />
},
{
  level: '半吉',
  message: '慎重さはあなたの力となります。安全を優先するほど、結果は安定します。',
  advice: '確認を怠らず、安全第一の姿勢を貫きましょう。用心が福を呼びます。',
  blessing: '慎重さが実を結び、安心が着実な成果を支えるでしょう。',
  color: 'from-amber-200 to-amber-400',
  icon: <Ruler className="w-8 h-8" />
},
{
  level: '半吉',
  message: '地力が静かに養われています。体と心の基礎体力が整えば、挑戦の幅は自然に広がります。',
  advice: '体力づくりを意識して、無理なく続けましょう。小さな反復が大きな力に。',
  blessing: '養われた地力が、ここ一番の支えとなるでしょう。',
  color: 'from-teal-200 to-teal-400',
  icon: <GraduationCap className="w-8 h-8" />
},

// —— 小吉 —— //
{
  level: '小吉',
  message: '日常にやわらかな安らぎが漂います。心がほどけ、ゆるやかな幸福感が満ちてくるでしょう。',
  advice: '休養と軽い運動を心がけ、穏やかなリズムを育てましょう。',
  blessing: '暮らしの安寧が整い、穏やかな笑顔が続くでしょう。',
  color: 'from-blue-400 to-cyan-500',
  icon: <Gift className="w-8 h-8" />
},
{
  level: '小吉',
  message: '自然と笑顔の回数が増えていきます。心地よい時間が、日々の彩りを豊かにするでしょう。',
  advice: '趣味や好きなことに時間を割き、心の栄養を補いましょう。',
  blessing: '笑顔が周囲にも連なり、良い空気を広げてくれるでしょう。',
  color: 'from-purple-400 to-pink-500',
  icon: <Home className="w-8 h-8" />
},
{
  level: '小吉',
  message: '小さな気分転換が、運気の波を整えてくれます。心の窓を開け、空気を入れ替えましょう。',
  advice: '短い散歩や片付けを取り入れ、頭と心を軽くしましょう。',
  blessing: '気分が整い、日常のリズムが心地よく整っていくでしょう。',
  color: 'from-indigo-400 to-purple-500',
  icon: <Inbox className="w-8 h-8" />
},
{
  level: '小吉',
  message: 'ささやかな親切が、思いのほか大きな幸福を運びます。優しさは巡り、あなたに返ってくるでしょう。',
  advice: '挨拶と感謝を忘れずに。温かな言葉が良縁を結びます。',
  blessing: '小さな親切が大きな喜びへ育ち、周囲に光を灯すでしょう。',
  color: 'from-green-400 to-emerald-500',
  icon: <MessageCircle className="w-8 h-8" />
},
{
  level: '小吉',
  message: '心の通う良き対話が生まれます。丁寧な言葉は、距離をやさしく縮めてくれるでしょう。',
  advice: '気さくな近況メッセージを一通送りましょう。小さな橋が良縁の道になります。',
  blessing: '対話の質が高まり、関係は穏やかに深まるでしょう。',
  color: 'from-sky-400 to-teal-500',
  icon: <Camera className="w-8 h-8" />
},
{
  level: '小吉',
  message: '休養の質が上がり、回復力が高まります。休むことも立派な前進です。',
  advice: '睡眠リズムを整え、眠りの環境を見直しましょう。',
  blessing: '休養が充実し、明日への活力が満ちてくるでしょう。',
  color: 'from-rose-400 to-pink-500',
  icon: <Music className="w-8 h-8" />
},
{
  level: '小吉',
  message: '体調は安定へ向かいます。穏やかな日々が、心身の調和を育てるでしょう。',
  advice: '温かい飲み物と深呼吸を。小さなケアが大きな安心につながります。',
  blessing: '健康の安定が土台となり、毎日が軽やかに進むでしょう。',
  color: 'from-amber-400 to-yellow-500',
  icon: <Phone className="w-8 h-8" />
},
{
  level: '小吉',
  message: '趣味の時間が充実し、喜びが日常に広がります。好きなものは心の灯です。',
  advice: '道具のメンテナンスをして、良い状態で楽しみましょう。',
  blessing: '趣味が心を満たし、創造的な力が湧いてくるでしょう。',
  color: 'from-lime-400 to-green-500',
  icon: <Utensils className="w-8 h-8" />
},
{
  level: '小吉',
  message: '節約の工夫が実を結び、安心感が増していきます。計画性は心の余白を生みます。',
  advice: '無駄な支出を見直し、使い道を可視化しましょう。',
  blessing: '節約の成功が生活を整え、安定をもたらすでしょう。',
  color: 'from-cyan-400 to-blue-500',
  icon: <Wallet className="w-8 h-8" />
},
{
  level: '小吉',
  message: '穏やかな関係が続き、安心できる時間が増えます。思いやりは静かな幸福を運びます。',
  advice: '相手の立場を想像し、言葉を選びましょう。共感が信頼を育てます。',
  blessing: '自他の心がやわらかく結ばれ、平和な空気が広がるでしょう。',
  color: 'from-teal-400 to-emerald-500',
  icon: <Coffee className="w-8 h-8" />
},

// —— 末小吉 —— //
{
  level: '末小吉',
  message: '土の中で芽が膨らむように、かすかな芽吹きの気配がしています。焦らず見守れば、やがて瑞々しい葉が顔を出すでしょう。',
  advice: '大きな改革より、小さな改善から始めましょう。積み重ねが芽を育てます。',
  blessing: '芽吹きの時が訪れ、静かな喜びが広がるでしょう。',
  color: 'from-green-200 to-emerald-300',
  icon: <Sprout className="w-8 h-8" />
},
{
  level: '末小吉',
  message: '回復の兆しが見えています。無理を抑えれば、自然と調子は戻っていくでしょう。',
  advice: 'ペース配分を意識し、休むべき時はしっかり休みましょう。',
  blessing: '徐々なる回復が進み、心身に穏やかな光が差します。',
  color: 'from-sky-200 to-cyan-300',
  icon: <Leaf className="w-8 h-8" />
},
{
  level: '末小吉',
  message: '運気は上向きの基調です。整えた環境が、良い流れを呼び込みます。',
  advice: 'まずは身の回りの環境整備を。整頓が運の循環を滑らかにします。',
  blessing: '回復基調が続き、日々は軽さを取り戻すでしょう。',
  color: 'from-amber-200 to-yellow-300',
  icon: <Cloud className="w-8 h-8" />
},
{
  level: '末小吉',
  message: '良縁の芽が顔を出しています。清潔感と誠実さが、縁をやさしく惹き寄せるでしょう。',
  advice: '身だしなみを整え、相手を思うさりげない所作を心がけましょう。',
  blessing: '良縁の芽が育ち、関係はあたたかく結ばれるでしょう。',
  color: 'from-indigo-200 to-purple-300',
  icon: <Droplet className="w-8 h-8" />
},
{
  level: '末小吉',
  message: '健康は持ち直しの傾向です。ゆるやかな回復を信じ、今日を丁寧に過ごしましょう。',
  advice: '無理のないストレッチを日課に。体の声に耳を傾けて。',
  blessing: '回復の流れが強まり、穏やかな健やかさが戻るでしょう。',
  color: 'from-pink-200 to-rose-300',
  icon: <Umbrella className="w-8 h-8" />
},
{
  level: '末小吉',
  message: '新しい学びの芽が出ています。好奇心が扉を開きます。',
  advice: '入門書を一冊手に取り、最初の一歩を踏み出しましょう。',
  blessing: '学びの芽生えが視野を広げ、楽しさを連れてくるでしょう。',
  color: 'from-lime-200 to-green-300',
  icon: <Wind className="w-8 h-8" />
},
{
  level: '末小吉',
  message: '小さな金運の芽が出ています。習慣が未来の安心を形づくります。',
  advice: '無理のない少額貯蓄を続け、良い循環を育てましょう。',
  blessing: '金運の芽が根づき、穏やかな潤いをもたらすでしょう。',
  color: 'from-teal-200 to-cyan-300',
  icon: <Sun className="w-8 h-8" />
},
{
  level: '末小吉',
  message: '友情の芽がやさしく育っています。心の交流が温かい風を運びます。',
  advice: '近況報告を一言添えてみましょう。小さな橋が大きな信頼へ。',
  blessing: '友情は穏やかに深まり、日々に彩りを添えるでしょう。',
  color: 'from-blue-200 to-sky-300',
  icon: <Rainbow className="w-8 h-8" />
},
{
  level: '末小吉',
  message: '集中力が戻り、作業は整然と進みます。区切りがリズムを生みます。',
  advice: '作業時間を区切り、短い休憩を挟みましょう。効率は自然と上がります。',
  blessing: '集中力の回復が質を高め、成果をやさしく押し上げます。',
  color: 'from-orange-200 to-amber-300',
  icon: <Flag className="w-8 h-8" />
},
{
  level: '末小吉',
  message: '環境が少しずつ整い、心のざわめきが静まります。整った空間は運の良い循環を呼びます。',
  advice: '整理整頓を意識して、動線と視界を軽くしましょう。',
  blessing: '環境の改善が気持ちを支え、日々を朗らかにします。',
  color: 'from-emerald-200 to-teal-300',
  icon: <MapPin className="w-8 h-8" />
},

// —— 末吉 —— //
{
  level: '末吉',
  message: '大きな時機の到来を告げる、静かな前触れが訪れています。準備と観察を怠らなければ、良き波に乗れるでしょう。',
  advice: 'いまは土台づくりに注力し、状況の変化を丁寧に見守りましょう。',
  blessing: 'やがて訪れる好機の合図を捉え、軽やかに踏み出せるでしょう。',
  color: 'from-indigo-200 to-indigo-400',
  icon: <Navigation className="w-8 h-8" />
},
{
  level: '末吉',
  message: '計画の見通しが立ち、道程の輪郭がはっきりしてきます。情報は力、集めるほど正確さは増します。',
  advice: '情報を集約し、判断材料を増やしましょう。意思決定は揺るぎなくなります。',
  blessing: '準備が整い、次の段階へ滑らかに移行できるでしょう。',
  color: 'from-amber-200 to-amber-400',
  icon: <Compass className="w-8 h-8" />
},
{
  level: '末吉',
  message: 'いまは丁寧な種まきの時。地味に見えても、この時期の工夫はのちの豊かな収穫に直結します。',
  advice: '基礎練習や試作を重ね、確かな方法を見つけましょう。',
  blessing: '蒔いた種は時を経て芽吹き、頼もしい成果へと育つでしょう。',
  color: 'from-green-200 to-green-400',
  icon: <Map className="w-8 h-8" />
},
{
  level: '末吉',
  message: '霧が晴れるように、進むべき方向性が定まりつつあります。迷いは減り、選択は軽くなるでしょう。',
  advice: '目的と手段を切り分け、最短の道筋を描きましょう。',
  blessing: '方向性が確立し、一貫した行動が成果を導きます。',
  color: 'from-blue-200 to-blue-400',
  icon: <Search className="w-8 h-8" />
},
{
  level: '末吉',
  message: '耳を澄ませば、良い情報が集まりやすい流れです。記憶より記録、言葉より証跡が力になります。',
  advice: 'メモと記録を習慣化し、後から確かめられる形に残しましょう。',
  blessing: '情報運が上昇し、機を逃さない判断ができるでしょう。',
  color: 'from-slate-200 to-slate-400',
  icon: <Ship className="w-8 h-8" />
},
{
  level: '末吉',
  message: '小さな見直しで状況は好転します。不要を削ぎ、集中を研ぎ澄ませば、道は自然と開けます。',
  advice: 'やるべきことを絞り込み、優先度の低いものは手放しましょう。',
  blessing: '計画の見直しが効果を生み、歩みは軽くなるでしょう。',
  color: 'from-cyan-200 to-cyan-400',
  icon: <Plane className="w-8 h-8" />
},
{
  level: '末吉',
  message: '旅立ちの兆しあり。未知の景色があなたの感性を潤し、新しい発想を連れてくるでしょう。',
  advice: '下調べと安全確認を怠らず、安心の準備を整えましょう。',
  blessing: '小さな旅立ちが視野を広げ、運の流れを変えてくれます。',
  color: 'from-rose-200 to-rose-400',
  icon: <Clock className="w-8 h-8" />
},
{
  level: '末吉',
  message: 'さりげない助力の予感が漂います。素直に頼ることで、道は思いがけず滑らかに進むでしょう。',
  advice: '遠慮をほどいて、必要な支援を言葉にしましょう。',
  blessing: '誰かの力が温かく背中を押し、停滞は静かに解けていきます。',
  color: 'from-teal-200 to-teal-400',
  icon: <Calendar className="w-8 h-8" />
},
{
  level: '末吉',
  message: '潮目の変化が近づいています。執着を手放し、切り替えの瞬間を逃さないことが鍵になります。',
  advice: '変化の兆しを捉え、素早く舵を切りましょう。',
  blessing: '潮目の変化を味方につけ、穏やかに好転が始まるでしょう。',
  color: 'from-lime-200 to-lime-400',
  icon: <Anchor className="w-8 h-8" />
},
{
  level: '末吉',
  message: '鍛錬の好機です。地道な努力が筋肉のように力を宿し、確かな自信へと変わります。',
  advice: '続けやすいメニューで、日々の練習を淡々と積み重ねましょう。',
  blessing: '鍛錬の実りが手応えとなって戻り、歩みを強く支えるでしょう。',
  color: 'from-yellow-200 to-yellow-400',
  icon: <Globe className="w-8 h-8" />
},
{
  level: '凶',
  message: '常に周囲へ目を配り、細やかな警戒を怠らないことが身を守る鍵となります。慎重さが未来の安全へとつながり、思わぬ災いを遠ざけてくれるでしょう。',
  advice: '何事も先回りの準備と確認を徹底しましょう。小さな油断を一つずつ潰すことで、大きなリスクを未然に防ぐことができます。',
  blessing: '高い警戒心があなたを守り、安心をもたらす大切な力となるでしょう。',
  color: 'from-gray-400 to-slate-600',
  icon: <AlertTriangle className="w-8 h-8" />
},
{
  level: '凶',
  message: '困難な時期の中でも、新しい芽吹きのように再起の力が静かに育ち始めています。希望は小さくとも確かに息づき、やがて道を照らす光となるでしょう。',
  advice: '日々の中で小さな成功体験を積み重ねましょう。その実感が自信となり、再び歩み出す力へと育っていきます。',
  blessing: '再び立ち上がる力が宿り、未来を切り開く堅実な糧となるでしょう。',
  color: 'from-slate-500 to-gray-700',
  icon: <CloudLightning className="w-8 h-8" />
},
{
  level: '凶',
  message: '今は身の回りを整えるほど、心も軽やかになります。雑多なものを片づけることで視界が開け、新しい流れを呼び込む準備が整うでしょう。',
  advice: '不要な物事や古いしがらみを思い切って手放しましょう。空いた余白に、清らかな運気が流れ込みます。',
  blessing: '身辺の整頓が新しい好機を招くしっかりとした基盤となるでしょう。',
  color: 'from-stone-500 to-stone-700',
  icon: <Skull className="w-8 h-8" />
},
{
  level: '凶',
  message: '振り返って反省することが、次の改善と飛躍に直結します。苦い経験も見方を変えれば学びとなり、未来を照らす灯となるでしょう。',
  advice: '原因を冷静に分析し、改善策を一つだけでも実行しましょう。小さな変化が、やがて大きな結果を生みます。',
  blessing: '真摯な反省が確かな改善を呼び、運を切り開く推進力となるでしょう。',
  color: 'from-zinc-500 to-zinc-700',
  icon: <Octagon className="w-8 h-8" />
},
{
  level: '凶',
  message: '忍耐は今を乗り越える大きな力に変わります。焦りを抑え、静かに積み重ねることで、揺るぎない土台が築かれるでしょう。',
  advice: '短期的な目標を設定し、小さな達成を重ねていきましょう。歩みの確かさが、心の強さとなって戻ってきます。',
  blessing: '忍耐の力を手にし、やがて実り豊かな成果へとつながるでしょう。',
  color: 'from-neutral-500 to-neutral-700',
  icon: <Bug className="w-8 h-8" />
},
{
  level: '凶',
  message: 'いまは運の流れが不安定でも、転機は必ず訪れます。災いを受け止め、工夫と慎重さで福へと転ずる余地が残されています。',
  advice: 'いつも以上に安全第一で、段取りと確認を丁寧に。慌てず地に足をつければ、逆境は学びに姿を変えます。',
  blessing: '災いをきっかけに新たな知恵が芽生え、福へと転ずる道が拓けるでしょう。',
  color: 'from-orange-500 to-red-700',
  icon: <EyeOff className="w-8 h-8" />
},
{
  level: '凶',
  message: '厄を遠ざける意識を強く保つ時期です。無理を減らし、体と予定の負担を軽くするだけでも、流れは穏やかに整います。',
  advice: '体調と日程の無理を減らしましょう。休む勇気が巡りを整え、心身を守ってくれます。',
  blessing: '厄除けの意識が巡りを浄め、開運への道筋を照らすでしょう。',
  color: 'from-rose-500 to-red-700',
  icon: <Lock className="w-8 h-8" />
},
{
  level: '凶',
  message: 'いまは堅固な備えが吉と出ます。もしもの時を想定した準備が、心の余裕と行動の正確さを生み出してくれるでしょう。',
  advice: 'データのバックアップや保険の確認を怠らないでください。備えが揺るぎない安心を支えます。',
  blessing: '周到な備えが守りとなり、危機を小さく抑える力となるでしょう。',
  color: 'from-amber-500 to-orange-700',
  icon: <Ghost className="w-8 h-8" />
},
{
  level: '凶',
  message: '物事は感情に流されず、静かな冷静さで向き合うほどにうまく運びます。心を整えることが成功の鍵となるでしょう。',
  advice: '感情的になりそうな時こそ深呼吸を。落ち着いた判断が最善の道を選ばせてくれます。',
  blessing: '冷静沈着さがあなたを導き、難所を穏やかに越えさせてくれるでしょう。',
  color: 'from-indigo-500 to-purple-700',
  icon: <Shield className="w-8 h-8" />
},
{
  level: '凶',
  message: 'いま起きている出来事を、学びへと変える好機です。経験を蓄え、次に活かすほど、同じつまずきは小さくなります。',
  advice: '記録を丁寧に残し、振り返る習慣を持ちましょう。改善点が自然と浮かび上がってきます。',
  blessing: '学びが糧となり、次の挑戦で確かな力を発揮できるでしょう。',
  color: 'from-cyan-500 to-blue-700',
  icon: <Slash className="w-8 h-8" />
},

{
  level: '末凶',
  message: '小さな躓きや不注意から思わぬ障りが生まれやすい時期です。気を抜かず慎重に歩むことで、難は小さく収まるでしょう。',
  advice: '些細なことほど早めの連絡と確認を心がけましょう。先手の一報が、大きな行き違いを防ぎます。',
  blessing: '注意深さが幸運を呼び込み、小さな障りを難なく避けられるでしょう。',
  color: 'from-gray-300 to-slate-500',
  icon: <AlertCircle className="w-8 h-8" />
},
{
  level: '末凶',
  message: '慌ただしい流れに巻き込まれやすい時です。運転にたとえるなら、速度を落とし、丁寧に進む心が求められています。',
  advice: '時間に余裕を持ち、予定にゆとりを残しましょう。余白が安心と安全をもたらします。',
  blessing: '慎重な歩みが無事を守り、平穏へと導いてくれるでしょう。',
  color: 'from-slate-400 to-gray-600',
  icon: <CloudDrizzle className="w-8 h-8" />
},
{
  level: '末凶',
  message: '体調の管理が運気を左右する時期です。些細な不調の芽を早めに摘むことで、安定が戻ってきます。',
  advice: '睡眠と栄養のバランスを見直しましょう。休息の質が回復力を高めます。',
  blessing: '徹底した体調管理が心身を整え、穏やかな流れを呼び戻すでしょう。',
  color: 'from-stone-400 to-stone-600',
  icon: <Snowflake className="w-8 h-8" />
},
{
  level: '末凶',
  message: '計画の見直し期に入っています。優先順位を整理するほど、無駄が減り、道筋が明瞭になります。',
  advice: 'やるべきことを絞り込み、順番を付け直しましょう。集中が成果を生みます。',
  blessing: '計画の再編により、無理なく進む確かな道が見えてくるでしょう。',
  color: 'from-zinc-400 to-zinc-600',
  icon: <Gauge className="w-8 h-8" />
},
{
  level: '末凶',
  message: '気の緩みが散財を招きやすい時です。欲に流されず、必要なものを見極める眼が大切になります。',
  advice: '予算を可視化して、使途を丁寧に管理しましょう。数字の明快さが浪費を防ぎます。',
  blessing: '節度ある管理により、財の流れは落ち着き、安定を取り戻すでしょう。',
  color: 'from-neutral-400 to-neutral-600',
  icon: <MinusCircle className="w-8 h-8" />
},
{
  level: '末凶',
  message: '些細な言葉が争いの火種になりやすい時期です。柔らかな物言いが、摩擦を未然に防いでくれるでしょう。',
  advice: '言葉をできるだけ柔らかく、相手の立場を汲んで伝えましょう。和が運を整えます。',
  blessing: '争いを避ける賢さが、平穏と調和を呼び込みます。',
  color: 'from-blue-300 to-blue-500',
  icon: <Ban className="w-8 h-8" />
},
{
  level: '末凶',
  message: '予想外の遅延に備えておくと、心の波立ちが小さくなります。準備が安心を生み、柔らかく対応できます。',
  advice: '代替策や予備日を先に用意しておきましょう。余裕がリスクを吸収します。',
  blessing: '遅れへの備えが混乱を抑え、物事を穏やかに進めてくれるでしょう。',
  color: 'from-sky-300 to-sky-500',
  icon: <Hourglass className="w-8 h-8" />
},
{
  level: '末凶',
  message: '連絡の行き違いが起きやすい時です。確認を丁寧に重ねるほど、誤解は小さくなります。',
  advice: '返信は簡潔に、要点を明確にしましょう。読み手への配慮が円滑さを高めます。',
  blessing: 'きめ細やかな連絡が信頼を育み、滞りを減らしてくれるでしょう。',
  color: 'from-teal-300 to-teal-500',
  icon: <Bell className="w-8 h-8" />
},
{
  level: '末凶',
  message: '慣れた道でも油断は禁物。安全第一の気持ちを強く持てば、日常の危うさは自然と遠のいていきます。',
  advice: '危険箇所は意識して回避しましょう。慎重さが無事を守ります。',
  blessing: '安全最優先の姿勢が、静かな安心と平穏を連れてくるでしょう。',
  color: 'from-amber-300 to-amber-500',
  icon: <Wind className="w-8 h-8" />
},
{
  level: '小凶',
  message: 'わずかな不運や障りが訪れることがありますが、大事には至りません。落ち着いて受け流す心が、余計な波を静めてくれるでしょう。',
  advice: '無理は禁物。休養を優先し、体と心を丁寧に整えましょう。',
  blessing: '軽微な障りは通り過ぎ、安らぎを取り戻せるでしょう。',
  color: 'from-gray-300 to-slate-500',
  icon: <AlertTriangle className="w-8 h-8" />
},
{
  level: '小凶',
  message: '注意深さが磨かれる時期です。普段見落としていた点に気づきやすくなり、慎重さが未来を守ります。',
  advice: '確認作業を二重に行いましょう。手間を惜しまぬ姿勢が、確かな安心を生みます。',
  blessing: '注意深さが向上し、のちの幸運の芽を守り育てるでしょう。',
  color: 'from-slate-400 to-gray-600',
  icon: <CloudDrizzle className="w-8 h-8" />
},
{
  level: '小凶',
  message: '体調の波に耳を傾けるときです。ささいな疲れを見逃さず、無理を抑えるほどに、回復は早まります。',
  advice: '体を温かくして、意識的に休みましょう。やすらぎが整いの第一歩です。',
  blessing: '無理を避けた分だけ、健やかさが戻りやすくなるでしょう。',
  color: 'from-stone-400 to-stone-600',
  icon: <Frown className="w-8 h-8" />
},
{
  level: '小凶',
  message: '情報が錯綜しやすい時期です。うわさや早合点に振り回されず、確かな根拠をもつことが鍵になります。',
  advice: '真偽の確認を丁寧に行いましょう。一次情報の確認が判断を強くします。',
  blessing: '見極める眼が養われ、後々の選択を賢く導くでしょう。',
  color: 'from-zinc-400 to-zinc-600',
  icon: <Octagon className="w-8 h-8" />
},
{
  level: '小凶',
  message: '身近な人の支えを頼るほど、心は軽くなります。ひとりで抱え込まない勇気が、前進の力に変わるでしょう。',
  advice: '悩みを分かち合いましょう。頼ることもまた、強さの一つです。',
  blessing: '情報精査の助けも得られ、状況を穏やかに整えられるでしょう。',
  color: 'from-neutral-400 to-neutral-600',
  icon: <Bug className="w-8 h-8" />
},
{
  level: '小凶',
  message: '順調に見えても過信は禁物。謙虚に学び直す姿勢が、危うさを未然に防いでくれます。',
  advice: '基礎を確認し、足りないところは素直に学び直しましょう。',
  blessing: '身近な支えが得られ、確かな歩みへとつながります。',
  color: 'from-blue-300 to-blue-500',
  icon: <EyeOff className="w-8 h-8" />
},
{
  level: '小凶',
  message: '焦りは視界を狭め、判断を鈍らせます。歩みを少し緩め、丁寧に進めることで道は自然と開けていきます。',
  advice: 'ペースを落として、工程を一つずつ確かめましょう。落ち着きが質を高めます。',
  blessing: '過信を抑える働きが生まれ、物事が滑らかに整っていくでしょう。',
  color: 'from-amber-300 to-amber-500',
  icon: <Lock className="w-8 h-8" />
},
{
  level: '小凶',
  message: '節度を保つ心が、美しくあなたを守ります。甘い誘惑を少し控えるだけで、流れは静かに整います。',
  advice: '使う時間やお金、食や娯楽を少し控えめに。節制が気力を育てます。',
  blessing: '焦りを抑える効果が生まれ、意志の強さが育つでしょう。',
  color: 'from-rose-300 to-rose-500',
  icon: <Shield className="w-8 h-8" />
},
{
  level: '小凶',
  message: 'いまは足元を固める時です。基礎力を磨き直すほど、後の踏み出しは確かなものになります。',
  advice: '基礎練習と復習を丁寧に重ねましょう。小さな反復が大きな力に変わります。',
  blessing: '節制の美徳が根づき、ぶれない土台が築かれるでしょう。',
  color: 'from-teal-300 to-teal-500',
  icon: <MessageCircle className="w-8 h-8" />
},
{
  level: '小凶',
  message: '小さな不運は軽やかに受け流すのが賢明です。生活のリズムを整えるだけで、心の波は穏やかになります。',
  advice: '早寝早起きを意識して、体内時計を整えましょう。安定が土台を支えます。',
  blessing: '足元を固める力が備わり、次の機会に落ち着いて臨めるでしょう。',
  color: 'from-indigo-300 to-indigo-500',
  icon: <Slash className="w-8 h-8" />
},
{
  level: '大凶',
  message: '暗い時期は永遠に続くものではありません。最悪期はやがて過ぎ去り、少しずつ光が差し込む兆しが訪れるでしょう。忍耐をもって過ごせば必ず新しい流れがやってきます。',
  advice: '今は焦らず、静かに見守りながら体制を立て直しましょう。無理に動くよりも、足場を固めることで次の好機に備えることができます。',
  blessing: '最悪期を賢く乗り越える知恵が授けられ、未来への扉を再び開くことができるでしょう。',
  color: 'from-gray-700 to-black',
  icon: <Skull className="w-8 h-8" />
},
{
  level: '大凶',
  message: '初心へと立ち返る絶好の好機が訪れています。迷いや混乱の中でこそ、原点に戻ることで本当に大切なものを見出せるでしょう。',
  advice: 'まずは足元を見直し、基本に立ち返りましょう。原点に戻る姿勢が、これからの安定と再生の力となります。',
  blessing: '初心を取り戻すことで、再び新たな歩みを始められるでしょう。',
  color: 'from-slate-700 to-slate-900',
  icon: <AlertTriangle className="w-8 h-8" />
},
{
  level: '大凶',
  message: '世の流れが不安定な時期です。今は焦らず静かに見守ることが、最も賢明な選択となるでしょう。',
  advice: '大きな決断や行動は控え、先送りにしましょう。時を待つことで自然と状況は整います。',
  blessing: '静かに観察し慎重に歩むことで、不要な災いを避けられます。',
  color: 'from-stone-700 to-stone-900',
  icon: <CloudLightning className="w-8 h-8" />
},
{
  level: '大凶',
  message: '今は外からの影響を受けやすい時期です。堅固な守りを築き、自らを守ることが何より大切です。',
  advice: '契約や重要書類の取り扱いは慎重に進めましょう。一つ一つを丁寧に確認する姿勢が、災いを防ぎます。',
  blessing: 'しっかりとした備えにより、安泰がもたらされるでしょう。',
  color: 'from-zinc-700 to-zinc-900',
  icon: <Octagon className="w-8 h-8" />
},
{
  level: '大凶',
  message: '厄を払い、流れを変える時が訪れています。停滞は掃き清めることで、新たな風へと変わっていくでしょう。',
  advice: '掃除や整理整頓に力を入れましょう。環境を整えることで心の澱も晴れていきます。',
  blessing: '厄が落ち、新たな道が開かれていきます。',
  color: 'from-neutral-700 to-neutral-900',
  icon: <Ghost className="w-8 h-8" />
},
{
  level: '大凶',
  message: '深く自らを省みる時期にあります。内なる声に耳を傾け、不要なものを手放す勇気が求められています。',
  advice: '何をやめ、何を残すかを明確にしましょう。決断が未来を清らかに整えます。',
  blessing: '省察の中で新たな道が照らし出されます。',
  color: 'from-red-700 to-rose-900',
  icon: <Ban className="w-8 h-8" />
},
{
  level: '大凶',
  message: '一見厳しい時期のように見えますが、ここで築く小さな習慣がやがて再起の大きな礎となります。',
  advice: '大きなことを望まず、小さな習慣を一つ始めてみましょう。その積み重ねが未来を支える力となります。',
  blessing: '再び立ち上がるための礎がしっかり築かれます。',
  color: 'from-amber-700 to-orange-900',
  icon: <Slash className="w-8 h-8" />
},
{
  level: '大凶',
  message: '身の回りに潜む小さな危険が大きな障害となりやすい時期です。まずは安全を確保することを最優先にしてください。',
  advice: '危険な場所や不安定な状況には近づかないよう心掛けましょう。用心深さが身を守ります。',
  blessing: '安全が守られ、心の平安を取り戻せるでしょう。',
  color: 'from-indigo-700 to-purple-900',
  icon: <Bug className="w-8 h-8" />
},
{
  level: '大凶',
  message: '今は一人で抱え込まず、人の助けを頼ることが必要です。他者の知恵や力が大きな支えとなるでしょう。',
  advice: '信頼できる人に相談し、専門家の助言を受けるのも良い選択です。素直に頼ることで状況は和らぎます。',
  blessing: '人の助けが道を照らし、困難を越える力となります。',
  color: 'from-cyan-700 to-blue-900',
  icon: <EyeOff className="w-8 h-8" />
},
{
  level: '大凶',
  message: '暗闇の中にも信仰心の光があなたを支えています。心を落ち着け、祈りを捧げることで静かな強さを得られるでしょう。',
  advice: '慌てず心を鎮め、祈る時間を持ちましょう。その静寂の中で心が整い、次の一歩を踏み出せます。',
  blessing: '信仰心の光があなたを包み、揺るがぬ支えとなるでしょう。',
  color: 'from-emerald-700 to-green-900',
  icon: <Shield className="w-8 h-8" />
}
  ];

  const drawOmikuji = () => {
    if (isDrawing) return;
    
    setIsDrawing(true);
    setResult(null);
    setAnimation('animate-spin');
    
    // 重み付きランダムで結果を選択
    const picked = drawWeighted(omikujiResults);

    setTimeout(() => {
      setResult(picked);
      setIsDrawing(false);
      setAnimation('animate-bounce');
      setTimeout(() => setAnimation(''), 1000);
    }, 2000);
  };

  const shareResult = () => {
    if (!result) return;
    
    const text = `薬師堂デジタルおみくじの結果: ${result.level}\n${result.message}\n#薬師堂クエスト #デジタルおみくじ`;
    
    if (navigator.share) {
      navigator.share({
        title: '薬師堂デジタルおみくじ',
        text: text,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(text);
      alert('結果をクリップボードにコピーしました！');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 py-8">
      <div className="max-w-4xl mx-auto px-6">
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
            <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4 mr-2 text-yellow-300" />
              薬師如来のご加護
            </div>
            <h1 className="text-5xl font-bold text-white mb-2">デジタルおみくじ</h1>
            <p className="text-xl text-purple-200">薬師如来の智慧があなたを導きます</p>
          </div>
          <div className="w-24"></div>
        </div>

        {/* Omikuji Box */}
        <div className="relative">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 mb-8">
            {!result && !isDrawing && (
              <div className="text-center py-16">
                <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                  <Sparkles className="w-16 h-16 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-4">おみくじを引く</h2>
                <p className="text-purple-200 mb-8">心を静めて、薬師如来にお祈りしてからボタンを押してください</p>
                <button
                  onClick={drawOmikuji}
                  className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold text-lg text-white hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
                >
                  おみくじを引く
                </button>
              </div>
            )}

            {isDrawing && (
              <div className="text-center py-16">
                <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center animate-spin">
                  <Sparkles className="w-16 h-16 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-4">おみくじを引いています...</h2>
                <p className="text-purple-200">薬師如来が答えを授けています</p>
              </div>
            )}

            {result && (
              <div className={`text-center py-8 ${animation}`}>
                <div className={`w-32 h-32 mx-auto mb-8 bg-gradient-to-r ${result.color} rounded-full flex items-center justify-center shadow-2xl`}>
                  <div className="text-white">
                    {result.icon}
                  </div>
                </div>
                
                <div className="mb-8">
                  <h2 className="text-6xl font-bold text-white mb-4">{result.level}</h2>
                  <div className={`inline-block px-6 py-2 bg-gradient-to-r ${result.color} rounded-full text-white font-semibold mb-6`}>
                    {result.blessing}
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 mb-8 text-left">
                  <h3 className="text-xl font-bold text-white mb-3">お告げ</h3>
                  <p className="text-purple-100 text-lg leading-relaxed mb-4">{result.message}</p>
                  
                  <h3 className="text-xl font-bold text-white mb-3">今日のアドバイス</h3>
                  <p className="text-purple-100 leading-relaxed">{result.advice}</p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={drawOmikuji}
                    className="px-6 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full font-semibold text-white hover:bg-white/20 transition-all duration-200 flex items-center justify-center"
                  >
                    <RefreshCw className="w-5 h-5 mr-2" />
                    もう一度引く
                  </button>
                  <button
                    onClick={shareResult}
                    className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-semibold text-white hover:from-purple-700 hover:to-pink-700 transition-all duration-200 flex items-center justify-center"
                  >
                    <Share2 className="w-5 h-5 mr-2" />
                    結果をシェア
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Today's Stats */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            {omikujiResults.map((omikuji, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4 text-center">
                <div className={`w-8 h-8 mx-auto mb-2 bg-gradient-to-r ${omikuji.color} rounded-full flex items-center justify-center`}>
                  <div className="text-white text-xs">
                    {omikuji.icon}
                  </div>
                </div>
                <div className="text-white font-bold text-sm">{omikuji.level}</div>
                <div className="text-purple-200 text-xs">
                  {Math.floor(Math.random() * 50) + 10}人
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-12 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-4 text-center">おみくじの引き方</h3>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="w-12 h-12 mx-auto mb-3 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                1
              </div>
              <h4 className="font-semibold text-white mb-2">心を静める</h4>
              <p className="text-purple-200 text-sm">深呼吸をして、心を落ち着けましょう</p>
            </div>
            <div>
              <div className="w-12 h-12 mx-auto mb-3 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                2
              </div>
              <h4 className="font-semibold text-white mb-2">お祈りする</h4>
              <p className="text-purple-200 text-sm">薬師如来に感謝の気持ちを込めて</p>
            </div>
            <div>
              <div className="w-12 h-12 mx-auto mb-3 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                3
              </div>
              <h4 className="font-semibold text-white mb-2">ボタンを押す</h4>
              <p className="text-purple-200 text-sm">真心を込めておみくじを引きましょう</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DigitalOmikuji;