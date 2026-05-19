import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="bg-gray-50">

      {/* HERO */}
      <section className="text-center px-6 py-24 bg-gradient-to-br from-green-50 to-white">
        <h1 className="text-5xl font-bold text-green-600">
          GroceryPal
        </h1>

        <p className="mt-4 text-lg text-gray-600 max-w-xl mx-auto">
          Smart grocery management app that helps you reduce waste,
          save money, and organize your shopping effortlessly.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Link
            to="/features"
            className="bg-green-600 text-white px-6 py-3 rounded-xl"
          >
            Explore Features
          </Link>

          <Link
            to="/pricing"
            className="border border-green-600 text-green-600 px-6 py-3 rounded-xl"
          >
            View Pricing
          </Link>
        </div>
      </section>

      {/* FEATURES */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-6">
        
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-bold">🧠 Smart AI Lists</h3>
          <p className="text-gray-500 mt-2">
            Automatically generate grocery lists based on your habits.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-bold">📦 Inventory Tracking</h3>
          <p className="text-gray-500 mt-2">
            Keep track of what’s in your fridge and pantry.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h3 className="text-xl font-bold">💰 Save Money</h3>
          <p className="text-gray-500 mt-2">
            Avoid duplicate purchases and unnecessary spending.
          </p>
        </div>

      </section>

      {/* CTA SECTION */}
      <section className="text-center py-20 bg-green-600 text-white">
        <h2 className="text-3xl font-bold">
          Start Shopping Smarter Today
        </h2>

        <p className="mt-2 text-green-100">
          GroceryPal helps you stay organized and reduce waste.
        </p>

        <Link
          to="/contact"
          className="mt-6 inline-block bg-white text-green-600 px-6 py-3 rounded-xl font-semibold"
        >
          Get Started
        </Link>
      </section>

    </div>
  );
}