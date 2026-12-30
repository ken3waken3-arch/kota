(function () {
  "use strict";

  const RELEASE = "1.8.67";
  const SUBJECTS = [
    {
      id: "common",
      label: "学級・授業共通",
      icon: "☀",
      supports: [
        {
          title: "始まりと終わりを見える化",
          now: "板書かモニターに「今すること」「終わったらすること」を一つずつ書きます。終わりの時刻や切り替えも短く予告します。",
          say: "今はここまで。終わったら次はこれをします。",
          check: "本人が、指さし・ことば・行動のどれかで最初の一手を確かめられるか見ます。"
        },
        {
          title: "指示を一つに絞る",
          now: "一度に伝える指示を一つにして、必要なら短い見本を見せます。次の指示は一つ目を始めてから伝えます。",
          say: "まず、ノートを開きます。開けたら次を伝えます。",
          check: "「分かった？」だけで終えず、最初に何をするかを一緒に確かめます。"
        },
        {
          title: "参加方法を選べるようにする",
          now: "答え方を「話す・書く・指さす・選ぶ」などから選べるようにします。発表や発言は予告し、考える時間を取ります。",
          say: "話す、書く、指さすの中から、やりやすい方法を選んでいいよ。",
          check: "選んだ方法で考えや理解を表せたかを見ます。"
        }
      ]
    },
    {
      id: "国語",
      label: "国語",
      icon: "文",
      supports: [
        {
          title: "読む場所を小さく示す",
          now: "読む文や段落を一つに区切り、行・語句・問いの見る場所に線や印を付けます。",
          say: "まず、この一文を読みます。見る場所はここです。",
          check: "指さしや選択肢でも、本文のどこを手掛かりにしたか確かめます。"
        },
        {
          title: "答え方を選べるようにする",
          now: "記述だけにせず、選択肢・語句カード・口頭・指さしなど、学習のねらいを保てる答え方を用意します。",
          say: "答えは、選ぶ・短く書く・言う、どの方法でも大丈夫です。",
          check: "書く量でなく、本文の内容を捉えているかを確かめます。"
        },
        {
          title: "書き始めの手掛かりを置く",
          now: "書く量を一度に求めず、文の型や最初の語句を示します。例：「わたしは＿＿と思う。理由は＿＿。」",
          say: "最初の言葉はここから選べます。続きは一つ書けば十分です。",
          check: "書く・語句を選ぶ・口頭で伝える方法から、本人が使えるものを選べたか見ます。"
        }
      ]
    },
    {
      id: "英語",
      label: "英語",
      icon: "ABC",
      supports: [
        {
          title: "単語と意味を並べて示す",
          now: "今日使う単語を少数にし、絵・実物・日本語の意味と一緒に見える場所へ置きます。",
          say: "今日はこの三つを使います。絵と単語を合わせてみよう。",
          check: "指さし・選択・発話・記入のどれかで意味や使い方を確かめます。"
        },
        {
          title: "一つの例文から始める",
          now: "完成した短い例文を一つ示し、入れ替える語句を色や枠で示します。",
          say: "この文の色の部分だけ変えて、一文作ってみよう。",
          check: "書く前に、語句カードを並べる・口頭で言う方法も使えます。"
        },
        {
          title: "聞く・読む・話す負担を分ける",
          now: "音声を聞く回数や確認時間を確保し、聞く課題と書く課題を一度に重ねすぎないようにします。",
          say: "もう一度聞いてから、答えを選んでいいよ。",
          check: "聞き取れなかったのか、意味が分からなかったのかを分けて確認します。"
        }
      ]
    },
    {
      id: "数学",
      label: "数学・算数",
      icon: "＋",
      supports: [
        {
          title: "一問ずつ見せる",
          now: "問題を一つずつ提示し、使う数字・記号・求めるものに印を付けます。",
          say: "まず、何を求める問題か一緒に丸を付けよう。",
          check: "答えだけでなく、図・具体物・式のどれが考えやすいか確かめます。"
        },
        {
          title: "解き方の見本を一つ置く",
          now: "同じ形の例題を一つ示し、手順を短く番号で付けます。例題と今の問題を並べます。",
          say: "見本の一番目と同じところを、今の問題で探そう。",
          check: "本人が次の一手を選べるか、途中で確かめます。"
        },
        {
          title: "数を見える形にする",
          now: "数直線・ブロック・図・指などを使える状態にし、必要な計算だけを区切って示します。",
          say: "数字だけで考えにくければ、ブロックや図を使っていいよ。",
          check: "道具を使って考えた結果を、式・絵・ことばのどれかで確かめます。"
        }
      ]
    },
    {
      id: "理科",
      label: "理科",
      icon: "実",
      supports: [
        {
          title: "実験の手順を番号で示す",
          now: "手順を短い番号と簡単な図で示し、今行う工程だけを目立たせます。",
          say: "今は一番です。終わったら、次の手順を一緒に見ます。",
          check: "本人が手順カードを指す・チェックするなどで進み具合を確かめます。"
        },
        {
          title: "観察と記録を分ける",
          now: "「見る」「気付いたことを選ぶ」「記録する」を分け、記録欄に絵・語句・短文の例を置きます。",
          say: "まず見つけたことを選ぼう。書く方法はそのあと決めよう。",
          check: "記録量より、観察した事実を本人が捉えているかを確かめます。"
        },
        {
          title: "道具と置き場所を決める",
          now: "使う道具だけを見える位置に置き、置き場所と片付け場所を印や写真で示します。",
          say: "使う道具はこのトレーです。終わったら同じ場所へ戻します。",
          check: "安全な持ち方・使い方を、始める前に実物で確認します。"
        }
      ]
    },
    {
      id: "社会",
      label: "社会",
      icon: "地",
      supports: [
        {
          title: "資料の見る場所を示す",
          now: "地図・写真・年表の中で、見る地域・時代・資料を枠や番号で一つ示します。",
          say: "まず、この枠の中を見ます。どこに気付いたか教えてください。",
          check: "指さしや選択肢で、資料から読み取った事実を確かめます。"
        },
        {
          title: "大事な語句を絞る",
          now: "その時間に使う語句を少数にし、語句カードと短い意味を並べます。",
          say: "この語句の中から、資料に合うものを一つ選ぼう。",
          check: "用語を覚えたかだけでなく、資料のどこを根拠にしたか見ます。"
        },
        {
          title: "説明の型を用意する",
          now: "「資料から分かることは＿＿です」のような短い文の型を見せます。",
          say: "この言い出しを使って、気付いたことを一つ伝えてみよう。",
          check: "口頭・カード選択・短文の中から、本人が表しやすい方法を選べたか確かめます。"
        }
      ]
    },
    {
      id: "保健体育",
      label: "保健体育",
      icon: "●",
      supports: [
        {
          title: "動きを一つずつ見せる",
          now: "動作を短く分け、見本や写真で「始める位置」と「終わりの形」を示します。",
          say: "一度に一つずつやります。まず、この形まで一緒に試そう。",
          check: "実演・道具を使った代替・見学しながらの合図など、参加できる方法を確かめます。"
        },
        {
          title: "待つ場所と順番を見える化",
          now: "待つ位置・順番・交代の合図を床の印やカードで示し、待ち時間を短く区切ります。",
          say: "待つ場所はここです。名前を呼ばれたら次に進みます。",
          check: "本人に周囲の暗黙の合図を推測させず、開始・終了を言葉と合図で伝えます。"
        },
        {
          title: "参加の選択肢を用意",
          now: "活動のねらいを保てる範囲で、距離・道具・役割・休憩場所などの選択肢を用意します。",
          say: "この二つの方法から、今できそうな方を選べます。",
          check: "痛み・怖さ・刺激の負担や安全面を先に確かめます。"
        }
      ]
    },
    {
      id: "技術・家庭",
      label: "技術・家庭",
      icon: "□",
      supports: [
        {
          title: "完成見本と手順を並べる",
          now: "完成見本を見える位置に置き、作業を短い番号と写真・図で示します。",
          say: "見本と同じところを一つ作ります。次の工程は終わってから確認します。",
          check: "分からない時の止め方・質問方法も、始める前に共有します。"
        },
        {
          title: "道具の置き場所を固定",
          now: "使う道具を必要な分だけ出し、道具・材料・完成品の置き場所を色や形で示します。",
          say: "使う道具はこの印の場所です。終わったらここへ戻します。",
          check: "安全な扱い方を実物で一つずつ確認し、急がせないようにします。"
        },
        {
          title: "作業量と記録方法を調整",
          now: "工程ごとに区切りを作り、記録はチェック・写真・短いことばなどから選べるようにします。",
          say: "今日はこの工程まで。できたらチェックを付けて知らせてください。",
          check: "完成の速さではなく、安全と工程の理解を確かめます。"
        }
      ]
    }
  ];

  let selectedSubject = "common";
  let linkedCard = null;
  let observerStarted = false;
  const byId = (id) => document.getElementById(id);
  const escapeHtml = (value) => String(value == null ? "" : value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
  const subjectFor = (value) => {
    const text = String(value || "");
    if (/国語/.test(text)) return "国語";
    if (/英語/.test(text)) return "英語";
    if (/数学|算数/.test(text)) return "数学";
    if (/理科/.test(text)) return "理科";
    if (/社会/.test(text)) return "社会";
    if (/体育/.test(text)) return "保健体育";
    if (/技術|家庭/.test(text)) return "技術・家庭";
    return "common";
  };

  function addStyles() {
    if (byId("quick-class-support-styles")) return;
    const style = document.createElement("style");
    style.id = "quick-class-support-styles";
    style.textContent = [
      ".qcs-nav{font-weight:800}",
      "@media(max-width:900px){.nav{position:sticky;top:0;width:100%;height:auto;display:grid;grid-template-columns:minmax(0,1fr);align-items:stretch;justify-content:initial;padding:9px 12px;gap:6px;border-bottom:1px solid var(--line);border-right:0}.nav .brand{padding:0 5px}.nav .nav-links{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;width:100%;min-width:0;flex:none;justify-content:initial}.nav .nav-btn,.nav .consult-nav{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;width:100%;min-width:0;flex:none;padding:6px 3px;text-align:center}.nav .nav-btn span:last-child,.nav .consult-nav>span:last-child{display:block!important;max-width:100%;font-size:9px;line-height:1.25;white-space:normal;text-align:center}.nav .nav-ico,.nav .consult-nav-icon{width:auto;font-size:16px}.nav .nav-bottom{display:none}.main{margin-left:0;padding:18px 14px 52px}}",
      "@media(max-width:600px){.nav{padding:8px 9px;gap:5px}.nav .nav-links{grid-template-columns:repeat(4,minmax(0,1fr));gap:3px}.nav .nav-btn,.nav .consult-nav{padding:5px 2px}.nav .nav-btn span:last-child,.nav .consult-nav>span:last-child{font-size:8px}}",
      ".qcs-title{margin:0 0 8px;font-size:clamp(25px,4vw,38px);line-height:1.35;color:#143a38}",
      ".qcs-intro{max-width:790px;margin:0 0 20px;color:#586b6c;line-height:1.7}",
      ".qcs-head{display:flex;gap:18px;align-items:flex-start;justify-content:space-between;margin-bottom:20px}",
      ".qcs-badge{display:inline-block;border:1px solid #c8ded7;background:#f1f8f5;color:#175f54;padding:7px 12px;border-radius:999px;font-size:13px;font-weight:700;white-space:nowrap}",
      ".qcs-subjects{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:14px 0 18px}",
      ".qcs-subject{appearance:none;text-align:left;cursor:pointer;min-height:58px;border:1px solid #d9e5df;border-radius:14px;padding:11px 13px;background:#fff;color:#183e3b;font:inherit;font-size:15px;font-weight:700;box-shadow:0 2px 7px rgba(20,58,56,.04)}",
      ".qcs-subject:hover,.qcs-subject:focus-visible{border-color:#19786c;outline:2px solid #bce5dc;outline-offset:1px}",
      ".qcs-subject[aria-pressed=true]{background:#e8f4f0;border-color:#19786c;box-shadow:inset 0 0 0 1px #19786c}",
      ".qcs-subject-icon{display:inline-flex;align-items:center;justify-content:center;min-width:29px;height:29px;margin-right:8px;border-radius:9px;background:#f3f7f4;color:#146c60;font-size:13px}",
      ".qcs-linked{padding:15px 17px;margin:0 0 16px;background:#f4faf7;border:1px solid #c9dfd5;border-radius:14px}",
      ".qcs-linked h3{font-size:16px;margin:0 0 8px;color:#174d43}",
      ".qcs-linked p{margin:5px 0;line-height:1.65}",
      ".qcs-linked-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px;margin-top:10px}",
      ".qcs-linked-step{padding:12px;background:#fff;border:1px solid #dce8e0;border-radius:12px}",
      ".qcs-linked-step strong{font-size:12px;color:#185f54}",
      ".qcs-linked-step p{margin:4px 0 0;line-height:1.65}",
      ".qcs-linked-note{color:#516663;font-size:13px}",
      ".qcs-linked-clear{float:right;border:0;background:transparent;color:#496260;text-decoration:underline;cursor:pointer;font:inherit;font-size:13px}",
      ".qcs-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}",
      ".qcs-card{padding:17px;border-radius:15px;border:1px solid #dce6e0;background:#fff;box-shadow:0 3px 10px rgba(20,58,56,.035)}",
      ".qcs-card h3{font-size:17px;margin:0 0 12px;color:#165b51}",
      ".qcs-card dl{margin:0}.qcs-card dt{font-size:12px;font-weight:800;color:#55736b;margin-top:10px}.qcs-card dd{margin:3px 0 0;line-height:1.65;color:#283b3b}",
      ".qcs-copy{margin-top:13px}.qcs-status{min-height:1.5em;color:#186b5e;font-size:13px;font-weight:700}",
      ".qcs-foot{margin-top:16px;padding:13px 15px;border-left:4px solid #81b5a7;background:#f6f8f5;border-radius:8px;color:#566765;font-size:13px;line-height:1.7}",
      ".qcs-shortcut{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:12px 0 4px}",
      ".qcs-shortcut-label{color:#47605c;font-size:13px}",
      "@media(max-width:900px){.qcs-subjects{grid-template-columns:repeat(3,minmax(0,1fr))}.qcs-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}",
      "@media(max-width:560px){.nav-links{overflow-x:auto;max-width:100%;scrollbar-width:none;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch}.nav-links::-webkit-scrollbar{display:none}.qcs-head{display:block}.qcs-badge{margin-top:7px}.qcs-subjects{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.qcs-subject{padding:10px 9px;min-height:54px;font-size:14px}.qcs-grid{grid-template-columns:1fr}.qcs-linked-grid{grid-template-columns:1fr}.qcs-card{padding:15px}}"
    ].join("");
    document.head.appendChild(style);
  }

  function quickViewMarkup() {
    const cards = SUBJECTS.map((subject) =>
      '<button type="button" class="qcs-subject" data-qcs-subject="' + escapeHtml(subject.id) + '" aria-pressed="' + (subject.id === selectedSubject) + '">' +
      '<span class="qcs-subject-icon" aria-hidden="true">' + escapeHtml(subject.icon) + '</span>' + escapeHtml(subject.label) + '</button>'
    ).join("");
    return '<section id="view-quick-support" class="hide" aria-labelledby="qcs-heading">' +
      '<div class="qcs-head"><div><span class="eyebrow">QUICK SUPPORT · IN CLASS</span>' +
      '<h1 id="qcs-heading" class="qcs-title">授業中のクイック支援</h1>' +
      '<p class="qcs-intro">15〜20分の個別指導計画を作らなくても、今のクラスや教科の授業に一つ足せる支援です。教科を押すと、すぐ試せる手立てと言葉かけが表示されます。</p></div>' +
      '<span class="qcs-badge">準備は短く・まず一つ</span></div>' +
      '<div id="qcs-linked" aria-live="polite"></div>' +
      '<h2 class="section-title">クラス・教科を選ぶ</h2>' +
      '<div class="qcs-subjects" role="group" aria-label="授業や教科の選択">' + cards + '</div>' +
      '<div id="qcs-output" aria-live="polite"></div>' +
      '<div class="qcs-foot">一度に全部を変える必要はありません。本人の希望や負担を確かめながら、一つ試して合うかを見ます。いじめや安全上の問題を、本人の「読み違い」と決めつけないでください。言い方は学年や本人に合わせて調整してください。</div>' +
      '</section>';
  }

  function normalizePhrase(value) {
    let phrase = String(value || "").trim();
    const pairs = [["「", "」"], ["『", "』"], ["“", "”"], ["\"", "\""], ["'", "'"]];
    for (const [open, close] of pairs) {
      if (phrase.startsWith(open) && phrase.endsWith(close) && phrase.length >= open.length + close.length) {
        phrase = phrase.slice(open.length, phrase.length - close.length).trim();
        break;
      }
    }
    return phrase;
  }

  function renderLinkedCard() {
    const host = byId("qcs-linked");
    if (!host) return;
    if (!linkedCard) {
      host.innerHTML = "";
      return;
    }
    const quickHelp = linkedCard.help || "カードの「明日から試す支援」から、準備が少なく今の授業でできるものを一つ選びます。";
    const quickWords = normalizePhrase(linkedCard.words || "まずはこの方法を一緒に試そう。やりやすい方法があれば教えてね。");
    const quickCheck = linkedCard.check || "本人の様子や希望、負担を短く確かめ、量や方法を調整します。";
    host.innerHTML = '<div class="qcs-linked"><button type="button" class="qcs-linked-clear" data-qcs-clear>解除</button>' +
      '<h3>このスライドのクイック支援</h3>' +
      '<p><strong>' + escapeHtml(linkedCard.title) + '</strong></p>' +
      '<div class="qcs-linked-grid">' +
      '<div class="qcs-linked-step"><strong>今すぐする</strong><p>' + escapeHtml(quickHelp) + '</p></div>' +
      '<div class="qcs-linked-step"><strong>先生のひとこと</strong><p>「' + escapeHtml(quickWords) + '」</p></div>' +
      '<div class="qcs-linked-step"><strong>その場で確かめる</strong><p>' + escapeHtml(quickCheck) + '</p></div>' +
      '</div><p class="qcs-linked-note">このカードの支援内容を短くして表示しています。本人に合う形へ調整し、まず一つ試してください。</p>' +
      '<button type="button" class="button-ghost button-small" data-qcs-card-copy>このスライドのクイック支援をコピー</button>' +
      '<p class="qcs-status" id="qcs-card-copy-status" role="status" aria-live="polite"></p></div>';
  }

  function renderSubject(id) {
    const subject = SUBJECTS.find((item) => item.id === id) || SUBJECTS[0];
    selectedSubject = subject.id;
    document.querySelectorAll("[data-qcs-subject]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.qcsSubject === selectedSubject));
    });
    const host = byId("qcs-output");
    if (!host) return;
    const cards = subject.supports.map((support, index) =>
      '<article class="qcs-card">' +
      '<h3>' + escapeHtml(support.title) + '</h3>' +
      '<dl><dt>今すぐする</dt><dd>' + escapeHtml(support.now) + '</dd>' +
      '<dt>先生のひとこと</dt><dd>「' + escapeHtml(support.say) + '」</dd>' +
      '<dt>その場の確認</dt><dd>' + escapeHtml(support.check) + '</dd></dl>' +
      '<button type="button" class="button-ghost button-small qcs-copy" data-qcs-copy="' + index + '">支援文をコピー</button>' +
      '</article>'
    ).join("");
    host.innerHTML = '<div class="results-head"><h2>' + escapeHtml(subject.label) + 'ですぐ使える支援</h2><span>3つの中から一つ選べます</span></div>' +
      '<div class="qcs-grid">' + cards + '</div><p class="qcs-status" id="qcs-copy-status" role="status" aria-live="polite"></p>';
  }

  function openQuickView(card) {
    if (card) {
      linkedCard = card;
      if (card.subject) selectedSubject = card.subject;
    }
    const view = byId("view-quick-support");
    if (!view) return;
    document.querySelectorAll(".main > section[id^='view-']").forEach((section) => section.classList.toggle("hide", section !== view));
    document.querySelectorAll("[data-nav]").forEach((button) => button.classList.remove("active"));
    const quickButton = document.querySelector("[data-qcs-nav]");
    if (quickButton) quickButton.classList.add("active");
    view.classList.remove("hide");
    renderLinkedCard();
    renderSubject(selectedSubject);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function readCurrentCard() {
    const detail = byId("detail");
    if (!detail) return null;
    const title = detail.querySelector(".detail-head h2");
    if (!title) return null;
    const headings = Array.from(detail.querySelectorAll(".detail-section h4"));
    const helpHeading = headings.find((heading) => /明日から試す支援/.test(heading.textContent || ""));
    const help = helpHeading && helpHeading.parentElement
      ? (helpHeading.parentElement.querySelector("ol li") || {}).textContent || ""
      : "";
    const wordsHeading = headings.find((heading) => /使える言葉かけ/.test(heading.textContent || ""));
    const words = wordsHeading && wordsHeading.parentElement
      ? (wordsHeading.parentElement.querySelector(".quote") || {}).textContent || ""
      : "";
    const checkHeading = headings.find((heading) => /まず確かめたいこと/.test(heading.textContent || ""));
    const check = checkHeading && checkHeading.parentElement
      ? (checkHeading.parentElement.querySelector("ul li") || {}).textContent || ""
      : "";
    const source = detail.querySelector(".detail-src");
    const area = source ? source.textContent : "";
    return {
      title: title.textContent.trim(),
      help: help.trim(),
      words: words.trim(),
      check: check.trim(),
      subject: subjectFor(area)
    };
  }

  function enhanceDetail() {
    const detail = byId("detail");
    if (!detail || !detail.querySelector(".detail-head") || detail.querySelector("[data-qcs-card-shortcut]")) return;
    const head = detail.querySelector(".detail-head");
    const shortcut = document.createElement("div");
    shortcut.className = "qcs-shortcut";
    shortcut.setAttribute("data-qcs-card-shortcut", "");
    shortcut.innerHTML = '<button type="button" class="button-primary button-small" data-qcs-from-card>⚡ このスライドのクイック支援を見る</button>' +
      '<span class="qcs-shortcut-label">15〜20分の指導を組まず、今の授業に一つ取り入れます</span>';
    head.insertAdjacentElement("afterend", shortcut);
  }

  function setupNav() {
    const navLinks = document.querySelector(".nav-links");
    const main = document.querySelector("main.main");
    if (!navLinks || !main) return;
    if (!document.querySelector("[data-qcs-nav]")) {
      const button = document.createElement("button");
      button.className = "nav-btn qcs-nav";
      button.type = "button";
      button.setAttribute("data-qcs-nav", "");
      button.innerHTML = '<span class="nav-ico" aria-hidden="true">⚡</span><span>授業ですぐ使う</span>';
      const before = navLinks.querySelector('[data-nav="lessons"]');
      navLinks.insertBefore(button, before || null);
    }
    if (!byId("view-quick-support")) {
      const searchView = byId("view-search");
      if (searchView && searchView.parentNode === main) searchView.insertAdjacentHTML("afterend", quickViewMarkup());
      else main.insertAdjacentHTML("afterbegin", quickViewMarkup());
    }
    addStyles();
  }

  function copySupport(index) {
    const subject = SUBJECTS.find((item) => item.id === selectedSubject) || SUBJECTS[0];
    const item = subject.supports[Number(index)];
    if (!item) return;
    const text = subject.label + "／" + item.title + "\n今すぐする：" + item.now + "\n先生のひとこと：「" + item.say + "」\nその場の確認：" + item.check;
    const status = byId("qcs-copy-status");
    const done = () => { if (status) status.textContent = "コピーしました。"; };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => {
        const area = document.createElement("textarea");
        area.value = text;
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        try { document.execCommand("copy"); done(); } catch (error) { if (status) status.textContent = "コピーできませんでした。"; }
        area.remove();
      });
      return;
    }
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try { document.execCommand("copy"); done(); } catch (error) { if (status) status.textContent = "コピーできませんでした。"; }
    area.remove();
  }

  function copyCardSupport() {
    if (!linkedCard) return;
    const quickHelp = linkedCard.help || "カードの支援から、準備が少ない方法を一つ選ぶ。";
    const quickWords = normalizePhrase(linkedCard.words || "まずはこの方法を一緒に試そう。");
    const quickCheck = linkedCard.check || "本人の様子・希望・負担を確かめる。";
    const text = linkedCard.title + "／クイック支援\n今すぐする：" + quickHelp + "\n先生のひとこと：「" + quickWords + "」\nその場で確かめる：" + quickCheck;
    const status = byId("qcs-card-copy-status");
    const done = () => { if (status) status.textContent = "コピーしました。"; };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => {
        const area = document.createElement("textarea");
        area.value = text;
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        try { document.execCommand("copy"); done(); } catch (error) { if (status) status.textContent = "コピーできませんでした。"; }
        area.remove();
      });
      return;
    }
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    try { document.execCommand("copy"); done(); } catch (error) { if (status) status.textContent = "コピーできませんでした。"; }
    area.remove();
  }

  function init() {
    setupNav();
    const badge = document.querySelector(".app-release-flag, .topflag");
    if (badge) {
      badge.classList.add("app-release-flag");
      badge.textContent = "アプリ v" + RELEASE + " · 端末内保存";
    }
    enhanceDetail();
    if (!observerStarted) {
      const detail = byId("detail");
      if (detail && window.MutationObserver) {
        new MutationObserver(enhanceDetail).observe(detail, { childList: true, subtree: true });
        observerStarted = true;
      }
    }
  }

  document.addEventListener("click", (event) => {
    const target = event.target.closest("button");
    if (!target) return;
    if (target.hasAttribute("data-qcs-nav")) {
      event.preventDefault();
      openQuickView(null);
      return;
    }
    if (target.hasAttribute("data-qcs-from-card")) {
      event.preventDefault();
      openQuickView(readCurrentCard());
      return;
    }
    if (target.hasAttribute("data-qcs-clear")) {
      linkedCard = null;
      renderLinkedCard();
      return;
    }
    if (target.hasAttribute("data-qcs-card-copy")) {
      copyCardSupport();
      return;
    }
    if (target.dataset.qcsSubject) {
      renderSubject(target.dataset.qcsSubject);
      return;
    }
    if (target.dataset.qcsCopy !== undefined) {
      copySupport(target.dataset.qcsCopy);
    }
  });

  document.addEventListener("click", (event) => {
    const navButton = event.target.closest("[data-nav]");
    if (navButton) {
      const quickView = byId("view-quick-support");
      if (quickView) quickView.classList.add("hide");
      const quickButton = document.querySelector("[data-qcs-nav]");
      if (quickButton) quickButton.classList.remove("active");
    }
  }, true);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();