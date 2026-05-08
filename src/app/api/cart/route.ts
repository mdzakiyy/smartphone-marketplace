import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Cart from "@/models/Cart";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const cartItems = await Cart.find({ userId: session.user.id }).populate(
      "productId"
    );

    return NextResponse.json(cartItems);
  } catch (error) {
    console.error("Get cart error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const { productId, quantity } = await request.json();

    if (!productId) {
      return NextResponse.json(
        { error: "Product ID harus diisi" },
        { status: 400 }
      );
    }

    const existingItem = await Cart.findOne({
      userId: session.user.id,
      productId,
    });

    if (existingItem) {
      existingItem.quantity += quantity || 1;
      await existingItem.save();
      return NextResponse.json({
        message: "Jumlah di keranjang diperbarui",
        item: existingItem,
      });
    }

    const item = await Cart.create({
      userId: session.user.id,
      productId,
      quantity: quantity || 1,
    });

    return NextResponse.json(
      { message: "Ditambahkan ke keranjang", item },
      { status: 201 }
    );
  } catch (error) {
    console.error("Add to cart error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
}
