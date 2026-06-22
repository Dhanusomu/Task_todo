import React,{useState} from 'react'

export const Taskhome = () => {
    const [task,setTask] = useState("");
    const [name,setName] = useState("");
    const [dueDate,setDueDate] = useState("");

    function handletask(){
        fetch("http://localhost:8080/addtask",{
            method:"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify({task:task, name:name, dueDate:dueDate})
        })
        .then((res)=>res.json())
        .then((data)=>alert(data))
    }
    function handleViewTask(){
        fetch("http://localhost:8080/viewtask")
        .then((res)=>res.json())
        .then((data)=>alert(data))
    }
  return (
    <div style={{textAlign:"center",marginTop:"50px"}}>
        <input type="text" placeholder="Enter your task" value={task} onChange={(e)=>setTask(e.target.value)}></input><br/>
        <input type="text" placeholder="name" value={name} onChange={(e)=>setName(e.target.value)}></input><br/>
        <input type="date" placeholder="Enter due date" value={dueDate} onChange={(e)=>setDueDate(e.target.value)}></input><br/>
        <button onClick={handletask} style={{marginTop:"20px",width:"100px",height:"30px"}}>Add Task</button><br/>
        <button onClick={handleViewTask} style={{marginTop:"20px",width:"100px",height:"30px"}}>View Task</button>
    </div>
  )
}
    
