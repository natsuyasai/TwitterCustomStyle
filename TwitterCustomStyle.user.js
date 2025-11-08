// ==UserScript==
// @name         TwitterCustomStyle
// @namespace    https://github.com/natsuyasai/TwitterCustomStyle
// @version      0.0.1
// @description  custom style for Twitter
// @author       natsuyasai
// @match        https://x.com
// @match        https://x.com/home
// @match        https://x.com/notifications
// @match        https://x.com/search*
// @icon         data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==
// @grant        none
// @supportURL   https://github.com/natsuyasai/TwitterCustomStyle
// @license MIT
// ==/UserScript==

// @ts-check

const IMAGE_WIDTH = "100px";

/**
 * スタイル適用
 */
function addStyle() {
  const css = `
div[data-testid="card.layoutLarge.media"]>a>div:has(img) {
    width: 100px !important;
}
[data-testid="card.layoutLarge.media"]>a {
    flex-direction: row !important;
}
`;
  const styleElement = document.createElement('style');
  styleElement.innerHTML = css;
  document.head.append(styleElement);
}

function setSmallImage() {
  const images = document.body.querySelectorAll("div[data-testid='tweetPhoto']");
  images.forEach((image) => {
    const root = getImageRoot(image);
    if (root === null) {
      return;
    }
    root.style.width = IMAGE_WIDTH;
  });
}

/**
 * @param {Element} element
 */
function getImageRoot(element) {
  if (element.parentElement === null) {
    return null;
  }
  const ariaLabelledby = element.parentElement.getAttribute("aria-labelledby");
  if (ariaLabelledby) {
    return element.parentElement;
  }
  return getImageRoot(element.parentElement);
}

function observeDOMChanges() {
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
        setSmallImage();
      }
    });
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });
}


(function () {
  'use strict';
  addStyle();
  setSmallImage();
  observeDOMChanges();
})();


