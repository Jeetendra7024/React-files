import React from "react";
import { useFormStatus } from "react-dom";

function UseForms() {
  const HandleSubmit = async () => {
    await new Promise((res) => setTimeout(res, 5000));
    console.log("Form has been submitted successfully");
  };

  const CustomerForm = () => {
    const { pending, data, method } = useFormStatus();
    console.log(pending, data, method);

    return (
      <>
        <input type="text" placeholder="Enter Name" />
        <br />
        <br />
        <input type="password" placeholder="Enter Password" />
        <br />
        <br />
        <button disabled={pending}>
          {pending ? "Submitting..." : "Submit"}
        </button>
      </>
    );
  };
  return (
    <>
      <h1>UseForm Status Hooks in React Js 19</h1>

      <form action={HandleSubmit} method="post">
        <CustomerForm />
      </form>
    </>
  );
}

export default UseForms;
