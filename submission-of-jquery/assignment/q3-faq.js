$(function () {
  // The FAQ question controls its own answer; a double-click closes every answer.
  $(".question").on("click", function () {
    const answer = $(this).next(".answer");
    answer.slideToggle(180);
    $(this).attr("aria-expanded", answer.is(":visible"));
  }).on("mouseenter", function () {
    $(this).css("color", "#cf5a20");
  }).on("mouseleave", function () {
    $(this).css("color", "");
  }).on("dblclick", function () {
    $(".answer").slideUp(150);
    $(".question").attr("aria-expanded", "false");
  });
  $(".answer input").on("focus", function () {
    $(this).closest(".faq-item").find(".question").css("background-color", "#fff1bd");
  }).on("blur", function () {
    $(this).closest(".faq-item").find(".question").css("background-color", "");
  });
});
