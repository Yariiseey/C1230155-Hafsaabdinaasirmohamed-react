import React, { useState } from "react";
import perfume1 from "./assets/perfume1.jpg";
import perfume2 from "./assets/perfume2.jpg";
import perfume3 from "./assets/perfume3.jpg";

function PerfumeMenu() {
  const [perfumesData] = useState([
    {
      id: 1,
      brand: "CHANEL",
      name: "Chanel",
      price: 145,
      image: perfume1,
      desc: "Luxury fragrance with a fresh scent.",
      rating: 2,
    },
    {
      id: 2,
      brand: "DIOR",
      name: "Sauvage Elixir",
      price: 180,
      image: perfume2,
      desc: "Powerful fragrance with long lasting freshness.",
      rating: 3,
    },
    {
      id: 3,
      brand: "CREED",
      name: "Key-ali",
      price: 475,
      image: perfume3,
      desc: "Premium perfume with pineapple and bergamot notes.",
      rating: 2,
    },
  ]);

  const [cart, setCart] = useState([]);

  const addToCart = (perfume) => {
    const found = cart.find((item) => item.id === perfume.id);
    if (found) {
      increaseQty(perfume.id);
    } else {
      setCart((prev) => [...prev, { ...perfume, qty: 1 }]);
    }
  };

  const increaseQty = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty - 1 } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="p-6 max-w-7xl mx-auto">
      
      <div className="text-center mb-10 mt-4">
        <h1 className="text-3xl font-extrabold text-orange-400 tracking-tight mb-2">
          Hafsa Perfume Collection
        </h1>
        <p className="text-gray-500 max-w-md mx-auto">
          Ku dukaamayso udugyada ugu caansan uguna tayada sarreeya ee ay kuu xulatay Hafsa.
        </p>
      </div>

      <div className="grid lg:grid-cols-[1fr_350px] gap-8">
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {perfumesData.map((perfume) => {
            const cartItem = cart.find((c) => c.id === perfume.id);
            const qty = cartItem?.qty || 0;

            return (
              <div 
                key={perfume.id} 
                className="bg-orange-100 border border-orange-200 rounded-3xl p-4 shadow-sm transition-all duration-300 ease-out hover:-translate-y-2 hover:shadow-xl"
              >
                
                <img
                  src={perfume.image}
                  alt={perfume.name}
                  className="w-full h-56 object-cover rounded-2xl"
                />

                <h2 className="font-bold text-xl mt-3 text-gray-800">{perfume.name}</h2>
                
                <div className="flex items-center gap-1 mt-1 text-amber-500 text-lg">
                  {"★".repeat(perfume.rating)}
                  <span className="text-xs font-semibold text-gray-500 ml-1">({perfume.rating}.0)</span>
                </div>

                <p className="text-gray-500 text-sm mt-1">{perfume.desc}</p>

                <div className="flex justify-between items-center mt-4">
                  <span className="font-bold text-lg text-gray-900">${perfume.price}</span>

                  {qty === 0 ? (
                    <button
                      onClick={() => addToCart(perfume)}
                      className="bg-black hover:bg-blue-700 text-white px-4 py-2 rounded-xl cursor-pointer transition-transform active:scale-95 text-sm font-medium"
                    >
                      Add
                    </button>
                  ) : (
                    <div className="flex gap-2 items-center bg-white border rounded-xl p-1">
                      <button
                        onClick={() => decreaseQty(perfume.id)}
                        className="bg-red-500 text-white px-2 py-0.5 rounded-lg cursor-pointer transition-transform active:scale-95 font-bold"
                      >
                        -
                      </button>
                      <span className="font-semibold px-1">{qty}</span>
                      <button
                        onClick={() => increaseQty(perfume.id)}
                        className="bg-green-500 text-white px-2 py-0.5 rounded-lg cursor-pointer transition-transform active:scale-95 font-bold"
                      >
                        +
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
           {/* // qeybta cart-ka */}
        <div className="bg-orange-100 border rounded-xl p-5 shadow-sm h-fit">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">
            Cart ({totalItems})
          </h2>

          {cart.map((item) => (
            <div key={item.id} className="flex gap-3 border-b pb-3 mb-3">
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 rounded-xl object-cover"
              />

              <div className="flex-1">
                <h3 className="font-bold text-gray-800">{item.name}</h3>
                <p className="text-gray-500 text-sm">Qty: {item.qty}</p>
                <p className="font-semibold text-sm">${(item.price * item.qty).toFixed(2)}</p>

                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => decreaseQty(item.id)}
                    className="bg-red-500 text-white px-2 rounded cursor-pointer transition-transform active:scale-95"
                  >
                    -
                  </button>

                  <button
                    onClick={() => increaseQty(item.id)}
                    className="bg-green-500 text-white px-2 rounded cursor-pointer transition-transform active:scale-95"
                  >
                    +
                  </button>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="bg-gray-700 text-white px-2 rounded cursor-pointer transition-transform active:scale-95 text-xs"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}

          <h3 className="font-bold text-xl mt-4 text-gray-900">
            Total: ${totalPrice.toFixed(2)}
          </h3>

          <button
            onClick={() => setCart([])}
            className="w-full mt-4 bg-red-500 hover:bg-red-600 text-white py-2 rounded-xl cursor-pointer transition-transform active:scale-95 font-medium"
          >
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default PerfumeMenu;