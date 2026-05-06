"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CheckCircle, Loader2, XCircle } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

function PaymentSuccessContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pidx = searchParams.get("pidx");

  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!pidx) {
      setStatus("error");
      setErrorMessage("No payment reference found.");
      return;
    }

    const verifyPayment = async () => {
      try {
        const res = await fetch("/api/payment/khalti/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ pidx }),
        });

        const data = await res.json();

        if (res.ok) {
          setStatus("success");
        } else {
          setStatus("error");
          setErrorMessage(data.error || "Payment verification failed.");
        }
      } catch (err) {
        setStatus("error");
        setErrorMessage("An unexpected error occurred during verification.");
      }
    };

    verifyPayment();
  }, [pidx]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50/50 p-4">
      <div className="max-w-md w-full bg-white rounded-3xl border border-gray-100 shadow-xl p-8 text-center space-y-6">
        {status === "loading" && (
          <>
            <div className="w-16 h-16 rounded-full bg-brand-50 flex items-center justify-center mx-auto mb-6">
              <Loader2 className="w-8 h-8 text-brand-600 animate-spin" />
            </div>
            <h1 className="text-2xl font-extrabold text-gray-900">Verifying Payment...</h1>
            <p className="text-gray-500">Please wait while we confirm your transaction securely.</p>
          </>
        )}

        {status === "success" && (
          <>
            <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-emerald-600" />
            </div>
            <h1 className="text-2xl font-extrabold text-gray-900">Payment Successful!</h1>
            <p className="text-gray-500">Your order is now active and assigned to our team. You can track its progress in your dashboard.</p>
            <div className="pt-4">
              <Link href="/dashboard/orders" className="inline-flex items-center justify-center w-full bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-700 hover:to-brand-800 text-white font-semibold py-3 px-6 rounded-xl shadow-lg transition-all">
                Go to My Orders
              </Link>
            </div>
          </>
        )}

        {status === "error" && (
          <>
            <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-6">
              <XCircle className="w-8 h-8 text-red-600" />
            </div>
            <h1 className="text-2xl font-extrabold text-gray-900">Payment Failed</h1>
            <p className="text-red-500 text-sm font-medium">{errorMessage}</p>
            <div className="pt-4">
              <Link href="/dashboard/orders" className="text-brand-600 font-semibold hover:text-brand-700 transition-colors">
                Return to Dashboard
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-brand-600" /></div>}>
      <PaymentSuccessContent />
    </Suspense>
  );
}
