document.addEventListener("DOMContentLoaded", function () {
  // 表示／非表示トグル
  var cards = document.querySelectorAll(".field-card");

  cards.forEach(function (card) {
    var toggleBtn = card.querySelector(".field-toggle");
    if (!toggleBtn) return;

    toggleBtn.addEventListener("click", function () {
      var isHidden = card.classList.contains("is-hidden");

      if (isHidden) {
        card.classList.remove("is-hidden");
        card.classList.add("is-visible");
        toggleBtn.setAttribute("aria-pressed", "true");
        toggleBtn.querySelector(".toggle-icon").textContent = "👁";
        toggleBtn.querySelector(".toggle-text").textContent = "表示中";
      } else {
        card.classList.remove("is-visible");
        card.classList.add("is-hidden");
        toggleBtn.setAttribute("aria-pressed", "false");
        toggleBtn.querySelector(".toggle-icon").textContent = "🙈";
        toggleBtn.querySelector(".toggle-text").textContent = "非表示";
      }

      // ここで field 状態を保存したければ data-field と一緒に送信する想定
      // var fieldName = card.dataset.field;
      // var visible = !isHidden;
    });
  });

  // 文字数カウント
  var textareas = document.querySelectorAll(".field-input[maxlength]");
  textareas.forEach(function (ta) {
    var card = ta.closest(".field-card");
    var counter = card && card.querySelector(".field-count");
    if (!card || !counter) return;

    var max = parseInt(ta.getAttribute("maxlength"), 10);

    var updateCount = function () {
      var len = ta.value.length;
      counter.textContent = len + " / " + max;
    };

    ta.addEventListener("input", updateCount);
    updateCount();
  });

  // 保存ボタン（デモ）
  var saveBtn = document.querySelector(".save-btn");
  if (saveBtn) {
    saveBtn.addEventListener("click", function () {
      alert("保存しました！（デモ動作）");
    });
  }
});
