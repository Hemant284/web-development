$(function () {
  const quotes = ["Believe you can and you're halfway there.", "Small steps every day lead to big changes.", "Make today count."];
  let quoteIndex = 0;

  function greetingFor(name) {
    const hour = new Date().getHours();
    const partOfDay = hour < 12 ? "Morning" : hour < 18 ? "Afternoon" : "Evening";
    return `Good ${partOfDay}, ${name || "Guest"}!`;
  }

  // Personalize the greeting on load and whenever the visitor name changes.
  $("#greeting").text(greetingFor($("#visitor-name").val()));
  $("#visitor-name").on("input", function () {
    $("#greeting").text(greetingFor($(this).val().trim()));
  });
  $("#change-greeting").on("click", function () {
    $("#greeting").text(quotes[quoteIndex++ % quotes.length]);
  });
  $("#toggle-welcome").on("click", function () {
    $("#welcome-message").toggle();
    $(this).text($("#welcome-message").is(":visible") ? "Hide welcome message" : "Show welcome message");
  });
  $("#greeting").on("click keypress", function (event) {
    if (event.type === "click" || event.key === "Enter") window.alert($(this).text());
  });
});
