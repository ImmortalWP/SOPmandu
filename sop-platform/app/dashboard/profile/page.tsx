import { Mail, Phone, MapPin, GraduationCap } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Profile</h1>
        <p className="text-sm text-gray-500 mt-1">Manage your account information.</p>
      </div>

      {/* Profile card */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-brand-500 via-brand-600 to-indigo-600" />
        <div className="px-6 sm:px-8 pb-8">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-10">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-400 to-brand-700 flex items-center justify-center text-white text-2xl font-bold shadow-xl border-4 border-white">
              U
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-900">User Name</h2>
              <p className="text-sm text-gray-500">Student • Joined May 2026</p>
            </div>
            <button className="text-sm font-semibold text-brand-600 hover:text-brand-700 border border-brand-200 hover:bg-brand-50 px-4 py-2 rounded-xl transition-all">
              Edit Profile
            </button>
          </div>
        </div>
      </div>

      {/* Info grid */}
      <div className="grid sm:grid-cols-2 gap-4">
        {[
          { icon: Mail, label: "Email", value: "user@example.com" },
          { icon: Phone, label: "Phone", value: "+977 98XXXXXXXX" },
          { icon: MapPin, label: "Location", value: "Kathmandu, Nepal" },
          { icon: GraduationCap, label: "Education", value: "Bachelor's in CS" },
        ].map((item) => (
          <div key={item.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center">
              <item.icon className="w-5 h-5 text-brand-600" />
            </div>
            <div>
              <p className="text-xs text-gray-400 font-medium">{item.label}</p>
              <p className="text-sm font-semibold text-gray-900">{item.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
