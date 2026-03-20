import React, { useEffect, useState } from 'react'

function App() {
  //create usestate to store the data
  const [tasks,settasks] = useState([]);
  const [input,setInput] = useState('');

  useEffect(()=>{
  const storeddata = localStorage.getItem("tasks")
  if(storeddata){
    settasks(JSON.parse(storeddata));
  }
  },[]) 

  useEffect(()=>{
    localStorage.setItem('tasks',JSON.stringify(tasks))
  },[tasks])

  //add button
  const add =()=>{
    if(input.trim()=="") return;
    settasks([...tasks,input])
    //clear the input field
    setInput("")
  }

  //delete button
  const del =(id)=>{
    const new_task = tasks.filter((_,i)=> i!== id)
    //store the new data other then deleted once
    settasks(new_task)
  }


  return (
    <div className='h-screen flex flex-col justify-center items-center
    gap-4 bg-gradient-to-r from-orange-400 to-emerald-200'>
       <h1 className='
      text-3xl font-extrabold
      text-center'>ToDo</h1>
      <input type="text" value={input} id='input'
       onChange={(e)=>setInput(e.target.value)}
       className='border rounded-lg p-[3px]'/>
       <button onClick={add} 
       className='border p-[5px] bg-black text-white 
       rounded-lg w-10 text-center'>Add</button>

       {/*show the list of item*/}
       {tasks.map((task,index)=>(<ul key={index}>
        <li className='
        font-bold text-xl' >{task} <button onClick={()=>del(index)}
          className='ml-2 p-[2px] text-[15px] bg-black rounded-lg text-white'>Delete</button></li> 
       </ul>))}
    </div>
  )
}

export default App