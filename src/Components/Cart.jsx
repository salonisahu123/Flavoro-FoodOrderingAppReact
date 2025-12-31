import React, { useState } from 'react'
import { IoIosCloseCircleOutline } from "react-icons/io";
import AddCart from './AddCart';
import { useSelector } from 'react-redux'
import { HiShoppingCart } from "react-icons/hi";


const Cart = () => {
  const cartItem = useSelector((state) => state.cart.cart);
  const [activeCart, setActiveCart] = useState(false);
  // const totalItem = useSelector(()=> )

  return (
    <>
    <div className={`h-full w-[20vw] fixed right-0 top-0  transform transition-transform duration-500 ease-in-out ${activeCart ? "translate-x-0" : "translate-x-full"} `}>
    
      <div className="bg-gradient-to-b from-green-50 to-white w-[21vw] h-[80vh]  shadow-2xl overflow-auto p-10">
        <div className='flex items-center justify-between  '>
          <h1 className='font-semibold text-[20px]'>My Order</h1>

          <IoIosCloseCircleOutline
            onClick={() => setActiveCart(false)}
            size={25}
          />
        </div>

        {cartItem.length > 0 ? cartItem.map((data, i) => ( 
          <AddCart key={i} data={data}/>
        )) : <h2 className='text-[13px] mt-7 text-red-600'>Your cart is empty!</h2>}

        
      </div>

      <div className="bg-white fixed bottom-0 left-0 w-[20vw] h-[20vh]  shadow-lg border-t border-gray-200 px-5 py-4 flex flex-col justify-between  ">
          <div>
            <h1 className="text-gray-700 font-medium text-sm">Items:</h1>
            <h1 className="text-gray-700 font-medium text-sm">Total Amount:₹</h1>
          </div>
          <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 mt-4 rounded-full font-semibold text-sm shadow-md">
            Checkout
          </button>
        </div>
    
    </div>
      <HiShoppingCart
        onClick={() => setActiveCart(true)}
        className=  {`rounded-full bg-white shadow-lg text-5xl p-3 fixed bottom-10 right-5 cursor-pointer`}
      />
    </>
  );
};

export default Cart;
