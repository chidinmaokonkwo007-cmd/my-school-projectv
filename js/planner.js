let tasks = [];

function addTask(){

let input = document.getElementById("taskInput");

let task = input.value.trim();

if(task===""){
alert("Please enter a task.");
return;
}

tasks.push(task);

displayTasks();

input.value="";

}

function displayTasks(){

let list = document.getElementById("taskList");

list.innerHTML="";

tasks.forEach(function(task,index){

let li=document.createElement("li");

li.innerHTML=`

<span>${task}</span>

<div>

<button onclick="completeTask(this)">
Completed
</button>

<button onclick="deleteTask(${index})">
Delete
</button>

</div>

`;

list.appendChild(li);

});

}

function completeTask(button){

let task=button.parentElement.parentElement;

task.classList.toggle("completed");

}

function deleteTask(index){

tasks.splice(index,1);

displayTasks();

}