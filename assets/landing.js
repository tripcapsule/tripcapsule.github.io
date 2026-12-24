/*
  초대 페이지(join/) · 앱 소개 페이지(app/) 공통 스크립트. 외부 스크립트 · 추적 코드 없음.
  환경 판정 · 언어 판정 · 스토어 주소 · 공식 배지 · LINE 외부 브라우저 1회 전환 · 코드 복사를 둔다.
  동작 명세 원본: docs/2026-12-09_검토_초대공유/05_검토_딥링크.md §1.2 · §1.3 · §1.5 · §4.
  UA 정규식은 업계 관행 기준이며 실기기 UA 로 확정하지 않았다 (05 §5 T0, 주소 끝 #ua 로 확인).
*/
(function () {
  "use strict";

  var PKG = "com.existence.tripcapsule";
  var APP_STORE = "https://apps.apple.com/app/id6841861636";
  var PLAY = "https://play.google.com/store/apps/details?id=" + PKG;
  var LANGS = ["ko", "en", "ja", "zh", "es", "vi"];
  var LANG_NAMES = { ko: "한국어", en: "English", ja: "日本語", zh: "繁體中文", es: "Español", vi: "Tiếng Việt" };
  var LANG_LABEL = { ko: "언어", en: "Language", ja: "言語", zh: "語言", es: "Idioma", vi: "Ngôn ngữ" };
  var HTML_LANG = { ko: "ko", en: "en", ja: "ja", zh: "zh-Hant", es: "es", vi: "vi" };
  // 공식 배지 파일 (assets/badges). 직접 번역한 배지는 쓰지 않는다 (Apple 규정, 03 §3).
  var BADGE = {
    ko: { as: "apple_ko-kr.svg", gp: "gp_ko.png" },
    en: { as: "apple_en-us.svg", gp: "gp_en.png" },
    ja: { as: "apple_ja-jp.svg", gp: "gp_ja.png" },
    zh: { as: "apple_zh-tw.svg", gp: "gp_zh-tw.png" },
    es: { as: "apple_es-mx.svg", gp: "gp_es.png" },
    // 베트남어 공식 배지는 아직 받지 않아 영어 배지를 쓴다 (2026-12-16 베트남어 추가).
    vi: { as: "apple_en-us.svg", gp: "gp_en.png" }
  };

  // 사이트 뿌리 주소: 이 파일(…/assets/landing.js) 위치에서 구한다. join/ · join/ko/ · app/ 어디서 불러도 맞다.
  var ROOT = (document.currentScript && document.currentScript.src || "").replace(/assets\/landing\.js(\?.*)?$/, "");

  var ua = navigator.userAgent || "";
  var os = /Android/i.test(ua) ? "android"
    : /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1) ? "ios"
    : "";
  var inapp = /KAKAOTALK/i.test(ua) ? "kakao"
    : / Line\/\d/.test(ua) ? "line"
    : /Instagram|FBAN|FBAV|FB_IAB|NAVER\(inapp|DaumApps|BAND\/|everytimeApp/.test(ua) ? "other"
    : os === "android" && /; wv\)/.test(ua) ? "other"
    : "";

  var params = new URLSearchParams(location.search);

  // 언어: ?lang= → 브라우저 언어 목록 순서 → 영어. zh-Hant · zh-TW 등은 zh(번체)로 본다.
  function pickLang() {
    var forced = normLang(params.get("lang"));
    if (forced) return forced;
    var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ""];
    for (var i = 0; i < list.length; i++) {
      var l = normLang(list[i]);
      if (l) return l;
    }
    return "en";
  }
  function normLang(v) {
    v = String(v || "").toLowerCase();
    for (var i = 0; i < LANGS.length; i++) {
      if (v === LANGS[i] || v.indexOf(LANGS[i] + "-") === 0 || v.indexOf(LANGS[i] + "_") === 0) return LANGS[i];
    }
    return "";
  }

  function playUrl(source) {
    return PLAY + "&referrer=" + encodeURIComponent("utm_source=" + source);
  }

  // LINE 인앱이면 openExternalBrowser=1 을 붙여 한 번만 외부 브라우저로 보낸다 (05 §1.5 안 B).
  // 파라미터가 이미 있는데 아직 LINE 이면 전환이 듣지 않은 것이므로 다시 보내지 않는다 (반복 방지).
  function lineExternalUrl() {
    var u = new URL(location.href);
    u.searchParams.set("openExternalBrowser", "1");
    return u.toString();
  }
  function lineSwitchOnce() {
    if (inapp !== "line" || params.get("openExternalBrowser") === "1") return false;
    location.replace(lineExternalUrl());
    return true;
  }

  // 카카오톡 외부 브라우저 열기 (비공식 스킴, 02 §1). 실패에 대비해 메뉴 안내 문구를 함께 둔다.
  function kakaoExternalUrl() {
    return "kakaotalk://web/openExternal?url=" + encodeURIComponent(location.href);
  }

  // 사용자 탭 안에서 동기로 복사한다 (이동 직전에 비동기 복사를 기다리면 제스처가 끊길 수 있다, 05 §1.1).
  function copySync(text) {
    var ok = false;
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "0";
      ta.style.left = "0";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      ok = document.execCommand("copy");
      document.body.removeChild(ta);
    } catch (e) {
      ok = false;
    }
    return ok;
  }
  // 버튼용: 동기 복사가 실패하면 Clipboard API 로 한 번 더 시도하고 결과를 done(ok) 로 알린다.
  function copyText(text, done) {
    if (copySync(text)) { done(true); return; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
      return;
    }
    done(false);
  }

  function badgeLink(kind, lang, href, alt, large) {
    var a = document.createElement("a");
    a.className = "lp-badge";
    a.href = href;
    a.rel = "noopener";
    a.id = kind === "as" ? "badge-ios" : "badge-android";
    var img = document.createElement("img");
    img.src = ROOT + "assets/badges/" + BADGE[lang][kind];
    img.alt = alt;
    var enGp = BADGE[lang].gp === "gp_en.png";
    img.className = kind + (kind === "gp" && enGp ? " en" : "");
    if (kind === "as") {
      // SVG 원본 폭 (높이 40 기준): ko 129.7 · en/es 119.7 · ja/zh 108.9
      var w = { ko: 129.7, en: 119.7, es: 119.7, vi: 119.7, ja: 108.9, zh: 108.9 }[lang];
      var h = large ? 48 : 40;
      img.width = Math.round(w * h / 40);
      img.height = h;
    } else {
      var gh = large ? (enGp ? 71 : 62) : (enGp ? 60 : 52);
      img.height = gh;
      img.width = Math.round(646 * gh / 250);
    }
    a.appendChild(img);
    return a;
  }

  // 언어 전환 링크: 지금 주소의 쿼리를 그대로 두고 lang 만 바꾼다 (초대 코드 유지).
  function langNav(container, current) {
    container.setAttribute("aria-label", LANG_LABEL[current]);
    container.textContent = "";
    LANGS.forEach(function (l, i) {
      if (i) container.appendChild(document.createTextNode(" · "));
      if (l === current) {
        var s = document.createElement("span");
        s.setAttribute("aria-current", "true");
        s.lang = HTML_LANG[l];
        s.textContent = LANG_NAMES[l];
        container.appendChild(s);
        return;
      }
      var u = new URL(location.href);
      u.searchParams.set("lang", l);
      u.searchParams.delete("openExternalBrowser");
      u.hash = "";
      var a = document.createElement("a");
      a.href = u.pathname + u.search;
      a.hreflang = HTML_LANG[l];
      a.lang = HTML_LANG[l];
      a.textContent = LANG_NAMES[l];
      container.appendChild(a);
    });
  }

  // 주소 끝에 #ua 를 붙이면 바닥에 UA 를 글자로 보인다 (실기기 UA 기록용, 05 §1.2).
  function showUa(el) {
    if (location.hash !== "#ua" || !el) return;
    el.hidden = false;
    el.textContent = ua;
  }

  function applyText(t) {
    Array.prototype.forEach.call(document.querySelectorAll("[data-t]"), function (el) {
      var key = el.getAttribute("data-t");
      if (t[key] != null) el.textContent = t[key];
    });
  }

  window.Landing = {
    ROOT: ROOT, PKG: PKG, APP_STORE: APP_STORE, os: os, inapp: inapp, params: params, HTML_LANG: HTML_LANG,
    pickLang: pickLang, playUrl: playUrl, lineSwitchOnce: lineSwitchOnce, lineExternalUrl: lineExternalUrl,
    kakaoExternalUrl: kakaoExternalUrl, copySync: copySync, copyText: copyText, badgeLink: badgeLink,
    langNav: langNav, showUa: showUa, applyText: applyText
  };
})();
