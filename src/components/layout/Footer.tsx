import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white text-lg font-bold flex items-center gap-2 mb-4">
              <span className="text-2xl">📱</span> PhoneStore
            </h3>
            <p className="text-sm text-gray-400">
              Marketplace smartphone terpercaya dengan harga terbaik dan kualitas
              terjamin.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Menu</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-white">
                  Produk
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-white">
                  Keranjang
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Informasi</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <span className="hover:text-white cursor-pointer">
                  Tentang Kami
                </span>
              </li>
              <li>
                <span className="hover:text-white cursor-pointer">
                  Kebijakan Privasi
                </span>
              </li>
              <li>
                <span className="hover:text-white cursor-pointer">
                  Syarat & Ketentuan
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Kontak</h4>
            <ul className="space-y-2 text-sm">
              <li>Email: info@phonestore.com</li>
              <li>Telp: (021) 1234-5678</li>
              <li>Jakarta, Indonesia</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} PhoneStore. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
