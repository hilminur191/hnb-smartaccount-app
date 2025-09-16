type FeatureCardProps = {
  title: string;
  description: string;
  icon?: React.ReactNode;
};

export default function FeatureCard({
  title,
  description,
  icon,
}: FeatureCardProps) {
  return (
    <div className="p-6 rounded-xl border bg-white shadow-sm text-center">
      <div className="flex justify-center mb-4">{icon}</div>
      <h3 className="text-xl font-semibold text-gray-600">{title}</h3>
      <p className="mt-2 text-gray-600">{description}</p>
    </div>
  );
}
