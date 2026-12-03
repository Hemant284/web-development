$(function () {
  const registeredEmails = ["alex@example.com", "sam@example.com"];
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  $("#registration-form").on("submit", function (event) {
    event.preventDefault();
    const name = $("#name").val().trim();
    const email = $("#email").val().trim();
    const password = $("#password").val();
    const fields = [
      { input: $("#name"), valid: Boolean(name) },
      { input: $("#email"), valid: emailPattern.test(email) && !registeredEmails.includes(email.toLowerCase()) },
      { input: $("#password"), valid: password.length >= 8 }
    ];
    fields.forEach(({ input, valid }) => input.toggleClass("invalid", !valid).css("border-color", valid ? "" : "#ce3344"));
    const message = $("#form-message");
    if (fields.some(({ valid }) => !valid)) {
      message.removeClass("success").addClass("error").text("Check required fields, email format/uniqueness, and password length.");
      return;
    }
    registeredEmails.push(email.toLowerCase());
    message.removeClass("error").addClass("success").text(`Registration successful. Welcome, ${name}!`);
    this.reset();
  });
});
