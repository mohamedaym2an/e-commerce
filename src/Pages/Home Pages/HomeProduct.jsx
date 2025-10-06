import React from "react";

export default function ProductsGrid() {
  const products = [
    {
      id: 1,
      name: "Puffer Jacket",
      brand: "Balenciaga",
      price: "1200 EGP",
      rating: 4.6,
      img: "/P00971214.avif",
    },
    {
      id: 2,
      name: "Sneakers",
      brand: "Nike",
      price: "850 EGP",
      rating: 4.3,
      img: "/P00971214.avif",
    },
    {
      id: 3,
      name: "Smart Watch",
      brand: "Apple",
      price: "2500 EGP",
      rating: 4.8,
      img: "/P00971214.avif",
    },
    {
      id: 4,
      name: "Headphones",
      brand: "Sony",
      price: "600 EGP",
      rating: 4.5,
      img: "/P00971214.avif",
    },
  ];

  return (
    <div className="container mx-auto px-6 py-10 select-none">
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-2xl shadow hover:shadow-lg transition flex flex-col"
          >
            {/* الصورة */}
       <img 
  src="/P00971214.avif" 
  alt="product" 
  class="w-full max-h-48 object-contain"
/>




            {/* التفاصيل */}
            <div className="flex flex-col flex-grow p-4">
              <h3 className="font-medium text-gray-900">{product.name}</h3>
              <p className="text-sm text-green-600">{product.brand}</p>

              <div className="flex items-center justify-between mt-2">
                <p className="font-bold text-gray-800">{product.price}</p>
                <div className="flex items-center gap-1 text-sm">
                  <span className="text-gray-700">{product.rating}</span>
                  <span className="text-yellow-400 text-lg">★</span>
                </div>
              </div>

              {/* زرار */}
              <button className="mt-auto w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition">
                Add to cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
