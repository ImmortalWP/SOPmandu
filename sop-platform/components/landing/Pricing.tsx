import { Check } from "lucide-react";
import Link from "next/link";

const tiers = [
  {
    name: "Basic",
    price: "₹4,999",
    description: "Perfect for a single application",
    features: ["1 SOP draft", "2 revisions", "5-day delivery", "Email support"],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Standard",
    price: "₹9,999",
    description: "Most popular for serious applicants",
    features: ["1 SOP draft", "Unlimited revisions", "3-day delivery", "Priority support", "University research", "Interview prep tips"],
    cta: "Get Started",
    popular: true,
  },
  {
    name: "Premium",
    price: "₹19,999",
    description: "Complete application package",
    features: ["3 SOP drafts", "Unlimited revisions", "48-hour delivery", "1-on-1 consultation", "University research", "LOR guidance", "Application review"],
    cta: "Get Started",
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold text-brand-600 uppercase tracking-wider mb-3">Pricing</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Plans that <span className="bg-gradient-to-r from-brand-600 to-indigo-600 bg-clip-text text-transparent">fit your needs</span>
          </h2>
          <p className="mt-4 text-gray-600 text-lg">No hidden fees. Pick a plan and get started in minutes.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-start">
          {tiers.map((tier) => (
            <div key={tier.name} className={`relative rounded-3xl p-8 border transition-all duration-300 hover:-translate-y-1 ${tier.popular ? "bg-gradient-to-b from-brand-600 to-brand-700 border-brand-500 shadow-2xl shadow-brand-500/25 text-white scale-105" : "bg-white border-gray-100 hover:border-gray-200 shadow-sm hover:shadow-lg"}`}>
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-white text-brand-700 text-xs font-bold rounded-full shadow-lg">
                  MOST POPULAR
                </div>
              )}
              <h3 className={`text-lg font-bold ${tier.popular ? "text-white" : "text-gray-900"}`}>{tier.name}</h3>
              <p className={`text-sm mt-1 ${tier.popular ? "text-brand-100" : "text-gray-500"}`}>{tier.description}</p>
              <div className="mt-6 mb-8">
                <span className={`text-4xl font-extrabold ${tier.popular ? "text-white" : "text-gray-900"}`}>{tier.price}</span>
                <span className={`text-sm ml-1 ${tier.popular ? "text-brand-200" : "text-gray-500"}`}>/ SOP</span>
              </div>
              <ul className="space-y-3 mb-8">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm">
                    <Check className={`w-4 h-4 flex-shrink-0 ${tier.popular ? "text-brand-200" : "text-green-500"}`} />
                    <span className={tier.popular ? "text-brand-50" : "text-gray-700"}>{f}</span>
                  </li>
                ))}
              </ul>
              <Link href="/dashboard" className={`block text-center py-3 px-6 rounded-xl font-semibold text-sm transition-all ${tier.popular ? "bg-white text-brand-700 hover:bg-brand-50 shadow-lg" : "bg-gray-900 text-white hover:bg-gray-800 shadow-md"}`}>
                {tier.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
