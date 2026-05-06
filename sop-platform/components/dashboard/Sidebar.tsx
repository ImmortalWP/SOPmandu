"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, ShoppingCart, PlusCircle, User, FileText, LogOut, ChevronLeft } from "lucide-react";
import { signOut } from "next-auth/react";

import { useSession } from "next-auth/react";

export default function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const { data: session } = useSession();
  const role = (session?.user as any)?.role || "user";

  const getLinks = () => {
    if (role === "admin") {
      return [
        { label: "Admin Panel", href: "/admin", icon: LayoutDashboard },
        { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
        { label: "Profile", href: "/dashboard/profile", icon: User },
      ];
    }
    if (role === "writer") {
      return [
        { label: "Writer Tasks", href: "/writer", icon: LayoutDashboard },
        { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
        { label: "Profile", href: "/dashboard/profile", icon: User },
      ];
    }
    return [
      { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
      { label: "Orders", href: "/dashboard/orders", icon: ShoppingCart },
      { label: "Create Order", href: "/dashboard/create", icon: PlusCircle },
      { label: "Profile", href: "/dashboard/profile", icon: User },
    ];
  };

  const links = getLinks();

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm lg:hidden" onClick={onClose} />
      )}

      <aside className={`fixed top-0 left-0 z-50 h-full w-64 bg-white border-r border-gray-100 flex flex-col transition-transform duration-300 lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-gray-100">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-md shadow-brand-500/20">
              <FileText className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold text-gray-900">SOP<span className="text-brand-600">mandu</span></span>
          </Link>
          <button onClick={onClose} className="lg:hidden p-1 text-gray-400 hover:text-gray-600">
            <ChevronLeft className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-brand-50 text-brand-700 shadow-sm"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <link.icon className={`w-5 h-5 ${isActive ? "text-brand-600" : "text-gray-400"}`} />
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-gray-100">
          <button 
            onClick={() => signOut({ callbackUrl: "/" })}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-all w-full"
          >
            <LogOut className="w-5 h-5 text-gray-400" />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}
