// starting the main javascript code


//getting the three section in variables
const todo=document.querySelector("#todo");
const progress=document.querySelector("#progress");
const completed=document.querySelector("#completed");

const columns=[todo,progress,completed];

const tasks =document.querySelectorAll('.task');
const addTask=document.querySelector("#addTask");

// while dragging the task we need to know which task is being dragged and for that we use the variable
let dragTask=null;

function setupTask(task) {
    task.setAttribute("draggable", "true");

    task.addEventListener("dragstart", (e) => {
        dragTask = task; // simplest approach: track in a variable
    });
}

tasks.forEach(setupTask)
function dragEvents(column){
    // all the broswer by defult dont support the drop on another element to make it happen we use prevent default which changes that behavior
    column.addEventListener("dragover",(e)=>{
        e.preventDefault();
        updateCount();
    })

    // when the task is dragged on the different column it will have the hover effect 
    column.addEventListener("dragenter",(e)=>{
        e.preventDefault();
        column.classList.add("hover-over");
        updateCount();
    })

    // after the task is gone the hover should also be gone
    column.addEventListener("dragleave",(e)=>{
        e.preventDefault();
        column.classList.remove("hover-over");
        updateCount();
    })


    // following code helps in the dropping the task from one to another

    column.addEventListener("drop",(e)=>{
       e.preventDefault();
       column.appendChild(dragTask);
       
       column.classList.remove("hover-over");
       console.log("dropped",e); 
       updateCount();
    })
}

dragEvents(todo);
dragEvents(progress);
dragEvents(completed);


// All function related to the modal are below which are helping to add new tasks

//opening the add task modal using the add button in navigation bar and the modal-overlay class;
addTask.addEventListener("click",()=>{
    document.querySelector(".modal-overlay").classList.add("modal-active");
});


// In the modal there is close button which can be used to quit the addting task
document.querySelector("#modal-close").addEventListener("click",()=>{
    document.querySelector(".modal-overlay").classList.remove("modal-active");
});

// =====Important Part Adding the task===========

document.querySelector("#modal-add-btn").addEventListener("click",()=>{
    const title=document.querySelector("#task-title").value;
    const desc=document.querySelector("#task-desc").value;
    const task=createTask(title,desc);
    todo.appendChild(task);
    setupTask(task);
    document.getElementById("task-title").value = "";
    document.getElementById("task-desc").value = "";
    document.querySelector(".modal-overlay").classList.remove("modal-active");
    updateCount();

});

function createTask(title, description) {
    // create the task container
    const task = document.createElement("div");
    task.setAttribute("draggable", "true");
    task.classList.add("task");

    // create the title
    const taskTitle = document.createElement("h2");
    taskTitle.textContent = title;

    // create the description
    const taskDesc = document.createElement("p");
    taskDesc.textContent = description;

    // create the delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    // put it all together
    task.appendChild(taskTitle);
    task.appendChild(taskDesc);
    task.appendChild(deleteBtn);

    return task;
}



// ======count related things========
//  these are responsible for the count of tasks in each section


function updateCount(){
    columns.forEach(column=>{
        const no=column.querySelectorAll(".task");
        const count=column.querySelector(".right");
        count.innerText=no.length;
    })
}
