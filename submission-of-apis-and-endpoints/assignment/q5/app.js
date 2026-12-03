(function () {
  const daySelect = document.getElementById("day");
  const classes = document.getElementById("classes");
  const message = document.getElementById("message");

  function loadTimetable() {
    const day = encodeURIComponent(daySelect.value);
    message.className = "message";
    message.textContent = "Loading timetable…";
    classes.replaceChildren();
    fetch(`http://localhost:3005/timetable?day=${day}`)
      .then(function (response) {
        if (!response.ok) throw new Error(`Timetable request failed with status ${response.status}`);
        return response.json();
      })
      .then(function (entries) {
        if (entries.length === 0) {
          message.textContent = "No classes today.";
          return;
        }
        message.textContent = "";
        entries.forEach(function (entry) {
          const item = document.createElement("article");
          item.className = "card";
          const subject = document.createElement("h2");
          subject.textContent = entry.subject;
          const faculty = document.createElement("p");
          faculty.textContent = `Faculty: ${entry.faculty}`;
          const time = document.createElement("p");
          time.textContent = `Time: ${entry.time}`;
          item.append(subject, faculty, time);
          classes.append(item);
        });
      })
      .catch(function () {
        message.className = "message error";
        message.textContent = "Could not load timetable. Check that JSON Server is running on port 3005.";
      });
  }

  daySelect.addEventListener("change", loadTimetable);
  loadTimetable();
}());
