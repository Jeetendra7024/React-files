// Counter component with multiple conditional rendering
import React, { useState } from "react";

function MultiCondiRend() {
    const [count, setCount] = useState(0);
     return(
    <>
    <h1>Count: {count}</h1>
    <button onClick={() => setCount(count + 1)}>Increment</button>
     <br /><br />
{
          count === 0 ? <h2>Condition 0</h2> :
          count === 1 ? <h2>Condition 1</h2> :
          count === 2 ? <h2>Condition 2</h2> :
          count === 3 ? <h2>Condition 3</h2> :
          count === 4 ? <h2>Condition 4</h2> :
          count === 5 ? <h2>Condition 5</h2> :
          <h2>Count is greater than 5</h2>
}
     
    
    
    </>


     )
}
export default MultiCondiRend;