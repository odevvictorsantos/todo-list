const inputText = document.getElementById("inputBox");
const taskList = document.getElementById("taskList");

function addTask(){
  if(inputText.value.trim() === ""){
    alert("You must add a text!");
  } else {
    if(verifyList(inputText.value)){
      alert("You might have already added this task!");
    }
    else{
      let newTask = document.createElement("li");
      let removeBtn = document.createElement("span");
      newTask.textContent = inputText.value;
      removeBtn.textContent = "×";
      newTask.appendChild(removeBtn);

      newTask.addEventListener("click", function(){
        newTask.classList.toggle("checked");
      });

      removeBtn.addEventListener("click", function(event){
        event.stopPropagation();
        newTask.remove();
      });

      taskList.appendChild(newTask);
      inputText.value = "";
      inputText.focus(); 
    }
  }
}

function verifyList(input){
  for(let item of taskList.children){
    if(item.textContent === input){
      return true;
    }
  }
  return false;
}

inputText.addEventListener("keydown", function(event){
  if(event.key === "Enter"){
    addTask();
  }
})