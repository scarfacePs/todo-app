const todoList = JSON.parse(localStorage.getItem("todos")) || [
  { name: "make dinner", date: "2022-12-23", completed:false },
  { name: "watch tv", date: "2021-05-22", completed:false }
];

let currentFilter = "all";

renderTodoList();


/* ---------- RENDER ---------- */
function renderTodoList() {
  const container = document.querySelector(".js-div");
  container.innerHTML = "";

  const filteredList = todoList.filter(todo=>{
    if(currentFilter==="active") return !todo.completed;
    if(currentFilter==="done") return todo.completed;
    return true;
  });

  filteredList.forEach((todo,index)=>{
    const task = document.createElement("div");
    task.classList.add("task");

    task.innerHTML = `
      <label>
        <input type="checkbox" ${todo.completed ? "checked" : ""}>
        <strong style="${todo.completed ? "text-decoration:line-through;opacity:.6" : ""}">
          ${todo.name}
        </strong>
        <br>
        <small>${todo.date || "No date"}</small>
      </label>

      <button class="btt">Delete</button>
    `;

    /* toggle complete */
    task.querySelector("input").addEventListener("change",()=>{
      todo.completed = !todo.completed;
      save();
      renderTodoList();
    });

    /* delete */
    task.querySelector(".btt").addEventListener("click",()=>{
      task.style.opacity="0";
      task.style.transform="translateX(40px)";
      
      setTimeout(()=>{
        const realIndex = todoList.indexOf(todo);
        todoList.splice(realIndex,1);
        save();
        renderTodoList();
      },200);
    });

    container.appendChild(task);
  });

  updateCounter();
}


/* ---------- ADD TASK ---------- */
document.querySelector(".js-add").addEventListener("click", addTodo);

document.querySelector(".js-input")
.addEventListener("keypress", e=>{
  if(e.key==="Enter") addTodo();
});

function addTodo(){
  const input = document.querySelector(".js-input");
  const dateInput = document.querySelector(".js-date");

  const name = input.value.trim();
  const date = dateInput.value;

  if(!name){
    input.focus();
    input.style.boxShadow="0 0 0 2px red";
    return;
  }

  input.style.boxShadow="none";

  todoList.push({
    name,
    date,
    completed:false
  });

  input.value="";
  dateInput.value="";

  save();
  renderTodoList();
}


/* ---------- STORAGE ---------- */
function save(){
  localStorage.setItem("todos", JSON.stringify(todoList));
}


/* ---------- COUNTER ---------- */
function updateCounter(){
  const counter=document.querySelector(".js-one");
  counter.textContent=`${todoList.length} task(s) total`;
}


/* ---------- FILTER BUTTONS ---------- */
document.querySelectorAll(".filter").forEach(btn=>{
  btn.addEventListener("click",()=>{

    document.querySelectorAll(".filter")
      .forEach(b=>b.classList.remove("active"));

    btn.classList.add("active");

    currentFilter = btn.textContent.toLowerCase();
    renderTodoList();
  });
});