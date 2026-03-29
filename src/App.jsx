import "./App.css";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import Footer from "./components/Footer";
import Models from "./components/Models";
import Subscribed from "./components/Subscribed";
import Cart from "./components/Cart";
import { useState } from "react";

const getModels = async () => {
  const res = await fetch("/models.json");
  return res.json();
};

const modelPromise = getModels();

function App() {
  const [activeTab, setActiveTab] = useState("model");

  const [carts, setCarts] = useState([]);
  return (
    <>
      <Navbar></Navbar>
      <Banner></Banner>

      {/* name of each tab group should be unique */}
      <div className="tabs tabs-box justify-center bg-transparent py-20">
        <input
          type="radio"
          name="my_tabs_1"
          className="tab rounded-full text-white w-40"
          onClick={() => setActiveTab("model")}
          aria-label="Models"
          defaultChecked
        />
        <input
          type="radio"
          name="my_tabs_1"
          className="tab rounded-full text-white  w-40"
          aria-label={`Cart (${carts.length})`}
          onClick={() => setActiveTab("cart")}
        />
      </div>

      <Subscribed></Subscribed>
      {activeTab === "model" ? (
        <Models
          modelPromise={modelPromise}
          carts={carts}
          setCarts={setCarts}
        ></Models>
      ) : null}

      {activeTab === "cart" ? (
        <Cart carts={carts} setCarts={setCarts}></Cart>
      ) : null}

      <Footer></Footer>
    </>
  );
}

export default App;
