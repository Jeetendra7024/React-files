import { useState } from "react";

const AddNewUsers = () => { 
     const [users,setUsers] = useState([]);
     const [user,setUser] = useState('');

     const HandleAddUsers = () => {
          setUsers([...users,user])
     }

     const total = users.length;
     const last = users[users.length-1];
     const unique = [...new Set(users)].length;

     return(
<>
<h2>Total User: {total}  </h2>
<h2>Last User: {last} </h2>
<h2>Unique Total User: {unique}</h2>

<input type="text" onChange={(event)=>setUser(event.target.value)} placeholder="Add New User"/>
<br/><br/>
<button onClick={HandleAddUsers}>Add User </button>

{users.map((item,index) => ( <h4 key={index}> {item} </h4> ))}

</>
)

};

export default AddNewUsers;
