import React from "react";
import { FaCartShopping } from "react-icons/fa6";
import { FaSearch } from "react-icons/fa";


const Nav = () => { 
  return (
    <nav className="bg-zinc-900 text-white flex justify-between items-center px-4 py-4  border-b-2 border-gray-500 ">
      <a  className="text-3xl" href="">Cam Tech</a>
      <div className="flex  items-center gap-6">
          <ul className="flex items-center text-[14px] gap-4 ">
            <li>
              <a  className="hover:text-blue-300" href="">Products</a>
            </li>
            <li>
              <a className="hover:text-blue-300" href="">Services</a>
            </li>
            <li>
              <a className="hover:text-blue-300" href="">About us</a>
            </li>
            <li>
              <a className="hover:text-blue-300" href="">Contact us</a>
            </li>
          </ul>
        <button className="bg-zinc-600 hover:text-blue-300 p-2 rounded-md"><FaCartShopping/></button>
        <button className="bg-zinc-600 hover:text-blue-300 p-2 rounded-md"><FaSearch/></button>
      </div>
    </nav>
  );
};

export default Nav;
