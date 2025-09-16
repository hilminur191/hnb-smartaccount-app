"use client";

import { useState } from "react";

export default function CTAForm() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Terima kasih! Email Kamu: ${email}`);
    setEmail("");
  };

  return (
    <section className="container mx-auto px-6 py-24 text-center">
      <h2 className="text-3xl font-bold mb-4">Coba Gratis HNB SmartAccount</h2>
      <p className="mb-8">
        Masukkan email kamu untuk mulai trial gratis selama 30 hari.
      </p>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
      >
        <input
          type="email"
          required
          placeholder="Email kamu"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-sky-500"
        />
        <button
          type="submit"
          className="px-6 py-3 bg-sky-600 text-white font-semibold rounded-lg hover:bg-sky-700"
        >
          Mulai Trial
        </button>
      </form>
    </section>
  );
}
