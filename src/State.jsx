  import { use, useState } from "react"
  
  // State is a special function in React that allows us to manage and update data within a component. It enables us to create dynamic and interactive user interfaces by allowing components to re-render when the state changes. State is typically used to store and manipulate data that can change over time, such as user input, API responses, or any other data that affects the rendering of the component. By using state, we can create responsive and interactive applications that provide a better user experience.

  function UserState(){
     // useState is a hook in React that allows us to add state to functional components.
     // using state in diffrent componenet and update the state value and display it on the screen. 
     const [count, setCount] = useState(0);
     const [name, setName] = useState("Jeetendra");

     // use usestate in your componenet and create a button to update the state value and display it on the screen.
     const [fruit,setFruit] = useState("Apple");
     const handleChange = () =>{
          setFruit("Mango");
     }
     return(
          <>
           <h1>State in React</h1>
          <h2>Count: {count}</h2>
          
          <button onClick={()=> setCount(count+1)}>Increment</button><br /><br />
          <button onClick={()=> setCount(count-1)}>Decrement</button>

          <br /><br />
          <h2>Name: {name}</h2>
          <button onClick={()=> setName(name + " Ahirwar")}>Add</button> 

          <h1>Fruit: {fruit}</h1>
          <button onClick={handleChange}>Change Fruit</button>

            </>
     )
  }

     export default UserState;