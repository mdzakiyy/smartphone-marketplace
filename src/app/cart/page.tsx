"use client";

import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { useCartStore } from "@/context/CartStore";
import Image from "next/image";
import Link from "next/link";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import toast from "react-hot-toast";
import { FiTrash2, FiShoppingBag } from "react-icons/fi";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { items, loading, fetchCart, updateQuantity, removeItem, totalPrice } =
    useCartStore();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
    if (session) {
      fetchCart();
    }
  }, [session, status, fetchCart, router]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleRemove = async (itemId: string) => {
    await removeItem(itemId);
    toast.success("Item dihapus dari keranjang");
  };

  if (status === "loading" || loading) return <LoadingSpinner size="lg" />;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
        Keranjang Belanja
      </h1>

      {items.length === 0 ? (
        <div className="text-center py-16">
          <FiShoppingBag className="mx-auto text-gray-300 mb-4" size={64} />
          <p className="text-lg text-gray-500">Keranjang Anda kosong</p>
          <Link
            href="/products"
            className="mt-4 inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Mulai Belanja
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-4"
            >
              <div className="relative w-20 h-20 bg-gray-50 rounded-lg overflow-hidden flex-shrink-0">
                <Image
                  src={item.productId.image || "/placeholder-phone.png"}
                  alt={item.productId.name}
                  fill
                  className="object-contain p-2"
                  sizes="80px"
                />
              </div>

              <div className="flex-1 min-w-0">
                <Link
                  href={`/products/${item.productId._id}`}
                  className="font-medium text-gray-900 hover:text-blue-600 line-clamp-1"
                >
                  {item.productId.name}
                </Link>
                <p className="text-blue-600 font-bold mt-1">
                  {formatPrice(item.productId.price)}
                </p>
              </div>

              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={() =>
                    updateQuantity(item._id, Math.max(1, item.quantity - 1))
                  }
                  className="px-2 py-1 text-gray-600 hover:bg-gray-50 text-sm"
                >
                  -
                </button>
                <span className="px-3 py-1 text-sm font-medium">
                  {item.quantity}
                </span>
                <button
                  onClick={() => updateQuantity(item._id, item.quantity + 1)}
                  className="px-2 py-1 text-gray-600 hover:bg-gray-50 text-sm"
                >
                  +
                </button>
              </div>

              <p className="font-bold text-gray-900 w-28 text-right">
                {formatPrice(item.productId.price * item.quantity)}
              </p>

              <button
                onClick={() => handleRemove(item._id)}
                className="text-red-500 hover:text-red-600 p-2"
              >
                <FiTrash2 />
              </button>
            </div>
          ))}

          <div className="bg-white rounded-xl border border-gray-200 p-6 mt-6">
            <div className="flex items-center justify-between text-lg font-bold">
              <span>Total</span>
              <span className="text-blue-600">{formatPrice(totalPrice())}</span>
            </div>
            <Link
              href="/checkout"
              className="mt-4 block w-full bg-blue-600 text-white text-center py-3 rounded-lg font-medium hover:bg-blue-700"
            >
              Lanjut ke Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
