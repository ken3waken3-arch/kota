(() => {
  "use strict";
  const RELEASE = "1.8.57";
  if (window.__jiritsuPracticeEvidenceV1857) return;
  const form = document.getElementById("record-editor");
  const recordItems = document.getElementById("record-items");
  if (!form || !recordItems || typeof DATA === "undefined" || !Array.isArray(DATA)) return;
  window.__jiritsuPracticeEvidenceV1857 = true;

  const WISC_URL = "https://www.nichibun.co.jp/seek/kensa/wisc5.html";
  const escape = (value) => String(value == null ? "" : value).replace(/[&<>"']/g, (c) => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  }[c]));
  const profileNames = [
    ["言語理解", ["語彙","言葉","説明","指示","文","読む","音読","聞く"]],
    ["視空間", ["図","見本","位置","並び","地図","空間","形","配置"]],
    ["流動性推理", ["関係","規則","比較","数","推論","例題","式"]],
    ["ワーキングメモリー", ["指示","手順","覚え","忘れる","順番","一つずつ","メモ","見通し"]],
    ["処理速度", ["板書","書字","写す","時間","ノート","量","転記","書く"]],
    ["知覚推理・その他", []]
  ];
  const roleLabels = {
    strength: "本人の強みを生かす観点",
    observe: "負担の仮説として観察"
  };
  const responseLabels = {
    easier: "取り組みやすい・続けたい",
    same: "変化はまだ分からない",
    burden: "負担・中断希望",
    unknown: "まだ確認していない"
  };
  const contextLabels = {
    reading: "国語・英語などの読み書き・言語",
    math: "算数・数学",
    science: "理科・実験",
    social: "社会・地図・年表",
    pe: "体育・運動",
    practical: "技術・家庭などの作業",
    group: "集団活動・SST",
    transition: "日課・切り替え",
    other: "その他"
  };
  const nextSupportLabels = {
    visual:"手順・ゴールを見える形にする",
    reduce:"量や手順を小さくする",
    model:"見本・具体物を加える",
    instruction:"指示を短く・一つずつにする",
    environment:"場所・刺激・時間を調整する",
    choice:"本人と選択・相談して決める",
    regulation:"休憩・切替の手掛かりを用意する",
    repeat:"同じ条件でもう一度反応を見る"
  };
  const supportTypeLabels = {
    visual:"視覚・図の手掛かり",
    model:"見本・具体物",
    chunk:"手順・課題を小分け",
    instruction:"短く具体的な説明",
    environment:"環境・刺激・場所調整",
    choice:"本人の選択・相談",
    regulation:"休憩・切り替え",
    movement:"動作・操作を使う",
    communication:"確認・伝え方の支援",
    other:"その他"
  };
  const sharedConsentKey = "jiritsu.sharedPracticeConsent.v2";
  function sharedConsentEnabled() {
    try { return localStorage.getItem(sharedConsentKey) === "yes"; } catch (_) { return false; }
  }
  const profileWords = {
    "言語理解": ["語彙","言葉","説明","指示","文","読む","音読","聞く"],
    "視空間": ["図","見本","位置","並び","地図","空間","形","配置"],
    "流動性推理": ["関係","規則","比較","数","推論","例題","式"],
    "ワーキングメモリー": ["指示","手順","覚え","忘れる","順番","一つずつ","メモ","見通し"],
    "処理速度": ["板書","書字","写す","時間","ノート","量","転記","書く"],
    "知覚推理・その他": []
  };

  const style = document.createElement("style");
  style.textContent = `
    #practice-evidence-fields{margin:14px 0;padding:13px;border:1px solid #d8e6df;border-radius:12px;background:#f7fbf8}
    #practice-evidence-fields h3{margin:0 0 6px;color:#174f48;font-size:15px}
    #practice-evidence-fields p{margin:6px 0;color:#526762;font-size:12px;line-height:1.6}
    .pe-quick{margin:4px 0 8px;color:#526762;font-size:12px;line-height:1.5}
    .pe-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:10px 0}
    .pe-grid label,.pe-field label{display:block;font-size:12px;font-weight:700;color:#405850;margin-bottom:4px}
    .pe-select{min-height:40px;width:100%;border:1px solid #cadbd3;border-radius:8px;padding:8px;background:#fff;color:#243c35;font:inherit;font-size:13px}
    .pe-profile{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:9px}
    .pe-profile-row{display:grid;grid-template-columns:1fr;gap:4px;padding:8px;border:1px solid #e1eae5;border-radius:8px;background:#fff}
    .pe-profile-row strong{font-size:12px;color:#31574d}
    .pe-details{margin-top:10px;padding:8px 10px;border:1px solid #dce7e1;border-radius:9px;background:#fff}
    .pe-details summary{cursor:pointer;font-size:12px;font-weight:750;color:#28564b}
    .pe-privacy{padding:9px 10px;border-radius:8px;background:#fff5e4;color:#6d5734!important}
    #practice-learning{margin:14px 0;padding:14px;border:1px solid #cadfd4;border-radius:12px;background:#f7fbf8}
    #practice-learning h3{margin:0;color:#174f48;font-size:15px}
    .pe-summary{margin:10px 0;padding:10px;border-radius:9px;background:#fff;line-height:1.65}
    .pe-summary p{margin:5px 0;font-size:12px}
    .pe-suggestion{padding:10px;border-left:4px solid #86b7a4;background:#fff;border-radius:7px;font-size:13px;line-height:1.65}
    .pe-card-list{display:grid;gap:8px;margin-top:8px}
    .pe-card{padding:9px;border:1px solid #dce7e1;border-radius:8px;background:#fff}
    .pe-card h4{margin:0 0 4px;font-size:13px;color:#174f48}
    .pe-card p{margin:4px 0;color:#53645e;font-size:11px;line-height:1.55}
    .pe-meta{margin-top:8px;padding-top:7px;border-top:1px dashed #d5e0da;color:#4c6259;font-size:11px;line-height:1.6}
    .pe-actions{display:flex;flex-wrap:wrap;gap:7px;margin-top:9px}
    .pe-button{min-height:36px;border:1px solid #9fc9b9;border-radius:8px;background:#fff;color:#18564a;padding:7px 10px;font:inherit;font-size:12px;font-weight:700;cursor:pointer}
    .pe-button.primary{background:#17695a;color:#fff;border-color:#17695a}
    .pe-caution{margin-top:8px;color:#715a38;font-size:11px;line-height:1.6}
    #shared-practice-panel{margin:12px 0;padding:12px;border:1px solid #d5e5dc;border-radius:11px;background:#f8fbf8}
    #shared-practice-panel h3{margin:0 0 6px;color:#174f48;font-size:15px}
    #shared-practice-panel p{margin:6px 0;color:#53645e;font-size:12px;line-height:1.6}
    .pe-share-check{display:flex;align-items:flex-start;gap:8px;margin:10px 0;font-size:13px;font-weight:700;color:#28564b}
    .pe-share-check input{margin-top:4px}
    #shared-practice-content{padding:9px;margin-top:8px;border-radius:8px;background:#fff;color:#415850;font-size:12px;line-height:1.65}
    #shared-practice-content ul{margin:5px 0;padding-left:20px}
    @media(max-width:600px){.pe-grid,.pe-profile{grid-template-columns:1fr}#practice-evidence-fields,#practice-learning,#shared-practice-panel{padding:11px}}
  `;
  document.head.appendChild(style);

  const fieldBlock = document.createElement("section");
  fieldBlock.id = "practice-evidence-fields";
  fieldBlock.innerHTML =
    "<h3>追加情報（必要なときだけ）</h3>" +
    "<p class='pe-quick'>最初は下の4項目だけで記録できます。カードや詳しい条件は後から追加できます。</p>" +
    '<div class="pe-field"><label for="practice-response">本人の反応</label><select id="practice-response" class="pe-select">' +
      Object.entries(responseLabels).map(([k,v]) => '<option value="'+escape(k)+'"'+(k==="unknown"?' selected':'')+'>'+escape(v)+'</option>').join("") +
    "</select></div>" +
    '<details class="pe-details"><summary>詳しい条件を記録（必要なときだけ）</summary>' +
      '<p class="pe-privacy">名前・学校名・診断名・WISC得点や報告書本文は入力しないでください。検査プロフィールは仮説のメモにとどめ、本人の反応・希望と授業で見た事実を優先します。</p>' +
      '<div class="pe-more-fields"></div>' +
      '<div class="pe-grid">' +
        '<div class="pe-field"><label for="practice-next-support">次に試す調整（任意・選択式）</label><select id="practice-next-support" class="pe-select"><option value="">まだ選ばない</option>'+Object.entries(nextSupportLabels).map(([k,v]) => '<option value="'+escape(k)+'">'+escape(v)+'</option>').join("")+'</select><p class="pe-quick">共有に同意した場合も、この分類だけが集計されます。</p></div>' +
        '<div class="pe-field"><label for="practice-case-key">匿名事例記号（記録をまとめる時だけ）</label><select id="practice-case-key" class="pe-select"><option value="">この記録だけ</option>'+["A","B","C","D","E","F","G","H","I","J"].map((x)=>'<option value="事例'+x+'">事例'+x+'</option>').join("")+'</select></div>' +
        '' +
        '<div class="pe-field"><label for="practice-test-version">検査の版（任意・得点は記録しない）</label><select id="practice-test-version" class="pe-select"><option value="">記録しない</option><option value="WISC-IV">WISC-IV</option><option value="WISC-V-16">WISC-V（16検査版）</option><option value="WISC-V-21">WISC-V（21検査版）</option><option value="other">その他・不明</option></select></div>' +
      '</div>' +
      '<details class="pe-details"><summary>検査プロフィールの見方を記録（任意・得点入力なし）</summary>' +
        '<p>領域だけで指導を決めず、授業で見たことと本人の希望に合わせて確認します。</p>' +
        '<div class="pe-profile">'+profileNames.map(([name])=>'<div class="pe-profile-row"><strong>'+escape(name)+'</strong><select class="pe-select" data-profile-domain="'+escape(name)+'"><option value="">今回は参照しない</option><option value="strength">'+escape(roleLabels.strength)+'</option><option value="observe">'+escape(roleLabels.observe)+'</option></select></div>').join("")+'</div>' +
        '<p><a href="'+WISC_URL+'" target="_blank" rel="noopener">検査の構成は発行元の案内を確認</a>。報告書の解釈は実施者・専門職と確認してください。</p>' +
      '</details>' +
    '</details>';
  const sharedPanel = document.createElement("section");
  sharedPanel.id = "shared-practice-panel";
  sharedPanel.className = "panel";
  sharedPanel.innerHTML =
    "<details><summary>みんなの実践データに協力する（任意）</summary><h3>共有された実践パターン</h3>" +
    "<p>詳しい記録はこの端末に保存されます。共有に同意した時だけ、標準カード・場面・支援の種類・選択式の反応などを集計します。</p>" +
    '<p class="pe-quick">共有は任意です。直近90日の報告が5件以上あるカード別の傾向と、場面×支援の組み合わせが全員に表示されます。報告数は人数や効果を表しません。</p>' +
    '<label class="pe-share-check"><input type="checkbox" id="practice-share-consent"><span>これから保存する記録の一部を、選択式の共通集計に共有する</span></label>' +
    '<div id="shared-practice-classification" hidden>' +
      '<p class="pe-quick">場面と今回試した支援を選ぶと、場面別パターンにも加わります。未選択なら、カード別集計のみです。自由記述や検査情報は送信しません。</p>' +
      '<div class="pe-grid">' +
        '<div class="pe-field"><label for="practice-context">場面（選択式）</label><select id="practice-context" class="pe-select"><option value="">未選択</option>'+Object.entries(contextLabels).map(([k,v])=>'<option value="'+escape(k)+'">'+escape(v)+'</option>').join("")+'</select></div>' +
        '<div class="pe-field"><label for="practice-support-type">今回試した支援の種類</label><select id="practice-support-type" class="pe-select"><option value="">未選択</option>'+Object.entries(supportTypeLabels).map(([k,v])=>'<option value="'+escape(k)+'">'+escape(v)+'</option>').join("")+'</select></div>' +
      '</div>' +
    '</div>' +
    "<p>自由記述・氏名・学校名・事例記号・WISC等の検査情報は送信しません。既存記録はさかのぼって送信されません。共有をオフにすると今後の送信を止めます。</p>" +
    '<details><summary>共有内容・保存期間・集計を見る</summary><p>送られるのは選択式の一部です。個人の記録本文・自由記述・検査情報は送信しません。表示基準は5件以上です。</p><div id="shared-practice-content">カードを選ぶとオンラインで確認します。</div></details></details>';
  const dateLabel = form.querySelector('label[for="record-date"]');
  const dateInput = document.getElementById("record-date");
  const cardFieldLabel = form.querySelector('label[for="record-card"]');
  const cardSelect = document.getElementById("record-card");
  const burdenLabel = form.querySelector('label[for="record-burden"]');
  const burdenScale = form.querySelector(".scale");
  const moreFields = fieldBlock.querySelector(".pe-more-fields");
  const responseField = fieldBlock.querySelector(".pe-field");
  if (moreFields) {
    if (cardFieldLabel && cardSelect) moreFields.append(cardFieldLabel, cardSelect);
    if (dateLabel && dateInput) moreFields.append(dateLabel, dateInput);
    if (burdenLabel && burdenScale) moreFields.append(burdenLabel, burdenScale);
    if (responseField) moreFields.append(responseField);
  }
  if (dateInput) {
    const now = new Date();
    dateInput.value = dateInput.value || [now.getFullYear(),String(now.getMonth()+1).padStart(2,"0"),String(now.getDate()).padStart(2,"0")].join("-");
  }

  const fieldNodes = [
    ["record-scene", "場面・困り", "例：体育で、順番を待つのがむずかしい"],
    ["record-action", "試した支援", "例：「次にすること」を絵で見せた"],
    ["record-note", "本人の反応", "見たこと・本人の言葉を一言"],
    ["record-next", "次に試すこと", "例：次も同じ絵を使って様子を見る"]
  ];
  const submitRow = form.querySelector(".actionrow");
  fieldNodes.forEach(([id, labelText, placeholder]) => {
    const input = document.getElementById(id);
    const label = form.querySelector('label[for="'+id+'"]');
    if (!input || !label || !submitRow) return;
    const field = document.createElement("div");
    field.className = "pe-field";
    label.textContent = labelText;
    input.placeholder = placeholder;
    if (id === "record-scene" || id === "record-action") input.required = true;
    field.append(label, input);
    submitRow.before(field);
  });
  const sceneInput = document.getElementById("record-scene");
  const actionInput = document.getElementById("record-action");
  const observationInput = document.getElementById("record-note");
  const nextFieldInput = document.getElementById("record-next");
  if (sceneInput) sceneInput.rows = 1;
  if (actionInput) actionInput.rows = 2;
  if (observationInput) observationInput.rows = 2;
  if (nextFieldInput) nextFieldInput.rows = 1;
  if (submitRow) submitRow.before(fieldBlock);
  fieldBlock.insertAdjacentElement("afterend", sharedPanel);
  const consentBox = document.getElementById("practice-share-consent");
  const classificationFields = document.getElementById("shared-practice-classification");
  if (consentBox) consentBox.checked = sharedConsentEnabled();
  if (classificationFields) classificationFields.hidden = !sharedConsentEnabled();
  const recordNotice = document.querySelector("#view-records .notice");
  if (recordNotice) recordNotice.textContent = "実践記録本文はこの端末内だけに保存されます。共通集計は別のチェックに同意した時だけ、選択式の一部を送ります。";
  const note = document.getElementById("record-note");
  if (note) {
    note.placeholder = "例：絵を見て待つ場所に戻った。「次が分かった」と話した";
    const noteLabel = form.querySelector('label[for="record-note"]');
    if (noteLabel) noteLabel.textContent = "本人の反応（任意・一言）";
  }
  const recordsSubtitle = document.querySelector("#view-records .sub");
  if (recordsSubtitle) recordsSubtitle.textContent = "支援を試す → 本人の反応を見る → 次の一手を一つ決める。";
  const formSubtitle = document.querySelector("#record-form .section-sub");
  if (formSubtitle) formSubtitle.textContent = "場面・困り／試した支援／本人の反応／次に試すこと。まずは一言ずつで十分です。支援カードや詳しい条件は必要なときだけ開けます。";
  const actionLabel = form.querySelector('label[for="record-action"]');
  if (actionLabel) actionLabel.textContent = "今回試した支援";
  const cardLabel = form.querySelector('label[for="record-card"]');
  if (cardLabel) cardLabel.textContent = "使った支援カード（任意）";
  const nextLabel = form.querySelector('label[for="record-next"]');
  if (nextLabel) nextLabel.textContent = "次に試すこと（1つだけ・任意）";
  const nextInput = document.getElementById("record-next");
  if (nextInput) nextInput.placeholder = "例：次は手順を2つに分ける";
  const responseSelect = document.getElementById("practice-response");
  if (responseSelect && !responseSelect.value) responseSelect.value = "unknown";

  const sharedResponseLabels = {
    easier:"取り組みやすい反応",
    same:"変化はまだ分からない反応",
    burden:"負担・中断希望を示す反応"
  };
  const sharedContent = document.getElementById("shared-practice-content");
  const sharedDetails = sharedPanel.querySelector("details");
  const sharedCardSelect = document.getElementById("record-card");
  function sharedBand(value) {
    return typeof value === "string" && /^(?:5[–-]9件|10[–-]19件|20件以上|5件以上|10件以上)$/.test(value) ? value : "";
  }
  async function loadSharedPractice(cardId) {
    if (!sharedContent) return;
    if (!cardId) { sharedContent.textContent = "支援カードを選ぶと、表示条件を満たした共通集計を確認できます。"; return; }
    sharedContent.textContent = "共通集計を読み込んでいます…";
    try {
      const response = await fetch("/api/practice-insights?cardId="+encodeURIComponent(cardId), {
        method:"GET", credentials:"omit", cache:"no-store", headers:{"Accept":"application/json"}
      });
      const data = await response.json();
      if (response.status === 400) {
        sharedContent.textContent = "共通集計は標準カードだけが対象です。端末内のユーザー追加カードも通常どおり使えます。";
        return;
      }
      if (!response.ok || data.available !== true) {
        sharedContent.textContent = "共通集計は準備中です。端末内の記録はそのまま使えます。"
        return;
      }
      if (!data.result) {
        sharedContent.textContent = "このカードは、直近90日の匿名報告が表示基準（5件以上）に達していません。";
        return;
      }
      const reports = sharedBand(data.result.reportBand);
      const responseLines = Object.entries(data.result.responseBands || {})
        .filter((entry) => sharedBand(entry[1]))
        .map((entry) => "<li>"+escape(sharedResponseLabels[entry[0]] || "反応")+"："+escape(sharedBand(entry[1]))+"</li>")
        .join("");
      const nextLines = (Array.isArray(data.result.nextSupportBands) ? data.result.nextSupportBands : [])
        .filter((item) => item && sharedBand(item.band))
        .map((item) => "<li>"+escape(item.label || "調整区分")+"："+escape(sharedBand(item.band))+"</li>")
        .join("");
      const patternLines = (Array.isArray(data.result.patterns) ? data.result.patterns : [])
        .filter((item) => item && sharedBand(item.reportBand))
        .map((item) => {
          const responses = Object.entries(item.responseBands || {})
            .filter((entry) => sharedBand(entry[1]))
            .map((entry) => escape(sharedResponseLabels[entry[0]] || "反応")+" "+escape(sharedBand(entry[1])))
            .join("・");
          return "<li><b>"+escape(contextLabels[item.context] || "場面")+" × "+escape(supportTypeLabels[item.supportType] || "支援の種類")+"</b>："+escape(sharedBand(item.reportBand))+(responses ? "<br><small>選択式の反応："+responses+"</small>" : "")+"</li>";
        })
        .join("");
      sharedContent.innerHTML =
        "<p><b>直近90日の報告："+escape(reports)+"</b>（報告回数であり、人数ではありません）</p>" +
        (patternLines ? "<p>場面×支援の組み合わせ（報告数順・各組み合わせ5件以上）</p><ul>"+patternLines+"</ul>" : "<p>場面×支援の組み合わせは、表示基準に達していません。</p>") +
        (responseLines ? "<p>カード単位の選択式反応</p><ul>"+responseLines+"</ul>" : "<p>カード単位の反応の内訳は表示基準に達していません。</p>") +
        (nextLines ? "<p>次に試す調整として選ばれた区分（実施結果ではありません）</p><ul>"+nextLines+"</ul>" : "") +
        "<p>報告数は人気・利用者数・支援の効果を表しません。本人の希望・負担・安全と実際の様子を確かめて判断してください。</p>";
    } catch (_) {
      sharedContent.textContent = "オンライン時に共通集計を確認できます。端末内の記録はオフラインでも保存されます。";
    }
  }
  if (sharedCardSelect) {
    sharedCardSelect.addEventListener("change", () => {
      if (sharedDetails && sharedDetails.open) loadSharedPractice(sharedCardSelect.value);
    });
  }
  if (sharedDetails) sharedDetails.addEventListener("toggle", () => {
    if (sharedDetails.open && sharedCardSelect) loadSharedPractice(sharedCardSelect.value);
  });
  if (consentBox) consentBox.addEventListener("change", () => {
    try { localStorage.setItem(sharedConsentKey, consentBox.checked ? "yes" : "no"); } catch (_) {}
    if (classificationFields) classificationFields.hidden = !consentBox.checked;
  });
  async function sharePracticeOutcome(entry) {
    if (!sharedConsentEnabled() || !navigator.onLine || !entry || !entry.card) return;
    if (!["easier","same","burden"].includes(entry.response)) return;
    const key = "jiritsu.sharedPracticeSent."+new Date().toISOString().slice(0,10)+"."+entry.card;
    try { if (localStorage.getItem(key) === "yes") return; localStorage.setItem(key, "pending"); } catch (_) { return; }
    try {
      const report = {cardId:entry.card,response:entry.response,nextSupport:entry.nextSupport || "none"};
      if (entry.context && entry.supportType) {
        report.context = entry.context;
        report.supportType = entry.supportType;
      }
      const response = await fetch("/api/practice-insights", {
        method:"POST", credentials:"omit", cache:"no-store", keepalive:true,
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify(report)
      });
      if (!response.ok) { try { localStorage.removeItem(key); } catch (_) {} return; }
      try { localStorage.setItem(key,"yes"); } catch (_) {}
      if (sharedDetails && sharedDetails.open) loadSharedPractice(entry.card);
    } catch (_) { try { localStorage.removeItem(key); } catch (__) {} }
  }

  function currentProfile() {
    return Array.from(form.querySelectorAll("[data-profile-domain]"))
      .map((node) => ({ domain: node.dataset.profileDomain, focus: node.value }))
      .filter((item) => item.focus === "strength" || item.focus === "observe");
  }
  function profileDescription(profile) {
    return (profile || []).map((item) => `${item.domain}（${roleLabels[item.focus] || "今回参照"}）`).join("、");
  }
  function latestProfile(entries) {
    for (const entry of entries || []) {
      if (Array.isArray(entry.profile) && entry.profile.length) return entry.profile;
    }
    return [];
  }
  function sourceFor(card) {
    const source = card && card.source ? escape(card.source) : "出典情報なし";
    return `<p><b>参考元カード：</b>${escape(card ? card.title : "未設定")}</p><p><b>出典：</b>${source}</p>`;
  }
  function sameCaseLogs(caseKey) {
    return (Array.isArray(state.logs) ? state.logs : []).filter((entry) => entry && entry.caseKey === caseKey);
  }
  function cardText(card) {
    return [card.title,card.area,card.keywords,card.scene,card.checks,card.helps,card.goal].flat().filter(Boolean).join(" ").toLocaleLowerCase("ja");
  }
  function relatedCards(profile, sourceId) {
    const terms = Array.from(new Set((profile || []).flatMap((item) => profileWords[item.domain] || [])));
    if (!terms.length) return [];
    return DATA.filter((card) => card && !card.userDefined && card.id !== sourceId)
      .map((card) => ({ card, hits: terms.filter((term) => cardText(card).includes(term)) }))
      .filter((item) => item.hits.length && item.card.source)
      .sort((a,b) => b.hits.length-a.hits.length || a.card.title.localeCompare(b.card.title,"ja"))
      .slice(0,4);
  }
  function ensureInsightPanel() {
    let panel = document.getElementById("practice-learning");
    if (!panel) {
      panel = document.createElement("section");
      panel.id = "practice-learning";
      panel.className = "panel";
      recordItems.insertAdjacentElement("afterend", panel);
    }
    return panel;
  }
  function renderPracticeInsights() {
    if (!recordItems || typeof state === "undefined" || !Array.isArray(state.logs)) return;
    const panel = ensureInsightPanel();
    const entries = state.logs.filter((entry) => entry && typeof entry === "object");
    if (!entries.length) {
      panel.innerHTML = "<h3>次の一手</h3><p>場面・困りと、試した支援、本人の反応を短く記録します。保存先はこの端末です。</p>";
      return;
    }
    const latest = entries[0];
    if (!latest.card) {
      panel.innerHTML = "<h3>次の一手</h3><p><b>場面・困り：</b>"+escape(latest.scene || "（未記入）")+"</p><div class='pe-suggestion'><b>次回：</b>"+escape(String(latest.next || "").trim() || "本人の反応を確かめ、変える条件を一つだけ決めます。")+"</div><p class='pe-caution'>記録だけで効果や原因は断定しません。</p>";
      return;
    }
    const sourceCard = typeof getCard === "function" ? getCard(latest.card) : DATA.find((card) => card.id === latest.card);
    const title = sourceCard ? sourceCard.title : (latest.title || "選んだ支援");
    const sameCard = entries.filter((entry) => entry.card === latest.card);
    const counts = { easier:0, same:0, burden:0, unknown:0 };
    sameCard.forEach((entry) => { if (Object.prototype.hasOwnProperty.call(counts,entry.response)) counts[entry.response]++; else counts.unknown++; });
    let defaultNext = "次回は本人の反応を一つ具体的に見て、変える条件を一つだけ決めます。";
    if (latest.response === "burden") defaultNext = "本人の希望と安全を確かめ、同じ方法を続ける前に課題量・手掛かり・環境のどれか一つを調整します。";
    else if (latest.response === "easier") defaultNext = "本人に続けたいかを確認し、同じ条件でもう一度試して反応を見ます。";
    const nextText = String(latest.next || "").trim() || defaultNext;
    const burdenNote = latest.response === "burden"
      ? "<p class='pe-caution'>負担や中断希望がある時は、同じ方法の継続を目標にしません。</p>"
      : "";
    const profile = latestProfile(entries);
    const matched = relatedCards(profile, sourceCard && sourceCard.id);
    const cardsHtml = matched.length
      ? "<h4>詳しく見るカード候補</h4><div class='pe-card-list'>" +
        matched.map(({card,hits}) => "<article class='pe-card'><h4>"+escape(card.title)+"</h4><p>"+escape(card.area)+"・手掛かり："+escape(hits.join("・"))+"</p><button type='button' class='pe-button' data-practice-pick-card='"+escape(card.id)+"'>このカードを次回に選ぶ</button></article>").join("") +
        "</div>"
      : (profile.length ? "<p>プロフィールの語に結び付くカード候補は見つかりませんでした。通常のカード検索も使えます。</p>" : "");
    const bySourceCard = entries.filter((entry) => entry.card === latest.card && entry.caseKey);
    const caseCount = new Set(bySourceCard.map((entry) => entry.caseKey)).size;
    const enoughForDraft = bySourceCard.length >= 3 && caseCount >= 2 && sourceCard && !sourceCard.userDefined;
    const draftHtml = enoughForDraft
      ? "<div class='pe-actions'><button type='button' class='pe-button primary' data-practice-create-card='"+escape(sourceCard.id)+"'>匿名記録からカード案を作る</button></div><p class='pe-caution'>未検証の案をこの端末に保存します。全利用者には公開しません。</p>"
      : "<p>カード案は、同じ支援カードの記録が3件以上・2つ以上の匿名事例記号に達すると作れます。現在："+bySourceCard.length+"件・"+caseCount+"事例。</p>";
    const profileText = profile.length ? "<p>直近の記録にあるプロフィール："+escape(profileDescription(profile))+"</p>" : "";
    panel.innerHTML =
      "<h3>次の一手</h3>" +
      "<p class='pe-quick'>最新の記録："+escape(title)+"</p>" +
      "<div class='pe-suggestion'><b>次回：</b>"+escape(nextText)+"</div>" +
      burdenNote +
      "<details class='pe-details'><summary>詳しく振り返る・カード案（任意）</summary>" +
        "<p>同じカードの記録："+sameCard.length+"件（取り組みやすい "+counts.easier+"・まだ不明 "+(counts.same+counts.unknown)+"・負担 "+counts.burden+"）。記録だけで効果や原因は断定しません。</p>" +
        profileText + cardsHtml +
        "<h4>自分の実践からカード案</h4>" + draftHtml +
      "</details>";
    panel.querySelectorAll("[data-practice-pick-card]").forEach((button) => button.addEventListener("click", () => {
      const card = typeof getCard === "function" ? getCard(button.dataset.practicePickCard) : DATA.find((item) => item.id === button.dataset.practicePickCard);
      if (!card) return;
      const select = document.getElementById("record-card");
      if (select) select.value = card.id;
      const action = document.getElementById("record-action");
      if (action && !action.value.trim()) action.value = (card.helps || [])[0] || "";
      const target = document.getElementById("record-form");
      if (target) target.scrollIntoView({behavior:"smooth",block:"start"});
    }));
    panel.querySelectorAll("[data-practice-create-card]").forEach((button) => button.addEventListener("click", () => createPracticeDraft(button.dataset.practiceCreateCard)));
  }
  function renderRecordMeta() {
    const items = recordItems.querySelectorAll(":scope > .record-item");
    items.forEach((item,index) => {
      const log = state.logs[index];
      if (!log) return;
      const old = item.querySelector(".pe-meta"); if (old) old.remove();
      const tags = [];
      if (contextLabels[log.context]) tags.push(escape(contextLabels[log.context]));
      if (responseLabels[log.response]) tags.push(escape(responseLabels[log.response]));
      if (tags.length) {
        const meta = document.createElement("div");
        meta.className = "pe-meta";
        meta.textContent = "反応："+tags.join("・");
        item.appendChild(meta);
      }
    });
  }
  const burdenRange=document.getElementById("record-burden");
  if (burdenRange) {
    burdenRange.dataset.touched="false";
    burdenRange.addEventListener("input",()=>{burdenRange.dataset.touched="true";});
  }
  const originalRenderRecords=window.renderRecords;
  if(typeof originalRenderRecords==="function"&&!originalRenderRecords.__practiceEvidenceV1857){
    const enhancedRenderRecords=function(){originalRenderRecords.apply(this,arguments);renderRecordMeta();renderPracticeInsights();};
    enhancedRenderRecords.__practiceEvidenceV1857=true;
    window.renderRecords=enhancedRenderRecords;
  }
  function savePracticeRecord(event) {
    event.preventDefault();
    event.stopImmediatePropagation();
    const cardId=document.getElementById("record-card").value;
    const card=cardId?(typeof getCard==="function"?getCard(cardId):DATA.find((entry)=>entry.id===cardId)):null;
    const scene=document.getElementById("record-scene").value.trim();
    const action=document.getElementById("record-action").value.trim();
    if(!scene){if(typeof toast==="function")toast("場面・困りを一言で入力してください");document.getElementById("record-scene").focus();return;}
    if(!action){if(typeof toast==="function")toast("試した支援を一言で入力してください");document.getElementById("record-action").focus();return;}
    const burdenInput=document.getElementById("record-burden");
    const entry={
      date:document.getElementById("record-date").value||new Date().toISOString().slice(0,10),
      card:card?card.id:"",
      title:card?card.title:"実践記録",
      scene,action,
      nextSupport:document.getElementById("practice-next-support").value,
      burden:burdenInput&&burdenInput.dataset.touched==="true"?Number(burdenInput.value):null,
      note:document.getElementById("record-note").value.trim(),
      next:document.getElementById("record-next").value.trim(),
      caseKey:document.getElementById("practice-case-key").value,
      context:document.getElementById("practice-context").value,
      supportType:document.getElementById("practice-support-type").value,
      response:document.getElementById("practice-response").value,
      testVersion:document.getElementById("practice-test-version").value,
      profile:currentProfile()
    };
    state.logs.unshift(entry);
    if(typeof save==="function")save();
    sharePracticeOutcome(entry);
    const insightPanel=document.getElementById("practice-learning");
    if(insightPanel&&entry.caseKey)insightPanel.dataset.selectedCase=entry.caseKey;
    if(typeof window.renderRecords==="function")window.renderRecords();
    document.getElementById("record-scene").value="";
    document.getElementById("record-action").value="";
    document.getElementById("record-note").value="";
    document.getElementById("record-next").value="";
    document.getElementById("practice-case-key").value="";
    document.getElementById("practice-context").value="";
    document.getElementById("practice-support-type").value="";
    document.getElementById("practice-test-version").value="";
    form.querySelectorAll("[data-profile-domain]").forEach((node)=>{node.value="";});
    document.getElementById("record-burden").value="5";
    document.getElementById("record-burden").dataset.touched="false";
    const burdenScore=document.getElementById("record-score");
    if(burdenScore)burdenScore.textContent="5";
    document.getElementById("practice-response").value="unknown";
    document.getElementById("practice-next-support").value="";
    document.getElementById("record-date").value=[new Date().getFullYear(),String(new Date().getMonth()+1).padStart(2,"0"),String(new Date().getDate()).padStart(2,"0")].join("-");
    if(typeof toast==="function")toast("実践記録を端末内に保存しました");
  }
  document.addEventListener("submit",(event)=>{
    if(event.target!==form)return;
    savePracticeRecord(event);
  },true);

  document.addEventListener("click",(event)=>{
    const exportButton=event.target.closest && event.target.closest('[data-act="export"]');
    if(!exportButton)return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const message="バックアップJSONには日付、自由記述、匿名事例記号、検査プロフィールのメモが含まれます。氏名や得点を記録していなくても、内容を確認してから保存・共有してください。端末内で保管します。続けますか？";
    if(window.confirm(message)&&typeof window.exportAll==="function")window.exportAll();
  },true);

  function createPracticeDraft(sourceId) {
    const sourceCard=typeof getCard==="function"?getCard(sourceId):DATA.find((card)=>card.id===sourceId);
    if(!sourceCard||sourceCard.userDefined)return;
    const entries=state.logs.filter((entry)=>entry&&entry.card===sourceId&&entry.caseKey);
    const cases=new Set(entries.map((entry)=>entry.caseKey));
    if(entries.length<3||cases.size<2){if(typeof toast==="function")toast("匿名記録が3件・2事例に達した時に候補を作れます");return;}
    const counts={easier:0,same:0,burden:0,unknown:0};
    entries.forEach((entry)=>{if(Object.prototype.hasOwnProperty.call(counts,entry.response))counts[entry.response]++;else counts.unknown++;});
    const helps=[];
    if(counts.easier)helps.push("本人が使いやすいと示した回の場面・支援・希望を一つずつ確かめ、その条件を本人と次回に選ぶ");
    if(counts.same||counts.unknown)helps.push("変化がまだ分からない記録は結論を急がず、次回に本人の反応を確かめる方法を決める");
    if(counts.burden)helps.push("負担増・中断希望があった時は、同じ方法の継続を目標にせず、課題・提示・環境の一つを調整するか、別の方法を本人と選ぶ");
    helps.push("検査プロフィールは観察の仮説にとどめ、本人の反応・希望・授業中の条件と照らす");
    const draft={
      title:"実践から次の支援条件を考える：「"+sourceCard.title+"」の振り返り",
      area:"支援の評価・連携",
      keywords:["実践記録","支援の条件","本人の反応","負担感","次の調整",sourceCard.title],
      scene:"同じ支援カードを使った複数の実践記録で、本人の反応や負担感が異なる時に、何を次に確かめるか整理する。",
      checks:["本人の反応・負担感と、その時の課題・提示・環境の条件を分けて確かめる","本人の希望と教師の解釈を分けて記録する","検査プロフィールだけで支援を決めず、授業中の様子と照らす"],
      helps,
      goal:"本人の反応・希望・支援を使った条件を分けて振り返り、次に確かめる一つの調整を選ぶ。",
      lesson:["【3分】本人が安心して話せる架空例か匿名記録を選び、何を確かめたいか決める","【4分】教師が「見た事実」「本人の希望」「教師の考え」「支援した条件」を分けて整理する","【7分】記録間の違いから、次に変える条件を一つ選び、本人が使う方法も相談する","【3分】別の記録でも、同じ結論に決めつけず条件を照合する","【1分】次の場面・見る反応・本人の負担を記録する"],
      measure:["本人が次に使う方法や調整を選べたか","本人の反応・負担感と支援条件を分けて記録したか","同じ条件・異なる条件を区別し、別日に確かめたか"],
      avoid:["少数の選択された記録から効果・因果・他の子どもへの一般化を断定しない","検査指標だけで支援方法や本人の力を決めつけない","本人の中断希望や負担増を成功として扱わない"],
      words:"一回ごとの反応を見て、次に確かめる条件を一つ選ぼう。",
      priority:"通常"
    };
    const existing=(state.userCards||[]).find((card)=>card.practiceDraftSourceId===sourceCard.id);
    const userCard=typeof normalizeCard==="function"?normalizeCard(draft,(state.userCards||[]).length):draft;
    userCard.source="【実践候補・未検証】参考元カード「"+sourceCard.title+"」： "+sourceCard.source+" ／ 自立活動の教科書 第1巻 pp.5–6, 28（場面・条件・本人の負担を分けて見る）／ 文部科学省「教育支援資料」『学習障害』p.290（検査結果と学校での実態を総合して検討）。実践記録の件数："+entries.length+"件・匿名事例："+cases.size+"件。個別効果・因果・一般化は未確認。";
    userCard.practiceDraftSourceId=sourceCard.id;
    userCard.practiceEvidenceSummary={recordCount:entries.length,caseCount:cases.size,responseCounts:counts,containsFreeText:false,containsCaseKeys:false,containsRawScores:false,status:"draft-unverified"};
    if(existing){const id=existing.id;Object.assign(existing,userCard,{id});}
    else {
      if((state.userCards||[]).length>=300){if(typeof toast==="function")toast("ユーザー追加カードは最大300件です");return;}
      state.userCards=state.userCards||[];state.userCards.push(userCard);
    }
    if(typeof BUILTIN_IDS!=="undefined"&&BUILTIN_IDS instanceof Set)BUILTIN_IDS.add("D06-08");
    if(typeof applyUserCards==="function")applyUserCards(state.userCards);
    if(typeof save==="function")save();
    if(typeof initCardViews==="function")initCardViews();
    if(typeof toast==="function")toast(existing?"実践候補カードを更新しました":"未検証の実践候補を端末内のユーザーカードに追加しました");
  }
  const originalInitCardViews=window.initCardViews;
  if(typeof originalInitCardViews==="function"&&!originalInitCardViews.__practiceEvidenceV1857){
    const enhancedInitCardViews=function(){originalInitCardViews.apply(this,arguments);renderRecordMeta();renderPracticeInsights();};
    enhancedInitCardViews.__practiceEvidenceV1857=true;
    window.initCardViews=enhancedInitCardViews;
  }
  const oldTopFlag=document.querySelector(".topflag");
  if(oldTopFlag)oldTopFlag.textContent="実践記録 v"+RELEASE+" · 端末内保存／共通集計は任意";
  const releaseFlag=document.querySelector(".app-release-flag");
  if(releaseFlag)releaseFlag.textContent="アプリ v"+RELEASE+" · 端末内保存";
  if(typeof window.renderRecords==="function")window.renderRecords();
  else {renderRecordMeta();renderPracticeInsights();}
})();
