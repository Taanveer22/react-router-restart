import { Link, NavLink } from "react-router-dom";
const Header = () => {
  return (
    <div className="flex justify-between my-5 text-lg font font-medium">
      <Link to="/">Root</Link>
      <Link to="/about">About</Link>
      <Link to="/contact">Contact</Link>
      <NavLink
        to="/users"
        className={({ isActive }) => (isActive ? "bg-green-500" : "bg-white")}
      >
        Users
      </NavLink>
      <NavLink
        to="/posts"
        className={({ isActive }) => (isActive ? "bg-green-500" : "bg-white")}
      >
        Posts
      </NavLink>
    </div>
  );
};

export default Header;
