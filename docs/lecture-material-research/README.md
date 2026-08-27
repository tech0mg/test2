# 講義資料の設計に関する調査レポート

世の中の講義資料・教材設計の理論と実務慣行を横断的に調べ、
**(1) 文章構成 (2) 資料構成 (3) 言葉の選び方** の3観点で整理したもの。
末尾の「スキル化の設計」で、これを実行可能なスキルに落とす方針をまとめている。

調査日: 2026-08-27 / 調査手段: Web検索による文献・実務ガイドの横断調査

---

## 0. 調査対象の全体像

読み込んだ資料は大きく5系統に分かれる。系統ごとに「何に強いか」が違うので、
そのまま混ぜず、役割を分けて使うのが正しい。

| 系統 | 代表的な出典 | 強い領域 | 弱点 |
|---|---|---|---|
| 認知心理学・学習科学 | Mayer (CTML), Sweller (認知負荷理論), Paivio (二重符号化), Fiorella & Mayer | 「なぜそう作ると学べるのか」の根拠 | 具体的な版面・文言までは降りてこない |
| インストラクショナルデザイン (ID) | Gagné 9教授事象, Keller ARCS, Merrill 第一原理, ADDIE, Bloom改訂版, Knowles アンドラゴジー | 資料全体の構成順序・学習目標の立て方 | 認知負荷・視覚設計の粒度は薄い |
| 技術プレゼン研究 | Michael Alley の Assertion-Evidence (Penn State) | 1スライドの構造・見出しの文法・書体サイズ | 講義全体の設計は扱わない |
| 実務の資料作法 | コンサル流「タイトル/メッセージ/ボディ/注釈/出所」, PREP法・SDS法 | 日本語の実務文書としての型 | 学習効果の実証は弱く、商業記事が多い |
| 日本語の言語規範 | やさしい日本語ガイドライン, Federal Plain Language Guidelines, 教材の文体規範, UDフォント | 語彙・一文長・文体・可読性の具体的数値 | 教育効果より「読みやすさ」に寄る |

重要なのは、**5系統が独立ではなく、同じ結論に別方向から到達している**点。
たとえば「1スライド1メッセージ」は、実務作法では見栄えの規則だが、
認知負荷理論では外在的負荷の削減、Assertion-Evidence 研究では実験で
理解度向上と主観的負荷低下が確認された処方として現れる。
一致している項目ほど、スキルの中では強い規則として書いてよい。

---

## 1. 資料構成 — 「どんな順序で、どの単位で並べるか」

### 1.1 全体設計は「目標 → 評価 → 内容」の順で決める (逆向き設計)

ID の共通前提として、資料を書き始める前に**測れる学習目標**を決める。
Bloom 改訂版タクソノミー (Remember / Understand / Apply / Analyze / Evaluate / Create) の
動詞を使い、「理解する」「知る」のような観測不能な語を避け、
「列挙する」「分類する」「設計する」など観測可能な動詞に置き換える。
目標は「行動 + 条件 + 基準」の形にすると評価とつながる。

- 悪い例: 「認証の仕組みを理解する」
- 良い例: 「与えられたAPI設計に対し、認証方式を1つ選び、選定理由を3点挙げて説明できる」

**含意**: 講義資料の冒頭には必ず「この回が終わったとき、何ができるようになるか」を置く。
これは装飾ではなく、以降のスライドの取捨選択基準そのものになる。

### 1.2 講義1回分の骨格 — Gagné の9教授事象

Gagné の9教授事象は、日本の企業研修・大学FDの双方で最も広く使われている
「1コマの並べ方」の型で、導入 / 情報提示 / 学習活動 / まとめ の4段に整理される。

| 段 | 事象 | 資料上での現れ方 |
|---|---|---|
| 導入 | 1. 注意を獲得する | 冒頭の問い・意外な事実・失敗事例 |
| 導入 | 2. 目標を知らせる | 「今日できるようになること」スライド |
| 導入 | 3. 前提知識を思い出させる | 前回の要点1枚、既知の概念との接続 |
| 情報提示 | 4. 新しい内容を提示する | 本体の解説スライド群 |
| 情報提示 | 5. 学習の指針を与える | 型・手順・アナロジー・注意点 |
| 学習活動 | 6. 練習の機会をつくる | 演習・ミニ課題・手を動かすパート |
| 学習活動 | 7. フィードバックを与える | 解答例・よくある誤り |
| まとめ | 8. 成果を評価する | 確認テスト・自己チェック |
| まとめ | 9. 保持と転移を高める | 現場適用の宿題、次回への接続 |

この型の価値は、**「4だけの資料」になっているスライドを検出できる**こと。
世の中の講義資料の失敗のほとんどは、1・3・6・7・9が抜けて4だけが100枚続く形をしている。

### 1.3 導入で「先に全体像」を渡す — 先行オーガナイザー

Ausubel の先行オーガナイザーは、本題に入る前に、これから学ぶ内容を
既有知識に接続する枠組みを提示する手法。学習者が全体像を先に持っていると
新情報の取り込みが容易になる。説明型 (前提知識が薄いとき) と比較型
(関連知識があるとき) の2種類がある。

Mayer の**事前訓練 (pre-training) 原理**も同じ方向を指す。
複雑な仕組みの説明に入る前に、登場する部品の名前と性質だけを先に渡しておくと、
本編での処理負荷が下がる。

**含意**: 「今日の地図」スライド (全体構造の図) と「今日の用語」スライド
(この講義で使う3〜5語の定義) を導入に置く。本編の途中で用語定義を挟むのは、
分割注意を起こすので避ける。

### 1.4 セグメント化 — 「15分説」の扱いに注意

よく引かれる「学生の集中は10〜15分で切れる」という主張は、
Wilson & Korn (2007) や Bradbury (2016) のレビューで
**一次データによる裏づけが乏しい**と結論されている。
注意の途切れは30秒・4〜5分・7〜9分など、もっと頻繁かつ不規則に起きる。

一方で、Mayer の**セグメント化原理** (学習者のペースで区切って提示する)
と、能動的活動を挟むと注意が「その区間中も、その直後も」回復するという
知見は支持されている。

**含意**: 「15分で必ず区切る」という機械的な規則ではなく、
**意味のまとまりごとに区切り、区切り目に必ず学習者が手を動かす場を置く**
と書くのが誠実。スキル内では、根拠の弱い数値をそのまま規則にしない。

### 1.5 章・節の単位 — 教材設計マニュアル型

鈴木克明『教材設計マニュアル』では、1章を
**学習目標・背景・キーワード・事例・まとめ・練習問題・フィードバック**の
7要素で構成する例が示される。職業訓練系の教材作成手引きでも、
構成案は「見出し・学習要素・頁数・時間数・図表・内容」で管理される。

これは 1.2 の9教授事象を、読み物としての章に写像したものと理解できる。

### 1.6 スライド1枚の構造 — Assertion-Evidence とコンサル型の一致

**Assertion-Evidence (Michael Alley, Penn State)**:
1枚のスライドは「主張を述べた文の見出し」+「それを支える視覚的証拠」で構成する。
箇条書きの羅列を本体にしない。

- 見出しは**完全な文**で、スライドの主メッセージを述べる
- 見出しは**8〜14語 / 2行以内**、28ポイント
- 本文 18〜24ポイント、出典表記 12〜14ポイント (太字にしない)
- 太字のサンセリフ体 (例: Calibri)。全大文字・斜体・下線は避ける
- 見出しの下に最低 0.5 インチの余白

実証面では、Garner & Alley (2013) がトピック見出し+箇条書き版と
文見出し+視覚版を同一ナレーションで比較し、後者で理解が良く誤概念が少ないことを報告。
工学系学生110名の記述回答でも、Assertion-Evidence 群で理解が優れ、
誤概念が少なく、**主観的認知負荷が低い**という結果が出ている。

**日本の実務 (コンサル型)** はほぼ同型に到達している:
タイトル / メッセージ (1枚で最も伝えたいこと) / ボディ (根拠となる図表) /
注釈 / 出所 の階層で、キーメッセージ・ボディ・脚注の3層に役割を分担させる。
「1スライド1メッセージ」を徹底すると主張が明確になり、資料全体の筋が通る。

**一致点をスキルの規則にする**:
- 見出しは名詞句のラベル (「売上の推移」) ではなく、**言い切りの文** (「売上は3年連続で減っている」) にする
- 本体は箇条書きではなく図・グラフ・図解を第一候補にする
- 1枚1メッセージ。2つ言いたくなったら2枚に割る

### 1.7 投影用スライドと配布資料は分ける

ここが最も見落とされる論点。Mayer の**冗長性原理**は、
話す内容と同じ文をスライドにも出すと二重処理になり学習を妨げると述べる
(スライド読み上げが逆効果、というのはこの帰結)。
しかし実務では「資料単体で後から読めること」も要求される。

この2つは同じ1ファイルでは両立しない。解決策は分離:
- **投影用**: 主張文の見出し + 視覚的証拠。文章は最小限
- **読む資料**: スピーカーノート・補足ページ・配布ハンドアウトに文章を持たせる

さらに、**ガイドノート (穴埋めハンドアウト)** は、講義中に学習者が能動的に反応することを
強制し、ノートの正確さと保持を高めることが複数研究で報告されている
(事後・遅延事後テストの双方で対照群を上回る)。
多言語学習者・処理速度に困難のある学習者では認知負荷の軽減にも効く。

---

## 2. 文章構成 — 「1つの説明をどう並べるか」

### 2.1 マクロ: 結論先出しの2型 (PREP / SDS)

- **PREP法**: Point (結論) → Reason (理由) → Example (具体例) → Point (結論)。
  主張を通したいとき、論理的に説明したいときに有効。
- **SDS法**: Summary (要点) → Details (詳細) → Summary (要点)。
  素早く情報を伝え、理解を促したいときに有効。詳細部分に重心がある。

講義資料では、**概念の説明は SDS、判断や設計指針の説明は PREP** が噛み合う。
「なぜこの技術を選ぶか」は PREP、「この技術は何か」は SDS。

### 2.2 ミクロ: 説明1単位の順序

学習科学側の知見を並べると、1つの概念を説明する順序はおおむね次に収束する。

1. **問い / 困りごと** (注意獲得・関連性。ARCS の A と R)
2. **結論となる一文** (Assertion。主張を先に置く)
3. **具体例** (概念性効果・二重符号化。抽象語より具体語のほうが想起されやすい)
4. **抽象化・一般化** (アナロジー研究の「具体例から一般原理を抽出する」段)
5. **反例・境界条件** (誤概念の予防。どこまで成り立つか)
6. **やってみる** (生成的学習・検索練習)

Merrill の第一原理も同型: 問題中心 → 既有知識の活性化 → 実演 → 応用 → 統合。
Merrill は動機づけを独立の原理として置かず、**動機づけは学習の結果であって原因ではない**
という立場を取る (派手な演出で気を引くことへの警告として読むとよい)。

### 2.3 例は「1つの完成例」より「複数の対比」

ワークトエグザンプル効果 (解答例から手順を学ぶ) は初学者に有効。
一方、インターリービング (異なる概念の例を混ぜて練習する) は、
1概念ずつまとめて練習するより学習を促進する。
検索練習と組み合わせた実験では、インターリーブ条件がブロック条件を有意に上回った。

**含意**: 資料内の演習は、章ごとに同型問題を並べる (ブロック) だけで終わらせず、
章をまたいだ混合演習を後半に置く。復習は分散させる (間隔効果)。

### 2.4 削る基準 — 一貫性原理と魅力的細部

Mayer の**一貫性原理**は、本筋に不要な素材を除くこと。
Harp & Mayer (1997) の**魅力的細部 (seductive details)** は、
面白いが無関係な情報を足すと、興味は上がるが再生・転移が下がる現象。
メタ分析では小〜中程度の負の効果量。理由は、注意の逸脱・
モデル構築の分断・不適切な既有知識の活性化の3経路とされる。

**含意**: 「つかみのために入れた無関係な小ネタ」は、
本筋のスキーマに接続できないなら削る。つかみは**本筋に接続する問い**で作る。

---

## 3. 言葉の選び方 — 「どんな性質のことばが適切か」

### 3.1 一文の長さ

| 基準 | 目安 | 出典系統 |
|---|---|---|
| やさしい日本語 | 1文 24字程度、30字を超えない | 自治体ガイドライン |
| 一般の読みやすい日本語 | 1文 40〜60字程度 | 実務ライティング |
| 英語 plain language | 平均20語未満。25語を超えると理解が急落 | Federal Plain Language Guidelines |

**一文一義**が共通原則。「〜ので、〜」で節をつなぐのを避け、文を割る。

講義資料では対象者で切り替える: 初学者・非日本語母語話者・受講者の背景が広い場合は
やさしい日本語寄り (30字以内)、専門家向けは 40〜60字を上限に。

### 3.2 語彙の性質 — 5つの軸

1. **具体性 (concreteness / imageability)**
   感覚で経験できる語 (「鍵」「配線」) は、抽象語 (「整合性」「最適化」) より
   再生されやすい。二重符号化理論では、具体語は言語コードと心像コードの
   両方で符号化されるため。文脈利用可能性理論では、具体語のほうが
   意味ネットワークにアクセスしやすいためと説明される。
   → **抽象語を使うときは、直後に必ず具体物・具体場面を添える。**

2. **既知性 (familiarity)**
   plain language の「馴染みのある語を選ぶ」。日常語に置き換えられる漢語・
   外来語は置き換える。やさしい日本語は特に外来語に注意を促す
   (原語と意味・発音がずれるものが多いため)。

3. **動詞性 (verb vs 名詞化)**
   plain language は「動詞を名詞に変えるな」を明示する。
   日本語では「〜化」「〜性」「〜の実施」といったサ変名詞・接尾辞への圧縮が
   同じ問題を起こす。「導入の実施を検討する」→「導入するか決める」。
   → **述語を動詞に戻すと、主語 (誰が) が復活し、責任と動作が明確になる。**

4. **態 (能動 / 受動)**
   能動態を既定にする。誰が何をするかが明確になり、曖昧さが減る。
   日本語では受動より、主語の省略による曖昧化のほうが起きやすい点に注意。

5. **限定性 (ヘッジの量)**
   学術的な慎重さから来る「〜と考えられる」「〜の場合がある」の多用は、
   講義資料では「結局どうなのか」を消す。
   → **主張文 (見出し) は言い切る。留保は本文側に、条件付きで1回だけ書く。**

### 3.3 専門用語の扱い

- **先に名前と性質だけ渡す** (Mayer 事前訓練原理)。本編で初出定義を挟まない
- 初出時は「日本語訳 (原語) + 1行定義 + 1つの具体例」をセットにする
- 同義語を混ぜない (「ユーザー / 利用者 / お客様」を1資料内で揺らさない)
- 1回の講義で新規に導入する用語は絞る。ワーキングメモリの容量制限が制約になる

### 3.4 文体 (敬体 / 常体)

- 敬体 (です・ます) は柔らかく、語りかけになる。初学者・受講者向けに主流
- 常体 (だ・である) は情報密度を上げやすく断定的。上級者向け参考書に多数派
- 教材では、本文・設問・解説・コラムなど**役割ごとに文体を先に決めて固定**する。
  決めずに書くとページごとに語り口がぶれる

Mayer の**個人化原理**は、形式ばった文体より会話的な文体のほうが学習が良い、とする。
日本語では「敬体 + 二人称の呼びかけ (「ここで、あなたが〜だとします」)」が対応する。
ただし 3.2-5 のとおり、親しみやすさと主張の曖昧化は別問題。

### 3.5 見出しの文法

- 名詞句の体言止めラベルではなく、**述語のある言い切りの文**にする
- 「〜について」「〜の概要」「まとめ」は情報量ゼロなので使わない
- 1見出し = 1主張。読み手が見出しだけを拾い読みして筋が通るか確認する

---

## 4. 視覚設計 (言葉の選び方に直結する範囲だけ)

- **空間的近接**: 説明文は対応する図の該当箇所の隣に置く。図と凡例・注釈を
  離すと分割注意効果で成績が下がる
- **時間的近接**: 対応する視覚と言語は同時に出す
- **シグナリング**: 重要箇所を視覚的に強調する (色・囲み・矢印)。ただし強調は
  数を絞らないと強調にならない
- **冗長性**: 音声と同一の文字を重ねない
- **書体**: スライドはゴシック体。UDフォント (UDデジタル教科書体など) は
  視認性・可読性・判読性・再現性を意識して設計されている
- **1行の文字数**: 長すぎると次の行を見失う。スライド本文は 10〜40字程度が目安

---

## 5. 対象者による分岐 — 唯一の「常に正しい構成」は存在しない

### 5.1 熟達度による逆転 (expertise reversal effect)

Kalyuga らが定式化した知見。初学者に有効な手厚い誘導 (完全なワークトエグザンプル、
詳細な説明、図への注釈) は、既有知識のある学習者では効果を失い、
時に有害になる。既に持っている知識を再処理させることが余分な負荷になるため。
上級者は誘導を減らしたほうが成績が良い。

**含意**: 資料の手厚さは対象者で変える。同じ資料を初学者と経験者に配るなら、
補足を折りたたむ・付録に逃がすなど、**飛ばせる構造**にする。

### 5.2 成人学習者 (アンドラゴジー)

Knowles の成人学習理論では、成人は内発的に動機づけられ自律的であり、
これまでの経験と知識を学習資源として使い、目標志向・関連性重視・実用志向である。
子ども対象のペダゴジーが教師主導・学習者受動なのと対照的。

**含意**: 社会人向け講義資料では、
- 冒頭で「これがあなたの業務のどこに効くか」を明示する (ARCS の Relevance)
- 受講者の既有経験を引き出す問いを入れる
- 「知識の網羅」より「明日使える1手順」に寄せる

### 5.3 動機づけ設計 (ARCS)

Keller の ARCS は、注意 (Attention) / 関連性 (Relevance) / 自信 (Confidence) /
満足感 (Satisfaction) の4要因で教材の動機づけを設計する枠組み。

- 注意: 新奇性で知覚的注意を引き、不思議さ・驚きで探究心を刺激し、マンネリを避ける
- 関連性: 事前アンケート等で対象者の課題を把握し、内容と業務を接続する
- 自信: 「これくらいならできそうだ」と思える難易度から始める
- 満足感: 振り返りの場を作り、身につけた技能が実際に役立つ経験と承認を与える

Merrill が「動機づけは結果であって原因」と言うのと、ARCS が動機づけを設計対象とするのは
矛盾するように見えるが、実務的には
**「派手な演出で気を引く」は否定、「関連性と成功体験で動機を作る」は肯定**と読める。

---

## 6. 調査から見えた「典型的な失敗」5つ

世の中の講義資料を横断すると、失敗のパターンは繰り返されている。
スキルの検査項目は、ここを直接叩くように作るのがよい。

1. **目標がない / 測れない** — 「〜を理解する」で始まり、何ができれば成功か決まっていない
2. **提示だけの資料** — 9教授事象の4だけが延々と続き、想起・練習・feedback がない
3. **読み上げスライド** — 話す内容と同じ文がスライドにあり、冗長性効果で二重処理になる
4. **ラベル見出し** — 「〜について」「〜の概要」で、見出しだけ読んでも何も分からない
5. **抽象語の連鎖** — 「最適化の実現による効率性の向上」型。動詞と具体物がなく像を結ばない

---

## 7. スキル化の設計方針

この調査は `.claude/skills/lecture-material-design/` に実装した。設計判断は以下。

**(a) 手順ではなく「順序 + 検査」で構成する**
講義資料作成は生成タスクなので、テンプレを埋めさせるより
「決める順序 (目標→骨格→1枚→語)」と「出力後の検査リスト」に分けたほうが効く。

**(b) 根拠の強さでルールの語気を変える**
- 強 (実験・メタ分析で支持): 1枚1メッセージ、主張文の見出し、冗長性回避、
  一貫性 (無関係な素材を削る)、検索練習・間隔・インターリービング
- 中 (理論 + 実務で一致): 9教授事象の骨格、先行オーガナイザー、PREP/SDS、
  具体語優先、一文一義
- 弱 (慣行・数値は目安): フォントサイズ、1文の字数、「15分で区切る」
弱い根拠を強い規則として書くと、スキルが場面に合わないときに壊れる。

**(c) 対象者を最初に確定させる**
熟達度逆転効果とアンドラゴジーがあるので、対象者が決まらないと
資料の手厚さも語彙も決まらない。スキルの最初の質問にする。

**(d) 投影用と配布用の分離を既定にする**
冗長性原理と「後で読める資料」要求の衝突は、ファイルを分けるか
スピーカーノートに逃がす以外に解がない。既定動作として書く。

---

## 出典

### 学習科学・認知心理学
- [Mayer's 12 Principles of Multimedia Learning | Digital Learning Institute](https://www.digitallearninginstitute.com/blog/mayers-principles-multimedia-learning)
- [Applying multimedia design principles enhances learning in medical education (Mayer, PDF)](https://medicine.fiu.edu/resources/faculty/clinical-and-classroom-teaching/classroom-teaching/curricular-development-and-teaching-materials/_assets/docs/applying-multimedia-design-principles-by-mayer.pdf)
- [Evidence-Based Principles for How to Design Effective Instructional Videos (Mayer, 2020)](https://www.sciencedirect.com/science/article/abs/pii/S2211368121000231)
- [Investigating Death by PowerPoint: Do Medical School Lecturers Adhere to the Cognitive Theory of Multimedia Learning in Their Slide Design?](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12691884/)
- [認知負荷理論とは？学習設計に活かす3つの負荷の仕組みと実践法 | コンサルノート](https://www.consulnote.com/articles/thinking/cognitive-load-theory/)
- [「快適な」学習のために〜認知負荷理論入門 | 教育のスゴい論文](https://note.com/sugo_ron/n/na8d0916b1f55)
- [Expertise reversal effect and its instructional implications (Instructional Science)](https://link.springer.com/article/10.1007/s11251-009-9102-0)
- [Expertise Reversal Effect and Its Implications for Learner-Tailored Instruction (Educational Psychology Review)](https://link.springer.com/article/10.1007/s10648-007-9054-3)
- [Keep it Coherent: A Meta-Analysis of the Seductive Details Effect](https://link.springer.com/article/10.1007/s10648-020-09522-4)
- [Seductive details hamper learning even when they do not disrupt (Instructional Science)](https://link.springer.com/article/10.1007/s11251-023-09632-w)
- [Eight Ways to Promote Generative Learning (Fiorella & Mayer, Educational Psychology Review)](https://link.springer.com/article/10.1007/s10648-015-9348-9)
- [Learning as a Generative Activity (Cambridge University Press)](https://www.cambridge.org/core/books/learning-as-a-generative-activity/A7E1D7F80C8078AF9E4418ABFF459589)
- [Interleaving Retrieval Practice Promotes Science Learning (Sana & Yan, 2022, PDF)](https://pdf.retrievalpractice.org/spacing/InterleavedRetrievalPracticePromotesScienceLearning_SanaYan_2022.pdf)
- [Interleaved practice enhances memory and problem-solving ability in undergraduate physics (npj Science of Learning)](https://www.nature.com/articles/s41539-021-00110-x)
- [Attention span during lectures: 8 seconds, 10 minutes, or more? (Bradbury, Advances in Physiology Education)](https://journals.physiology.org/doi/full/10.1152/advan.00109.2016)
- [Do Students Really Have an Inability to Concentrate During Lectures?](https://pmc.ncbi.nlm.nih.gov/articles/PMC5373483/)
- [Context availability and the recall of abstract and concrete words (Memory & Cognition)](https://link.springer.com/article/10.3758/BF03208259)
- [Mechanisms of word concreteness effects in explicit memory (Memory & Cognition)](https://link.springer.com/article/10.3758/s13421-018-0857-x)
- [アナロジー（類推）analogy | 京都大学 楠見研究室](https://cogpsy.educ.kyoto-u.ac.jp/personal/Kusumi/keyword/analogy.htm)

### インストラクショナルデザイン
- [ガニエの9教授事象 | WEB労政時報](https://www.rosei.jp/readers/article/50001)
- [ガニェの9教授事象とは | サンライトヒューマンTDMC](https://www.slhtdmc.co.jp/labo/bid/gagne9events/)
- [インストラクショナルデザインで効果的な研修を設計しよう！ADDIEモデル・ガニエの9教授事象とメーガーの3つの質問](https://www.tradecreate.com/blog/%E3%82%A4%E3%83%B3%E3%82%B9%E3%83%88%E3%83%A9%E3%82%AF%E3%82%B7%E3%83%A7%E3%83%8A%E3%83%AB%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3%E3%81%A7%E5%8A%B9%E6%9E%9C%E7%9A%84%E3%81%AA%E7%A0%94%E4%BF%AE%E3%82%92/)
- [「魅力ある教材」設計・開発の枠組みについて：ARCS動機づけモデルを中心に (J-STAGE)](https://www.jstage.jst.go.jp/article/jaems/1/1/1_KJ00009004468/_article/-char/ja/)
- [ARCSモデルについて | 広島大学](https://home.riise.hiroshima-u.ac.jp/~ten/arcs.html)
- [Merrill's first principles of instruction | instructionaldesign.io](https://instructionaldesign.io/toolkit/merrill)
- [Merrill's Principles Of Instruction: The Definitive Guide | eLearning Industry](https://elearningindustry.com/merrills-principles-instruction-definitive-guide)
- [先行オーガナイザ | 熊本大学 教授システム学専攻](https://www.gsis.kumamoto-u.ac.jp/opencourses/pf/3Block/08/08-1_text.html)
- [Bloom's Taxonomy of Measurable Verbs (Utica University, PDF)](https://www.utica.edu/academic/Assessment/new/Blooms%20Taxonomy%20-%20Best.pdf)
- [Bloom's Taxonomy of Educational Objectives | University of Illinois Chicago](https://teaching.uic.edu/cate-teaching-guides/syllabus-course-design/blooms-taxonomy-of-educational-objectives/)
- [Design Training: Learning Objectives | CDC](https://www.cdc.gov/training-development/php/about/design-training-learning-objectives.html)
- [授業のデザイン・方法 | 京都大学高等教育研究開発推進センター](https://www.highedu.kyoto-u.ac.jp/course/)
- [第2章 教材の作成方法 (職業能力開発総合大学校, PDF)](https://www.tetras.uitec.jeed.go.jp/files/kankoubutu/a-118-04.pdf)
- [教材設計マニュアル：独学を支援するために (鈴木克明)](https://www.amazon.co.jp/%E6%95%99%E6%9D%90%E8%A8%AD%E8%A8%88%E3%83%9E%E3%83%8B%E3%83%A5%E3%82%A2%E3%83%AB-%E7%8B%AC%E5%AD%A6%E3%82%92%E6%94%AF%E6%8F%B4%E3%81%99%E3%82%8B%E3%81%9F%E3%82%81%E3%81%AB-%E9%88%B4%E6%9C%A8-%E5%85%8B%E6%98%8E/dp/4762822442)
- [アンドラゴジーとは？成人学習における5つの観点とペタゴジーとの違い](https://achievement-hrs.co.jp/ritori/andoragogy/)
- [成人学習理論、アンドラゴジーを知っていますか？](https://proseed.co.jp/blog/overseacentercolumnvol6_what_is_andragogy/)

### スライド・資料設計
- [Assertion-Evidence Slide Structure チェックリスト (Penn State, PDF)](http://www.writing.engr.psu.edu/AE_checklist.pdf)
- [How to Create an Assertion-Evidence Presentation (Penn State, PDF)](https://bpb-us-e1.wpmucdn.com/sites.psu.edu/dist/7/13153/files/2008/10/Assertion-Evidence-Slides-Instruction_Set.pdf)
- [Unleashing the Impact of Assertion-Evidence Design (ERIC, PDF)](https://files.eric.ed.gov/fulltext/EJ1396370.pdf)
- [Assertion-Evidence Slides Appear to Lead to Better Comprehension and Recall of More Complex Concepts (ASEE, PDF)](https://peer.asee.org/assertion-evidence-slides-appear-to-lead-to-better-comprehension-and-recall-of-more-complex-concepts.pdf)
- [How the design of presentation slides affects audience comprehension (Garner & Alley, Penn State)](https://pure.psu.edu/en/publications/how-the-design-of-presentation-slides-affects-audience-comprehens/)
- [In PowerPoint, It's the Headline that Makes the Difference | WashU CTL](https://ctl.wustl.edu/in-powerpoint-its-the-headline-that-makes-the-difference/)
- [Slide Title Guidelines: Use Assertions, Not Topics | Six Minutes](https://sixminutes.dlugan.com/assertion-evidence-design-presentation-slides/)
- [わかりやすいプレゼンスライドの作り方 | Web担当者Forum](https://webtan.impress.co.jp/e/2019/08/07/32999)
- [コンサル資料作成術の実践ガイド | ConStep](https://constep.jp/column/3801)
- [Guided Notes: Improving the Effectiveness of Your Lectures | The Ohio State University](https://ada.osu.edu/guided-notes)
- [Effects of Guided Notes on Enhancing College Students' Lecture Note-Taking Quality and Learning Performance (Current Psychology)](https://link.springer.com/article/10.1007/s12144-016-9459-6)
- [How Does the Provision of Guided Notes Affect Student Learning in Undergraduate Mathematics?](https://link.springer.com/article/10.1007/s40753-021-00160-x)

### 日本語・言語規範
- [川崎市〈やさしい日本語〉ガイドライン (PDF)](https://www.city.kawasaki.jp/250/cmsfiles/contents/0000127/127357/pdf1_yasasihi2023.pdf)
- [やさしい日本語の文章。(1) 簡潔な文章を作成する | やさしいにっぽん](https://easy-japanese.jp/howto/making/wakariyasui-bunsho-1/)
- [資料の読みやすさについてのポイント | 東京大学 医療情報をわかりやすく発信するプロジェクト](https://ez2understand.ifi.u-tokyo.ac.jp/checklist-basic/yomiyasusa/)
- [1文は何文字以内で書くのがよいのか？ | wordrabbit](https://wordrabbit.jp/blog/102)
- [一文一義を心掛けよう！わかりやすい文章を書くコツ](https://cakutama.com/blog/writingtechnique/writingtechnique2.html)
- [Principles of plain language | Digital.gov](https://digital.gov/guides/plain-language/principles)
- [Federal Plain Language Guidelines (PDF)](https://wid.org/wp-content/uploads/2022/03/FederalPLGuidelines.pdf)
- [PREP法とは? 文章構成力を上げる3つの方法。SDS法・穴埋め文章作成法も | Web担当者Forum](https://webtan.impress.co.jp/e/2017/06/08/25694)
- [SDS法とは｜PREP法とSDS法の使い分け方＆例文のまとめ](https://blog-writer.net/sds-method-4421.html)
- [文体統一（敬体と常体）| エデュコン教材制作](https://educon.jp/knowledge/11780/)
- [学習者が読みやすいスライドの作り方―UDフォントを使って | 日本語ジャーナル](https://shop.alc.co.jp/blogs/nihongo-journal/20220324-font)
- [書体とフォント | 伝わるデザイン](https://tsutawarudesign.com/universal2.html)
