import TestimonialCard from "./TestimonialCard";

export default function Testimonials() {
  return (
    <section className="container mx-auto px-6 py-24">
      <h2 className="text-3xl font-bold text-center mb-12">Apa Kata Mereka</h2>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <TestimonialCard
          name="Budi Santoso"
          role="Pemilik Toko Sembako"
          message="Sejak pakai HNB SmartAccount, catatan keuangan saya jauh lebih rapi dan gampang dipahami."
        />
        <TestimonialCard
          name="Siti Aisyah"
          role="Owner Kedai Kopi"
          message="Fitur laporan otomatisnya sangat membantu, saya bisa fokus ke pelanggan tanpa pusing hitungan."
        />
        <TestimonialCard
          name="Andi Wijaya"
          role="Freelancer Desain"
          message="Invoice jadi lebih profesional dan cepat dikirim. Klien juga senang."
        />
        <TestimonialCard
          name="Dewi Wulandari"
          role="Pengusaha"
          message="Laporan keuangan jadi lebih rapi,saya jadi mudah urus pajak tiap bulan."
        />
      </div>
    </section>
  );
}
