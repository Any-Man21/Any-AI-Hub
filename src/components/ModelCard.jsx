import React, { useState } from "react";
import { toast } from "react-toastify";

const ModelCard = ({ model, carts, setCarts }) => {
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscription = () => {
    setSubscribed(true);

    const isAlreadyInCart = carts.find((item) => item.id === model.id);
    if (isAlreadyInCart) {
      toast.info(`Model ${model.title} is already in the cart!`, {
        position: "top-right",
        autoClose: 200,
      });
      return;
    }

    setCarts([...carts, model]);
    toast.success(
      `Subscribed Model ${model.title} Added to Cart Successfully!`,
      {
        position: "top-right",
        autoClose: 200,
      },
    );
  };

  return (
    <div className="shadow-lg rounded-4xl border overflow-hidden border-blue-500">
      <div className="flex justify-center items-center h-56 bg-blue-950 hover:scale-110 hover:transition-transform duration-800 hover:bg-blue-400">
        <img src={model.image} alt="" className="h-40 w-40 object-contain" />
      </div>
      <div className="p-4">
        <h2 className="text-2xl font-bold text-blue-800">{model.title}</h2>
        <p className="line-clamp-2">{model.description}</p>
        <div className="text-2xl text-center font-semibold mt-5 text-yellow-500">
          ${model.price}/month
        </div>
        <button
          className="btn w-full bg-violet-700 rounded-lg mt-10 hover:scale-105 hover:transition-transform duration-800 hover:bg-blue-400"
          onClick={() => handleSubscription()}
        >
          {subscribed ? "Subscribed" : "Subscribe Now!"}
        </button>
      </div>
    </div>
  );
};

export default ModelCard;
