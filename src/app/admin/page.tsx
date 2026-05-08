"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { FiUsers, FiPackage, FiDollarSign, FiShoppingBag, FiClock } from "react-icons/fi";

interface Stats {
  totalUsers: number;
  totalProducts: number;
  totalTransactions: number;
  totalRevenue: number;
  pendingTransactions: number;
}

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
      return;
    }
    if (session && session.user.role !== "admin") {
      router.push("/");
      return;
    }
  }, [session, status, router]);

  useEffect(() => {
    if (session?.user.role === "admin") {
      fetch("/api/admin/stats")
        .then((res) => res.json())
        .then((data) => setStats(data))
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

  if (status === "loading" || loading) return <LoadingSpinner size="lg" />;

  if (!stats) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
        Admin Dashboard
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-4">
            <div className="bg-blue-100 p-3 rounded-full">
              <FiUsers className="text-blue-600 text-xl" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total User</p>
              <p className="text-2xl font-bold text-gray-900">
                {stats.totalUsers}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-4">
            <div className="bg-green-100 p-3 rounded-full">
              <FiPackage className="text-green-600 text-xl" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Produk</p>
              <p className="text-2xl font-bold text-gray-900">
                {stats.totalProducts}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-4">
            <div className="bg-purple-100 p-3 rounded-full">
              <FiShoppingBag className="text-purple-600 text-xl" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Transaksi</p>
              <p className="text-2xl font-bold text-gray-900">
                {stats.totalTransactions}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-4">
            <div className="bg-yellow-100 p-3 rounded-full">
              <FiDollarSign className="text-yellow-600 text-xl" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Pendapatan</p>
              <p className="text-2xl font-bold text-gray-900">
                {formatPrice(stats.totalRevenue)}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center gap-4">
            <div className="bg-orange-100 p-3 rounded-full">
              <FiClock className="text-orange-600 text-xl" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Transaksi Pending</p>
              <p className="text-2xl font-bold text-gray-900">
                {stats.pendingTransactions}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          href="/admin/products"
          className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow"
        >
          <FiPackage className="text-blue-600 text-2xl mb-3" />
          <h3 className="font-semibold text-gray-900">Kelola Produk</h3>
          <p className="text-sm text-gray-500 mt-1">
            Tambah, edit, dan hapus produk
          </p>
        </Link>

        <Link
          href="/admin/users"
          className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow"
        >
          <FiUsers className="text-green-600 text-2xl mb-3" />
          <h3 className="font-semibold text-gray-900">Kelola User</h3>
          <p className="text-sm text-gray-500 mt-1">
            Lihat dan kelola user terdaftar
          </p>
        </Link>

        <Link
          href="/admin/transactions"
          className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow"
        >
          <FiShoppingBag className="text-purple-600 text-2xl mb-3" />
          <h3 className="font-semibold text-gray-900">Kelola Transaksi</h3>
          <p className="text-sm text-gray-500 mt-1">
            Kelola status transaksi
          </p>
        </Link>
      </div>
    </div>
  );
}
