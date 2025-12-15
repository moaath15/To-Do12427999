document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("task-form");
  const input = document.getElementById("task-input");

  const status = document.createElement("div");
  status.className = "status";
  form.after(status);

  const taskList = document.createElement("ul");
  taskList.className = "task-list";
  status.after(taskList);

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const taskText = input.value.trim();
    if (taskText === "") return;

    const li = document.createElement("li");
    li.className = "task-item";

    const span = document.createElement("span");
    span.className = "task-title";
    span.textContent = taskText;

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "task-delete";
    deleteBtn.textContent = "Delete";

    span.addEventListener("click", function () {
      span.style.textDecoration =
        span.style.textDecoration === "line-through"
          ? "none"
          : "line-through";

      span.style.opacity =
        span.style.opacity === "0.5" ? "1" : "0.5";
    });

    deleteBtn.addEventListener("click", function () {
      li.remove();
    });

    actions.appendChild(deleteBtn);
    li.appendChild(span);
    li.appendChild(actions);
    taskList.appendChild(li);

    status.textContent = "Task added successfully";
    status.style.color = "green";

    setTimeout(function () {
      status.textContent = "";
    }, 2000);

    input.value = "";
  });
});
