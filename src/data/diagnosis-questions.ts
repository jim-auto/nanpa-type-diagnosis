import { type DiagnosisQuestion } from "@/types/diagnosis";

export const DIAGNOSIS_QUESTIONS: DiagnosisQuestion[] = [
  {
    id: "arrival-priority",
    prompt: {
      ja: "街に着いて最初の10分、何を優先する？",
      en: "In your first 10 minutes on the street, what do you prioritize?",
    },
    options: [
      {
        id: "arrival-priority-a",
        text: {
          ja: "とにかくテンポよく打席を作って、流れを先に作る",
          en: "Create quick reps immediately and build momentum first",
        },
        scores: { "volume-roller": 3, "machine-gun-talker": 1 },
      },
      {
        id: "arrival-priority-b",
        text: {
          ja: "顔の刺さりだけを頼りに、好みの相手を待つ",
          en: "Wait until you see a face that truly hits your taste",
        },
        scores: { "face-sniper": 3, "fashion-sniper": 1 },
      },
      {
        id: "arrival-priority-c",
        text: {
          ja: "全身の雰囲気と相性を見て、世界観が合う相手を探す",
          en: "Look for overall vibe and aesthetic compatibility first",
        },
        scores: { "fashion-sniper": 3, "face-sniper": 1 },
      },
      {
        id: "arrival-priority-d",
        text: {
          ja: "人の流れと店導線を見て、勝ちやすい位置から入る",
          en: "Read foot traffic and logistics, then enter from the strongest lane",
        },
        scores: {
          "calculated-closer": 2,
          "connection-builder": 1,
          "sharp-talker": 1,
        },
      },
    ],
  },
  {
    id: "self-trust",
    prompt: {
      ja: "声を掛ける直前、自分のどこを一番信じる？",
      en: "Right before opening, what part of yourself do you trust most?",
    },
    options: [
      {
        id: "self-trust-a",
        text: {
          ja: "引かれても折れないメンタルとノリ",
          en: "My ability to keep going without breaking",
        },
        scores: {
          "volume-roller": 2,
          "muscle-sniper": 1,
          "connection-builder": 1,
        },
      },
      {
        id: "self-trust-b",
        text: {
          ja: "顔やフィジカルを含めた見え方の強さ",
          en: "The strength of my visual and physical presence",
        },
        scores: { "face-sniper": 2, "muscle-sniper": 2 },
      },
      {
        id: "self-trust-c",
        text: {
          ja: "服装・清潔感・全体の世界観の完成度",
          en: "My style, grooming, and overall aesthetic coherence",
        },
        scores: { "fashion-sniper": 3, "sharp-talker": 1 },
      },
      {
        id: "self-trust-d",
        text: {
          ja: "一言目の切れ味と、会話を作る頭の回転",
          en: "My sharp opener and conversational processing speed",
        },
        scores: {
          "sharp-talker": 2,
          "machine-gun-talker": 1,
          "calculated-closer": 1,
        },
      },
    ],
  },
  {
    id: "low-response",
    prompt: {
      ja: "相手の反応が薄かったとき、次の一手は？",
      en: "When the reaction is weak, what's your next move?",
    },
    options: [
      {
        id: "low-response-a",
        text: {
          ja: "そのまま切って次へ。テンポを止めない",
          en: "Cut fast and move on. Never break tempo",
        },
        scores: { "volume-roller": 3, "face-sniper": 1 },
      },
      {
        id: "low-response-b",
        text: {
          ja: "声量と熱量を上げて空気を無理やり動かす",
          en: "Turn up energy and force the momentum forward",
        },
        scores: {
          "machine-gun-talker": 2,
          "muscle-sniper": 1,
          "volume-roller": 1,
        },
      },
      {
        id: "low-response-c",
        text: {
          ja: "相手の温度に合わせて言い回しを変える",
          en: "Adjust your phrasing to match the other person's temperature",
        },
        scores: { "sharp-talker": 2, "connection-builder": 2 },
      },
      {
        id: "low-response-d",
        text: {
          ja: "一度引いて、場所やタイミングを変えて再接続する",
          en: "Reset once, then reconnect under better timing or positioning",
        },
        scores: {
          "calculated-closer": 2,
          "connection-builder": 1,
          "fashion-sniper": 1,
        },
      },
    ],
  },
  {
    id: "group-approach",
    prompt: {
      ja: "連れありの2人組に当たったら、どう入る？",
      en: "You approach a pair. How do you enter?",
    },
    options: [
      {
        id: "group-approach-a",
        text: {
          ja: "主導権を取って、勢いで2人とも巻き込む",
          en: "Take control immediately and pull both into your momentum",
        },
        scores: {
          "machine-gun-talker": 2,
          "volume-roller": 1,
          "muscle-sniper": 1,
        },
      },
      {
        id: "group-approach-b",
        text: {
          ja: "本命だけ素早く見極めて一点突破する",
          en: "Identify the real target fast and focus on one point",
        },
        scores: {
          "face-sniper": 2,
          "sharp-talker": 1,
          "fashion-sniper": 1,
        },
      },
      {
        id: "group-approach-c",
        text: {
          ja: "連れの空気も崩さず、全体を丸く回す",
          en: "Manage the whole vibe so neither person feels awkward",
        },
        scores: {
          "connection-builder": 2,
          "sharp-talker": 1,
          "calculated-closer": 1,
        },
      },
      {
        id: "group-approach-d",
        text: {
          ja: "配置・導線・分断タイミングまで考えて入る",
          en: "You think about positioning, flow, and split timing before entering",
        },
        scores: { "calculated-closer": 3, "connection-builder": 1 },
      },
    ],
  },
  {
    id: "preparation",
    prompt: {
      ja: "現場に出る前、いちばん時間を使う準備は？",
      en: "Before going out, what prep takes the most time for you?",
    },
    options: [
      {
        id: "preparation-a",
        text: {
          ja: "本数を打てるコンディションと体力調整",
          en: "Getting my energy and condition ready for volume",
        },
        scores: {
          "volume-roller": 2,
          "muscle-sniper": 1,
          "connection-builder": 1,
        },
      },
      {
        id: "preparation-b",
        text: {
          ja: "顔・髪・体の仕上がり確認",
          en: "Checking face, hair, and physical presentation",
        },
        scores: { "face-sniper": 2, "muscle-sniper": 2 },
      },
      {
        id: "preparation-c",
        text: {
          ja: "服装・香り・小物まで含めた統一感づくり",
          en: "Dialing in fit, scent, and accessory coherence",
        },
        scores: { "fashion-sniper": 3, "calculated-closer": 1 },
      },
      {
        id: "preparation-d",
        text: {
          ja: "会話ネタ、返し、導入のフック整理",
          en: "Preparing hooks, callbacks, and conversation fuel",
        },
        scores: {
          "sharp-talker": 2,
          "machine-gun-talker": 1,
          "calculated-closer": 1,
        },
      },
    ],
  },
  {
    id: "momentum",
    prompt: {
      ja: "会話が乗ってきた瞬間、どう畳みかける？",
      en: "Once the interaction starts flowing, how do you press?",
    },
    options: [
      {
        id: "momentum-a",
        text: {
          ja: "勢いのままテンポで押し切る",
          en: "Ride the energy and push through with tempo",
        },
        scores: { "volume-roller": 2, "machine-gun-talker": 2 },
      },
      {
        id: "momentum-b",
        text: {
          ja: "見た目や雰囲気で特別感をさらに上げる",
          en: "Amplify the special feeling through presence and presentation",
        },
        scores: {
          "face-sniper": 2,
          "fashion-sniper": 1,
          "muscle-sniper": 1,
        },
      },
      {
        id: "momentum-c",
        text: {
          ja: "短く笑わせて、一言で刺しにいく",
          en: "Land something short, funny, and sharp",
        },
        scores: { "sharp-talker": 3, "machine-gun-talker": 1 },
      },
      {
        id: "momentum-d",
        text: {
          ja: "次の展開まで自然にレールを敷く",
          en: "Lay a natural rail toward the next step",
        },
        scores: { "calculated-closer": 2, "connection-builder": 2 },
      },
    ],
  },
  {
    id: "contact-exchange",
    prompt: {
      ja: "連絡先交換の勝ち筋はどれに近い？",
      en: "Which contact-exchange style feels most like you?",
    },
    options: [
      {
        id: "contact-exchange-a",
        text: {
          ja: "その場の勢いで即決を取りにいく",
          en: "Push for the exchange right there on momentum",
        },
        scores: {
          "volume-roller": 2,
          "muscle-sniper": 1,
          "sharp-talker": 1,
        },
      },
      {
        id: "contact-exchange-b",
        text: {
          ja: "『気になったから』をストレートに通す",
          en: "Go direct: 'I was interested, so let's connect.'",
        },
        scores: {
          "face-sniper": 2,
          "fashion-sniper": 1,
          "sharp-talker": 1,
        },
      },
      {
        id: "contact-exchange-c",
        text: {
          ja: "会話の余韻を残して、次回の理由を作る",
          en: "Leave an afterglow and create a reason for next time",
        },
        scores: {
          "connection-builder": 2,
          "sharp-talker": 1,
          "fashion-sniper": 1,
        },
      },
      {
        id: "contact-exchange-d",
        text: {
          ja: "日時・場所・流れまで組んで逃がさない",
          en: "Lock the date, place, and flow before the moment escapes",
        },
        scores: { "calculated-closer": 3, "connection-builder": 1 },
      },
    ],
  },
  {
    id: "review-style",
    prompt: {
      ja: "現場後の振り返りで最初に見るのは？",
      en: "When you review the night, what do you check first?",
    },
    options: [
      {
        id: "review-style-a",
        text: {
          ja: "今日何本打てたか、どこで止まったか",
          en: "How many attempts I made and where I stalled",
        },
        scores: { "volume-roller": 3, "machine-gun-talker": 1 },
      },
      {
        id: "review-style-b",
        text: {
          ja: "刺さった見た目や雰囲気の傾向",
          en: "The visual or vibe patterns that actually responded",
        },
        scores: {
          "face-sniper": 2,
          "fashion-sniper": 1,
          "muscle-sniper": 1,
        },
      },
      {
        id: "review-style-c",
        text: {
          ja: "どの返しやボケが一番ウケたか",
          en: "Which lines and responses landed best",
        },
        scores: { "sharp-talker": 2, "machine-gun-talker": 2 },
      },
      {
        id: "review-style-d",
        text: {
          ja: "どこで温度を上げ下げしたか、導線は自然だったか",
          en: "Where the temperature rose or fell and how natural the route felt",
        },
        scores: { "calculated-closer": 2, "connection-builder": 2 },
      },
    ],
  },
  {
    id: "peak-strength",
    prompt: {
      ja: "自分の強さを最も感じる瞬間は？",
      en: "When do you feel your strength most clearly?",
    },
    options: [
      {
        id: "peak-strength-a",
        text: {
          ja: "連続で外しても足が止まらないとき",
          en: "When repeated misses still don't slow me down",
        },
        scores: { "volume-roller": 3, "muscle-sniper": 1 },
      },
      {
        id: "peak-strength-b",
        text: {
          ja: "第一印象で相手の目が止まった瞬間",
          en: "When the other person's eyes stop on the first impression",
        },
        scores: {
          "face-sniper": 2,
          "fashion-sniper": 1,
          "muscle-sniper": 1,
        },
      },
      {
        id: "peak-strength-c",
        text: {
          ja: "一言で空気をひっくり返せたとき",
          en: "When one line flips the whole mood",
        },
        scores: {
          "sharp-talker": 2,
          "machine-gun-talker": 1,
          "calculated-closer": 1,
        },
      },
      {
        id: "peak-strength-d",
        text: {
          ja: "数分で警戒がほどけ、素の表情が出たとき",
          en: "When trust lands and their natural expression comes out",
        },
        scores: { "connection-builder": 3, "fashion-sniper": 1 },
      },
    ],
  },
  {
    id: "hard-matchup",
    prompt: {
      ja: "苦手なタイプに当たったとき、どう対処する？",
      en: "How do you handle someone who's a tough matchup for you?",
    },
    options: [
      {
        id: "hard-matchup-a",
        text: {
          ja: "苦手でも回数で慣らして突破する",
          en: "Power through until repetition makes it normal",
        },
        scores: {
          "volume-roller": 2,
          "muscle-sniper": 1,
          "machine-gun-talker": 1,
        },
      },
      {
        id: "hard-matchup-b",
        text: {
          ja: "自分の土俵じゃないと判断して即切り替える",
          en: "If it's not my lane, I cut fast and reallocate",
        },
        scores: {
          "face-sniper": 2,
          "calculated-closer": 1,
          "fashion-sniper": 1,
        },
      },
      {
        id: "hard-matchup-c",
        text: {
          ja: "反応の良いポイントを探して話題を微修正する",
          en: "Probe for what's landing and subtly tune the topics",
        },
        scores: {
          "sharp-talker": 2,
          "connection-builder": 1,
          "machine-gun-talker": 1,
        },
      },
      {
        id: "hard-matchup-d",
        text: {
          ja: "相手の目的と警戒ポイントを先に読む",
          en: "Read their objective and caution points before acting",
        },
        scores: { "calculated-closer": 2, "connection-builder": 2 },
      },
    ],
  },
  {
    id: "different-feel",
    prompt: {
      ja: "相手に『この人は違う』と思わせる決め手は？",
      en: "What makes someone think, 'This person feels different'?",
    },
    options: [
      {
        id: "different-feel-a",
        text: {
          ja: "圧倒的な打席数から出る余裕",
          en: "The calm that comes from absurdly high reps",
        },
        scores: {
          "volume-roller": 2,
          "muscle-sniper": 1,
          "calculated-closer": 1,
        },
      },
      {
        id: "different-feel-b",
        text: {
          ja: "顔・体・清潔感の総合的な視覚インパクト",
          en: "Total visual impact—face, body, and polish",
        },
        scores: {
          "face-sniper": 2,
          "muscle-sniper": 1,
          "fashion-sniper": 1,
        },
      },
      {
        id: "different-feel-c",
        text: {
          ja: "言葉の温度と切れ味のバランス",
          en: "The balance between warmth and verbal sharpness",
        },
        scores: {
          "sharp-talker": 2,
          "machine-gun-talker": 1,
          "fashion-sniper": 1,
        },
      },
      {
        id: "different-feel-d",
        text: {
          ja: "距離の詰め方が自然で、安心して話せること",
          en: "Natural pacing that makes the other person feel safe",
        },
        scores: { "connection-builder": 2, "calculated-closer": 2 },
      },
    ],
  },
  {
    id: "ideal-win",
    prompt: {
      ja: "理想の勝ちパターンに一番近いのは？",
      en: "Which win pattern feels most ideal to you?",
    },
    options: [
      {
        id: "ideal-win-a",
        text: {
          ja: "何人外しても、最後に大当たりを引く流れ",
          en: "Miss repeatedly, then land one huge hit at the end",
        },
        scores: { "volume-roller": 3, "face-sniper": 1 },
      },
      {
        id: "ideal-win-b",
        text: {
          ja: "一目で刺さる相手に一点集中で抜く",
          en: "Find the exact right look and tunnel into it",
        },
        scores: {
          "face-sniper": 2,
          "fashion-sniper": 1,
          "muscle-sniper": 1,
        },
      },
      {
        id: "ideal-win-c",
        text: {
          ja: "会話の主導権を握って一気に落とす",
          en: "Take over the conversation and close hard through words",
        },
        scores: {
          "sharp-talker": 2,
          "machine-gun-talker": 1,
          "calculated-closer": 1,
        },
      },
      {
        id: "ideal-win-d",
        text: {
          ja: "その場から次の約束まで滑らかにつなぐ",
          en: "Flow smoothly from the moment into the next plan",
        },
        scores: { "connection-builder": 2, "calculated-closer": 2 },
      },
    ],
  },
];
