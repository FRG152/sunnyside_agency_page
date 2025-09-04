import { useState } from "react";

const Navbar = () => {
  const [show, setShow] = useState(false);

  const hide = `${show ? "opacity-100" : "opacity-0"}`;

  return (
    <header className="container_nav">
      <nav className="nav">
        <h1 className="text-white text-4xl font-bold">sunnyside</h1>
        <button
          onClick={() => setShow(!show)}
          className="outline-0 cursor-pointer lg:hidden"
        >
          <img src={"/images/icon-hamburger.svg"} alt="icon" />
        </button>
        <ul className={`nav_options ${hide}`}>
          <li onClick={() => setShow(false)} className="nav_option">
            <a href="#about">About</a>
          </li>
          <li onClick={() => setShow(false)} className="nav_option">
            <a href="#services">Services</a>
          </li>
          <li onClick={() => setShow(false)} className="nav_option">
            <a href="#projects">Projects</a>
          </li>
          <li onClick={() => setShow(false)} className="btn_contact">
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
