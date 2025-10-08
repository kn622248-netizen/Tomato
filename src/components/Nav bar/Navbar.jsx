import React, { useContext, useState } from "react";
import "./Navbar.css";
import { assets } from "../../assets/assets";
import { Link } from "react-router-dom";
import { Storecontext } from "../../context/Storecontext";

const Navbar = ({ setShowLogin }) => {
  const [menu, setMenu] = useState("menu");
  const {getTotalCartAmount} = useContext(Storecontext);

  return (
    <div className="Navbar">
      {/* Logo */}
      <Link to="/">
        <img src={assets.logo} alt="Logo" className="logo" />
      </Link>

      {/* Menu */}
      <ul className="Navbar-menu">
        <li>
          <Link
            to="/"
            onClick={() => setMenu("home")}
            className={menu === "home" ? "active" : ""}
          >
            Home
          </Link>
        </li>

        <li>
          <a
            href="#explore-menu"
            onClick={() => setMenu("menu")}
            className={menu === "menu" ? "active" : ""}
          >
            Menu
          </a>
        </li>

        <li>
          <a
            href="#app-download"
            onClick={() => setMenu("mobile app")}
            className={menu === "mobile app" ? "active" : ""}
          >
            Mobile App
          </a>
        </li>

        <li>
          <a
            href="#footer"
            onClick={() => setMenu("contact us")}
            className={menu === "contact us" ? "active" : ""}
          >
            Contact Us
          </a>
        </li>
      </ul>

      {/* Right Side */}
      <div className="Navbar-right">
        <img src={assets.search_icon} alt="search" />

        <div className="Navbar-search-icon">
          {/* FIXED: use Link instead of link */}
          <Link to="/cart">
            <img src={assets.basket_icon} alt="basket" />
          </Link>
          <div className={getTotalCartAmount()===0?"":"dot"}></div>
        </div>

        <button onClick={() => setShowLogin(true)}>Sign In</button>
      </div>
    </div>
  );
};

export default Navbar;
