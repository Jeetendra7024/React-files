import useRef from "react";

function PureFunction() {
    const count = useRef(0);
    console.log("Pure Function Rendered");
    return (
        <div>
            <h1>Pure Function Component</h1>
            <p>Count: {count.current}</p>
            <button onClick={() => count.current++}>Increment</button>
        </div>
    );
}