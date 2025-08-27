import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/ER";
import Products from "./components/Inserts";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="container">
        <div className="buttons">
          <Link to="/" className="btn">Home</Link>
          <Link to="/about" className="btn">Modelo ER</Link>
          <Link to="/products" className="btn">Inserts</Link>
        </div>

        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
