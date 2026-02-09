// FoodDisplay.js
import React, { useState } from "react";
import img1 from "../Assets/food_1.png";
import img2 from "../Assets/food_2.png";
import img3 from "../Assets/food_6.png";

function FoodDisplay({ category }) {
  const items = [
    { name: "Greek Salad", category: "Salad", price: 250, img: img1 },
    { name: "Veg Salad", category: "Salad", price: 260, img: img2 },
    { name: "Chicken Roll", category: "Rolls", price: 200, img: img3 },
  ];

  const filtered =
    category === "All"
      ? items
      : items.filter((i) => i.category === category);

  const [count, setCount] = useState(Array(items.length).fill(0));

  const addToCart = (item) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find((c) => c.name === item.name);

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        name: item.name,
        price: item.price,
        img: item.img,
        quantity: 1,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    window.dispatchEvent(new Event("cart-updated"));
  };

  const increaseCount = (index) => {
    const updated = [...count];
    updated[index]++;
    setCount(updated);

    addToCart(filtered[index]);
  };

  const decreaseCount = (index) => {
    const updated = [...count];
    if (updated[index] > 0) updated[index]--;
    setCount(updated);
  };

  return (
    <div className="w-full px-6 md:px-12 py-10">
      <h2 className="text-2xl md:text-3xl font-bold mb-6">Top Dishes Near You</h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
        {filtered.map((item, index) => (
          <div key={index} className="shadow-lg p-4 rounded-lg relative">

            <div className="relative">
              <img src={item.img} className="w-full rounded-lg" alt={item.name} />

              <div className="absolute bottom-3 right-3 bg-white/70 backdrop-blur-md px-3 py-2 rounded-full shadow flex items-center space-x-3">

                <button
                  onClick={() => decreaseCount(index)}
                  className="bg-red-500 text-white w-7 h-7 rounded-full flex justify-center items-center text-lg font-bold"
                >
                  –
                </button>

                <span className="font-semibold text-black text-lg">
                  {count[index]}
                </span>

                <button
                  onClick={() => increaseCount(index)}
                  className="bg-green-500 text-white w-7 h-7 rounded-full flex justify-center items-center text-lg font-bold"
                >
                  +
                </button>

              </div>
            </div>

            <h3 className="mt-4 text-lg font-semibold">{item.name}</h3>
            <p className="font-bold text-green-600">₹{item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FoodDisplay;
