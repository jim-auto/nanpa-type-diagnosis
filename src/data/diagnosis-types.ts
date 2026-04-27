import {
  type AbilityKey,
  type DiagnosisType,
  type LocalizedText,
} from "@/types/diagnosis";

export const ABILITY_LABELS: Record<AbilityKey, LocalizedText> = {
  mental: {
    ja: "メンタル",
    en: "Mental",
  },
  airReading: {
    ja: "空気読み",
    en: "Vibe Read",
  },
  opener: {
    ja: "声掛け力",
    en: "Opener",
  },
  talk: {
    ja: "トーク",
    en: "Talk",
  },
  strategy: {
    ja: "戦略性",
    en: "Strategy",
  },
  connection: {
    ja: "関係構築",
    en: "Connection",
  },
};

export const DIAGNOSIS_TYPES: DiagnosisType[] = [
  {
    id: "volume-roller",
    englishName: "Volume Roller",
    japaneseName: "爆ローラー型",
    oneLiner: {
      ja: "数を回して流れを引き寄せる、現場の回転王。",
      en: "The volume king who bends the night by sheer reps.",
    },
    summary: {
      ja: "迷う前に立つ、止まる前に次へ行く。場数と回転で期待値を積み上げる、超実戦派のローラータイプです。",
      en: "You stack expected value through tempo, repetition, and relentless action before hesitation can kill momentum.",
    },
    strengths: [
      {
        ja: "断られても立て直しが速い",
        en: "Recovers instantly from rejection",
      },
      {
        ja: "経験値の蓄積スピードが圧倒的",
        en: "Builds real-world reps at extreme speed",
      },
      {
        ja: "一晩の総試行数で勝ちを拾える",
        en: "Wins nights through sheer number of attempts",
      },
    ],
    weaknesses: [
      {
        ja: "雑に見えると精度が落ちやすい",
        en: "Can lose precision when pace gets sloppy",
      },
      {
        ja: "一人ひとりへの最適化が薄くなりがち",
        en: "May under-customize to each person",
      },
      {
        ja: "アポ導線の設計が後手に回りやすい",
        en: "Follow-up planning can lag behind",
      },
    ],
    typicalBehavior: {
      ja: "駅前に着いたらまず足を止めずに打席を作る。流れが悪くてもテンポを切らず、本数の中で当たりを引きにいく。",
      en: "You hit the street and start creating attempts immediately, trusting pace and repetition to pull a hit out of the night.",
    },
    improvementAdvice: {
      ja: "量の強さは残したまま、『誰に・何で入るか』の精度を毎回1つだけ高めると、爆発力がそのまま結果率に変わります。",
      en: "Keep your volume, but raise the entry precision by one notch each set so your raw firepower converts better.",
    },
    tags: [
      { ja: "鬼メンタル", en: "Iron Mental" },
      { ja: "回転重視", en: "Tempo First" },
      { ja: "場数特化", en: "Rep Heavy" },
      { ja: "即リカバリー", en: "Quick Reset" },
      { ja: "瞬発スタート", en: "Fast Starter" },
    ],
    abilities: {
      mental: 94,
      airReading: 58,
      opener: 90,
      talk: 54,
      strategy: 46,
      connection: 52,
    },
    palette: {
      primary: "#ff4747",
      secondary: "#f7c35c",
      glow: "rgba(255, 71, 71, 0.28)",
    },
  },
  {
    id: "face-sniper",
    englishName: "Face Sniper",
    japaneseName: "顔刺し型",
    oneLiner: {
      ja: "一目で刺さる相手だけを抜きにいく、美意識集中型。",
      en: "A visual sniper who locks onto only the faces that truly hit.",
    },
    summary: {
      ja: "好みの射程がハッキリしていて、刺さる相手には一気に熱量が乗るタイプ。選球眼の鋭さがそのまま行動に出ます。",
      en: "You move with a clear visual filter and explode with conviction when someone fits your exact taste.",
    },
    strengths: [
      {
        ja: "好みの基準が明確で迷いが少ない",
        en: "Clear standards make your choices decisive",
      },
      {
        ja: "刺さった瞬間の突破力が高い",
        en: "High burst power when someone truly hits",
      },
      {
        ja: "短時間で対象を絞れる",
        en: "Filters targets quickly and efficiently",
      },
    ],
    weaknesses: [
      {
        ja: "母数が減って機会損失が出やすい",
        en: "Narrow filtering can reduce opportunities",
      },
      {
        ja: "反応の良さより見た目を優先しがち",
        en: "May overvalue looks over actual response",
      },
      {
        ja: "外した時に波が大きくなりやすい",
        en: "Misses can swing your mood hard",
      },
    ],
    typicalBehavior: {
      ja: "人混みの中でも、まず顔の刺さりで世界が切り替わる。好み認定した瞬間だけ、歩幅も声色も一気に変わる。",
      en: "In a crowd, everything changes the second a face matches your taste—your pace, tone, and conviction all spike.",
    },
    improvementAdvice: {
      ja: "顔の刺さりに加えて『反応・雰囲気・導線』の3点も見ると、好みのまま勝率を落とさず戦えます。",
      en: "Add response, vibe, and logistics to your visual filter so your selectivity stays sharp without killing win rate.",
    },
    tags: [
      { ja: "一点集中", en: "Laser Focus" },
      { ja: "好み厳選", en: "Taste Driven" },
      { ja: "視覚勝負", en: "Visual Lock" },
      { ja: "刺さり待ち", en: "Hit Hunting" },
      { ja: "瞬間火力", en: "Burst Entry" },
    ],
    abilities: {
      mental: 62,
      airReading: 64,
      opener: 84,
      talk: 56,
      strategy: 60,
      connection: 45,
    },
    palette: {
      primary: "#ff6b8b",
      secondary: "#ffd6a0",
      glow: "rgba(255, 107, 139, 0.24)",
    },
  },
  {
    id: "muscle-sniper",
    englishName: "Muscle Sniper",
    japaneseName: "筋肉刺し型",
    oneLiner: {
      ja: "フィジカルの説得力で印象を持っていく、圧と安心感のハイブリッド。",
      en: "A physical-presence sniper who wins with body language and visible force.",
    },
    summary: {
      ja: "体格・姿勢・立ち方まで含めた『見せる強さ』が武器。視覚的な安心感と存在感で入口を作るタイプです。",
      en: "Your weapon is visible presence—physique, posture, and calm force create the opening before words do.",
    },
    strengths: [
      {
        ja: "第一印象で存在感を出しやすい",
        en: "Creates instant physical presence",
      },
      {
        ja: "堂々とした立ち振る舞いが武器になる",
        en: "Confident posture becomes a real asset",
      },
      {
        ja: "安心感と頼もしさを見せやすい",
        en: "Projects security and reliability well",
      },
    ],
    weaknesses: [
      {
        ja: "圧が強すぎると警戒を生みやすい",
        en: "Too much intensity can trigger caution",
      },
      {
        ja: "会話の細さが出ると失速しやすい",
        en: "Thin conversation can stall momentum",
      },
      {
        ja: "見た目頼みになると応用が利きにくい",
        en: "Overreliance on looks limits adaptability",
      },
    ],
    typicalBehavior: {
      ja: "声掛け前から姿勢・歩幅・距離感を整え、言葉より先に『この人は強そう』を伝えにいく。",
      en: "Even before speaking, you adjust stance, stride, and spacing to project strength and confidence.",
    },
    improvementAdvice: {
      ja: "存在感は十分あるので、最初の一言だけ柔らかくすると『圧』が『余裕』に変わって通しやすくなります。",
      en: "Your presence already lands; soften the first line and your intensity reads as composure instead of pressure.",
    },
    tags: [
      { ja: "フィジカル圧", en: "Physical Presence" },
      { ja: "姿勢強者", en: "Strong Posture" },
      { ja: "見せる安心感", en: "Safe Strength" },
      { ja: "体格武器", en: "Body Advantage" },
      { ja: "堂々ムーブ", en: "Confident Aura" },
    ],
    abilities: {
      mental: 78,
      airReading: 52,
      opener: 82,
      talk: 50,
      strategy: 48,
      connection: 60,
    },
    palette: {
      primary: "#ff8e3c",
      secondary: "#ffd37c",
      glow: "rgba(255, 142, 60, 0.24)",
    },
  },
  {
    id: "fashion-sniper",
    englishName: "Fashion Sniper",
    japaneseName: "服値刺し型",
    oneLiner: {
      ja: "世界観で魅せて入る、雰囲気完成度の高いスタイル型。",
      en: "A style sniper who wins through aesthetic alignment and vibe control.",
    },
    summary: {
      ja: "服装・香り・小物・清潔感まで含めたトータル演出が武器。『この人なんか良い』を空気ごと作りにいきます。",
      en: "You build attraction through total presentation—fit, grooming, scent, and a coherent visual world.",
    },
    strengths: [
      {
        ja: "第一印象の完成度が高い",
        en: "Delivers a polished first impression",
      },
      {
        ja: "雰囲気マッチで入りやすい",
        en: "Opens through aesthetic compatibility",
      },
      {
        ja: "SNSや次回導線とも相性が良い",
        en: "Translates well into follow-up and socials",
      },
    ],
    weaknesses: [
      {
        ja: "中身が薄いと見た目先行で失速する",
        en: "Can fade if substance doesn't back the look",
      },
      {
        ja: "トレンド依存でブレやすい",
        en: "May drift with trends too much",
      },
      {
        ja: "準備コストが高くなりがち",
        en: "Requires sustained prep and upkeep",
      },
    ],
    typicalBehavior: {
      ja: "入る前に相手との世界観の相性を見る。服・香り・距離感が噛み合う相手には、自然に空気を溶かしていく。",
      en: "You read aesthetic compatibility first, then let outfit, grooming, and pacing make the interaction feel natural.",
    },
    improvementAdvice: {
      ja: "雰囲気の完成度に、具体的な会話フックを1つ足すと『良さそう』が『会いたい』に変わります。",
      en: "Add one concrete conversational hook to your polished vibe and 'interesting' becomes 'I want to see you again.'",
    },
    tags: [
      { ja: "雰囲気勝ち", en: "Vibe Win" },
      { ja: "服値高め", en: "High Style Value" },
      { ja: "清潔感演出", en: "Polished Presentation" },
      { ja: "世界観一致", en: "Aesthetic Match" },
      { ja: "SNS導線強め", en: "Social Ready" },
    ],
    abilities: {
      mental: 70,
      airReading: 68,
      opener: 80,
      talk: 63,
      strategy: 66,
      connection: 59,
    },
    palette: {
      primary: "#d7a32b",
      secondary: "#fff0b5",
      glow: "rgba(215, 163, 43, 0.25)",
    },
  },
  {
    id: "machine-gun-talker",
    englishName: "Machine Gun Talker",
    japaneseName: "アスペマシンガントーク型",
    oneLiner: {
      ja: "沈黙を許さず喋りで押す、情報量ゴリ押し型。",
      en: "A relentless chatter type that overwhelms silence with sheer verbal output.",
    },
    summary: {
      ja: "間を埋める力が強く、勢いで主導権を取れるタイプ。ハマる相手には爆発力がある反面、空気読みをミスると一方通行にもなります。",
      en: "You control dead air through nonstop energy and can dominate momentum, but risk going one-way if you miss the vibe.",
    },
    strengths: [
      {
        ja: "沈黙を怖がらず場を回せる",
        en: "Can keep the interaction moving without freezing",
      },
      {
        ja: "勢いで主導権を握りやすい",
        en: "Grabs initiative through momentum",
      },
      {
        ja: "話題量が多く切り替えも速い",
        en: "Has a fast, high-volume topic engine",
      },
    ],
    weaknesses: [
      {
        ja: "相手の反応を置いていきやすい",
        en: "Can leave the other person behind",
      },
      {
        ja: "空気読み不足がそのまま事故になる",
        en: "Poor vibe reading can backfire hard",
      },
      {
        ja: "余白の無さが圧迫感になることがある",
        en: "Lack of pauses can feel intense",
      },
    ],
    typicalBehavior: {
      ja: "第一声が通ったら、連想ゲームのように話題を回し続ける。止まらないことで空気を支配しようとする。",
      en: "Once the opener lands, you chain topics rapidly and try to own the flow by never letting it stall.",
    },
    improvementAdvice: {
      ja: "喋る強さはそのままで、相手が返した一言を1回拾ってから次へ行くと、一方通行感が一気に減ります。",
      en: "Keep your energy, but bounce off one thing they say before moving on—this instantly cuts the one-way feel.",
    },
    tags: [
      { ja: "情報量多め", en: "High Output" },
      { ja: "無音拒否", en: "Silence Killer" },
      { ja: "主導権重視", en: "Flow Controller" },
      { ja: "勢い会話", en: "Momentum Talk" },
      { ja: "ノンストップ", en: "Nonstop" },
    ],
    abilities: {
      mental: 74,
      airReading: 36,
      opener: 72,
      talk: 88,
      strategy: 40,
      connection: 48,
    },
    palette: {
      primary: "#d946ef",
      secondary: "#fca5ff",
      glow: "rgba(217, 70, 239, 0.22)",
    },
  },
  {
    id: "sharp-talker",
    englishName: "Sharp Talker",
    japaneseName: "トーク刺し型",
    oneLiner: {
      ja: "一言の切れ味で空気を変える、言葉のスナイパー。",
      en: "A verbal sniper who flips the room with sharp, precise lines.",
    },
    summary: {
      ja: "相手の温度に合わせた返し、短く刺す言葉、笑いの作り方が強み。見た目や数ではなく、会話の質で勝ち切るタイプです。",
      en: "You win through precise lines, temperature control, and high-quality conversation rather than brute volume or visuals.",
    },
    strengths: [
      {
        ja: "短い言葉で空気を変えられる",
        en: "Can shift the energy with a short line",
      },
      {
        ja: "相手に合わせた返しが上手い",
        en: "Adapts responses to the other person well",
      },
      {
        ja: "会話の満足度が高く印象に残る",
        en: "Leaves strong impressions through conversation",
      },
    ],
    weaknesses: [
      {
        ja: "調子の波が出ると精度が落ちる",
        en: "Can lose edge when rhythm is off",
      },
      {
        ja: "素材不足だと無理に捻りがち",
        en: "May overforce cleverness with weak material",
      },
      {
        ja: "狙いすぎると自然さが消える",
        en: "Too much intent can make things unnatural",
      },
    ],
    typicalBehavior: {
      ja: "相手の返答を聞いた瞬間に、温度感に合う一言を返す。笑いとキレの両方で『この人うまい』を作る。",
      en: "You hear the response, map the temperature, and fire back with a line that feels both sharp and natural.",
    },
    improvementAdvice: {
      ja: "切れ味に加えて、素直な共感を1回混ぜると『上手い人』から『また会いたい人』へ進化します。",
      en: "Pair your precision with one honest moment of empathy and you become memorable in a deeper way.",
    },
    tags: [
      { ja: "切れ味重視", en: "Cutting Edge" },
      { ja: "笑い強者", en: "Humor Weapon" },
      { ja: "返し上手", en: "Quick Response" },
      { ja: "温度調整", en: "Tone Reader" },
      { ja: "言葉で刺す", en: "Verbal Hit" },
    ],
    abilities: {
      mental: 76,
      airReading: 84,
      opener: 78,
      talk: 92,
      strategy: 72,
      connection: 68,
    },
    palette: {
      primary: "#52d2ff",
      secondary: "#f5e7c6",
      glow: "rgba(82, 210, 255, 0.18)",
    },
  },
  {
    id: "calculated-closer",
    englishName: "Calculated Closer",
    japaneseName: "策士アポ型",
    oneLiner: {
      ja: "偶然を待たず、勝ち導線を設計して回収する策略家。",
      en: "A strategist who engineers the close instead of hoping it happens.",
    },
    summary: {
      ja: "場所、温度感、会話の順番、次の約束までを設計して取り切るタイプ。即興よりも再現性の高い勝ち筋を好みます。",
      en: "You think in sequence—location, pacing, escalation, and follow-up—preferring repeatable systems over raw improvisation.",
    },
    strengths: [
      {
        ja: "導線設計が上手く回収率が高い",
        en: "Excellent at designing routes to the close",
      },
      {
        ja: "無駄打ちを減らして効率よく戦える",
        en: "Cuts waste and fights efficiently",
      },
      {
        ja: "次回につながる形を作りやすい",
        en: "Builds strong paths into the next meeting",
      },
    ],
    weaknesses: [
      {
        ja: "予想外の展開に固まりやすい",
        en: "Unexpected turns can freeze your rhythm",
      },
      {
        ja: "打席数が減ると経験値が偏る",
        en: "Lower volume can limit experience variety",
      },
      {
        ja: "計算が見えるとスマートさを失う",
        en: "If the strategy shows too much, charm drops",
      },
    ],
    typicalBehavior: {
      ja: "入る前から、どこで会話を温めて、いつ連絡先を切り、次の口実をどう置くかまでイメージしている。",
      en: "Before you even enter, you've already mapped how to warm the vibe, exchange contact, and set the next reason to meet.",
    },
    improvementAdvice: {
      ja: "設計力は強いので、1回だけ予定外に乗る余白を作ると、計算が『余裕』として見えやすくなります。",
      en: "Your structure is strong; leave room for one unplanned moment so strategy feels like ease rather than calculation.",
    },
    tags: [
      { ja: "導線設計", en: "Route Planner" },
      { ja: "回収重視", en: "Close Focused" },
      { ja: "再現性高め", en: "Repeatable System" },
      { ja: "アポ強者", en: "Date Setter" },
      { ja: "効率志向", en: "Efficiency Minded" },
    ],
    abilities: {
      mental: 72,
      airReading: 78,
      opener: 70,
      talk: 74,
      strategy: 94,
      connection: 86,
    },
    palette: {
      primary: "#f59e0b",
      secondary: "#fef08a",
      glow: "rgba(245, 158, 11, 0.24)",
    },
  },
  {
    id: "connection-builder",
    englishName: "Connection Builder",
    japaneseName: "関係構築マスター型",
    oneLiner: {
      ja: "警戒を解いて信頼を作る、じわ伸び最強の安定型。",
      en: "A trust-first archetype that turns comfort into lasting momentum.",
    },
    summary: {
      ja: "即火力よりも、会話の安心感と継続性で勝つタイプ。会って数分で『この人なら大丈夫』を作るのが得意です。",
      en: "You win by making people feel safe, understood, and willing to continue rather than forcing instant intensity.",
    },
    strengths: [
      {
        ja: "警戒解除と安心感づくりが上手い",
        en: "Excellent at lowering guard and creating trust",
      },
      {
        ja: "継続率が高く関係が育ちやすい",
        en: "Builds durable momentum and follow-through",
      },
      {
        ja: "相手の温度に無理なく合わせられる",
        en: "Matches the other person's pace naturally",
      },
    ],
    weaknesses: [
      {
        ja: "展開が遅く、即日火力は出にくい",
        en: "Can lack same-day explosiveness",
      },
      {
        ja: "優しさが強すぎると友達化しやすい",
        en: "Too much softness can drift into friendship",
      },
      {
        ja: "強く踏み込む決断が遅れやすい",
        en: "May hesitate when it's time to push",
      },
    ],
    typicalBehavior: {
      ja: "まず相手の警戒ポイントを外し、会話のテンポと距離感を合わせる。派手さはなくても、気づけば一番深く残る。",
      en: "You remove friction first, sync pace and distance, and end up becoming the most deeply remembered type without flashy force.",
    },
    improvementAdvice: {
      ja: "信頼を作る力は十分あるので、好意を見せる一歩を少し早めると『いい人』のまま終わらずに進めます。",
      en: "Trust is already your strength; show intent a touch earlier so warmth doesn't stall in the safe zone.",
    },
    tags: [
      { ja: "安心感特化", en: "Safe Vibe" },
      { ja: "信頼構築", en: "Trust Builder" },
      { ja: "継続率高め", en: "High Follow-Up" },
      { ja: "温度合わせ", en: "Pace Matcher" },
      { ja: "じわ伸び型", en: "Slow Burn" },
    ],
    abilities: {
      mental: 80,
      airReading: 90,
      opener: 58,
      talk: 76,
      strategy: 82,
      connection: 96,
    },
    palette: {
      primary: "#14b8a6",
      secondary: "#f5e7c6",
      glow: "rgba(20, 184, 166, 0.2)",
    },
  },
];
