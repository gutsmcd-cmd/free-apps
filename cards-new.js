(function () {
  var cards = [
    {
      slug: "photo-to-text",
      ja: "写真から文字",
      en: "Photo to Text",
      lineJa: "メモの写真を文字に。オフラインAI：初回のみ73 MBのダウンロード（進み具合を表示、切れても続きから）。APK（63 MB）はAI内蔵で最初からネットなしで動きます。手書きは英語が中心。",
      lineEn: "Turn a photo of notes into text. Offline AI: one-time 73 MB download (progress shown, resumes if the connection drops); the APK (63 MB) has the AI built in and works offline from first launch. Handwriting reading is English-focused."
    },
    {
      slug: "ar-solar-system",
      ja: "ARたいようけい",
      en: "AR Solar System",
      lineJa: "床や机に太陽系をおいて、惑星をタップで豆知識。",
      lineEn: "Put the solar system on your floor and tap planets for facts."
    },
    {
      slug: "origami-steps",
      ja: "おりがみステップ",
      en: "Origami Steps",
      lineJa: "定番のおりがみを、一歩ずつ図で。",
      lineEn: "Fold classic origami, one picture at a time."
    },
    {
      slug: "ar-measure",
      ja: "ARメジャー",
      en: "AR Tape Measure",
      lineJa: "スマホのカメラで、物の長さを測る。",
      lineEn: "Measure real things with your phone camera."
    },
    {
      slug: "read-aloud",
      ja: "読みきかせ",
      en: "Read Aloud",
      lineJa: "文章・PDF・ウェブページを声で読む。",
      lineEn: "Hear text, PDFs and web pages read out loud."
    },
    {
      slug: "loupe",
      ja: "ルーペ",
      en: "Magnifier",
      lineJa: "小さな文字を、カメラで大きく。",
      lineEn: "Read small print with your camera."
    },
    {
      slug: "photo-collage",
      ja: "コラージュ帳",
      en: "Photo Collage",
      lineJa: "写真を並べて、1枚に。",
      lineEn: "Put photos side by side, as one."
    },
    {
      slug: "stamp-and-sign",
      ja: "はんこ押し",
      en: "Stamp & Sign",
      lineJa: "書類に、はんこやサインを。",
      lineEn: "Add your seal or signature to a document."
    },
    {
      slug: "travel-phrases",
      ja: "旅のフレーズ",
      en: "Travel Phrases",
      lineJa: "画面を見せて伝える、旅の会話集。",
      lineEn: "Show a phrase to people abroad."
    },
    {
      slug: "breathe",
      ja: "いきをすう",
      en: "Breathe",
      lineJa: "ゆっくり、息を整える。",
      lineEn: "Slow down and breathe."
    },
    {
      slug: "cutout",
      ja: "きりぬき",
      en: "Cutout",
      lineJa: "写真の背景を消して、組み合わせる。オフラインAI：初回のみ44 MBのダウンロード。",
      lineEn: "Remove backgrounds and build new pictures. Offline AI: one-time 44 MB download."
    },
    {
      slug: "eraser",
      ja: "けしゴム",
      en: "Eraser",
      lineJa: "写真の中のいらない物を、なぞって消す。オフラインAI：初回のみ208 MBのダウンロード。",
      lineEn: "Brush over things in your photos to erase them. Offline AI: one-time 208 MB download."
    },
    {
      slug: "photo-sharpener",
      ja: "くっきり写真",
      en: "Photo Sharpener",
      lineJa: "小さい・ぼやけた写真を、くっきり拡大。オフラインAI：初回のみ4.9 MBのダウンロード。",
      lineEn: "Enlarge small or blurry photos, sharper. Offline AI: one-time 4.9 MB download."
    },
    {
      slug: "one-tap-ask",
      ja: "ひと押し質問",
      en: "One-Tap Ask",
      lineJa: "よくある質問を、AIにひと押しで。",
      lineEn: "Send ready-made questions to your AI in one tap."
    },
    {
      slug: "make-it-clear",
      ja: "わかりやすく",
      en: "Make It Clear",
      lineJa: "難しい文章を、やさしく言いかえる。書き直しは無料のオンラインAIなのでインターネットが必要。写真の文字読み取りは端末内で動作（初回のみ約9 MBのダウンロード、APK 9.5 MBには内蔵）。",
      lineEn: "Rewrite hard text in plain words. Rewriting uses a free online AI, so it needs internet. Reading text from photos runs on your device (one-time 9 MB download; built into the 9.5 MB APK)."
    },
    {
      slug: "spell-camera",
      ja: "スペルチェックカメラ",
      en: "Spell Check Camera",
      lineJa: "看板やメニューの英語のミスを見つける。オフラインAI：初回のみ4.1 MBのダウンロード。",
      lineEn: "Spot English spelling mistakes on signs and menus. Offline AI: one-time 4.1 MB download."
    },
    {
      slug: "camera-translator",
      ja: "カメラ翻訳",
      en: "Camera Translator",
      lineJa: "日本語の看板や紙を、撮って英語で読む。カメラを向けるだけのライブ翻訳つき。オフラインAI：初回のみ225 MBのダウンロード。",
      lineEn: "Snap Japanese signs and papers, read them in English, or point the camera for live translation. Offline AI: one-time 225 MB download."
    },
    {
      slug: "voice-typing",
      ja: "音声入力",
      en: "Voice Typing",
      lineJa: "話すだけで文字に。電波なしでも。オフラインAI：初回のみ209 MBのダウンロード。",
      lineEn: "Speak and it becomes text, even with no signal. Offline AI: one-time 209 MB download."
    },
    {
      slug: "classroom-printables",
      ja: "教室プリント工房",
      en: "Classroom Printables",
      lineJa: "ことばさがし・めいろ・ビンゴなど11種類のプリントをA4で。答えつき。",
      lineEn: "Word searches, mazes, bingo and 8 more printables for A4, with answer keys."
    }
  ];

  function cardHtml(c) {
    return "<article class=\"card\">\n" +
      "              <a class=\"art-link\" href=\"https://gutsmcd-cmd.github.io/" + c.slug + "/\" rel=\"noopener\">\n" +
      "                <div class=\"art\"><img class=\"illu\" src=\"./assets/art/" + c.slug + ".svg\" alt=\"\" width=\"320\" height=\"176\" /></div>\n" +
      "                <div class=\"card-copy\">\n" +
      "                  <h3><span class=\"t-ja\">" + c.ja + "</span><span class=\"t-en\">" + c.en + "</span></h3>\n" +
      "                  <p class=\"line\"><span class=\"t-ja\">" + c.lineJa + "</span><span class=\"t-en\">" + c.lineEn + "</span></p>\n" +
      "                </div>\n" +
      "              </a>\n" +
      "              <a class=\"src\" href=\"https://github.com/gutsmcd-cmd/" + c.slug + "\" rel=\"noopener\">GitHub</a>\n" +
      "            </article>";
  }

  var mount = document.getElementById("card-mount");
  if (!mount) return;
  var html = cards.map(cardHtml).join("\n");
  var done = false;

  // cards-a.js / cards-b.js add their cards asynchronously, so wait for the
  // 動画しぼる (Video Shrinker) card and insert just before it. Fall back to appending.
  function findSoon() {
    var a = mount.querySelector('article.card a[href*="/video-shrinker/"]');
    return a ? a.closest("article") : null;
  }

  function place(force) {
    if (done) return true;
    var soon = findSoon();
    if (soon) soon.insertAdjacentHTML("beforebegin", html);
    else if (force) mount.insertAdjacentHTML("beforeend", html);
    else return false;
    done = true;
    return true;
  }

  if (place(false)) return;
  var observer = new MutationObserver(function () {
    if (place(false)) observer.disconnect();
  });
  observer.observe(mount, { childList: true });
  setTimeout(function () {
    observer.disconnect();
    place(true);
  }, 3000);
})();
