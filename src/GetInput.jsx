import React, { useState } from "react";

export function GetInput(props) {
  const [value, setValue] = useState();
  return (
    <>
      <h1>Get Input Field value</h1>

      <input
        type="text"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Enter User Name"
      />

     <h1>How to clear input field value</h1>
     <button onClick={() => setValue("")}>Clear Input</button>


    </>
  );
}
