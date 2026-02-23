import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./component/navbar";
import './App.css';
import Home from "./pages/home";
import About from "./pages/om";
import Login from "./pages/login";
import Register from "./pages/register";
import MinSide from "./pages/minside";

function App() {
  const [isLoggedin, setLoggedIn] = useState(false); 
  return (
    <Router>
      <Navbar isLoggedIn={isLoggedin} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login setLoggedIn={setLoggedIn} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/about" element={<About />} />
        <Route path="/minside" element={<MinSide />} />
      </Routes>
    </Router>
  );
}
export default App