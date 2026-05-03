# Content Creation with Spec-Driven Development

教材・ドキュメント・ガイド等のコンテンツ制作を、仕様駆動（Spec-Driven）の品質管理フレームワークで一貫して管理する Claude Code スキル集。

[Kiro-style Spec-Driven Development](https://github.com/anthropics/kiro) の構造的な品質管理と、[curriculum-writer](https://github.com/yotaro0616/curriculum-writer) のコンテンツ制作ノウハウを統合している。

## クイックスタート

```bash
# 1. クローン
git clone <your-repo-url> my-content-project
cd my-content-project

# 2. 環境変数（画像生成を使う場合）
cp .env.example .env
# .env に GEMINI_API_KEY を設定

# 3. Claude Code でプロジェクトメモリを初期化
/kiro-steering

# 4. コンテンツ企画
/kiro-discovery "Docker 入門教材"

# 5. 仕様策定（対話的に WHO/WHY/WHAT → 構造設計 → タスク生成）
/kiro-spec-quick docker-intro

# 6. 執筆
/kiro-impl docker-intro
```

## ワークフロー

```
Phase 0（任意）     /kiro-steering          プロジェクトメモリ初期化
                    /kiro-steering-custom    カスタム規約作成
        ↓
Discovery           /kiro-discovery          企画分析 → brief.md + roadmap.md
        ↓
Phase 1（仕様策定）  /kiro-spec-init          仕様初期化
                    /kiro-spec-requirements   WHO/WHY/WHAT 対話的深掘り
                    /kiro-spec-design         MECE 構造設計 + 執筆ルール
                    /kiro-spec-tasks          執筆タスク生成
        ↓
Phase 2（執筆）      /kiro-impl               参照→方針合わせ→執筆→セルフチェック
        ↓
補助（任意）         /kiro-illustrate         Gemini Pro で概念図生成
                    /kiro-check-updates       参考資料の鮮度チェック
```

## 19 スキル

### 仕様策定

| スキル | 用途 |
|---|---|
| `/kiro-discovery` | コンテンツ企画・スコープ確定 |
| `/kiro-spec-init` | 仕様初期化 |
| `/kiro-spec-requirements` | コンテンツ要件（WHO/WHY/WHAT） |
| `/kiro-spec-design` | 構造設計（Chapter > Section MECE 分解）+ 執筆ルール |
| `/kiro-spec-tasks` | 執筆タスク生成（Write/Illustrate/Review） |
| `/kiro-spec-quick` | 高速仕様生成（4フェーズ一括） |
| `/kiro-spec-batch` | 複数コンテンツの一括仕様生成 |
| `/kiro-spec-status` | 進捗確認 |

### 検証

| スキル | 用途 |
|---|---|
| `/kiro-validate-gap` | 既存コンテンツとのギャップ分析 |
| `/kiro-validate-design` | 構造品質レビュー（GO/NO-GO） |
| `/kiro-validate-impl` | コンテンツ統合検証 |
| `/kiro-verify-completion` | 完了検証（偽完了防止） |

### 執筆

| スキル | 用途 |
|---|---|
| `/kiro-impl` | 執筆実行（自律/手動モード） |
| `/kiro-review` | コンテンツレビュー（14チェック） |
| `/kiro-debug` | コンテンツ問題調査 |

### コンテンツ固有

| スキル | 用途 |
|---|---|
| `/kiro-illustrate` | Gemini Pro で概念図生成、`{{image: name}}` 参照 |
| `/kiro-check-updates` | 参考資料との鮮度チェック |

### プロジェクト

| スキル | 用途 |
|---|---|
| `/kiro-steering` | プロジェクトメモリ初期化・同期 |
| `/kiro-steering-custom` | カスタム規約作成 |

## コンテンツ構造

2層構造（Chapter > Section）を採用。各 Section は3種類のいずれかに分類される。

| 種類 | 内容 |
|---|---|
| **概念** | 理論・仕組み・使い方を解説 |
| **ハンズオン** | 概念で学んだ機能を実践 |
| **混合** | 概念を学びながらすぐ手を動かす |

## 画像管理

- 画像生成: Gemini Pro（`/kiro-illustrate`）
- コンテンツ内参照: `{{image: event-loop-concept}}`
- 画像ファイル: `assets/diagrams/output/event-loop-concept.jpg`
- マニフェスト不要: フォルダ内のファイル名自体が一覧

## ファイル構成

```
.
├── CLAUDE.md                     # ワークフロー定義
├── .claude/skills/               # 19 スキル
│   ├── kiro-discovery/
│   ├── kiro-spec-*/
│   ├── kiro-validate-*/
│   ├── kiro-impl/
│   ├── kiro-review/
│   ├── kiro-debug/
│   ├── kiro-illustrate/
│   ├── kiro-check-updates/
│   ├── kiro-steering/
│   └── kiro-steering-custom/
└── .kiro/settings/templates/     # テンプレート
    ├── specs/                    # 仕様テンプレート
    ├── steering/                 # ステアリングテンプレート
    ├── steering-custom/          # カスタムステアリングテンプレート
    └── content/                  # コンテンツ出力テンプレート
```

## 前提

- [Claude Code](https://docs.anthropic.com/en/docs/claude-code) が利用可能であること
- 画像生成を使う場合: `GEMINI_API_KEY` 環境変数の設定

## ライセンス

MIT
