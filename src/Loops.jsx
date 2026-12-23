const UserData = () => {
  const UserName = ["Jeet", "Sam", "Peter", "Tim"];
  const CollegeData = ["NIT", "DU", "IIT", "RGPV"];
  const UserData = [
    { id: 1, name: "Jeet", age: 23, email: "Jeet@test.com" },
    { id: 2, name: "Sam", age: 25, email: "Sam@test.com" },
    { id: 3, name: "Peter", age: 23, email: "Peter@test.com" },
    { id: 4, name: "Tim", age: 21, email: "Tim@test.com" },
  ];

  return (
    <>
      <h1>User Data</h1>
      <h2>Dummy Data</h2>
      <table border="3">
        <thead>
          <tr>
            <td>Id:</td>
            <td>Name:</td>
            <td>Age:</td>
            <td>Email:</td>
          </tr>
          </thead>
          <tbody>
            {UserData.map((user) => {
              return (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.age}</td>
                  <td>{user.email}</td>
                </tr>
              );
            })}
          </tbody>
        
      </table>
    </>
  );
};

export default UserData;
