import React, { use } from "react";
import ModelCard from "./ModelCard";

const Models = ({ modelPromise, carts, setCarts }) => {
  const models = use(modelPromise);

  return (
    <div className="py-20 md:max-w-4xl lg:max-w-7xl mx-auto">
      <div className="">
        <h2 className="text-5xl font-bold text-center">CHOOSE YOUR AI MODEL</h2>
        <p className="text-center mt-5">
          One Subscription Gives You Access To All Frontier AI Models
        </p>
      </div>
      {/* models */}
      <div className="grid grid-cols-1 mx-10 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-20">
        {models.map((model) => (
          <ModelCard
            key={model.id}
            model={model}
            carts={carts}
            setCarts={setCarts}
          ></ModelCard>
        ))}
      </div>
    </div>
  );
};

export default Models;
