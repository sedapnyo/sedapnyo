document.addEventListener("DOMContentLoaded", () => {
  const todoForm = document.getElementById("todo-form");
  const todoInput = document.getElementById("todo-input");
  const dateInput = document.getElementById("date-input");
  const todoList = document.getElementById("todo-list");
  const searchInput = document.getElementById("search-input");
  const searchBtn = document.getElementById("search-btn");

  const totalTasksEl = document.getElementById("total-tasks");
  const completedTasksEl = document.getElementById("completed-tasks");
  const pendingTasksEl = document.getElementById("pending-tasks");

  const filterToggleButton = document.getElementById("filter-toggle-btn");
  const filterOptionsContainer = document.getElementById("filter-options");
  const filterOptions = document.querySelectorAll(".filter-option");
  const currentFilterText = document.getElementById("current-filter-text");

  todoForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const todoText = todoInput.value.trim();
    const todoDate = dateInput.value;

    if (todoText === "") {
      alert("Tugas tidak boleh kosong!");
      return;
    }

    if (todoDate === "") {
      alert("Tanggal tidak boleh kosong!");
      return;
    }

    addTask(todoText, todoDate);
    todoInput.value = "";
    dateInput.value = "";
    updateCounters();
  });

  function addTask(text, date) {
    const todoItem = document.createElement("li");
    todoItem.classList.add("todo-item");
    todoItem.innerHTML = `
        <div class="todo-content">
            <span class="todo-text">${text}</span>
            ${date ? `<span class="todo-date">${formatDate(date)}</span>` : ""}
        </div>
        <div class="action-btns">
            <button class="complete-btn">Selesai</button>
            <button class="pending-btn">Pending</button>
            <button class="delete-btn">Hapus</button>
        </div>
      `;
    todoList.appendChild(todoItem);
  }

  todoList.addEventListener("click", function (e) {
    const item = e.target.closest(".todo-item");
    if (!item) return;

    if (e.target.classList.contains("delete-btn")) {
      item.remove();
    } else if (e.target.classList.contains("complete-btn")) {
      item.classList.add("completed");
    } else if (e.target.classList.contains("pending-btn")) {
      item.classList.remove("completed");
    }
    updateCounters();
    filterTasks();
  });

  filterToggleButton.addEventListener("click", () => {
    filterOptionsContainer.classList.toggle("show");
  });

  filterOptions.forEach((option) => {
    option.addEventListener("click", function (e) {
      e.preventDefault(); // Mencegah link berpindah halaman

      filterOptions.forEach((opt) => opt.classList.remove("active"));
      this.classList.add("active");

      currentFilterText.textContent = this.textContent;
      filterOptionsContainer.classList.remove("show"); // Tutup dropdown setelah memilih
      filterTasks();
    });
  });

  window.onclick = function (event) {
    // Pastikan target klik bukan tombol toggle itu sendiri
    if (!event.target.matches("#filter-toggle-btn")) {
      if (filterOptionsContainer.classList.contains("show")) {
        filterOptionsContainer.classList.remove("show");
      }
    }
  };

  function filterTasks() {
    const activeFilter = document.querySelector(".filter-option.active").dataset
      .filter;
    const tasks = todoList.querySelectorAll(".todo-item");

    tasks.forEach((task) => {
      switch (activeFilter) {
        case "completed":
          task.style.display = task.classList.contains("completed")
            ? "flex"
            : "none";
          break;
        case "pending":
          task.style.display = !task.classList.contains("completed")
            ? "flex"
            : "none";
          break;
        default:
          task.style.display = "flex";
          break;
      }
    });
  }

  function searchTasks() {
    const searchTerm = searchInput.value.toLowerCase();
    const tasks = todoList.querySelectorAll(".todo-item");

    tasks.forEach((task) => {
      const taskText = task
        .querySelector(".todo-text")
        .textContent.toLowerCase();
      if (taskText.includes(searchTerm)) {
        task.style.display = "flex";
      } else {
        task.style.display = "none";
      }
    });
  }

  searchBtn.addEventListener("click", searchTasks);
  searchInput.addEventListener("keyup", searchTasks);

  
  function updateCounters() {
    const totalTasks = todoList.getElementsByTagName("li").length;
    const completedTasks = todoList.querySelectorAll(".completed").length;
    const pendingTasks = totalTasks - completedTasks;

    totalTasksEl.textContent = totalTasks;
    completedTasksEl.textContent = completedTasks;
    pendingTasksEl.textContent = pendingTasks;
  }


  function formatDate(dateString) {
    if (!dateString) return "";
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString("id-ID", options);
  }

  updateCounters();
});
