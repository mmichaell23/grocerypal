export default function Pricing() {
  return (
    <div className="max-w-6xl mx-auto p-6 text-center">
      <h1 className="text-4xl font-bold mb-10">Pricing</h1>

      <div className="grid md:grid-cols-2 gap-6">
        
        <div className="bg-white p-6 shadow rounded-xl">
          <h2 className="text-2xl font-bold">Free</h2>
          <p className="mt-2">Basic grocery tracking</p>
          <p className="mt-4 text-green-600 font-bold">₱0</p>
        </div>

        <div className="bg-green-100 p-6 shadow rounded-xl border-2 border-green-600">
          <h2 className="text-2xl font-bold">Premium</h2>
          <p className="mt-2">AI + Smart budgeting + insights</p>
          <p className="mt-4 text-green-700 font-bold">
            ₱199/month
          </p>
        </div>

      </div>
    </div>
  );
}