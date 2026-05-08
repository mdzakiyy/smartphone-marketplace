"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import toast from "react-hot-toast";
import { FiArrowLeft } from "react-icons/fi";

interface Transaction {
  _id: string;
  userId: { _id: string; name: string; email: string } | string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
  status: string;
  shippingAddress: {
    name: string;
    city: string;
  };
  createdAt: string;
}

export default function AdminTransactionsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
    if (session && session.user.role !== "admin") router.push("/");
  }, [session, status, router]);

  useEffect(() => {
    if (session?.user.role === "admin") {
      fetch("/api/transactions")
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data)) {
            setTransactions(data);
          }
        })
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

  const statusOptions = ["pending", "processing", "completed", "cancelled"];
  const statusLabel: Record<string, string> = {
    pending: "Menunggu",
    processing: "Diproses",
    completed: "Selesai",
    cancelled: "Dibatalkan",
  };
  const statusColor: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-700",
    processing: "bg-blue-100 text-blue-700",
    completed: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
  };

  const handleStatusChange = async (txId: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/admin/transactions/${txId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        setTransactions(
          transactions.map((t) =>
            t._id === txId ? { ...t, status: newStatus } : t
          )
        );
        toast.success("Status transaksi diperbarui");
      } else {
        toast.error("Gagal memperbarui status");
      }
    } catch {
      toast.error("Terjadi kesalahan");
    }
  };

  if (status === "loading" || loading) return <LoadingSpinner size="lg" />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin" className="text-gray-500 hover:text-blue-600">
          <FiArrowLeft size={20} />
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">Kelola Transaksi</h1>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b">
                <th className="text-left px-4 py-3 font-medium text-gray-600">
                  ID
                </th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">
                  Pembeli
                </th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">
                  Items
                </th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">
                  Total
                </th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">
                  Status
                </th>
                <th className="text-left px-4 py-3 font-medium text-gray-600">
                  Tanggal
                </th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => (
                <tr key={tx._id} className="border-b last:border-0">
                  <td className="px-4 py-3 text-gray-500 font-mono text-xs">
                    {tx._id.slice(-8).toUpperCase()}
                  </td>
                  <td className="px-4 py-3 text-gray-900">
                    {tx.shippingAddress.name}
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    {tx.items.length} item
                  </td>
                  <td className="px-4 py-3 font-medium text-gray-900">
                    {formatPrice(tx.total)}
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={tx.status}
                      onChange={(e) =>
                        handleStatusChange(tx._id, e.target.value)
                      }
                      className={`text-xs border-0 rounded-full px-3 py-1 font-medium ${
                        statusColor[tx.status] || "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {statusOptions.map((s) => (
                        <option key={s} value={s}>
                          {statusLabel[s]}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3 text-gray-500">
                    {new Date(tx.createdAt).toLocaleDateString("id-ID")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {transactions.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            Belum ada transaksi
          </div>
        )}
      </div>
    </div>
  );
}
