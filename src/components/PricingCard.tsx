type PricingCardProps = {
  name: string;
  price: string;
  features: string[];
  highlight?: boolean;
};

export default function PricingCard({
  name,
  price,
  features,
  highlight,
}: PricingCardProps) {
  return (
    <div
      className={`p-8 rounded-2xl border shadow-sm flex flex-col ${
        highlight ? "bg-sky-50 border-sky-500" : "bg-white"
      }`}
    >
      <h3 className="text-2xl font-bold text-gray-700">{name}</h3>
      <p className="mt-2 text-3xl font-extrabold text-sky-600">{price}</p>
      <ul className="mt-6 space-y-2 text-gray-700 flex-1">
        {features.map((f, i) => (
          <li key={i}>• {f}</li>
        ))}
      </ul>
      <button
        className={`mt-6 px-6 py-3 rounded-lg font-semibold text-gray-700 border-gray-400 ${
          highlight
            ? "bg-sky-600 text-white hover:bg-sky-700"
            : "border border-gray-300 hover:bg-gray-50"
        }`}
      >
        Pilih Paket
      </button>
    </div>
  );
}
