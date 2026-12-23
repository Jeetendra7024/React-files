import {useState,useTransition} from "react";

  export default function UseTransition() {
    const [isPending, startTransition] = useTransition();
    const [count, setCount] = useState(0);

     const handleClick = () => {startTransition(async() => {
            await new Promise(resolve => setTimeout(resolve, 2000));

            setCount(prevCount => prevCount + 1);
        });
     }
     return (
          <>
          <h1>useTransition hook in react</h1>
          
          {isPending ? <p>Loading...</p> : <p>Count: {count}</p>}

          <button disabled={isPending} onClick={handleClick}>
            Increment Count
          </button>

          </>
     )
}
