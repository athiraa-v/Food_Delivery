// Order.js
import React, { useEffect, useState } from "react";

function Order() {
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("lastOrder"));
    setOrder(stored);
  }, []);

  if (!order) {
    return (
      <div className="w-full px-6 md:px-12 py-20 mt-24">
        <h2 className="text-2xl font-bold">No Orders Found</h2>
        <p className="mt-3 text-gray-600">Please place an order first.</p>
      </div>
    );
  }

  return (
    <div className="w-full px-6 md:px-12 py-10 mt-24">
      <h2 className="text-3xl font-bold mb-6">Order Details</h2>

      {/* ORDER INFO */}
      <div className="shadow-md p-6 rounded-lg mb-10">
        <p className="text-lg"><b>Order ID:</b> {order.orderId}</p>
        <p className="text-lg mt-2"><b>Payment Method:</b> {order.payment}</p>
        <p className="text-lg mt-2"><b>Address:</b> {order.address}</p>
        <p className="text-lg mt-2"><b>Status:</b> 
          <span className="text-green-600 font-semibold"> {order.status}</span>
        </p>
      </div>

      {/* ITEMS */}
      <h3 className="text-2xl font-bold mb-4">Ordered Items</h3>

      <div className="space-y-5">
        {order.items.map((item) => (
          <div 
            key={item.name} 
            className="flex items-center justify-between p-4 shadow-md rounded-lg"
          >
            <img 
              src={item.img} 
              alt={item.name} 
              className="w-20 h-20 object-cover rounded-lg"
            />

            <div className="w-1/3">
              <h4 className="font-bold text-lg">{item.name}</h4>
              <p className="text-gray-700">₹{item.price}</p>
            </div>

            <p className="font-bold">Qty: {item.quantity}</p>

            <p className="text-xl font-bold text-orange-600">
              ₹{item.price * item.quantity}
            </p>
          </div>
        ))}
      </div>

      {/* TOTAL */}
      <div className="text-right mt-8">
        <h3 className="text-3xl font-bold">
          Total: <span className="text-green-600">₹{order.total}</span>
        </h3>
      </div>
    </div>
  );
}

export default Order;
