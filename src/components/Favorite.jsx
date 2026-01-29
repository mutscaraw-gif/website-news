import React, { useEffect, useReducer } from "react";
import { favoriteReducer, initialState } from "./favoriteReducer";
import { HeartIcon as HeartSolid } from "@heroicons/react/24/solid";

export default function Favorite() {
  const [favorites, dispatch] = useReducer(favoriteReducer, initialState);

  useEffect(() => {
    const storedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];
    storedFavorites.forEach((item) => {
      dispatch({ type: "ADD", payload: item });
    });
  }, []);

  const handleRemove = (url) => {
    dispatch({ type: "REMOVE", payload: url });
    const updated = favorites.filter((item) => item.url !== url);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  const handleClear = () => {
    if (window.confirm("Apakah kamu yakin ingin menghapus semua favorit?")) {
      dispatch({ type: "CLEAR" });
      localStorage.removeItem("favorites");
    }
  };

  return (
    <div className="p-20 min-h-screen w-screen bg-gray-50">
      <h1 className="text-2xl font-bold mb-4 text-black">Favorit Saya</h1>

      {favorites.length === 0 ? (
        <p className="text-gray-500">Belum ada favorit.</p>
      ) : (
        <ul className="space-y-4">
          {favorites.map((item, index) => (
            <li
              key={item.uuid || item.url || index}
              className="flex items-start gap-4 border p-3 rounded"
            >
              {item.image_url && (
                <img
                  src={item.image_url}
                  alt={item.title}
                  className="w-24 h-24 object-cover rounded"
                />
              )}
              <div className="flex-1">
                <h3 className="font-semibold text-black">{item.title}</h3>
                {item.description && (
                  <p className="text-gray-600 text-sm">{item.description}</p>
                )}
              </div>
               <button onClick={() => handleRemove(item.url)} className="ml-2" >
      <HeartSolid className="h-6 w-6 text-red-500 hover:text-gray-400" />
    </button>
            </li>
          ))}
        </ul>
      )}

      {favorites.length > 0 && (
        <button
          onClick={handleClear}
          className="mt-6 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
        >
          Clear All
        </button>
      )}
    </div>
  );
}
