$(function () {
  // Attribute selectors apply discount styling and stock checks without hard-coded item IDs.
  $('[data-discount="true"]').addClass("discount");
  $(".product").on("click", function (event) {
    if ($(event.target).closest(".favorite").length) return;
    $(this).toggleClass("selected");
    if ($(this).data("stock") === "out") window.alert(`${$(this).find("h2").text()} is out of stock.`);
  }).on("mouseenter", function () {
    $(this).find(".product-details").stop(true, true).slideDown(150);
  }).on("mouseleave", function () {
    $(this).find(".product-details").stop(true, true).slideUp(150);
  });
  $(".favorite").on("click", function (event) {
    event.stopPropagation();
    $(this).closest(".product").toggleClass("selected");
    $(this).text($(this).closest(".product").hasClass("selected") ? "♥" : "♡");
  });
});
