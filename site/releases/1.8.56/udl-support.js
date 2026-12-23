(() => {
  "use strict";

  const view = document.getElementById("view-search");
  const hero = view?.querySelector(".hero");
  if (!hero || document.getElementById("udl-quick-guide")) return;

  const practices = [
    {
      title: "目標・流れ・見通し",
      question: "何を学び、どこまで進めばよいかが、授業中に確かめられる？",
      ideas: [
        "黒板・モニター・Classroom等、授業中に見返せる場所へ3〜5段階の流れを示し、今の場所と次の活動を見えるようにする。",
        "めあてと「できた姿」の短い例を伝え、前時の学びとのつながりを示す。",
        "予定、切替時刻、これから話す項目数を予告する。週予定・時間割・教科色分けや授業の型も、必要に応じて見える形にする。"
      ],
      cards: [
        { query: "予定表を見ても「いま何をするか」選べない", label: "予定から次の活動へ" },
        { query: "指示が長く、次の作業が始められない", label: "指示と活動の始め方" }
      ]
    },
    {
      title: "情報の提示・板書・ノート",
      question: "大切な内容が、口頭説明や板書の書き写しだけに偏っていない？",
      ideas: [
        "言葉に図・写真・実物・短い見本を組み合わせ、要点を絞って示す。",
        "文字の大きさ、UDフォント等の読みやすい書体、背景とのコントラストを見直し、板書の位置や型をそろえる。",
        "ノートの見本や配布資料を用意し、聞く時間と書き写す時間が重なりすぎないようにする。"
      ],
      cards: [
        { query: "言葉の説明より図や実物で理解できる", label: "図・実物を使う提示" },
        { query: "板書を写すと聞き逃す", label: "板書と説明の重なり" }
      ]
    },
    {
      title: "指示・教材・教室環境",
      question: "必要なものを見つけ、指示を後から確かめ、活動に取りかかれる？",
      ideas: [
        "指示を短く順序立てて出し、必要なら番号や見本を添える。宿題・準備物・予定もClassroom等で後から見返せるようにする。",
        "机上や黒板周りの不要な情報を減らし、学習用具の置き場所を決める。",
        "掲示・音・背景などの刺激は一律に決めず、学びを妨げる場面を確かめて調整する。"
      ],
      cards: [
        { query: "指示が長く、次の作業が始められない", label: "短く順序立てた指示" },
        { query: "周りの音や物が気になって集中しにくい", label: "音や視覚刺激の調整" }
      ]
    },
    {
      title: "参加・操作・表現方法",
      question: "同じ学習目標に向けて、参加や答え方を選べる？",
      ideas: [
        "実物を動かす、試す、短く話し合うなど、見る・聞く以外の活動も組み合わせる。",
        "理解を示す方法に、話す・指さす・選ぶ・書く・入力する等の選択肢を用意する。",
        "道具や手掛かりは特定の子だけのものにせず、使いたい人が選べるようにする。考えや振り返りは、希望する人が見られる形で共有する。"
      ],
      cards: [
        { query: "音読はできるが内容を説明できない", label: "理解の示し方を確かめる" },
        { query: "言葉の説明より図や実物で理解できる", label: "操作・図・実物を使う" }
      ]
    },
    {
      title: "質問・理解確認・安心",
      question: "質問しやすく、理解を一つの答え方だけで決めていない？",
      ideas: [
        "説明の後に質問時間をとり、質問カード・ペア確認など声以外の方法も選べるようにする。",
        "本人の言葉、図、指さしなどで理解を確かめる。全員の前での発表を唯一の方法にしない。",
        "結果だけでなく、使った手立てや工夫を具体的に伝える。友達の考えを共有する時も参加方法を選べるようにする。"
      ],
      cards: [
        { query: "授業中に質問するタイミングが分からない", label: "質問のタイミング" },
        { query: "困ったときに「助けて」と言えない", label: "援助を求める方法" }
      ]
    }
  ];

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const style = document.createElement("style");
  style.textContent = `
    #udl-quick-guide { margin: 0 0 18px; padding: 16px 20px; }
    #udl-quick-guide > summary { cursor: pointer; font-weight: 800; color: #0b4f4c; list-style-position: inside; }
    #udl-quick-guide > summary:focus-visible { outline: 3px solid rgba(19,112,104,.3); outline-offset: 3px; border-radius: 6px; }
    .udl-summary-note { display: inline; color: #60717a; font-size: 12px; font-weight: 600; margin-left: 8px; }
    .udl-content { margin-top: 14px; }
    .udl-intro { margin: 0 0 13px; color: #405d58; font-size: 13px; }
    .udl-sequence { display: flex; flex-wrap: wrap; gap: 6px; margin: 0 0 12px; }
    .udl-sequence span { background: #e8f4ef; border-radius: 99px; padding: 5px 9px; color: #285b53; font-size: 11px; font-weight: 750; }
    .udl-grid { display: grid; grid-template-columns: repeat(auto-fit,minmax(220px,1fr)); gap: 11px; }
    .udl-item { border: 1px solid #dce5df; border-radius: 13px; padding: 14px; background: #fff; }
    .udl-item h3 { margin: 0 0 7px; font-size: 14px; color: #174f48; }
    .udl-question { margin: 0 0 8px; font-size: 12px; font-weight: 750; line-height: 1.6; }
    .udl-item ul { margin: 0; padding-left: 18px; font-size: 12px; line-height: 1.65; }
    .udl-item li { margin: 4px 0; }
    .udl-card-links { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 11px; }
    .udl-card-link { border: 1px solid #c4ded4; background: #f5fbf8; border-radius: 9px; padding: 6px 8px; font-size: 11px; color: #0b4f4c; font-weight: 700; text-align: left; }
    .udl-card-link:hover { background: #e5f4ee; border-color: #83b9ad; }
    .udl-note { margin: 13px 0 0; padding: 10px 12px; border-radius: 10px; background: #fff8ea; color: #6d5939; font-size: 12px; }
    .udl-sources { margin-top: 10px; font-size: 11px; color: #60717a; }
    .udl-sources a { color: #0b625b; margin-right: 10px; }
    @media(max-width: 600px) {
      #udl-quick-guide { padding: 14px; }
      .udl-summary-note { display: block; margin: 3px 0 0 18px; }
      .udl-grid { grid-template-columns: minmax(0,1fr); }
    }
    @media print { #udl-quick-guide { display: none !important; } }
  `;
  document.head.appendChild(style);

  const cardsHtml = practices.map((practice) => `
    <article class="udl-item">
      <h3>${escapeHtml(practice.title)}</h3>
      <p class="udl-question">点検：${escapeHtml(practice.question)}</p>
      <ul>${practice.ideas.map((idea) => `<li>${escapeHtml(idea)}</li>`).join("")}</ul>
      <div class="udl-card-links" aria-label="関連する支援カード">
        ${practice.cards.map((card) => `<button type="button" class="udl-card-link" data-udl-query="${escapeHtml(card.query)}">関連カード：${escapeHtml(card.label)}</button>`).join("")}
      </div>
    </article>
  `).join("");

  hero.insertAdjacentHTML("afterend", `
    <details id="udl-quick-guide" class="panel">
      <summary>授業UDLの視点から手立てを探す<span class="udl-summary-note">学校共通の工夫を、5つの視点で点検</span></summary>
      <div class="udl-content">
        <p class="udl-intro">以下の5視点は、学校アンケートの項目をアプリ内で整理した案です。授業の目標を確認し、学びを妨げる条件を一つ見つけ、試す工夫を一つ選びます。全ての項目を毎時間行うチェックではありません。</p>
        <div class="udl-sequence" aria-label="授業を見直す手順"><span>目標を決める</span><span>障壁を探す</span><span>方法を選ぶ</span><span>反応を確かめる</span></div>
        <div class="udl-grid">${cardsHtml}</div>
        <p class="udl-note"><strong>個別の確認も大切です。</strong>全体への工夫が本人に役立っているか確かめ、足りない場合は本人の希望や教育的ニーズに応じた個別の配慮も検討します。掲示や服装などを一律に制限せず、学びを妨げる環境側の条件を見直してください。</p>
        <div class="udl-sources"><strong>考え方の参考：</strong><a href="https://www.mext.go.jp/content/20251009-mext-tokubetu01-000043060_03.pdf#page=8" target="_blank" rel="noopener noreferrer">文科省サイト掲載「資料　学びの道標」（授業UDの研修例）</a><a href="https://udlguidelines.cast.org/" target="_blank" rel="noopener noreferrer">CAST UDL Guidelines 3.0</a></div>
      </div>
    </details>
  `);

  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-udl-query]");
    if (!button) return;
    const input = document.getElementById("query-input");
    const form = document.getElementById("search-form");
    if (!input || !form) return;
    input.value = button.dataset.udlQuery || "";
    const area = document.getElementById("area-input");
    if (area) area.value = "すべて";
    document.getElementById("udl-quick-guide").open = false;
    form.requestSubmit();
  });
})();
