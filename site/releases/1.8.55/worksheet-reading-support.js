(() => {
  'use strict';
  if (window.__jiritsuLanguageV1837) return;
  window.__jiritsuLanguageV1837 = true;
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
    気持ち:'きもち',友達:'ともだち',相手:'あいて',理由:'りゆう',安全:'あんぜん',運動:'うんどう',今:'いま',一度:'いちど',形:'かたち',音:'おと',別:'べつ',時:'とき',終わり:'おわり',疲れ:'つかれ',疲れる:'つかれる',離れた後:'はなれたあと',離れた:'はなれた',離れる:'はなれる',伝え:'つたえ',知らせる:'しらせる',止める:'とめる',止めて:'とめて',止め:'とめ',確かめながら:'たしかめながら',体調:'たいちょう',体調不良:'たいちょうふりょう',希望:'きぼう',参加方法:'さんかほうほう',参加:'さんか',見学:'けんがく',再開:'さいかい',終了:'しゅうりょう',戻り方:'もどりかた',戻る:'もどる',休んだ後:'やすんだあと',休憩後:'きゅうけいご',休憩の後:'きゅうけいのあと',運動中:'うんどうちゅう',分かりにくい:'わかりにくい',分からず:'わからず',相談:'そうだん',選ぶ:'えらぶ',痛い:'いたい',痛み:'いたみ',苦しい:'くるしい',変化:'へんか',
    材料:'ざいりょう',用具:'ようぐ',作業:'さぎょう',行動:'こうどう',体:'からだ',次:'つぎ',
    見本:'みほん',質問:'しつもん',練習:'れんしゅう',文字:'もじ',答え:'こたえ',使う:'つかう',
    試す:'ためす',伝える:'つたえる',考える:'かんがえる',気づく:'きづく',
    // Worksheets use these common school and subject terms. Match whole words
    // from longest to shortest so readings such as 人口 are not split into 人 and 口.
    小学校:'しょうがっこう',低学年:'ていがくねん',高学年:'こうがくねん',学年:'がくねん',
    子ども:'こども',児童:'じどう',生徒:'せいと',教員:'きょういん',大人:'おとな',一緒:'いっしょ',
    内容:'ないよう',教科別:'きょうかべつ',学び方:'まなびかた',課題解決:'かだいかいけつ',
    具体物:'ぐたいぶつ',数量:'すうりょう',数唱:'すうしょう',数直線:'すうちょくせん',数の大小:'かずのだいしょう',
    位取り:'くらいどり',一対一:'いちたいいち',対応:'たいおう',比較:'ひかく',並び方:'ならびかた',
    並べる:'ならべる',余り:'あまり',余る:'あまる',数字カード:'すうじカード',数のまとまり:'かずのまとまり',
    足し算:'たしざん',たし算:'たしざん',引き算:'ひきざん',ひき算:'ひきざん',加法:'かほう',減法:'げんぽう',
    計算:'けいさん',文章題:'ぶんしょうだい',繰り上がり:'くりあがり',繰り下がり:'くりさがり',
    国語:'こくご',物語:'ものがたり',登場人物:'とうじょうじんぶつ',人物:'じんぶつ',出来事:'できごと',
    段落:'だんらく',要点:'ようてん',要約:'ようやく',文脈:'ぶんみゃく',前後:'ぜんご',問い:'とい',
    意見:'いけん',感想:'かんそう',主題:'しゅだい',説明文:'せつめいぶん',短文:'たんぶん',一文:'いちぶん',
    書き出し:'かきだし',作文例:'さくぶんれい',読み方:'よみかた',書き方:'かきかた',
    英単語:'えいたんご',単語:'たんご',音声:'おんせい',発音:'はつおん',音のまとまり:'おとのまとまり',
    音の区切り:'おとのくぎり',意味のまとまり:'いみのまとまり',区切り:'くぎり',区切る:'くぎる',
    英文:'えいぶん',語句:'ごく',語順:'ごじゅん',文型:'ぶんけい',文法:'ぶんぽう',母音:'ぼいん',
    子音:'しいん',主語:'しゅご',動詞:'どうし',目的語:'もくてきご',肯定文:'こうていぶん',
    否定文:'ひていぶん',疑問文:'ぎもんぶん',聞き取る:'ききとる',録音:'ろくおん',
    数学:'すうがく',理科:'りか',社会:'しゃかい',体育:'たいいく',保健:'ほけん',技術:'ぎじゅつ',家庭:'かてい',
    観察記録:'かんさつきろく',予想:'よそう',実験道具:'じっけんどうぐ',条件:'じょうけん',変化:'へんか',
    原因:'げんいん',温度:'おんど',植物:'しょくぶつ',動物:'どうぶつ',地図:'ちず',資料:'しりょう',
    年表:'ねんぴょう',時代:'じだい',地域:'ちいき',都道府県:'とどうふけん',人口:'じんこう',産業:'さんぎょう',
    気候:'きこう',歴史:'れきし',交通:'こうつう',政治:'せいじ',貿易:'ぼうえき',世界:'せかい',
    身体:'しんたい',筋肉:'きんにく',姿勢:'しせい',呼吸:'こきゅう',休憩:'きゅうけい',準備運動:'じゅんびうんどう',
    整理運動:'せいりうんどう',競技:'きょうぎ',役割:'やくわり',合図:'あいず',安全確認:'あんぜんかくにん',
    材料:'ざいりょう',工具:'こうぐ',工程:'こうてい',部品:'ぶひん',作り方:'つくりかた',調理:'ちょうり',
    食材:'しょくざい',料理:'りょうり',手洗い:'てあらい',衛生:'えいせい',裁縫:'さいほう',
    目印:'めじるし',色分け:'いろわけ',対応関係:'たいおうかんけい',選んだ:'えらんだ',選んで:'えらんで',
    選び:'えらび',確かめる:'たしかめる',確かめて:'たしかめて',確かめた:'たしかめた',
    書いた:'かいた',読んで:'よんで',読んだ:'よんだ',使って:'つかって',使った:'つかった',
    試して:'ためして',試した:'ためした',比べて:'くらべて',比べた:'くらべた',並べて:'ならべて',
    並べた:'ならべた',伝えて:'つたえて',伝えた:'つたえた',思い出す:'おもいだす',思い出して:'おもいだして',
    振り返り:'ふりかえり',振り返る:'ふりかえる',次回:'じかい',翌日:'よくじつ',今日の目標:'きょうのもくひょう',
    気づいた:'きづいた',理由を説明:'りゆうをせつめい',自分で選ぶ:'じぶんでえらぶ',
    本人の希望:'ほんにんのきぼう',本人の負担:'ほんにんのふたん',支援の手掛かり:'しえんのてがかり',
    一つ:'ひとつ',一つずつ:'ひとつずつ',二つ:'ふたつ',三つ:'みっつ',一人:'ひとり',一字:'いちじ',
    一問:'いちもん',一度:'いちど',一回:'いっかい',正答:'せいとう',解答:'かいとう',答え合わせ:'こたえあわせ',
    数の順序:'かずのじゅんじょ',大小関係:'だいしょうかんけい',計算方法:'けいさんほうほう',式:'しき',
    様子:'ようす',複数:'ふくすう',不安:'ふあん',記入欄:'きにゅうらん',練習語:'れんしゅうご',例文:'れいぶん',
    単元:'たんげん',指導:'しどう',実態:'じったい',実践:'じっせん',調整:'ちょうせい',設問:'せつもん',
    書き写す:'かきうつす',書き写して:'かきうつして',思い出せた:'おもいだせた',振り返って:'ふりかえって',
    振り返ろう:'ふりかえろう',確かめよう:'たしかめよう',選ぼう:'えらぼう',読み返す:'よみかえす',
    読み返して:'よみかえして',聞き直す:'ききなおす',聞き直して:'ききなおして',見直す:'みなおす',
    見直して:'みなおして',役割分担:'やくわりぶんたん',練習問題:'れんしゅうもんだい',
    学習内容:'がくしゅうないよう',学習目標:'がくしゅうもくひょう',学習課題:'がくしゅうかだい',
    授業の流れ:'じゅぎょうのながれ',集団活動:'しゅうだんかつどう',気持ちの変化:'きもちのへんか',
    文字カード:'もじカード',選択カード:'せんたくカード',回答欄:'かいとうらん',口の形:'くちのかたち',
    小さな:'ちいさな',分ける:'わける',分けて:'わけて',分け:'わけ',表す:'あらわす',新しい:'あたらしい',
    聞き:'きき',見る:'みる',見て:'みて',見える:'みえる',何個:'なんこ',余った:'あまった',印刷:'いんさつ',
    印をつける:'しるしをつける',図:'ず',図を:'ずを',図で:'ずで',図に:'ずに',図や表:'ずやひょう',
    音を:'おとを',音の:'おとの',文を:'ぶんを',文の:'ぶんの',取り組む:'とりくむ',取り組んで:'とりくんで',
    身近:'みぢか',身近な:'みぢかな',見つける:'みつける',見つけた:'みつけた',書けた:'かけた',
    できたこと:'できたこと',方法を選ぶ:'ほうほうをえらぶ',選び方:'えらびかた',準備物:'じゅんびぶつ',
    本文:'ほんぶん',根拠:'こんきょ',書く:'かく',書いて:'かいて',読む:'よむ',話す:'はなす',
    場所:'ばしょ',範囲:'はんい',読む場所:'よむばしょ',条件語:'じょうけんご',順序:'じゅんじょ',
    選ぶ:'えらぶ',答える:'こたえる',答え方:'こたえかた',配置:'はいち',位置:'いち',問題文:'もんだいぶん',
    表現:'ひょうげん',想起:'そうき',想起練習:'そうきれんしゅう',原因:'げんいん',過程:'かてい',
    集める:'あつめる',集めた:'あつめた',整理:'せいり',結びつける:'むすびつける',共通:'きょうつう',
    違い:'ちがい',違う:'ちがう',対応させる:'たいおうさせる',実物:'じつぶつ',具体例:'ぐたいれい',
    板書:'ばんしょ',写す:'うつす',写し:'うつし',写して:'うつして',部分:'ぶぶん',配付:'はいふ',
    配付物:'はいふぶつ',思考:'しこう',必須:'ひっす',追加:'ついか',終点:'しゅうてん',口頭:'こうとう',
    回答:'かいとう',回答方法:'かいとうほうほう',役立つ:'やくだつ',役立った:'やくだった',掲示:'けいじ',
    参加:'さんか',工夫:'くふう',進む:'すすむ',進んで:'すすんで',話し合い:'はなしあい',比較する:'ひかくする',
    例題:'れいだい',配る:'くばる',受け取る:'うけとる',用意:'ようい',見取り:'みとり',
    自分に合う方法:'じぶんにあうほうほう',できること:'できること',活動場所:'かつどうばしょ',
    説明する:'せつめいする',説明を聞く:'せつめいをきく',見つかった:'みつかった',決める:'きめる',
    決めた:'きめた',選んだ方法:'えらんだほうほう',振り返りの問い:'ふりかえりのとい',
    // Frequently used worksheet vocabulary for the reading guide.
    たし算:'たしざん', 数え進めて:'かぞえすすめて', 行を飛ばす:'ぎょうをとばす', 行:'ぎょう', 行の先頭:'ぎょうのせんとう', 行末:'ぎょうまつ', 読みながら:'よみながら', 読み直す:'よみなおす', 読み飛ばす:'よみとばす', 自己修正:'じこしゅうせい', 長文:'ちょうぶん', 文字列:'もじれつ', 抜ける:'ぬける', 見失う:'みうしなう', 意味:'いみ', 文:'ぶん', 並び替える:'ならびかえる', 並べ替える:'ならべかえる', 並び順:'ならびじゅん', 骨格:'こっかく', 英文の語順:'えいぶんのごじゅん', 全部:'ぜんぶ', 動かす:'うごかす', 指さす:'ゆびさす', 指さし:'ゆびさし', 最後:'さいご', 最後の数:'さいごのかず', 結びつく:'むすびつく', 結ぶ:'むすぶ', 言葉:'ことば', 重なる:'かさなる', 示す:'しめす', 増える:'ふえる', 足し算の意味:'たしざんのいみ', 二度:'にど', 二度数える:'にどかぞえる', 数え直す:'かぞえなおす', 出発点:'しゅっぱつてん', 合計:'ごうけい', 毎回:'まいかい', 漏れ:'もれ', 最初:'さいしょ', 操作:'そうさ', 進める:'すすめる', 進み方:'すすみかた', 交代:'こうたい', 動作:'どうさ', 忘れる:'わすれる', 混乱:'こんらん', 視覚的:'しかくてき', 連続運動:'れんぞくうんどう', 集団:'しゅうだん', 集団ゲーム:'しゅうだんゲーム', 保持:'ほじ', 反則:'はんそく', 別の役割:'べつのやくわり', 教師:'きょうし', 短い:'みじかい', 短く:'みじかく', 決まる:'きまる', 共有:'きょうゆう', 提示:'ていじ', 具体的:'ぐたいてき', 確認事項:'かくにんじこう', 困る:'こまる', 負担感:'ふたんかん', 個別:'こべつ', 周囲:'しゅうい', 状況:'じょうきょう', 確認する:'かくにんする', 止まる:'とまる', 見通し:'みとおし', 進度:'しんど', 開始:'かいし', 安全を確かめる:'あんぜんをたしかめる',
    分かる:'わかる', 見つけて:'みつけて', 結びつき:'むすびつき', 結びつきにくい:'むすびつきにくい', 合わせる:'あわせる', 合わせて:'あわせて', 増やす:'ふやす', 数え進める:'かぞえすすめる', 数え進められない:'かぞえすすめられない', 足す:'たす', 足す分:'たすぶん', 動き:'うごき', 保てない:'たもてない', 休みたい:'やすみたい', 別の役:'べつのやく', 選べた:'えらべた', 大切:'たいせつ', 一歩:'いっぽ', 意識:'いしき', 意識する:'いしきする', 試せた:'ためせた', 相談できた:'そうだんできた', 言いやすい:'いいやすい', 理由を決めつけず:'りゆうをきめつけず', 決めつけず:'きめつけず', 試し方:'ためしかた', 今する:'いまする', 次にする:'つぎにする', 今日の取り組み:'きょうのとりくみ', 気付き:'きづき', 感じる:'かんじる', 感じた:'かんじた', 刺激:'しげき', 注意:'ちゅうい', 全員:'ぜんいん', 安心:'あんしん', 分からない:'わからない', 立てる:'たてる', 次の:'つぎの', 少し:'すこし', 変わる:'かわる', 始める:'はじめる', 終える:'おえる', 止まった:'とまった', 記号:'きごう'
  };
  const simplePairs = [
    ['休憩後の参加方法','休んだあと、どうするか'],['体調と希望','からだのようすと、したいこと'],['体調','からだのようす'],['希望','したいこと'],['休憩','やすむ時間'],['再開','もういちどやる'],['別の役割','ちがうやくわり'],['見学','見るだけ'],['休んだ後','休んだあと'],['戻り方','もどりかた'],['安全確認','安全をたしかめる'],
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
  function updateMissingReadings(html,target=rubyStatus,enabled=(rubyBox ? rubyBox.checked : true)) {
    if(!target) return;
    if(!enabled) { target.textContent='ふりがなはオフです。'; return; }
    const t=document.createElement('template'); t.innerHTML=html;
    const w=document.createTreeWalker(t.content,NodeFilter.SHOW_TEXT), missing=new Set(); let n;
    while((n=w.nextNode())) {
      if(n.parentElement && n.parentElement.closest('rt,ruby,script,style,textarea')) continue;
      (n.nodeValue.match(/[一-龯々ヶ]+/g)||[]).forEach((word)=>missing.add(word));
    }
    const words=Array.from(missing).sort((a,b)=>a.localeCompare(b,'ja'));
    target.textContent=words.length
      ? 'ふりがなが付いていない語：'+words.slice(0,12).join('、')+(words.length>12?' ほか':'')+'。読みを追加してから印刷できます。'
      : 'プレビューの漢字にふりがなを付けました。';
  }
  function rubyText(text,map) {
    const keys=Object.keys(map).sort((a,b) => b.length-a.length);
    const rx=new RegExp('(' + keys.map(escapeRx).join('|') + ')(?![（(][ぁ-んー]+[）)])','g');
    return String(text || '').replace(rx,(w) => w+'（'+map[w]+'）');
  }

  const toolbar=startEl.querySelector('.ws-toolbar');
  if (toolbar && !document.getElementById('ws-language-options')) {
    const box=document.createElement('section'); box.id='ws-language-options'; box.className='ws-language-options';
    box.innerHTML='<strong>ことばの調整</strong><p>小学校を選ぶと、一部の言葉をやさしい言い方にします。ふりがなは全学年で最初から付きます。読みが付かない漢字は、下で読みを追加できます。印刷前に読みと文を確かめてください。</p>' +
      '<label><input type="checkbox" id="ws-furigana" checked> ふりがなをつける</label>' +
      '<p id="ws-furigana-status" aria-live="polite">プレビューにふりがなが付かなかった言葉があれば、ここに表示します。</p>' +
      '<details><summary>ふりがなが付かない言葉を追加</summary><textarea id="ws-extra-readings" rows="2" placeholder="板書=ばんしょ、配付=はいふ"></textarea><small>漢字=ひらがなで入力します（例：板書=ばんしょ）。表示された未登録語を追加すると、印刷とテキスト保存にも反映します。</small></details>';
    toolbar.insertAdjacentElement('afterend',box);
  }
  const rubyBox=document.getElementById('ws-furigana'), extraBox=document.getElementById('ws-extra-readings'), rubyStatus=document.getElementById('ws-furigana-status');
  let rubyManual=false;
  const defaultRuby=() => { if(rubyBox && !rubyManual) rubyBox.checked=true; };
  const editorOpen=() => { const e=document.getElementById('ws-editor'); return !!(e && !e.classList.contains('hide')); };
  defaultRuby(gradeEl.value);
  gradeEl.addEventListener('change',() => { defaultRuby(gradeEl.value); if(editorOpen() && typeof window.collectWorksheetDraft==='function' && typeof window.renderWorksheetEditor==='function') { const d=window.collectWorksheetDraft(); if(d) window.renderWorksheetEditor(d); } });
  if(rubyBox) rubyBox.addEventListener('change',() => { rubyManual=true; if(editorOpen() && typeof window.refreshWorksheet==='function') window.refreshWorksheet(); });
  if(extraBox) extraBox.addEventListener('change',() => { if(typeof window.refreshWorksheet==='function') window.refreshWorksheet(); });
  const uiSettings=(d) => ({furigana: rubyBox ? rubyBox.checked : true, extra: extraBox ? extraBox.value.trim() : (d && d.extraReadings) || ''});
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
    if(typeof d.furigana==='boolean' ? !d.furigana : false) { updateMissingReadings(''); return html; }
    const rendered=rubyHtml(html,readMap(d.extraReadings || (extraBox && extraBox.value)));
    updateMissingReadings(rendered);
    return rendered;
  };
  const baseText=window.worksheetText;
  if(typeof baseText==='function') window.worksheetText=function(d) {
    let text=baseText.apply(this,arguments);
    if(!d || typeof d!=='object') return text;
    if(d.simpleLanguage===true || elementary(d.grade)) text=simple(text);
    if(typeof d.furigana==='boolean' ? !d.furigana : false) return text;
    return rubyText(text,readMap(d.extraReadings || (extraBox && extraBox.value)));
  };

const style=document.createElement('style');
  style.textContent='.ws-language-options{margin-top:10px;padding:11px 13px;border:1px solid #c9dbd6;border-radius:10px;background:#f8fcfa;font-size:12px;line-height:1.6}.ws-language-options>strong{display:block;color:#164e51;font-size:13px}.ws-language-options p{margin:4px 0 7px;color:#53686d}.ws-language-options label{display:flex;align-items:center;gap:7px;font-weight:750;color:#174f48}.ws-language-options input{accent-color:#116d65}.ws-language-options details{margin-top:7px}.ws-language-options summary{cursor:pointer;color:#17675f;font-weight:700}.ws-language-options textarea{width:100%;margin-top:5px;border:1px solid #cadcd4;border-radius:8px;padding:8px;font:inherit;background:#fff}.ws-language-options small{display:block;margin-top:4px;color:#53686d}.ws-paper ruby rt,#consult-print-view ruby rt,.consult-worksheet-preview ruby rt{font-size:.58em;line-height:1;text-align:center}.ws-paper ruby,#consult-print-view ruby,.consult-worksheet-preview ruby{ruby-position:over}.consult-worksheet-preview{margin:12px 0;padding:12px;border:1px solid #c9dbd6;border-radius:10px;background:#fff;line-height:1.8}.consult-worksheet-preview>strong{display:block;margin-bottom:8px;color:#164e51}.consult-worksheet-preview .consult-worksheet-preview-copy{white-space:pre-wrap;overflow-wrap:anywhere}.consult-worksheet-preview[hidden]{display:none!important}.ws-language-options[hidden]{display:none!important}';
  document.head.appendChild(style);

  const dialog=document.getElementById('consult-dialog'), modeGroup=dialog && dialog.querySelector('.consult-mode');
  if(dialog && modeGroup && !document.getElementById('consult-worksheet-language')) {
    const opts=document.createElement('section'); opts.id='consult-worksheet-language'; opts.className='ws-language-options'; opts.hidden=true;
    opts.innerHTML='<label for="consult-worksheet-grade">ワークシートの対象学年</label><select class="select" id="consult-worksheet-grade"><option value="小学校低学年">小学校低学年</option><option value="小学校高学年">小学校高学年</option><option value="中学生" selected>中学生</option><option value="高校生">高校生</option></select>' +
      '<label><input type="checkbox" id="consult-worksheet-furigana" checked> ふりがなをつける</label><p id="consult-worksheet-furigana-status" aria-live="polite">児童用ワークシートのプレビューと印刷にふりがなを表示します。</p><details><summary>ふりがなが付かない言葉を追加</summary><textarea id="consult-extra-readings" rows="2" placeholder="見通し=みとおし、評価=ひょうか"></textarea><small>漢字=ひらがなで入力します。読みを確かめてから印刷してください。</small></details><p>小学生向けでは、学ぶ内容を保ちながら、短い文と身近な言葉を使うようAIに伝えます。読みやすさを確認してから使ってください。</p>';
    modeGroup.insertAdjacentElement('afterend',opts);
    const aiGrade=document.getElementById('consult-worksheet-grade'), aiRuby=document.getElementById('consult-worksheet-furigana'), aiExtra=document.getElementById('consult-extra-readings'), aiStatus=document.getElementById('consult-worksheet-furigana-status'), aiAnswer=document.getElementById('consult-answer');
    const aiPreview=document.createElement('section'); aiPreview.className='consult-worksheet-preview'; aiPreview.hidden=true; aiPreview.setAttribute('aria-label','ふりがな付き児童用ワークシートのプレビュー');
    aiPreview.innerHTML='<strong>児童用ワークシートの見え方</strong><div class="consult-worksheet-preview-copy"></div>';
    if(aiAnswer) aiAnswer.insertAdjacentElement('afterend',aiPreview);
    const aiPreviewCopy=aiPreview.querySelector('.consult-worksheet-preview-copy');
    let aiManual=false, aiLastRaw='';
    function renderAiWorksheetPreview() {
      if(!aiAnswer || !aiPreviewCopy) return;
      const worksheetMode=Boolean(dialog.querySelector('[data-consult-mode="worksheet"][aria-pressed="true"]'));
      const raw=aiAnswer.textContent || '', marker='【児童用・印刷面】';
      const start=raw.indexOf(marker);
      if(!worksheetMode || start<0) { aiPreview.hidden=true; if(aiStatus) aiStatus.textContent='児童用ワークシートのプレビューと印刷にふりがなを表示します。'; return; }
      const contentStart=start+marker.length, end=raw.indexOf('【教員用・印刷しない】',contentStart), studentText=raw.slice(contentStart,end<0?raw.length:end).trim();
      if(!studentText) { aiPreview.hidden=true; return; }
      const displayText=elementary(aiGrade && aiGrade.value)?simple(studentText):studentText;
      aiPreview.hidden=false;
      aiPreviewCopy.replaceChildren();
      if(aiRuby && aiRuby.checked) {
        aiPreviewCopy.appendChild(annotated(displayText,readMap(aiExtra && aiExtra.value)));
        updateMissingReadings(aiPreviewCopy.innerHTML,aiStatus,true);
      } else {
        aiPreviewCopy.textContent=displayText;
        updateMissingReadings('',aiStatus,false);
      }
      aiLastRaw=raw;
    }
    const sync=() => {
      opts.hidden=!Boolean(dialog.querySelector('[data-consult-mode="worksheet"][aria-pressed="true"]'));
      if(aiRuby && !aiManual) aiRuby.checked=true;
      renderAiWorksheetPreview();
    };
    dialog.querySelectorAll('[data-consult-mode]').forEach((b) => b.addEventListener('click',sync));
    if(aiRuby) aiRuby.addEventListener('change',() => { aiManual=true; renderAiWorksheetPreview(); });
    if(aiGrade) aiGrade.addEventListener('change',renderAiWorksheetPreview);
    if(aiExtra) aiExtra.addEventListener('input',renderAiWorksheetPreview);
    if(aiAnswer && typeof MutationObserver==='function') new MutationObserver(() => { if((aiAnswer.textContent||'')!==aiLastRaw) renderAiWorksheetPreview(); }).observe(aiAnswer,{childList:true,subtree:true,characterData:true});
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
