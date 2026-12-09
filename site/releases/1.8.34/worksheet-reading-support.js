(() => {
  'use strict';
  if (window.__jiritsuLanguageV1834) return;
  window.__jiritsuLanguageV1834 = true;
  const gradeEl = document.getElementById('ws-grade');
  const startEl = document.getElementById('ws-start');
  if (!gradeEl || !startEl) return;
  const elementary = (g) => /^小学校/.test(String(g || ''));
  const readings = {
    自立活動:'じりつかつどう',今日:'きょう',自分:'じぶん',目標:'もくひょう',学習:'がくしゅう',
    教科:'きょうか',授業:'じゅぎょう',学校:'がっこう',教室:'きょうしつ',先生:'せんせい',
    本人:'ほんにん',方法:'ほうほう',課題:'かだい',問題:'もんだい',説明:'せつめい',理解:'りかい',
    確認:'かくにん',選択肢:'せんたくし',選択:'せんたく',選べる:'えらべる',選んで:'えらんで',
    手順:'てじゅん',順番:'じゅんばん',活動:'かつどう',場面:'ばめん',支援:'しえん',
    手掛かり:'てがかり',必要:'ひつよう',準備:'じゅんび',予定:'よてい',時間:'じかん',記入:'きにゅう',
    記録:'きろく',評価:'ひょうか',実験:'じっけん',観察:'かんさつ',結果:'けっか',数字:'すうじ',数:'かず',多い:'おおい',少ない:'すくない',同じ:'おなじ',大きい:'おおきい',小さい:'ちいさい',比べる:'くらべる',個数:'こすう',
    算数:'さんすう',数学:'すうがく',漢字:'かんじ',英語:'えいご',英単語:'えいたんご',
    文章:'ぶんしょう',音読:'おんどく',作文:'さくぶん',教科書:'きょうかしょ',資料:'しりょう',
    気持ち:'きもち',友達:'ともだち',相手:'あいて',理由:'りゆう',安全:'あんぜん',運動:'うんどう',
    材料:'ざいりょう',用具:'ようぐ',作業:'さぎょう',行動:'こうどう',体:'からだ',次:'つぎ',
    見本:'みほん',質問:'しつもん',練習:'れんしゅう',文字:'もじ',答え:'こたえ',使う:'つかう',
    試す:'ためす',伝える:'つたえる',考える:'かんがえる',気づく:'きづく'
  };
  const simplePairs = [
    ['今日の課題に取り組もう','今日やることをやってみよう'],['課題に取り組もう','やることをやってみよう'],
    ['課題解決','問題をとくこと'],['必要な支援方法','使えるたすけ方'],['必要な方法','いるやり方'],
    ['必要な語','いる言葉'],['必要な支援','いるたすけ'],['今日の課題','今日やること'],
    ['環境調整','まわりの工夫'],['数の大小','数の大きさ'],['比べる','くらべる'],['評価の見取り','できたか見るところ'],['評価する','できたかを見る'],
    ['口頭で説明','話して伝える'],['観察したこと','見て分かったこと'],['観察結果','見て分かったこと'],
    ['実験結果','ためして分かったこと'],['別の例で確かめる','ちがう例でもやってみる'],
    ['確認事項','たしかめること'],['確認する','たしかめる'],['確認し','たしかめ'],['確認','たしかめ'],
    ['選択肢','えらぶもの'],['選択','えらぶ'],['手掛かり','ヒント'],['手がかり','ヒント'],
    ['振り返り','ふりかえり'],['振り返って','ふりかえって'],['振り返る','ふりかえる'],['振り返','ふりかえ'],
    ['取り組み','やってみたこと'],['課題','やること'],['目標','めあて'],['支援方法','たすける方法'],['支援','たすけ'],
    ['本人','じぶん'],['場面','とき'],['理解','わかること'],['口頭','声で'],['板書','黒板'],
    ['書字','書くこと'],['手順','じゅんばん'],['環境','まわり'],
    ['負担感','たいへんさ'],['負担','たいへんさ'],['用具','つかうもの'],['操作','動かす'],
    ['観察','よく見る'],['実験','ためす'],['変数','かえるもの'],['根拠','わけ'],['理由','わけ'],
    ['記入','書く'],['必要な','いる'],['必要','いる'],['教員','先生'],['行動','すること'],['評価','できたか']
  ];
  const simple = (s) => simplePairs.reduce((t,p) => t.split(p[0]).join(p[1]), String(s || ''));
  const escapeRx = (s) => s.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&');
  function readMap(extra) {
    const map = Object.assign({}, readings);
    String(extra || '').split(/[、,;；\n]+/).forEach((item) => {
      const m = item.trim().match(/^([^=＝:：]{1,16})[=＝:：]([ぁ-ゖー]+)$/);
      if (m && /[一-龯々ヶ]/.test(m[1])) map[m[1].trim()] = m[2];
    });
    return map;
  }
  function rubyNode(word, kana) {
    const ruby = document.createElement('ruby');
    ruby.appendChild(document.createTextNode(word));
    const rt = document.createElement('rt'); rt.textContent = kana; ruby.appendChild(rt);
    return ruby;
  }
  function addDictionary(frag, text, map) {
    const keys = Object.keys(map).sort((a,b) => b.length-a.length);
    const rx = new RegExp('(' + keys.map(escapeRx).join('|') + ')(?![（(][ぁ-んー]+[）)])','g');
    let i=0,m;
    while ((m=rx.exec(text))) {
      frag.appendChild(document.createTextNode(text.slice(i,m.index)));
      frag.appendChild(rubyNode(m[1],map[m[1]])); i=m.index+m[1].length;
    }
    frag.appendChild(document.createTextNode(text.slice(i)));
  }
  function annotated(text,map) {
    const frag=document.createDocumentFragment(), rx=/([一-龯々ヶ]+)[（(]([ぁ-んー]+)[）)]/g;
    let i=0,m;
    while ((m=rx.exec(text))) {
      addDictionary(frag,text.slice(i,m.index),map);
      frag.appendChild(rubyNode(m[1],m[2])); i=rx.lastIndex;
    }
    addDictionary(frag,text.slice(i),map); return frag;
  }
  function rubyHtml(html,map) {
    const t=document.createElement('template'); t.innerHTML=html;
    const w=document.createTreeWalker(t.content,NodeFilter.SHOW_TEXT), list=[]; let n;
    while ((n=w.nextNode())) if (n.nodeValue.trim() && !(n.parentElement && n.parentElement.closest('rt,script,style,textarea'))) list.push(n);
    list.forEach((x) => x.replaceWith(annotated(x.nodeValue,map)));
    return t.innerHTML;
  }
  function rubyText(text,map) {
    const keys=Object.keys(map).sort((a,b) => b.length-a.length);
    const rx=new RegExp('(' + keys.map(escapeRx).join('|') + ')(?![（(][ぁ-んー]+[）)])','g');
    return String(text || '').replace(rx,(w) => w+'（'+map[w]+'）');
  }

  const toolbar=startEl.querySelector('.ws-toolbar');
  if (toolbar && !document.getElementById('ws-language-options')) {
    const box=document.createElement('section'); box.id='ws-language-options'; box.className='ws-language-options';
    box.innerHTML='<strong>ことばの調整</strong><p>小学校を選ぶと、分かりにくい言葉の一部をやさしい言い方にします。作った後も文を編集できます。ふりがなは登録語に付き、ほかの読みは下で追加できます。印刷前に読みと文を確かめてください。</p>' +
      '<label><input type="checkbox" id="ws-furigana"> ふりがなをつける</label>' +
      '<details><summary>ほかの言葉にも読みを追加</summary><textarea id="ws-extra-readings" rows="2" placeholder="見通し=みとおし、評価=ひょうか"></textarea><small>漢字=ひらがなで入力します。読みを確かめてから印刷してください。</small></details>';
    toolbar.insertAdjacentElement('afterend',box);
  }
  const rubyBox=document.getElementById('ws-furigana'), extraBox=document.getElementById('ws-extra-readings');
  let rubyManual=false;
  const defaultRuby=(g) => { if(rubyBox && !rubyManual) rubyBox.checked=elementary(g); };
  const editorOpen=() => { const e=document.getElementById('ws-editor'); return !!(e && !e.classList.contains('hide')); };
  defaultRuby(gradeEl.value);
  gradeEl.addEventListener('change',() => { rubyManual=false; defaultRuby(gradeEl.value); if(editorOpen() && typeof window.collectWorksheetDraft==='function' && typeof window.renderWorksheetEditor==='function') { const d=window.collectWorksheetDraft(); if(d) window.renderWorksheetEditor(d); } });
  if(rubyBox) rubyBox.addEventListener('change',() => { rubyManual=true; if(editorOpen() && typeof window.refreshWorksheet==='function') window.refreshWorksheet(); });
  if(extraBox) extraBox.addEventListener('change',() => { if(typeof window.refreshWorksheet==='function') window.refreshWorksheet(); });
  const uiSettings=(d) => ({furigana: rubyBox ? rubyBox.checked : elementary(d && d.grade), extra: extraBox ? extraBox.value.trim() : (d && d.extraReadings) || ''});
  function simplifyDraftText(d) {
    ['title','goal','scene','instruction','reflect','subjectTask','subjectMaterial','subjectCue','subjectTransfer'].forEach((k) => { if(typeof d[k]==='string') d[k]=simple(d[k]); });
    ['items','subjectSteps'].forEach((k) => { if(Array.isArray(d[k])) d[k]=d[k].map((x) => typeof x==='string' ? simple(x) : x); });
    if(Array.isArray(d.subjectFields)) d.subjectFields=d.subjectFields.map((f) => f && typeof f==='object' ? Object.assign({},f,{label:typeof f.label==='string'?simple(f.label):f.label,prompt:typeof f.prompt==='string'?simple(f.prompt):f.prompt}) : f);
  }
  function simpleHtml(html) {
    const t=document.createElement('template'); t.innerHTML=html;
    const w=document.createTreeWalker(t.content,NodeFilter.SHOW_TEXT),list=[];let n;
    while((n=w.nextNode())) if(n.nodeValue.trim() && !(n.parentElement && n.parentElement.closest('rt,script,style,textarea'))) list.push(n);
    list.forEach((x) => { x.nodeValue=simple(x.nodeValue); });
    return t.innerHTML;
  }
  function adaptDraft(d,g) {
    if(!d || typeof d!=='object') return d;
    d.grade=g || d.grade || gradeEl.value;
    defaultRuby(d.grade);
    const opts=uiSettings(d); d.furigana=opts.furigana; d.extraReadings=opts.extra;
    d.simpleLanguage=elementary(d.grade);
    if(d.simpleLanguage && !d.simpleLanguageApplied) {
      simplifyDraftText(d);
      d.simpleLanguageApplied=true;
    }
    return d;
  }
  const baseDefault=window.worksheetDefault;
  if(typeof baseDefault==='function') window.worksheetDefault=function(card,g){ return adaptDraft(baseDefault.apply(this,arguments),g); };
  const baseEditor=window.renderWorksheetEditor;
  if(typeof baseEditor==='function') window.renderWorksheetEditor=function(d) {
    if(d && typeof d==='object') {
      if(typeof d.furigana==='boolean' && rubyBox) rubyBox.checked=d.furigana; else defaultRuby(d.grade);
      if(extraBox) extraBox.value=d.extraReadings || '';
      if(elementary(d.grade) && d.simpleLanguageApplied!==true && d.simpleLanguage!==false) {
        d.simpleLanguage=true;
        simplifyDraftText(d);
        d.simpleLanguageApplied=true;
      }
    }
    return baseEditor.apply(this,arguments);
  };
  const baseCollect=window.collectWorksheetDraft;
  if(typeof baseCollect==='function') window.collectWorksheetDraft=function() {
    const selectedGrade=gradeEl.value;
    const selectedFurigana=rubyBox ? rubyBox.checked : false;
    const selectedExtra=extraBox ? extraBox.value.trim() : '';
    const d=baseCollect.apply(this,arguments); if(!d) return d;
    d.grade=selectedGrade || d.grade;
    d.simpleLanguage=elementary(d.grade);
    if(d.simpleLanguage && !d.simpleLanguageApplied) { simplifyDraftText(d); d.simpleLanguageApplied=true; }
    d.furigana=selectedFurigana; d.extraReadings=selectedExtra; return d;
  };
  const basePaper=window.worksheetPaper;
  if(typeof basePaper==='function') window.worksheetPaper=function(d) {
    let html=basePaper.apply(this,arguments);
    if(!d || typeof d!=='object') return html;
    if(d.simpleLanguage===true || elementary(d.grade)) html=simpleHtml(html);
    if(typeof d.furigana==='boolean' ? !d.furigana : !elementary(d.grade)) return html;
    return rubyHtml(html,readMap(d.extraReadings || (extraBox && extraBox.value)));
  };
  const baseText=window.worksheetText;
  if(typeof baseText==='function') window.worksheetText=function(d) {
    let text=baseText.apply(this,arguments);
    if(!d || typeof d!=='object') return text;
    if(d.simpleLanguage===true || elementary(d.grade)) text=simple(text);
    if(typeof d.furigana==='boolean' ? !d.furigana : !elementary(d.grade)) return text;
    return rubyText(text,readMap(d.extraReadings || (extraBox && extraBox.value)));
  };

  const style=document.createElement('style');
  style.textContent='.ws-language-options{margin-top:10px;padding:11px 13px;border:1px solid #c9dbd6;border-radius:10px;background:#f8fcfa;font-size:12px;line-height:1.6}.ws-language-options>strong{display:block;color:#164e51;font-size:13px}.ws-language-options p{margin:4px 0 7px;color:#53686d}.ws-language-options label{display:flex;align-items:center;gap:7px;font-weight:750;color:#174f48}.ws-language-options input{accent-color:#116d65}.ws-language-options details{margin-top:7px}.ws-language-options summary{cursor:pointer;color:#17675f;font-weight:700}.ws-language-options textarea{width:100%;margin-top:5px;border:1px solid #cadcd4;border-radius:8px;padding:8px;font:inherit;background:#fff}.ws-language-options small{display:block;margin-top:4px;color:#53686d}.ws-paper ruby rt,#consult-print-view ruby rt{font-size:.58em;line-height:1;text-align:center}.ws-paper ruby,#consult-print-view ruby{ruby-position:over}.ws-language-options[hidden]{display:none!important}';
  document.head.appendChild(style);

  const dialog=document.getElementById('consult-dialog'), modeGroup=dialog && dialog.querySelector('.consult-mode');
  if(dialog && modeGroup && !document.getElementById('consult-worksheet-language')) {
    const opts=document.createElement('section'); opts.id='consult-worksheet-language'; opts.className='ws-language-options'; opts.hidden=true;
    opts.innerHTML='<label for="consult-worksheet-grade">ワークシートの対象学年</label><select class="select" id="consult-worksheet-grade"><option value="小学校低学年">小学校低学年</option><option value="小学校高学年">小学校高学年</option><option value="中学生" selected>中学生</option><option value="高校生">高校生</option></select>' +
      '<label><input type="checkbox" id="consult-worksheet-furigana"> ふりがなをつける</label><details><summary>ほかの言葉にも読みを追加</summary><textarea id="consult-extra-readings" rows="2" placeholder="見通し=みとおし、評価=ひょうか"></textarea><small>漢字=ひらがなで入力します。印刷前に読みを確認してください。</small></details><p>小学生向けでは、学ぶ内容を保ちながら、短い文と身近な言葉を使うようAIに伝えます。読みやすさを確認してから使ってください。</p>';
    modeGroup.insertAdjacentElement('afterend',opts);
    const aiGrade=document.getElementById('consult-worksheet-grade'), aiRuby=document.getElementById('consult-worksheet-furigana'), aiExtra=document.getElementById('consult-extra-readings');
    let aiManual=false;
    const sync=() => {
      opts.hidden=!Boolean(dialog.querySelector('[data-consult-mode="worksheet"][aria-pressed="true"]'));
      if(aiRuby && !aiManual) aiRuby.checked=elementary(aiGrade && aiGrade.value);
    };
    dialog.querySelectorAll('[data-consult-mode]').forEach((b) => b.addEventListener('click',sync));
    if(aiRuby) aiRuby.addEventListener('change',() => { aiManual=true; });
    if(aiGrade) aiGrade.addEventListener('change',sync);
    sync();
    const fetchBase=window.fetch.bind(window);
    window.fetch=function(input,init) {
      if(init && String(init.method || 'GET').toUpperCase()==='POST' && init.body && aiGrade && aiRuby) {
        try {
          const url=new URL(typeof input==='string' ? input : input.url,window.location.href);
          if(url.pathname.endsWith('/api/consult')) {
            const body=JSON.parse(init.body);
            if(body.mode==='worksheet') { body.worksheetGrade=aiGrade.value; body.worksheetFurigana=aiRuby.checked; init=Object.assign({},init,{body:JSON.stringify(body)}); }
          }
        } catch(_) {}
      }
      return fetchBase(input,init);
    };
    const printBase=window.print.bind(window);
    window.print=function() {
      if(document.body.classList.contains('consult-printing')) {
        const pre=document.querySelector('#consult-print-view pre');
        if(pre) {
          let text=pre.textContent || '';
          if(elementary(aiGrade && aiGrade.value)) text=simple(text);
          if(aiRuby && aiRuby.checked) pre.replaceChildren(annotated(text,readMap(aiExtra && aiExtra.value)));
          else pre.textContent=text;
        }
      }
      return printBase();
    };
  }
})();
