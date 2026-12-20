/*
  앱 소개 페이지(여행 이야기 공유 링크 · 사이트 첫 화면 버튼의 도착지) 스크립트.
  언어: ?lang= → 브라우저 언어 → 영어. 주 행동은 기기에 맞는 공식 배지 1개다 (06 §6.1).
  iOS → App Store, Android → Google Play(referrer utm_source=story), 데스크톱 · 기타 → 둘 다.
  클립보드 복사 없음, Android 도 intent 를 쓰지 않는다 (/app/ 은 앱 링크 대상이 아니다, 05 §4).
  문구 원본: 제목은 앱 tagline, 부제는 homeEmptyTitle, 기능은 첫 화면(build_home.py) 기능 블록을 줄인 것이다
  (2026-12-20 개편, 6개 언어 ko · en · ja · zh · es · vi). vi 배지 alt 는 영어 배지 이미지 글자와 같게 둔다.
*/
(function () {
  "use strict";
  var L = window.Landing;
  if (L.lineSwitchOnce()) return;

  var TEXT = {
    ko: {
      app: "트립캡슐", title: "여행을 캡슐에 담다", intro: "일행과 함께 채우는 여행 앨범이에요",
      f1: "일행 사진이 날짜 · 장소별로 한 앨범에", f2: "끝나면 캡슐에 담고, 해마다 그 주에 다시", f3: "정산까지 한 번에",
      more: "트립캡슐 더 알아보기",
      get: "앱 받기", ios: "App Store에서 다운로드 하기", android: "Google Play에서 다운로드",
      escapeIos: "Safari로 열기", escapeAndroid: "다른 브라우저로 열기", escapeChrome: "브라우저에서 열기",
      inApp: "메신저 안에서는 스토어가 바로 열리지 않을 수 있어요",
      helpIos: "열리지 않으면 화면의 ⋯ 또는 공유 버튼을 눌러 Safari로 여는 항목을 골라 주세요",
      home: "트립캡슐 홈", privacy: "개인정보처리방침", docTitle: "트립캡슐"
    },
    en: {
      app: "TripCapsule", title: "Your trips, kept in a capsule", intro: "A trip album you fill together",
      f1: "Everyone's photos in one album, by day and place", f2: "Sealed in a capsule, reopened every year", f3: "Settle up in one go",
      more: "Learn more about TripCapsule",
      get: "Get the app", ios: "Download on the App Store", android: "Get it on Google Play",
      escapeIos: "Open in Safari", escapeAndroid: "Open in another browser", escapeChrome: "Open in browser",
      inApp: "The store may not open from inside a chat app",
      helpIos: "If it doesn't open, tap ⋯ or the share button and choose the option to open in Safari",
      home: "TripCapsule home", privacy: "Privacy Policy", docTitle: "TripCapsule"
    },
    ja: {
      app: "TripCapsule", title: "旅をカプセルにしまおう", intro: "みんなで作る旅のアルバムです",
      f1: "みんなの写真を日付・場所ごとにひとつのアルバムに", f2: "旅が終わったらカプセルに、毎年その週にまた開く", f3: "精算までまとめて",
      more: "TripCapsuleについてもっと見る",
      get: "アプリを入手", ios: "App Storeからダウンロード", android: "Google Playで手に入れよう",
      escapeIos: "Safariで開く", escapeAndroid: "別のブラウザで開く", escapeChrome: "ブラウザで開く",
      inApp: "メッセージアプリの中ではストアが開かないことがあります",
      helpIos: "開かない場合は、画面の ⋯ か共有ボタンから、Safariで開く項目を選んでください",
      home: "TripCapsuleホーム", privacy: "プライバシーポリシー", docTitle: "TripCapsule"
    },
    zh: {
      app: "TripCapsule", title: "把旅行收進膠囊", intro: "和旅伴一起完成的旅行相簿",
      f1: "旅伴的照片依日期和地點收進同一本相簿", f2: "結束後收進膠囊，每年那一週再次開啟", f3: "分帳也一次搞定",
      more: "進一步了解 TripCapsule",
      get: "下載 App", ios: "App Store 下載", android: "Google Play 立即下載",
      escapeIos: "用 Safari 開啟", escapeAndroid: "用其他瀏覽器開啟", escapeChrome: "用瀏覽器開啟",
      inApp: "在聊天 App 裡可能無法直接開啟商店",
      helpIos: "如果打不開，請點畫面上的 ⋯ 或分享按鈕，選擇用 Safari 開啟的選項",
      home: "TripCapsule 首頁", privacy: "隱私權政策", docTitle: "TripCapsule"
    },
    es: {
      app: "TripCapsule", title: "Tus viajes, guardados en una cápsula", intro: "El álbum del viaje, entre todos",
      f1: "Las fotos de todos, por día y lugar", f2: "Se guarda en una cápsula y se reabre cada año", f3: "Las cuentas, en un solo paso",
      more: "Conoce más sobre TripCapsule",
      get: "Descarga la app", ios: "Descárgalo en el App Store", android: "Disponible en Google Play",
      escapeIos: "Abrir en Safari", escapeAndroid: "Abrir en otro navegador", escapeChrome: "Abrir en el navegador",
      inApp: "Es posible que la tienda no se abra desde el chat",
      helpIos: "Si no se abre, toca ⋯ o el botón de compartir y elige la opción para abrir en Safari",
      home: "Inicio de TripCapsule", privacy: "Política de privacidad", docTitle: "TripCapsule"
    },
    vi: {
      app: "TripCapsule", title: "Cất giữ chuyến đi trong hộp thời gian", intro: "Album chuyến đi cả nhóm cùng góp",
      f1: "Ảnh của cả nhóm, sắp theo ngày và địa điểm", f2: "Cất vào hộp thời gian, mỗi năm lại mở ra", f3: "Chia tiền xong trong một bước",
      more: "Tìm hiểu thêm về TripCapsule",
      get: "Tải ứng dụng", ios: "Download on the App Store", android: "Get it on Google Play",
      escapeIos: "Mở bằng Safari", escapeAndroid: "Mở bằng trình duyệt khác", escapeChrome: "Mở trong trình duyệt",
      inApp: "Cửa hàng có thể không mở được từ ứng dụng trò chuyện",
      helpIos: "Nếu không mở được, hãy nhấn ⋯ hoặc nút chia sẻ và chọn mở bằng Safari",
      home: "Trang chủ TripCapsule", privacy: "Chính sách quyền riêng tư", docTitle: "TripCapsule"
    }
  };

  var lang = L.pickLang();
  var t = TEXT[lang];
  document.documentElement.lang = L.HTML_LANG[lang];
  document.title = t.docTitle;
  L.applyText(t);

  var $ = function (id) { return document.getElementById(id); };
  var os = L.os, inapp = L.inapp;
  var PLAY = L.playUrl("story");

  var kinds = os === "ios" ? ["as"] : os === "android" ? ["gp"] : ["as", "gp"];
  var badges = $("badges");
  kinds.forEach(function (k) {
    badges.appendChild(L.badgeLink(k, lang, k === "as" ? L.APP_STORE : PLAY, k === "as" ? t.ios : t.android, true));
  });

  // 인앱 보조: 카카오톡 iOS 는 외부 전환 링크(비공식 스킴), LINE 은 자동 전환이 듣지 않았을 때의 버튼.
  var alt = null;
  if (inapp === "kakao") alt = [os === "ios" ? "escapeIos" : "escapeAndroid", L.kakaoExternalUrl()];
  else if (inapp === "line") alt = [os === "ios" ? "escapeIos" : "escapeChrome", L.lineExternalUrl()];
  if (alt) {
    $("notice").hidden = false;
    $("alt-link").textContent = t[alt[0]];
    $("alt-link").href = alt[1];
    $("alt-link").setAttribute("data-action", alt[0]);
    $("alt").hidden = false;
    if (inapp === "kakao" && os === "ios") { $("help").textContent = t.helpIos; $("help").hidden = false; }
  }

  $("home").href = L.ROOT + lang + "/";
  $("more").href = L.ROOT + lang + "/";
  $("privacy").href = L.ROOT + "privacy/" + lang + ".html";
  L.langNav($("langs"), lang);
  L.showUa($("ua"));
})();
