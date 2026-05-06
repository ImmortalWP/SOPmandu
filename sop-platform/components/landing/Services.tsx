import { PenTool, Edit3, CheckCircle, ArrowRight } from "lucide-react";

const services = [
  {
    icon: PenTool,
    title: "SOP Writing",
    description:
      "Get a professionally written Statement of Purpose from scratch, tailored to your target university and program. Our writers craft narratives that captivate admissions committees.",
    features: [
      "Custom-written from scratch",
      "University-specific tailoring",
      "Unlimited revisions",
    ],
    gradient: "from-brand-500 to-indigo-600",
    shadow: "shadow-brand-500/20",
  },
  {
    icon: Edit3,
    title: "SOP Editing",
    description:
      "Already have a draft? Our expert editors will refine your SOP for clarity, impact, and flow — ensuring every word counts and your story shines through.",
    features: [
      "Structure & flow refinement",
      "Grammar & style polish",
      "Detailed feedback notes",
    ],
    gradient: "from-emerald-500 to-teal-600",
    shadow: "shadow-emerald-500/20",
  },
  {
    icon: CheckCircle,
    title: "SOP Review",
    description:
      "Get expert feedback on your SOP with a comprehensive review. We'll identify strengths, weaknesses, and provide actionable suggestions for improvement.",
    features: [
      "Comprehensive analysis",
      "Scored evaluation",
      "Improvement roadmap",
    ],
    gradient: "from-amber-500 to-orange-600",
    shadow: "shadow-amber-500/20",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold text-brand-600 uppercase tracking-wider mb-3">
            Our Services
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Everything you need to{" "}
            <span className="bg-gradient-to-r from-brand-600 to-indigo-600 bg-clip-text text-transparent">
              stand out
            </span>
          </h2>
          <p className="mt-4 text-gray-600 text-lg">
            Choose the service that fits your needs. Every option includes
            personalized attention from our expert team.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className={`group relative bg-white rounded-3xl p-8 border border-gray-100 hover:border-gray-200 shadow-sm hover:shadow-xl ${service.shadow} transition-all duration-300 hover:-translate-y-1`}
            >
              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center shadow-lg ${service.shadow} mb-6`}
              >
                <service.icon className="w-7 h-7 text-white" />
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6 text-sm">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2.5 mb-8">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2.5 text-sm text-gray-700"
                  >
                    <div className="w-5 h-5 rounded-full bg-green-50 flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-3.5 h-3.5 text-green-600" />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              <button className="group/btn inline-flex items-center gap-2 text-sm font-semibold text-brand-600 hover:text-brand-700 transition-colors">
                Learn more
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
