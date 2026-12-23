function Todo(){
     function callfun(){
        alert("Hello from Todo Component");
     }
    return(
        <>
        <h1>Todo Component</h1>
        <img src="" alt="photo" className="photo" />
        
        <ul>
          <li>invent new traffic rules</li>
          <li>create new parking zones</li>
          <li>develop better road signs</li>
          <li>improve public transportation</li>
        </ul>
<button onClick={callfun}>Click Me</button>
        </>
    )
}

export default Todo;