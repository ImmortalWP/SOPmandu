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

    const { orderId } = await req.json();

    if (!orderId) {
      return NextResponse.json({ error: "Order ID is required" }, { status: 400 });
    }

    await dbConnect();

    const order = await Order.findById(orderId).populate("user", "name email phone");

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    if (order.user._id.toString() !== session.user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    if (order.status !== "Pending Payment") {
      return NextResponse.json({ error: "Order is already paid or active" }, { status: 400 });
    }

    // Calculate Khalti Amount in Paisa
    const amountPaisa = getPricePaisa(order.serviceType);

    const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";

    const payload = {
      return_url: `${baseUrl}/payment/success`,
      website_url: baseUrl,
      amount: amountPaisa,
      purchase_order_id: order._id.toString(),
      purchase_order_name: order.title,
      customer_info: {
        name: order.user.name || "Customer",
        email: order.user.email,
        phone: "9800000000", // Placeholder if user has no phone in DB
      },
    };

    const khaltiResponse = await fetch("https://a.khalti.com/api/v2/epayment/initiate/", {
      method: "POST",
      headers: {
        "Authorization": `Key ${process.env.KHALTI_SECRET_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const khaltiData = await khaltiResponse.json();

    if (!khaltiResponse.ok) {
      console.error("Khalti error details:", khaltiData);
      return NextResponse.json(
        { error: khaltiData.detail || "Payment initiation failed" },
        { status: khaltiResponse.status }
      );
    }

    // khaltiData should contain { pidx, payment_url, expires_at, expires_in }
    return NextResponse.json({
      paymentUrl: khaltiData.payment_url,
      pidx: khaltiData.pidx,
    });

  } catch (error: any) {
    console.error("Payment initiation error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
