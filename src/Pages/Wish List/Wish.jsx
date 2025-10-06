import React, { useState } from "react";

export default function Wish() {
  const [wishItems, setWishItems] = useState([]);

  return (
    <div className="flex justify-center items-center min-h-[70vh] px-4">
      {wishItems.length === 0 ? (
        <div className="bg-white shadow-md rounded-lg p-8 text-center max-w-md w-full">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Your Wish List
          </h2>
          <p className="text-gray-500">No items in your Wish List.</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 w-full max-w-6xl">
          {wishItems.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow p-4 flex flex-col items-center"
            >
              <img
                src={item.img}
                alt={item.name}
                className="w-full h-40 object-contain mb-3"
              />
              <h3 className="font-medium text-gray-900">{item.name}</h3>
              <p className="text-sm text-gray-500">{item.brand}</p>
              <button className="mt-3 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
