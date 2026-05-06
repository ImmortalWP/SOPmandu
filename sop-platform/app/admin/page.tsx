"use client";

import { useEffect, useState } from "react";
import { ShoppingCart, CheckCircle, Clock, TrendingUp, Search } from "lucide-react";
import { useSession } from "next-auth/react";

const statusColor: Record<string, string> = {
  "In Progress": "bg-amber-50 text-amber-700 border border-amber-200",
  "Pending": "bg-gray-100 text-gray-700 border border-gray-200",
  "Completed": "bg-emerald-50 text-emerald-700 border border-emerald-200",
  "Under Review": "bg-brand-50 text-brand-700 border border-brand-200",
};

export default function AdminPage() {
  const { data: session } = useSession();
  const [orders, setOrders] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [ordersRes, usersRes] = await Promise.all([
        fetch("/api/admin/orders"),
        fetch("/api/admin/users"),
      ]);
      const ordersData = await ordersRes.json();
      const usersData = await usersRes.json();

      if (ordersRes.ok) setOrders(ordersData.orders || []);
      if (usersRes.ok) setUsers(usersData.users || []);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateOrder = async (orderId: string, updates: any) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      if (res.ok) {
        fetchData();
      }
    } catch (error) {
      console.error("Failed to update order", error);
    }
  };

  const writers = users.filter(u => u.role === "writer" || u.role === "admin");

  if (loading) {
    return <div className="text-gray-500">Loading admin panel...</div>;
  }

  const activeOrders = orders.filter(o => o.status !== "Completed").length;
  const completedOrders = orders.filter(o => o.status === "Completed").length;

  const stats = [
    { label: "Total Orders", value: orders.length, icon: ShoppingCart, color: "text-brand-600", bg: "bg-brand-50" },
    { label: "Active Orders", value: activeOrders, icon: Clock, color: "text-amber-600", bg: "bg-amber-50" },
    { label: "Completed", value: completedOrders, icon: CheckCircle, color: "text-emerald-600", bg: "bg-emerald-50" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Admin Dashboard</h1>
        <p className="mt-1 text-gray-500">Manage all platform operations here.</p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4 lg:gap-6">
        {stats.map((s) => (
          <div key={s.label} className="group bg-white rounded-2xl p-6 border border-gray-100 shadow-sm transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-11 h-11 rounded-xl ${s.bg} ${s.color} flex items-center justify-center`}>
                <s.icon className="w-5 h-5" />
              </div>
              <TrendingUp className="w-4 h-4 text-gray-300" />
            </div>
            <p className="text-3xl font-extrabold text-gray-900">{s.value}</p>
            <p className="text-sm text-gray-500 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">All Orders</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="bg-gray-50/80 text-xs font-semibold text-gray-500 uppercase">
                <th className="px-6 py-3">Order</th>
                <th className="px-6 py-3">Client</th>
                <th className="px-6 py-3">Type</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Assign Writer</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {orders.map((o: any) => (
                <tr key={o._id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-medium text-gray-900">{o.title}</p>
                    <p className="text-xs text-gray-500">{new Date(o.createdAt).toLocaleDateString()}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-medium text-gray-900">{o.user?.name || "Unknown"}</p>
                    <p className="text-xs text-gray-500">{o.user?.email || "Unknown"}</p>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{o.serviceType}</td>
                  <td className="px-6 py-4">
                    <select
                      value={o.status}
                      onChange={(e) => updateOrder(o._id, { status: e.target.value })}
                      className={`text-xs font-medium rounded-lg px-2 py-1 outline-none cursor-pointer ${statusColor[o.status] || "bg-gray-50"}`}
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Under Review">Under Review</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </td>
                  <td className="px-6 py-4">
                    <select
                      value={o.assignedWriter?._id || ""}
                      onChange={(e) => updateOrder(o._id, { assignedWriter: e.target.value })}
                      className="border border-gray-200 text-sm rounded-lg px-2 py-1 outline-none cursor-pointer focus:border-brand-500"
                    >
                      <option value="">Unassigned</option>
                      {writers.map((w: any) => (
                        <option key={w._id} value={w._id}>{w.name}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
              {orders.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-gray-500">No orders found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
