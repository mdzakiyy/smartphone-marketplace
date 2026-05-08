import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";
import Product from "@/models/Product";
import Transaction from "@/models/Transaction";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();

    const [totalUsers, totalProducts, totalTransactions, transactions] =
      await Promise.all([
        User.countDocuments(),
        Product.countDocuments(),
        Transaction.countDocuments(),
        Transaction.find({ status: "completed" }),
      ]);

    const totalRevenue = transactions.reduce((sum, t) => sum + t.total, 0);
    const pendingTransactions = await Transaction.countDocuments({
      status: "pending",
    });

    return NextResponse.json({
      totalUsers,
      totalProducts,
      totalTransactions,
      totalRevenue,
      pendingTransactions,
    });
  } catch (error) {
    console.error("Get admin stats error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
}
