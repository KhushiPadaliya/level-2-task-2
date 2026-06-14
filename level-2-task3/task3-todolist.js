function addTask() {

    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    if(taskText === ""){
        alert("Enter a task");
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        ${taskText}
        <div>
            <button class="complete-btn" onclick="completeTask(this)">
                Complete
            </button>
            <button class="delete-btn" onclick="deleteTask(this)">
                Delete
            </button>
        </div>
    `;

    document.getElementById("pendingList").appendChild(li);

    input.value = "";
}

function completeTask(button){

    const task = button.parentElement.parentElement;

    button.remove();

    document.getElementById("completedList").appendChild(task);
}

function deleteTask(button){

    const task = button.parentElement.parentElement;
    task.remove();
}