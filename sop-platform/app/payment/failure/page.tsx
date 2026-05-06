import Link from "next/link";
import { XCircle } from "lucide-react";

export default function PaymentFailurePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50/50 p-4">
      <div className="max-w-md w-full bg-white rounded-3xl border border-gray-100 shadow-xl p-8 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-6">
          <XCircle className="w-8 h-8 text-red-600" />
        </div>
        <h1 className="text-2xl font-extrabold text-gray-900">Payment Failed</h1>
        <p className="text-gray-500">Your transaction could not be completed. Your order remains pending. You can try paying again from your dashboard.</p>
        
        <div className="pt-4">
          <Link href="/dashboard/orders" className="inline-flex items-center justify-center w-full bg-gray-900 hover:bg-gray-800 text-white font-semibold py-3 px-6 rounded-xl shadow-lg transition-all">
            Return to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
