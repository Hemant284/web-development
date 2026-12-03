$(function () {
  const courses = $(".course");
  function filterCourses() {
    const query = $("#course-search").val().trim().toLowerCase();
    let matches = 0;
    courses.each(function () {
      const course = $(this);
      const title = course.text();
      const matched = title.toLowerCase().includes(query);
      course.toggle(matched);
      course.css("background-color", query && matched ? "#fff1bd" : "");
      if (matched) matches += 1;
    });
    $("#course-count").text(`${matches} course${matches === 1 ? "" : "s"} found`);
  }
  // keyup filters immediately; clearing resets every item to its original visible state.
  $("#course-search").on("keyup", filterCourses);
  $("#clear-search").on("click", function () {
    $("#course-search").val("");
    filterCourses();
    $("#course-search").trigger("focus");
  });
  filterCourses();
});
