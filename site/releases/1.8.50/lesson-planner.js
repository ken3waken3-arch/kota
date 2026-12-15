(function () {
  "use strict";

  var KEY = "jiritsu-navi-planmaps-v1";
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  };
  var say = function (message) {
    if (typeof toast === "function") toast(message);
    else window.alert(message);
  };

  function getCards() {
    return typeof DATA !== "undefined" && Array.isArray(DATA) ? DATA : [];
  }
  function cardById(id) {
    return typeof getCard === "function" ? getCard(id) : getCards().find(function (item) { return item.id === id; });
  }
  function loadPlans() {
    try {
      var value = JSON.parse(localStorage.getItem(KEY) || "[]");
      return Array.isArray(value) ? value.filter(function (item) { return item && Array.isArray(item.phases); }) : [];
    } catch (error) { return []; }
  }
  function savePlans(items) {
    try { localStorage.setItem(KEY, JSON.stringify(items)); return true; }
    catch (error) { say("この端末に保存できません。印刷またはJSON保存をご利用ください。"); return false; }
  }
  function cardOptions(selected) {
    return getCards().map(function (card) {
      return '<option value="' + esc(card.id) + '"' + (card.id === selected ? " selected" : "") + ">" +
        esc(card.id + " · " + card.title) + "</option>";
    }).join("");
  }
  function installStyles() {
    if ($("planmap-styles")) return;
    var style = document.createElement("style");
    style.id = "planmap-styles";
    style.textContent =
      ".pm-panel{margin:0 0 16px}.pm-panel .pm-help{font-size:13px;color:#536a6d;line-height:1.65}.pm-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:14px}.pm-grid .pm-wide{grid-column:1/-1}.pm-field label{display:block;font-size:13px;font-weight:800;margin-bottom:6px}.pm-field textarea,.pm-field input,.pm-field select{width:100%;border:1px solid #cadcd4;border-radius:10px;background:#fff;padding:10px 12px;color:#142c35;font:inherit}.pm-field textarea{min-height:70px;resize:vertical}.pm-plan{margin-top:16px;border:1px solid #d5e4de;border-radius:14px;padding:16px;background:#fff}.pm-plan-head{display:flex;justify-content:space-between;gap:10px;align-items:flex-start}.pm-plan-head h3{margin:0;font-size:17px}.pm-phase{border-top:1px solid #dce5df;padding:14px 0;display:grid;grid-template-columns:minmax(150px,.7fr) 1.3fr;gap:14px}.pm-phase:first-of-type{margin-top:10px}.pm-phase h4{margin:0 0 6px;font-size:15px}.pm-phase p{margin:5px 0;font-size:13px;line-height:1.65;white-space:pre-wrap}.pm-label{font-size:11px;color:#14655f;font-weight:800}.pm-editfield{display:block;font-size:12px;font-weight:800;color:#14655f;margin:8px 0}.pm-editfield textarea{display:block;width:100%;border:1px solid #cadcd4;border-radius:8px;background:#fff;padding:8px;font:inherit;font-weight:500;color:#142c35;line-height:1.5;resize:vertical}.pm-visual{display:flex;align-items:center;gap:7px;margin:10px 0;padding:10px;background:#f1f8f5;border-radius:11px}.pm-visual-step{flex:1;text-align:center;padding:8px 4px;background:white;border:1px solid #c9ddd6;border-radius:9px;min-height:92px}.pm-visual-step b{display:grid;place-items:center;margin:0 auto 4px;width:25px;height:25px;background:#116d65;color:#fff;border-radius:50%;font-size:13px}.pm-visual-step span{font-size:12px;font-weight:800}.pm-visual-arrow{color:#438177;font-weight:900}.pm-icon{display:block;width:48px;height:38px;margin:0 auto 4px;stroke:#173c3c;stroke-width:2.2;fill:none;stroke-linecap:round;stroke-linejoin:round}.pm-icon text{stroke:none;fill:#173c3c;font:700 12px sans-serif}.pm-icon .accent{fill:#cce8df}.pm-cue{border-left:4px solid #d98a4d;background:#fff8ee;padding:10px 12px;border-radius:0 9px 9px 0}.pm-art{display:flex;align-items:center;gap:10px}.pm-art img{width:76px;height:70px;object-fit:contain;border-radius:8px;background:#fbfdfb}.pm-saved{display:grid;gap:8px;margin-top:12px}.pm-saved-item{border:1px solid #dce5df;border-radius:10px;padding:10px 12px;background:#fbfdfb}.pm-saved-item p{margin:4px 0;color:#60717a;font-size:12px}.pm-note{font-size:12px;color:#60717a}.pm-print-only{display:none}@media(max-width:700px){.pm-grid,.pm-phase{grid-template-columns:1fr}.pm-panel{padding:16px}.pm-phase{gap:7px}.pm-visual{gap:4px}.pm-visual-step{min-height:82px;padding:6px 2px}.pm-visual-step span{font-size:11px}}";
    style.textContent += ".pm-poster-edit{margin:8px 0;font-size:12px;color:#365b59}.pm-panel [hidden]{display:none!important}.pm-poster-edit summary{cursor:pointer;font-weight:700}.pm-poster-edit label{display:block;margin:6px 0}.pm-poster-edit input{width:100%;padding:7px;border:1px solid #cadcd4;border-radius:8px;font:inherit}.pm-poster-edit input[type=checkbox]{width:auto;padding:0}";
    style.textContent += ".pm-aid{margin:16px 0;padding:14px;border:1px solid #c9ddd6;border-radius:12px;background:#f7fbf8;color:#17333a}.pm-aid h3,.pm-aid h4{margin:0 0 8px}.pm-aid p{line-height:1.6}.pm-aid-tiles{display:flex;gap:8px;margin:10px 0}.pm-aid-tile{flex:1;min-width:0;padding:8px 4px;text-align:center;border:1px solid #9cb9b1;border-radius:9px;background:#fff;overflow-wrap:anywhere}.pm-aid-svg{display:block;width:100%;height:auto;max-height:170px;stroke:#214b48;stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round;fill:none}.pm-aid-svg .pm-aid-fill{fill:#cee9dd}.pm-aid-svg text{stroke:none;fill:#173c3c;font:700 28px sans-serif;text-anchor:middle}.pm-aid-svg .pm-aid-kanji{font:700 53px sans-serif}.pm-aid-svg .pm-aid-question{font:700 40px sans-serif}@media(max-width:700px){.pm-aid-tiles{gap:4px}.pm-aid-tile{padding:5px 2px;font-size:12px}}";
    document.head.appendChild(style);
  }
  function ensurePanel() {
    var view = $("view-lessons");
    var anchor = view && view.querySelector("#lesson-start");
    if (!anchor || $("planmap-panel")) return;
    var selected = typeof state !== "undefined" && state.selected ? state.selected : "";
    var panel = document.createElement("section");
    panel.id = "planmap-panel";
    panel.className = "panel pm-panel";
    panel.innerHTML =
      '<span class="eyebrow">はじめての計画づくり</span>' +
      '<h2 class="section-title">単元・年間計画と、見せるカードを作る</h2>' +
      '<p class="pm-help">① 単元か年間を選ぶ　② テーマと学年を選ぶ　③「計画のたたき台を作る」を押す。できた計画の活動や言葉は直せます。</p>' +
      '<div class="pm-grid">' +
      '<div class="pm-field"><label for="pm-scope">作る計画</label><select id="pm-scope"><option value="unit">単元計画（6回）</option><option value="annual">年間の見通し</option></select></div>' +
      '<div class="pm-field"><label for="pm-card">扱いたい困り・支援テーマ</label><select id="pm-card">' + cardOptions(selected) + '</select></div>' +
      '<div class="pm-field"><label for="pm-grade">学年・段階</label><select id="pm-grade"><option>小学校低学年</option><option>小学校高学年</option><option selected>中学生</option><option>高校生</option></select></div>' +
      '<div class="pm-field pm-wide"><details class="pm-poster-edit"><summary>本人に合わせて詳しく設定する（任意）</summary><p class="pm-note">氏名・診断名・検査の点数は入力しないでください。迷ったらそのまま作れます。</p><div class="pm-grid">' +
      '<div class="pm-field"><label for="pm-title">単元や活動の名前（任意）</label><input id="pm-title" placeholder="例：体育のボール運動、気持ちの伝え方"></div>' +
      '<div class="pm-field pm-wide"><label for="pm-aid">授業で見せる教材</label><select id="pm-aid">' +
      '<option value="auto">カードに合わせて選ぶ</option><option value="none">作らない</option>' +
      Object.keys(lessonAids).map(function (key) { return '<option value="' + key + '">' + esc(lessonAids[key].title) + '</option>'; }).join("") +
      '</select><small class="pm-note">見本は後から選び直せます。合うものがなければ「作らない」で進めます。</small></div>' +
      '<div class="pm-field pm-wide"><label for="pm-goal">この計画で目指すこと（カードから入ります。必要なら編集）</label><textarea id="pm-goal"></textarea></div>' +
      '<div class="pm-field"><label for="pm-strength">できていること・好きなこと（任意）</label><textarea id="pm-strength" placeholder="例：見本があると始めやすい／ボールを使う活動が好き"></textarea></div>' +
      '<div class="pm-field"><label for="pm-situation">支援したい場面（任意・個人が分かる情報は書かない）</label><textarea id="pm-situation" placeholder="例：体育で順番を待つ時／文章題の条件を読む時"></textarea></div>' +
      '<div class="pm-field"><label for="pm-preference">本人が選びたいこと・希望（任意）</label><textarea id="pm-preference" placeholder="例：一人で試す前に、先生と一度見本を見たい"></textarea></div>' +
      '<div class="pm-field pm-wide"><details class="pm-poster-edit" id="pm-adapt"><summary>その子に合う支援を選ぶ（任意）</summary><p class="pm-note">普段やりやすそうな方法を選びます。迷ったら選ばずに進められます。</p>' +
      Object.keys(adaptations).map(function (key) {
        return '<label><input type="checkbox" value="' + key + '"> ' + esc(adaptations[key].label) + '</label>';
      }).join("") + '</details></div></div></details></div>' +
      '<div class="pm-field" id="pm-period-field" hidden><label for="pm-period-count">年間の区切り数</label><select id="pm-period-count"><option value="2">2期</option><option value="3" selected>3期</option><option value="4">4期</option></select></div>' +
      '<div class="pm-field pm-wide" id="pm-calendar-field" hidden><label for="pm-calendar">年間の区切り名（任意）</label><input id="pm-calendar" value="1学期, 2学期, 3学期" aria-describedby="pm-calendar-help"><small id="pm-calendar-help" class="pm-note">学校の学期名に合わせて書き換えられます。</small></div>' +
      '</div>' +
      '<details id="pm-annual-options" class="pm-poster-edit" hidden></details>' +
      '<p class="pm-note"><label><input type="checkbox" id="pm-ruby" checked> 掲示の主な言葉にふりがなを付ける</label></p>' +
      '<div class="actionrow"><button type="button" class="button-primary" data-pm="generate">計画のたたき台を作る</button><button type="button" class="button-light" data-pm="export-all">計画をJSON保存</button><button type="button" class="button-light" data-pm="import">JSONを読み込む</button><input class="hide" type="file" id="pm-import-file" accept="application/json,.json"></div>' +
      '<p class="pm-note">計画・保存データはこの端末内です。JSONを保存すれば別の端末へ移せます。学校の教育課程と本人の希望に合わせて確認してから使ってください。</p>' +
      '<div id="pm-preview"></div><div class="space-top"><h3 class="section-title">保存した計画</h3><div id="pm-saved" class="pm-saved"></div></div>';
    anchor.parentNode.insertBefore(panel, anchor);
    updateGoal();
    renderSaved();
    panel.addEventListener("change", function (event) {
      if (event.target && event.target.id === "pm-card") updateGoal();
      if (event.target && event.target.id === "pm-scope") showAnnualOptions();
      if (event.target && event.target.id === "pm-period-count") showAnnualOptions(true);
    });
    panel.addEventListener("input", function (event) {
      var field = event.target && event.target.getAttribute("data-pm-field");
      var index = event.target && Number(event.target.getAttribute("data-pm-index"));
      var visualIndex = event.target && event.target.getAttribute("data-pm-visual-index");
      var readingIndex = event.target && event.target.getAttribute("data-pm-reading-index");
      if (!window.pmCurrentPlan || !window.pmCurrentPlan.phases[index]) return;
      var phase = window.pmCurrentPlan.phases[index];
      if (readingIndex !== null && readingIndex !== undefined) {
        var ri = Number(readingIndex);
        if (ri < 0 || ri > 2) return;
        phase.visualRuby = phase.visualRuby || [];
        phase.visualRuby[ri] = event.target.value.trim();
        var readingNode = event.target.closest(".pm-phase");
        if (readingNode) {
          var readingStep = readingNode.querySelectorAll(".pm-visual-step")[ri];
          if (readingStep) readingStep.innerHTML = pictogram(visualKind(cardById(phase.card)), phase.visual[ri]) +
            "<b>" + (ri + 1) + "</b><span>" + posterText(phase.visual[ri], window.pmCurrentPlan.ruby, phase.visualRuby[ri]) + "</span>";
        }
        return;
      }
      if (visualIndex !== null && visualIndex !== undefined) {
        var step = Number(visualIndex);
        if (step < 0 || step > 2) return;
        phase.visual[step] = event.target.value;
        if (phase.visualRuby) phase.visualRuby[step] = "";
        var phaseNode = event.target.closest(".pm-phase");
        if (phaseNode) {
          var readingField = phaseNode.querySelector('[data-pm-reading-index="' + step + '"]');
          if (readingField) readingField.value = "";
          var steps = phaseNode.querySelectorAll(".pm-visual-step");
          if (steps[step]) {
            var card = cardById(phase.card || window.pmCurrentPlan.card);
            steps[step].innerHTML = pictogram(visualKind(card), phase.visual[step]) +
              "<b>" + (step + 1) + "</b><span>" + posterText(phase.visual[step], window.pmCurrentPlan.ruby) + "</span>";
          }
        }
        return;
      }
      if (field) phase[field] = event.target.value;
    });
    panel.addEventListener("click", function (event) {
      var button = event.target.closest("[data-pm]");
      if (!button) return;
      var action = button.getAttribute("data-pm");
      if (action === "generate") generate();
      if (action === "save") saveCurrent();
      if (action === "print-current") printPlan(window.pmCurrentPlan);
      if (action === "print-phase") printPlan(window.pmCurrentPlan, Number(button.getAttribute("data-phase-index")));
      if (action === "print-aid") printAid(window.pmCurrentPlan);
      if (action === "print-saved") printPlan(loadPlans()[Number(button.getAttribute("data-index"))]);
      if (action === "open-saved") openPlan(Number(button.getAttribute("data-index")));
      if (action === "export-current" && window.pmCurrentPlan) downloadJson("自立活動_計画.json", window.pmCurrentPlan);
      if (action === "delete") deletePlan(Number(button.getAttribute("data-index")));
      if (action === "export-all") exportAll();
      if (action === "import") $("pm-import-file").click();
    });
    $("pm-import-file").addEventListener("change", importPlans);
  }
  function updateGoal() {
    var card = cardById($("pm-card").value);
    var goal = $("pm-goal");
    if (card && goal) goal.value = card.goal || "";
  }
  function showAnnualOptions(countChanged) {
    var annual = $("pm-scope").value === "annual";
    $("pm-period-field").hidden = !annual;
    $("pm-calendar-field").hidden = !annual;
    var host = $("pm-annual-options");
    host.hidden = !annual;
    if (!annual) return;
    var count = Number($("pm-period-count").value) || 3;
    if (host.getAttribute("data-ready") === String(count)) return;
    var selected = [1, 2, 3].map(function (index) {
      var field = $("pm-annual-card-" + index); return field ? field.value : "";
    });
    if (countChanged) $("pm-calendar").value = Array.from({length: count}, function (_, i) { return (i + 1) + "期"; }).join(", ");
    host.innerHTML = '<summary>期ごとに別の支援テーマを選ぶ（任意）</summary>' +
      '<p class="pm-note">選ばない期は、最初の支援テーマを使います。</p>' +
      [1, 2, 3].slice(0, count - 1).map(function (index) {
        return '<label>' + (index + 1) + '期のテーマ <select id="pm-annual-card-' + index +
          '"><option value="">最初のテーマと同じ</option>' + cardOptions("") + '</select></label>';
      }).join("");
    [1, 2, 3].slice(0, count - 1).forEach(function (index) {
      if (selected[index - 1]) $("pm-annual-card-" + index).value = selected[index - 1];
    });
    host.setAttribute("data-ready", String(count));
  }
  function listValues(value, fallback) {
    return Array.isArray(value) && value.length ? value : fallback;
  }
  var adaptations = {
    model: { label: "見本・絵があると始めやすい", support: "見本や手順を一つずつ見える所に置く", words: "「この見本と同じ所を、一緒に指してみよう。」" },
    short: { label: "指示は短く一つずつがよい", support: "一度に一つ伝え、終わってから次を示す", words: "「まず一つだけ。終わったら次を一緒に見よう。」" },
    tool: { label: "実物・道具・動きを使うと分かりやすい", support: "実物や道具を用意し、必要なら動きを小さく示す", words: "「本物を使って確かめよう。先生と一緒でもいいよ。」" },
    answer: { label: "書く以外の答え方も選びたい", support: "指さし・口頭・入力など、本人が使いやすい回答方法を用意する", words: "「書く・指す・話す、どれで伝えたい？」" },
    rest: { label: "休憩や刺激の調整があるとよい", support: "休憩場所や量を調整できるようにし、本人に選択を確かめる", words: "「休む？ここで続ける？場所を変えることもできるよ。」" }
  };
  function selectedAdaptations() {
    var host = $("pm-adapt");
    return host ? Array.from(host.querySelectorAll('input:checked')).map(function (field) { return field.value; }) : [];
  }
  function visualKind(card) {
    if (!card) return "general";
    var text = [card.title, card.category, card.subject, card.area].join(" ");
    if (/体育|運動|球技|ボール|陸上|投球|跳び箱|ダンス|身体|体の動き|協調運動/i.test(text)) return "pe";
    if (/英語|英文|英単語|アルファベット|スペル|フォニックス/i.test(text)) return "english";
    if (/算数|数学|計算|足し算|たし算|引き算|ひき算|かけ算|数字|数の|文章題|図形|位取り|分数/i.test(text)) return "math";
    if (/国語|漢字|ひらがな|音読|作文|語彙|文章|書字|書く作業|板書/i.test(text)) return "reading";
    if (/会話|コミュニケーション|友人|人間関係|相談|援助要請|断り|お願い|気持ちを伝|SST/i.test(text)) return "talk";
    if (/整理|片付|置き場所|準備|持ち物|予定|順番|手順/i.test(text)) return "organize";
    if (/工作|はさみ|のり|折り紙|手先|巧緻|作業/i.test(text)) return "craft";
    return "general";
  }
  function pictogram(kind, label) {
    var common = 'class="pm-icon" viewBox="0 0 64 48" aria-hidden="true" focusable="false"';
    if (/転がす|ボールを送る/.test(label || "")) return '<svg ' + common + '><circle class="accent" cx="34" cy="32" r="9"/><path d="M5 42h54M7 30h13M11 24h13M44 20h12m-5-5 5 5-5 5"/></svg>';
    if (/受け止める|球を受ける/.test(label || "")) return '<svg ' + common + '><circle class="accent" cx="32" cy="13" r="8"/><path d="M8 38l10-12 9 6M56 38L46 26l-9 6M17 39q15 7 30 0"/></svg>';
    if (/並べる/.test(label || "")) return '<svg ' + common + '><rect class="accent" x="4" y="15" width="16" height="20" rx="3"/><rect class="accent" x="24" y="15" width="16" height="20" rx="3"/><rect class="accent" x="44" y="15" width="16" height="20" rx="3"/><path d="M8 9h46m-5-5 5 5-5 5"/></svg>';
    if (/書く|一字試す|形を比べる/.test(label || "")) return '<svg ' + common + '><path class="accent" d="M5 9h33v33H5z"/><path d="M9 25h25M21 13v25M38 31 53 9l6 4-15 22-8 4z"/></svg>';
    if (/休む|休憩/.test(label || "")) return '<svg ' + common + '><circle class="accent" cx="32" cy="24" r="19"/><path d="M26 15v18M38 15v18" stroke-width="4"/></svg>';
    if (/選ぶ|決める|調整/.test(label || "")) return '<svg ' + common + '><rect class="accent" x="6" y="9" width="20" height="30" rx="4"/><rect x="38" y="9" width="20" height="30" rx="4"/><path d="M10 24l5 5 8-12M43 24h10"/></svg>';
    if (/見る|見本|場面/.test(label || "")) return '<svg ' + common + '><path class="accent" d="M4 24Q17 7 32 7t28 17Q47 41 32 41T4 24z"/><circle cx="32" cy="24" r="8"/><circle class="accent" cx="32" cy="24" r="3"/></svg>';
    if (/聞く|音を/.test(label || "")) return '<svg ' + common + '><path class="accent" d="M25 39c0-7 8-8 8-16 0-5-4-8-8-8-6 0-10 5-10 11M22 28c0-8 9-12 9-5 0 4-5 5-5 10"/><path d="M40 14q10 9 0 18M47 8q17 15 0 30"/></svg>';
    if (/伝える|確認する|確かめる/.test(label || "") && /希望|気づき|声|言葉/.test(label || "")) return '<svg ' + common + '><path class="accent" d="M9 7h46a5 5 0 0 1 5 5v19a5 5 0 0 1-5 5H29l-9 7v-7H9a5 5 0 0 1-5-5V12a5 5 0 0 1 5-5z"/><path d="M15 17h34M15 24h24"/></svg>';
    if (kind === "pe") return '<svg ' + common + '><path class="accent" d="M43 28a10 10 0 1 0 0 20 10 10 0 0 0 0-20z"/><circle cx="21" cy="9" r="5"/><path d="M20 15l-3 13 10 6M18 20l-9 7M22 19l10 3 5-5M27 34l-7 10M30 35l8 8M37 19l5 4M42 23l-4 3"/></svg>';
    if (kind === "math") return '<svg ' + common + '><rect class="accent" x="5" y="8" width="15" height="30" rx="3"/><rect class="accent" x="24" y="8" width="15" height="30" rx="3"/><rect class="accent" x="43" y="8" width="15" height="30" rx="3"/><text x="10" y="28">1</text><text x="29" y="28">2</text><text x="48" y="28">3</text><path d="M8 42h48"/></svg>';
    if (kind === "reading") return '<svg ' + common + '><path class="accent" d="M5 9q13-4 27 4v28Q18 32 5 37z"/><path class="accent" d="M59 9q-13-4-27 4v28q14-9 27-4z"/><path d="M32 13v28M10 17q8-2 15 2M10 23q8-2 15 2M39 19q8-4 15-2M39 25q8-4 15-2"/></svg>';
    if (kind === "english") return '<svg ' + common + '><rect class="accent" x="5" y="8" width="20" height="31" rx="4"/><rect class="accent" x="39" y="8" width="20" height="31" rx="4"/><text x="11" y="29">A</text><text x="44" y="29">a</text><path d="M28 22h8M33 18l4 4-4 4"/></svg>';
    if (kind === "talk") return '<svg ' + common + '><circle class="accent" cx="16" cy="16" r="8"/><circle class="accent" cx="48" cy="16" r="8"/><path d="M4 39q2-14 12-14t12 14M36 39q2-14 12-14t12 14"/><path class="accent" d="M22 4h25a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H36l-7 5v-5h-7a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5z"/><path d="M28 12h12"/></svg>';
    if (kind === "organize") return '<svg ' + common + '><rect class="accent" x="7" y="6" width="50" height="38" rx="4"/><path d="M7 18h50M7 31h50M22 18v13M42 18v13M19 12h3M34 25h3M48 38h3"/></svg>';
    if (kind === "craft") return '<svg ' + common + '><path class="accent" d="M9 8h31v32H9z"/><path d="M15 15h19M15 21h15M15 27h17M43 11l13 25M55 10L42 36M39 34l8 5"/></svg>';
    return '<svg ' + common + '><rect class="accent" x="6" y="7" width="52" height="35" rx="4"/><path d="M15 17h8M15 25h15M15 33h19M43 17h7M43 25h7M43 33h7"/></svg>';
  }
  function promptSet(card, kind) {
    var title = String(card.title || "");
    var p = {
      start: "「今日は、やりやすい方法を一緒に探そう。見本を見る・一緒にする・あとで試す、どれからにする？」",
      model: "「まず見本を一つ見よう。どこから始めるか、指で示してもいいよ。」",
      during: "「一つずつ進めよう。止まったら、ヒント・休憩・別の方法から選べるよ。」",
      stuck: "「今すぐ答えなくて大丈夫。見本をもう一度見る？一緒にする？」"
    };
    if (kind === "pe") {
      if (/ボール|球/.test(title)) {
        p.start = "「今日はボールを使うよ。まず見本を見る？ゆっくり転がす？見ているだけでもいいよ。」";
        p.model = "「ここからボールが来るよ。来る場所を指で示してみよう。距離は一緒に決めよう。」";
        p.during = "「柔らかい球で一回だけ試そう。距離や速さを変えたくなったら教えてね。」";
        p.stuck = "「怖い時は止めよう。球を変える・距離を選ぶ・見本を見る、どれがよさそう？」";
      } else if (/シャトル|ラケット/.test(title)) {
        p.start = "「今日は道具とシャトルの動きを見よう。見本を見る・一緒に試す・見学する、どれにする？」";
        p.model = "「まず止まった道具で向きを確かめよう。次の動きは一つずつ示すね。」";
        p.during = "「ゆっくり一回試そう。距離や道具を変えたい時は教えてね。」";
        p.stuck = "「いったん止めよう。道具を変える？見本を近くで見る？」";
      } else {
        p.start = "「今日は動きを一つずつ確かめるよ。見本を見る・一緒に動く・見学する、どれからにする？」";
        p.model = "「まず合図を見よう。動きは一つだけ示すね。安全な間隔も一緒に確かめよう。」";
        p.during = "「合図を確かめて一つだけ試そう。休憩や別の参加方法も選べるよ。」";
        p.stuck = "「いったん止まろう。動きを小さくする？見本を近くで見る？」";
      }
    } else if (kind === "english") {
      if (/疑問/.test(title)) {
        p.start = "「質問の文をカードで作ろう。まず見本を見てから並べる？」";
        p.model = "「Do you play tennis? なら、Do、you、play の順だよ。一緒にカードを置こう。」";
        p.during = "「最初のカードを見よう。次にだれのことか、指で追ってみよう。」";
        p.stuck = "「見本と同じ最初の一枚を探そう。一緒に選ぶ？」";
      } else if (/be動詞/i.test(title)) {
        p.start = "「I am happy. の見本を見よう。だれのことか、一緒に指そう。」";
        p.model = "「I am happy. では I の次に am が来るね。カードを置いてみよう。」";
        p.during = "「I の次はどのカードかな。見本を横に置いてもいいよ。」";
        p.stuck = "「I am まで一緒に置こう。次の言葉は指で選んでいいよ。」";
      } else if (/語順|英文|英作文|動詞/.test(title)) {
        p.start = "「英語のカードを並べて、だれが何をするか見てみよう。まず見本を見る？」";
        p.model = "「たとえば I play tennis. なら、I がだれ、play が動きだよ。カードを一緒に並べよう。」";
        p.during = "「まず『だれが』を選ぼう。次に『どうする』。声に出す・指で追う、どちらでもいいよ。」";
        p.stuck = "「最初のカードだけ一緒に選ぼう。見本を横に置くね。」";
      } else {
        p.start = "「今日は英語の音と文字を一つ確かめよう。音を聞く・文字を見る、どちらからにする？」";
        p.model = "「音を一回聞いて、合う文字を一緒に探そう。何回聞いてもいいよ。」";
        p.during = "「一語だけ試そう。聞く・指す・書くから選べるよ。」";
        p.stuck = "「音をもう一度聞く？意味の絵を見る？一緒に選ぼう。」";
      }
    } else if (kind === "math") {
      if (/文章題/.test(title)) {
        p.start = "「何が分かっていて、何を求めるか、一緒に線で分けよう。図にしてもいいよ。」";
        p.model = "「分かっている数を図に置こう。聞かれている所はどこかな？」";
      } else if (/図形|角|円|立体/.test(title)) {
        p.start = "「図を見て、分かっている所を一つ指そう。実物や色を使ってもいいよ。」";
        p.model = "「見本の同じ所を一緒に確かめよう。線や面を指で追ってみよう。」";
      } else {
        p.start = "「数や式を一つずつ確かめよう。物を動かす・図を見る、どちらからにする？」";
        p.model = "「まず数を置こう。動かした所を指で示して、一緒に確かめよう。」";
      }
      p.during = "「途中の一つだけ見よう。図・具体物・式のどれを使う？」";
      p.stuck = "「分かっている所まで戻ろう。図にする？一緒に一つ動かす？」";
    } else if (kind === "reading") {
      if (/書く作業|板書|書字の負担/.test(title)) {
        p.start = "「今日は全部を写さなくてもいいよ。配付資料・要点メモ・口で伝える、どれが使いやすい？」";
        p.model = "「写す所と考える所を分けよう。大事な所に印を一つ付けてみよう。」";
        p.during = "「まず要点を一つ選ぼう。書く量を変えたい時は教えてね。」";
        p.stuck = "「書く手を休めよう。先生が示す所を見る？口で教えてくれる？」";
      } else if (/漢字|ひらがな|書字|書く/.test(title)) {
        p.start = "「今日は一つの言葉を、読み・形・使い方から確かめよう。見本を置いてもいいよ。」";
        p.model = "「見本の始まりと終わりを一緒に見よう。部品を指で選んでもいいよ。」";
        p.during = "「一つだけ試そう。書く・指す・口で伝える、やりやすい方法はどれ？」";
        p.stuck = "「見本を近くに置こう。書く量を減らす？部品から一緒に見る？」";
      } else {
        p.start = "「文を一つ読んで、何が書いてあるか一緒に確かめよう。読み上げも選べるよ。」";
        p.model = "「大事な言葉を一つ見つけよう。指で示してもいいよ。」";
        p.during = "「この文のどこを手掛かりにした？線を引く・指す、どちらでもいいよ。」";
        p.stuck = "「一文に戻ろう。先生が読む？一緒に読む？」";
      }
    } else if (kind === "talk") {
      p.start = "「場面を一緒に確かめよう。話す・カードを指す・あとで伝える、どれがいい？」";
      p.model = "「『確認してもいいですか』という言い方があるよ。使いたい言葉を一つ選ぼう。」";
      p.during = "「分からない時は確認していいよ。言葉でもカードでも伝えられるよ。」";
      p.stuck = "「今は話さなくて大丈夫。カードを選ぶか、あとで相談しよう。」";
    }
    return p;
  }
  function simplerWords(words, kind, grade) {
    if (grade !== "小学校低学年") return words;
    var model = {
      pe: "「この合図を見よう。先生と一回だけ動いてみる？」",
      english: "「このカードを見よう。先生と一緒に置いてみる？」",
      math: "「この数を指でさそう。物を動かしてもいいよ。」",
      reading: "「見本を見よう。同じところを指でさしてみる？」",
      talk: "「こまったら、このカードを見せてね。あとで話してもいいよ。」"
    };
    return { start: "「今日は一つだけ。見本を見る？一緒にする？」", model: model[kind] || "「見本を見よう。ここから一緒にしよう。」",
      during: "「一つやってみよう。休みたくなったら教えてね。」", stuck: "「今は止めてもいいよ。いっしょにする？」" };
  }
  function visualSteps(kind, index, card, scope) {
    if (index === 0) return ["場面を見る", "方法を選ぶ", "希望を伝える"];
    if (index >= 4) return ["試した方法", "使いやすさ", "次を決める"];
    if (index === 3 && scope === "annual") return ["授業で試す", "使いやすさ", "次を決める"];
    if (index === 3) return ["困った所", "方法を選ぶ", "一つ試す"];
    if (kind === "pe") return /転が/.test(card.title || "")
      ? ["合図を見る", "ボールを転がす", "受け止める"] : /ボール|球|シャトル|ラケット/.test(card.title || "")
      ? ["合図を見る", "ゆっくり試す", "距離を調整"]
      : ["見本を見る", "一つ動く", "安全を確かめる"];
    if (kind === "english") return /語順|英文|英作文|疑問|動詞/.test(card.title || "")
      ? ["語のカードを見る", "順に並べる", "声・指で確認"]
      : ["音を聞く", "文字を選ぶ", "一緒に確認"];
    if (kind === "math") {
      if (/図形|角|円|立体/.test(card.title || "")) return ["図を見る", "線や面を選ぶ", "形を確かめる"];
      if (/文章題/.test(card.title || "")) return ["文を読む", "数を図に置く", "問われた所"];
      return ["図や物を見る", "一つ動かす", "式を確かめる"];
    }
    if (kind === "reading") {
      if (/書く作業|板書/.test(card.title || "")) return ["資料を見る", "要点を選ぶ", "伝え方を選ぶ"];
      return /漢字|ひらがな|書字|書く/.test(card.title || "")
        ? ["見本を見る", "形を比べる", "一つ試す"]
        : ["文を読む", "言葉を選ぶ", "根拠を確かめる"];
    }
    if (kind === "talk") return ["場面を見る", "言い方を選ぶ", "確かめる"];
    return ["見本を見る", "一つ試す", "方法を選ぶ"];
  }
  function cleanLesson(value) {
    return String(value || "").replace(/^\s*【\s*\d+(?:[〜～-]\d+)?\s*分[^】]*】\s*/, "")
      .replace(/^[^：:。]{2,24}[：:]\s*/, "").replace(/[。．\s]+$/, "").trim();
  }
  function themePosterTitle(card) {
    return {
      pe: "体育の順番", english: "英語の学習の順番", math: "算数・数学の学習の順番",
      reading: "ことばの学習の順番", talk: "伝え方の順番"
    }[visualKind(card)] || "活動の順番";
  }
  function activityAdjustments(plan, card, index, scope) {
    var steps = {
      model: "見本を机の上に置き、本人が必要な時に見直せるようにする",
      short: "手順を一つ示し、終わった合図を確認してから次を伝える",
      tool: "実物やカードを用意し、動かす・見る方法を本人と選ぶ",
      answer: "書く・指す・話す・入力する中から、使える答え方を本人と選ぶ",
      rest: "休憩や場所の変更をいつでも選べるように、先に合図を決める"
    };
    var keys = plan.adaptations || [];
    var changes = keys.map(function (key) { return steps[key]; }).filter(Boolean);
    var aid = getAid(scope === "annual" && card.id !== plan.card ? {aidKey:"auto"} : plan, card);
    var activity = "";
    if (aid) {
      var stages = [
        "絵カードを見て、知っている所と試したい所を選ぶ",
        "先生が絵カードの順に一度見せ、本人と手掛かりを選ぶ",
        "絵カードを使い、同じ課題を一つ試す",
        "見本の置き方や課題の量を一つ変え、使いやすさを確かめる",
        "授業の似た課題で、使いたい手掛かりを選んで試す",
        "使いやすかった絵や方法を選び、次に使う支援を相談する"
      ];
      activity = "教材例「" + aid.title + "」：" + (scope === "annual"
        ? "見本を示し、本人が選んだ方法で一つ試して振り返る"
        : stages[Math.min(index, stages.length - 1)]) + "。";
    }
    return { activity: activity + (changes.length ? "行う時の調整：" + changes.join("。") + "。" : ""), aid: aid };
  }
  function buildPhase(card, index, scope, period, plan) {
    var lessons = listValues(card.lesson, ["場面を確かめる", "見本を見て試す", "使いやすさを振り返る"]).map(cleanLesson);
    var helps = listValues(card.helps, ["本人と手掛かりを一つ選ぶ"]);
    var measures = listValues(card.measure, ["本人が使いやすい方法を選べたか"]);
    var checks = listValues(card.checks, ["どの条件だと始めやすいか確かめる"]);
    var model = lessons.find(function (s) { return /見本|モデル|提示|示す/.test(s); }) || lessons[1] || lessons[0];
    var practice = lessons.find(function (s) { return /練習|試す|取り組/.test(s); }) || lessons[2] || model;
    var kind = visualKind(card), words = simplerWords(promptSet(card, kind), kind, plan.grade);
    var focus, activity, opening, stuck = words.stuck;
    if (scope === "annual" && index > 0 && index === plan.periodCount - 1) {
      focus = "本人の希望と観察を振り返り、次年度の支援を相談する";
      activity = "実際の授業で使った手掛かり、本人の負担、続けたい方法を分けて確かめる。";
      opening = "「今年使った助けで、来年も使いたいものはある？」";
    } else if (index === 0) {
      focus = "今の様子と、本人が選びたい方法を確かめる";
      activity = "まず確かめる：" + checks[0] + "。できていること・好きなことから始める。";
      opening = words.start;
    } else if (index === 1) {
      focus = "見本と手掛かりを使って、やり方を知る";
      activity = "見本を使う：" + model + "。本人が選んだ方法で一つ確かめる。";
      opening = words.model;
    } else if (index === 2) {
      focus = "手掛かりを残して、本人が選んだ方法で練習する";
      activity = "短く試す：" + practice + "。量や速さを調整し、途中で休憩・変更を選べるようにする。";
      opening = words.during;
    } else if (index === 3 && scope === "annual") {
      focus = "実際の授業で使い、次の支援を相談する";
      activity = "本人が選んだ授業で試す。使った手掛かりと負担を確認し、関係する先生と次の調整を相談する。";
      opening = "「授業でもこの方法を使ってみる？合わなければ一緒に変えよう。」";
    } else if (index === 3) {
      focus = "やりにくい所を調整して、方法を選び直す";
      activity = "手掛かりや課題量を一つだけ変え、前と比べて本人と確かめる。";
      opening = "「どこを変えるとやりやすそう？見本・量・休憩から一つ選ぼう。」";
    } else if (index === 4) {
      focus = "別の場面でも、必要な手掛かりを使えるか確かめる";
      activity = "本人が選んだ似た場面で短く試す。見学や別の役割も選べるようにする。";
      opening = "「似た場面で使うなら、どのカードや道具を持っておく？」";
      stuck = "「今は見ている・一緒にする・あとで試す、も選べるよ。」";
    } else {
      focus = "使いやすかった方法と、次に必要な助けを整理する";
      activity = "本人の希望、観察した事実、負担感を分けて振り返り、次の目標を相談する。";
      opening = "「役に立った助けはどれ？続けたいものや、変えてほしいことはある？」";
      stuck = "「言葉にしにくければ、カードを指して教えてね。」";
    }
    if (scope === "annual" && card.id !== plan.card) {
      focus = card.goal || "選んだテーマの目標を本人と確かめる";
      activity = "この期の場面を確かめる：" + checks[0] + "。見本を示す：" + model +
        "。本人が選んだ方法で短く試し、必要な助けを相談する。";
      opening = words.start;
      stuck = words.stuck;
    }
    var support = helps[Math.min(index, helps.length - 1)];
    var chosen = (plan.adaptations || []).map(function (key) { return adaptations[key]; }).filter(Boolean);
    var adjustment = activityAdjustments(plan, card, index, scope);
    if (adjustment.activity) activity += " " + adjustment.activity;
    if (plan.strength && index === 0) activity += " 好きなこと・得意なこと「" + plan.strength + "」を使える例を本人と選ぶ。";
    activity += " 15〜20分の例：導入3分、活動10〜12分、振り返り3〜5分。負担に応じて短くする。";
    if (chosen.length) support += "。" + chosen.map(function (item) { return item.support; }).join("。") + "。";
    if (plan.strength) support += "。得意なこと・好きなこと（" + plan.strength + "）を入り口に使う。";
    if (plan.situation) activity += " 支援場面：" + plan.situation;
    var teacher = "始める前：" + opening +
      "\n活動中：" + (index === 0 ? "「どんな時にやりやすい？話す・指さす、どちらでもいいよ。」" : words.during) +
      "\n振り返り：「どの助けが使いやすかった？続けたい・変えたい・まだ分からない、から選んでいいよ。」";
    if (chosen.length) teacher += "\n選んだ支援の言葉：" + chosen.map(function (item) { return item.words; }).join(" ");
    if (adjustment.aid && (index === 1 || index === 2 || scope === "annual")) teacher += "\n教材を使う時：" + adjustment.aid.words;
    if (plan.preference) teacher += "\n希望の確認：本人の希望「" + plan.preference + "」を確かめ、変えたい時も伝えられるようにする。";
    return {
      label: scope === "annual" ? period : "第" + (index + 1) + "回",
      card: card.id, cardTitle: card.title, posterTitle: themePosterTitle(card),
      focus: focus, activity: activity, support: support, teacher: teacher, ifHard: stuck,
      review: measures[Math.min(index, measures.length - 1)] + "。本人の言葉・負担感・教師の観察は分けて記録する。",
      visual: visualSteps(kind, index, card, scope), visualRuby: ["", "", ""],
      choice: plan.preference ? "本人の希望を計画に反映：" + plan.preference : "本人が方法・量・参加の仕方を選べるようにする。"
    };
  }
  function generate() {
    var card = cardById($("pm-card").value);
    if (!card) { say("支援テーマを選んでください。"); return; }
    var scope = $("pm-scope").value;
    var plan = {
      id: "PM-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7),
      created: new Date().toLocaleDateString("ja-JP"),
      scope: scope,
      title: $("pm-title").value.trim() || card.title,
      posterTitle: $("pm-title").value.trim() || themePosterTitle(card),
      ruby: $("pm-ruby").checked,
      card: card.id,
      cardTitle: card.title,
      grade: $("pm-grade").value,
      goal: $("pm-goal").value.trim() || card.goal || "",
      strength: $("pm-strength").value.trim(),
      preference: $("pm-preference").value.trim(),
      situation: $("pm-situation").value.trim(),
      schoolCalendar: $("pm-calendar").value.trim(),
      adaptations: selectedAdaptations(),
      aidKey: $("pm-aid") ? $("pm-aid").value : "auto",
      periodCount: scope === "annual" ? Number($("pm-period-count").value) || 3 : 6,
      phases: []
    };
    var labels = scope === "annual"
      ? $("pm-calendar").value.split(/[,、，]/).map(function (item) { return item.trim(); }).filter(Boolean).slice(0, 4)
      : [];
    if (scope === "annual") {
      labels = labels.slice(0, plan.periodCount);
      while (labels.length < plan.periodCount) labels.push((labels.length + 1) + "期");
    }
    var count = plan.periodCount;
    for (var i = 0; i < count; i++) {
      var other = scope === "annual" && i > 0 ? $("pm-annual-card-" + i) : null;
      var phaseCard = other && other.value ? cardById(other.value) || card : card;
      plan.phases.push(buildPhase(phaseCard, i, scope, labels[i], plan));
    }
    window.pmCurrentPlan = plan;
    renderPlan(plan, card, true);
    $("pm-preview").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  var posterReadings = {
    "体育":"たいいく","英語":"えいご","算数":"さんすう","数学":"すうがく","活動":"かつどう","学習":"がくしゅう",
    "順番":"じゅんばん","場面":"ばめん","方法":"ほうほう","希望":"きぼう","見本":"みほん","一緒":"いっしょ",
    "見る":"みる","選ぶ":"えらぶ","伝える":"つたえる","試す":"ためす","一つ":"ひとつ","確かめる":"たしかめる",
    "合図":"あいず","距離":"きょり","安全":"あんぜん","図":"ず","物":"もの","式":"しき","文":"ぶん",
    "言葉":"ことば","文字":"もじ","音":"おと","声":"こえ","指":"ゆび","形":"かたち","比べる":"くらべる",
    "要点":"ようてん","資料":"しりょう","授業":"じゅぎょう","次":"つぎ","困った":"こまった","休憩":"きゅうけい",
    "線":"せん","面":"めん","使う":"つかう","戻す":"もどす","動く":"うごく","動かす":"うごかす","確認":"かくにん",
    "受け止める":"うけとめる","転がす":"ころがす","並べる":"ならべる","距離を調整":"きょりをちょうせい",
    "試した方法":"ためしたほうほう","使いやすさ":"つかいやすさ","次を決める":"つぎをきめる","一つ動く":"ひとつうごく",
    "一つ試す":"ひとつためす","一つ動かす":"ひとつうごかす","決める":"きめる","調整":"ちょうせい",
    "比べる":"くらべる","選び直す":"えらびなおす","並べる":"ならべる","試す":"ためす",
    "木":"き","林":"はやし","二つ":"ふたつ","数":"かず","全部":"ぜんぶ","増える":"ふえる"
  };
  var readingPattern = new RegExp(Object.keys(posterReadings).sort(function (a, b) { return b.length - a.length; }).join("|"), "g");
  function posterText(value, withRuby, reading) {
    var text = String(value || "");
    if (!withRuby) return esc(text);
    if (reading) return "<ruby>" + esc(text) + "<rt>" + esc(reading) + "</rt></ruby>";
    var out = "", last = 0, match;
    readingPattern.lastIndex = 0;
    while ((match = readingPattern.exec(text))) {
      out += esc(text.slice(last, match.index)) + "<ruby>" + esc(match[0]) +
        "<rt>" + esc(posterReadings[match[0]]) + "</rt></ruby>";
      last = match.index + match[0].length;
    }
    return out + esc(text.slice(last));
  }
  // Original, printable classroom examples. The pictures are drawn here so they
  // remain available offline and do not reproduce illustrations from the books.
  function aidSvg(content) {
    return '<svg class="pm-aid-svg" viewBox="0 0 100 80" aria-hidden="true" focusable="false">' + content + '</svg>';
  }
  function dots(count, crossed, start) {
    var out = "", offset = start || 0;
    for (var n = 0; n < count; n++) {
      var x = 18 + (n % 5) * 16, y = 40;
      out += '<circle cx="' + x + '" cy="' + y + '" r="6" class="pm-aid-fill"/>';
      if (n >= count - (crossed || 0)) out += '<path d="M' + (x-7) + ' 33l14 14m0-14l-14 14"/>';
    }
    if (offset) out += '<path d="M12 57h76"/>';
    return aidSvg(out);
  }
  var aidArt = {
    tree: function (two) {
      return aidSvg(two ? '<path d="M24 24h24m-12-13v49m0-35L20 45m16-20 15 20M57 24h24m-12-13v49m0-35L53 45m16-20 15 20"/>' :
        '<text x="50" y="57" text-anchor="middle" class="pm-aid-kanji">木</text>');
    },
    forest: function () { return aidSvg('<text x="50" y="57" text-anchor="middle" class="pm-aid-kanji">林</text>'); },
    person: function () { return aidSvg('<circle cx="50" cy="19" r="9" class="pm-aid-fill"/><path d="M50 28v23m0-17L32 45m18-11 18 11M50 51L36 69m14-18 14 18"/>'); },
    racket: function () { return aidSvg('<ellipse cx="45" cy="28" rx="17" ry="21" transform="rotate(30 45 28)" class="pm-aid-fill"/><path d="M55 46l13 20 5-4-13-20M37 17l21 16M32 26l22 16M46 10l-13 28M56 17L42 47"/>'); },
    ball: function () { return aidSvg('<circle cx="50" cy="38" r="23" class="pm-aid-fill"/><path d="M34 20q24 18 0 36M66 20q-24 18 0 36"/>'); },
    cat: function () { return aidSvg('<path d="M25 34l3-20 16 12q6-2 12 0l16-12 3 20q8 11 3 24-6 12-28 12T22 58q-5-13 3-24z" class="pm-aid-fill"/><path d="M34 42h4m24 0h4m-20 7 4 4 4-4m-4 4q-5 8-10 2m10-2q5 8 10 2M30 51l-15-4m16 9-16 2m55-7 15-4m-16 9 16 2"/>'); },
    letters: function () { return aidSvg('<rect x="7" y="23" width="26" height="33" rx="4" class="pm-aid-fill"/><rect x="37" y="23" width="26" height="33" rx="4" class="pm-aid-fill"/><rect x="67" y="23" width="26" height="33" rx="4" class="pm-aid-fill"/><text x="20" y="46">c</text><text x="50" y="46">a</text><text x="80" y="46">t</text>'); },
    signal: function () { return aidSvg('<path d="M25 68V13m0 3h44l-8 13 8 13H25" class="pm-aid-fill"/><path d="M15 68h22"/>'); },
    roll: function () { return aidSvg('<path d="M5 64h90M11 50h18m-12-8h13m23-18h30m-8-7 8 7-8 7"/><circle cx="43" cy="51" r="12" class="pm-aid-fill"/><path d="M37 41q11 9 0 20"/>'); },
    receive: function () { return aidSvg('<circle cx="50" cy="25" r="12" class="pm-aid-fill"/><path d="M10 66l14-20 17 10m49 10L76 46 59 56M22 69q28 8 56 0"/>'); },
    move: function () { return aidSvg('<circle cx="45" cy="17" r="8" class="pm-aid-fill"/><path d="M45 25v25m0-20L24 12m21 18 22-18M45 50L32 70m13-20 13 20M76 46h16m-6-6 6 6-6 6"/>'); },
    apples: function () { return aidSvg('<g class="pm-aid-fill"><path d="M19 32q-11-5-12 8t12 19q12-3 12-19t-12-8zM49 32q-11-5-12 8t12 19q12-3 12-19t-12-8zM79 32q-11-5-12 8t12 19q12-3 12-19t-12-8z"/></g><path d="M19 33l2-10m28 10 2-10m28 10 2-10"/>'); },
    question: function () { return aidSvg('<rect x="17" y="16" width="66" height="50" rx="8" class="pm-aid-fill"/><text x="50" y="53" class="pm-aid-question">?</text>'); }
  };
  var lessonAids = {
    kanji: {title:"漢字：木と林の部品カード", steps:["木","木を二つ並べる","林"], art:[function(){return aidArt.tree();},function(){return aidArt.tree(true);},aidArt.forest], words:"「木を二つ、横に置くと林になるね。見本を見ながら指で選んでもいいよ。」", note:"木と林の例です。形と読みを分けて確認します。"},
    sentence: {title:"英語：I play tennis. の語順カード", steps:["I（わたし）","play（する）","tennis（テニス）"], art:[aidArt.person,aidArt.racket,aidArt.ball], words:"「I はだれ、play はすること。I play tennis. と順に並べよう。指さしでもいいよ。」", note:"絵を手掛かりに、だれが・どうする・何を、の順を確かめます。"},
    word: {title:"英語：cat の絵と文字カード", steps:["ねこの絵を見る","c・a・t を見る","cat を確かめる"], art:[aidArt.cat,aidArt.letters,aidArt.cat], words:"「この絵は cat。音を一緒に聞こう。文字を指で追う？もう一度聞く？」", note:"一語の例です。教師が発音を示し、聞く・指す・読む方法を選べます。"},
    add: {title:"算数：3＋2 の数のカード", steps:["3こ","2こを合わせる","あわせて5こ"], art:[function(){return dots(3);},function(){return aidSvg('<g class="pm-aid-fill"><circle cx="14" cy="32" r="6"/><circle cx="30" cy="32" r="6"/><circle cx="46" cy="32" r="6"/><circle cx="65" cy="48" r="6"/><circle cx="81" cy="48" r="6"/></g><path d="M42 57h24m-6-5 6 5-6 5"/>');},function(){return dots(5);}], words:"「3こに2こを合わせるよ。物を動かして、全部でいくつか一緒に数えよう。」", note:"具体物を同じように動かして確かめられます。"},
    subtract: {title:"算数：5−2 の数のカード", steps:["5こある","2こをとる","のこり3こ"], art:[function(){return dots(5);},function(){return dots(5,2);},function(){return dots(3);}], words:"「5こから2こをよけよう。よけた物と残った物を分けて、残りを数えてみよう。」", note:"斜線は取り除く物です。実物で動かしてもかまいません。"},
    problem: {title:"算数：文章題の図のカード", steps:["りんごが3こ","2こふえる","ぜんぶで何こ？"], art:[aidArt.apples,function(){return dots(2);},aidArt.question], words:"「最初に3こ、あとから2こ。分かっている数に印を付けよう。何を聞かれているかな？」", note:"例：りんごが3こあります。2こふえました。全部で何こですか。図・実物・式から選びます。"},
    roll: {title:"体育：ボールを転がす順番", steps:["合図を見る","ボールを転がす","受け止める"], art:[aidArt.signal,aidArt.roll,aidArt.receive], words:"「相手が準備できたら合図を出そう。床をゆっくり転がすよ。距離を変えてもいいよ。」", note:"安全な間隔を確かめ、相手が準備できてから始めます。見学や別の役割も選べます。"},
    movement: {title:"体育：動きと安全のカード", steps:["見本を見る","一つ動く","安全を確かめる"], art:[function(){return aidSvg('<path d="M10 40q17-19 40-19t40 19Q73 59 50 59T10 40z" class="pm-aid-fill"/><circle cx="50" cy="40" r="9"/>');},aidArt.move,aidArt.signal], words:"「動く場所を一緒に見よう。見本を見て一つだけ試す？休憩や見学も選べるよ。」", note:"動線と間隔を大人が確認します。痛みや不安があれば止めます。"}
  };
  function suggestedAid(card) {
    if (!card) return "none";
    var title = String(card.title || ""), kind = visualKind(card);
    if (kind === "pe") return /転が/.test(title) ? "roll" : "movement";
    if (kind === "english") return /音|文字|単語|スペル|アルファベット/.test(title) ? "word" : "sentence";
    if (kind === "math") {
      if (/文章題/.test(title)) return "problem";
      if (/引き算|ひき算|減算/.test(title)) return "subtract";
      if (/足し算|たし算|加算/.test(title)) return "add";
      return "none";
    }
    if (kind === "reading" && /漢字/.test(title)) return "kanji";
    return "none";
  }
  function getAid(plan, card) {
    var key = plan && plan.aidKey || "auto";
    if (key === "auto") key = suggestedAid(card);
    return lessonAids[key] || null;
  }
  function aidTiles(aid, ruby) {
    return '<div class="pm-aid-tiles">' + aid.steps.map(function (label, i) {
        return '<div class="pm-aid-tile">' + aid.art[i]() + '<b>' + posterText(label, ruby) + '</b></div>';
      }).join("") + '</div>';
  }
  function aidMarkup(plan, card, button) {
    var aid = getAid(plan, card);
    if (!aid) return "";
    return '<section class="pm-aid"><h3>授業ですぐ見せるカード</h3><h4>' + esc(aid.title) + '</h4>' +
      aidTiles(aid, plan.ruby) + '<p>' + esc(aid.note) + '</p><p class="pm-cue"><b>先生の言葉の例：</b>' + esc(aid.words) + '</p>' +
      (button ? '<button type="button" class="button-light" data-pm="print-aid">この教材を印刷／PDF</button>' : "") + '</section>';
  }
  function printAid(plan) {
    if (!plan) return;
    var card = cardById(plan.card), aid = getAid(plan, card);
    if (!aid) return;
    var markup = '<section class="pm-aid"><h1>' + posterText(aid.title, plan.ruby) + '</h1>' +
      aidTiles(aid, plan.ruby) + '</section>';
    var old = $("pm-print-area"); if (old) old.remove();
    if (!$("pm-aid-print-style")) {
      var style = document.createElement("style"); style.id = "pm-aid-print-style";
      style.textContent = '@media screen{#pm-print-area{display:none!important}}@media print{@page{margin:12mm}body>*:not(#pm-print-area){display:none!important}#pm-print-area{display:block!important;background:white!important;color:#17333a!important}#pm-print-area .pm-aid{border:0;padding:0;background:white}#pm-print-area .pm-aid-svg{width:100%;height:auto;max-height:none}#pm-print-area .pm-aid-tiles{display:flex}#pm-print-area .pm-aid-tile{flex:1}#pm-print-area h1{font-size:22pt}#pm-print-area .pm-aid-tile b{font-size:18pt}}';
      document.head.appendChild(style);
    }
    var area = document.createElement("div"); area.id = "pm-print-area"; area.innerHTML = markup;
    document.body.appendChild(area);
    var cleanup = function () { area.remove(); window.removeEventListener("afterprint", cleanup); };
    window.addEventListener("afterprint", cleanup);
    try { window.print(); } catch (error) { cleanup(); say("印刷を開けませんでした。ブラウザーの印刷機能をお試しください。"); }
  }
  function visualMarkup(phase, card, withRuby) {
    return '<div class="pm-visual" aria-label="掲示用の順番">' +
      phase.visual.map(function (item, index) {
        return (index ? '<span class="pm-visual-arrow" aria-hidden="true">→</span>' : "") +
          '<span class="pm-visual-step">' + pictogram(visualKind(card), item) +
          '<b>' + (index + 1) + '</b><span>' + posterText(item, withRuby, phase.visualRuby && phase.visualRuby[index]) + '</span></span>';
      }).join("") + "</div>";
  }
  function artMarkup(card) {
    try {
      var source = typeof img === "function" ? img(card) : "";
      return source ? '<img src="' + esc(source) + '" alt="支援テーマのイラスト">' : "";
    } catch (error) { return ""; }
  }
  function phaseField(label, name, value, index, rows) {
    return '<label class="pm-editfield">' + esc(label) + '<textarea rows="' + rows + '" data-pm-field="' + esc(name) + '" data-pm-index="' + index + '">' + esc(value) + "</textarea></label>";
  }
  function posterEditor(phase, index) {
    return '<details class="pm-poster-edit"><summary>掲示のことばを直す</summary>' +
      phase.visual.map(function (label, step) {
        return '<label>' + (step + 1) + '番目 <input maxlength="24" data-pm-index="' + index +
          '" data-pm-visual-index="' + step + '" value="' + esc(label) + '"></label>' +
          '<label>ふりがな（必要な時だけ）<input maxlength="48" data-pm-index="' + index +
          '" data-pm-reading-index="' + step + '" value="' + esc(phase.visualRuby && phase.visualRuby[step] || "") + '"></label>';
      }).join("") + '</details>';
  }
  function renderPlan(plan, card, editable) {
    var host = $("pm-preview");
    if (!host || !plan) return;
    host.innerHTML = '<article class="pm-plan">' +
      '<div class="pm-plan-head"><div><span class="eyebrow">' + (plan.scope === "annual" ? "年間の見通し（" + plan.phases.length + "期）" : "単元計画（6回）") + '</span>' +
      '<h3>' + esc(plan.title) + '</h3><p class="pm-note">' + esc(plan.grade) + " · カード " + esc(plan.card) + " · " + esc(plan.created) + '</p></div><div class="pm-art">' + artMarkup(card || cardById(plan.card)) + '</div></div>' +
      '<div class="pm-cue"><span class="pm-label">目標のたたき台</span><p>' + esc(plan.goal) + '</p>' +
      (plan.strength ? '<p><b>強み・好きなこと：</b>' + esc(plan.strength) + '</p>' : "") +
      (plan.preference ? '<p><b>本人の希望：</b>' + esc(plan.preference) + '</p>' : "") + '</div>' +
      aidMarkup(plan, card || cardById(plan.card), true) +
      plan.phases.map(function (phase, index) {
        var phaseCard = cardById(phase.card) || card || cardById(plan.card);
        return '<section class="pm-phase"><div><span class="pm-label">' + esc(phase.label) + '</span>' +
          (plan.scope === "annual" && phase.cardTitle ? '<p class="pm-note">テーマ：' + esc(phase.cardTitle) + '</p>' : "") +
          (editable ? phaseField("この回のねらい", "focus", phase.focus, index, 2) : '<h4>' + esc(phase.focus) + '</h4>') +
          (editable ? phaseField("活動", "activity", phase.activity, index, 3) : '<p><b>活動：</b>' + esc(phase.activity) + '</p>') +
          '<p><b>手掛かり：</b>' + esc(phase.support) + '</p>' +
          '<p><b>振り返る：</b>' + esc(phase.review) + '</p></div><div>' +
          visualMarkup(phase, phaseCard, plan.ruby) +
          (editable ? posterEditor(phase, index) : "") +
          (editable ? phaseField("先生の言葉の例", "teacher", phase.teacher, index, 3) : '<p class="pm-cue"><span class="pm-label">先生の言葉の例</span><br>' + esc(phase.teacher) + '</p>') +
          '<p class="pm-cue"><span class="pm-label">難しそうな時</span><br>' + esc(phase.ifHard) + '</p>' +
          '<p class="pm-note">' + esc(phase.choice) + '</p>' +
          '<button type="button" class="button-light button-small" data-pm="print-phase" data-phase-index="' + index + '">この回の掲示カードを印刷</button></div></section>';
      }).join("") +
      '<p class="pm-note">絵は手順の手掛かりです。本人に伝わりにくい場合は、実物・写真・本人が選んだ絵に置き換えてください。</p>' +
      '<p class="notice">これは計画の下書きです。学校の教育課程、本人の希望、実際の観察と安全面を確かめ、必要な支援を本人の意思なく外さないよう調整してください。記録・計画の件数から効果を断定しません。</p>' +
      '<div class="actionrow">' +
      (editable ? '<button type="button" class="button-primary" data-pm="save">この計画を保存</button><button type="button" class="button-light" data-pm="print-current">計画全体を印刷／PDF</button><button type="button" class="button-light" data-pm="export-current">JSON保存</button>' : "") +
      '</div></article>';
  }
  function printSequence(phase, card, withRuby) {
    return '<div class="pm-print-sequence">' + phase.visual.map(function (label, i) {
      return '<div class="pm-print-step">' + pictogram(visualKind(card), label) +
        '<b>' + (i + 1) + '</b><span>' + posterText(label, withRuby, phase.visualRuby && phase.visualRuby[i]) + '</span></div>';
    }).join("") + '</div>';
  }
  function printPlan(plan, phaseOnly) {
    if (!plan) return;
    var single = typeof phaseOnly === "number" && Number.isInteger(phaseOnly) &&
      phaseOnly >= 0 && phaseOnly < plan.phases.length;
    var phases = single ? [plan.phases[phaseOnly]] : plan.phases;
    var card = cardById(plan.card);
    var previous = $("pm-print-area");
    if (previous) previous.remove();
    if (!$("pm-print-styles")) {
      var style = document.createElement("style");
      style.id = "pm-print-styles";
      style.textContent =
        "@media screen{#pm-print-area{display:none!important}}" +
        "@media print{" +
        "@page{margin:12mm}html,body{margin:0!important;padding:0!important;background:white!important;color:#17333a!important}" +
        "body>*:not(#pm-print-area){display:none!important}" +
        "#pm-print-area,#pm-print-area *{visibility:visible!important;box-sizing:border-box!important}" +
        "#pm-print-area{display:block!important;font:14pt/1.5 -apple-system,BlinkMacSystemFont,'Hiragino Kaku Gothic ProN','Yu Gothic',sans-serif!important;color:#17333a!important}" +
        "#pm-print-area h1{font-size:22pt;margin:0 0 8mm}#pm-print-area h2{font-size:16pt;margin:0 0 3mm}" +
        "#pm-print-area p{margin:2mm 0;white-space:pre-wrap}" +
        "#pm-print-area .pm-print-phase{border:1px solid #829e96;padding:5mm;margin:4mm 0;break-inside:avoid}" +
        "#pm-print-area .pm-print-sequence{display:flex!important;gap:3mm;align-items:stretch;margin:4mm 0;break-inside:avoid}" +
        "#pm-print-area .pm-print-step{flex:1;text-align:center;border:2px solid #456d63;border-radius:3mm;padding:3mm 1mm;font-weight:700}" +
        "#pm-print-area .pm-print-step svg{display:block;width:20mm;height:16mm;margin:0 auto 2mm;stroke:#173c3c;stroke-width:2.2;fill:none;stroke-linecap:round;stroke-linejoin:round}" +
        "#pm-print-area .pm-print-step svg .accent{fill:#cce8df}#pm-print-area .pm-print-step svg text{stroke:none;fill:#173c3c;font:700 12px sans-serif}" +
        "#pm-print-area .pm-print-step b,#pm-print-area .pm-print-step span{display:block}#pm-print-area .pm-print-step b{font-size:12pt}" +
        "#pm-print-area .pm-poster .pm-print-step{padding:7mm 2mm;font-size:18pt}#pm-print-area .pm-poster .pm-print-step svg{width:27mm;height:22mm}" +
        "#pm-print-area .pm-poster{break-inside:avoid}#pm-print-area .pm-print-note{font-size:10pt}" +
        "#pm-print-area .pm-print-art img{width:23mm;height:21mm;object-fit:contain;float:right}" +
        "}";
      document.head.appendChild(style);
    }
    var area = document.createElement("div");
    area.id = "pm-print-area";
    if (single) {
      card = cardById(phases[0].card) || card;
      var title = phases[0].card && phases[0].card !== plan.card
        ? phases[0].posterTitle || themePosterTitle(card) : plan.posterTitle || "活動の順番";
      area.innerHTML = '<section class="pm-poster"><h1>' + posterText(title, plan.ruby) + '</h1>' +
        printSequence(phases[0], card, plan.ruby) +
        '<p>困ったら、見本・休憩・別の方法を選べます。</p></section>';
    } else {
      area.innerHTML = '<div class="pm-print-art">' + artMarkup(card) + '</div><h1>' + esc(plan.title) + '</h1>' +
        '<p>' + esc(plan.grade) + " · 目標：" + esc(plan.goal) + '</p>' +
        (plan.strength ? '<p>強み・好きなこと：' + esc(plan.strength) + '</p>' : "") +
        (plan.preference ? '<p>本人の希望：' + esc(plan.preference) + '</p>' : "") +
        phases.map(function (phase) {
          return '<section class="pm-print-phase"><h2>' + esc(phase.label) + "｜" + esc(phase.focus) +
            '</h2><p>活動：' + esc(phase.activity) + '</p><p>手掛かり：' + esc(phase.support) + '</p>' +
            printSequence(phase, cardById(phase.card) || card, plan.ruby) + '<p>先生の言葉：' + esc(phase.teacher) + '</p>' +
            '<p>難しそうな時：' + esc(phase.ifHard) + '</p><p>振り返り：' + esc(phase.review) + '</p></section>';
        }).join("") +
        '<p class="pm-print-note">計画の下書きです。本人の希望、学校の教育課程、安全面を確認してください。個人を特定できる情報がないか確認してから共有してください。</p>';
    }
    document.body.appendChild(area);
    var cleanup = function () {
      var node = $("pm-print-area");
      if (node) node.remove();
      window.removeEventListener("afterprint", cleanup);
    };
    window.addEventListener("afterprint", cleanup);
    try { window.print(); }
    catch (error) { cleanup(); say("印刷を開けませんでした。ブラウザーの印刷機能をお試しください。"); }
  }
  function saveCurrent() {
    var plan = window.pmCurrentPlan;
    if (!plan) return;
    var items = loadPlans();
    var oldIndex = items.findIndex(function (item) { return item.id === plan.id; });
    if (oldIndex >= 0) items[oldIndex] = plan; else items.unshift(plan);
    if (savePlans(items)) { renderSaved(); say("計画をこの端末に保存しました。"); }
  }
  function renderSaved() {
    var host = $("pm-saved");
    if (!host) return;
    var items = loadPlans();
    host.innerHTML = items.length ? items.map(function (item, index) {
      return '<div class="pm-saved-item"><b>' + esc(item.scope === "annual" ? "年間" : "単元") + " · " + esc(item.title) + '</b><p>' +
        esc(item.created) + " · " + esc(item.grade) + " · " + item.phases.length + "回分</p>" +
        '<button type="button" class="button-light button-small" data-pm="open-saved" data-index="' + index + '">開いて編集</button> ' +
        '<button type="button" class="button-light button-small" data-pm="print-saved" data-index="' + index + '">印刷／PDF</button> ' +
        '<button type="button" class="button-ghost button-small" data-pm="delete" data-index="' + index + '">削除</button></div>';
    }).join("") : '<div class="empty">まだ保存した計画はありません。支援テーマを選んで、たたき台を作れます。</div>';
  }
  function openPlan(index) {
    var plan = loadPlans()[index];
    if (!plan) return;
    window.pmCurrentPlan = plan;
    renderPlan(plan, cardById(plan.card), true);
    $("pm-preview").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function deletePlan(index) {
    var items = loadPlans();
    if (!items[index] || !window.confirm("この計画を削除しますか？")) return;
    items.splice(index, 1); savePlans(items); renderSaved(); say("計画を削除しました。");
  }
  function downloadJson(name, value) {
    var link = document.createElement("a");
    var url = URL.createObjectURL(new Blob([JSON.stringify(value, null, 2)], { type: "application/json;charset=utf-8" }));
    link.href = url; link.download = name; document.body.appendChild(link); link.click(); link.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }
  function exportAll() {
    downloadJson("自立活動_単元・年間計画.json", { exported: new Date().toISOString(), plans: loadPlans() });
  }
  function importPlans(event) {
    var file = event.target.files && event.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) { say("JSONファイルは2MB以下にしてください。"); event.target.value = ""; return; }
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var data = JSON.parse(String(reader.result));
        var incoming = Array.isArray(data) ? data : data.plans;
        if (!Array.isArray(incoming)) throw new Error("plans");
        var clean = incoming.filter(function (item) {
          return item && typeof item.title === "string" && typeof item.goal === "string" && Array.isArray(item.phases) &&
            item.phases.length >= 2 && item.phases.length <= 6 && item.phases.every(function (phase) {
              return phase && typeof phase.focus === "string" && typeof phase.teacher === "string" && Array.isArray(phase.visual) && phase.visual.length === 3;
            });
        }).slice(0, 100);
        var current = loadPlans();
        var seen = new Set(current.map(function (item) { return item.id; }));
        clean.forEach(function (item) { if (!seen.has(item.id)) current.push(item); });
        if (savePlans(current)) { renderSaved(); say(clean.length + "件の計画を読み込みました。"); }
      } catch (error) { say("このJSONは計画データとして読み込めませんでした。"); }
      event.target.value = "";
    };
    reader.readAsText(file);
  }
  function init() {
    var view = $("view-lessons");
    if (!view) return;
    installStyles(); ensurePanel();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
