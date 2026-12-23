// Work with Objects
/*function Objects(){
const UserObj = {
     name :"jeet",
     emails:"jeet@test.com",
     age:23,
};
return(
<>
<h1>{UserObj.name}</h1>
<h1>{UserObj.emails}</h1>
<h1>{UserObj.age}</h1>
</>
);
}
export default Objects;*/

// Work with Arrays
// function UserObj(){
// const users = [
//     {id:1, name:"jeet", email:"jeet@test.com"},
//     {id:2, name:"rahul", email:"abhi@test.com"},
//     {id:3, name:"suresh", email:"suresh@test.com"},
// ];
// return(
// <>
// <h1>User Objects</h1>
// {users.map(user => (
//   <div key={user.id}>
//     <h2>{user.name}</h2>
//     <p>{user.email}</p>
//   </div>
// ))}
// </>
// );
// }
// export default UserObj;


function UserArrays(){
const users = [
    {id:1, name:"jeet", email:"jeet@test.com"},
    {id:2, name:"rahul", email:"abhi@test.com"},
    {id:3, name:"suresh", email:"suresh@test.com"},
];
return(
  <>
  <h1>User Arrays</h1>
  {users.map(user => (
    <div key={user.id}>
      <h2>{user.name.charAt(0).toUpperCase() + user.name.slice(1)}</h2>
      <p>{user.email}</p>
    </div>
  ))}
  </>
);
}
export default UserArrays;