$(function () {
  const banners = $(".banner");
  let current = 0;
  let timer;

  // Manual controls use jQuery visibility and animation helpers on the banner collection.
  $("#hide").on("click", function () { banners.first().hide(); });
  $("#show").on("click", function () { banners.show(); });
  $("#slide-up").on("click", function () { banners.slideUp(); });
  $("#slide-down").on("click", function () { banners.slideDown(); });
  $("#fade-out").on("click", function () { banners.fadeOut(); });
  $("#fade-in").on("click", function () { banners.fadeIn(); });

  // Rotate one banner at a time every five seconds, fading out the old and in the next.
  function rotate() {
    banners.eq(current).fadeOut(350, function () {
      current = (current + 1) % banners.length;
      banners.eq(current).fadeIn(350);
    });
  }
  banners.hide().first().show();
  timer = window.setInterval(rotate, 5000);
  $(window).on("beforeunload", function () { window.clearInterval(timer); });
});
