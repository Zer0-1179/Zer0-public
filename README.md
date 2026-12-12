# ~/Zer0/ — プロジェクト管理ルート

## フォルダ構成

```text
~/Zer0/
├── README.md                      # このファイル（公開リポジトリと共用）
├── sync_to_public.sh              # プライベート→公開リポジトリ同期スクリプト
├── shared-infra/                  # プロジェクト共用のCloudFormationテンプレート
│   ├── cfn-article-bucket.yaml    # 共用S3 zer0-dev-s3（スタックzer0-article-bucket、002・005の記事保存ほか）
│   ├── cfn-budget-daily.yaml      # 日次予算アラート（スタックzer0-budget-daily）
│   └── cfn-cloudtrail.yaml        # CloudTrail（スタックzer0-cloudtrail）
├── scripts/                       # プロジェクト横断のスクリプト（構成図の一括生成など。公開リポジトリには含めない）
├── 000_git-auto-sync/             # git自動同期の仕様書・ドキュメント
├── 001_x-poster_zer0-infra/       # AWSニュース自動投稿ボット（@Zer0_Infra）
├── 002_Zenn_Auto_Article_Bot/     # Zenn初級者向け技術記事自動生成ボット（毎月第1・第3木曜）
├── 003_x-poster_zer0-0326/        # AI活用術 X自動投稿ボット（@Zer0_0326）
├── 004_portfolio/                 # Astro SSR ポートフォリオサイト
├── 005_Zenn_Mid_Article_Bot/      # Zenn中級者向け技術記事自動生成ボット（毎月2回）
├── 006_Zer0_CryptoBot/            # 仮想通貨自動売買Bot（BTC/ETH/SOL・信用取引・30分毎ポジション管理）
├── 007_Zer0_TouringApp/           # 日帰りバイクツーリングコース提案PWA（touring.zer0-infra.com）
├── 008_Nyusatsu_Notify_Bot/       # 入札情報ウォッチ（清掃業向け入札情報通知サブスク、横浜市パイロット）
└── 009_CloudNote/                 # Notebook/Section/Page階層のノートアプリ（中止、ローカルUI試作のみ）
```

## 各プロジェクトの中の構成

フォルダ名はプロジェクトによって少し違うが、役割は共通。

```text
NNN_プロジェクト名/
├── lambda/ または src/      # Lambda関数などのコード（フロントエンドがあるものは frontend/・backend/）
├── infra/                   # CloudFormationテンプレート（cfn-*.yaml。SAMは使わない）
├── scripts/                 # デプロイ・運用スクリプト（deploy.sh など）
├── tests/                   # テスト
├── images/                  # 構成図（NNN_architecture.png・draw.io版・アニメーション版SVG）
├── docs-public/             # 公開用の README.md・CHANGELOG.md
└── docs/                    # 非公開の仕様書・調査記録（公開リポジトリには同期しない）
```


## 運用ルール

- アプリ・ツール・ボットを作るたびに、このディレクトリ直下に連番フォルダ（001〜999）を追加する
- 各フォルダの内部構成は、そのフォルダ内の README.md で管理する

## プロジェクト一覧

| フォルダ名                  | 内容                                                                                            | ステータス |
| --------------------------- | ----------------------------------------------------------------------------------------------- | ---------- |
| `000_git-auto-sync`         | プライベート→公開リポジトリのgit自動同期ドキュメント                                            | 運用中     |
| `001_x-poster_zer0-infra`   | AWSニュースをRSSで取得しBedrockで加工してX投稿（毎週月・木20時 @Zer0_Infra）                    | 稼働中     |
| `002_Zenn_Auto_Article_Bot` | 毎月第1・第3木曜21時（月2回）にAWS公式の新機能発表をもとに、Bedrockで初心者向けZenn記事（4,000文字程度）を自動生成・S3保存 | 稼働中     |
| `003_x-poster_zer0-0326`    | AI活用術ジャンルのXアカウントへ自動投稿（毎週月・木20時＋日曜10時 @Zer0_0326）                  | 一時停止中 |
| `004_portfolio`             | Astro SSR ポートフォリオサイト（CloudFront + Lambda + S3）                                      | 稼働中     |
| `005_Zenn_Mid_Article_Bot`  | 毎月1日・15日21時にAWS中級者向けZenn技術記事（短いハンズオン）を自動生成・S3保存                 | 一時停止中（2027-02再開） |
| `006_Zer0_CryptoBot`        | BTC/ETH/SOLをBinanceシグナル+bitbank信用取引で自動売買（4時間毎シグナル・30分毎ポジション管理） | 稼働中     |
| `007_Zer0_TouringApp`       | 日帰りバイクツーリングコース提案PWA（touring.zer0-infra.com）                                   | 稼働中     |
| `008_Nyusatsu_Notify_Bot`   | 横浜市の入札情報を収集しメール/LINEで自動通知するサブスクサービス（入札情報ウォッチ）           | 一時停止中（2026-11-18） |
| `009_CloudNote`             | Notebook/Section/Page階層・タグ・検索・自動保存のノートアプリ（設計とローカルUI試作のみ、AWS未実装） | 中止（2026-11-08） |
