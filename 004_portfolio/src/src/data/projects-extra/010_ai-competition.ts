import type { Project, CareerItem } from '../projects';

// 社内AIコンペ（プロトタイプ部門）の出品作。DEMO DAY（2026-12-05）の発表後に公開する。
// 公開日時までは管理者にしか表示されず、このファイルと構成図も公開リポジトリに同期されない
// （sync_to_public.sh の EMBARGO_RULES）。
const project: Project = {
  slug: 'ai-sub-manager-poteko',
  number: '010',
  nameJa: 'AI副店長ポテこ（社内AIコンペ出品作）',
  nameEn: 'AI Sub-Manager "Poteko" (Internal AI Competition Entry)',
  descJa: '植物園の困りごとを解決する社内AIコンペの出品作。お店のカメ「ポテこ」がタブレットでお客様の植物の相談を聞き取り、お店の商品を提案して、スタッフに引き継ぐアプリ。設計・構築・テスト・プレゼンを担当。',
  descEn: 'Internal AI competition entry tackling a botanical garden\'s problems: the garden\'s tortoise "Poteko" listens to customers\' plant questions on a tablet, suggests the store\'s own products, and hands off to staff. I handled design, build, testing and the presentation.',
  longDescJa: [
    "植物園の困りごとをAIで解決する、社内AIコンペ（プロトタイプ部門）に出品した作品。",
    "【お店の困りごと】植物・カフェ・ドッグランを併設した植物園では、お客様からの「どの植物を買えばいい？」「葉が黄色くなった」といった相談に、スタッフが1組ずつ付きっきりで対応している（1件 約10分、想定）。",
    "【作ったもの】お店で実際に飼われているカメ「ポテこ」を「AI副店長」にしたタブレットのアプリ。お客様が話しかけると、ポテこが置き場所や症状を聞き取り、お店の商品から合う植物や資材を提案する。続きはスタッフが相談の記録を見て引き継ぐので、最初から聞き直さずに済む。植物の写真を送れば、調子も見てもらえる。",
    "【担当】システムの設計・構築・テストと、2026年12月5日のDEMO DAYでのプレゼンを担当。開発にはAIコーディングツール（Claude Code・Codex）を活用した。",
    "【会話】Amazon Bedrock（Claude Haiku 4.5）の返事を、API Gateway WebSocket経由のConverseStreamで1文ずつ受け取り、文ができた順に声にして読み上げる。全文を待つ方式（平均3.5〜3.9秒）から、1文ずつの方式で0.9〜1.2秒に短縮した（2026年9月、声がAmazon Pollyの時の実測）。声をOpenAI（gpt-4o-mini-tts、sage）に替えてからは、最初の声まで日本語で約3.4秒・英語で約2.0秒。",
    "【商品提案】提案するのは、お店の実データ（植物7株・育成資材4点）だけ。資材はtool useでDynamoDBを検索し、植物は店頭の一覧にある名前だけを写真カードで出す（一覧にない名前はコードではじく）ので、写真カードで勧める商品は必ずお店に実在する。",
    "【音声認識】植物名の聞き取りを比較し、日本語はOpenAI（WebRTC直結・一時トークン方式）、英語はAmazon Transcribeを使い分ける。1回の発話は最大30秒。",
    "【写真診断・スタッフ画面】お客様のスマホでQRコードを読んで植物の写真を送ると、Bedrock（Claude Sonnet 4.6）が診断する（1相談10枚まで）。結果は相談ログ（DynamoDB、90日で自動削除）に残り、スタッフはCognitoでログインして確認・対応できる。",
    "【回数制限】相談・写真診断・読み上げはIPごとに1分10回・1時間300回まで。音声認識の一時トークンはIPごとに1分10回、全体で1時間60回まで。",
    "【費用】1相談あたり約10〜20円、1日10相談で月約3,000〜6,000円（声がPollyの時の試算。OpenAIの声では1相談あたり数円増える）。常時起動のサーバーは使わないため、使わない日の費用は1日約0.003ドル（2026年11月の実績）。",
    "【構成】Lambda 11関数、CloudFormation 10スタックで管理。バックエンドの自動テストは116件。",
  ].join('\n\n'),
  longDescEn: [
    "An entry in an internal AI competition (prototype category) for solving a botanical garden's everyday problems with AI.",
    "[The problem] At a botanical garden with a plant shop, cafe and dog run, staff handle questions such as \"Which plant should I buy?\" or \"My leaves are turning yellow\" one customer at a time (about 10 minutes each, estimated).",
    "[What I built] A tablet app that turns \"Poteko\", a tortoise actually living at the garden, into an \"AI sub-manager\". Customers talk to Poteko, who asks about placement and symptoms and suggests suitable plants and supplies from the store's own products. Staff then pick up from the saved consultation record without asking everything again, and customers can send a plant photo to have its condition checked.",
    "[My role] System design, build and testing, plus the presentation at the DEMO DAY on December 5, 2026, using AI coding tools (Claude Code and Codex) throughout development.",
    "[Conversation] Amazon Bedrock (Claude Haiku 4.5) streams the reply one sentence at a time via ConverseStream over an API Gateway WebSocket, and each sentence is voiced as soon as it is ready. Compared with waiting for the full reply (3.5–3.9 s on average), this cut the time to Poteko's first word to 0.9–1.2 s (measured September 2026 with an Amazon Polly voice). After switching the voice to OpenAI (gpt-4o-mini-tts, voice \"sage\"), the first word comes in about 3.4 s in Japanese and 2.0 s in English.",
    "[Product suggestions] Only the store's real items are suggested: 7 plants and 4 care supplies. Supplies are searched in DynamoDB through tool use, and plants are shown as photo cards only if they are on the in-store list (any other name is rejected in code), so every product shown on a card actually exists in the store.",
    "[Speech recognition] After comparing how well each engine caught plant names, Japanese uses OpenAI (direct WebRTC with ephemeral tokens) and English uses Amazon Transcribe. Each utterance is capped at 30 seconds.",
    "[Photo diagnosis & staff view] Customers scan a QR code and send a plant photo from their own phone; Bedrock (Claude Sonnet 4.6) diagnoses it (up to 10 photos per consultation). Results go to the consultation log (DynamoDB, auto-deleted after 90 days), which staff review after signing in with Cognito.",
    "[Rate limits] Consultations, photo diagnosis and speech synthesis are limited to 10 per minute and 300 per hour per IP. Speech-recognition tokens are limited to 10 per minute per IP and 60 per hour overall.",
    "[Cost] About ¥10–20 per consultation, or about ¥3,000–6,000 per month at 10 consultations a day (estimated with the Polly voice; the OpenAI voice adds a few yen per consultation). With no always-on servers, an idle day costs about $0.003 (November 2026 actuals).",
    "[Stack] 11 Lambda functions managed in 10 CloudFormation stacks, with 116 automated backend tests.",
  ].join('\n\n'),
  pointsJa: [
    '返事を1文ずつWebSocketで送り、文ができた順に音声合成。最初の声までを平均3.5〜3.9秒→0.9〜1.2秒に短縮（声がPollyの時の実測。OpenAIの声では日本語約3.4秒）',
    'お店の実データ（植物7株・育成資材4点）だけを提案。資材はtool useでDynamoDBを検索し、植物は店頭の一覧と照合して一覧にない名前をはじく。写真カードには実在の商品しか出ない構造',
    '日本語の音声認識はAmazon TranscribeとOpenAIを同じ条件で比較し、植物名の聞き取りが安定したOpenAIを採用。APIキーはSSMに置き、ブラウザには一時トークンだけを渡す',
    'IPごとに1分10回・1時間300回の回数制限と、音声認識の全体上限（1時間60回）で外部AI APIの費用暴走を防止。1相談約10〜20円、使わない日は1日約0.003ドル',
  ],
  pointsEn: [
    'Streams replies sentence by sentence over WebSocket and synthesizes speech per sentence, cutting the time to Poteko\'s first word from 3.5–3.9 s to 0.9–1.2 s on average (measured with the Polly voice; about 3.4 s in Japanese with the OpenAI voice)',
    'Suggests only the store\'s real items (7 plants, 4 supplies): supplies via a DynamoDB search through tool use, plants checked against the in-store list with unknown names rejected, so product cards only ever show real items',
    'Compared Amazon Transcribe and OpenAI under identical conditions for Japanese speech recognition and adopted OpenAI for more reliable plant names; the API key stays in SSM and the browser only receives ephemeral tokens',
    'Per-IP limits of 10/min and 300/hour plus a global cap of 60 speech-recognition sessions per hour keep external AI API costs bounded: about ¥10–20 per consultation and about $0.003 on an idle day',
  ],
  architecture: '/images/010_architecture_51eb552f.png',
  architectureSvg: '/images/010_architecture_51eb552f.svg',
  tags: ['Bedrock', 'Voice AI', 'WebSocket', 'PWA'],
  services: [
    'Amazon Bedrock',
    'Lambda',
    'API Gateway（HTTP / WebSocket）',
    'DynamoDB',
    'Amazon Cognito',
    'Amazon Transcribe',
    'Amazon Polly',
    'CloudFront',
    'S3',
    'SSM Parameter Store',
    'CloudFormation',
    'OpenAI API（音声認識・音声合成）',
  ],
  emoji: '🐢',
  featured: true,
  monthlyCost: '~$5',
  publishAt: '2026-12-05T17:00:00+09:00',
};

export default project;

// 自己紹介ページの職務経歴（新しい順の先頭に入る）。公開日時はプロジェクトと同じ
export const careerJa: CareerItem = {
  period: '2026.08 — 2026.12',
  title: '社内AIコンペ プロトタイプ部門 出品（AI副店長ポテこ）',
  desc: [
    '社内AIコンペに出品。システムの設計・構築・テストとプレゼンを担当し、開発にはAIコーディングツール（Claude Code・Codex）を活用した。',
    '実店舗のカメをキャラクターにした植物相談アプリを、Amazon Bedrock・API Gateway WebSocket・DynamoDB・Cognito等のサーバーレス構成で構築。',
    '音声認識はAmazon TranscribeとOpenAIを比較検証して使い分け、1文ずつのストリーミング読み上げで応答の待ち時間を短縮。',
    'IPごとの回数制限と音声認識の全体上限で外部AI APIの費用を抑え、使わない日はほぼ0円で動く構成にした。',
    '2026年12月5日のDEMO DAYで、デモを交えて発表した。',
  ],
  tags: ['Amazon Bedrock', 'Lambda', 'API Gateway', 'DynamoDB', 'Cognito', 'OpenAI API', 'React'],
  link: { href: `/ja/projects/${project.slug}/`, label: '作品を見る →' },
  publishAt: project.publishAt,
};

export const careerEn: CareerItem = {
  period: '2026.08 — 2026.12',
  title: 'Internal AI Competition, Prototype Category (AI Sub-Manager "Poteko")',
  desc: [
    'Entered an internal AI competition and handled the system design, build, testing and the presentation, using AI coding tools (Claude Code and Codex) for development.',
    'Built a plant-care consultation app featuring a real in-store tortoise as its character, on a serverless stack of Amazon Bedrock, API Gateway WebSocket, DynamoDB and Cognito.',
    'Compared Amazon Transcribe and OpenAI for speech recognition and used each where it fit; sentence-by-sentence streaming speech cut the wait before replies.',
    'Per-IP rate limits and a global cap on speech-recognition sessions keep external AI API costs bounded, and the system costs almost nothing on idle days.',
    'Presented with a live demo at the DEMO DAY on December 5, 2026.',
  ],
  tags: ['Amazon Bedrock', 'Lambda', 'API Gateway', 'DynamoDB', 'Cognito', 'OpenAI API', 'React'],
  link: { href: `/en/projects/${project.slug}/`, label: 'View project →' },
  publishAt: project.publishAt,
};
