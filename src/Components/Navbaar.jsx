import React from 'react';
import { CiSearch } from "react-icons/ci";

const Navbaar = () => {
  return (
    <nav className="px-8 py-4 flex  lg:felx-row justify-between">
      {/* Left Section */}
      <div className="text-xl font-bold text-gray-600 ">
        <h3 className="text-xl font-semibold opacity-50 tracking-tighter">{new Date().toUTCString().slice(0, 16)}</h3>
        <h1 className="text-2xl font-bold ">🍴Flavoro Food</h1>
      </div>

      {/* Right Section (Search Bar) */}
      <div className="relative">
        <input
          type="search"
          id="search"
          name="search"
          autoComplete="off"
          placeholder="Search dishes..."
          className="px-4 py-2 bg-white rounded-full border border-gray-400 text-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-300 w-48 sm:w-64"
        />
        <span className="absolute right-3 top-2.5 text-gray-400"><CiSearch size={22}     /></span>
      </div>
    </nav>
  );
};

export default Navbaar;
