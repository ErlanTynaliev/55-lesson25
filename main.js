const createInputElem = document.querySelector("#todo-form input");
const createBtnElem = document.querySelector("#todo-form button");
const todoListElem = document.querySelector("#todo-list");
const searchElem = document.querySelector("#search");
const fiiltersElem = document.querySelectorAll(".filters button");

let filter = "all";
let tasks = [];

class Task {
  constructor(name, isFinished, onMark, onRemove) {
    this.name = name;
    this.isFinished = isFinished;
    this.onMark = onMark;
    this.onRemove = onRemove;
  }

  renderCard() {
    this.element = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.setAttribute("type", "checkbox");
    this.element.append(checkbox);

    const name = document.createElement("span");
    name.innerText = this.name;
    this.element.append(name);

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "x";
    this.element.append(deleteBtn);

    checkbox.addEventListener("change", () => this.markTask());
    deleteBtn.addEventListener("click", () => {
      this.removeTask();
      this.onRemove(this.name);
      renderTasks();
      kladZadachiVStorage();
    });

    return this.element;
  }

  markTask() {
    this.element.classList.toggle("completed");
    this.isFinished = !this.isFinished;

    if (this.isFinished) alert(`Задача (${this.name}) успешно выполнена!`);
    this.onMark();
    kladZadachiVStorage();
  }

  removeTask() {
    this.element.remove();
  }
}

const renderTasks = () => {
  todoListElem.innerHTML = "";
  let filteredTasks = [...tasks];

  filteredTasks = filteredTasks.filter((task) =>
    task.name.toLowerCase().includes(searchElem.value.toLowerCase())
  );

  filteredTasks = filteredTasks.filter((task) => {
    if (filter === "active") return !task.isFinished;
    else if (filter === "completed") return task.isFinished;
    else return true;
  });

  filteredTasks.forEach((task) => todoListElem.append(task.element));
  kladZadachiVStorage();
};

const createTask = () => {
  if (!createInputElem.value.trim()) return;

  const task = new Task(createInputElem.value, false, renderTasks, (name) => {
    tasks = tasks.filter((task) => task.name !== name);
  });

  task.renderCard();
  tasks.push(task);
  createInputElem.value = "";

  renderTasks();
};

createBtnElem.addEventListener("click", (e) => {
  e.preventDefault();
  createTask();
});

searchElem.addEventListener("input", () => {
  renderTasks();
});

fiiltersElem.forEach((btn) =>
  btn.addEventListener("click", ({ target }) => {
    filter = target.dataset.filter;
    fiiltersElem.forEach((btn) => {
      if (btn.dataset.filter === filter) btn.classList.add("active");
      else btn.classList.remove("active");
    });
    renderTasks();
  })
);

function kladZadachiVStorage() {
  const dannie = tasks.map((t) => ({ name: t.name, isFinished: t.isFinished }));
  localStorage.setItem("zadachiSave", JSON.stringify(dannie));
}

function bratZadachiIzStorage() {
  const polucheno = localStorage.getItem("zadachiSave");
  if (polucheno) {
    const arr = JSON.parse(polucheno);
    tasks = [];
    arr.forEach((item) => {
      const newTask = new Task(
        item.name,
        item.isFinished,
        renderTasks,
        function (name) {
          tasks = tasks.filter((t) => t.name !== name);
          kladZadachiVStorage();
        }
      );
      newTask.renderCard();
      tasks.push(newTask);
    });
  }
}

const knopkaTema = document.getElementById("theme-toggle");

function bratTemaIzStorage() {
  const teema = localStorage.getItem("tema");
  if (teema === "dark") document.body.classList.add("dark");
  else document.body.classList.remove("dark");
}

function peremenTema() {
  const temTemna = document.body.classList.contains("dark");
  if (temTemna) {
    document.body.classList.remove("dark");
    localStorage.setItem("tema", "light");
  } else {
    document.body.classList.add("dark");
    localStorage.setItem("tema", "dark");
  }
}

knopkaTema.addEventListener("click", peremenTema);

bratTemaIzStorage();
bratZadachiIzStorage();
renderTasks();
