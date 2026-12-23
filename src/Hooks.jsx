// import {useState,useEffect} from 'react';

import { useEffect } from "react";


// const Hooks = () => {
// //   console.log("Hooks Component Rendered");
//  const [counter,setCounter] = useState(0);

//   useEffect (() => {
//      console.log("Count Changed",counter);
//   }, [counter]);

//   return (
//     <>
//       <h1>UseEffect Hooks in React JS</h1>
//          <h2>{counter}</h2>
//          <button onClick={()=>setCounter(counter+1)}>Increase</button>
//     </>
//   )
// };
// export default Hooks;




const Hooks = () => {

  const HandleCounter = () => {
    console.log("Handle Counter Called");
  }
  useEffect(() => {
      HandleCounter();
  },[]);
  return (
    <>    
      <h1>Hooks Component</h1>
      
    </>
  )
};
export default Hooks;










