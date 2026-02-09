// Navbar.js
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import logo from "../Assets/logo.png";
import searchicon from "../Assets/search_icon.png";
import basket from "../Assets/basket_icon.png";

function Navbar({ openPopup }) {
  const [open, setOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const updateCount = () => {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];
      const total = cart.reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(total);
    };

    updateCount();
    window.addEventListener("cart-updated", updateCount);

    return () => window.removeEventListener("cart-updated", updateCount);
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">

        <Link to="/">
          <img src={logo} alt="logo" className="h-10 cursor-pointer" />
        </Link>

        <ul className="hidden md:flex space-x-8 font-medium">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/menu">Menu</Link></li>

          <li>
            <Link to="/" state={{ scrollTo: "app-download" }}>Mobile App</Link>
          </li>

          <li><Link to="/contact">Contact Us</Link></li>
        </ul>

        <div className="hidden md:flex items-center space-x-6">

          <img src={searchicon} alt="search" className="h-6 cursor-pointer" />

          {/* CART WITH BADGE */}
          <Link to="/cart" className="relative">
            <img src={basket} alt="basket" className="h-6 cursor-pointer" />

            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white w-5 h-5 rounded-full text-xs flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          <button
            className="border border-black px-4 py-2 rounded-lg"
            onClick={openPopup}
          >
            Sign In
          </button>
        </div>

        <button className="md:hidden text-2xl" onClick={() => setOpen(!open)}>
          {open ? "✖" : "☰"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
