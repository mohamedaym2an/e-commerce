export default function Cart() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow rounded-lg p-6 w-full max-w-4xl">
      
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-xl font-semibold mb-2">Cart Shop</h2>
            <p>
              total price: <span className="text-green-600">0</span>
            </p>
          </div>

          <div className="text-right">
            <p className="mb-3">
              total number of items: <span className="text-green-600">0</span>
            </p>
            <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
              check out
            </button>
          </div>
        </div>

      
        <div className="mt-6 text-center text-gray-500">
          Your cart is empty
        </div>

        
        <div className="flex justify-center mt-6">
          <button className="border border-green-600 text-green-600 px-6 py-2 rounded hover:bg-green-600 hover:text-white">
            Clear Your Cart
          </button>
        </div>
      </div>
    </div>
  );
}
