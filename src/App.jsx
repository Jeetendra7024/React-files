
import { Home, About } from "./React-Router";

function App() {

  return (
    <>
      <h1>Main App Component</h1>
 <BrowserRouter>
            <nav>
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
            </nav>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
            </Routes>
        </BrowserRouter>
     
  </>
  );
}

export default App;
