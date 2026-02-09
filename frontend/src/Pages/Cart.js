
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";


function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setCart(JSON.parse(localStorage.getItem("cart")) || []);
  }, []);

  const updateCart = (newCart) => {
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
    window.dispatchEvent(new Event("cart-updated"));
  };

  const increaseQty = (name) => {
    const updated = cart.map((item) =>
      item.name === name ? { ...item, quantity: item.quantity + 1 } : item
    );
    updateCart(updated);
  };

  const decreaseQty = (name) => {
    const updated = cart
      .map((item) =>
        item.name === name
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item
      )
      .filter((item) => item.quantity > 0);
    updateCart(updated);
  };

  const removeItem = (name) => {
    const updated = cart.filter((i) => i.name !== name);
    updateCart(updated);
  };

  const getTotal = () =>
    cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="w-full px-6 md:px-12 py-10 mt-24">
      <h2 className="text-3xl font-bold mb-6">Your Cart</h2>

      {cart.length === 0 ? (
        <p className="text-xl">Your cart is empty 😕</p>
      ) : (
        <div className="space-y-6">
          {cart.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between shadow-md p-4 rounded-lg"
            >
              <img src={item.img} className="w-20 rounded-lg" />

              <div className="w-1/3">
                <h3 className="font-bold">{item.name}</h3>
                <p className="text-green-600 font-semibold">₹{item.price}</p>
              </div>

              {/* SIMPLE QTY BUTTONS */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => decreaseQty(item.name)}
                  className="px-3 py-1 border rounded-lg text-lg"
                >
                  –
                </button>

                <p className="font-bold text-lg">{item.quantity}</p>

                <button
                  onClick={() => increaseQty(item.name)}
                  className="px-3 py-1 border rounded-lg text-lg"
                >
                  +
                </button>
              </div>

              <p className="font-bold text-xl text-orange-600">
                ₹{item.price * item.quantity}
              </p>

              <button
                onClick={() => removeItem(item.name)}
                className="text-red-600 font-semibold"
              >
                Remove
              </button>
            </div>
          ))}

          {/* TOTAL + CHECKOUT BUTTON */}
          <div className="text-right mt-6">
            <p className="text-2xl font-bold mb-4">
              Total: <span className="text-green-600">₹{getTotal()}</span>
            </p>

           <Link
  to="/checkout"
  className="bg-orange-500 text-white px-6 py-3 rounded-lg text-lg mt-4 inline-block"
>
  Proceed to Checkout
</Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
