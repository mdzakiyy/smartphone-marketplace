"use client";

import { useEffect, useState, use } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import ProductForm from "@/components/product/ProductForm";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import toast from "react-hot-toast";
import { FiArrowLeft } from "react-icons/fi";

export default function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { data: session, status } = useSession();
  const router = useRouter();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
    if (session && session.user.role !== "admin") router.push("/");
  }, [session, status, router]);

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (data: {
    name: string;
    price: number;
    specs: string;
    description: string;
    image: string;
    stock: number;
    brand: string;
    category: string;
  }) => {
    try {
      const res = await fetch(`/api/products/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok) {
        toast.error(result.error || "Gagal memperbarui produk");
      } else {
        toast.success("Produk berhasil diperbarui");
        router.push("/admin/products");
      }
    } catch {
      toast.error("Terjadi kesalahan");
    }
  };

  if (loading) return <LoadingSpinner size="lg" />;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-4 mb-8">
        <Link
          href="/admin/products"
          className="text-gray-500 hover:text-blue-600"
        >
          <FiArrowLeft size={20} />
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">Edit Produk</h1>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        {product && (
          <ProductForm
            initialData={product}
            onSubmit={handleSubmit}
            submitLabel="Simpan Perubahan"
          />
        )}
      </div>
    </div>
  );
}
