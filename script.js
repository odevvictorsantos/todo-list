const inputBox = document.getElementById("inputBox");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

let list = [];

// Carrega as tarefas assim que a página abre
loadTask();

inputBox.addEventListener("keydown", function(event){
  if(event.key === "Enter"){
    addTask(inputBox.value.trim());
  }
});

addButton.addEventListener("click", function(){
  addTask(inputBox.value.trim());
});

function addTask(mensagem){

  if(mensagem === ""){
    return;
  }

  list.push(mensagem);
  saveTask();

  const newTask = createTask(mensagem);
  taskList.appendChild(newTask);

  inputBox.value = "";
}

function createTask(mensagem){

  const newTask = document.createElement("li");
  newTask.textContent = mensagem;

  newTask.addEventListener("click", function(){
    newTask.classList.toggle("checked");
  });

  const removeBtn = document.createElement("span");
  removeBtn.textContent = "×";

  removeBtn.addEventListener("click", function(event){

    event.stopPropagation();

    // Remove do array
    list = list.filter(task => task !== mensagem);

    saveTask();

    newTask.remove();
  });

  newTask.appendChild(removeBtn);

  return newTask;
}

function saveTask(){
  localStorage.setItem("task", JSON.stringify(list));
}

function loadTask(){

  const savedTasks = localStorage.getItem("task");

  if(savedTasks){

    list = JSON.parse(savedTasks);

    for(const mensagem of list){

      const newTask = createTask(mensagem);

      taskList.appendChild(newTask);

    }

  }

}