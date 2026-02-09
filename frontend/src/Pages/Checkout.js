import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const [cart, setCart] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    payment: "COD",
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate(); // ✅ useNavigate hook

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(stored);
  }, []);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const validate = () => {
    let err = {};

    if (!formData.name.trim()) err.name = "Name is required";
    if (!/^[0-9]{10}$/.test(formData.phone))
      err.phone = "Enter valid 10-digit phone number";
    if (!formData.address.trim()) err.address = "Address is required";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

 const placeOrder = () => {
  if (!validate()) return;

  const orderData = {
    orderId: "ORD-" + Date.now(),
    items: cart,
    payment: formData.payment,
    address: formData.address,
    total: total,
    status: "Order Confirmed",
  };

  localStorage.setItem("lastOrder", JSON.stringify(orderData));

  localStorage.removeItem("cart");
  window.dispatchEvent(new Event("cart-updated"));

  window.location.href = "/order";
};


  return (
    <div className="w-full px-6 md:px-12 py-10 mt-24">
      <div className="grid md:grid-cols-2 gap-10">
        {/* LEFT SIDE FORM */}
        <div className="shadow-md p-6 rounded-lg">
          <h3 className="text-xl font-bold mb-4">Billing Details</h3>

          {/* NAME */}
          <label className="block font-semibold">Full Name</label>
          <input
            type="text"
            className="w-full border p-2 rounded mt-1"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}

          {/* PHONE */}
          <label className="block font-semibold mt-4">Phone Number</label>
          <input
            type="tel"
            className="w-full border p-2 rounded mt-1"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />
          {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}

          {/* ADDRESS */}
          <label className="block font-semibold mt-4">Delivery Address</label>
          <textarea
            className="w-full border p-2 rounded mt-1"
            rows="3"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          ></textarea>
          {errors.address && <p className="text-red-500 text-sm">{errors.address}</p>}

          {/* PAYMENT METHOD */}
          <h3 className="text-xl font-bold mt-6 mb-2">Payment Method</h3>
          <div className="flex gap-4">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="payment"
                checked={formData.payment === "COD"}
                onChange={() => setFormData({ ...formData, payment: "COD" })}
              />
              Cash on Delivery
            </label>

            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="payment"
                checked={formData.payment === "CARD"}
                onChange={() => setFormData({ ...formData, payment: "CARD" })}
              />
              Card Payment
            </label>
          </div>
        </div>

        {/* RIGHT SIDE SUMMARY */}
        <div className="shadow-md p-6 rounded-lg">
          <h3 className="text-xl font-bold mb-4">Order Summary</h3>

          {cart.map((item) => (
            <div
              key={item.name}
              className="flex justify-between items-center border-b py-3"
            >
              <p>
                {item.name} × {item.quantity}
              </p>
              <p className="font-bold text-green-600">
                ₹{item.price * item.quantity}
              </p>
            </div>
          ))}

          <h3 className="text-2xl font-bold text-right mt-4">
            Total: <span className="text-orange-600">₹{total}</span>
          </h3>

          <button
            onClick={placeOrder} // ✅ directly call placeOrder
            className="w-full bg-orange-500 hover:bg-orange-600 text-white p-3 rounded-lg mt-6 text-lg"
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
