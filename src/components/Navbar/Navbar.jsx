import React from "react";
import { Link, NavLink } from "react-router-dom";
import { Button } from "@mui/material";
import { MessageCircleHeart } from "lucide-react";
import logo from "../../assets/bnb-logo-circle.png";

import "./Navbar.css";

export default function Navbar({ onOpenInquiry }) {

  return (
    <nav className="navbar-container">
      <div className="navbar-content">
        <Link to="/" className="navbar-brand">
          <img
            src={logo}
            alt="Butter & Bloom Bakery"
            className="navbar-logo"
          />
        </Link>

        <div className="navbar-links">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            About
          </NavLink>
          <NavLink
            to="/menu"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Menu
          </NavLink>
        </div>
        <Button
          variant="contained"
          onClick={onOpenInquiry}
          className='btn-nav-inquiry'
          startIcon={<MessageCircleHeart size={18} />}
        >
            Contact Me
        </Button>
      </div>
    </nav>
  );
}
