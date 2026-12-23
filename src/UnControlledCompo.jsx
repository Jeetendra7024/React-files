import { useRef } from "react";


export function UnControlledCompo() {
     const userRef = useRef();
     const passwordRef = useRef();

     const handleForm = (event) => {event.preventDefault();
          const user = document.querySelector("#user").value;
          const password = document.querySelector("#password").values;
          
          console.log(user,password);
     }
     
     const handleFormRef = (event) => {event.preventDefault();
          const user = userRef.current.value
          const password = passwordRef.current.value
          
          console.log("handleFormRef",user,password);
     }
     
     return (
          <>
       <h1>Uncontrolled Componenet</h1>

      <form action="" method="post" onSubmit={handleForm}>
          <input type=" text" id="user" placeholder="Enter your name"/>
          <br /><br />

          <input type="text" id="password" placeholder="Enter your password"/>
          <br /><br />

          <button>Submit</button>
      </form>
<hr />
   <h1>Uncontrolled Componenet with useref</h1>
      <form action="" method="post" onSubmit={handleFormRef}>
          <input type=" text" id="user" ref={userRef} placeholder="Enter your name"/>
          <br /><br />

          <input type="text" id="password" ref={passwordRef} placeholder="Enter your password" />  
          <br /><br />

          <button>Submit with ref</button>
          </form>
          </>
     );

};