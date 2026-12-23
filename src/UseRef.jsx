import React, { useEffect, useRef, useState } from "react";

// function UseRef() {
//   const [counter, setCounter] = useState(0);
//   const [data, setData] = useState(0);

//   useEffect(() => {
//     counterFunction();
//   }, [counter]);

//   useEffect(() => {
//     callonce();
//   }, [data]);

//   const counterFunction = () => {
//     console.log("Counter Function Called");
//   };

//   const callonce = () => {
//     console.log("Call Once Function Called");
//   };

//   return (
//     <>
//       <h1>UseRef Component</h1>

//       <h2>Counter: {counter}</h2>
//       <h2>Data: {data}</h2>
//       <button onClick={() => setCounter(counter + 1)}>
//         Increment Counter: {counter}
//       </button>
//       <hr />
//       <button onClick={() => setData(data + 1)}>Increment Data: {data}</button>
//     </>
//   );
// }

// export default UseRef;

// UNCONTROLLED COMPONENT IN USEREF

function UserRef2() {
  const UserRef = useRef();
  const PasswordRef = useRef();

  const HandleForm = (event) => {
    event.preventDefault();
    const User = document.querySelector("#user").value;
    const password = document.querySelector("#password").value;
    console.log( "HandleForm",User, password);
  };

  const HandleFormRef = (event) => {
    event.preventDefault();

    const User = UserRef.current.value;
    const password = PasswordRef.current.value;
    console.log("HandleFormRef", User, password);
  };

  return (
    <>
      <h1>UnControlled Component</h1>
      <form action="" method="post" onSubmit={HandleForm}>
        <input type="text" id="user" placeholder="Enter User Name" />
        <br />
        <br />
        <input
          type="password"
          id="password"
          placeholder="Enter Your Password"
        />
        <br />
        <br />
        <button>Submit</button>
      </form>

      <hr />
      <hr />

      <h1>UnControl Component with UseRef</h1>
      <form action="" method="post" onSubmit={HandleFormRef}>
        <input
          type="text"
          ref={UserRef}
          id="userref"
          placeholder="Enter User Name"
        />
        <br />
        <br />
        <input
          type="password"
          ref={PasswordRef}
          id="passwordref"
          placeholder="Enter Your Password"
        />
        <br />
        <br />
        <button>Submit with ref</button>
      </form>
    </>
  );
};

export default UserRef2;
