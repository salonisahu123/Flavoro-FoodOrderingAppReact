import { MdDelete } from "react-icons/md";
import { useDispatch } from "react-redux";
import { removeFromCart, decrementCart, incrementCart } from "../Feature/CartSlice";

const AddCart = ({ data }) => {
  const dispatch = useDispatch();

  return (
    <div className="relative flex items-center bg-white rounded-2xl shadow-md p-3 w-full max-w-md mx-auto hover:shadow-lg transition-all duration-300 mt-5">

      <button
        onClick={() => dispatch(removeFromCart(data.id))}
        className="absolute top-2 right-2 text-green-500 hover:text-green-700 transition"
      >
        <MdDelete size={22} />
      </button>

      <img
        className="h-20 w-20 object-cover rounded-xl"
        src={data.img}
        alt={data.name}
      />

      <div className="flex flex-col justify-between ml-4 w-full">

        <h1 className="text-gray-800 font-semibold text-base mb-1">{data.name}</h1>

        <div className="flex justify-between items-center">
          <h1 className="text-green-600 font-bold text-lg">₹{data.price}</h1>

          <div className="flex items-center gap-2 bg-gray-100 rounded-full px-3 py-1">

            <button
              onClick={() => dispatch(decrementCart(data))}
              className="text-gray-700 font-bold text-lg hover:text-green-600 transition"
            >
              -
            </button>

            <p className="text-gray-800 font-medium">{data.qty}</p>

           
            <button 
            onClick={() => dispatch(incrementCart(data))}
            className="text-gray-700 font-bold text-lg hover:text-green-600 transition">
              +
            </button>

          </div>
        </div>
      </div>
    </div>
  );
};

export default AddCart;
