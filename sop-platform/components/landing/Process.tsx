import { ClipboardList, UserCheck, FileCheck } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: ClipboardList,
    title: "Submit Your Details",
    description:
      "Fill out a brief questionnaire about your background, achievements, target universities, and program preferences. The more we know, the better we craft.",
    color: "from-brand-500 to-brand-600",
  },
  {
    step: "02",
    icon: UserCheck,
    title: "Get Matched with a Writer",
    description:
      "We pair you with an expert writer who specializes in your field of study. They'll reach out to understand your unique story and vision.",
    color: "from-emerald-500 to-emerald-600",
  },
  {
    step: "03",
    icon: FileCheck,
    title: "Receive Your SOP",
    description:
      "Get your polished, university-ready SOP within the agreed timeline. Request revisions until you're 100% satisfied — we don't stop until it's perfect.",
    color: "from-amber-500 to-amber-600",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold text-brand-600 uppercase tracking-wider mb-3">
            How It Works
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Simple 3-step{" "}
            <span className="bg-gradient-to-r from-brand-600 to-indigo-600 bg-clip-text text-transparent">
              process
            </span>
          </h2>
          <p className="mt-4 text-gray-600 text-lg">
            From submission to delivery, we keep things streamlined and
            stress-free.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12 relative">
          {/* Connector line (desktop) */}
          <div className="hidden md:block absolute top-16 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-brand-200 via-emerald-200 to-amber-200" />

          {steps.map((item) => (
            <div key={item.step} className="relative text-center group">
              {/* Step circle */}
              <div className="relative mx-auto mb-6">
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-xl mx-auto group-hover:scale-110 transition-transform duration-300`}
                >
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-white border-2 border-gray-100 flex items-center justify-center shadow-sm">
                  <span className="text-xs font-bold text-gray-900">
                    {item.step}
                  </span>
                </div>
              </div>

              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed max-w-xs mx-auto">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
