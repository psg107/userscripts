// ==UserScript==
// @name         deploy-test-2612230943
// @name:ko      deploy-test-2612230943
// @namespace    https://github.com/psg107/userscripts/deploy-test-2612230943
// @version      0.0.1
// @description  Temporary publishing test, removed within minutes. Shows a word count box on pages of the reserved domain deploy-test.example.
// @description:ko 게시 절차를 확인하는 임시 스크립트이며 몇 분 안에 삭제합니다. 예약 도메인 deploy-test.example 의 페이지에 단어 수 상자를 표시합니다.
// @match        https://deploy-test.example/*
// @grant        none
// @run-at       document-end
// @license      MIT
// ==/UserScript==

(function () {
  'use strict';

  const words = document.body.innerText.split(/\s+/).filter(Boolean).length;
  const box = document.createElement('div');
  box.dataset.userscriptRoot = '';
  box.textContent = navigator.language.startsWith('ko') ? '단어 ' + words + '개' : words + ' words';
  box.style.cssText = 'position:fixed;right:16px;bottom:16px;padding:8px 12px;background:#fff;color:#111;border:1px solid #777;border-radius:8px';
  document.body.append(box);
})();
