(() => {
  "use strict";
  if (window.__jiritsuUnitsV1833) return;
  const view = document.getElementById("view-search");
  const hero = view && view.querySelector(".hero");
  if (!view || !hero || document.getElementById("self-activity-unit-browser")) return;
  if (typeof DATA === "undefined" || !Array.isArray(DATA)) return;
  window.__jiritsuUnitsV1833 = true;

  const areas = [
    { id: "1", name: "健康の保持", items: [
      ["生活のリズムや生活習慣の形成に関すること", "生活リズム・習慣"],
      ["病気の状態の理解と生活管理に関すること", "病気の理解・生活管理"],
      ["身体各部の状態の理解と養護に関すること", "身体の状態・養護"],
      ["障害の特性の理解と生活環境の調整に関すること", "特性の理解・環境調整"],
      ["健康状態の維持・改善に関すること", "健康状態の維持・改善"]
    ] },
    { id: "2", name: "心理的な安定", items: [
      ["情緒の安定に関すること", "情緒の安定"],
      ["状況の理解と変化への対応に関すること", "状況理解・変化への対応"],
      ["障害による学習上又は生活上の困難を改善・克服する意欲に関すること", "困難を改善・克服する意欲"]
    ] },
    { id: "3", name: "人間関係の形成", items: [
      ["他者とのかかわりの基礎に関すること", "他者とのかかわりの基礎"],
      ["他者の意図や感情の理解に関すること", "他者の意図や感情の理解"],
      ["自己の理解と行動の調整に関すること", "自己理解と行動の調整"],
      ["集団への参加の基礎に関すること", "集団参加の基礎"]
    ] },
    { id: "4", name: "環境の把握", items: [
      ["保有する感覚の活用に関すること", "感覚の活用"],
      ["感覚や認知の特性についての理解と対応に関すること", "感覚・認知の特性理解と対応"],
      ["感覚の補助及び代行手段の活用に関すること", "感覚の補助・代行手段"],
      ["感覚を総合的に活用した周囲の状況についての把握と状況に応じた行動に関すること", "周囲の状況把握と状況に応じた行動"],
      ["認知や行動の手掛かりとなる概念の形成に関すること", "認知・行動の手掛かりとなる概念"]
    ] },
    { id: "5", name: "身体の動き", items: [
      ["姿勢と運動・動作の基本的技能に関すること", "姿勢・運動の基本技能"],
      ["姿勢保持と運動・動作の補助的手段の活用に関すること", "姿勢保持・補助的手段"],
      ["日常生活に必要な基本動作に関すること", "日常生活の基本動作"],
      ["身体の移動能力に関すること", "身体の移動能力"],
      ["作業に必要な動作と円滑な遂行に関すること", "作業動作と円滑な遂行"]
    ] },
    { id: "6", name: "コミュニケーション", items: [
      ["コミュニケーションの基礎的能力に関すること", "コミュニケーションの基礎的能力"],
      ["言語の受容と表出に関すること", "言語の受容・表出"],
      ["言語の形成と活用に関すること", "言語の形成・活用"],
      ["コミュニケーション手段の選択と活用に関すること", "手段の選択・活用"],
      ["状況に応じたコミュニケーションに関すること", "状況に応じたコミュニケーション"]
    ] }
  ];
  areas.forEach((area) => {
    area.items = area.items.map(([official, short], index) => ({
      id: `${area.id}(${index + 1})`, official, short,
      code: `${area.id}-${index + 1}`
    }));
  });

  // These 15 practical units and their subtopics are an app-created search aid,
  // not an official curriculum classification or a required teaching sequence.
  const units = [
    { title: "生活習慣・健康管理", description: "生活のリズムや体調に気づき、必要な調整を選ぶ。", items: ["1-1","1-2","1-3","1-4","1-5"], sub: [
      ["睡眠と一日の流れ",["1-1","1-5"],["睡眠","生活のリズム","予定"]],
      ["食事・水分・身だしなみ",["1-1","1-3"],["食事","水分","清潔"]],
      ["体調のサインに気づく",["1-2","1-3","1-5"],["体調","健康","身体"]],
      ["体調を伝え、相談する",["1-2","6-2","6-5"],["体調","相談","伝える"]],
      ["過ごしやすい環境を整える",["1-4","4-2"],["環境","刺激","調整"]]
    ] },
    { title: "自己理解", description: "得意なこと、困りやすい条件、使える工夫を知る。", items: ["2-3","3-3","4-2"], sub: [
      ["得意なこと・好きなこと",["2-3","3-3"],["得意","強み","好き"]],
      ["困りやすい場面を見つける",["2-3","4-2"],["困る","難しい","場面"]],
      ["学びや感覚の特徴を知る",["4-2","2-3"],["感覚","認知","特徴"]],
      ["自分に合う手掛かりを選ぶ",["2-3","4-2","6-4"],["手掛かり","方法","選ぶ"]],
      ["自分の希望を説明する",["3-3","6-2","6-5"],["希望","説明","伝える"]]
    ] },
    { title: "自己肯定感・よさの発見", description: "本人の強みや選んだ工夫、できた過程を確かめる。", items: ["2-1","2-3","3-3"], sub: [
      ["自分のよさを見つける",["2-3","3-3"],["よさ","得意","強み"]],
      ["できたことを具体的に記録する",["2-3","4-5"],["できた","記録","振り返り"]],
      ["助けを使って達成する",["2-3","6-4"],["助け","支援","方法"]],
      ["小さな目標を選んで試す",["2-3","2-2"],["目標","選択","試す"]],
      ["次に使う工夫を決める",["2-3","3-3","4-5"],["次","工夫","振り返り"]]
    ] },
    { title: "感情に気づき、対処する", description: "気持ちを押さえ込ませず、本人が使える対処と伝え方を練習する。", items: ["2-1","2-2","3-3","6-2"], sub: [
      ["気持ちを選ぶ・表す",["2-1","6-2"],["気持ち","感情","表す"]],
      ["気持ちが強くなるサインを知る",["2-1","3-3"],["サイン","気持ち","体"]],
      ["いったん止まる方法を選ぶ",["2-1","2-2","3-3"],["止まる","休憩","切り替え"]],
      ["自分に合う落ち着き方を試す",["2-1","2-2"],["落ち着く","休む","呼吸"]],
      ["困った時に助けを求める",["2-1","6-2","6-4"],["困った","助け","相談"]]
    ] },
    { title: "ストレスマネジメント", description: "緊張や負担の条件を確かめ、休憩や環境調整を本人と選ぶ。", items: ["1-5","2-1","2-2","6-2"], sub: [
      ["緊張・不安のサインを知る",["2-1","3-3"],["不安","緊張","サイン"]],
      ["負担のきっかけを整理する",["2-2","4-2"],["負担","きっかけ","環境"]],
      ["休憩や切替の方法を選ぶ",["2-1","2-2","1-5"],["休憩","切替","休む"]],
      ["リラックス方法を試す",["2-1","1-5"],["呼吸","リラックス","休む"]],
      ["大人に伝え、環境を相談する",["2-2","6-2","6-5"],["相談","伝える","環境"]]
    ] },
    { title: "ソーシャルスキル（SST）", description: "誘う・断る・確認する方法を、選べる言葉や役割演技で練習する。", items: ["3-1","3-2","3-4","6-5"], sub: [
      ["一緒にしたいと誘う",["3-1","6-5"],["誘う","一緒","遊ぶ"]],
      ["断る・保留する",["3-1","6-2","6-5"],["断る","いや","時間"]],
      ["謝る・やり直しを相談する",["3-1","3-3","6-5"],["謝る","やり直す","相談"]],
      ["物や順番を確認する",["3-1","3-4","6-5"],["確認","借りる","順番"]],
      ["会話や遊びに加わる",["3-1","3-4","6-5"],["加わる","遊び","会話"]]
    ] },
    { title: "他者理解", description: "相手の考えを決めつけず、見えた事実をもとに確認する。", items: ["3-2","6-5"], sub: [
      ["見えた事実と言葉を分ける",["3-2","4-4"],["事実","言葉","見えた"]],
      ["相手に確かめる言葉を使う",["3-2","6-5"],["確かめる","質問","相手"]],
      ["考え方が複数あると知る",["3-2","4-5"],["考え","理由","違う"]],
      ["暗黙のルールを大人が明確にする",["3-2","3-4","6-5"],["ルール","説明","合図"]],
      ["安心・安全の問題を大人に伝える",["3-2","6-2","6-5"],["安全","相談","困った"]]
    ] },
    { title: "集団活動・協力", description: "役割・順番・活動の流れを見える形にして、参加方法を選ぶ。", items: ["2-2","3-4","4-5","6-5"], sub: [
      ["役割を選ぶ・確認する",["3-4","6-5"],["役割","係","選ぶ"]],
      ["順番や次の動きを確かめる",["3-4","4-5"],["順番","次","予定"]],
      ["ルールを見てから参加する",["3-4","2-2","4-5"],["ルール","参加","見通し"]],
      ["協力して一つの課題に取り組む",["3-4","6-5"],["協力","一緒","役割"]],
      ["切替・終わり・再参加を練習する",["2-2","3-4","4-5"],["切替","終わり","再開"]]
    ] },
    { title: "認知トレーニング", description: "注意・記憶・順序・関係を、具体物や手掛かりと結び付けて扱う。", items: ["4-2","4-4","4-5"], sub: [
      ["見る・聞く情報を選ぶ",["4-1","4-2","4-5"],["注意","見る","聞く"]],
      ["短い情報を覚えて使う",["4-5","6-2"],["記憶","覚える","忘れる"]],
      ["順序や手順をつかむ",["4-5","2-2"],["順番","手順","流れ"]],
      ["共通点・違いを見つける",["4-5"],["比べる","違い","共通"]],
      ["手掛かりを使って考える",["4-2","4-5"],["手掛かり","ヒント","考える"]]
    ] },
    { title: "実行機能・段取り", description: "始める前に見通しを持ち、時間・道具・終わり方を調整する。", items: ["1-1","1-4","2-2","4-5"], sub: [
      ["やることを小さく分ける",["4-5","2-2"],["手順","分ける","一つずつ"]],
      ["時間と終わりを確かめる",["1-1","4-5"],["時間","終わり","予定"]],
      ["道具の置き場所を決める",["1-4","4-5"],["整理","置き場所","準備"]],
      ["始める・続ける・止める",["2-2","4-5"],["始める","続ける","止める"]],
      ["終わりに振り返り次を決める",["2-3","4-5"],["振り返り","次","記録"]]
    ] },
    { title: "感覚調整", description: "感覚の違いと環境条件を確かめ、使う手立てを本人と選ぶ。", items: ["2-1","4-1","4-2","4-3","4-4"], sub: [
      ["気になる感覚を伝える",["4-1","4-2","6-2"],["音","光","感覚"]],
      ["刺激を調整する方法を選ぶ",["4-2","4-3"],["刺激","調整","道具"]],
      ["補助具・代替手段を試す",["4-3","6-4"],["補助","道具","代替"]],
      ["席・音・光など環境を相談する",["1-4","4-2","4-3"],["席","音","環境"]],
      ["調整後の感じと参加を確かめる",["2-1","4-4"],["確かめる","参加","感じ"]]
    ] },
    { title: "身体操作・運動", description: "本人の身体の状態と安全を踏まえ、姿勢・移動・操作の方法を考える。", items: ["5-1","5-2","5-3","5-4","5-5"], sub: [
      ["姿勢やバランスを保つ",["5-1","5-2"],["姿勢","バランス","座る"]],
      ["身体の動きを意識する",["5-1","4-1"],["身体","動き","力"]],
      ["安全に移動する",["5-2","5-4"],["移動","歩く","安全"]],
      ["手先・目と手の動きを使う",["5-1","5-5"],["手先","書く","操作"]],
      ["道具を使って作業する",["5-2","5-3","5-5"],["道具","作業","用具"]]
    ] },
    { title: "コミュニケーション", description: "話すことだけに限らず、本人が使える伝え方・受け取り方を選ぶ。", items: ["6-1","6-2","6-3","6-4","6-5"], sub: [
      ["聞く・見る・受け取る",["6-1","6-2"],["聞く","読む","受け取る"]],
      ["気持ちや考えを表す",["6-2","6-3"],["伝える","話す","書く"]],
      ["言葉や文を作って使う",["6-2","6-3"],["言葉","文","ことば"]],
      ["話す・書く以外の手段を使う",["6-1","6-4"],["指さし","カード","入力"]],
      ["相手・場所に応じて確認する",["3-1","6-5"],["相手","場所","確認"]]
    ] },
    { title: "問題解決・意思決定", description: "状況を整理し、選択肢を見比べ、必要なら相談する。", items: ["2-2","3-3","4-4","4-5","6-5"], sub: [
      ["何が起きているか整理する",["4-4","4-5"],["状況","起きた","整理"]],
      ["できる方法をいくつか考える",["3-3","4-5"],["方法","選択肢","考える"]],
      ["結果や安全を確かめる",["4-4","2-2"],["結果","安全","確かめる"]],
      ["自分で選び、理由を伝える",["3-3","6-2","6-5"],["選ぶ","理由","伝える"]],
      ["難しい時に人へ相談する",["3-3","6-2","6-5"],["相談","助け","困った"]]
    ] },
    { title: "自己選択・援助要請", description: "必要な方法や配慮を本人が選び、相談・依頼できるようにする。", items: ["2-3","3-1","3-3","6-2","6-4","6-5"], sub: [
      ["今ほしい助けを選ぶ",["2-3","6-4"],["助け","方法","選ぶ"]],
      ["相談先と相談の仕方を知る",["3-1","6-2","6-5"],["相談先","相談","先生"]],
      ["配慮や道具を依頼する",["2-3","6-4","6-5"],["配慮","道具","依頼"]],
      ["言葉・カードなど伝える方法を選ぶ",["6-1","6-2","6-4"],["カード","伝える","選ぶ"]],
      ["使った方法を振り返り次につなぐ",["2-3","3-3","4-5"],["振り返り","次","使った"]]
    ] }
  ];

  const cards = DATA;
  const escape = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
  const allItems = areas.flatMap((a) => a.items);
  const byCode = new Map(allItems.map((x) => [x.code, x]));
  function cardItemCodes(card) {
    const text = String(card && card.related_items || "");
    const codes = new Set();
    areas.forEach((area) => {
      const at = text.indexOf(area.name);
      if (at < 0) return;
      const after = text.slice(at + area.name.length).match(/^\s*((?:\(\d+\))+)/);
      if (!after) return;
      for (const m of after[1].matchAll(/\((\d+)\)/g)) {
        const code = `${area.id}-${m[1]}`;
        if (byCode.has(code)) codes.add(code);
      }
    });
    return codes;
  }
  const cardCodes = new Map(cards.map((card) => [card.id, cardItemCodes(card)]));
  const cardText = (card) => [card.title, card.area, card.keywords, card.scene, card.checks, card.helps, card.goal, card.lesson, card.measure, card.avoid, card.words].flat().filter(Boolean).join(" ").toLocaleLowerCase("ja");
  const areaCount = (codes) => cards.filter((c) => [...(cardCodes.get(c.id) || [])].some((x) => codes.includes(x))).length;

  const style = document.createElement("style");
  style.textContent = `
    #self-activity-unit-browser { margin: 0 0 18px; padding: 16px 20px; }
    #self-activity-unit-browser > summary { cursor:pointer; list-style-position:inside; color:#0b4f4c; font-weight:800; }
    .sa-subtitle { display:inline; margin-left:8px; color:#60717a; font-size:12px; font-weight:600; }
    .sa-unit-intro { margin:12px 0; color:#405d58; font-size:12px; line-height:1.7; }
    .sa-caveat { margin:10px 0; padding:10px 12px; border-radius:10px; background:#fff8ea; color:#6d5939; font-size:12px; line-height:1.65; }
    .sa-source { color:#0b625b; font-size:11px; }
    .sa-source a { color:#0b625b; }
    .sa-catalog-group { margin-top:10px; border:1px solid #dce5df; border-radius:12px; background:#fff; padding:11px 13px; }
    .sa-catalog-group > summary,.sa-unit > summary { cursor:pointer; color:#174f48; font-weight:750; }
    .sa-area { margin-top:9px; border:1px solid #e2eae6; border-radius:10px; padding:9px 11px; }
    .sa-area > summary { cursor:pointer; font-weight:700; font-size:13px; }
    .sa-item-list,.sa-subtopics { display:flex; flex-wrap:wrap; gap:7px; margin-top:9px; }
    .sa-item,.sa-unit-open,.sa-subtopic,.sa-card-button { min-height:36px; border:1px solid #c4ded4; border-radius:9px; background:#f5fbf8; color:#0b4f4c; padding:7px 9px; font:inherit; font-size:12px; font-weight:700; text-align:left; cursor:pointer; }
    .sa-item:hover,.sa-unit-open:hover,.sa-subtopic:hover,.sa-card-button:hover { background:#e5f4ee; border-color:#83b9ad; }
    .sa-item small { display:block; color:#60717a; font-size:10px; font-weight:550; }
    .sa-unit-list { display:grid; grid-template-columns:repeat(auto-fit,minmax(245px,1fr)); gap:9px; margin-top:10px; }
    .sa-unit { border:1px solid #dce5df; border-radius:11px; padding:11px; background:#fff; }
    .sa-unit p { margin:6px 0; color:#4f6660; font-size:12px; line-height:1.6; }
    .sa-unit-codes { color:#63736e; font-size:10px; }
    .sa-subtopic { background:#fff; }
    .sa-results { margin-top:12px; padding:12px; border:1px solid #b9d8cc; border-radius:12px; background:#f4fbf7; }
    .sa-results h3 { margin:0 0 5px; color:#174f48; font-size:14px; }
    .sa-results p { margin:4px 0 9px; color:#53686d; font-size:11px; line-height:1.55; }
    .sa-card-list { display:grid; gap:6px; max-height:300px; overflow:auto; }
    .sa-card-button { width:100%; background:#fff; }
    .sa-card-button span { display:block; color:#60717a; font-size:10px; font-weight:500; }
    .sa-empty { padding:10px; color:#6d5939; background:#fff8ea; border-radius:8px; font-size:12px; }
    @media(max-width:600px) { #self-activity-unit-browser{padding:14px}.sa-subtitle{display:block;margin:4px 0 0 18px}.sa-unit-list{grid-template-columns:minmax(0,1fr)} }
    @media print { #self-activity-unit-browser{display:none!important} }
  `;
  document.head.appendChild(style);

  const itemGroups = areas.map((area) => {
    const codes = area.items.map((x) => x.code);
    return `<details class="sa-area"><summary>${escape(area.id)}. ${escape(area.name)} <small>（関連候補 ${areaCount(codes)}件）</small></summary><div class="sa-item-list">${area.items.map((item) => `<button type="button" class="sa-item" data-sa-item="${escape(item.code)}">${escape(area.id)}(${escape(item.code.split("-")[1])}) ${escape(item.short)}<small>${escape(item.official)} ・カード候補 ${areaCount([item.code])}件</small></button>`).join("")}</div></details>`;
  }).join("");
  const unitGroups = units.map((unit, index) => {
    const codes = [...new Set(unit.items)];
    const official = codes.map((code) => byCode.get(code)).filter(Boolean).map((x) => x.id).join("・");
    return `<details class="sa-unit"><summary>${index + 1}. ${escape(unit.title)}</summary><p>${escape(unit.description)}</p><div class="sa-unit-codes">関連項目例：${escape(official)}（候補）</div><div class="sa-subtopics">${unit.sub.map((sub, subIndex) => `<button type="button" class="sa-subtopic" data-sa-subunit="${index}-${subIndex}">${escape(sub[0])}</button>`).join("")}</div><button type="button" class="sa-unit-open" data-sa-unit="${index}">この単元のカード候補 ${areaCount(codes)}件を見る</button></details>`;
  }).join("");

  hero.insertAdjacentHTML("afterend", `
    <details id="self-activity-unit-browser" class="panel">
      <summary>自立活動の単元から支援を探す<span class="sa-subtitle">6区分・27項目 ／ 授業用15単元・75小単元</span></summary>
      <p class="sa-unit-intro">まず困りごとや本人の希望を確かめ、関係する項目を選びます。アプリの15単元は、教材を探しやすくするための独自の整理です。</p>
      <details class="sa-catalog-group"><summary>学習指導要領の6区分・27項目から探す</summary>${itemGroups}</details>
      <details class="sa-catalog-group"><summary>授業で使いやすい15単元から探す</summary><div class="sa-unit-list">${unitGroups}</div></details>
      <p class="sa-caveat"><strong>使い方：</strong>15単元・75小単元は正式な分類や全員共通の履修順ではありません。各単元と27項目の対応は検索の手掛かりです。カードに登録された関連項目も候補であり、指導目標や項目の選定を自動で決めるものではありません。実態に応じて必要な項目を選び、相互に関連付けてください。教科のつまずきカードは自立活動の27項目とは別に整理しています。</p>
      <div class="sa-source">出典：<a href="https://www.mext.go.jp/content/20220426-mext_tokubetu01-100002983_9.pdf" target="_blank" rel="noopener noreferrer">文部科学省『特別支援学校教育要領・学習指導要領解説 自立活動編』第6章</a></div>
      <section id="sa-unit-results" class="sa-results" aria-live="polite" hidden></section>
    </details>
  `);

  const results = document.getElementById("sa-unit-results");
  function findCards(codes, terms) {
    const base = cards.filter((card) => [...(cardCodes.get(card.id) || [])].some((code) => codes.includes(code)));
    if (!terms || !terms.length) return { matches: base, related: base.length, usedFallback: false };
    const matched = base.filter((card) => terms.some((term) => cardText(card).includes(term.toLocaleLowerCase("ja"))));
    return { matches: matched.length ? matched : base, related: base.length, usedFallback: !matched.length };
  }
  function showResults(title, codes, terms) {
    const result = findCards(codes, terms);
    const itemNames = codes.map((code) => byCode.get(code)).filter(Boolean).map((item) => item.id + " " + item.short).join("、");
    const rows = result.matches.map((card) => `<button type="button" class="sa-card-button" data-sa-card="${escape(card.id)}">${escape(card.title)}<span>${escape(card.id)} ・ ${escape(card.area || "")}</span></button>`).join("");
    const subMessage = result.usedFallback ? "小単元の言葉に直接合うカードは見つからなかったため、関連項目のカードを表示しています。" : terms && terms.length ? `「${escape(terms.join("・"))}」に近い語を含むカードです。` : "カード内の「関連項目」に記された候補を表示しています。";
    results.innerHTML = `<h3>${escape(title)}：${result.matches.length}件</h3><p>${subMessage}<br>関連項目例：${escape(itemNames || "未設定")}。指導計画に用いる項目は、本人の実態をもとに確認してください。</p>${rows ? `<div class="sa-card-list">${rows}</div>` : `<div class="sa-empty">この項目に関連付けられたカードはまだありません。別の単元やキーワードでも探してください。</div>`}`;
    results.hidden = false;
    results.scrollIntoView({behavior:"smooth",block:"nearest"});
  }

  document.addEventListener("click", (event) => {
    const itemButton = event.target.closest("[data-sa-item]");
    if (itemButton) {
      const item = byCode.get(itemButton.dataset.saItem);
      if (item) showResults(`${item.id} ${item.short}`, [item.code]);
      return;
    }
    const subButton = event.target.closest("[data-sa-subunit]");
    if (subButton) {
      const [unitIndex, subIndex] = subButton.dataset.saSubunit.split("-").map(Number);
      const unit = units[unitIndex], sub = unit && unit.sub[subIndex];
      if (unit && sub) showResults(`${unit.title}｜${sub[0]}`, sub[1], sub[2]);
      return;
    }
    const unitButton = event.target.closest("[data-sa-unit]");
    if (unitButton) {
      const unit = units[Number(unitButton.dataset.saUnit)];
      if (unit) showResults(unit.title, [...new Set(unit.items)]);
      return;
    }
    const cardButton = event.target.closest("[data-sa-card]");
    if (cardButton) {
      const card = cards.find((candidate) => candidate.id === cardButton.dataset.saCard);
      const input = document.getElementById("query-input"), form = document.getElementById("search-form");
      if (!card || !input || !form) return;
      if (typeof window.nav === "function") window.nav("search");
      input.value = card.title;
      const area = document.getElementById("area-input"); if (area) area.value = "すべて";
      const strength = document.getElementById("strength-input"); if (strength) strength.value = "";
      const burden = document.getElementById("burden-input"); if (burden) burden.value = "";
      form.requestSubmit();
    }
  });
})();
