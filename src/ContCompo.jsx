import { useState } from "react";

export function Form() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <>
      <h1>Form Component</h1>
      <form action="" method="get">
        <input
          type="text"
          placeholder="Enter Name"
          onChange={(Event) => setName(Event.target.value)} value={name}
        />
        <br />
        <br />
        <input
          type="email"
          placeholder="Enter Email"
          onChange={(Event) => setEmail(Event.target.value)} value={email}
        />
        <br />
        <br />
        <input
          type="password"
          placeholder="Enter Password"
          onChange={(Event) => setPassword(Event.target.value)} value={password}
        />
        <br />
        <br />

        <button>Submit</button>
        <button
          onClick={() => {
            setName("");
            setEmail("");
            setPassword("");
          }}
        >
          Clear
        </button>
        <h1>Name: {name}</h1>
        <h1>Email: {email}</h1>
        <h1>Password: {password}</h1>
      </form>
    </>
  );
}
