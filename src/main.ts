interface Task {
  id: number;
  name: string;
  isCompleted: boolean;
}

let tasks: Task[] = [];

const getTaskOfInput = (): string => {
  const input = document.getElementById("inputText") as HTMLInputElement;
  return input.value;
};

const addNewTask = (newTaskName: string, tasks: Task[]): void => {
  tasks.push({
    id: tasks.length + 1,
    name: newTaskName,
    isCompleted: false,
  });
};

const pushBottonAddTask = (): void => {
  const buttonAddTask = document.getElementById(
    "addTaskButton"
  ) as HTMLButtonElement;

  buttonAddTask?.addEventListener("click", () => {
    const newTaskName = getTaskOfInput();

    if (newTaskName === "") {
      alert("Por favor, añade una tarea.");
      return;
    }
    addNewTask(newTaskName, tasks);
    console.log(tasks);

    const input = document.getElementById("inputText") as HTMLInputElement;
    input.value = "";
    createTaskList(tasks);
  });
};

document.addEventListener("DOMContentLoaded", () => {
  pushBottonAddTask();
});

const createTaskList = (tasks: Task[]): void => {
  const taskList = document.getElementById("task-list") as HTMLDivElement;
  taskList.innerHTML = "";

  tasks.map((task: Task) => {
    const newTaskItem = document.createElement("div");
    newTaskItem.className = "task-item";

    const newTaskToDo = document.createElement("div");
    newTaskToDo.className = "task-to-do";

    const newInputCheckbox = document.createElement("input");
    newInputCheckbox.type = "checkbox";
    newInputCheckbox.name = "todo-tarea";
    newInputCheckbox.id = "checkbox-tarea";

    const newSpanTaskText = document.createElement("span");
    newSpanTaskText.className = "task-text";
    newSpanTaskText.textContent = task.name;

    const newButtonDeleteTask = document.createElement("button");
    newButtonDeleteTask.className = "icon-delete-task";

    const newImgTrash = document.createElement("img");
    newImgTrash.src = "src/img/trash.svg";
    newImgTrash.alt = "icon-eliminar-tarea";

    taskList.appendChild(newTaskItem);
    newTaskItem.appendChild(newTaskToDo);
    newTaskItem.appendChild(newButtonDeleteTask);

    newTaskToDo.appendChild(newInputCheckbox);
    newTaskToDo.appendChild(newSpanTaskText);

    newButtonDeleteTask.appendChild(newImgTrash);
  });
};

// <div class="task-item">
//     <div class="task-to-do">
//       <input type="checkbox" name="todo-tarea" id="checkbox-tarea" />
//       <span class="task-text">Ejemplo de tarea</span>
//     </div>

//     <button class="icon-delete-task">
//       <img src="src/img/trash.svg" alt="icon-eliminar-tarea" />
//     </button>
//   </div>
