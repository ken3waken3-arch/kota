const PROJECT_NOTES = [
  {
    id: "P1-04",
    title: "自立活動の目標と項目",
    citation: "自立活動の教科書 第1巻・合本 p.4",
    kind: "制度の枠組み",
    text: "自立活動は6区分27項目を順番に教えるものではなく、実態から中心課題と目標を定め、関係する項目を組み合わせる。教科別の支援分類とは区別する。"
  },
  {
    id: "P1-05-06",
    title: "場面の観察と仮説の比較",
    citation: "自立活動の教科書 第1巻・合本 pp.5–6",
    kind: "編集資料の考え方",
    text: "困難を性格や能力の一言で説明せず、課題・量・環境・提示や支援・本人の状態・うまくいった条件を具体的に見る。同じ行動にも複数の仮説を置き、条件を変えて確かめる。"
  },
  {
    id: "P1-08",
    title: "強み・負担・本人の意思から選ぶ",
    citation: "自立活動の教科書 第1巻・合本 p.8",
    kind: "編集資料の考え方",
    text: "支援をむやみに増やさず、本人の強み・負担・希望を見て小さく試す。資料では最初の案を環境調整一つと技能練習一つに絞る。"
  },
  {
    id: "P1-20-23",
    title: "開始・注意・気持ち・切り替えを支える",
    citation: "自立活動の教科書 第1巻・合本 pp.20–23",
    kind: "編集資料の考え方",
    text: "開始が難しい時は課題・不安・準備・見通しを分ける。注意は先に環境を調整し、気持ちの変化を本人が選べる手掛かりにし、予定変更には予告・選択肢・戻る先を組み合わせる。"
  },
  {
    id: "P1-24-25",
    title: "援助要請と協調を本人が選べるようにする",
    citation: "自立活動の教科書 第1巻・合本 pp.24–25",
    kind: "編集資料の考え方",
    text: "助けを求める手段は言葉だけにせず、カード・指さし等も含めて本人と選ぶ。協調は、相手の動き・距離・速さ・合図を確かめる短い共同活動で練習する。"
  },
  {
    id: "P1-28",
    title: "本人の負担と生活への広がりも評価する",
    citation: "自立活動の教科書 第1巻・合本 p.28",
    kind: "編集資料の考え方",
    text: "できた回数だけでなく、本人が支援を使えたか、負担がどう変わったか、別の授業や生活場面でも使えたかを見て、実態・目標・手立てを見直す。"
  },
  {
    id: "P8-212",
    title: "教科のつまずきを四つに分けて見る",
    citation: "自立活動の教科書 第8巻・合本 p.212",
    kind: "教科別の編集資料",
    text: "教科の困難を課題内容・提示方法・環境・練習する技能に分けて確認し、本人と調整を選んで短く試す。各カードの18分配分は編集上の目安で、効果が確立した指導量を意味しない。"
  },
  {
    id: "P-MEXT-JP",
    title: "国語：主語・述語の関係を捉える教科内容",
    citation: "文部科学省『小学校学習指導要領解説 国語編』p.82",
    kind: "学習指導要領の教科内容",
    text: "小学校第1・2学年では文中の主語と述語との関係に気付くことを扱う。カードD01-15の二つの枠や短文練習は、内容を確認しやすくする編集案であり、公式資料の指導手順そのものではない。"
  },
  {
    id: "P-MEXT-MATH-ADD-SUB",
    title: "算数：加法・減法の意味と場面",
    citation: "文部科学省『小学校学習指導要領解説 算数編』p.84",
    kind: "学習指導要領の教科内容",
    text: "加法・減法の意味と式・場面の対応を扱い、減法の場面には取り去った残り（求残）と二つの数量の差（求差）がある。具体物などを通して意味を捉える。D03-14の数え進み、D03-15の一対一対応はカード独自の適用案。"
  },
  {
    id: "P-MEXT-MATH-ZERO",
    title: "算数：数としての0の意味",
    citation: "文部科学省『小学校学習指導要領解説 算数編（平成29年告示）』p.79",
    kind: "学習指導要領の教科内容",
    text: "数としての0は、量がない場合、十進位取り記数法の空位、数直線の原点として用いられる。D03-17の場面カード、位取り表、数直線の練習は、この記述を具体例で確かめる編集案。個別カードの効果は未検証。URL: https://www.mext.go.jp/content/20211102-mxt_kyoiku02-100002607_04.pdf#page=85"
  },
  {
    id: "P-MEXT-MATH-SIZE",
    title: "算数：一対一対応で個数を比べ、数の大小・順序を捉える",
    citation: "文部科学省『小学校学習指導要領解説 算数編』第1学年 pp.77–79",
    kind: "学習指導要領の教科内容",
    text: "第1学年A(1)では、ものとものを一対一に対応させて個数を比べること、数の大小や順序を考えて系列や数直線に表すことを扱う。D03-18と印刷例は、具体物の対応から数字へつなぐ編集案であり、個別カードの効果は未検証。URL: https://www.mext.go.jp/content/20211102-mxt_kyoiku02-100002607_04.pdf#page=84"
  },
  {
    id: "P-MEXT-MATH-MULTIPLICATION",
    title: "算数：同じ数ずつのまとまりと乗法",
    citation: "文部科学省『小学校学習指導要領解説 算数編』pp.114–115",
    kind: "学習指導要領の教科内容",
    text: "第2学年で、乗法は一つ分の大きさが決まったときに幾つ分に当たる大きさを求める計算として扱う。D03-16の物・図・式の対応づけは、意味を確かめる編集案。"
  },
  {
    id: "P8-JP",
    title: "国語のつまずき別の見方",
    citation: "自立活動の教科書 第1–8巻・合本273ページ pp.213–224; 教科別例題ワークシート14枚 pp.1–3",
    kind: "教科別の編集資料",
    text: "音読・漢字・語彙・要点・指示語・心情・作文・書き写しを同じ困難と扱わず、読み・意味・根拠探し・口頭での考え・書く負担などを分けて見る。"
  },
  {
    id: "P8-EN",
    title: "英語のつまずき別の見方",
    citation: "自立活動の教科書 第1–8巻・合本273ページ pp.225–236; 教科別例題ワークシート14枚 pp.4–6",
    kind: "教科別の編集資料",
    text: "音と文字、意味と綴り、翌日の想起、語順、動詞、文のまとまり、聞き取り、発話場面を分けて確かめる。少数の語や短い文で手掛かりを使い、別の例で確かめる構成がある。"
  },
  {
    id: "P8-MATH",
    title: "数学のつまずき別の見方",
    citation: "自立活動の教科書 第1–8巻・合本273ページ pp.237–244; 教科別例題ワークシート14枚 pp.7–8",
    kind: "教科別の編集資料",
    text: "数と数字・具体物、加減の意味、位取り、文章題の数量関係、手順保持などを分ける。絵や具体物で数量を示し、図と式の対応を確かめる例がある。"
  },
  {
    id: "P8-SCI",
    title: "理科のつまずき別の見方",
    citation: "自立活動の教科書 第1–8巻・合本273ページ pp.245–251; 教科別例題ワークシート14枚 p.9",
    kind: "教科別の編集資料",
    text: "手順記憶、観察と予想、変える条件、記録整理、根拠を使う考察、器具の目盛りを分けて確かめる。安全な操作と、見た事実を予想から分ける構造化が含まれる。"
  },
  {
    id: "P8-SOC",
    title: "社会のつまずき別の見方",
    citation: "自立活動の教科書 第1–8巻・合本273ページ pp.252–258; 教科別例題ワークシート14枚 p.10",
    kind: "教科別の編集資料",
    text: "地図の凡例・位置、歴史の前後関係、資料の根拠、統計の単位・母数、複数資料の比較を分けて見る。資料のどこを根拠にしたか示す例がある。"
  },
  {
    id: "P8-PE",
    title: "保健体育のつまずき別の見方",
    citation: "自立活動の教科書 第1–8巻・合本273ページ pp.259–265; 教科別例題ワークシート14枚 p.11",
    kind: "教科別の編集資料",
    text: "見本動作、運動の順序、距離感、口頭ルールの保持、更衣や音への不安、左右理解を分ける。視覚的な順序・役割・本人が安心できる道具や距離を選び、安全を優先する。"
  },
  {
    id: "P8-TECH",
    title: "技術・家庭のつまずき別の見方",
    citation: "自立活動の教科書 第1–8巻・合本273ページ pp.266–272; 教科別例題ワークシート14枚 p.12",
    kind: "教科別の編集資料",
    text: "工程の順序、測定と転記、道具の安全、材料選択、単位、時間配分、振り返りを分けて確かめる。危険がある作業では手順の記憶だけに頼らず、安全確認を見える形にする。"
  },
  {
    id: "P8-FOUNDATION",
    title: "基礎学習は前提となる技能を分けて確かめる",
    citation: "自立活動の教科書 第1–8巻・合本273ページ pp.214、237–238; 教科別例題ワークシート14枚 pp.1、7–8",
    kind: "教科別の編集資料",
    text: "別冊の例題では、漢字・語句の読みと意味を文字の一部や文脈から確かめる（p.1）、数量を一つずつ数えて数字と結ぶ（p.8）、文章題の数量・図・式を対応させる（p.7）。見本の書き写し・見本なしの想起・減法の具体問題は別冊に直接載っていないため、カードやAIの試行案と資料の記述を区別する。学年だけで理解を決めつけない。"
  },
  {
    id: "P-MEXT-UD",
    title: "授業UDの探索・点検と個別の配慮",
    citation: "文部科学省サイト掲載『資料　学びの道標』「支える（授業・学級づくり）」、PDF p.8",
    kind: "公的サイト掲載の研修資料・活用例",
    text: "研修例では、まず全体への配慮（UD）を探し、配慮が必要な子どもに有効かを確かめる。実態を踏まえて、UDで補えるか、個別の配慮（合理的配慮を含む）が必要かを検討し、実際の授業を事前検討・事後評価して改善する。研修資料の例であり、個別カードの効果を実証するものではない。URL: https://www.mext.go.jp/content/20251009-mext-tokubetu01-000043060_03.pdf#page=8"
  },
  {
    id: "P-MEXT-ASSESSMENT",
    title: "心理検査と学校場面の実態を合わせた検討",
    citation: "文部科学省『教育支援資料』「9 学習障害」p.290",
    kind: "公的な教育支援資料",
    text: "この章では、学習面・生活面の行動観察や心理アセスメントを合わせ、検査結果の内容を子供の実態と関連させて総合的に見ることを示す。検査結果を単独で支援方法へ置き換えず、学校での困難、本人の希望、課題・提示・環境を照らして考える。障害種別の章にある記述であり、個々の指標だけから診断・原因・効果を決める根拠ではない。URL: https://www.mext.go.jp/content/20211014-mxt_tokubetu02-000018454_13.pdf#page=6"
  },
  {
    id: "P-CAST-UDL3",
    title: "UDL 3.0：目標から障壁と選択肢を設計する",
    citation: "CAST Universal Design for Learning Guidelines 3.0 (2024), FAQ",
    kind: "UDLガイドライン",
    text: "まず具体的な学習目標を明確にし、学習者の多様性を見越して、目標・評価・方法・教材や環境にある障壁を減らす選択肢を設計する。すべての指針を毎回の学習機会に適用する必要はない。URL: https://udlguidelines.cast.org/"
  },
  {
    id: "P2-SST",
    title: "SSTは合図を共有し、確認・断り・相談を選ぶ",
    citation: "自立活動の教科書 第1–8巻・合本273ページ 第2巻 pp.32、44、47、50、57; 教科別例題ワークシート14枚 pp.13–14（独自編集例）",
    kind: "編集資料・独自例",
    text: "対人場面の練習は『普通にふるまう』ことを目標にしない。いじめ・圧力・安全と本人の希望を先に確認し、表情や言葉の意図を決めつけない。暗黙の合図や次の動きは大人が具体的な言葉・見える手掛かりにして共有する。本人は短く確認する、返事を待つ、断る・保留する・大人に相談する方法を選べる。動く前に止まる合図と、見えた事実とまだ分からないことを分ける別冊例は独自編集で、効果未検証。"
  },
  {
    "id": "BK-TK-EL",
    "title": "通級指導教室と特別支援教室の指導のアイデア 小学校編",
    "citation": "pp.42–43、84–85",
    "kind": "提供書籍の要点（小学校）",
    "text": "国語では音を分けて捉える課題や文字・絵カードを使う例、算数では具体物を一つずつ数えて数字に結ぶ例を参照する。AIは、音・語の理解・書字、数量・数字・計算を分けて確認し、本人が使える物・図・カードを選ぶ試案に生かす。ページの指導例をそのまま全員に当てはめず、個別カードの効果が検証済みとは扱わない。"
  },
  {
    "id": "BK-TK-SEC",
    "title": "通級指導教室と特別支援教室の指導のアイデア 中学校・高等学校編",
    "citation": "pp.24、44、72、94、124–127",
    "kind": "提供書籍の要点（中学校・高等学校）",
    "text": "国語・数学・英語の学習上の困難、英語の音と文字の対応、自立活動・コミュニケーションの例を参照する。p.24の心理検査の記述はWISC-IV・WAIS-IV等の旧版を含むため、現行検査の解釈や診断に流用しない。検査結果だけで支援を決めず、学校での課題、提示・環境、本人の反応と希望、実施者等の説明を合わせて考える。"
  },
  {
    "id": "BK-IDEA-EL",
    "title": "教室でできる特別支援教育のアイデア172 小学校編",
    "citation": "pp.50、58–59、96–97、114–115、122–123",
    "kind": "提供書籍の要点（小学校）",
    "text": "数と量の対応、集団活動のテーマ・流れ・タイマーの見える化、衝動が先に出る場面の振り返り合図、はい・いいえカード等の応答手段の例を参照する。本人だけに行動の修正を求めず、大人が先に合図・手順・役割を明確にし、発話以外の応答も選べるようにする。行動点数などの例は効果の証明と扱わず、罰や一律の報酬に置き換えない。"
  },
  {
    "id": "BK-IDEA-SEC",
    "title": "教室でできる特別支援教育のアイデア 中学校・高等学校編",
    "citation": "pp.32–33、76、86、102–103、108–109",
    "kind": "提供書籍の要点（中学校・高等学校）",
    "text": "数式カードと視覚・具体物の活用、怒り・ストレスへの支援、SSTでのモデル提示・ロールプレイ・具体的な振り返り、暗黙のルールを明示する例を参照する。「空気を読む」ことを本人に求めず、大人が出来事・合図・次の動きを具体化する。いじめ・圧力・安全上の問題を本人の読み違いと決めつけない。紹介される例は個別の効果保証ではない。"
  }
];



export function selectProjectSourceNotes(question, evidence = [], mode = "support") {
  const q = String(question || "");
  const subjects = new Set(evidence.map((card) => String(card.subject || card.area || "")));
  const selected = new Set(["P1-05-06", "P1-08", "P1-28"]);
  const add = (id) => selected.add(id);
  const subjectOrQuery = (subject, matched) => [...subjects].some((value) => value.includes(subject)) || matched;

  const elementary = /小学校|小学生|小学部|小学校編|低学年|高学年/.test(q);
  const secondary = /中学校|中学生|中学部|高校|高等学校|中学校・高等学校|高校生/.test(q);
  const asksJapanese = subjectOrQuery("国語", /国語|漢字|ひらがな|カタカナ|音読|読解|語彙|語句|書き取り|作文|書き写し/.test(q));
  const asksEnglish = subjectOrQuery("英語", /英語|英単語|英文|スペル|英作文|リスニング/.test(q));
  const asksMath = subjectOrQuery("数学", /算数|数学|計算|足し算|たし算|引き算|ひき算|加法|減法|分数|小数|かけ算|掛け算|乗法/.test(q));
  const asksBasic = /漢字|ひらがな|カタカナ|読み書き|書き取り|足し算|たし算|引き算|ひき算|数を数|数字|数量/.test(q);
  const asksSST = /SST|ソーシャルスキル|空気|友達|友人|会話|相手|人間関係|援助要請|割り込|衝動|集団活動|グループ|暗黙|断り方|相談の仕方/.test(q);
  const asksAssessment = /WISC|心理検査|知能検査|認知検査|検査結果|検査プロフィール|アセスメント/.test(q);
  const asksAnyLearning = mode === "worksheet" || asksJapanese || asksEnglish || asksMath ||
    subjectOrQuery("理科", /理科|実験|実験結果|変数|考察|器具|観察記録/.test(q)) ||
    subjectOrQuery("社会", /社会|地図|歴史|地理|公民|統計/.test(q)) ||
    subjectOrQuery("保健体育", /保健体育|体育|運動|ボール|マット/.test(q)) ||
    subjectOrQuery("技術", /技術|家庭科|調理|製作|道具|測定/.test(q));

  const bookIds = [];
  const addBook = (...ids) => ids.forEach((id) => { if (!bookIds.includes(id)) bookIds.push(id); });
  if (elementary && (asksAnyLearning || asksSST || /自立活動|指導|支援/.test(q))) {
    if (asksJapanese || asksMath || asksBasic || mode === "worksheet") addBook("BK-TK-EL");
    addBook("BK-IDEA-EL");
  }
  if (secondary && (asksAnyLearning || asksSST || asksAssessment || /自立活動|指導|支援/.test(q))) {
    if (asksEnglish || asksMath || asksJapanese || asksAssessment || mode === "worksheet") addBook("BK-TK-SEC");
    addBook("BK-IDEA-SEC");
  }
  if (!elementary && !secondary) {
    if (asksBasic) addBook("BK-TK-EL", "BK-IDEA-EL");
    if (asksJapanese && !asksBasic) addBook("BK-TK-EL", "BK-TK-SEC");
    if (asksEnglish) addBook("BK-TK-SEC", "BK-IDEA-SEC");
    if (asksMath && !asksBasic) addBook("BK-TK-EL", "BK-TK-SEC", "BK-IDEA-SEC");
    if (asksSST) addBook("BK-IDEA-EL", "BK-IDEA-SEC", "BK-TK-SEC");
    if (asksAssessment) addBook("BK-TK-SEC");
  }
  if (/全4冊|４冊|全ての資料|すべての資料|全資料|資料全体/.test(q)) {
    addBook("BK-TK-EL", "BK-TK-SEC", "BK-IDEA-EL", "BK-IDEA-SEC");
  }

  if (/自立活動|6区分|６区分|27項目|２７項目|個別の指導計画/.test(q)) add("P1-04");
  if (/始め|取りかか|集中|注意|気持ち|感情|不安|予定変更|切り替|衝動|考える前|落ち着/.test(q)) add("P1-20-23");
  if (/SST|空気|友達|友人|会話|相手|人間関係|助け|援助要請|衝動|順番を待|割り込/.test(q)) {
    add("P1-24-25");
    add("P2-SST");
  }
  if (asksAssessment) add("P-MEXT-ASSESSMENT");
  if (/\bUDL\b|ユニバーサル|授業UD|UDさがし|UDチェック|学校全体|共通実践|授業の流れ|学習のゴール|見通し|視覚的な提示/.test(q)) {
    add("P-MEXT-UD");
    add("P-CAST-UDL3");
  }

  const hasSubject = asksAnyLearning || /国語|漢字|作文|英語|英単語|英文|算数|数学|計算|理科|実験|社会|地図|保健体育|体育|技術|家庭科|教科|ワークシート/.test(q);
  if (hasSubject) add("P8-212");
  if (asksJapanese) add("P8-JP");
  const evidenceIds = evidence.map((card) => card.id).join(" ");
  if (/主語|述語|D01-15/.test(q + " " + evidenceIds)) add("P-MEXT-JP");
  if (asksEnglish) add("P8-EN");
  if (asksMath) add("P8-MATH");
  if (/D03-14|D03-15|足し算|たし算|引き算|ひき算|加法|減法|求差|求残/.test(q + " " + evidenceIds)) add("P-MEXT-MATH-ADD-SUB");
  if (/D03-16|かけ算|掛け算|乗法|同じ数ずつ|まとまり/.test(q + " " + evidenceIds)) add("P-MEXT-MATH-MULTIPLICATION");
  if (/D03-17|0の意味|ゼロ|零|数直線の原点|空位|位取り/.test(q + " " + evidenceIds)) add("P-MEXT-MATH-ZERO");
  if (subjectOrQuery("理科", /理科|実験|実験結果|変数|考察|器具|観察記録/.test(q))) add("P8-SCI");
  if (subjectOrQuery("社会", /社会|地図|歴史|地理|公民|統計/.test(q))) add("P8-SOC");
  if (subjectOrQuery("保健体育", /保健体育|体育|運動|ボール|マット/.test(q))) add("P8-PE");
  if (subjectOrQuery("技術", /技術|家庭科|調理|製作|道具|測定/.test(q))) add("P8-TECH");
  if (/漢字|読み書き|書けな|足し算|たし算|引き算|ひき算|加法|減法|計算|数を数|簡単な/.test(q)) add("P8-FOUNDATION");

  const commonOrder = ["P1-05-06", "P1-08", "P1-28"];
  const bookOrder = bookIds;
  const supportingOrder = [
    "P1-04", "P1-20-23", "P1-24-25", "P2-SST", "P-MEXT-UD",
    "P-MEXT-ASSESSMENT", "P-CAST-UDL3", "P8-212", "P-MEXT-JP",
    "P-MEXT-MATH-ADD-SUB", "P-MEXT-MATH-MULTIPLICATION", "P-MEXT-MATH-ZERO",
    "P8-JP", "P8-EN", "P8-MATH", "P8-SCI", "P8-SOC", "P8-PE", "P8-TECH", "P8-FOUNDATION"
  ];
  return [...commonOrder, ...bookOrder, ...supportingOrder]
    .filter((id, index, all) => selected.has(id) || bookIds.includes(id))
    .filter((id, index, all) => all.indexOf(id) === index)
    .map((id) => PROJECT_NOTES.find((note) => note.id === id))
    .filter(Boolean)
    .slice(0, 10);
}
