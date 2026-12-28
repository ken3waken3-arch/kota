(() => {
  "use strict";
  if (window.__jiritsuSharedRankingV1866 || typeof DATA === "undefined" || !Array.isArray(DATA)) return;
  window.__jiritsuSharedRankingV1866 = true;
  const CONSENT_KEY = "jiritsu.sharedRankingConsent.v1";
  const esc = (value) => String(value == null ? "" : value).replace(/[&<>"']/g, (c) => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
  const style = document.createElement("style");
  style.textContent = "#shared-search-ranking{margin:14px 0;padding:14px;border:1px solid #d5e2da;border-radius:12px;background:#f7faf7}"+
    "#shared-search-ranking h3{margin:0 0 4px;color:#28564b;font-size:14px}"+
    ".sr-explain,.sr-privacy{margin:4px 0 9px;color:#5d6f67;font-size:11px;line-height:1.6}"+
    ".sr-list{display:grid;gap:7px;margin:9px 0}"+
    ".sr-item{display:grid;grid-template-columns:34px 78px minmax(0,1fr) auto;align-items:center;gap:9px;padding:8px;border:1px solid #e1e9e3;border-radius:9px;background:#fff}"+
    ".sr-thumb{display:block;width:78px;height:54px;border:1px solid #dce7df;border-radius:7px;background:#f4f7f3;object-fit:contain}"+
    ".sr-thumb-placeholder{display:grid;place-items:center;color:#527267;font-size:11px;font-weight:800}"+
    ".sr-place{display:grid;place-items:center;width:29px;height:29px;border-radius:8px;background:#eaf2ec;color:#37604f;font-size:11px;font-weight:800}"+
    ".sr-title{color:#273f37;font-size:12px;font-weight:750;line-height:1.4}"+
    ".sr-count{display:block;margin-top:2px;color:#63736b;font-size:10px}"+
    ".sr-open{border:1px solid #c6d9ce;border-radius:8px;background:#fff;color:#27584a;padding:6px 8px;font:inherit;font-size:10px;font-weight:750;cursor:pointer}"+
    ".sr-consent{display:flex;align-items:flex-start;gap:7px;margin-top:9px;color:#35564a;font-size:11px;font-weight:750;line-height:1.5}"+
    ".sr-consent input{width:17px;height:17px;margin:0;flex:0 0 auto}"+
    "@media(max-width:600px){#shared-search-ranking{padding:11px}.sr-item{grid-template-columns:31px 58px minmax(0,1fr)}.sr-thumb{width:58px;height:40px}.sr-open{grid-column:3/-1;justify-self:start}}"+
    "@media print{#shared-search-ranking{display:none!important}}";
  document.head.appendChild(style);
  function panel() {
    let node=document.getElementById("shared-search-ranking");
    if(node)return node;
    node=document.createElement("section");node.id="shared-search-ranking";
    node.innerHTML='<h3>みんなの検索ランキング</h3><p class="sr-explain">直近30日間の匿名集計です。「匿名集計に協力する」をオンにした利用者が、検索結果から標準カードを開いた回数を集計し、合計1回以上のカードを表示します。利用回数は支援の効果・評価ではなく、少ない件数の順位は参考値です。</p><div id="shared-ranking-content" class="empty">共通ランキングを確認しています…</div><div id="shared-ranking-controls"></div>';
    const anchor=document.querySelector(".samples")||document.getElementById("results-anchor");
    if(anchor)anchor.insertAdjacentElement("afterend",node);
    return node;
  }
  function isStandardCard(id) {
    try { if(typeof BUILTIN_IDS!=="undefined"&&BUILTIN_IDS instanceof Set)return BUILTIN_IDS.has(id); } catch (_) {}
    const card=typeof getCard==="function"?getCard(id):DATA.find((item)=>String(item.id)===String(id));
    return Boolean(card&&!card.userDefined&&!card.practiceDraftSourceId&&/^[A-Z][A-Z0-9-]{1,19}$/.test(String(id)));
  }
  function consented(){try{return localStorage.getItem(CONSENT_KEY)==="yes";}catch(_){return false;}}
  function renderControls(available) {
    const host=document.getElementById("shared-ranking-controls");if(!host)return;
    if(!available){host.innerHTML='<p class="sr-privacy">現在は共有集計が未接続です。接続されるまでは検索情報を送信しません。</p>';return;}
    host.innerHTML='<label class="sr-consent"><input type="checkbox" id="shared-ranking-consent"><span>匿名集計に協力する</span></label><p class="sr-privacy">同意後、検索結果から開いた標準カードのIDだけを日別集計に送ります。検索文・実践記録・児童生徒の情報は送りません。集計後は個別の件数を取り消せません。</p>';
    const checkbox=document.getElementById("shared-ranking-consent");if(checkbox)checkbox.checked=consented();
  }
  function illustrationMarkup(card) {
    try {
      const source=typeof window.img==="function"?window.img(card):"";
      if(typeof source==="string"&&source)return '<img class="sr-thumb" src="'+esc(source)+'" alt="" loading="lazy" decoding="async">';
    } catch (_) {}
    return '<span class="sr-thumb sr-thumb-placeholder" aria-hidden="true">図</span>';
  }
  function renderItems(data) {
    const host=document.getElementById("shared-ranking-content");if(!host)return;
    const items=Array.isArray(data.items)?data.items:[];
    if(!items.length){
      const starterIds=["C03","C04","C01","M01"];
      const starter=starterIds.map((cardId)=>typeof getCard==="function"?getCard(cardId):DATA.find((entry)=>String(entry.id)===String(cardId))).filter(Boolean).map((card)=>
        '<article class="sr-item"><span class="sr-place" aria-hidden="true">例</span>'+illustrationMarkup(card)+'<div><span class="sr-title">'+esc(card.title)+'</span><span class="sr-count">利用回数ランキングの順位ではありません</span></div><button type="button" class="sr-open" data-shared-card="'+esc(card.id)+'">カードを見る</button></article>'
      ).join("");
      host.innerHTML='<div class="empty"><strong>利用ランキングを集計中です</strong><p>表示対象のカードはまだありません。画面下の「匿名集計に協力する」をオンにし、検索結果から標準カードを開くと集計に加わります。同じカードが直近30日で合計1回以上開かれると表示されます。利用回数は支援の効果・評価ではなく、少ない件数の順位は参考値です。</p></div><h4>使い始めに見るカード（利用順位ではありません）</h4><div class="sr-list">'+starter+'</div>';
      return;
    }
    host.innerHTML='<div class="sr-list">'+items.map((item,index)=>{
      const card=typeof getCard==="function"?getCard(item.cardId):DATA.find((entry)=>String(entry.id)===String(item.cardId));
      if(!card)return "";
      const rank=1+items.filter((other)=>Number(other.count)>Number(item.count)).length;
      const ties=items.filter((other)=>Number(other.count)===Number(item.count)).length;
      const rankLabel=ties>1?'同率'+rank+'位':rank+'位';
      return '<article class="sr-item"><span class="sr-place">'+rankLabel+'</span>'+illustrationMarkup(card)+'<div><span class="sr-title">'+esc(card.title)+'</span><span class="sr-count">検索結果から開かれた回数 '+Number(item.count)+'回</span></div><button type="button" class="sr-open" data-shared-card="'+esc(item.cardId)+'">カードを見る</button></article>';
    }).join("")+'</div>';
  }
  async function load() {
    panel();
    try {
      const response=await fetch("/api/rankings",{method:"GET",credentials:"omit",cache:"no-store",headers:{"Accept":"application/json"}});
      const data=await response.json();
      if(!response.ok||data.available!==true){const content=document.getElementById("shared-ranking-content");if(content)content.innerHTML='<div class="empty">共有ランキングは準備中です。検索やカード表示は通常どおり使えます。</div>';renderControls(false);return;}
      renderItems(data);renderControls(true);
    } catch (_) {
      const content=document.getElementById("shared-ranking-content");if(content)content.innerHTML='<div class="empty">オンライン時に共通ランキングを読み込みます。オフラインでも検索とカードは使えます。</div>';renderControls(false);
    }
  }
  async function recordSearchOpen(cardId) {
    if(!consented()||!navigator.onLine||!isStandardCard(cardId))return;
    const day=new Date().toISOString().slice(0,10),key="jiritsu.sharedRankingSent."+day+"."+cardId;
    try{if(localStorage.getItem(key)==="yes")return;localStorage.setItem(key,"yes");}catch(_){return;}
    try{
      const response=await fetch("/api/rankings",{method:"POST",credentials:"omit",cache:"no-store",keepalive:true,headers:{"Content-Type":"application/json"},body:JSON.stringify({cardId})});
      if(!response.ok){localStorage.removeItem(key);return;}await load();
    }catch(_){try{localStorage.removeItem(key);}catch(__){}}
  }
  document.addEventListener("change",(event)=>{if(!event.target||event.target.id!=="shared-ranking-consent")return;try{localStorage.setItem(CONSENT_KEY,event.target.checked?"yes":"no");}catch(_){}});
  document.addEventListener("click",(event)=>{
    const result=event.target&&event.target.closest?event.target.closest(".result-card[data-card]"):null;if(result)recordSearchOpen(result.dataset.card);
    const open=event.target&&event.target.closest?event.target.closest("[data-shared-card]"):null;if(open&&typeof changeCard==="function")changeCard(open.dataset.sharedCard,"search");
  });
  panel();load();
})();
