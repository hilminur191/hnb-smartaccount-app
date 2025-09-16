import PricingCard from "./PricingCard";

export default function Pricing() {
  return (
    <section className="container mx-auto px-6 py-24">
      <h2 className="text-3xl font-bold text-center mb-12">
        Pilih Paket Sesuai Kebutuhan
      </h2>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <PricingCard
          name="Gratis"
          price="Rp0"
          features={["Catatan transaksi dasar", "Laporan sederhana", "1 user"]}
        />
        <PricingCard
          name="Pro"
          price="Rp99.000/bulan"
          features={[
            "Semua fitur Gratis",
            "Laporan lengkap",
            "Invoice & faktur",
            "5 user",
          ]}
          highlight
        />
        <PricingCard
          name="Bisnis"
          price="Rp199.000/bulan"
          features={[
            "Semua fitur Pro",
            "Akses tak terbatas",
            "Support prioritas",
            "Integrasi API",
          ]}
        />
      </div>
    </section>
  );
}
