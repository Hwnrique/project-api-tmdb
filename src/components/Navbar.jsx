import { Link, useNavigate } from "react-router-dom";
import { BiRestaurant, BiSearchAlt2 } from "react-icons/bi";
import { RiMovie2Fill } from "react-icons/ri";

import { useState } from "react";

import "./Navbar.css";

const Navbar = () => {
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!search) return;

    navigate(`/search?q=${search}`);
    setSearch("");
  };

  return (
    <div>
      <nav id="navbar">
        <h2>
          <Link to="/">
            <RiMovie2Fill />
            SearchYourMovie
          </Link>
        </h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Search movie"
            onChange={(e) => setSearch(e.target.value)}
            value={search}
          />
          <button type="submit">
            <BiSearchAlt2 />
          </button>
        </form>
      </nav>
    </div>
  );
};

export default Navbar;
