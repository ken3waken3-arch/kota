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
      '<p class="pm-help">まず支援カードを1枚選べば、計画のたたき台ができます。各回の「ねらい・活動・先生の言葉」はその場で直せます。診断名・検査の点数・氏名は入力しないでください。</p>' +
      '<div class="pm-grid">' +
      '<div class="pm-field"><label for="pm-scope">作る計画</label><select id="pm-scope"><option value="unit">単元計画（6回）</option><option value="annual">年間の見通し（4期）</option></select></div>' +
      '<div class="pm-field"><label for="pm-card">扱いたい困り・支援テーマ</label><select id="pm-card">' + cardOptions(selected) + '</select></div>' +
      '<div class="pm-field"><label for="pm-title">単元や活動の名前（任意）</label><input id="pm-title" placeholder="例：体育のボール運動、気持ちの伝え方"></div>' +
      '<div class="pm-field"><label for="pm-grade">学年・段階</label><select id="pm-grade"><option>小学校低学年</option><option>小学校高学年</option><option selected>中学生</option><option>高校生</option></select></div>' +
      '<div class="pm-field pm-wide"><label for="pm-goal">この計画で目指すこと（カードから入ります。必要なら編集）</label><textarea id="pm-goal"></textarea></div>' +
      '<div class="pm-field"><label for="pm-strength">できていること・好きなこと（任意）</label><textarea id="pm-strength" placeholder="例：見本があると始めやすい／ボールを使う活動が好き"></textarea></div>' +
      '<div class="pm-field"><label for="pm-situation">支援したい場面（任意・個人が分かる情報は書かない）</label><textarea id="pm-situation" placeholder="例：体育で順番を待つ時／文章題の条件を読む時"></textarea></div>' +
      '<div class="pm-field"><label for="pm-preference">本人が選びたいこと・希望（任意）</label><textarea id="pm-preference" placeholder="例：一人で試す前に、先生と一度見本を見たい"></textarea></div>' +
      '<div class="pm-field pm-wide"><label for="pm-calendar">年間の区切り名（年間計画の時だけ・任意）</label><input id="pm-calendar" value="1期, 2期, 3期, 4期" aria-describedby="pm-calendar-help"><small id="pm-calendar-help" class="pm-note">学校の学期名に合わせて書き換えられます。</small></div>' +
      '</div>' +
      '<div class="actionrow"><button type="button" class="button-primary" data-pm="generate">計画のたたき台を作る</button><button type="button" class="button-light" data-pm="export-all">計画をJSON保存</button><button type="button" class="button-light" data-pm="import">JSONを読み込む</button><input class="hide" type="file" id="pm-import-file" accept="application/json,.json"></div>' +
      '<p class="pm-note">計画・保存データはこの端末内です。JSONを保存すれば別の端末へ移せます。学校の教育課程と本人の希望に合わせて確認してから使ってください。</p>' +
      '<div id="pm-preview"></div><div class="space-top"><h3 class="section-title">保存した計画</h3><div id="pm-saved" class="pm-saved"></div></div>';
    anchor.parentNode.insertBefore(panel, anchor);
    updateGoal();
    renderSaved();
    panel.addEventListener("change", function (event) {
      if (event.target && event.target.id === "pm-card") updateGoal();
    });
    panel.addEventListener("input", function (event) {
      var field = event.target && event.target.getAttribute("data-pm-field");
      var index = event.target && Number(event.target.getAttribute("data-pm-index"));
      if (!field || !window.pmCurrentPlan || !window.pmCurrentPlan.phases[index]) return;
      window.pmCurrentPlan.phases[index][field] = event.target.value;
      if (field === "activity") {
        var phase = window.pmCurrentPlan.phases[index];
        phase.visual[2] = shortVisual(event.target.value, phase.visual[2]);
        var phaseNode = event.target.closest(".pm-phase");
        var visualStep = phaseNode && phaseNode.querySelectorAll(".pm-visual-step span")[2];
        if (visualStep) visualStep.textContent = phase.visual[2];
      }
    });
    panel.addEventListener("click", function (event) {
      var button = event.target.closest("[data-pm]");
      if (!button) return;
      var action = button.getAttribute("data-pm");
      if (action === "generate") generate();
      if (action === "save") saveCurrent();
      if (action === "print-current") printPlan(window.pmCurrentPlan);
      if (action === "print-phase") printPlan(window.pmCurrentPlan, Number(button.getAttribute("data-phase-index")));
      if (action === "print-saved") printPlan(loadPlans()[Number(button.getAttribute("data-index"))]);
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
  function listValues(value, fallback) {
    return Array.isArray(value) && value.length ? value : fallback;
  }
  function shortVisual(value, fallback) {
    var text = String(value || fallback || "").replace(/^【[^】]+】\s*/, "").replace(/\s+/g, " ").trim();
    text = text.split(/[。！？、；：]/)[0].trim();
    if (text.length > 12) {
      if (/ボール/.test(text)) return "ボールで試す";
      if (/合図/.test(text)) return "合図を見る";
      if (/見本|手本/.test(text)) return "見本を見る";
      if (/板書|写す|書字|筆写/.test(text)) return "書く量を調整";
      if (/口頭|話す|言葉/.test(text)) return "ことばで伝える";
      if (/図|イラスト|写真/.test(text)) return "図で確かめる";
      if (/カード/.test(text)) return "カードを見る";
      if (/順番|手順|流れ/.test(text)) return "順番を確かめる";
      if (/休憩/.test(text)) return "休憩を選ぶ";
      if (/選ぶ|選択/.test(text)) return "方法を選ぶ";
      return fallback || "一つ試す";
    }
    return text || fallback || "一つ試す";
  }
  function visualKind(card) {
    if (!card) return "general";
    var parts = [card.title, card.category, card.subject, card.goal, card.lesson, card.helps, card.checks, card.words];
    var text = parts.map(function (part) {
      return Array.isArray(part) ? part.join(" ") : String(part || "");
    }).join(" ");
    if (/体育|運動|球技|ボール|陸上|走る|投げる|跳ぶ|身体|からだ|体の動き|協調運動/i.test(text)) return "pe";
    if (/英語|アルファベット|英単語|スペル|発音|フォニックス/i.test(text)) return "english";
    if (/算数|数学|計算|足し算|たし算|引き算|ひき算|数字|数の|文章題|図形|位取り|分数/i.test(text)) return "math";
    if (/国語|漢字|読み|書き|音読|作文|語彙|文章理解/i.test(text)) return "reading";
    if (/会話|コミュニケーション|友人|人間関係|相談|援助要請|断り|お願い|気持ちを伝|SST/i.test(text)) return "talk";
    if (/整理|片付|置き場所|準備|持ち物|予定|順番|手順/i.test(text)) return "organize";
    if (/工作|はさみ|のり|折り紙|手先|巧緻|作業/i.test(text)) return "craft";
    return "general";
  }
  function pictogram(kind) {
    var common = 'class="pm-icon" viewBox="0 0 64 48" aria-hidden="true" focusable="false"';
    if (kind === "pe") return '<svg ' + common + '><path class="accent" d="M43 28a10 10 0 1 0 0 20 10 10 0 0 0 0-20z"/><circle cx="21" cy="9" r="5"/><path d="M20 15l-3 13 10 6M18 20l-9 7M22 19l10 3 5-5M27 34l-7 10M30 35l8 8M37 19l5 4M42 23l-4 3"/></svg>';
    if (kind === "math") return '<svg ' + common + '><rect class="accent" x="5" y="8" width="15" height="30" rx="3"/><rect class="accent" x="24" y="8" width="15" height="30" rx="3"/><rect class="accent" x="43" y="8" width="15" height="30" rx="3"/><text x="10" y="28">1</text><text x="29" y="28">2</text><text x="48" y="28">3</text><path d="M8 42h48"/></svg>';
    if (kind === "reading") return '<svg ' + common + '><path class="accent" d="M5 9q13-4 27 4v28Q18 32 5 37z"/><path class="accent" d="M59 9q-13-4-27 4v28q14-9 27-4z"/><path d="M32 13v28M10 17q8-2 15 2M10 23q8-2 15 2M39 19q8-4 15-2M39 25q8-4 15-2"/></svg>';
    if (kind === "english") return '<svg ' + common + '><rect class="accent" x="5" y="8" width="20" height="31" rx="4"/><rect class="accent" x="39" y="8" width="20" height="31" rx="4"/><text x="11" y="29">A</text><text x="44" y="29">a</text><path d="M28 22h8M33 18l4 4-4 4"/></svg>';
    if (kind === "talk") return '<svg ' + common + '><circle class="accent" cx="16" cy="16" r="8"/><circle class="accent" cx="48" cy="16" r="8"/><path d="M4 39q2-14 12-14t12 14M36 39q2-14 12-14t12 14"/><path class="accent" d="M22 4h25a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H36l-7 5v-5h-7a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5z"/><path d="M28 12h12"/></svg>';
    if (kind === "organize") return '<svg ' + common + '><rect class="accent" x="7" y="6" width="50" height="38" rx="4"/><path d="M7 18h50M7 31h50M22 18v13M42 18v13M19 12h3M34 25h3M48 38h3"/></svg>';
    if (kind === "craft") return '<svg ' + common + '><path class="accent" d="M9 8h31v32H9z"/><path d="M15 15h19M15 21h15M15 27h17M43 11l13 25M55 10L42 36M39 34l8 5"/></svg>';
    return '<svg ' + common + '><rect class="accent" x="6" y="7" width="52" height="35" rx="4"/><path d="M15 17h8M15 25h15M15 33h19M43 17h7M43 25h7M43 33h7"/></svg>';
  }
  function buildPhase(card, index, scope, period, plan) {
    var lessons = listValues(card.lesson, ["場面を確認する", "手掛かりを使って試す", "使いやすさを振り返る"]);
    var helps = listValues(card.helps, ["本人と手掛かりを一つ選ぶ"]);
    var measures = listValues(card.measure, ["本人が使いやすい方法を選べたか", "本人の希望と負担感"]);
    var checks = listValues(card.checks, ["どの条件だと始めやすいか確かめる"]);
    var label = scope === "annual" ? period : "第" + (index + 1) + "回";
    var focus, activity, teacher, stuck, review, visualLead;
    var taskCue = shortVisual(lessons[Math.min(index, lessons.length - 1)], "手順を確かめる");
    var supportCue = shortVisual(helps[Math.min(index, helps.length - 1)], "ヒントを使う");
    var cardWords = String(card.words || "").trim().replace(/^[「『"'“”]+/, "").replace(/[」』"'“”]+$/, "");
    if (index === 0) {
      focus = "今の様子と、本人が選びたい方法を確かめる";
      activity = checks[0] + "。できていること・好きなことから始める。";
      teacher = (cardWords ? "まず先生から：「" + cardWords + "」と伝える。 " : "") + "「どんな時にやりやすい？話す・指さす・見本を見る、どれでもいいよ。」";
      stuck = "「今すぐ答えなくて大丈夫。選べる形にするね。」";
      visualLead = "いまを知る";
    } else if (index === 1) {
      focus = "見本と手掛かりを使って、やり方を知る";
      activity = lessons[0] + "。必要な絵・実物・短い手順を先に用意する。";
      teacher = "「まず見本を見よう。" + supportCue + "を使って、最初の一つを一緒にやってみる？」";
      stuck = "「見本をもう一度見る？一緒にやる？別の方法にする？」";
      visualLead = "見て確かめる";
    } else if (index === 2) {
      focus = "手掛かりを残して、本人が選んだ方法で練習する";
      activity = lessons[Math.min(1, lessons.length - 1)] + "。課題量や速さを調整し、途中で休憩・変更を選べるようにする。";
      teacher = "「" + taskCue + "を一つ試そう。見本あり・ヒントあり・自分で、どれで始める？」";
      stuck = "「止まっても大丈夫。ヒントを出すか、少し休むか、いっしょに決めよう。」";
      visualLead = "一つ試す";
    } else if (index === 3 && scope === "annual") {
      focus = "本人が選んだ実際の授業・活動で使ってみる";
      activity = lessons[Math.min(2, lessons.length - 1)] + "。担任や関係する先生と、同じ手掛かりを使えるよう相談する。";
      teacher = "「この方法を教室でも使ってみる？見やすさやタイミングを変えたい時は教えてね。」";
      stuck = "「この場面では、どの合図があると分かりやすい？」";
      visualLead = "教室で使う";
    } else if (index === 3) {
      focus = "やりにくい所を調整して、練習方法を選び直す";
      activity = helps[Math.min(1, helps.length - 1)] + "。変える条件は一度に一つにする。";
      teacher = "「少しやり方を変えてみよう。どこを変えるとよさそう？」";
      stuck = "「難しかったことを教えてくれてありがとう。手掛かりを変えて試そう。」";
      visualLead = "選び直す";
    } else if (index === 4) {
      focus = "別の場面でも、必要な手掛かりを使えるか確かめる";
      activity = "実際の場面に近い短い活動で試す。別の役割・見学・パスも選べるようにする。";
      teacher = "「似た場面で使うなら、どのカードや道具を持っておく？」";
      stuck = "「今は見ている・一緒にする・あとで試す、も選べるよ。」";
      visualLead = "場面を広げる";
    } else {
      focus = "使いやすかった方法と、次に必要な助けを整理する";
      activity = "本人の希望、観察した事実、負担感を分けて振り返り、次の目標を相談する。";
      teacher = "「役に立った助けはどれ？続けたいものや、変えてほしいことはある？」";
      stuck = "「言葉にしにくければ、カードを指して教えてね。」";
      visualLead = "次を決める";
    }
    var kind = visualKind(card);
    var coach = kind === "pe"
      ? "「合図を確かめて、一つだけ試そう。見学や休憩も選べるよ。」"
      : kind === "talk"
        ? "「答えを当てる課題ではないよ。ことば・カード・あとで話す、から選べるよ。」"
        : kind === "reading" || kind === "english" || kind === "math"
          ? "「まず一つだけ見よう。見本・読み上げ・ヒント・いっしょにする、どれを使う？」"
          : "「一度に一つずつ進めよう。止まったら見本・ヒント・休憩から選べるよ。」";
    var strengthCue = plan.strength ? "得意なこと・好きなこと（" + plan.strength + "）を、活動への入り口に使う。" : "";
    var situationCue = plan.situation ? "支援場面：" + plan.situation : "";
    var choice = plan.preference ? "本人の希望を計画に反映：" + plan.preference : "本人が方法・量・参加の仕方を選べるようにする。";
    teacher = "始める前：" + teacher + "\n活動中：" + coach +
      "\n振り返り：「どの助けが使いやすかった？続けたい・変えたい・まだ分からない、から選んでいいよ。」" +
      (plan.preference ? "\n希望を確かめる：「" + plan.preference + "で進めてみよう。変えたい時は教えてね。」" : "");
    return {
      label: label,
      focus: focus,
      activity: [activity, situationCue].filter(Boolean).join(" "),
      support: [helps[Math.min(index, helps.length - 1)], strengthCue].filter(Boolean).join(" "),
      teacher: teacher,
      ifHard: stuck,
      review: measures[Math.min(index, measures.length - 1)] + "。本人の言葉・負担感・教師の観察は分けて記録する。",
      visual: [visualLead, supportCue, taskCue],
      choice: choice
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
      card: card.id,
      cardTitle: card.title,
      grade: $("pm-grade").value,
      goal: $("pm-goal").value.trim() || card.goal || "",
      strength: $("pm-strength").value.trim(),
      preference: $("pm-preference").value.trim(),
      situation: $("pm-situation").value.trim(),
      schoolCalendar: $("pm-calendar").value.trim(),
      phases: []
    };
    var labels = scope === "annual"
      ? $("pm-calendar").value.split(",").map(function (item) { return item.trim(); }).filter(Boolean).slice(0, 4)
      : [];
    if (scope === "annual") {
      while (labels.length < 4) labels.push((labels.length + 1) + "期");
    }
    var count = scope === "annual" ? 4 : 6;
    for (var i = 0; i < count; i++) plan.phases.push(buildPhase(card, i, scope, labels[i], plan));
    window.pmCurrentPlan = plan;
    renderPlan(plan, card, true);
    $("pm-preview").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function visualMarkup(phase, card) {
    return '<div class="pm-visual" aria-label="掲示用の順番">' +
      phase.visual.map(function (item, index) {
        return (index ? '<span class="pm-visual-arrow" aria-hidden="true">→</span>' : "") +
          '<span class="pm-visual-step">' + pictogram(visualKind(card)) +
          '<b>' + (index + 1) + '</b><span>' + esc(item) + '</span></span>';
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
  function renderPlan(plan, card, editable) {
    var host = $("pm-preview");
    if (!host || !plan) return;
    host.innerHTML = '<article class="pm-plan">' +
      '<div class="pm-plan-head"><div><span class="eyebrow">' + (plan.scope === "annual" ? "年間の見通し（4期）" : "単元計画（6回）") + '</span>' +
      '<h3>' + esc(plan.title) + '</h3><p class="pm-note">' + esc(plan.grade) + " · カード " + esc(plan.card) + " · " + esc(plan.created) + '</p></div><div class="pm-art">' + artMarkup(card || cardById(plan.card)) + '</div></div>' +
      '<div class="pm-cue"><span class="pm-label">目標のたたき台</span><p>' + esc(plan.goal) + '</p>' +
      (plan.strength ? '<p><b>強み・好きなこと：</b>' + esc(plan.strength) + '</p>' : "") +
      (plan.preference ? '<p><b>本人の希望：</b>' + esc(plan.preference) + '</p>' : "") + '</div>' +
      plan.phases.map(function (phase, index) {
        return '<section class="pm-phase"><div><span class="pm-label">' + esc(phase.label) + '</span>' +
          (editable ? phaseField("この回のねらい", "focus", phase.focus, index, 2) : '<h4>' + esc(phase.focus) + '</h4>') +
          (editable ? phaseField("活動", "activity", phase.activity, index, 3) : '<p><b>活動：</b>' + esc(phase.activity) + '</p>') +
          '<p><b>手掛かり：</b>' + esc(phase.support) + '</p>' +
          '<p><b>振り返る：</b>' + esc(phase.review) + '</p></div><div>' +
          visualMarkup(phase, card) +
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
  function printPlan(plan, phaseOnly) {
    if (!plan) return;
    var phaseIndex = Number(phaseOnly);
    var single = Number.isInteger(phaseIndex) && phaseIndex >= 0 && phaseIndex < plan.phases.length;
    var phases = single ? [plan.phases[phaseIndex]] : plan.phases;
    var card = cardById(plan.card);
    var artwork = "";
    try {
      var artworkSource = card && typeof img === "function" ? img(card) : "";
      if (artworkSource) artwork = '<img class="artwork" src="' + esc(artworkSource) + '" alt="支援テーマのイラスト">';
    } catch (error) {}
    var html = '<!doctype html><html lang="ja"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
      '<title>' + esc(plan.title) + '</title><style>body{font-family:-apple-system,BlinkMacSystemFont,"Hiragino Kaku Gothic ProN","Yu Gothic",sans-serif;color:#17333a;margin:20px;line-height:1.55}h1{font-size:22px}h2{font-size:17px}p{margin:6px 0}.phase{border:1px solid #94b8ad;border-radius:12px;padding:14px;margin:12px 0;break-inside:avoid}.sequence{display:flex;gap:8px;align-items:stretch;margin:12px 0}.step{flex:1;text-align:center;border:1px solid #8fb4aa;border-radius:10px;padding:10px;font-weight:700;background:#f0f8f5}.step svg{display:block;width:58px;height:44px;margin:0 auto 5px;stroke:#173c3c;stroke-width:2.2;fill:none;stroke-linecap:round;stroke-linejoin:round}.step svg .accent{fill:#cce8df}.step svg text{stroke:none;fill:#173c3c;font:700 12px sans-serif}.num{display:block;background:#116d65;color:white;border-radius:50%;width:27px;height:27px;line-height:27px;margin:0 auto 5px}.talk{background:#fff7e9;border-left:4px solid #d98a4d;padding:10px;margin-top:8px;white-space:pre-wrap}.artwork{width:88px;height:78px;object-fit:contain;float:right;margin:0 0 8px 12px}.note{font-size:11px;color:#536a6d;border-top:1px solid #dce5df;padding-top:8px}button{padding:9px 14px;border:0;border-radius:8px;background:#116d65;color:white;font-size:14px}@media print{body{margin:12mm}button{display:none}.phase{break-inside:avoid}}</style><body>' +
      '<button onclick="window.print()">印刷／PDF保存</button>' + artwork + '<h1>' + esc(plan.title) + (single ? " · " + esc(phases[0].label) : "") + '</h1>' +
      '<p>' + esc(plan.grade) + " · テーマ：" + esc(plan.cardTitle) + " · 目標：" + esc(plan.goal) + '</p>' +
      phases.map(function (phase) {
        return '<section class="phase"><h2>' + esc(phase.label) + "｜" + esc(phase.focus) + '</h2><p><b>活動：</b>' + esc(phase.activity) + '</p><p><b>手掛かり：</b>' + esc(phase.support) + '</p>' +
          '<div class="sequence">' + phase.visual.map(function (label, i) { return '<div class="step">' + pictogram(visualKind(card)) + '<span class="num">' + (i + 1) + '</span>' + esc(label) + '</div>'; }).join("") + '</div>' +
          '<div class="talk"><b>先生の言葉の例：</b><br>' + esc(phase.teacher) + '<br><b>難しそうな時：</b><br>' + esc(phase.ifHard) + '</div>' +
          '<p><b>振り返る：</b>' + esc(phase.review) + '</p><p class="note">本人が選べる方法・休憩を残し、観察に合わせて見直してください。</p></section>';
      }).join("") +
      '<p class="note">計画の下書きです。本人の希望・学校の教育課程と安全面を確かめてから使ってください。氏名・診断名・検査得点は印刷内容に含めていません。</p></body></html>';
    var popup = window.open("", "_blank");
    if (!popup) { say("印刷画面が開けません。ブラウザーのポップアップを許可して、もう一度押してください。"); return; }
    popup.document.open(); popup.document.write(html); popup.document.close();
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
        '<button type="button" class="button-light button-small" data-pm="print-saved" data-index="' + index + '">印刷／PDF</button> ' +
        '<button type="button" class="button-ghost button-small" data-pm="delete" data-index="' + index + '">削除</button></div>';
    }).join("") : '<div class="empty">まだ保存した計画はありません。支援テーマを選んで、たたき台を作れます。</div>';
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
            item.phases.length >= 4 && item.phases.length <= 6 && item.phases.every(function (phase) {
              return phase && typeof phase.focus === "string" && typeof phase.teacher === "string" && Array.isArray(phase.visual);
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
