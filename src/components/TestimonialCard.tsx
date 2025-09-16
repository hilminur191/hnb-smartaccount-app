type TestimonialCardProps = {
  name: string;
  role: string;
  message: string;
};

export default function TestimonialCard({
  name,
  role,
  message,
}: TestimonialCardProps) {
  return (
    <div className="p-6 rounded-xl border bg-white shadow-sm">
      <p className="text-gray-700 italic">&quot;{message}&quot;</p>
      <div className="mt-4">
        <p className="font-semibold text-gray-500">{name}</p>
        <p className="text-sm text-gray-500">{role}</p>
      </div>
    </div>
  );
}
