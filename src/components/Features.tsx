import FeatureCard from "./FeatureCard";
import { ChartBar, Receipt, FileText } from "lucide-react";

export default function Features() {
  return (
    <section className="container mx-auto px-6 py-24">
      <h2 className="text-3xl font-bold text-center mb-12">Fitur Utama</h2>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <FeatureCard
          title="Laporan Keuangan Otomatis"
          description="Buat laporan dengan sekali klik, tanpa repot."
          icon={<ChartBar className="w-10 h-10 text-sky-600" />}
        />
        <FeatureCard
          title="Pencatatan Transaksi Mudah"
          description="Input transaksi harian jadi cepat dan rapi."
          icon={<Receipt className="w-10 h-10 text-sky-600" />}
        />
        <FeatureCard
          title="Faktur & Invoice"
          description="Kirim invoice profesional ke klien dengan mudah."
          icon={<FileText className="w-10 h-10 text-sky-600" />}
        />
      </div>
    </section>
  );
}
