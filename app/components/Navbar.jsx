import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <div className="flex justify-center items-center px-6 py-3 w-full">
      <nav className="bg-purple-200 p-4 text-xl w-full ">
        <ul className="w-full flex flex-row space-x-10 ">
          {/* <h1>Nirmala</h1> */}
          <li>
            <Link
              href="/"
              className="cursor-pointer transform transition duration-500 hover:scale-110 hover:text-purple-500"
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              href="/About"
              className="cursor-pointer transform transition duration-500 hover:scale-110 hover:text-pink-00 "
            >
              About
            </Link>
          </li>
          <li>
            <Link
              href="/Contact"
              className="cursor-pointer transform transition duration-500 hover:scale-110  hover:text-pink-900"
            >
              Contact
            </Link>
          </li>

          <li>
            <Link
              href="/Product"
              className="cursor-pointer transform transition duration-500 hover:scale-110  hover:text-green-300"
            >
              Product
            </Link>
          </li>

          <li>
            <Link
              href="/QuoteBox"
              className="cursor-pointer transform transition duration-500 hover:scale-110  hover:text-pink-300 py-10"
            >
              Quote generator
            </Link>
          </li>
          <input
            type="text"
            placeholder="Search something here..."
            className="border border-gray-500 rounded px-10 py-1 focus:outline-none"
          />
        </ul>
      </nav>
    </div>
  );
};

export default Navbar;
