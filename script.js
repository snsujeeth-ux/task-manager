let totalTasks = 0;

let completedTasks = 0;

function addTask(){

    let taskInput =
    document.getElementById("taskInput");

    let taskValue =
    taskInput.value.trim();

    if(taskValue === ""){

        alert("Please Enter Task");

        return;
    }

    let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push(taskValue);

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

    showTask(taskValue);

    taskInput.value = "";
}

function showTask(taskValue){

    let li =
    document.createElement("li");

    li.innerHTML = `

        <div class="task-top">

            <span class="task-text">
                ${taskValue}
            </span>

            <div class="btn-group">

                <button
                class="complete-btn"
                onclick="completeTask(this)">
                    Complete
                </button>

                <button
                class="delete-btn"
                onclick="deleteTask(this)">
                    Delete
                </button>

            </div>

        </div>

        <small>
            Created:
            ${new Date().toLocaleString()}
        </small>
    `;

    document
    .getElementById("taskList")
    .appendChild(li);

    totalTasks++;

    updateStats();
}

function completeTask(button){

    let taskText =
    button.parentElement
    .parentElement
    .querySelector(".task-text");

    if(!taskText.classList.contains("completed")){

        taskText.classList.add("completed");

        completedTasks++;

        button.innerText = "Done";

        button.disabled = true;

        updateStats();
    }
}

function deleteTask(button){

    let li =
    button.parentElement.parentElement.parentElement;

    let taskText =
    li.querySelector(".task-text");

    if(taskText.classList.contains("completed")){

        completedTasks--;
    }

    totalTasks--;

    li.remove();

    updateStats();
}

function updateStats(){

    document.getElementById(
        "totalTasks"
    ).innerText = totalTasks;

    document.getElementById(
        "completedTasks"
    ).innerText = completedTasks;
}

function searchTask(){

    let input =
    document.getElementById(
        "searchTask"
    ).value.toLowerCase();

    let tasks =
    document.querySelectorAll("li");

    tasks.forEach(task => {

        let text =
        task.innerText.toLowerCase();

        task.style.display =
        text.includes(input)
        ? "block"
        : "none";
    });
}

window.onload = function(){

    let tasks =
    JSON.parse(
        localStorage.getItem("tasks")
    ) || [];

    tasks.forEach(task => {

        showTask(task);
    });
}