import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";

export default function ProductsDetail() {
  const { id } = useParams(); 
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `https://api.thenewsapi.com/v1/news/uuid/${id}?api_token=qmgxKUSQHO1kuMjytxRRmp64WUjwfTI4SwBubckN`
        );
        const data = await response.json();
        console.log("Detail response:", data);
        setPost(data);
      } catch (error) {
        console.error("Gagal fetch data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  if (loading) {
    return <p className="text-center mt-20">Loading...</p>;
  }

  if (!post) {
    return <p className="text-center mt-20 text-black">Data tidak ditemukan</p>;
  }

  return (
    <div className="bg-gray-50 w-screen min-h-screen px-6 py-30">
      <div className="max-w-6xl mx-auto">
        {/* BACK */}
        <Link
          to="/berita"
          className="inline-flex items-center gap-2 text-pink-600 font-medium hover:underline mb-10"
        >
          <FiArrowLeft /> Kembali ke Berita
        </Link>

        {/* Image */}
        {post.image_url && (
          <img
            src={post.image_url}
            alt={post.title}
            className="w-full h-[300px] object-cover rounded-2xl shadow"
          />
        )}

        {/* Info */}
        <div className="flex flex-col justify-center mt-8">
          <h1 className="text-4xl font-bold text-black mb-3">{post.title}</h1>
          {post.description && (
            <p className="text-gray-700 leading-relaxed mb-6">{post.description}</p>
          )}
          {post.keywords && (
            <p className="text-sm text-gray-500 mb-6">
              <strong>Kata kunci:</strong> {post.keywords}
            </p>
          )}
          {post.published_at && (
            <p className="text-sm text-gray-400 mb-6">
              Dipublikasikan: {new Date(post.published_at).toLocaleString()}
            </p>
          )}
          {post.url && (
            <a
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline mb-6"
            >
              Baca selengkapnya di sumber asli
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
