/*
  앱 소개 페이지(여행 이야기 공유 링크 · 사이트 첫 화면 버튼의 도착지) 스크립트.
  언어: ?lang= → 브라우저 언어 → 영어. 주 행동은 기기에 맞는 공식 배지 1개다 (06 §6.1).
  iOS → App Store, Android → Google Play(referrer utm_source=story), 데스크톱 · 기타 → 둘 다.
  클립보드 복사 없음, Android 도 intent 를 쓰지 않는다 (/app/ 은 앱 링크 대상이 아니다, 05 §4).
  문구 원본: 제목 · 기능은 스토어 스크린샷 문구, 부제는 App Store 부제
  (docs/2026-11-29_초안_스토어등록.md §1 · §5, ja · zh · es 는 각 언어 문서).
*/
(function () {
  "use strict";
  var L = window.Landing;
  if (L.lineSwitchOnce()) return;

  var TEXT = {
    ko: {
      app: "트립캡슐", title: "여행이 끝나면, 한 편의 이야기로", intro: "일행과 사진 · 경비를 한곳에 모으는 여행 앨범이에요",
      f1: "비슷한 사진은 한 장만, 골라서 함께", f2: "일행 사진이 날짜 · 장소별로 저절로", f3: "정산까지 한 번에",
      get: "앱 받기", ios: "App Store에서 다운로드 하기", android: "Google Play에서 다운로드",
      escapeIos: "Safari로 열기", escapeAndroid: "다른 브라우저로 열기", escapeChrome: "브라우저에서 열기",
      inApp: "메신저 안에서는 스토어가 바로 열리지 않을 수 있어요",
      helpIos: "열리지 않으면 화면의 ⋯ 또는 공유 버튼을 눌러 Safari로 여는 항목을 골라 주세요",
      home: "트립캡슐 홈", privacy: "개인정보처리방침", docTitle: "트립캡슐"
    },
    en: {
      app: "TripCapsule", title: "Your trip, as one story", intro: "A shared album for your group's trip photos and expenses",
      f1: "Pick the best, share together", f2: "Sorted by day and place", f3: "Settle up in one go",
      get: "Get the app", ios: "Download on the App Store", android: "Get it on Google Play",
      escapeIos: "Open in Safari", escapeAndroid: "Open in another browser", escapeChrome: "Open in browser",
      inApp: "The store may not open from inside a chat app",
      helpIos: "If it doesn't open, tap ⋯ or the share button and choose the option to open in Safari",
      home: "TripCapsule home", privacy: "Privacy Policy", docTitle: "TripCapsule"
    },
    ja: {
      app: "TripCapsule", title: "旅が終わったら、ひとつのストーリーに", intro: "みんなの写真と費用をひとつにまとめる旅のアルバムです",
      f1: "似た写真は1枚だけ、選んでみんなで", f2: "仲間の写真が日付・場所ごとに自動で", f3: "精算までまとめて",
      get: "アプリを入手", ios: "App Storeからダウンロード", android: "Google Playで手に入れよう",
      escapeIos: "Safariで開く", escapeAndroid: "別のブラウザで開く", escapeChrome: "ブラウザで開く",
      inApp: "トークアプリの中ではストアが開かないことがあります",
      helpIos: "開かない場合は、画面の ⋯ か共有ボタンから、Safariで開く項目を選んでください",
      home: "TripCapsuleホーム", privacy: "プライバシーポリシー", docTitle: "TripCapsule"
    },
    zh: {
      app: "TripCapsule", title: "旅行結束後，串成一篇故事", intro: "把同行旅伴的照片和花費收在同一本旅行相簿",
      f1: "相似照片只留一張，挑好再一起看", f2: "旅伴的照片，依日期和地點自動整理", f3: "分帳也一次搞定",
      get: "下載 App", ios: "App Store 下載", android: "Google Play 立即下載",
      escapeIos: "用 Safari 開啟", escapeAndroid: "用其他瀏覽器開啟", escapeChrome: "用瀏覽器開啟",
      inApp: "在聊天 App 裡可能無法直接開啟商店",
      helpIos: "如果打不開，請點畫面上的 ⋯ 或分享按鈕，選擇用 Safari 開啟的選項",
      home: "TripCapsule 首頁", privacy: "隱私權政策", docTitle: "TripCapsule"
    },
    es: {
      app: "TripCapsule", title: "Cuando el viaje termine, todo en una historia", intro: "Un álbum compartido para las fotos y los gastos del grupo",
      f1: "Solo la mejor de cada grupo de fotos parecidas, elegida entre todos", f2: "Las fotos del grupo, por día y lugar", f3: "Y también las cuentas, en un solo paso",
      get: "Descarga la app", ios: "Descárgalo en el App Store", android: "Disponible en Google Play",
      escapeIos: "Abrir en Safari", escapeAndroid: "Abrir en otro navegador", escapeChrome: "Abrir en el navegador",
      inApp: "Es posible que la tienda no se abra desde el chat",
      helpIos: "Si no se abre, toca ⋯ o el botón de compartir y elige la opción para abrir en Safari",
      home: "Inicio de TripCapsule", privacy: "Política de privacidad", docTitle: "TripCapsule"
    },
    vi: {
      app: "TripCapsule", title: "Chuyến đi kết thúc, tất cả thành một câu chuyện", intro: "Album chung cho ảnh và chi phí của cả nhóm",
      f1: "Mỗi nhóm ảnh giống nhau chỉ giữ tấm đẹp nhất, cả nhóm cùng chọn", f2: "Ảnh của cả nhóm, sắp theo ngày và địa điểm", f3: "Chia tiền cũng xong trong một bước",
      get: "Tải ứng dụng", ios: "Tải về trên App Store", android: "Tải về trên Google Play",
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

  $("home").href = L.ROOT;
  $("privacy").href = L.ROOT + "privacy/" + lang + ".html";
  L.langNav($("langs"), lang);
  L.showUa($("ua"));
})();
