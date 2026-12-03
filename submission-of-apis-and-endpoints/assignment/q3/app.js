$(function () {
  function loadTasks() {
    const filter = $("#filter").val();
    const params = filter === "completed" ? { completed: true } : filter ? { priority: filter } : {};
    $("#message").removeClass("error").text("Loading tasks…");
    $.getJSON("http://localhost:3003/tasks", params).done(function (tasks) {
      const container = $("#tasks").empty();
      tasks.forEach(function (task) {
        const row = $("<article>").addClass("task row");
        const checkbox = $("<input>", { type: "checkbox", checked: task.completed, "aria-label": `Mark ${task.title} completed` });
        checkbox.on("change", function () { updateTask(task, $(this)); });
        row.append(checkbox, $("<span>").text(`${task.title} · ${task.priority} priority`));
        if (task.completed) row.css("opacity", ".65");
        container.append(row);
      });
      $("#message").text(`${tasks.length} task${tasks.length === 1 ? "" : "s"} loaded.`);
    }).fail(function () {
      $("#message").addClass("error").text("Could not load tasks. Check that JSON Server is running on port 3003.");
    });
  }

  function updateTask(task, checkbox) {
    const completed = checkbox.prop("checked");
    checkbox.prop("disabled", true);
    $.ajax({
      url: `http://localhost:3003/tasks/${task.id}`,
      method: "PATCH",
      contentType: "application/json",
      data: JSON.stringify({ completed })
    }).done(loadTasks).fail(function () {
      checkbox.prop("checked", !completed);
      $("#message").addClass("error").text("Could not update task; the checkbox was restored.");
    }).always(function () { checkbox.prop("disabled", false); });
  }

  $("#filter").on("change", loadTasks);
  loadTasks();
});
