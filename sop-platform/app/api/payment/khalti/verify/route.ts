import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { dbConnect } from "@/lib/db";
import Order from "@/models/Order";
import { getPricePaisa } from "@/lib/pricing";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { pidx } = await req.json();

    if (!pidx) {
      return NextResponse.json({ error: "pidx is required" }, { status: 400 });
    }

    // Call Khalti verification endpoint
    const khaltiResponse = await fetch("https://a.khalti.com/api/v2/epayment/lookup/", {
      method: "POST",
      headers: {
        "Authorization": `Key ${process.env.KHALTI_SECRET_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ pidx }),
    });

    const khaltiData = await khaltiResponse.json();

    if (!khaltiResponse.ok) {
      console.error("Khalti verify lookup error:", khaltiData);
      return NextResponse.json(
        { error: "Payment verification failed" },
        { status: khaltiResponse.status }
      );
    }

    // khaltiData returns status: "Completed", "Pending", "Initiated", "Refunded", "Expired", "User canceled"
    if (khaltiData.status !== "Completed") {
      return NextResponse.json({ error: `Payment status is ${khaltiData.status}` }, { status: 400 });
    }

    const orderId = khaltiData.purchase_order_id;
    await dbConnect();

    const order = await Order.findById(orderId);
    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    // Validate amounts securely on the backend
    const expectedPaisa = getPricePaisa(order.serviceType);
    if (khaltiData.total_amount < expectedPaisa) {
       return NextResponse.json({ error: "Amount paid is less than required" }, { status: 400 });
    }

    // Mark as Active
    order.status = "Active";
    order.transactionId = khaltiData.transaction_id;
    await order.save();

    return NextResponse.json({ message: "Payment verified and order activated!", order });

  } catch (error: any) {
    console.error("Payment verification error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
