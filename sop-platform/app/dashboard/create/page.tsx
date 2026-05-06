"use client";

import { PenTool, Edit3, CheckCircle, Loader2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { PRICING, getPriceNPR } from "@/lib/pricing";

const serviceTypes = [
  { icon: PenTool, title: "SOP Writing", description: "Get a complete SOP written from scratch by our experts.", gradient: "from-brand-500 to-indigo-600", shadow: "shadow-brand-500/20" },
  { icon: Edit3, title: "SOP Editing", description: "Have your existing SOP refined and polished professionally.", gradient: "from-emerald-500 to-teal-600", shadow: "shadow-emerald-500/20" },
  { icon: CheckCircle, title: "SOP Review", description: "Get detailed feedback and a scored evaluation of your SOP.", gradient: "from-amber-500 to-orange-600", shadow: "shadow-amber-500/20" },
];

export default function CreateOrderPage() {
  const router = useRouter();
  
  const [serviceType, setServiceType] = useState<string>("Writing");
  const [targetUniversity, setTargetUniversity] = useState("");
  const [program, setProgram] = useState("");
  const [country, setCountry] = useState("");
  const [deadline, setDeadline] = useState("");
  const [notes, setNotes] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const currentPrice = getPriceNPR(serviceType);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      // 1. Create the order
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceType,
          targetUniversity,
          program,
          country,
          deadline,
          notes,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to create order");
      }

      // 2. Initiate Khalti payment
      const khaltiRes = await fetch("/api/payment/khalti/initiate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId: data.order._id }),
      });

      const khaltiData = await khaltiRes.json();

      if (!khaltiRes.ok) {
        throw new Error(khaltiData.error || "Failed to initiate payment");
      }

      // 3. Redirect to Khalti checkout
      window.location.href = khaltiData.paymentUrl;
      
    } catch (err: any) {
      setError(err.message);
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Create Order</h1>
        <p className="text-sm text-gray-500 mt-1">Choose a service type to get started.</p>
      </div>

      {/* Service selection */}
      <div className="grid sm:grid-cols-3 gap-4">
        {serviceTypes.map((s) => (
          <button 
            key={s.title} 
            onClick={() => setServiceType(s.title.replace("SOP ", ""))}
            className={`group text-left bg-white rounded-2xl p-6 border ${serviceType === s.title.replace("SOP ", "") ? "border-brand-500 ring-2 ring-brand-500/20" : "border-gray-100 hover:border-gray-200"} shadow-sm hover:shadow-lg ${s.shadow} transition-all duration-300 hover:-translate-y-1`}
          >
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.gradient} flex items-center justify-center shadow-lg ${s.shadow} mb-4 group-hover:scale-110 transition-transform`}>
              <s.icon className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-bold text-gray-900 mb-1">{s.title}</h3>
            <p className="text-xs text-gray-500 mb-4">{s.description}</p>
            <p className="text-sm font-bold text-brand-600">₹{getPriceNPR(s.title.replace("SOP ", "")).toLocaleString()}</p>
          </button>
        ))}
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8 space-y-6">
        <h2 className="text-lg font-bold text-gray-900">Order Details</h2>
        
        {error && (
          <div className="p-4 rounded-xl bg-red-50 text-red-600 text-sm font-medium border border-red-100">
            {error}
          </div>
        )}

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Target University</label>
            <input required type="text" value={targetUniversity} onChange={(e) => setTargetUniversity(e.target.value)} placeholder="e.g., MIT" className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-300 transition-all" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Program</label>
            <input required type="text" value={program} onChange={(e) => setProgram(e.target.value)} placeholder="e.g., MS Computer Science" className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-300 transition-all" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Country</label>
            <input type="text" value={country} onChange={(e) => setCountry(e.target.value)} placeholder="e.g., United States" className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-300 transition-all" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Deadline</label>
            <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-300 transition-all" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Additional Notes</label>
          <textarea rows={4} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Tell us more about your background and goals..." className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-300 transition-all resize-none" />
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div>
            <p className="text-sm text-gray-500">Total Price</p>
            <p className="text-2xl font-bold text-gray-900">₹{currentPrice.toLocaleString()}</p>
          </div>
          <button type="submit" disabled={isLoading} className="flex items-center gap-2 text-sm font-semibold text-white bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-700 hover:to-brand-800 px-8 py-3 rounded-xl shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 transition-all disabled:opacity-70 disabled:cursor-not-allowed">
            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Proceed to Payment"}
          </button>
        </div>
      </form>
    </div>
  );
}
