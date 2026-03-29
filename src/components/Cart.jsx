import React from "react";
import { toast } from "react-toastify";

const Cart = ({ carts, setCarts }) => {
  const totalPrice = carts.reduce((sum, item) => sum + item.price, 0);

  const handleCheckout = () => {
    setCarts([]);
    toast.success("Checkout Successful! Thank you for your purchase.", {
      position: "top-center",
      autoClose: 800,
    });
  };
  const handleRemove = (cart) => {
    const updatedCart = carts.filter((item) => item.id !== cart.id);
    setCarts(updatedCart);
    toast.warning(`Model ${cart.title} Removed From Cart Successfully!`, {
      position: "top-right",
      autoClose: 400,
    });
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold items-center text-center my-8 sm:my-12 lg:my-20">
        Your Cart
      </h2>
      <div className="space-y-5 sm:space-y-12 my-8 sm:my-12 lg:my-20 lg:mx-40 md:mx-10">
        {carts.map((cart) => (
          <div
            key={cart.id}
            className="border border-blue-950 p-4 sm:p-5 rounded-lg flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 lg:gap-10 shadow-sm hover:shadow-md transition-shadow duration-200"
          >
            <img
              src={cart.image}
              alt={cart.title}
              className="h-16 w-16 sm:h-20 sm:w-20 rounded-lg shrink-0 object-contain"
            />
            <div className="flex-1 min-w-0">
              <h2 className="text-lg sm:text-xl lg:text-2xl font-bold text-blue-800 mb-1 sm:mb-2">
                {cart.title}
              </h2>
              <p className="text-sm sm:text-base text-gray-600 line-clamp-2 mb-2 sm:mb-0">
                {cart.description}
              </p>
            </div>
            <div className="w-full sm:w-auto flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 sm:gap-0">
              <span className="text-lg sm:text-xl lg:text-2xl font-semibold text-yellow-500">
                ${cart.price}/month
              </span>
              <button
                onClick={() => handleRemove(cart)}
                className="sm:mt-3 px-4 py-2 bg-blue-600 text-white text-sm sm:text-base font-medium rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors duration-200 touch-manipulation hover:cursor-pointer"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
      {carts.length === 0 && (
        <div className="text-center my-12 sm:py-16">
          <p className="text-gray-500 mb-15 text-lg sm:text-xl">
            Your cart is empty
          </p>
        </div>
      )}
      <div className="flex justify-between items-center mt-10 py-10 bg-black p-10 rounded-4xl mb-10 text-xl font-bold text-yellow-500 hover:scale-105 hover:transition-transform duration-800 hover:bg-blue-950 mx-15 lg:mx-50 md:text-4xl lg:text-4xl">
        <div>Total</div>
        <div>$ {totalPrice.toFixed(2)}/month</div>
      </div>
      <div>
        <button
          onClick={handleCheckout}
          className="my-10 mb-30 px-6 py-3 bg-yellow-500 text-black font-bold rounded-lg hover:bg-yellow-600 active:bg-yellow-700 transition-colors duration-200 items-center hover:cursor-pointer mx-auto block text-xl sm:text-2xl lg:text-3xl"
        >
          Proceed To Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;
