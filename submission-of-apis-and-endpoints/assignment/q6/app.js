(function () {
  const form = document.getElementById("registration");
  const message = document.getElementById("message");
  const endpoint = "http://localhost:3006/users";

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const button = form.querySelector("button");
    button.disabled = true;
    message.className = "message";
    message.textContent = "Checking email…";

    // Check the question-specific API for an existing address before creating a user.
    axios.get(endpoint, { params: { email } })
      .then(function (response) {
        if (response.data.length > 0) {
          message.className = "message error";
          message.textContent = "Email already registered.";
          return null;
        }
        return axios.post(endpoint, { name, email });
      })
      .then(function (response) {
        if (!response) return;
        message.className = "message success";
        message.textContent = "Registration successful.";
        form.reset();
      })
      .catch(function () {
        message.className = "message error";
        message.textContent = "Could not complete registration. Check that JSON Server is running on port 3006.";
      })
      .finally(function () { button.disabled = false; });
  });
}());
