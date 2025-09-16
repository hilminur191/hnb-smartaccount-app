import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import CTAForm from "@/components/CTAForm";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen items-center">
      <Hero />
      <Features />
      <Testimonials />
      <Pricing />
      <CTAForm />
      <Footer />
    </main>
  );
}
