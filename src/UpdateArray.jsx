import { useState } from "react"


export const UpdateArray = () => {
const [data,setData] = useState(['jeetu','sam','daven','peter','jason']);
const [details,setDetails] = useState([{name:'jeetu',age:'23'},{name:'sam',age:'24'},{name:'daven',age:'25'},{name:'peter',age:'26'},{name:'jason',age:'27'}]);

const updateName = (name) => {
     data[data.length-1]=name;
     console.log(data);
     setData([...data])
}

const updateAge = (age) => {
     details[details.length-1].age = age;
     console.log(details);
     setDetails([...details])
     
}
     return(
          <>
          <h1>Updating Array in State</h1>

          <input type="text" onChange={(event)=>updateName(event.target.value)} placeholder="Update Name" />
          {data.map((item,index) => (<h2 key={index}> {item} </h2>))} <br />

          <input type="text" onChange={(event)=>updateAge(event.target.value)} placeholder="Update Age" />
          {details.map((item,index) => (<h3 key={index}> {item.name},{item.age} </h3>))}
          
          </>
     )
}