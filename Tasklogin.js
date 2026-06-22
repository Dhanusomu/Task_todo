import React,{useState} from 'react'
import { Taskhome } from './Taskhome';
export const Tasklogin = () => {
    const [log, setLog] = useState(false);
    function handleClick(){
        if(document.getElementById("user").value==="mybatch" && document.getElementById("pswd").value==="happy@143"){
            setLog(true);
            return (alert("Login successful!"));

        } else {
            alert("Invalid credentials!");
        }
    }
    if(log)
        return (<Taskhome />);
  return (
    <div style={{textAlign:"center",marginTop:"50px"}}>
        <h1>Task login page</h1>
        <input type="text" placeholder='Username' id="user"></input>
        <br/>
        <input type="password" placeholder='Password' id="pswd"></input>
        <br/>
        <button onClick={handleClick} style={{marginTop:"20px",width:"100px",height:"30px",backgroundColor:"pale green",color:"Green"}}>Login</button>
    </div>
  )
}
