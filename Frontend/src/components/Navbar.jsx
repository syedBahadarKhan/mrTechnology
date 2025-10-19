import React, { useEffect, useState } from 'react'
import Login from './login';

const Navbar = () => {
  const [theme, settheme] = useState(localStorage.getItem("theme")?localStorage.getItem('theme'):"light")
  const element = document.documentElement;
   useEffect(() =>{
    if(theme === "dark"){
      element.classList.add("dark");
      localStorage.setItem("theme", "dark")
      document.body.classList.add("dark")
    }else{
       element.classList.remove("dark");
         localStorage.setItem("theme", "light")
         document.body.classList.remove("dark")

    }
   }, [theme])
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navitems = (
    <>
      <li className="hover:text-blue-600 font-medium transition-colors duration-200 text-black">
        <a href='/'>Home</a>
      </li>
      <li className="hover:text-blue-600 font-medium transition-colors duration-200 text-black">
        <a>Who we are</a>
      </li>
      <li className="hover:text-blue-600 font-medium transition-colors duration-200 text-black">
        <a href='/services'>Our Products</a>
      </li>
      <li className="hover:text-blue-600 font-medium transition-colors duration-200 text-black">
        <a>Contact us</a>
      </li>
    </>
  );

  return (
    <>
     <div
  className={` navbar fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${
    sticky
      ? 'bg-white/90 backdrop-blur-md shadow-md border-b border-gray-200 text-black'
      : 'bg-transparent text-white'
  }`}
>
        {/* Navbar Start */}
        <div className="navbar-start ">
          {/* Mobile Menu */}
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-white text-black rounded-xl shadow-md z-20 mt-3 w-52 p-3 space-y-2"
            >
              {navitems}
            </ul>
          </div>

          {/* Brand */}
          <a className="text-2xl md:text-3xl font-extrabold cursor-pointer tracking-tight bg-gradient-to-r from-blue-600 to-indigo-600 text-transparent bg-clip-text">
            MR Technologies
          </a>
        </div>

        {/* Navbar Center */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 gap-6">{navitems}</ul>
        </div>

        {/* Navbar End */}
        <div className="navbar-end space-x-4">
          {/* Search Input */}
          <div className="hidden md:flex items-center bg-gray-100 border border-gray-200 rounded-full px-4 py-2 hover:border-blue-400 transition-all">
            <svg
              className="h-5 w-5 text-gray-500"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 25 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.2"
                fill="none"
                stroke="currentColor"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </g>
            </svg>
            <input
              type="search"
              className="bg-transparent outline-none ml-2 text-sm placeholder-gray-500"
              placeholder="Search"
              required
            />
          </div>

         <label className="swap swap-rotate cursor-pointer">
            <input type="checkbox" className="theme-controller" value="synthwave" />
            <svg
  className="swap-off h-6 w-6 text-yellow-500"
  xmlns="http://www.w3.org/2000/svg"
  fill="none"
  viewBox="0 0 24 24"
  stroke="currentColor"
  onClick={() =>settheme(theme=="light" ? "dark" : "light")}
>
  <path
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="2"
    d="M12 3v1m0 16v1m8.485-8.485h1M3.515 12.515h1M16.95 7.05l.707-.707M6.343 17.657l.707-.707M16.95 16.95l.707.707M6.343 6.343l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z"
  />
</svg>

          <svg
  className="swap-on h-6 w-6 text-blue-600"
  xmlns="http://www.w3.org/2000/svg"
  fill="none"
  viewBox="0 0 24 24"
  stroke="currentColor"
  onClick={() =>settheme(theme==="dark" ? "light" : "dark")}
>
  <path
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="2"
    d="M21 12.79A9 9 0 1111.21 3a7 7 0 0010.6 9.79z"
  />
</svg>
          </label>  {/* Theme Toggle */}
         

          {/* Login Button */}
          <a className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-full font-semibold shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer"  onClick = { () => document.getElementById("my_modal_3").showModal( )}>
           
            Login
          </a>
          <Login/>
        </div>
      </div>
    </>
  );
};

export default Navbar;
