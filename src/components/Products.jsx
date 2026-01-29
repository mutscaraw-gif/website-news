import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { HeartIcon as HeartOutline } from "@heroicons/react/24/outline";
import { HeartIcon as HeartSolid } from "@heroicons/react/24/solid";

export default function Products() {
  const [posts, setPosts] = useState([]);
  const [likedPosts, setLikedPosts] = useState({});
  const [loading, setLoading] = useState(true);

  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") || "";

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          "https://api.thenewsapi.com/v1/news/all?api_token=qmgxKUSQHO1kuMjytxRRmp64WUjwfTI4SwBubckN&language=en&limit=3"
        );
        const data = await response.json();
        setPosts(data.data || []);
      } catch (error) {
        console.error("Gagal fetch data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();

    const storedFavorites = JSON.parse(localStorage.getItem("favorites")) || [];
    const initialLiked = {};
    storedFavorites.forEach((fav) => {
      initialLiked[fav.url] = true;
    });
    setLikedPosts(initialLiked);
  }, []);

  const toggleLike = (post) => {
    setLikedPosts((prev) => {
      const newState = { ...prev, [post.url]: !prev[post.url] };

      let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

      if (newState[post.url]) {
        if (!favorites.find((fav) => fav.url === post.url)) {
          favorites.push(post);
        }
      } else {
        favorites = favorites.filter((fav) => fav.url !== post.url);
      }

      localStorage.setItem("favorites", JSON.stringify(favorites));
      return newState;
    });
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-xl font-semibold text-gray-700 animate-pulse text-center">
          Loading data...
        </p>
      </div>
    );
  }

  const filteredPosts = posts.filter((post) => {
    const q = search.toLowerCase();
    return (
      post.title?.toLowerCase().includes(q) ||
      post.description?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-gray-50 w-screen min-h-screen px-6 py-20">
      <div className="max-w-6xl mx-auto text-center mb-10">
        <h2 className="text-3xl font-bold text-black mb-2">Jelajahi Berita Kami</h2>
        <p className="text-gray-600">
          Dapatkan informasi terkini dan terpercaya dari berbagai sumber berita pilihan kami.
        </p>
      </div>

      {/* SEARCH */}
      <div className="flex justify-center mb-12">
        <label className="input text-black flex items-center border border-gray-300 rounded-lg px-4 py-2 shadow-sm hover:border-black focus-within:border-black transition">
          <input
            type="text"
            className="flex-1 text-black placeholder:text-gray-400 focus:outline-none"
            required
            placeholder="Search"
            value={search}
            onChange={(e) =>
              e.target.value
                ? setSearchParams({ search: e.target.value })
                : setSearchParams({})
            }
          />
          <svg
            className="h-5 w-5 text-black ml-2"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
        </label>
      </div>

      {/* GRID */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {filteredPosts.length === 0 ? (
          <p className="text-gray-600 col-span-full text-center">
            Tidak ada data ditemukan.
          </p>
        ) : (
          filteredPosts.map((post) => (
            <div
              key={post.uuid}
              className="relative p-6 border rounded-lg shadow-md bg-white hover:shadow-lg transition"
            >
              <button
                onClick={() => toggleLike(post)}
                className="absolute top-4 right-4"
              >
                {likedPosts[post.url] ? (
                  <HeartSolid className="h-6 w-6 text-red-500" />
                ) : (
                  <HeartOutline className="h-6 w-6 text-gray-400 hover:text-red-500" />
                )}
              </button>
              {post.image_url && (
                <img
                  src={post.image_url}
                  alt={post.title}
                  className="w-full h-48 object-cover rounded-md mb-4"
                />
              )}
              <h2 className="text-xl font-semibold mb-3 text-gray-900">
                {post.title}
              </h2>
              <p className="text-gray-600 text-sm mb-4">{post.description}</p>
              <Link
                to={`/berita_detail/${post.uuid}`}
                className="mt-auto text-blue-700 font-medium hover:underline"
              >
                Read More
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
