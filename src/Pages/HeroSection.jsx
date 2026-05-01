import '../App.css';
import { useState } from "react";
import { FaSearch } from "react-icons/fa";

const Herosection = () => {
 const [location, setLocation] = useState("All Nigeria");
  const [query, setQuery] = useState("");


    return (
      <div className="Hero">
        <h2 className="what">What are you looking for ?</h2>
      
      <div className="search-bar">

  <select className="location"
    value={location}
    onChange={(e) => setLocation(e.target.value)}
  >
    <option>All Nigeria</option>
    <option>Lagos</option>
    <option>Abuja</option>
    <option>Calabar</option>
    <option>Capetown</option>
    <option>America</option>
    <option>Benin</option>
    <option>Korea</option>
    <option>China</option>
    <option>Zamfara state</option>
    <option>Ogun state</option>
    <option>Oyo state</option>
    <option>Enugu</option>
    <option>Paris</option>

  </select>

  <div className="input-box">
    <input
      type="text"
      placeholder="I am looking for..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
    />

   <span className="icon">
  <FaSearch />
</span>
      </div>
      </div>
      </div>
    );
  }
  

export default Herosection;
