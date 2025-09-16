export default function Hero() {
  return (
    <section className="container mx-auto px-6 py-24 text-center">
      <h1 className="text-4xl sm:text-5xl font-extrabold">HNB SmartAccount</h1>
      <p className="mt-4 text-lg">
        Akuntansi mudah dan cepat untuk UMKM Indonesia.
      </p>
      <div className="mt-8 flex items-center justify-center gap-4">
        <a
          href="#"
          className="px-6 py-3 rounded-lg bg-sky-600 text-white font-semibold hover:bg-sky-700"
        >
          Mulai Trial
        </a>
        <a href="#" className="px-6 py-3 rounded-lg border border-gray-300">
          Lihat Fitur
        </a>
      </div>
    </section>
  );
}
