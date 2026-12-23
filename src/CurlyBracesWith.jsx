/*function CurlyBracesWith() {
  const name = "Jeetendra";
  const age = 25;
  return (
    <div>
      <h1>Hello {name}</h1>
      <p>You are {age} years old.</p>
    </div>
  );
}

export default CurlyBracesWith;
*/
/*
function Apple() {
  function Fruit() {
    return "Apple";
  }
  return <p>Fruit: {Fruit()}</p>;
}
export default Apple;
*/

// performing operations inside curly braces

function CurlyBracesWith() {
 function Operations(a, b, operator) {
     if (operator === "+") {
     return a + b;
     } else if (operator === "-") {
     return a - b;
     } else if (operator === "*") {
     return a * b;
     } else if (operator === "/") {
     return a / b;
     } else {
     return "Invalid operator";
     }
     return (
     <>
     <p>Result: {Operations(10, 5, "+")}</p>
     <p>Result: {Operations(10, 5, "-")}</p>
     <p>Result: {Operations(10, 5, "*")}</p>
     <p>Result: {Operations(10, 5, "/")}</p>
     </>
     );
}
}
export default CurlyBracesWith;










