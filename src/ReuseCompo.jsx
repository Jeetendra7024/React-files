const User = () => {

  const UserData = [
    { id: 1, name: "Jeet", age: 23, email: "Jeet@test.com" },
    { id: 2, name: "Sam", age: 25, email: "Sam@test.com" },
    { id: 3, name: "Peter", age: 23, email: "Peter@test.com" },
    { id: 4, name: "Tim", age: 21, email: "Tim@test.com" },
  ];
  return (
  <>
  <h1>ReUse Component</h1>
  {UserData.map((user) => {
    return (
      <div key={user.id}>
        <h2>{user.name}</h2>
        <p>{user.email}</p>
      </div>
    );
  })}  
  </>
  );
};
export default User;