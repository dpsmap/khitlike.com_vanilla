(function () {
  "use strict";

  var dialog = document.getElementById("product-lightbox");
  var dialogImg = document.getElementById("lightbox-image");
  var dialogTitle = document.getElementById("lightbox-title");
  var marqueeBar = document.querySelector(".marquee-bar");
  var marqueeToggle = document.querySelector(".marquee-toggle");

  // Accessible product lightbox using native <dialog>
  if (dialog && dialogImg && dialogTitle) {
    document.querySelectorAll(".product-trigger").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var img = btn.querySelector("img");
        var src = btn.getAttribute("data-full-src") || (img ? img.src : "");
        var title = btn.getAttribute("data-title") || (img ? img.alt : "Product Preview");

        dialogImg.src = src;
        dialogImg.alt = title;
        dialogTitle.textContent = title;
        dialog.showModal();
      });
    });

    // Clear image when closed to avoid stale frame flash on next open
    dialog.addEventListener("close", function () {
      dialogImg.removeAttribute("src");
    });

    // Fallback light-dismiss for browsers without closedby="any" (e.g., Safari)
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      dialog.addEventListener("click", function (event) {
        if (event.target !== dialog) return;
        var rect = dialog.getBoundingClientRect();
        var inside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!inside) {
          dialog.close();
        }
      });
    }
  }

  // Accessible WCAG 2.2.2 Pause/Play toggle for Importer & Exporter marquee
  if (marqueeBar && marqueeToggle) {
    var pauseIcon =
      '<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="2" y="1.5" width="2.8" height="9"/><rect x="7.2" y="1.5" width="2.8" height="9"/></svg>';
    var playIcon =
      '<svg viewBox="0 0 12 12" aria-hidden="true"><polygon points="2.5,1.5 10.5,6 2.5,10.5"/></svg>';

    marqueeToggle.addEventListener("click", function () {
      var paused = marqueeBar.classList.toggle("is-paused");
      marqueeToggle.setAttribute(
        "aria-label",
        paused ? "Play scrolling banner" : "Pause scrolling banner"
      );
      marqueeToggle.innerHTML = paused ? playIcon : pauseIcon;
    });
  }
})();
