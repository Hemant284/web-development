(function () {
  const list = document.getElementById("employees");
  const message = document.getElementById("message");

  function showError(text) {
    message.textContent = text;
    message.className = "message error";
  }

  function setEmployeeStatus(employee, row, button) {
    const previousStatus = employee.status;
    const nextStatus = previousStatus === "active" ? "inactive" : "active";
    employee.status = nextStatus;
    row.querySelector(".employee-status").textContent = nextStatus;
    row.querySelector(".employee-status").className = `employee-status status-${nextStatus}`;
    button.disabled = true;

    // Optimistically update the row, then restore its old status if PATCH fails.
    const request = new XMLHttpRequest();
    request.open("PATCH", `http://localhost:3002/employees/${employee.id}`);
    request.setRequestHeader("Content-Type", "application/json");
    request.onload = function () {
      button.disabled = false;
      if (request.status < 200 || request.status >= 300) {
        employee.status = previousStatus;
        row.querySelector(".employee-status").textContent = previousStatus;
        row.querySelector(".employee-status").className = `employee-status status-${previousStatus}`;
        showError(`Could not update ${employee.name}; status was restored.`);
        return;
      }
      message.textContent = `${employee.name} is now ${nextStatus}.`;
      message.className = "message success";
    };
    request.onerror = function () {
      button.disabled = false;
      employee.status = previousStatus;
      row.querySelector(".employee-status").textContent = previousStatus;
      row.querySelector(".employee-status").className = `employee-status status-${previousStatus}`;
      showError(`Network error updating ${employee.name}; status was restored.`);
    };
    request.send(JSON.stringify({ status: nextStatus }));
  }

  const request = new XMLHttpRequest();
  request.open("GET", "http://localhost:3002/employees");
  request.onload = function () {
    if (request.status < 200 || request.status >= 300) {
      showError("Could not load employees from port 3002.");
      return;
    }
    JSON.parse(request.responseText).forEach(function (employee) {
      const row = document.createElement("article");
      row.className = "employee row";
      const name = document.createElement("strong");
      name.textContent = employee.name;
      const status = document.createElement("span");
      status.className = `employee-status status-${employee.status}`;
      status.textContent = employee.status;
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = "Toggle status";
      button.addEventListener("click", function () {
        setEmployeeStatus(employee, row, button);
      });
      row.append(name, status, button);
      list.append(row);
    });
  };
  request.onerror = function () { showError("Network error loading employees; check port 3002."); };
  request.send();
}());
