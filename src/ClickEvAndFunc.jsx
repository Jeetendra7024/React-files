//Using Normal Function
function ClickEvAndFunc() {
     function Callfun(){
          alert("Button Clicked");
     }
     return (
          <>
          <h1>Click Event and Function</h1>
          <img src="image.png.jpg" alt="IMAGE" />
          <ul>
            <li>Item 1</li>
            <li>Item 2</li>
            <li>Item 3</li>
          </ul>

          <button onClick= {Callfun}>Click Me</button>


          </>
     )
}

//export default ClickEvAndFunc;


//Using Arrow Function
function ClickEvAndFunc() {
     const Callfun = () => {
          alert("Button Clicked");
     };
     return(
          <>
          <h1>Click Event and Function</h1>
          <button onClick= {Callfun}>Click Me</button>
          </>
     )
}

// export default ClickEvAndFunc;

// Using Inline Arrow Function with parameter
function ClickEvAndFunc() {
     const Callfun = (name) => {
          alert(`Button Clicked by ${name}`);
     };
     return (
          <>
          <h1>Click Event and Function</h1>
          <button onClick= {() => Callfun("Jeet")}>Click Me</button>
          </>
     )
} 

export default ClickEvAndFunc;