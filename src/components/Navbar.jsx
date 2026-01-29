import { Link } from "react-router-dom";
import { HeartIcon } from "@heroicons/react/24/outline";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 border-b border-gray-200 bg-white z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <span className="text-2xl font-semibold tracking-wide text-black">
              NEWS
            </span>

            <nav className="hidden md:flex items-center gap-6 font-medium">
              <li>
                <Link to="/" className="hover:text-black text-gray-600 border-b-2 border-blue-600">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/berita" className="hover:text-black text-gray-600">
                  Berita
                </Link>
              </li>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/favorite"
              className="rounded-md border p-2 hover:border-black hover:bg-gray-50 transition">
              <HeartIcon className="h-6 w-6 text-gray-700 hover:text-red-500" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
