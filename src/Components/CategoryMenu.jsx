import React from "react";

const CategoryMenu = () => {
  return (
    <div className="px-8 py-6 mt-5 rounded-lg">
      {/* Heading */}
      <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-4">
        Find the best food
      </h3>

      {/* Category Buttons */}
      <div className="flex flex-wrap gap-3">
        <button className="px-5 py-2 bg-gray-100  rounded-xl text-sm font-bold hover:bg-green-600  hover:text-white transition-all">
          All
        </button>
        <button className="px-5 py-2 bg-gray-100 text-gray-700 rounded-xl text-sm font-bold hover:bg-green-600  hover:text-white transition-all">
          Lunch
        </button>
        <button className="px-5 py-2 bg-gray-100 text-gray-700 rounded-xl text-sm font-bold hover:bg-green-600  hover:text-white transition-all">
          Breakfast
        </button>
        <button className="px-5 py-2 bg-gray-100 text-gray-700 rounded-xl text-sm font-bold hover:bg-green-600  hover:text-white transition-all">
          Dinner
        </button>
        <button className="px-5 py-2 bg-gray-100 text-gray-700 rounded-xl text-sm font-bold hover:bg-green-600 hover:text-white    transition-all">
          Snacks
        </button>
      </div>
    </div>
  );
};

export default CategoryMenu;
