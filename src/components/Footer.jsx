import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-10">
      <div className="max-w-6xl mx-auto px-6 py-10 grid gap-8 md:grid-cols-3">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-green-500">
            GroceryPal
          </h2>
          <p className="mt-3 text-sm text-gray-400">
            Smart grocery management app that helps you save time,
            reduce waste, and shop smarter.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-white">
            Quick Links
          </h3>

          <div className="flex flex-col gap-2 text-sm">
            <Link to="/" className="hover:text-green-400">Home</Link>
            <Link to="/features" className="hover:text-green-400">Features</Link>
            <Link to="/pricing" className="hover:text-green-400">Pricing</Link>
            <Link to="/contact" className="hover:text-green-400">Contact</Link>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-white">
            Contact
          </h3>

          <p className="text-sm">Email: support@grocerypal.com</p>
          <p className="text-sm mt-2">Phone: +63 900 000 0000</p>

          <div className="flex gap-3 mt-4 text-sm">
            <span className="hover:text-green-400 cursor-pointer">Facebook</span>
            <span className="hover:text-green-400 cursor-pointer">Instagram</span>
            <span className="hover:text-green-400 cursor-pointer">X</span>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-700 text-center py-4 text-sm text-gray-500">
        © {new Date().getFullYear()} GroceryPal. All rights reserved.
      </div>
    </footer>
  );
}