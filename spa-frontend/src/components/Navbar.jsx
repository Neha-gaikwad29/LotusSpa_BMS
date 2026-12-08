
import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  House, Flower2, Users, CalendarDays, Info, Mail,
  UserRound, MessageSquare, LogOut, ChevronDown
} from "lucide-react";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [showProfile, setShowProfile] = useState(false);

  useEffect(() => {
    const updateUser = () => {
      try {
        setUser(JSON.parse(localStorage.getItem("loggedInUser") || "null"));
      } catch {
        setUser(null);
      }
    };

    updateUser();
    window.addEventListener("authChanged", updateUser);
    window.addEventListener("storage", updateUser);

    return () => {
      window.removeEventListener("authChanged", updateUser);
      window.removeEventListener("storage", updateUser);
    };
  }, []);

  const name =
    user?.name ||
    user?.fullName ||
    user?.username ||
    user?.email ||
    "My Profile";

  const logout = () => {
    localStorage.removeItem("loggedInUser");
    sessionStorage.removeItem("bookingDraft");
    setUser(null);
    setShowProfile(false);
    window.dispatchEvent(new Event("authChanged"));
    alert("Successfully logged out!");
    navigate("/");
  };

  return (
    <nav className="navbar">

      <Link to="/" className="navbar-logo">
        <svg className="lotus-logo" viewBox="0 0 100 80">
          <g fill="none" stroke="currentColor" strokeWidth="3"
             strokeLinecap="round" strokeLinejoin="round">
            <path d="M50 68 C25 55 23 30 50 8 C77 30 75 55 50 68Z" />
            <path d="M48 66 C15 65 5 43 12 30 C34 32 46 47 48 66Z" />
            <path d="M52 66 C85 65 95 43 88 30 C66 32 54 47 52 66Z" />
            <path d="M50 67 C36 50 36 33 50 20 C64 33 64 50 50 67Z" />
            <path d="M20 69 Q50 78 80 69" />
          </g>
        </svg>
        <span className="logo-text">
          <strong>Spa & Wellness</strong>
          <small>Relax · Rejuvenate · Rebalance</small>
        </span>
      </Link>

      <div className="nav-links">
        <NavLink to="/" end><House size={17}/><span>Home</span></NavLink>
        <NavLink to="/treatments"><Flower2 size={17}/><span>Treatments</span></NavLink>
        <NavLink to="/therapists"><Users size={17}/><span>Therapists</span></NavLink>
        <NavLink to="/my-bookings"><CalendarDays size={17}/><span>My Bookings</span></NavLink>
        <NavLink to="/about"><Info size={17}/><span>About</span></NavLink>
        <NavLink to="/contact"><Mail size={17}/><span>Contact</span></NavLink>
        <NavLink to="/messages"><MessageSquare size={17}/><span>Messages</span></NavLink>
      </div>

      <div className="nav-user-section">
        <button
          className="nav-profile"
          type="button"
          onClick={() => setShowProfile(!showProfile)}
        >
          <UserRound size={17}/>
          <span>Profile</span>
          <ChevronDown size={14}/>
        </button>

        {showProfile && (
          <div className="profile-dropdown">
            <div className="profile-dropdown-heading">
              <UserRound size={25}/>
              <div>
                <strong>{name}</strong>
                <small>{user?.email || "Welcome to Lotus Spa"}</small>
              </div>
            </div>

            {!user && (
              <Link to="/login" onClick={() => setShowProfile(false)}>
                Login to your account
              </Link>
            )}

            <button type="button" onClick={logout}>
              <LogOut size={16}/> Logout
            </button>
          </div>
        )}
      </div>

      {!user && (
        <Link to="/login" className="nav-login">
          <UserRound size={16}/>
          <span>Login / Sign Up</span>
        </Link>
      )}

      {user && (
        <button className="nav-logout" onClick={logout} type="button">
          <LogOut size={16}/>
          <span>Logout</span>
        </button>
      )}

    </nav>
  );
}

export default Navbar;
