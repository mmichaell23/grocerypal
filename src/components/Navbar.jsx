import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white shadow p-4">

      {/* APP NAME (TOP) */}
      <div className="text-center">
        <h1 className="text-green-400 font-bold text-xl">
          GroceryPal
        </h1>
      </div>

      {/* NAV LINKS (BELOW TITLE, HORIZONTAL) */}
      <div className="mt-3 flex justify-center gap-6 text-sm md:text-base">
        <Link to="/" className="hover:text-green-400 transition">
          Home
        </Link>

        <Link to="/features" className="hover:text-green-400 transition">
          Features
        </Link>

        <Link to="/pricing" className="hover:text-green-400 transition">
          Pricing
        </Link>

        <Link to="/contact" className="hover:text-green-400 transition">
          Contact
        </Link>
      </div>

    </nav>
  );
}