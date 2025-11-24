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
    pushTaskCompleted();
  });
};

const createTaskList = (tasks: Task[]): void => {
  const taskList = document.getElementById("task-list") as HTMLDivElement;
  taskList.innerHTML = "";

  tasks.map((task: Task) => {
    const newTaskItem = document.createElement("div");
    newTaskItem.className = "task-item";
    newTaskItem.id = `task-item`;

    const newTaskToDo = document.createElement("div");
    newTaskToDo.className = "task-to-do";

    const newInputCheckbox = document.createElement("input");
    newInputCheckbox.type = "checkbox";
    newInputCheckbox.name = "todo-tarea";
    newInputCheckbox.id = `checkbox-tarea`;
    // newInputCheckbox.id = `checkbox-tarea-${task.id}`;

    const newSpanTaskText = document.createElement("span");
    newSpanTaskText.className = "task-text";
    newSpanTaskText.id = `task-text`;
    // newSpanTaskText.id = `task-text-${task.id}`;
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

const pushTaskCompleted = (): void => {
  const checkboxTask = document.getElementById(
    "checkbox-tarea"
  ) as HTMLInputElement;
  checkboxTask?.addEventListener("click", () => {
    const taskCompleted = document.getElementById(
      "task-text"
    ) as HTMLSpanElement;
    const itemCompleted = document.getElementById(
      "task-item"
    ) as HTMLDivElement;
    if (checkboxTask.checked) {
      taskCompleted.classList.add("task-completed");
      itemCompleted.classList.add("task-item-completed");
    } else {
      taskCompleted.classList.remove("task-completed");
      itemCompleted.classList.remove("task-item-completed");
    }
  });
};

// const pushBottonAddTask = (): void => {
//   const buttonAddTask = document.getElementById(
//     "addTaskButton"
//   ) as HTMLButtonElement;

//   buttonAddTask?.addEventListener("click", () => {
//     const newTaskName = getTaskOfInput();

// const changeIsCompletedProperty = (id: number, newTaskList: Task[]): Task[] => {
//   newTaskList.map((task) => {
//     if (task.id === id) {
//       return { ...task, isCompleted: !task.isCompleted };
//     }
//     return task;
//   });
// };

document.addEventListener("DOMContentLoaded", () => {
  pushBottonAddTask();
});
