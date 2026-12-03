(function () {
  const slides = ["Welcome", "Your weekly summary", "Latest team updates"];
  let slide = 0;

  // jq1 is jQuery 3.7.1 and owns the carousel plus active-widget behavior.
  window.jq1(function ($) {
    $("#next-slide").on("click", function () {
      slide = (slide + 1) % slides.length;
      $("#carousel-message").text(`Slide ${slide + 1}: ${slides[slide]}`);
    });
    $(".widget").on("click", function () {
      $(".widget").removeClass("active-widget");
      $(this).addClass("active-widget");
    });
  });

  // jq2 is jQuery 2.2.4 and owns notification modal events and its tooltip hover.
  window.jq2(function ($) {
    $("#open-modal").on("click", function () { $("#notification-modal").css("display", "block"); });
    $("#close-modal").on("click", function () { $("#notification-modal").hide(); });
    $(".tooltip").on("mouseenter", function () {
      $(this).attr("title", $(this).attr("data-tip"));
    }).on("mouseleave", function () {
      $(this).removeAttr("title");
    });
  });
}());
