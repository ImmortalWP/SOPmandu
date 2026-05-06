import { ShoppingCart, Clock, CheckCircle, TrendingUp } from "lucide-react";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { dbConnect } from "@/lib/db";
import Order from "@/models/Order";

const statusColor: Record<string, string> = {
  "In Progress": "bg-amber-50 text-amber-700 border border-amber-200",
  Completed: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  "Under Review": "bg-brand-50 text-brand-700 border border-brand-200",
};

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  
  let orders: any[] = [];
  let stats = [
    { label: "Total Orders", value: "0", change: "0 this month", icon: ShoppingCart, color: "text-brand-600", bg: "bg-brand-50", border: "border-brand-100" },
    { label: "In Progress", value: "0", change: "0 due this week", icon: Clock, color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-100" },
    { label: "Completed", value: "0", change: "0 on time", icon: CheckCircle, color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-100" },
  ];

  if (session?.user) {
    await dbConnect();
    const { role, id } = session.user as any;
    let filter = {};
    if (role === "user") filter = { user: id };
    else if (role === "writer") filter = { assignedWriter: id };
    
    orders = await Order.find(filter).sort({ createdAt: -1 }).lean();
    
    const totalOrders = orders.length;
    const inProgress = orders.filter(o => o.status === "In Progress" || o.status === "Pending").length;
    const completed = orders.filter(o => o.status === "Completed").length;

    stats[0].value = totalOrders.toString();
    stats[1].value = inProgress.toString();
    stats[2].value = completed.toString();
  }

  const recentOrders = orders.slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">Welcome back 👋</h1>
        <p className="mt-1 text-gray-500">Here&apos;s what&apos;s happening with your SOPs today.</p>
      </div>

      {/* Stat cards */}
      <div className="grid sm:grid-cols-3 gap-4 lg:gap-6">
        {stats.map((s) => (
          <div key={s.label} className={`group bg-white rounded-2xl p-6 border ${s.border} shadow-sm hover:shadow-md transition-all duration-300`}>
            <div className="flex items-center justify-between mb-4">
              <div className={`w-11 h-11 rounded-xl ${s.bg} ${s.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <s.icon className="w-5 h-5" />
              </div>
              <TrendingUp className="w-4 h-4 text-gray-300" />
            </div>
            <p className="text-3xl font-extrabold text-gray-900">{s.value}</p>
            <p className="text-sm text-gray-500 mt-1">{s.label}</p>
            <p className="text-xs text-gray-400 mt-2">{s.change}</p>
          </div>
        ))}
      </div>

      {/* Recent orders table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-900">Recent Orders</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50/80">
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Order ID</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">University</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden sm:table-cell">Program</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {recentOrders.map((order: any) => (
                <tr key={order._id.toString()} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-gray-900">{order.title}</td>
                  <td className="px-6 py-4 text-gray-700">{order.targetUniversity}</td>
                  <td className="px-6 py-4 text-gray-500 hidden sm:table-cell">{order.program}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2.5 py-1 rounded-lg text-xs font-medium ${statusColor[order.status] || "bg-gray-50 text-gray-700 border border-gray-200"}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-500 hidden md:table-cell">{new Date(order.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}

              {recentOrders.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                    No recent orders.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
