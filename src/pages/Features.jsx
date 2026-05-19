const features = [
  "AI-generated shopping lists",
  "Barcode scanning",
  "Expiry reminders",
  "Price tracking",
  "Meal planning suggestions",
];

export default function Features() {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-6">Features</h1>

      <div className="grid md:grid-cols-2 gap-4">
        {features.map((item, i) => (
          <div key={i} className="bg-white p-4 shadow rounded-xl">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}