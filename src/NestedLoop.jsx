const NestedLoop = () => {
  const CollegeData = [
    {
      Names: "TET Alwar",
      City: "Alwar",
      Websites: "https://www.iet.ac.in/",
      Student: [
        { id: 1, name: "Jeet", age: 23, email: "Jeet@test.com" },
        { id: 2, name: "Sam", age: 25, email: "Sam@test.com" },
        { id: 3, name: "Peter", age: 23, email: "Peter@test.com" },
        { id: 4, name: "Tim", age: 21, email: "Tim@test.com" },
      ],
    },
    { id: 1, name: "Jeet", City: "delhi", email: "Jeet@test.com" },
    { id: 2, name: "Sam", City: "Rajsthan", eamil: "Sam@test.com" },
    { id: 3, name: "Peter", City: "Agra", eamil: "Peter@test.com" },
    { id: 4, name: "Tim", City: "Meerut", eamil: "Tim@test.com" },
  ];

  return (
    <>
      <h2>Reuse Component in Nested loops</h2>
      
      {CollegeData.map((college,index)=>
      <div key= {index}>
            <h3>{college.Name}</h3>
            <h3>{Student.City}</h3>
            <h3>{college.email}</h3>
      </div>
     )}


    </>
  );
};

export default NestedLoop;
