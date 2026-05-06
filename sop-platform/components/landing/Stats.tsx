import { Users, Trophy, GraduationCap, Globe } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "2,500+",
    label: "Students Helped",
    color: "text-brand-600",
    bg: "bg-brand-50",
  },
  {
    icon: Trophy,
    value: "96%",
    label: "Success Rate",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    icon: GraduationCap,
    value: "150+",
    label: "Universities",
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    icon: Globe,
    value: "30+",
    label: "Countries",
    color: "text-rose-600",
    bg: "bg-rose-50",
  },
];

export default function Stats() {
  return (
    <section className="py-16 bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="group text-center p-6 rounded-2xl hover:bg-gray-50/80 transition-all duration-300"
            >
              <div
                className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${stat.bg} ${stat.color} mb-4 group-hover:scale-110 transition-transform`}
              >
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-gray-500 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
