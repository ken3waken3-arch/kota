(() => {
  "use strict";
  const RELEASE = "1.8.38";
  if (window.__jiritsuPracticeEvidenceV1838) return;
  const form = document.getElementById("record-editor");
  const recordItems = document.getElementById("record-items");
  if (!form || !recordItems || typeof DATA === "undefined" || !Array.isArray(DATA)) return;
  window.__jiritsuPracticeEvidenceV1838 = true;

  const MEXT_URL = "https://www.mext.go.jp/content/20211014-mxt_tokubetu02-000018454_13.pdf#page=6";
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
    easier: "取り組みやすい・続けたいと本人が示した",
    same: "大きな変化はまだ分からない",
    burden: "負担増・中断希望が見られた",
    unknown: "本人の反応はまだ確認できていない"
  };
  const contextLabels = {
    reading: "読み書き・言語",
    math: "算数・数学",
    science: "理科・実験",
    pe: "体育・運動",
    group: "集団活動・SST",
    transition: "日課・切り替え",
    other: "その他"
  };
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
    @media(max-width:600px){.pe-grid,.pe-profile{grid-template-columns:1fr}#practice-evidence-fields,#practice-learning{padding:11px}}
  `;
  document.head.appendChild(style);

  const fieldBlock = document.createElement("section");
  fieldBlock.id = "practice-evidence-fields";
  fieldBlock.innerHTML = `
    <h3>実践の条件を残す（任意）</h3>
    <p class="pe-privacy">この記録は使っている端末のブラウザー内に保存され、自動で他の端末へ同期されません。ブラウザー内保存は暗号化された学校記録システムではありません。共有端末や校内ルールで認められない端末では記録しないでください。事例A〜Jは同じ事例の記録に同じものを使い、別の事例へ使い回さないでください。氏名・学校名・学級名・診断名・出来事から本人を特定できる情報、WISCの標準得点・下位検査得点・報告書の文章は入力しないでください。JSONバックアップには記録や自由記述も入ります。共有せず、端末の管理と校内の情報取扱いに従ってください。</p>
    <div class="pe-grid">
      <div class="pe-field"><label for="practice-case-key">匿名の事例記号</label><select id="practice-case-key" class="pe-select"><option value="">この記録だけ・集計しない</option>${["A","B","C","D","E","F","G","H","I","J"].map((x)=>`<option value="事例${x}">事例${x}</option>`).join("")}</select></div>
      <div class="pe-field"><label for="practice-context">活動場面</label><select id="practice-context" class="pe-select"><option value="">選ばない</option>${Object.entries(contextLabels).map(([k,v])=>`<option value="${k}">${escape(v)}</option>`).join("")}</select></div>
      <div class="pe-field"><label for="practice-response">本人の反応</label><select id="practice-response" class="pe-select"><option value="">まだ選ばない</option>${Object.entries(responseLabels).map(([k,v])=>`<option value="${k}">${escape(v)}</option>`).join("")}</select></div>
      <div class="pe-field"><label for="practice-test-version">検査の版（任意）</label><select id="practice-test-version" class="pe-select"><option value="">記録しない</option><option value="WISC-IV">WISC-IV</option><option value="WISC-V-16">WISC-V（16検査版）</option><option value="WISC-V-21">WISC-V（21検査版）</option><option value="other">その他・不明</option></select></div>
    </div>
    <details class="pe-details"><summary>検査プロフィールの見方を記録（得点は入力しない）</summary>
      <p>報告書にある領域を選び、今回の指導で何を確かめたいかだけを記録します。領域だけで指導を決めず、授業で見たこと・本人の希望と合わせて考えます。</p>
      <div class="pe-profile">${profileNames.map(([name])=>`<div class="pe-profile-row"><strong>${escape(name)}</strong><select class="pe-select" data-profile-domain="${escape(name)}"><option value="">今回は参照しない</option><option value="strength">${escape(roleLabels.strength)}</option><option value="observe">${escape(roleLabels.observe)}</option></select></div>`).join("")}</div>
      <p><a href="${WISC_URL}" target="_blank" rel="noopener">検査の版・構成は検査の発行元の案内を確認</a>。報告書の読解や指標の意味づけは、実施者・専門職と確認してください。</p>
    </details>
  `;
  const beforeBurden = form.querySelector('label[for="record-burden"]');
  if (beforeBurden) beforeBurden.parentNode.insertBefore(fieldBlock, beforeBurden);
  const recordNotice = document.querySelector("#view-records .notice");
  if (recordNotice) recordNotice.textContent = "記録・実践データはこの端末のブラウザー内のみで使い、他端末とは同期されません。事例記号は匿名の固定記号だけを使い、氏名・学校名・診断名・WISCの得点や報告書本文は入力しないでください。バックアップJSONには日付・自由記述・検査プロフィールのメモが含まれます。";
  const note = document.getElementById("record-note");
  if (note) {
    note.placeholder = "観察した事実と本人のことばを分けて短く記録（氏名・固有の出来事は書かない）";
    const noteLabel = form.querySelector('label[for="record-note"]');
    if (noteLabel) noteLabel.textContent = "見た行動・本人のことば（個人を特定できる内容を除く）";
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
    const cases = Array.from(new Set(state.logs.map((entry) => entry && entry.caseKey).filter(Boolean)));
    const selected = panel.dataset.selectedCase && cases.includes(panel.dataset.selectedCase)
      ? panel.dataset.selectedCase
      : (cases[0] || "");
    panel.dataset.selectedCase = selected;
    const options = ['<option value="">事例を選択</option>'].concat(cases.map((key) => `<option value="${escape(key)}" ${key===selected?"selected":""}>${escape(key)}</option>`)).join("");
    if (!selected) {
      panel.innerHTML = `<h3>実践記録から、次の確認点を考える</h3><p>匿名の事例記号を付けた記録を保存すると、同じ記号の記録を並べて振り返れます。事例記号がない記録は個別のまま扱います。</p><p class="pe-caution">検査結果は観察と本人の希望に合わせて検討します。文部科学省も、心理検査と学校での行動観察等を関連させて総合的に見るよう示しています。<a href="${MEXT_URL}" target="_blank" rel="noopener">文科省資料「学習障害」p.290</a></p>`;
      return;
    }
    const entries = sameCaseLogs(selected);
    const latest = entries[0];
    const sourceCard = typeof getCard === "function" ? getCard(latest.card) : DATA.find((card) => card.id === latest.card);
    const latestSameCard = entries.find((entry) => entry.card === latest.card);
    const sameCard = entries.filter((entry) => entry.card === latest.card).slice().reverse();
    const counts = { easier:0, same:0, burden:0, unknown:0 };
    sameCard.forEach((entry) => { if (Object.prototype.hasOwnProperty.call(counts,entry.response)) counts[entry.response]++; else counts.unknown++; });
    const profile = latestProfile(entries);
    const burdenSeries = sameCard.map((entry) => Number(entry.burden)).filter((n) => Number.isFinite(n) && n>=0 && n<=10);
    const resultSummary = [
      `取り組みやすいと本人が示した：${counts.easier}件`,
      `変化がまだ不明：${counts.same}件`,
      `負担増・中断希望：${counts.burden}件`,
      `未確認：${counts.unknown}件`
    ].join(" ／ ");
    let nextIdea = "記録を一つだけで結論にせず、次回は本人の希望・課題・提示・環境のうち、確かめる点を一つ選んで残します。";
    if (latestSameCard && latestSameCard.response === "burden") {
      nextIdea = "直近の記録では負担増または中断希望が残っています。同じ方法の継続を目標にせず、本人の希望と安全を確かめ、課題量・提示・環境を見直して別の方法も選べるようにします。";
    } else if (sameCard.length >= 2) {
      nextIdea = `同じ支援カードの記録は${sameCard.length}件です。反応の違いがあれば、課題・提示・環境・本人の状態を分けて確認し、次回に変える条件は一つに絞ります。これらの記録だけで支援の効果や原因は断定できません。`;
    }
    const matched = relatedCards(profile,sourceCard && sourceCard.id);
    const bySourceCard = state.logs.filter((entry) => entry && entry.card === latest.card && entry.caseKey);
    const caseCount = new Set(bySourceCard.map((entry) => entry.caseKey)).size;
    const enoughForDraft = bySourceCard.length >= 3 && caseCount >= 2 && sourceCard && !sourceCard.userDefined;
    const cardsHtml = matched.length ? `
      <h4>プロフィールの領域から探したカード候補</h4>
      <p>検査結果からの判定ではありません。プロフィールの語に結び付く出典付きカードを検索し、授業で見たこと・本人の希望と合うものだけ選んでください。</p>
      <div class="pe-card-list">${matched.map(({card,hits})=>`<article class="pe-card"><h4>${escape(card.title)}</h4><p>${escape(card.area)} ・ 検索に使った語：${escape(hits.join("・"))}</p><p><b>出典：</b>${escape(card.source)}</p><button type="button" class="pe-button" data-practice-pick-card="${escape(card.id)}">次の記録に選ぶ</button></article>`).join("")}</div>`
      : `<p>検査プロフィールを記録していないため、プロフィールによるカード検索はしていません。困りごとから通常のカード検索を使えます。</p>`;
    const createDraftHtml = enoughForDraft
      ? `<div class="pe-actions"><button type="button" class="pe-button primary" data-practice-create-card="${escape(sourceCard.id)}">匿名記録からカード候補を追加</button></div><p class="pe-caution">${bySourceCard.length}件・${caseCount}事例の記録を基に、自由記述・ケース記号・日付・得点を含まない「未検証」ユーザーカードを作ります。通常カードへは自動公開しません。</p>`
      : `<p class="pe-caution">匿名の同一カード記録が3件以上、かつ2つ以上の事例記号で蓄積すると、個人情報を含めない未検証の候補をユーザー追加カードとして保存できます。</p>`;
    panel.innerHTML = `
      <h3>実践記録から、次の確認点を考える</h3>
      <div class="pe-grid"><div><label for="practice-analysis-case">振り返る匿名事例</label><select id="practice-analysis-case" class="pe-select">${options}</select></div><div class="pe-summary"><p><b>この事例の記録：</b>${entries.length}件</p><p><b>直近カードの記録：</b>${sameCard.length}件</p><p>${escape(resultSummary)}</p>${burdenSeries.length?`<p><b>本人の負担感の記録（古い順・0〜10）：</b>${burdenSeries.join(" → ")}</p>`:""}${profile.length?`<p><b>直近に参照したプロフィール：</b>${escape(profileDescription(profile))}</p>`:""}</div></div>
      <div class="pe-suggestion"><b>次の小さな確認：</b>${escape(nextIdea)}</div>
      ${cardsHtml}
      ${sourceCard?sourceFor(sourceCard):""}
      <p class="pe-caution">この表示は端末内の記録を並べるための補助です。少数の実践記録から効果・因果・他の子どもへの一般化を判断しません。検査の結果は日常の観察、本人の希望、学校の支援計画と合わせて検討してください。<a href="${MEXT_URL}" target="_blank" rel="noopener">文科省資料</a></p>
      ${createDraftHtml}
    `;
    const caseSelect = panel.querySelector("#practice-analysis-case");
    if (caseSelect) caseSelect.addEventListener("change", () => { panel.dataset.selectedCase=caseSelect.value; renderPracticeInsights(); });
    panel.querySelectorAll("[data-practice-pick-card]").forEach((button) => button.addEventListener("click", () => {
      const card = typeof getCard === "function" ? getCard(button.dataset.practicePickCard) : DATA.find((item) => item.id === button.dataset.practicePickCard);
      if (!card) return;
      const select = document.getElementById("record-card");
      if (select) select.value=card.id;
      const action = document.getElementById("record-action");
      if (action && !action.value.trim()) action.value=(card.helps||[])[0]||"";
      const target=document.getElementById("record-form");
      if(target) target.scrollIntoView({behavior:"smooth",block:"start"});
    }));
    panel.querySelectorAll("[data-practice-create-card]").forEach((button) => button.addEventListener("click", () => createPracticeDraft(button.dataset.practiceCreateCard)));
  }
  function renderRecordMeta() {
    const items=recordItems.querySelectorAll(":scope > .record-item");
    items.forEach((item,index) => {
      const log=state.logs[index];
      if(!log) return;
      const old=item.querySelector(".pe-meta");if(old)old.remove();
      const tags=[];
      if(log.caseKey)tags.push(escape(log.caseKey));
      if(contextLabels[log.context])tags.push(escape(contextLabels[log.context]));
      if(responseLabels[log.response])tags.push(escape(responseLabels[log.response]));
      if(log.testVersion)tags.push(escape(log.testVersion.replace("WISC-V-16","WISC-V（16検査版）").replace("WISC-V-21","WISC-V（21検査版）")));
      if(Array.isArray(log.profile)&&log.profile.length)tags.push(escape(profileDescription(log.profile)));
      if(tags.length){const meta=document.createElement("div");meta.className="pe-meta";meta.textContent="実践条件："+tags.join(" ・ ");item.appendChild(meta);}
    });
  }
  const originalRenderRecords=window.renderRecords;
  if(typeof originalRenderRecords==="function"&&!originalRenderRecords.__practiceEvidenceV1838){
    const enhancedRenderRecords=function(){originalRenderRecords.apply(this,arguments);renderRecordMeta();renderPracticeInsights();};
    enhancedRenderRecords.__practiceEvidenceV1838=true;
    window.renderRecords=enhancedRenderRecords;
  }
  function savePracticeRecord(event) {
    event.preventDefault();
    event.stopImmediatePropagation();
    const cardId=document.getElementById("record-card").value;
    const card=typeof getCard==="function"?getCard(cardId):DATA.find((entry)=>entry.id===cardId);
    if(!card) return;
    const action=document.getElementById("record-action").value.trim();
    if(!action){if(typeof toast==="function")toast("試した支援を入力してください");return;}
    const entry={
      date:document.getElementById("record-date").value||new Date().toISOString().slice(0,10),
      card:card.id,title:card.title,action,
      burden:document.getElementById("record-burden").value,
      note:document.getElementById("record-note").value.trim(),
      next:document.getElementById("record-next").value.trim(),
      caseKey:document.getElementById("practice-case-key").value,
      context:document.getElementById("practice-context").value,
      response:document.getElementById("practice-response").value,
      testVersion:document.getElementById("practice-test-version").value,
      profile:currentProfile()
    };
    state.logs.unshift(entry);
    if(typeof save==="function")save();
    const insightPanel=document.getElementById("practice-learning");
    if(insightPanel&&entry.caseKey)insightPanel.dataset.selectedCase=entry.caseKey;
    if(typeof window.renderRecords==="function")window.renderRecords();
    document.getElementById("record-note").value="";
    document.getElementById("record-next").value="";
    document.getElementById("practice-context").value="";
    document.getElementById("practice-response").value="";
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
  if(typeof originalInitCardViews==="function"&&!originalInitCardViews.__practiceEvidenceV1838){
    const enhancedInitCardViews=function(){originalInitCardViews.apply(this,arguments);renderRecordMeta();renderPracticeInsights();};
    enhancedInitCardViews.__practiceEvidenceV1838=true;
    window.initCardViews=enhancedInitCardViews;
  }
  const oldTopFlag=document.querySelector(".topflag");
  if(oldTopFlag)oldTopFlag.textContent="実践記録・根拠つき振り返り v"+RELEASE+" · 端末内保存";
  if(typeof window.renderRecords==="function")window.renderRecords();
  else {renderRecordMeta();renderPracticeInsights();}
})();
