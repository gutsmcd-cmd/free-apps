/* install.js — one clear button per app card.
   Android: "Install app" downloads the APK (only once the APK file really exists
   on this site; until then the card stays as before). iPhone / PC: "Open" plus a
   small tip for adding it from Safari / Chrome. Plain JS, loaded last. */
(function () {
  var APK_DIR = "./apk/";
  var APK_FILE = {"ar-solar-system":"AR-Solar-System","origami-steps":"Origami-Steps","ar-measure": "AR-Tape-Measure", "breathe": "Breathe", "camera-translator": "Camera-Translator", "classroom-printables": "Classroom-Printables", "color-mix": "Color-Mix", "count-once": "Count-Once", "cutout": "Cutout", "eraser": "Eraser", "eye-rest": "Eye-Rest", "just-time": "Just-Time", "kitchen-timer": "Kitchen-Timer", "lyrics-enlarger": "Lyrics-Enlarger", "meeting-notes": "Meeting-Notes", "moms-photo-studio": "Moms-Photo-Studio", "photo-sharpener": "Photo-Sharpener", "photo-to-text": "Photo-to-Text", "space-learning-lab": "space-learning-lab", "u74-picture-todo": "Picture-To-Do", "read-aloud": "Read-Aloud", "u74-garden": "Sakura-Matcha-Garden", "simple-teleprompter": "Simple-Teleprompter", "spell-camera": "Spell-Check-Camera", "text-on-photo": "Text-on-Photo", "to-do-board": "To-Do-Board", "video-shrinker": "Video-Shrinker", "voice-typing": "Voice-Typing", "days-left": "Days-Left", "photo-collage": "Photo-Collage", "shrink-image": "Shrink-Image", "trash-duty": "Trash-Duty", "stamp-and-sign": "Stamp-and-Sign", "shopping-list": "Shopping-List", "long-shot": "Long-Shot", "loupe": "Magnifier", "character-count": "Character-Count", "blur-out": "Blur-Out", "osaka-real-estate-study": "Osaka-Real-Estate-Study", "pdf-joiner": "PDF-Joiner", "poco-a-poco": "Poco-a-Poco", "qr-card": "qr-card", "qr-make-and-scan": "QR-Make-and-Scan", "rie-trip": "rie-trip", "quick-memo": "Quick-Memo", "shirley-picture-wishes": "Picture-Wishes-for-Mom", "trip-packing": "Trip-Packing", "travel-phrases": "Travel-Phrases", "my-common-phrases": "My-Common-Phrases", "three-things": "Three-Things", "u74-songs": "Study-Songs-U74", "u74-summarize": "Summarizer-U74", "split-bill": "Split-Bill", "screenshot-arrows": "Screenshot-Arrows", "residence-reminder": "Residence-Reminder", "cube-drop": "Cube-Drop-Kernelport", "neon-skyway": "neon-skyway", "rie-quest-3d": "rie-quest-3d", "night-audit": "night-audit", "vine-night": "vine-night", "alley-quest": "alley-quest", "last-copy": "last-copy", "ar-solar-system": "ar-solar-system", "one-tap-ask": "One-Tap-Ask", "origami-steps": "origami-steps", "make-it-clear": "Make-It-Clear", "message-decoder": "Message-Decoder", "simple-home": "Simple-Home", "app-guide": "App-Guide", "black-screen": "Black-Screen", "floating-clock": "Floating-Clock", "offline-browser": "Offline-Browser", "koro-corgi": "Koro-Corgi", "ask-all": "ask-all", "page-translator": "Page-Translator"};
  function apkFile(slug) { return APK_DIR + (APK_FILE[slug] || slug) + ".apk"; }
  var UA = navigator.userAgent || "";
  var IS_ANDROID = /Android/i.test(UA);
  var IS_IOS = /iPhone|iPad|iPod/i.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1);

  function t(ja, en) {
    return '<span class="t-ja">' + ja + '</span><span class="t-en">' + en + "</span>";
  }

  var css = "" +
    ".card.has-inst .card-copy{padding-bottom:.55rem}" +
    ".card .art-link{flex:1 1 auto;height:auto}" +
    ".inst{padding:0 1rem .7rem;display:flex;flex-wrap:wrap;align-items:center;gap:.35rem .9rem;padding-right:4.6rem}" +
    ".inst .open-btn{padding:.5rem 1rem;font-size:.95rem}" +
    ".inst-more{background:none;border:0;padding:.2rem 0;font:inherit;font-size:.86rem;color:var(--muted);text-decoration:underline;text-underline-offset:3px;cursor:pointer}" +
    ".inst-panel{flex-basis:100%;font-size:.86rem;color:var(--muted);margin:.15rem 0 0;padding:.6rem .75rem;border-radius:12px;background:var(--paper)}" +
    ".inst-panel p{margin:.15rem 0}.inst-panel a{color:var(--moss)}" +
    ".inst-note{font-size:.86rem;color:var(--muted)}" +
    "#apk-help{border:0;border-radius:18px;padding:1.2rem 1.3rem;max-width:30rem;width:calc(100% - 2rem);background:var(--card);color:var(--ink);box-shadow:var(--shadow)}" +
    "#apk-help::backdrop{background:rgba(36,31,26,.45)}" +
    "#apk-help h2{margin:0 0 .6rem;font-size:1.3rem}#apk-help ol{padding-left:1.2rem;margin:.4rem 0 .8rem}#apk-help li{margin:.35rem 0}" +
    "#apk-help .quiet{font-size:.9rem}#apk-help form{margin:0;text-align:right}";
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  // ---------- "How to install the APK" help (one dialog for the whole page) ----------
  var help = null;
  function openHelp() {
    if (!help) {
      help = document.createElement("dialog");
      help.id = "apk-help";
      help.innerHTML =
        "<h2>" + t("アプリ（APK）の入れ方", "How to install the APK") + "</h2>" +
        "<ol>" +
        "<li>" + t("「アプリを入れる」を押して、ダウンロードします。", "Tap “Install app” to download it.") + "</li>" +
        "<li>" + t("終わったら、通知（またはダウンロード）からファイルを開きます。", "When it finishes, open the file from the notification (or Downloads).") + "</li>" +
        "<li>" + t("<b>最初の1回だけ</b>：「不明なアプリのインストール」の画面が出たら、「この提供元のアプリを許可」をオンにして戻ります。", "<b>First time only:</b> if asked about installing unknown apps, turn on “Allow from this source”, then go back.") + "</li>" +
        "<li>" + t("Play プロテクトの警告が出たら「詳細」→「インストールする」。Play ストア以外のアプリでは、いつも表示されます。", "If Play Protect warns you, tap “More details” → “Install anyway”. It shows this for any app not from the Play Store.") + "</li>" +
        "<li>" + t("「インストール」を押して完了。", "Tap “Install”. Done.") + "</li>" +
        "<li>" + t("特別な許可が必要なアプリ（ブラック画面、浮かぶ時計）で「制限付き設定」と出たら：アプリ情報 → ⋮ →「制限付き設定を許可」。", "Apps that need a special permission (Black Screen, Floating Clock): if Android says a setting is restricted, go to App info → ⋮ → “Allow restricted settings”.") + "</li>" +
        "</ol>" +
        '<p class="quiet">' + t("アプリはこのサイトの最新版を開くので、更新は自動です（ブラック画面・浮かぶ時計・アプリ図鑑・オフラインブラウザは除く）。Chrome が入っていれば、全画面で使えます。無料・広告なし・ログインなし。", "The apps open the latest version from this site, so updates are automatic (except Black Screen, Floating Clock, App Guide and Offline Browser). Works full-screen with Chrome installed. Free, no ads, no login.") + "</p>" +
        '<form method="dialog"><button class="open-btn" type="submit">' + t("閉じる", "Close") + "</button></form>";
      document.body.appendChild(help);
    }
    if (typeof help.showModal === "function") help.showModal();
    else help.setAttribute("open", "");
  }

  // ---------- per-card buttons ----------
  var apkCache = {};
  function apkExists(name) {
    if (!(name in apkCache)) {
      apkCache[name] = fetch(apkFile(name), { method: "HEAD", cache: "no-cache" })
        .then(function (r) { return r.ok; })
        .catch(function () { return false; });
    }
    return apkCache[name];
  }

  function slugOf(card) {
    if (card.getAttribute("data-apk")) return card.getAttribute("data-apk");
    var a = card.querySelector("a.art-link");
    var m = a && /gutsmcd-cmd\.github\.io\/([^\/?#]+)\//.exec(a.href);
    return m ? m[1] : null;
  }

  function addToggle(box, panelHtml) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "inst-more";
    btn.setAttribute("aria-expanded", "false");
    btn.innerHTML = panelHtml.label;
    var panel = document.createElement("div");
    panel.className = "inst-panel";
    panel.hidden = true;
    panel.innerHTML = panelHtml.body;
    btn.addEventListener("click", function () {
      panel.hidden = !panel.hidden;
      btn.setAttribute("aria-expanded", panel.hidden ? "false" : "true");
    });
    box.appendChild(btn);
    box.appendChild(panel);
  }

  function addBox(card) {
    var box = document.createElement("div");
    box.className = "inst";
    var src = card.querySelector(".src");
    if (src) card.insertBefore(box, src); else card.appendChild(box);
    card.classList.add("has-inst");
    return box;
  }

  function androidCard(card, slug, appUrl) {
    apkExists(slug).then(function (ok) {
      if (!ok || card.querySelector(".inst")) return; // no APK yet: keep the card as it was
      var box = addBox(card);
      box.innerHTML = '<a class="open-btn" href="' + apkFile(slug) + '" download>' + t("アプリを入れる", "Install app") + "</a>";
      var body = "";
      if (appUrl) {
        body += "<p>" + t('<a href="' + appUrl + '" rel="noopener">ブラウザで開く</a>（インストールせずに使う）', '<a href="' + appUrl + '" rel="noopener">Open in browser</a> (use without installing)') + "</p>" +
          "<p>" + t("または、開いたページで Chrome のメニュー ⋮ →「ホーム画面に追加」。", "Or, on that page, Chrome menu ⋮ → “Add to Home screen”.") + "</p>";
      }
      body += '<p><a href="#" class="inst-help">' + t("APK の入れ方", "How to install the APK") + "</a></p>";
      addToggle(box, { label: t("ほかの方法", "Other ways"), body: body });
      box.querySelector(".inst-help").addEventListener("click", function (e) { e.preventDefault(); openHelp(); });
      // First tap on an Install button also shows the one-time steps.
      box.querySelector(".open-btn").addEventListener("click", function () {
        var k = "m-free-apps-apk-help-seen";
        try { if (localStorage.getItem(k)) return; localStorage.setItem(k, "1"); } catch (e) {}
        setTimeout(openHelp, 400);
      });
    });
  }

  function otherCard(card, appUrl) {
    if (!appUrl) {
      var box0 = addBox(card);
      box0.innerHTML = '<span class="inst-note">' + t("Android 専用のアプリです。", "Android-only app.") + "</span>";
      return;
    }
    var box = addBox(card);
    box.innerHTML = '<a class="open-btn" href="' + appUrl + '" rel="noopener">' + t("開く", "Open") + "</a>";
    var tip = IS_IOS
      ? t("Safari で開いて、共有ボタン →「ホーム画面に追加」。", "Open it in Safari, then Share → “Add to Home Screen”.")
      : t("Chrome / Edge で開いて、アドレスバーのインストールアイコン（またはメニュー →「アプリをインストール」）。", "Open it in Chrome or Edge, then click the install icon in the address bar (or menu → “Install app”).");
    addToggle(box, { label: t("アプリとして入れる", "Add as an app"), body: "<p>" + tip + "</p>" });
  }

  function enhance(card) {
    if (card.getAttribute("data-inst") || card.classList.contains("is-soon")) return;
    var slug = slugOf(card);
    if (!slug) return;
    card.setAttribute("data-inst", "1");
    var apkOnly = card.getAttribute("data-apk-only") === "1";
    var appUrl = apkOnly ? null : "https://gutsmcd-cmd.github.io/" + slug + "/";
    if (IS_ANDROID) androidCard(card, slug, appUrl);
    else otherCard(card, appUrl);
  }

  // ---------- Black Screen card (General utilities, Android APK only) ----------
  var BLACK_SCREEN = '<article class="card" data-apk="black-screen" data-apk-only="1">' +
    '<a class="art-link" href="https://github.com/gutsmcd-cmd/black-screen" rel="noopener">' +
    '<div class="art"><img class="illu" src="./assets/art/black-screen.svg" alt="" width="320" height="176" /></div>' +
    '<div class="card-copy"><h3>' + t("ブラック画面", "Black Screen") + "</h3>" +
    '<p class="line">' + t("画面を真っ黒に。動画や音楽は止まらない。", "Black out the screen; video keeps playing.") + "</p></div></a>" +
    '<a class="src" href="https://github.com/gutsmcd-cmd/black-screen" rel="noopener">GitHub</a></article>';

  function ensureBlackScreen(gen) {
    // cards-b.js fills this section with innerHTML, so wait for its cards first.
    if (!gen || !gen.querySelector('a[href*="/three-things/"]')) return;
    if (gen.querySelector('[data-apk="black-screen"]')) return;
    gen.insertAdjacentHTML("beforeend", BLACK_SCREEN);
  }

  // ---------- Floating Clock card (General utilities, Android APK only) ----------
  var FLOATING_CLOCK = '<article class="card" data-apk="floating-clock" data-apk-only="1">' +
    '<a class="art-link" href="https://github.com/gutsmcd-cmd/floating-clock" rel="noopener">' +
    '<div class="art"><img class="illu" src="./assets/art/floating-clock.svg" alt="" width="320" height="176" /></div>' +
    '<div class="card-copy"><h3>' + t("浮かぶ時計", "Floating Clock") + "</h3>" +
    '<p class="line">' + t("どのアプリの上にも、小さな時計。", "A small clock that floats over any app.") + "</p></div></a>" +
    '<a class="src" href="https://github.com/gutsmcd-cmd/floating-clock" rel="noopener">GitHub</a></article>';

  function ensureFloatingClock(gen) {
    if (!gen || !gen.querySelector('[data-apk="black-screen"]')) return;
    if (gen.querySelector('[data-apk="floating-clock"]')) return;
    gen.querySelector('[data-apk="black-screen"]').insertAdjacentHTML("afterend", FLOATING_CLOCK);
  }

  // ---------- App Guide card (General utilities, Android APK only) ----------
  var APP_GUIDE = '<article class="card" data-apk="app-guide" data-apk-only="1">' +
    '<a class="art-link" href="https://github.com/gutsmcd-cmd/app-guide" rel="noopener">' +
    '<div class="art"><img class="illu" src="./assets/art/app-guide.svg" alt="" width="320" height="176" /></div>' +
    '<div class="card-copy"><h3>' + t("アプリ図鑑", "App Guide") + "</h3>" +
    '<p class="line">' + t("スマホの中のアプリを、ひと目で。", "Remember what every app on your phone does.") + "</p></div></a>" +
    '<a class="src" href="https://github.com/gutsmcd-cmd/app-guide" rel="noopener">GitHub</a></article>';

  function ensureAppGuide(gen) {
    if (!gen || !gen.querySelector('[data-apk="floating-clock"]')) return;
    if (gen.querySelector('[data-apk="app-guide"]')) return;
    gen.querySelector('[data-apk="floating-clock"]').insertAdjacentHTML("afterend", APP_GUIDE);
  }

  // ---------- Offline Browser card (General utilities, Android APK only) ----------
  var OFFLINE_BROWSER = '<article class="card" data-apk="offline-browser" data-apk-only="1">' +
    '<a class="art-link" href="https://github.com/gutsmcd-cmd/offline-browser" rel="noopener">' +
    '<div class="art"><img class="illu" src="./assets/art/offline-browser.svg" alt="" width="320" height="176" /></div>' +
    '<div class="card-copy"><h3>' + t("オフラインブラウザ", "Offline Browser") + "</h3>" +
    '<p class="line">' + t("ページを保存して、電波がなくても読む。", "Save pages and read them with no signal.") + "</p></div></a>" +
    '<a class="src" href="https://github.com/gutsmcd-cmd/offline-browser" rel="noopener">GitHub</a></article>';

  function ensureOfflineBrowser(gen) {
    if (!gen || !gen.querySelector('[data-apk="app-guide"]')) return;
    if (gen.querySelector('[data-apk="offline-browser"]')) return;
    gen.querySelector('[data-apk="app-guide"]').insertAdjacentHTML("afterend", OFFLINE_BROWSER);
  }

  function scan() {
    ensureBlackScreen(document.getElementById("card-mount-gen"));
    ensureFloatingClock(document.getElementById("card-mount-gen"));
    ensureAppGuide(document.getElementById("card-mount-gen"));
    ensureOfflineBrowser(document.getElementById("card-mount-gen"));
    ["card-mount", "card-mount-gen"].forEach(function (id) {
      var m = document.getElementById(id);
      if (!m) return;
      m.querySelectorAll("article.card").forEach(enhance);
    });
  }

  scan();
  var queued = false;
  var obs = new MutationObserver(function () {
    if (queued) return;
    queued = true;
    setTimeout(function () { queued = false; scan(); }, 50);
  });
  ["card-mount", "card-mount-gen"].forEach(function (id) {
    var m = document.getElementById(id);
    if (m) obs.observe(m, { childList: true });
  });
})();
