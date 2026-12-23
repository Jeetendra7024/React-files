import { useState } from "react"

const AddUser = (DisplayUser) => {
const [user,setUser] = useState('');

return(
<>
<h1>Add User</h1>
<input type="text" onChange={(event)=>setUser(event.target.value)} placeholder="Enter User Name" />
<br /><br />
<h2>{user}</h2>
<br />
<h2>{setUser}</h2>
</>
 )
}

export default AddUser;