function addtask(){
    const newtask=document.createElement("li");
    const tasklist=document.getElementById('tasklist');
    tasklist.appendChild(newtask);
    newtask.textContent=document.getElementById('task').value;
    document.getElementById('task').value="";
    deleteTask(newtask);
}

function deleteTask(newtask)
{
    const deleteBtn=document.createElement("button");
    deleteBtn.textContent="Delete";
    newtask.appendChild(deleteBtn);
    deleteBtn.onclick= function(){
        newtask.remove();
    }
}   