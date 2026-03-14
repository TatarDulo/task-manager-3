// менеджер задач 2
let tasks = [];
let completedTaskCount = 0;

function showTask() {
  let count = 1

  tasks.forEach((task) => {
    console.log(`--Задача номер ${count}--`)
    
    Object.entries(task).forEach(([key, value]) => {
      console.log(`${key}: ${value}`)
    })

    console.log("-".repeat(String(tasks[0].createdDate).length + 13))
    count++
  })
}

function setTask(title, description) {
  const task = {
    title: title,
    description: description,
    isComplete: false,
    createdDate: new Date(),
    completeDate: null,
  };

  tasks.push(task);
}

function completeTask(index) {
  const currentTask = tasks.at(index)

  if (currentTask.isComplete !== true) {
    currentTask.isComplete = true
    currentTask.completeDate = new Date()
    completedTaskCount++
  }
}

function deleteTask(index) {
  if (tasks[index].isComplete === false) {
    if (confirm("Таска еще не выполнена, удалить ?")) {
      tasks.splice(tasks[index], 1);
    }
  } else {
    tasks.splice(tasks[index], 1);
  }
}

function clearTask() {
  tasks.length = 0;
}

// Менеджер задач 3
function getTaskDescription() {
  return tasks.map(({description}) => description)
}

function getLongTasks() {
  return tasks.filter(({title, description}) => (title.length > 10) || (description.length > 10))
}

function getTaskByDateRange(startDate, endDate, isComplete = false) {
  // не получилось решить :(
}

function clearShortTask() {
  tasks = tasks.filter(({title, description}) => title.length >= 5 && description.length >= 5)
}

function updateTitle(index, newTitle) {
  tasks[index].title = newTitle
}