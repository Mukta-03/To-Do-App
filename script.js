let task=document.querySelector(".task")
let add=document.querySelector(".add")
let list=document.querySelector(".task-list")
let emptylistimg=document.querySelector(".empty-list-img")

function toggleimg() {
    emptylistimg.style.display =
        list.children.length === 0 ? "block" : "none";
}

function saveTasks() {
    let tasks = [];

    document.querySelectorAll(".task-list li").forEach(li => {
        tasks.push({
            text: li.querySelector(".tasktext").textContent,
            completed: li.querySelector(".chkbox").checked
        });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}


function createTask(tasktext, completed = false) {
let li=document.createElement("li");
// li.textContent=tasktext;
li.draggable = true;
li.innerHTML=`
<div class="main">
<div class="li">
<span class="part1">
<input type="checkbox" class="chkbox">
<span class="tasktext">${tasktext}</span>
</span>
<span class="buttons">
 <button class="edit"><i class="fa-solid fa-pen"></i></button>
  <button class="dlt"><i class="fa-solid fa-trash"></i></button>
  </span>
  </div>
  <button class="reorder"><svg xmlns="http://www.w3.org/2000/svg" height="40px" viewBox="0 -960 960 960" width="40px" fill="#ffffffff"><path d="M360-160q-33 0-56.5-23.5T280-240q0-33 23.5-56.5T360-320q33 0 56.5 23.5T440-240q0 33-23.5 56.5T360-160Zm240 0q-33 0-56.5-23.5T520-240q0-33 23.5-56.5T600-320q33 0 56.5 23.5T680-240q0 33-23.5 56.5T600-160ZM360-400q-33 0-56.5-23.5T280-480q0-33 23.5-56.5T360-560q33 0 56.5 23.5T440-480q0 33-23.5 56.5T360-400Zm240 0q-33 0-56.5-23.5T520-480q0-33 23.5-56.5T600-560q33 0 56.5 23.5T680-480q0 33-23.5 56.5T600-400ZM360-640q-33 0-56.5-23.5T280-720q0-33 23.5-56.5T360-800q33 0 56.5 23.5T440-720q0 33-23.5 56.5T360-640Zm240 0q-33 0-56.5-23.5T520-720q0-33 23.5-56.5T600-800q33 0 56.5 23.5T680-720q0 33-23.5 56.5T600-640Z"/></svg></button>
  </div>`
list.appendChild(li);
// task.value="";
// toggleimg();

 let taskspan=li.querySelector(".tasktext");
 let chkbox=li.querySelector(".chkbox");
 let edit=li.querySelector(".edit");

 chkbox.checked = completed;
    taskspan.classList.toggle("completed", completed);
    edit.classList.toggle("disabled", completed);

     chkbox.addEventListener("change",()=>{
      taskspan.classList.toggle("completed",chkbox.checked);
      edit.classList.toggle("disabled",chkbox.checked);
      saveTasks();
     })

// here u cant use document.qs bcz it deletes all ...so use li.qs

let dlt=li.querySelector(".dlt");
dlt.addEventListener("click",()=>{
    li.remove();
    //to check if the list is empty..toggleimg() is called
    toggleimg();
    saveTasks();
})


edit.addEventListener("click",()=>{
    if(!chkbox.checked){
        task.value=li.querySelector(".tasktext").textContent;
        // for the cursor to appear there;
        task.focus();
        li.remove();
        toggleimg();
        saveTasks();
    }
})
let dragItem = null;

li.addEventListener("dragstart", () => {
    dragItem = li;
    li.classList.add("dragging");
});

li.addEventListener("dragend", () => {
    li.classList.remove("dragging");
    dragItem = null;
    saveTasks(); 
});


toggleimg()
}


add.addEventListener("click", () => {
    let tasktext = task.value.trim();

    if (!tasktext) {
        alert("you've not entered anything, please add a task");
        return;
    }

    createTask(tasktext);
    task.value = "";
    saveTasks();
});


function loadTasks() {
    let savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

    savedTasks.forEach(task => {
        createTask(task.text, task.completed);
    });

    toggleimg();
}
list.addEventListener("dragover", e => {
    e.preventDefault();

    const dragging = document.querySelector(".dragging");
    const current = e.target.closest("li");

    if (!current || current === dragging) return;

    const rect = current.getBoundingClientRect();
    const offset = e.clientY - rect.top;

    if (offset > rect.height / 2) {
        // move DOWN
        list.insertBefore(dragging, current.nextSibling);
    } else {
        // move UP
        list.insertBefore(dragging, current);
    }
});


loadTasks();


// let toggleimg=()=>{
// emptylistimg.style.display=list.children.length===0?"block":"none";
// }

