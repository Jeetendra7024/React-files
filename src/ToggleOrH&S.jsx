import { useState } from "react";

function ToggleOrHAndS(){
     // Toggle text or Hide and Show text using useState hook in React.
    const [Display, setDisplay] = useState(true);
    
     // Toggle a Component in React using useState hook.
     const [Show, setShow] = useState(true);

     return(
          <>

          <h1>Toggle or Hide and Show</h1>
          {Display ? <h2>Display is ON</h2> : <h2>Display is OFF</h2>}
          <button onClick={() => setDisplay(!Display)}>Toggle Display</button> 
            
          <h1>Toggle a Component</h1>
          {Show && <h2>This is a Toggle Component</h2>}
          <button onClick={() => setShow(!Show)}>Toggle Component</button>
          {Show ? <h2>Component is Visible</h2> : <h2>Component is Hidden</h2>}

          </>
     );
}

export default ToggleOrHAndS;