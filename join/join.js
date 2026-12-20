/*
  초대 페이지 본문 스크립트. join/index.html(영어 미리보기) · join/{ko,en,ja,zh,es,vi}/index.html 이 함께 쓴다.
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
      app: "트립캡슐", title: "여행에 초대받았어요", intro: "일행과 사진 · 경비를 한곳에 모으는 여행 앨범",
      codeLabel: "초대 코드", copy: "복사", copied: "복사했어요",
      copyFailed: "복사하지 못했어요. 코드를 길게 눌러 복사해 주세요.",
      install: "앱 설치하고 참여하기", installSub: "코드가 복사되고 App Store로 이동해요",
      installSubNoCode: "App Store로 이동해요",
      openAndroid: "트립캡슐에서 참여하기", openAndroidSub: "코드가 복사되고 앱이 열려요 (앱이 없으면 Google Play로 이동)",
      openAndroidSubNoCode: "앱이 열려요 (앱이 없으면 Google Play로 이동)",
      escapeIos: "트립캡슐에서 참여하기", escapeAndroid: "다른 브라우저로 열기", escapeChrome: "브라우저에서 열기",
      helpIos: "안 열리면\u00a0⋯ 메뉴에서 Safari로 열어 주세요",
      helpAndroid: "안 열리면 ⋮ 메뉴에서 브라우저로 열어 주세요",
      ios: "App Store에서 다운로드 하기", android: "Google Play에서 다운로드",
      desktop: "휴대폰에서 이 링크를 열어 주세요",
      step1: "앱 설치 후 로그인",
      step2: "\"초대 코드로 참여\"에 코드 붙여넣기",
      stepNoCode: "\"초대 코드로 참여\"에 받은 코드 입력",
      noCode: "초대 코드를 찾지 못했어요. 초대한 사람에게 링크를 다시 받아 주세요.",
      home: "트립캡슐 홈", privacy: "개인정보처리방침", docTitle: "여행에 초대받았어요"
    },
    en: {
      app: "TripCapsule", title: "You're invited to a trip", intro: "A shared album for your group's trip photos and expenses",
      codeLabel: "Invite code", copy: "Copy", copied: "Copied",
      copyFailed: "Couldn't copy. Press and hold the code to copy it.",
      install: "Get the app and join", installSub: "Copies the code and opens the App Store",
      installSubNoCode: "Opens the App Store",
      openAndroid: "Join on TripCapsule", openAndroidSub: "Copies the code and opens the app (or Google Play if it isn't installed)",
      openAndroidSubNoCode: "Opens the app (or Google Play if it isn't installed)",
      escapeIos: "Join on TripCapsule", escapeAndroid: "Open in another browser", escapeChrome: "Open in browser",
      helpIos: "Not opening? Open it in Safari from the\u00a0⋯ menu",
      helpAndroid: "Not opening? Open it in your browser from the ⋮ menu",
      ios: "Download on the App Store", android: "Get it on Google Play",
      desktop: "Open this link on your phone",
      step1: "Install the app and sign in",
      step2: "Paste the code in \"Join with an invite code\"",
      stepNoCode: "Enter the code in \"Join with an invite code\"",
      noCode: "We couldn't find an invite code. Ask the person who invited you to send the link again.",
      home: "TripCapsule home", privacy: "Privacy Policy", docTitle: "You're invited to a trip"
    },
    ja: {
      app: "TripCapsule", title: "旅行に招待されました", intro: "みんなの写真と費用をひとつにまとめる旅のアルバム",
      codeLabel: "招待コード", copy: "コピー", copied: "コピーしました",
      copyFailed: "コピーできませんでした。コードを長押ししてコピーしてください。",
      install: "アプリを入れて参加する", installSub: "コードをコピーしてApp Storeを開きます",
      installSubNoCode: "App Storeを開きます",
      openAndroid: "TripCapsuleで参加する", openAndroidSub: "コードをコピーしてアプリを開きます（アプリがない場合はGoogle Playへ）",
      openAndroidSubNoCode: "アプリを開きます（アプリがない場合はGoogle Playへ）",
      escapeIos: "TripCapsuleで参加する", escapeAndroid: "別のブラウザで開く", escapeChrome: "ブラウザで開く",
      helpIos: "開かない場合は\u00a0⋯ メニューからSafariで開いてください",
      helpAndroid: "開かない場合は ⋮ メニューからブラウザで開いてください",
      ios: "App Storeからダウンロード", android: "Google Playで手に入れよう",
      desktop: "スマートフォンでこのリンクを開いてください",
      step1: "アプリをインストールしてログイン",
      step2: "「招待コードで参加」にコードを貼り付け",
      stepNoCode: "「招待コードで参加」に受け取ったコードを入力",
      noCode: "招待コードが見つかりません。招待してくれた人にリンクをもう一度送ってもらってください。",
      home: "TripCapsuleホーム", privacy: "プライバシーポリシー", docTitle: "旅行に招待されました"
    },
    zh: {
      app: "TripCapsule", title: "你受邀加入一趟旅行", intro: "把同行旅伴的照片和花費收在同一本旅行相簿",
      codeLabel: "邀請碼", copy: "複製", copied: "已複製",
      copyFailed: "無法複製，請長按邀請碼複製。",
      install: "下載 App 並加入", installSub: "會複製邀請碼並前往 App Store",
      installSubNoCode: "前往 App Store",
      openAndroid: "用 TripCapsule 加入", openAndroidSub: "會複製邀請碼並開啟 App（尚未安裝則前往 Google Play）",
      openAndroidSubNoCode: "開啟 App（尚未安裝則前往 Google Play）",
      escapeIos: "用 TripCapsule 加入", escapeAndroid: "用其他瀏覽器開啟", escapeChrome: "用瀏覽器開啟",
      helpIos: "打不開時，請從\u00a0⋯ 選單改用 Safari 開啟",
      helpAndroid: "打不開時，請從 ⋮ 選單改用瀏覽器開啟",
      ios: "App Store 下載", android: "Google Play 立即下載",
      desktop: "請用手機開啟這個連結",
      step1: "安裝 App 並登入",
      step2: "在「用邀請碼加入」貼上邀請碼",
      stepNoCode: "在「用邀請碼加入」輸入收到的邀請碼",
      noCode: "找不到邀請碼，請邀請你的人再傳一次連結。",
      home: "TripCapsule 首頁", privacy: "隱私權政策", docTitle: "你受邀加入一趟旅行"
    },
    es: {
      app: "TripCapsule", title: "Te invitaron a un viaje", intro: "Un álbum compartido para las fotos y los gastos del grupo",
      codeLabel: "Código de invitación", copy: "Copiar", copied: "Copiado",
      copyFailed: "No se pudo copiar. Mantén presionado el código para copiarlo.",
      install: "Descarga la app y únete", installSub: "Copia el código y abre la App Store",
      installSubNoCode: "Abre la App Store",
      openAndroid: "Únete en TripCapsule", openAndroidSub: "Copia el código y abre la app (o Google Play si no la tienes)",
      openAndroidSubNoCode: "Abre la app (o Google Play si no la tienes)",
      escapeIos: "Únete en TripCapsule", escapeAndroid: "Abrir en otro navegador", escapeChrome: "Abrir en el navegador",
      helpIos: "¿No se abre? Ábrelo en Safari desde el menú\u00a0⋯",
      helpAndroid: "¿No se abre? Ábrelo en el navegador desde el menú ⋮",
      ios: "Descárgalo en el App Store", android: "Disponible en Google Play",
      desktop: "Abre este enlace en tu celular",
      step1: "Instala la app e inicia sesión",
      step2: "Pega el código en \"Unirme con un código de invitación\"",
      stepNoCode: "Escribe el código en \"Unirme con un código de invitación\"",
      noCode: "No encontramos el código de invitación. Pídele a quien te invitó que te envíe el enlace otra vez.",
      home: "Inicio de TripCapsule", privacy: "Política de privacidad", docTitle: "Te invitaron a un viaje"
    },
    vi: {
      app: "TripCapsule", title: "Bạn được mời tham gia một chuyến đi", intro: "Album chung cho ảnh và chi phí chuyến đi của cả nhóm",
      codeLabel: "Mã mời", copy: "Sao chép", copied: "Đã sao chép",
      copyFailed: "Không sao chép được. Hãy nhấn giữ mã để sao chép.",
      install: "Tải ứng dụng và tham gia", installSub: "Sao chép mã và mở App Store",
      installSubNoCode: "Mở App Store",
      openAndroid: "Tham gia trên TripCapsule", openAndroidSub: "Sao chép mã và mở ứng dụng (hoặc Google Play nếu chưa cài)",
      openAndroidSubNoCode: "Mở ứng dụng (hoặc Google Play nếu chưa cài)",
      escapeIos: "Tham gia trên TripCapsule", escapeAndroid: "Mở bằng trình duyệt khác", escapeChrome: "Mở trong trình duyệt",
      helpIos: "Không mở được? Hãy mở bằng Safari từ menu\u00a0⋯",
      helpAndroid: "Không mở được? Hãy mở bằng trình duyệt từ menu ⋮",
      ios: "Download on the App Store", android: "Get it on Google Play",
      desktop: "Hãy mở liên kết này trên điện thoại",
      step1: "Cài ứng dụng và đăng nhập",
      step2: "Dán mã vào \"Tham gia bằng mã mời\"",
      stepNoCode: "Nhập mã nhận được vào \"Tham gia bằng mã mời\"",
      noCode: "Không tìm thấy mã mời. Hãy nhờ người mời gửi lại liên kết.",
      home: "Trang chủ TripCapsule", privacy: "Chính sách quyền riêng tư", docTitle: "Bạn được mời tham gia một chuyến đi"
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
  // 공식 배지는 주 버튼이 없는 데스크톱에서만 보인다 (휴대폰은 주 버튼이 스토어 · 앱으로 간다).
  var cfg = { primary: null, alt: null, help: null, badges: [] };
  if (os === "android") {
    cfg.primary = ["openAndroid", code ? "openAndroidSub" : "openAndroidSubNoCode", INTENT];
    if (inapp === "kakao") cfg.alt = ["escapeAndroid", L.kakaoExternalUrl()];
    else if (inapp === "line") cfg.alt = ["escapeChrome", L.lineExternalUrl()];
    else if (inapp === "other") cfg.help = "helpAndroid";
  } else if (os === "ios") {
    if (inapp === "kakao") {
      cfg.primary = ["escapeIos", null, L.kakaoExternalUrl()];
    } else if (inapp === "line") {
      cfg.primary = ["escapeIos", null, L.lineExternalUrl()];
    } else {
      cfg.primary = ["install", code ? "installSub" : "installSubNoCode", L.APP_STORE];
      if (inapp === "other") cfg.help = "helpIos";
    }
  } else {
    cfg.badges = ["as", "gp"];
  }

  // 단순화 2026-12-09: 메신저 공통 안내 상자를 없앴다. 주 버튼(외부 브라우저 열기)이 할 일을 말하므로,
  // 열기 버튼이 없는 그 밖의 인앱 브라우저에만 메뉴 안내 한 줄을 보인다.
  if (cfg.help) { $("help").textContent = t[cfg.help]; $("notice").hidden = false; }

  var primary = $("primary");
  if (cfg.primary) {
    primary.textContent = t[cfg.primary[0]];
    // iPhone 카카오톡 · LINE 은 설명 없이 버튼만 둔다 (사용자 결정 2026-12-09). 버튼은 Safari 로 넘기지만
    // 앱이 있으면 곧바로 앱이 열리므로 Android 와 같은 "트립캡슐에서 참여하기" 로 부른다.
    if (cfg.primary[1]) $("primary-sub").textContent = t[cfg.primary[1]];
    primary.setAttribute("data-action", cfg.primary[0]);
    var isEscape = cfg.primary[0] === "escapeIos";
    if (isEscape) {
      // 외부 브라우저 전환에는 코드 복사가 필요 없다 (새 창에서 같은 페이지가 열린다).
      primary.href = cfg.primary[2];
    } else {
      go(primary, cfg.primary[2]);
    }
    primary.hidden = false;
    $("primary-sub").hidden = !cfg.primary[1];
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

  // 상표 고지는 공식 배지가 보일 때만 둔다 (휴대폰 화면을 짧게).
  if (!cfg.badges.length) document.querySelector(".lp-tm").hidden = true;

  // 안내 단계
  var steps = code
    ? ["step1", "step2"]
    : ["step1", "stepNoCode"];
  var ol = $("steps");
  steps.forEach(function (k) {
    var li = document.createElement("li");
    li.textContent = t[k];
    ol.appendChild(li);
  });

  $("home").href = L.ROOT + lang + "/";
  $("privacy").href = L.ROOT + "privacy/" + lang + ".html";
  L.langNav($("langs"), lang);
  L.showUa($("ua"));
})();
