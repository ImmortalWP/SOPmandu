"use client";

import { useEffect, useState } from "react";
import { PenTool, CheckCircle, Clock } from "lucide-react";
import { useSession } from "next-auth/react";

const statusColor: Record<string, string> = {
  "In Progress": "bg-amber-50 text-amber-700 border border-amber-200",
  "Pending": "bg-gray-100 text-gray-700 border border-gray-200",
  "Completed": "bg-emerald-50 text-emerald-700 border border-emerald-200",
  "Under Review": "bg-brand-50 text-brand-700 border border-brand-200",
};

export default function WriterPage() {
  const { data: session } = useSession();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/writer/orders");
      const data = await res.json();
      if (res.ok) {
        setOrders(data.orders || []);
      }
    } catch (error) {
      console.error("Error fetching writer orders:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (orderId: string, status: string) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        fetchData();
      }
    } catch (error) {
      console.error("Failed to update status", error);
    }
  };

  if (loading) {
    return <div className="text-gray-500">Loading writer tasks...</div>;
  }

  const activeTasks = orders.filter(o => o.status !== "Completed").length;
  const completedTasks = orders.filter(o => o.status === "Completed").length;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Writer Dashboard</h1>
        <p className="mt-1 text-gray-500">Manage your assigned SOP writing tasks.</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4 lg:gap-6">
        <div className="group bg-white rounded-2xl p-6 border border-gray-100 shadow-sm transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-gray-900">{activeTasks}</p>
          <p className="text-sm text-gray-500 mt-1">Active Tasks</p>
        </div>
        
        <div className="group bg-white rounded-2xl p-6 border border-gray-100 shadow-sm transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-gray-900">{completedTasks}</p>
          <p className="text-sm text-gray-500 mt-1">Completed Tasks</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">Your Assigned Orders</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="bg-gray-50/80 text-xs font-semibold text-gray-500 uppercase">
                <th className="px-6 py-3">Task</th>
                <th className="px-6 py-3">Client details</th>
                <th className="px-6 py-3">Target</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {orders.map((o: any) => (
                <tr key={o._id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-medium text-gray-900">{o.title}</p>
                    <p className="text-xs text-brand-600">{o.serviceType}</p>
                    {o.deadline && (
                      <p className="text-xs text-red-500 mt-1">Due: {new Date(o.deadline).toLocaleDateString()}</p>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-medium text-gray-900">{o.user?.name || "Unknown"}</p>
                    <p className="text-xs text-gray-500 line-clamp-2 max-w-[200px]" title={o.notes}>{o.notes || "No notes provided"}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-gray-900">{o.targetUniversity}</p>
                    <p className="text-xs text-gray-500">{o.program}</p>
                  </td>
                  <td className="px-6 py-4">
                    <select
                      value={o.status}
                      onChange={(e) => updateStatus(o._id, e.target.value)}
                      className={`text-xs font-medium rounded-lg px-2 py-1 outline-none cursor-pointer ${statusColor[o.status] || "bg-gray-50"}`}
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Under Review">Under Review</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-gray-500">No tasks assigned to you yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
