import "./App.css";
import Navbar from "./Navbar";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Sidebar from "./Sidebar";
import Herosection from "./Pages/HeroSection";
import BuyingPage from "./Pages/buyingpage";
import Layout from "./Layout/Layout";


function App() {
  return (
    <>
      <Router>
        <BuyingPage />
        <Routes>
          <Route path="/" element={<Home />} />
          
        </Routes>
      </Router>
    </>
  );
}

export default App;
