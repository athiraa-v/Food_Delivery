import React, { useRef, useState } from "react";
import rolls from "../Assets/menu_2.png";
import sandwitch from "../Assets/menu_4.png";
import desserts from "../Assets/menu_3.png";
import salad from "../Assets/menu_1.png";
import veg from "../Assets/menu_6.png";
import pasta from "../Assets/menu_7.png";
import noodles from "../Assets/menu_8.png";

function Exploremenu({ setCategory }) {
  const scrollRef = useRef(null);
  const [active, setActive] = useState("All");

  const items = [
    { img: salad, name: "Salad" },
    { img: rolls, name: "Rolls" },
    { img: sandwitch, name: "Sandwich" },
    { img: desserts, name: "Desserts" },
    { img: veg, name: "Pure Veg" },
    { img: pasta, name: "Pasta" },
    { img: noodles, name: "Noodles" }
  ];

  const handleSelect = (name) => {
    setActive(name);
    setCategory(name);
  };

  return (
    <div className="w-full px-6 md:px-12 py-12 relative mt-15">
      <h2 className="text-2xl md:text-3xl font-bold mb-4">Explore Our Menu</h2>

      <div
        ref={scrollRef}
        className="flex space-x-6 overflow-x-auto scroll-smooth scrollbar-hide py-4"
      >
        {items.map((item, index) => (
          <div
            key={index}
            onClick={() => handleSelect(item.name)}
            className={`min-w-[150px] flex flex-col items-center cursor-pointer transition transform hover:scale-105 ${
              active === item.name ? "border-b-4 border-orange-500" : ""
            }`}
          >
            <img
              src={item.img}
              className={`w-32 h-32 rounded-lg shadow ${
                active === item.name ? "ring-4 ring-orange-400" : ""
              }`}
            />

            <p className="mt-2 font-medium">{item.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Exploremenu;
