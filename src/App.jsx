import React, { useState } from "react";
function App(){
  const [count,setCount]= useState(0)
  const increase=()=>{
    setCount(count+1)
  }
  const decrease = ()=>{
    setCount(count-1)
  }
  const reset = ()=>{
    setCount(0)
  }
  return(
    <>
    <div>
    <h1 className="text-2xl font-bold text-center mt-15">Simple Counter App</h1>
    <h2  className="text-2xl font-bold text-center mt-5">{count} </h2>
    </div>
    <div className="flex justify-center items-center flex-col gap-5 mt-6">
    <button onClick={increase} className="text-2xl font-bold bg-blue-400 rounded-2xl py-1 px-4 ">Increase</button>
    <button onClick={decrease} className="text-2xl font-bold bg-blue-400 rounded-2xl py-1 px-4 ">Decrease</button>
    <button onClick={reset} className="text-2xl font-bold bg-blue-400 rounded-2xl py-1 px-4 ">Reset</button>
    </div>
    </>
  )
}
export default App








