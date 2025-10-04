import React,{useState} from "react"

function TodoList(){

    const[task,setTask] = useState(["Make a cake","Play pes"]);
    const[newTask,setnewTask] = useState("");

    function handleChange(event){
        setnewTask(event.target.value);
    }

    function addValue(){
        if(newTask.trim() !== ""){
          setTask( [...task,newTask]);
          setnewTask("");
        

        }
    }
    function deleteTask(index){
        const updateTask = task.filter((_,i) => index !== i);
        localStorage.setItem("myTask",JSON.stringify(task));
        setTask(updateTask);

    }
    function moveUp(index){
        if(index > 0){
            const updateTasks = [...task];
             [updateTasks[index],updateTasks[index-1]] = [updateTasks[index-1],updateTasks[index]];
            setTask(updateTasks);
        }
    }
    function moveDown(index){
        if(index < task.length -1 ){
             const updateTasks = [...task];
             [updateTasks[index],updateTasks[index+1]] = [updateTasks[index+1],updateTasks[index]];
            setTask(updateTasks);
        }
    }


    return(
        <>
        <div className="todo">
            <h1>Todo</h1>
        <p>Do Work efficiently</p>
        <input type="text" 
        placeholder="Enter the task"
        onChange={handleChange} 
        value={newTask}/>
        <button onClick={addValue}>Add Task</button>
        <ul>
            {task.map((task,index) => <li key={index}>
                <span>{task}</span>
                <button onClick={() =>deleteTask(index)}><i class="ri-delete-bin-6-fill"></i></button>
                <button onClick={() => moveUp(index)}><i class="ri-arrow-up-line"></i></button>
                <button onClick={() => moveDown(index)}><i class="ri-arrow-down-line"></i></button>
            </li>)}
        </ul>
        </div>
        </>
    )
}
export default TodoList