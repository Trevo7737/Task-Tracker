import { useState } from "react";
import image from "../assets/image.png";
const navItems = ["Dashbord", "Style guide", "Analytics", "Settings"];

const Navbar = ({ onMenuClick }) => {
  const [activeItem, setActiveItem] = useState("Dashbord");

  return (
    <nav className=" w-full min-h-[7.4vh] flex justify-between items-center bg-accent px-3 sm:px-4 py-2 gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center text-on-surface cursor-pointer"
          aria-label="Open menu"
          onClick={onMenuClick}
        >
          <span className="material-symbols-outlined">menu</span>
        </button>
        <h1 className="font-display font-bold text-xl sm:text-2xl md:text-3xl text-on-surface truncate">
          Task-Tracker
        </h1>
      </div>
      {/* menu */}
      <ul className=" hidden  md:flex md:gap-8 md:justify-center md:items-center text-md h-full w-1/2">
        {navItems.map((item) => (
          <li key={item}>
            <a
              href="#"
              className={`nav-link ${activeItem === item ? "active" : ""}`}
              onClick={(e) => {
                e.preventDefault();
                setActiveItem(item);
              }}
            >
              {item}
            </a>
          </li>
        ))}
      </ul>
      {/* user-profile */}
      <div className="flex gap-3 sm:gap-6 md:gap-10 items-center justify-center shrink-0">
        <div className=" flex gap-3 sm:gap-5 items-center text-outline  cursor-pointer">
          <span className="material-symbols-outlined">notifications</span>
          <span className="material-symbols-outlined">settings</span>
        </div>
        <div className="w-9 h-9 sm:w-10 sm:h-10 bg-blue-700 rounded-3xl shrink-0">
          <img src={image} alt="user" className="w-full h-full rounded-2xl" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
