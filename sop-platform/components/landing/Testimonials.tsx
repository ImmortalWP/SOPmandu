import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "MS CS — Stanford",
    content:
      "SOPmandu transformed my application. My writer understood exactly what Stanford looked for. Got admitted with a full scholarship!",
    avatar: "PS",
    gradient: "from-pink-400 to-rose-500",
  },
  {
    name: "Rahul Adhikari",
    role: "MBA — London Business School",
    content:
      "The editing service was outstanding. They restructured my entire SOP while keeping my authentic voice. Highly recommended!",
    avatar: "RA",
    gradient: "from-blue-400 to-indigo-500",
  },
  {
    name: "Anisha Thapa",
    role: "MS Data Science — MIT",
    content:
      "I was struggling to articulate my research experience. The team helped me weave a compelling narrative that highlighted my strengths.",
    avatar: "AT",
    gradient: "from-emerald-400 to-teal-500",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold text-brand-600 uppercase tracking-wider mb-3">Testimonials</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Loved by <span className="bg-gradient-to-r from-brand-600 to-indigo-600 bg-clip-text text-transparent">students everywhere</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((t) => (
            <div key={t.name} className="group bg-white rounded-3xl p-8 border border-gray-100 hover:border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
              <Quote className="w-8 h-8 text-brand-200 mb-6" />
              <p className="text-gray-700 leading-relaxed mb-6 text-sm">&ldquo;{t.content}&rdquo;</p>
              <div className="flex gap-0.5 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <div className="flex items-center gap-3 pt-6 border-t border-gray-100">
                <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-white text-sm font-bold shadow-md`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
