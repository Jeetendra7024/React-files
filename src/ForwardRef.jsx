import { useRef } from "react";

const ForwardRef = () => {
  const InputRef = useRef(null);
  const UpdateInput = () => {
    InputRef.current.value;
    InputRef.current.focus();
    InputRef.current.style.color = "green";
  };
  return (
    <>
      <h2>Forward Ref</h2>

      <input type="text" ref={InputRef} />
      <br />
      <br />
      <button onClick={UpdateInput}>Updates Input Field</button>
    </>
  );
};
export default ForwardRef;
