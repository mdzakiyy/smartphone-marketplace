"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { FiPackage } from "react-icons/fi";

interface TransactionItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface Transaction {
  _id: string;
  items: TransactionItem[];
  total: number;
  status: string;
  shippingAddress: {
    name: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
  };
  createdAt: string;
}

export default function TransactionsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  useEffect(() => {
    if (session) {
      fetch("/api/transactions")
        .then((res) => res.json())
        .then((data) => setTransactions(data))
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [session]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const statusColor: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-700",
    processing: "bg-blue-100 text-blue-700",
    completed: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
  };

  const statusLabel: Record<string, string> = {
    pending: "Menunggu",
    processing: "Diproses",
    completed: "Selesai",
    cancelled: "Dibatalkan",
  };

  if (status === "loading" || loading) return <LoadingSpinner size="lg" />;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
        Riwayat Transaksi
      </h1>

      {transactions.length === 0 ? (
        <div className="text-center py-16">
          <FiPackage className="mx-auto text-gray-300 mb-4" size={64} />
          <p className="text-lg text-gray-500">Belum ada transaksi</p>
        </div>
      ) : (
        <div className="space-y-4">
          {transactions.map((tx) => (
            <div
              key={tx._id}
              className="bg-white rounded-xl border border-gray-200 p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-gray-500">
                    {new Date(tx.createdAt).toLocaleDateString("id-ID", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    ID: {tx._id.slice(-8).toUpperCase()}
                  </p>
                </div>
                <span
                  className={`text-xs px-3 py-1 rounded-full font-medium ${
                    statusColor[tx.status] || "bg-gray-100 text-gray-700"
                  }`}
                >
                  {statusLabel[tx.status] || tx.status}
                </span>
              </div>

              <div className="space-y-2">
                {tx.items.map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-gray-700">
                      {item.name} x{item.quantity}
                    </span>
                    <span className="font-medium">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t mt-4 pt-4 flex items-center justify-between">
                <div className="text-sm text-gray-500">
                  Kirim ke: {tx.shippingAddress.city}
                </div>
                <div className="text-lg font-bold text-blue-600">
                  {formatPrice(tx.total)}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
