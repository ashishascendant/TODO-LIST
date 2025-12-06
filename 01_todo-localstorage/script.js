document.addEventListener("DOMContentLoaded", ()=> {
    // there can be any error in loading the page so once the page is loaded then only do the work.
    // you have to grab the input,button,and the unordered list

const container= document.getElementById("todo-input")
const inputcontainer= document.getElementById("add-task-btn")
const unorderlist= document.getElementById("todo-list")

const taskarr= JSON.parse(localStorage.getItem("tasks"))/*parse convert back the data type in its original form */ || [] 
// this above line saves the last task also in the array and then the code below to run and add the task you written as the new task in the input.

document.addEventListener("click", ()=>{
    // first get the input value and check if its empty or not
    const inputvalue= container.Value.trim();//.value works only on the input element revise the form manipulation
    if(inputvalue==="") return;
    const tasks={
       id : Date.now(),
       text:inputvalue,
       completed:false
    }
    taskarr.push(tasks)
    savetask();
    inputvalue="";// clears the input for the next input value.

})

function savetask(){
    localStorage.setItem("tasks",JSON.stringify(taskarr))//value cannot get the other data type so you have to convert the array into the string. 
    // it rewrites the stored data again means it deletes than rewrite the whole data again.
}


})