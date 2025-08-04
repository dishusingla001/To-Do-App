const mainTodoElem = document.querySelector('.todo-lists-elem');
const inputvalue = document.getElementById('inputtext');
const addButton = document.getElementById('addbtn')

// this will get the data from localstorage
const gettodolistfromLocal = () => {
  return JSON.parse(localStorage.getItem("list"));
}
// this is the TODOLIST in which localstorage data is stored
let todolist = gettodolistfromLocal() || [] ;

// this create a div of new added task and delete button and then add in the maintodoElem 
const addtodoDynamic = (currEle) => {
  console.log("Run");
  const div = document.createElement('div');
  div.classList.add('main_to_do_div');
  div.innerHTML = `<li>${currEle}</li> <button class="deletebtn">Delete</button>`;
  console.log(div);
  mainTodoElem.appendChild(div);
  inputvalue.value="";
}
// this will delete the element from the localstorage
const DeleteElement = (e) => {
  const removeEle = e.target;
  let getlistToRemove = removeEle.previousElementSibling.textContent;
  const parentEle = removeEle.parentElement; 
  console.log(parentEle);
  todolist=todolist.filter((val)=>{
    return val!==getlistToRemove;
  });
  console.log(todolist);
  localStorage.setItem("list",JSON.stringify(todolist));
  parentEle.remove();
}
// this will call the delete function when we click on the delete button
mainTodoElem.addEventListener('click',(e)=>{
  if(e.target.classList.contains('deletebtn')){
    e.preventDefault();
    DeleteElement(e);
  }
});
// this will add the inputfield data to the localstorage and list
const AddTODOLIST = (event) => {
  event.preventDefault();

  const data = inputvalue.value.trim();
  inputvalue.value==""
  if(!todolist.includes(data) && data!==""){
    console.log("find");
      todolist.push(data);
      todolist=[ ... new Set(todolist)];
      localStorage.setItem("list",JSON.stringify(todolist));
      addtodoDynamic(data);
  }
}

// this fucntion show the alredy contained data of the list
const showtoDO = () => {
  console.log(todolist);
  todolist.forEach((val)=>{
    addtodoDynamic(val);
  })
};

showtoDO();
// this is the call of the addtodolist
addButton.addEventListener('click',(e)=>{
  AddTODOLIST(e);
});

