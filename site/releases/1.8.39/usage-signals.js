(() => {
  "use strict";
  const RELEASE = "1.8.39";
  if (window.__jiritsuUsageSignalsV1839) return;
  if (typeof DATA === "undefined" || !Array.isArray(DATA)) return;
  window.__jiritsuUsageSignalsV1839 = true;

  const escape = (value) => String(value == null ? "" : value).replace(/[&<>"']/g, (c) => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  }[c]));
  const responseNames = {
    easier: "本人が取り組みやすいと示した",
    same: "変化はまだ分からない",
    burden: "負担増・中断希望",
    unknown: "本人の反応は未確認"
  };
  const style = document.createElement("style");
  style.textContent = ".us-badges{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px}"+
    ".us-badge{display:inline-flex;align-items:center;border:1px solid #d7e4dc;border-radius:99px;background:#f5faf6;color:#3e6658;padding:3px 8px;font-size:10px;font-weight:750;line-height:1.35}"+
    ".us-badge.local{background:#edf4ff;border-color:#d5e1f4;color:#3e5f89}"+
    ".us-badge.unverified{background:#fff6e8;border-color:#eeddbb;color:#836137}"+
    "#usage-signal-ranking{margin:14px 0 18px;padding:15px;border:1px solid #d7e3dc;border-radius:13px;background:#f7faf7}"+
    "#usage-signal-ranking h3{margin:0 0 4px;color:#28564b;font-size:15px}"+
    "#usage-signal-ranking .us-explain{margin:4px 0 10px;color:#5d6f67;font-size:11px;line-height:1.6}"+
    ".us-rank-list{display:grid;gap:8px}"+
    ".us-rank-item{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:9px;padding:10px;border:1px solid #e1e9e3;border-radius:10px;background:#fff}"+
    ".us-rank-place{min-width:46px;text-align:center;border-radius:9px;background:#eaf2ec;color:#37604f;padding:6px 5px;font-size:11px;font-weight:800}"+
    ".us-rank-title{font-size:12px;font-weight:800;color:#273f37;line-height:1.45}"+
    ".us-rank-meta{margin-top:3px;color:#63736b;font-size:10px;line-height:1.5}"+
    ".us-open{border:1px solid #c6d9ce;border-radius:8px;background:white;color:#27584a;padding:7px 9px;font:inherit;font-size:10px;font-weight:750;cursor:pointer}"+
    "#detail-usage-evidence{margin:12px 0;padding:12px 13px;border:1px solid #d9e5dc;border-radius:12px;background:#f7faf7}"+
    "#detail-usage-evidence h3{margin:0 0 5px;color:#28564b;font-size:13px}"+
    "#detail-usage-evidence p{margin:5px 0;color:#5b6d64;font-size:11px;line-height:1.6}"+
    ".us-response-summary{display:flex;flex-wrap:wrap;gap:5px;margin-top:7px}"+
    ".us-response-summary span{border-radius:8px;background:white;border:1px solid #e0e9e2;padding:5px 7px;color:#4b6256;font-size:10px}"+
    "@media(max-width:600px){#usage-signal-ranking{padding:11px}.us-rank-item{grid-template-columns:auto minmax(0,1fr)}.us-open{grid-column:2;justify-self:start}}"+
    "@media print{#usage-signal-ranking{display:none!important}}";
  document.head.appendChild(style);

  function logs() {
    return typeof state !== "undefined" && Array.isArray(state.logs) ? state.logs : [];
  }
  function cardFor(id) {
    if (typeof getCard === "function") return getCard(id);
    return DATA.find((card) => String(card.id) === String(id));
  }
  function sourceLabels(card) {
    const source = String(card && card.source || "");
    if (card && card.practiceDraftSourceId) return [{text:"未検証の実践候補",kind:"unverified"}];
    if (card && card.userDefined) return [{text:"利用者登録・出典未確認",kind:"unverified"}];
    const labels = [];
    if (/文部科学省|文科省|mext\.go\.jp/.test(source)) labels.push("文部科学省資料を出典に含む");
    if (/学習指導要領/.test(source)) labels.push("学習指導要領を出典に含む");
    if (/教科書/.test(source)) labels.push("教科書資料を出典に含む");
    if (!labels.length && source.trim()) labels.push("出典記載あり");
    if (!labels.length) labels.push("出典未記載");
    return labels.map((text) => ({text,kind:"source"}));
  }
  function responseCounts(id) {
    const related = logs().filter((entry) => entry && String(entry.card) === String(id));
    const counts = {easier:0,same:0,burden:0,unknown:0};
    related.forEach((entry) => {
      if (Object.prototype.hasOwnProperty.call(counts,entry.response)) counts[entry.response] += 1;
      else counts.unknown += 1;
    });
    return {count:related.length,counts};
  }
  function rankings() {
    const counts = new Map();
    logs().forEach((entry) => {
      if (!entry || !entry.card) return;
      const id = String(entry.card);
      counts.set(id,(counts.get(id)||0)+1);
    });
    const eligible = Array.from(counts.entries())
      .filter(([,count]) => count >= 2)
      .map(([id,count]) => ({id,count,card:cardFor(id)}))
      .filter((item) => item.card)
      .sort((a,b) => b.count-a.count || String(a.card.title||"").localeCompare(String(b.card.title||""),"ja"));
    return eligible.map((item) => {
      item.rank = 1 + eligible.filter((other) => other.count > item.count).length;
      item.ties = eligible.filter((other) => other.count === item.count).length;
      return item;
    }).filter((item) => item.rank <= 3);
  }
  function badgeMarkup(card,id) {
    const badges = sourceLabels(card).map((item) =>
      '<span class="us-badge '+item.kind+'">'+escape(item.text)+'</span>'
    );
    const use = responseCounts(id);
    if (use.count) badges.push('<span class="us-badge local">この端末で実践記録 '+use.count+'件</span>');
    const ranked = rankings().find((item) => String(item.id) === String(id));
    if (ranked) badges.push('<span class="us-badge local">端末内の記録上位 '+ranked.rank+'位</span>');
    return badges.join("");
  }
  function decorateCardButtons(selector,idKey) {
    document.querySelectorAll(selector).forEach((button) => {
      const id = button.dataset[idKey];
      const card = cardFor(id);
      if (!card) return;
      if (selector === ".result-card[data-card]") {
        const tags = button.querySelector(".tiny-tags");
        if (!tags) return;
        tags.querySelectorAll(".us-badge").forEach((badge) => badge.remove());
        tags.insertAdjacentHTML("beforeend",badgeMarkup(card,id));
      } else {
        const inner = button.querySelector(".library-inner");
        if (!inner) return;
        const old = inner.querySelector(".us-meta");
        if (old) old.remove();
        const meta = document.createElement("div");
        meta.className = "us-meta";
        meta.innerHTML = '<div class="us-badges">'+badgeMarkup(card,id)+'</div>';
        const title = inner.querySelector(".library-title");
        if (title) title.insertAdjacentElement("afterend",meta);
        else inner.appendChild(meta);
      }
    });
  }
  function reactionSummary(counts) {
    return [
      responseNames.easier+"："+counts.easier+"件",
      responseNames.same+"："+counts.same+"件",
      responseNames.burden+"："+counts.burden+"件",
      responseNames.unknown+"："+counts.unknown+"件"
    ].join(" ／ ");
  }
  function openCard(id) {
    if (typeof changeCard === "function") changeCard(id,"library");
  }
  function renderRankingPanel() {
    const recordItems = document.getElementById("record-items");
    if (!recordItems) return;
    let panel = document.getElementById("usage-signal-ranking");
    if (!panel) {
      panel = document.createElement("section");
      panel.id = "usage-signal-ranking";
      panel.className = "panel";
      recordItems.insertAdjacentElement("afterend",panel);
    }
    const items = rankings();
    const content = items.length
      ? '<div class="us-rank-list">'+items.map((item) => {
          const position = item.ties > 1 ? "同率"+item.rank+"位" : item.rank+"位";
          const source = sourceLabels(item.card).map((x) => x.text).join("・");
          const summary = responseCounts(item.id);
          return '<article class="us-rank-item"><span class="us-rank-place">'+position+'</span><div><div class="us-rank-title">'+escape(item.card.title)+'</div><div class="us-rank-meta">この端末で記録された実践 '+item.count+'件 · '+escape(source)+'<br>'+escape(reactionSummary(summary.counts))+'</div></div><button type="button" class="us-open" data-usage-open="'+escape(item.id)+'">カードを見る</button></article>';
        }).join("")+'</div>'
      : '<div class="empty">同じカードの実践記録が2件以上になると、この端末内の記録回数上位を表示します。現在の記録は全利用者の人気順位や支援効果を示すものではありません。</div>';
    panel.innerHTML = '<h3>この端末の実践記録 上位カード</h3><p class="us-explain">実践記録の件数を数えた個人用の並び順です。全利用者の人気順位・レビュー評価・支援効果の順位ではありません。</p>'+content;
  }
  function renderDetailEvidence() {
    const host = document.getElementById("detail");
    const card = typeof state !== "undefined" ? cardFor(state.selected) : null;
    if (!host || !card) return;
    const header = host.querySelector(".detail-head");
    if (!header) return;
    const old = document.getElementById("detail-usage-evidence");
    if (old) old.remove();
    const labels = sourceLabels(card);
    const usage = responseCounts(card.id);
    const node = document.createElement("section");
    node.id = "detail-usage-evidence";
    node.innerHTML = '<h3>出典と実践記録の手がかり</h3><div class="us-badges">'+labels.map((item) => '<span class="us-badge '+item.kind+'">'+escape(item.text)+'</span>').join("")+'</div>' +
      (usage.count
        ? '<p>この端末で、このカードを使った実践を<strong>'+usage.count+'件</strong>記録しています。</p><p>'+escape(reactionSummary(usage.counts))+'</p>'
        : '<p>この端末には、このカードの実践記録はまだありません。</p>')+
      '<p>出典の本文はカード下部で確認してください。件数や本人の反応はこの端末の記録であり、効果や他の利用者の評価を示すものではありません。</p>';
    header.insertAdjacentElement("afterend",node);
  }
  function decorateAll() {
    decorateCardButtons(".result-card[data-card]","card");
    decorateCardButtons(".library-card[data-libcard]","libcard");
    renderRankingPanel();
    renderDetailEvidence();
  }
  function wrap(name,after) {
    const original=window[name];
    if (typeof original !== "function" || original.__usageSignalsV1839) return;
    const wrapped=function() {
      const result=original.apply(this,arguments);
      after();
      return result;
    };
    wrapped.__usageSignalsV1839=true;
    window[name]=wrapped;
  }
  wrap("renderResultList",() => decorateCardButtons(".result-card[data-card]","card"));
  wrap("renderLibrary",() => decorateCardButtons(".library-card[data-libcard]","libcard"));
  wrap("renderDetail",renderDetailEvidence);
  wrap("renderRecords",renderRankingPanel);
  wrap("initCardViews",decorateAll);

  document.addEventListener("click",(event) => {
    const button=event.target && event.target.closest ? event.target.closest("[data-usage-open]") : null;
    if (button) openCard(button.dataset.usageOpen);
  });
  decorateAll();
})();

