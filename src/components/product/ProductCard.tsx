"use client";

import Image from "next/image";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useCartStore } from "@/context/CartStore";
import toast from "react-hot-toast";

interface ProductCardProps {
  product: {
    _id: string;
    name: string;
    price: number;
    image: string;
    brand: string;
    specs: string;
    stock: number;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const { data: session } = useSession();
  const addToCart = useCartStore((s) => s.addToCart);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!session) {
      toast.error("Silakan login terlebih dahulu");
      return;
    }
    await addToCart(product._id);
    toast.success("Ditambahkan ke keranjang");
  };

  return (
    <Link href={`/products/${product._id}`}>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group">
        <div className="relative aspect-square bg-gray-50 overflow-hidden">
          <Image
            src={product.image || "/placeholder-phone.png"}
            alt={product.name}
            fill
            className="object-contain p-4 group-hover:scale-105 transition-transform"
            sizes="(max-width: 768px) 50vw, 25vw"
          />
          {product.stock <= 0 && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                Stok Habis
              </span>
            </div>
          )}
        </div>

        <div className="p-4">
          <span className="text-xs text-blue-600 font-medium uppercase tracking-wide">
            {product.brand}
          </span>
          <h3 className="font-semibold text-gray-900 mt-1 line-clamp-2 text-sm">
            {product.name}
          </h3>
          <p className="text-xs text-gray-500 mt-1 line-clamp-1">
            {product.specs}
          </p>
          <div className="flex items-center justify-between mt-3">
            <p className="text-lg font-bold text-blue-600">
              {formatPrice(product.price)}
            </p>
            <button
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
              className="text-xs bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              + Keranjang
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
