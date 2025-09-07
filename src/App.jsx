

import { useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
  const myref=useRef();
  const [count,setcount]=useState(0);
  const prevcount=useRef();

  useEffect(()=>{
    prevcount.current=count;
  },[count]);


  function handler(){
    console.log(myref.current);
    myref.current.style.color="red";
    myref.current.focus();
  }
 
  return (
    <>
     <div>
      <h1>current value: {count}</h1>
      <h1>previous value: {prevcount.current}</h1>
      <button onClick={()=>setcount(count+1)}>setcount</button>
      
     </div>
     <input type="text" ref={myref} />
     <button onClick={handler}>click</button>
    </>
  )
}

export default App
