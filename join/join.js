/*
  초대 페이지 본문 스크립트. join/index.html(영어 미리보기) · join/{ko,en,ja,zh,es}/index.html 이 함께 쓴다.
  미리보기(<head>)는 보내는 사람 언어, 본문은 받는 사람 언어(?lang= → 브라우저 언어 → 영어)다 (04 §3).
  환경별 주 버튼은 05 §1.4 표를 따른다. 화면 구성은 06 §1. 문구 원본은 04 §1.5 이고,
  04 에 없는 환경별 버튼 · 안내 문구(open-android · escape-* · step2Android · step2Ios 등)는 05 §1.3 · §1.6 의
  한국어 문구를 옮긴 것이다. 코드는 서버 문자 집합 8자만 받아 textContent 로만 넣는다.
*/
(function () {
  "use strict";
  var L = window.Landing;
  if (L.lineSwitchOnce()) return;

  var TEXT = {
    ko: {
      app: "트립캡슐", title: "여행에 초대받았어요", intro: "일행과 사진 · 경비를 한곳에 모으는 여행 앨범이에요",
      codeLabel: "초대 코드", copy: "복사", copied: "복사했어요",
      copyFailed: "복사하지 못했어요. 코드를 길게 눌러 복사해 주세요.",
      install: "앱 설치하고 참여하기", installSub: "누르면 초대 코드를 복사한 뒤 스토어로 이동해요",
      installSubNoCode: "스토어로 이동해요",
      openAndroid: "트립캡슐에서 참여하기", openAndroidSub: "초대 코드를 복사해요. 앱이 없으면 Google Play로 이동해요",
      openAndroidSubNoCode: "앱이 없으면 Google Play로 이동해요",
      escapeIos: "Safari로 열기", escapeAndroid: "다른 브라우저로 열기", escapeChrome: "브라우저에서 열기",
      escapeSub: "Safari에서는 앱이 열리거나 설치 버튼이 보여요",
      inApp: "메신저 안에서는 앱이 바로 열리지 않을 수 있어요",
      helpIos: "열리지 않으면 화면의 ⋯ 또는 공유 버튼을 눌러 Safari로 여는 항목을 골라 주세요",
      helpAndroid: "열리지 않으면 화면의 ⋮ 메뉴에서 브라우저로 여는 항목을 골라 주세요",
      storesTitle: "스토어에서 직접 받기",
      ios: "App Store에서 다운로드 하기", android: "Google Play에서 다운로드",
      desktop: "휴대폰에서 이 링크를 열어 주세요",
      step1: "앱을 설치하고 로그인해요",
      step2: "첫 화면에서 \"초대 코드로 참여\"를 누르고 코드를 붙여 넣어요",
      step2Android: "설치 후 이 페이지로 돌아와 \"트립캡슐에서 참여하기\"를 다시 눌러요",
      stepPasteAlt: "안 되면 첫 화면의 \"초대 코드로 참여\"에서 코드를 붙여 넣어요",
      step2Ios: "첫 화면의 \"초대 코드로 참여\"에서 코드 칸을 길게 눌러 붙여 넣어요",
      step3: "받은 초대 링크를 메신저에서 다시 눌러도 참여 화면이 열려요",
      stepNoCode: "첫 화면에서 \"초대 코드로 참여\"를 누르고 받은 코드를 넣어요",
      noCode: "초대 코드를 찾지 못했어요. 초대한 사람에게 링크를 다시 받아 주세요.",
      home: "트립캡슐 홈", privacy: "개인정보처리방침", docTitle: "여행에 초대받았어요"
    },
    en: {
      app: "TripCapsule", title: "You're invited to a trip", intro: "A shared album for your group's trip photos and expenses",
      codeLabel: "Invite code", copy: "Copy", copied: "Copied",
      copyFailed: "Couldn't copy. Press and hold the code to copy it.",
      install: "Get the app and join", installSub: "We'll copy your invite code, then open the store",
      installSubNoCode: "Opens the store",
      openAndroid: "Join in TripCapsule", openAndroidSub: "Copies your invite code. Opens Google Play if you don't have the app",
      openAndroidSubNoCode: "Opens Google Play if you don't have the app",
      escapeIos: "Open in Safari", escapeAndroid: "Open in another browser", escapeChrome: "Open in browser",
      escapeSub: "Safari will open the app or show you how to get it",
      inApp: "The app may not open from inside a chat app",
      helpIos: "If it doesn't open, tap ⋯ or the share button and choose the option to open in Safari",
      helpAndroid: "If it doesn't open, tap ⋮ and choose the option to open in a browser",
      storesTitle: "Get it from the store",
      ios: "Download on the App Store", android: "Get it on Google Play",
      desktop: "Open this link on your phone",
      step1: "Install the app and sign in",
      step2: "On the first screen, tap \"Join with an invite code\" and paste the code",
      step2Android: "After installing, come back to this page and tap \"Join in TripCapsule\" again",
      stepPasteAlt: "If that doesn't work, tap \"Join with an invite code\" on the first screen and paste the code",
      step2Ios: "On the first screen, tap \"Join with an invite code\", then press and hold the code box to paste",
      step3: "You can also tap the invite link in your chat again to open the join screen",
      stepNoCode: "On the first screen, tap \"Join with an invite code\" and enter the code you got",
      noCode: "We couldn't find an invite code. Ask the person who invited you to send the link again.",
      home: "TripCapsule home", privacy: "Privacy Policy", docTitle: "You're invited to a trip"
    },
    ja: {
      app: "TripCapsule", title: "旅行に招待されました", intro: "みんなの写真と費用をひとつにまとめる旅のアルバムです",
      codeLabel: "招待コード", copy: "コピー", copied: "コピーしました",
      copyFailed: "コピーできませんでした。コードを長押ししてコピーしてください。",
      install: "アプリを入れて参加する", installSub: "招待コードをコピーしてからストアを開きます",
      installSubNoCode: "ストアを開きます",
      openAndroid: "TripCapsuleで参加する", openAndroidSub: "招待コードをコピーします。アプリがない場合はGoogle Playが開きます",
      openAndroidSubNoCode: "アプリがない場合はGoogle Playが開きます",
      escapeIos: "Safariで開く", escapeAndroid: "別のブラウザで開く", escapeChrome: "ブラウザで開く",
      escapeSub: "Safariでアプリが開くか、インストール方法が表示されます",
      inApp: "トークアプリの中ではアプリが開かないことがあります",
      helpIos: "開かない場合は、画面の ⋯ か共有ボタンから、Safariで開く項目を選んでください",
      helpAndroid: "開かない場合は、画面の ⋮ メニューから、ブラウザで開く項目を選んでください",
      storesTitle: "ストアから直接入手",
      ios: "App Storeからダウンロード", android: "Google Playで手に入れよう",
      desktop: "スマートフォンでこのリンクを開いてください",
      step1: "アプリをインストールしてログインします",
      step2: "最初の画面で「招待コードで参加」をタップして、コードを貼り付けます",
      step2Android: "インストール後、このページに戻って「TripCapsuleで参加する」をもう一度タップします",
      stepPasteAlt: "うまくいかない場合は、最初の画面の「招待コードで参加」でコードを貼り付けます",
      step2Ios: "最初の画面の「招待コードで参加」でコード欄を長押しして貼り付けます",
      step3: "トークの招待リンクをもう一度タップしても参加画面が開きます",
      stepNoCode: "最初の画面で「招待コードで参加」をタップして、受け取ったコードを入力します",
      noCode: "招待コードが見つかりません。招待してくれた人にリンクをもう一度送ってもらってください。",
      home: "TripCapsuleホーム", privacy: "プライバシーポリシー", docTitle: "旅行に招待されました"
    },
    zh: {
      app: "TripCapsule", title: "你受邀加入一趟旅行", intro: "把同行旅伴的照片和花費收在同一本旅行相簿",
      codeLabel: "邀請碼", copy: "複製", copied: "已複製",
      copyFailed: "無法複製，請長按邀請碼複製。",
      install: "下載 App 並加入", installSub: "會先複製邀請碼，再前往下載頁面",
      installSubNoCode: "前往下載頁面",
      openAndroid: "用 TripCapsule 加入", openAndroidSub: "會先複製邀請碼；沒有 App 時會前往 Google Play",
      openAndroidSubNoCode: "沒有 App 時會前往 Google Play",
      escapeIos: "用 Safari 開啟", escapeAndroid: "用其他瀏覽器開啟", escapeChrome: "用瀏覽器開啟",
      escapeSub: "在 Safari 中會開啟 App，或顯示下載方式",
      inApp: "在聊天 App 裡可能無法直接開啟 App",
      helpIos: "如果打不開，請點畫面上的 ⋯ 或分享按鈕，選擇用 Safari 開啟的選項",
      helpAndroid: "如果打不開，請點畫面上的 ⋮ 選單，選擇用瀏覽器開啟的選項",
      storesTitle: "從商店下載",
      ios: "App Store 下載", android: "Google Play 立即下載",
      desktop: "請用手機開啟這個連結",
      step1: "安裝 App 並登入",
      step2: "在首頁點「用邀請碼加入」，貼上邀請碼",
      step2Android: "安裝後回到這個頁面，再點一次「用 TripCapsule 加入」",
      stepPasteAlt: "如果不行，請在首頁點「用邀請碼加入」，貼上邀請碼",
      step2Ios: "在首頁點「用邀請碼加入」，長按邀請碼欄位貼上",
      step3: "也可以在聊天室再點一次邀請連結，直接開啟加入畫面",
      stepNoCode: "在首頁點「用邀請碼加入」，輸入收到的邀請碼",
      noCode: "找不到邀請碼，請邀請你的人再傳一次連結。",
      home: "TripCapsule 首頁", privacy: "隱私權政策", docTitle: "你受邀加入一趟旅行"
    },
    es: {
      app: "TripCapsule", title: "Te invitaron a un viaje", intro: "Un álbum compartido para las fotos y los gastos del grupo",
      codeLabel: "Código de invitación", copy: "Copiar", copied: "Copiado",
      copyFailed: "No se pudo copiar. Mantén presionado el código para copiarlo.",
      install: "Descarga la app y únete", installSub: "Copiaremos tu código y luego abriremos la tienda",
      installSubNoCode: "Abriremos la tienda",
      openAndroid: "Únete en TripCapsule", openAndroidSub: "Copiaremos tu código. Si no tienes la app, se abrirá Google Play",
      openAndroidSubNoCode: "Si no tienes la app, se abrirá Google Play",
      escapeIos: "Abrir en Safari", escapeAndroid: "Abrir en otro navegador", escapeChrome: "Abrir en el navegador",
      escapeSub: "En Safari se abrirá la app o verás cómo descargarla",
      inApp: "Es posible que la app no se abra desde el chat",
      helpIos: "Si no se abre, toca ⋯ o el botón de compartir y elige la opción para abrir en Safari",
      helpAndroid: "Si no se abre, toca ⋮ y elige la opción para abrir en el navegador",
      storesTitle: "Descárgala desde la tienda",
      ios: "Descárgalo en el App Store", android: "Disponible en Google Play",
      desktop: "Abre este enlace en tu celular",
      step1: "Instala la app e inicia sesión",
      step2: "En la primera pantalla, toca \"Unirme con un código de invitación\" y pega el código",
      step2Android: "Después de instalarla, vuelve a esta página y toca \"Únete en TripCapsule\" otra vez",
      stepPasteAlt: "Si no funciona, toca \"Unirme con un código de invitación\" en la primera pantalla y pega el código",
      step2Ios: "Toca \"Unirme con un código de invitación\" en la primera pantalla y mantén presionado el campo del código para pegarlo",
      step3: "También puedes volver a tocar el enlace en el chat para abrir la pantalla de unirte",
      stepNoCode: "En la primera pantalla, toca \"Unirme con un código de invitación\" e ingresa el código que recibiste",
      noCode: "No encontramos el código de invitación. Pídele a quien te invitó que te envíe el enlace otra vez.",
      home: "Inicio de TripCapsule", privacy: "Política de privacidad", docTitle: "Te invitaron a un viaje"
    }
  };

  var lang = L.pickLang();
  var t = TEXT[lang];
  document.documentElement.lang = L.HTML_LANG[lang];
  document.title = t.docTitle;
  L.applyText(t);

  // 서버 초대 코드 문자 집합 (I · O · 0 · 1 제외) 8자. 하이픈 · 공백은 지우고 대문자로 본다 (05 §1.3).
  var raw = L.params.get("code") || "";
  var cleaned = raw.toUpperCase().replace(/[\s-]/g, "");
  var code = /^[A-HJ-NP-Z2-9]{8}$/.test(cleaned) ? cleaned : "";

  var $ = function (id) { return document.getElementById(id); };
  var PLAY = L.playUrl("invite");
  // Android 필터(pathPrefix=/join)로 앱을 연다. 언어 경로를 받지 못하는 옛 앱 빌드도 받도록 /join/ 으로 보낸다.
  // 패키지를 명시한 intent 는 도메인 검증과 무관하게 열리고, 앱이 없으면 Chrome 이 fallback 으로 Play 를 연다.
  var INTENT = "intent://tripcapsule.github.io/join/" + (code ? "?code=" + code : "")
    + "#Intent;scheme=https;package=" + L.PKG
    + ";S.browser_fallback_url=" + encodeURIComponent(PLAY) + ";end";

  // 코드 상자
  if (code) {
    $("code").textContent = code.slice(0, 4) + "-" + code.slice(4);
    $("codebox").hidden = false;
  } else {
    $("missing").textContent = t.noCode;
    $("missing").hidden = false;
    $("codebox").hidden = true;
  }

  var copyBtn = $("copy");
  var copyTimer = 0;
  copyBtn.addEventListener("click", function () {
    L.copyText(code, function (ok) {
      $("status").textContent = ok ? t.copied : t.copyFailed;
      $("copy-error").hidden = ok;
      if (ok) {
        copyBtn.textContent = t.copied;
        clearTimeout(copyTimer);
        copyTimer = setTimeout(function () { copyBtn.textContent = t.copy; }, 2000);
      }
    });
  });

  // 누르면 코드를 동기로 복사한 뒤 같은 탭 처리 안에서 이동한다.
  function go(el, href) {
    el.href = href;
    el.addEventListener("click", function (e) {
      e.preventDefault();
      if (code) L.copySync(code);
      location.href = href;
    });
  }

  // 환경별 구성 (05 §1.4). primary: [문구 키, 부제 키, 주소], alt: [문구 키, 주소], help: 안내 문구 키
  var os = L.os, inapp = L.inapp;
  var cfg = { primary: null, alt: null, help: null, notice: false, badges: [] };
  if (os === "android") {
    cfg.primary = ["openAndroid", code ? "openAndroidSub" : "openAndroidSubNoCode", INTENT];
    cfg.badges = ["gp"];
    if (inapp === "kakao") { cfg.notice = true; cfg.alt = ["escapeAndroid", L.kakaoExternalUrl()]; }
    else if (inapp === "line") { cfg.notice = true; cfg.alt = ["escapeChrome", L.lineExternalUrl()]; }
    else if (inapp === "other") { cfg.notice = true; cfg.help = "helpAndroid"; }
  } else if (os === "ios") {
    cfg.badges = ["as"];
    if (inapp === "kakao") {
      cfg.notice = true;
      cfg.primary = ["escapeIos", "escapeSub", L.kakaoExternalUrl()];
      cfg.help = "helpIos";
    } else if (inapp === "line") {
      cfg.notice = true;
      cfg.primary = ["escapeIos", "escapeSub", L.lineExternalUrl()];
    } else {
      cfg.primary = ["install", code ? "installSub" : "installSubNoCode", L.APP_STORE];
      if (inapp === "other") { cfg.notice = true; cfg.help = "helpIos"; }
    }
  } else {
    cfg.badges = ["as", "gp"];
  }

  $("notice").hidden = !cfg.notice;
  if (cfg.help) { $("help").textContent = t[cfg.help]; $("help").hidden = false; }

  var primary = $("primary");
  if (cfg.primary) {
    primary.textContent = t[cfg.primary[0]];
    $("primary-sub").textContent = t[cfg.primary[1]];
    primary.setAttribute("data-action", cfg.primary[0]);
    var isEscape = cfg.primary[0] === "escapeIos";
    if (isEscape) {
      // 외부 브라우저 전환에는 코드 복사가 필요 없다 (새 창에서 같은 페이지가 열린다).
      primary.href = cfg.primary[2];
    } else {
      go(primary, cfg.primary[2]);
    }
    primary.hidden = false;
    $("primary-sub").hidden = false;
  } else {
    $("desktop").textContent = t.desktop;
    $("desktop").hidden = false;
  }

  if (cfg.alt) {
    var alt = $("alt-link");
    alt.textContent = t[cfg.alt[0]];
    alt.href = cfg.alt[1];
    alt.setAttribute("data-action", cfg.alt[0]);
    $("alt").hidden = false;
  }

  // 공식 배지 (보조). 누르면 코드를 복사한 뒤 스토어로 간다.
  var badges = $("badges");
  cfg.badges.forEach(function (k) {
    var href = k === "as" ? L.APP_STORE : PLAY;
    var a = L.badgeLink(k, lang, href, k === "as" ? t.ios : t.android, false);
    go(a, href);
    badges.appendChild(a);
  });

  // 안내 단계
  var steps = code
    ? (os === "android" ? ["step1", "step2Android", "stepPasteAlt"] : os === "ios" ? ["step1", "step2Ios", "step3"] : ["step1", "step2", "step3"])
    : ["step1", "stepNoCode"];
  var ol = $("steps");
  steps.forEach(function (k) {
    var li = document.createElement("li");
    li.textContent = t[k];
    ol.appendChild(li);
  });

  $("home").href = L.ROOT;
  $("privacy").href = L.ROOT + "privacy/" + lang + ".html";
  L.langNav($("langs"), lang);
  L.showUa($("ua"));
})();
