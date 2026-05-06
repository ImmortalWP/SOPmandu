import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-br from-brand-600 via-brand-700 to-indigo-700 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl" />
      </div>
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
          Ready to craft your <br className="hidden sm:block" />perfect SOP?
        </h2>
        <p className="mt-6 text-lg text-brand-100 max-w-2xl mx-auto">
          Join thousands of students who trusted us with their dreams. Start your journey to your dream university today.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/dashboard" className="group inline-flex items-center gap-2 text-base font-semibold bg-white text-brand-700 hover:bg-brand-50 px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl transition-all hover:-translate-y-0.5">
            Get Started Now
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <a href="#pricing" className="inline-flex items-center gap-2 text-base font-semibold text-white border border-white/25 hover:bg-white/10 px-8 py-4 rounded-2xl transition-all">
            View Pricing
          </a>
        </div>
      </div>
    </section>
  );
}
