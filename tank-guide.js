// 动荡坦克新手教程：第一次打开自动出现，之后点“新手教程”可以再看。
(function () {
  var STORAGE_KEY = "tank-game:tutorial-seen";
  var guideOverlay = document.getElementById("guideOverlay");
  var guideButton = document.getElementById("guideButton");
  var guideCloseButton = document.getElementById("guideCloseButton");

  if (!guideOverlay) {
    return;
  }

  function showGuide() {
    guideOverlay.classList.add("visible");
  }

  function hideGuide() {
    guideOverlay.classList.remove("visible");
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch (error) {
      // 本地存储不可用时不影响游戏，只是不再记住“已看过”。
    }
  }

  if (guideButton) {
    guideButton.addEventListener("click", showGuide);
  }
  if (guideCloseButton) {
    guideCloseButton.addEventListener("click", hideGuide);
  }

  var seen = null;
  try {
    seen = window.localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    seen = null;
  }
  if (!seen) {
    showGuide();
  }
})();
