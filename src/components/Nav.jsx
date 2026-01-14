import { useState } from "react";
import { NavLink } from "react-router";
import X from "./X";
import Menu from "./Menu";

function NavLinks() {
  return (
    <>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/products">Products</NavLink>
      <NavLink to="/about">About</NavLink>
    </>
  );
}

function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleNavBar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <nav className="flex justify-end w-1/3">
        <div className="hidden w-full md:flex justify-between">
          <NavLinks />
        </div>
        <div>
          <button className="md:hidden" onClick={toggleNavBar}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      {isOpen && (
        <div className="flex flex-col items-center basis-full">
          <NavLinks />
        </div>
      )}
    </>
  );
}

export default Nav;
