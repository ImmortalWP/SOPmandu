import { ShoppingCart, Search, Filter } from "lucide-react";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { dbConnect } from "@/lib/db";
import Order from "@/models/Order";

const statusColor: Record<string, string> = {
  "In Progress": "bg-amber-50 text-amber-700 border border-amber-200",
  Completed: "bg-emerald-50 text-emerald-700 border border-emerald-200",
  "Under Review": "bg-brand-50 text-brand-700 border border-brand-200",
};

export default async function OrdersPage() {
  const session = await getServerSession(authOptions);
  let orders: any[] = [];

  if (session?.user) {
    await dbConnect();
    const { role, id } = session.user as any;
    
    let filter = {};
    if (role === "user") filter = { user: id };
    else if (role === "writer") filter = { assignedWriter: id };
    
    orders = await Order.find(filter).sort({ createdAt: -1 }).lean();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Orders</h1>
          <p className="text-sm text-gray-500 mt-1">Manage all your SOP orders in one place.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input type="text" placeholder="Search..." className="pl-10 pr-4 py-2 text-sm bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-300" />
          </div>
          <button className="p-2 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
            <Filter className="w-4 h-4 text-gray-500" />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50/80">
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Order</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">University</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Type</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell">Price</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden sm:table-cell">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {orders.map((o: any) => (
                <tr key={o._id.toString()} className="hover:bg-gray-50/50 transition-colors cursor-pointer">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-brand-50 flex items-center justify-center">
                        <ShoppingCart className="w-4 h-4 text-brand-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{o.title}</p>
                        <p className="text-xs text-gray-400 sm:hidden">{o.program}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-gray-900">{o.targetUniversity}</p>
                    <p className="text-xs text-gray-400 hidden sm:block">{o.program}</p>
                  </td>
                  <td className="px-6 py-4 text-gray-600 hidden md:table-cell">{o.serviceType}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex px-2.5 py-1 rounded-lg text-xs font-medium ${statusColor[o.status] || "bg-gray-50 text-gray-700 border border-gray-200"}`}>{o.status}</span>
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900 hidden lg:table-cell">₹{o.price.toLocaleString()}</td>
                  <td className="px-6 py-4 text-gray-500 hidden sm:table-cell">{new Date(o.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
              
              {orders.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                    No orders found. Create your first SOP order to get started!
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
