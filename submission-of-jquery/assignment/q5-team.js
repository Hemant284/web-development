$(function () {
  // Manager reports are direct child members in the nested reports container.
  $(".manager").on("click", function (event) {
    if ($(event.target).closest(".team-member").not(this).length) return;
    $(this).children(".reports").children(".employee").toggleClass("selected");
  });
  $(".employee").on("mouseenter", function () {
    $(this).children(".contact").stop(true, true).fadeIn(120);
  }).on("mouseleave", function () {
    $(this).children(".contact").stop(true, true).fadeOut(120);
  });
  $(".department-title").on("click", function () {
    $(this).closest(".department").children(".department-members").children(".team-member")
      .css("background-color", "#e7f2ff");
  });
  $("#random").on("click", function () {
    const employees = $(".employee");
    const chosen = employees.eq(Math.floor(Math.random() * employees.length));
    employees.removeClass("selected");
    chosen.siblings(".employee").addClass("selected");
  });
  $("#collapse").on("click", function () {
    $(".department").parent().find(".department-members").slideUp();
  });
  $("#expand").on("click", function () {
    $(".department").parent().find(".department-members").slideDown();
  });
});
