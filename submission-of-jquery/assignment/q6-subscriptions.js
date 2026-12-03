$(function () {
  let notificationsEnabled = false;

  function showMessage(message) {
    $("<p>").addClass("success").text(message).appendTo("#messages").delay(2500).fadeOut(300, function () {
      $(this).remove();
    });
  }

  function removeTopic() {
    const topic = $(this).siblings("span").text();
    $(this).off("click", removeTopic);
    $(this).closest("li").remove();
    showMessage(`Removed topic: ${topic}`);
  }

  // Bind removal to existing topics; newly added topics receive the same handler below.
  $("#topics .remove-topic").on("click", removeTopic);
  $("#subscribe").on("click", function () {
    notificationsEnabled = true;
    $("#subscription-status").text("Notifications are enabled.");
    showMessage("You are subscribed.");
  });
  $("#unsubscribe").on("click", function () {
    notificationsEnabled = false;
    $("#subscription-status").text("Notifications are disabled.");
    showMessage("You are unsubscribed.");
  });
  $("#add-topic").on("click", function () {
    const topic = $("#new-topic").val().trim();
    if (!topic) return;
    const item = $("<li>").addClass("topic").append(
      $("<span>").text(topic), " ",
      $("<button>").addClass("remove-topic secondary").text("Remove").on("click", removeTopic)
    );
    item.appendTo("#topics");
    $("#new-topic").val("");
    showMessage(`Added topic: ${topic}`);
  });
  // Delegation also supports topic-label actions for dynamically appended rows.
  $("#topics").on("click", ".topic span", function () {
    if (notificationsEnabled) showMessage(`Notifications enabled for ${$(this).text()}.`);
  });
});
