$(function () {
  let postNumber = 6;
  function makePost(title, text) {
    return $("<article>").addClass("post post-item").append(
      $("<h2>").text(title), $("<p>").text(text)
    );
  }
  $("#add-post").on("click", function () {
    makePost(`New post ${postNumber++}`, "A newly added post appears at the end of the list.").appendTo("#posts");
  });
  $("#featured-post").on("click", function () {
    makePost("Featured: Fresh ideas", "This featured article is inserted at the beginning.").prependTo("#posts");
  });
  $("#remove-post").on("click", function () { $("#posts .post-item").last().remove(); });
  $("#add-tags").on("click", function () {
    $("#posts .post-item").each(function () {
      if (!$(this).prev(".post-tag").length && !$(this).next(".post-tag").length) {
        $(this).before($("<span>").addClass("post-tag muted").text("Article · "));
        $(this).after($("<small>").addClass("post-tag muted").text(" · #community"));
      }
    });
  });
  $("#highlight-keywords").on("click", function () {
    $("#posts .post-item").filter(function () {
      return /javascript|accessibility|featured/i.test($(this).text());
    }).css("background-color", "#fff1bd");
  });
});
