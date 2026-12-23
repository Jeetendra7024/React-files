import { memo, useActionState } from "react";

export const UseAction = () => {
  const handleSubmit = async (previousData, formData) => {
    let name = formData.get("name");
    let password = formData.get("password");

    await new Promise((res) => setTimeout(res, 2000));
//     console.log("handleSubmit called", name, password);

    if (name && password) {
      return { message: "Data submitted", name, password };
    } else {
      return { error: "Faild to submit , Enter proper data", name, password };
    }
  };

  const [data, action, pending] = useActionState(handleSubmit, undefined);
//   console.log(data);

  return (
    <>
      <h1>UseActionsState Hooks in React JS</h1>
      <form action={action}>
        <input
          type="text"
          defaultValue={data?.name}
          name="name"
          placeholder="Enter name"
        />
        <br />
        <br />
        <input
          type="password"
          defaultValue={data?.password}
          name="name"
          placeholder="Enter password"
        />
        <br />
        <br />
        <button disabled={pending}>Submit data</button>
      </form>
      {data?.error && <span style={{ color: "red" }}> {data?.error} </span>}

      {data?.message && <span style={{ color: "green" }}>{data?.message}</span>}
      <h3>name:{data?.name}</h3>
      <h3>{data?.password}</h3>
    </>
  );
};
