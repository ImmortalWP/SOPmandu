import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { dbConnect } from "@/lib/db";
import Order from "@/models/Order";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const {
      serviceType,
      targetUniversity,
      program,
      country,
      deadline,
      notes,
    } = await req.json();

    if (!serviceType || !targetUniversity || !program) {
      return NextResponse.json(
        { error: "Service type, target university, and program are required." },
        { status: 400 }
      );
    }

    // Determine price dynamically or mock it
    const priceMap: Record<string, number> = {
      Writing: 9999,
      Editing: 4999,
      Review: 2999,
    };
    const price = priceMap[serviceType] || 0;

    await dbConnect();

    // Create unique ID title
    const orderCount = await Order.countDocuments();
    const title = `SOP-${(orderCount + 1).toString().padStart(3, "0")}`;

    const order = await Order.create({
      user: session.user.id,
      title,
      serviceType,
      targetUniversity,
      program,
      country,
      deadline: deadline ? new Date(deadline) : undefined,
      notes,
      price,
      status: "Pending",
    });

    return NextResponse.json(
      { message: "Order created successfully", order },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Order creation error:", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();

    const { role, id } = session.user;

    let filter = {};
    if (role === "user") {
      filter = { user: id };
    } else if (role === "writer") {
      filter = { assignedWriter: id };
    } // admin sees all

    const orders = await Order.find(filter).sort({ createdAt: -1 });

    return NextResponse.json({ orders });
  } catch (error) {
    console.error("Fetch orders error:", error);
    return NextResponse.json(
      { error: "Failed to fetch orders" },
      { status: 500 }
    );
  }
}
