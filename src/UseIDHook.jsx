import { useId } from "react"




export const UserID = () => {
const User = useId();


     return(
          <>
       <form action="">
          <label htmlFor={User+"name"}>Name: </label>
          <input type="text" id={User+"name"} placeholder="Enter Your Name"/> <br /><br />

          <label htmlFor={User+"password"}>Password: </label>
          <input type="password" id= {User+"password"} placeholder="Enter Your Password"/> <br/> <br />

          <label htmlFor={User+"skills"}>Skills: </label>
          <input type="checkbox" id={User+"skills"} placeholder="Enter skills"/> <br /><br />

          <label htmlFor={User+"terms"}>Terms and Conditons</label>
          
          </form>          
          
          
          
          
          
          
          </>
     )

}