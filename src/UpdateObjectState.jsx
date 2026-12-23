import { useState } from "react"

export const UpdateObject = () => {

     const [data,setData] = useState({
          name:'Jeetu', email:'jass@gmail.com',address:{city: 'delhi'}
     });

     // Update Name
     const updateName = (value) => {setData({...data,name:value})};

     // Update City
     const updateCity = (city) => {
          console.log(data);
          setData({...data,address:{...data.address,city:city}});
     }
 
     return(
          <>
          <h1>Update objects in State</h1>
          <input type="text" onChange={(event)=>updateName(event.target.value)} placeholder="Update name"/>
          <br /><br />
          <input type="text" onChange={(event)=>updateCity(event.target.value)} placeholder="Update city"/>
          <h2>Name:{data.name}</h2>
          <h2>City:{data.address.city}</h2>
         
          
          </>
     )
}