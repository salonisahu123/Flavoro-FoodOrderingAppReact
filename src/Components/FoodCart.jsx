import React from "react";
import { FaStar } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { addToCart } from "../Feature/CartSlice";

const FoodCart = ({ food }) => {
  
  const dispatch = useDispatch();

  return (
    <div className="group bg-white rounded-3xl shadow-md hover:shadow-2xl overflow-hidden w-72 transition-all duration-300 hover:-translate-y-2">

      <div className="relative overflow-hidden">
        <img
          src={food.img}
          alt={food.name}
          className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <span className="absolute top-3 left-3 bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
          {food.category || "Popular"}
        </span>
        <span className="absolute bottom-3 right-3 bg-white/90 text-gray-800 text-sm font-bold px-3 py-1 rounded-full shadow-sm">
          ₹{food.price}
        </span>
      </div>

      <div className="p-5">
        <h2 className="text-lg font-semibold text-gray-800 group-hover:text-green-600 transition-colors duration-200">
          {food.name}
        </h2>

        <p className="text-gray-500 text-sm mt-1 mb-4 leading-snug">
          {food.desc.length > 85 ? `${food.desc.slice(0, 85)}...` : food.desc}
        </p>

        <div className="flex justify-between items-center">
          <div className="flex items-center text-yellow-400 text-sm font-semibold">
            <FaStar className="mr-1" /> {food.rating}
          </div>

          <button
            onClick={() => dispatch(addToCart(food))}
            
            className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-full text-sm font-semibold shadow-md hover:shadow-lg transition-all duration-300"
          >
            Add to Cart
          </button>
        </div>
      </div>

    </div>
  );
};

export default FoodCart;
