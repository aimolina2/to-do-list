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

const createTaskList = (tasks: Task[]): void => {
  const taskList = document.getElementById("task-list") as HTMLDivElement;
  taskList.innerHTML = "";

  tasks.map((task: Task, index: number) => {
    const newTaskItem = document.createElement("div");
    newTaskItem.className = "task-item";
    newTaskItem.id = `task-item`;

    const newTaskToDo = document.createElement("div");
    newTaskToDo.className = "task-to-do";

    const newInputCheckbox = document.createElement("input");
    newInputCheckbox.type = "checkbox";
    newInputCheckbox.name = "todo-tarea";
    newInputCheckbox.id = `checkbox-tarea`;
    newInputCheckbox.checked = task.isCompleted;
    newInputCheckbox.addEventListener("click", () => {
      task.isCompleted = !task.isCompleted;
      if (task.isCompleted) {
        newSpanTaskText.classList.add("task-completed");
        newTaskItem.classList.add("task-item-completed");
      } else {
        newSpanTaskText.classList.remove("task-completed");
        newTaskItem.classList.remove("task-item-completed");
      }
    });

    const newSpanTaskText = document.createElement("span");
    newSpanTaskText.className = "task-text";
    newSpanTaskText.id = `task-text`;
    newSpanTaskText.textContent = task.name;

    if (task.isCompleted) {
      newSpanTaskText.classList.add("task-completed");
      newTaskItem.classList.add("task-item-completed");
    }

    const newButtonDeleteTask = document.createElement("button");
    newButtonDeleteTask.className = "icon-delete-task";
    newButtonDeleteTask.id = `icon-delete-task-${index}`;
    newButtonDeleteTask.addEventListener("click", () => {
      deleteTask(task.id);
    });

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

const deleteTask = (id: number): void => {
  tasks = tasks.filter((t) => t.id !== id);
  createTaskList(tasks);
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
