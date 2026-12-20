/*
  첫 화면(/ · /{언어}/) 스크롤 연출. 외부 라이브러리 · 추적 코드 없음. site/build_home.py 가 head 에 defer 로 넣는다.

  - 등장: .rv 요소가 화면에 들어오면 .in 을 한 번만 단다(IntersectionObserver 하나). 같은 때 들어온 형제는 70ms 시차.
  - 캡슐의 시간: 데스크톱(900px 이상)에서 단계 글이 화면 가운데 띠를 지날 때 그 단계를 .on, 기기(.stage)의
    data-active 를 그 번호로 바꾼다. 화면 전환 · 강조 모양은 home.css 가 정한다.
  - motion 클래스는 head 의 스크립트가 움직임 줄이기 · IntersectionObserver 지원을 보고 단다. 없으면 아무것도 하지 않는다.
  - 스크롤 이벤트는 쓰지 않는다. 움직이는 속성은 transform · opacity(지도 경로만 stroke-dashoffset).
*/
(function () {
  "use strict";

  var root = document.documentElement;
  if (!/\bmotion\b/.test(root.className)) return;
  window.TC_MOTION = true;

  var STAGGER = 70; // ms, 같은 때 들어온 형제 사이 시차
  var MAX_STAGGER = 5;

  function init() {
    var items = Array.prototype.slice.call(document.querySelectorAll(".rv"));
    var reveal = new IntersectionObserver(function (entries) {
      var shown = [];
      for (var i = 0; i < entries.length; i++) if (entries[i].isIntersecting) shown.push(entries[i].target);
      shown.sort(function (a, b) { return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1; });
      shown.forEach(function (el, k) {
        reveal.unobserve(el);
        if (k) el.style.transitionDelay = Math.min(k, MAX_STAGGER) * STAGGER + "ms";
        el.classList.add("in");
        // 등장이 끝나면 지연을 지워, 뒤의 강조 전환(단계 흐림 등)이 늦게 반응하지 않게 한다.
        el.addEventListener("transitionend", function done(ev) {
          if (ev.target !== el) return;
          el.style.transitionDelay = "";
          el.removeEventListener("transitionend", done);
        });
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    items.forEach(function (el) { reveal.observe(el); });

    story();
  }

  function story() {
    var stage = document.querySelector(".stage");
    var steps = Array.prototype.slice.call(document.querySelectorAll("#capsule .steps > li"));
    if (!stage || !steps.length) return;
    var current = -1;

    function set(i) {
      if (i === current) return;
      current = i;
      stage.setAttribute("data-active", String(i));
      steps.forEach(function (li, k) { li.classList.toggle("on", k === i); });
    }

    // 첫 상태: 화면 가운데보다 위로 올라간 마지막 단계(페이지 중간에서 열었을 때도 맞게). 없으면 첫 단계.
    var mid = window.innerHeight / 2, start = 0;
    steps.forEach(function (li, k) { if (li.getBoundingClientRect().top < mid) start = k; });
    set(start);

    // 화면 높이 45%~50% 띠를 지나는 단계가 현재 단계다. 위로 되돌아갈 때도 같은 띠로 판정한다.
    var band = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) set(steps.indexOf(e.target)); });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    steps.forEach(function (li) { band.observe(li); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
