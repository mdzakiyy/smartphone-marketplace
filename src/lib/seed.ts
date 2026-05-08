import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/smartphone-marketplace";

const UserSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true },
    password: { type: String, select: false },
    role: { type: String, enum: ["user", "admin"], default: "user" },
  },
  { timestamps: true }
);

const ProductSchema = new mongoose.Schema(
  {
    name: String,
    price: Number,
    specs: String,
    description: String,
    image: { type: String, default: "/placeholder-phone.png" },
    stock: { type: Number, default: 0 },
    brand: String,
    category: { type: String, default: "smartphone" },
  },
  { timestamps: true }
);

async function seed() {
  await mongoose.connect(MONGODB_URI);
  console.log("Connected to MongoDB");

  const User = mongoose.models.User || mongoose.model("User", UserSchema);
  const Product =
    mongoose.models.Product || mongoose.model("Product", ProductSchema);

  // Clear existing data
  await User.deleteMany({});
  await Product.deleteMany({});
  console.log("Cleared existing data");

  // Create users
  const adminPassword = await bcrypt.hash("admin123", 12);
  const userPassword = await bcrypt.hash("user123", 12);

  await User.create([
    {
      name: "Admin PhoneStore",
      email: "admin@phonestore.com",
      password: adminPassword,
      role: "admin",
    },
    {
      name: "John Doe",
      email: "john@example.com",
      password: userPassword,
      role: "user",
    },
    {
      name: "Jane Smith",
      email: "jane@example.com",
      password: userPassword,
      role: "user",
    },
  ]);
  console.log("Created users");

  // Create products
  const products = [
    {
      name: "Samsung Galaxy S24 Ultra",
      price: 19999000,
      specs: "Snapdragon 8 Gen 3, RAM 12GB, Storage 256GB, Layar 6.8\" Dynamic AMOLED 2X, Kamera 200MP + 50MP + 10MP + 12MP, Baterai 5000mAh",
      description:
        "Samsung Galaxy S24 Ultra menghadirkan pengalaman smartphone premium dengan chip Snapdragon 8 Gen 3 terbaru, kamera 200MP, dan fitur Galaxy AI untuk produktivitas tanpa batas. Dilengkapi dengan S Pen built-in dan layar Dynamic AMOLED 2X yang memukau.",
      image: "https://placehold.co/400x400/1a73e8/white?text=Galaxy+S24+Ultra",
      stock: 15,
      brand: "Samsung",
      category: "smartphone",
    },
    {
      name: "iPhone 15 Pro Max",
      price: 21999000,
      specs: "A17 Pro Chip, RAM 8GB, Storage 256GB, Layar 6.7\" Super Retina XDR, Kamera 48MP + 12MP + 12MP, Baterai 4441mAh",
      description:
        "iPhone 15 Pro Max dengan chip A17 Pro yang powerful, titanium design, dan sistem kamera pro terbaik dari Apple. Mendukung USB-C dan Action Button untuk customization.",
      image: "https://placehold.co/400x400/333333/white?text=iPhone+15+Pro+Max",
      stock: 20,
      brand: "Apple",
      category: "smartphone",
    },
    {
      name: "Xiaomi 14 Ultra",
      price: 14999000,
      specs: "Snapdragon 8 Gen 3, RAM 16GB, Storage 512GB, Layar 6.73\" LTPO AMOLED, Kamera Leica 50MP + 50MP + 50MP, Baterai 5000mAh",
      description:
        "Xiaomi 14 Ultra dengan kamera Leica Summilux yang menghadirkan fotografi profesional. Performa flagship dengan Snapdragon 8 Gen 3 dan fast charging 90W.",
      image: "https://placehold.co/400x400/ff6900/white?text=Xiaomi+14+Ultra",
      stock: 10,
      brand: "Xiaomi",
      category: "smartphone",
    },
    {
      name: "OPPO Find X7 Ultra",
      price: 16999000,
      specs: "Snapdragon 8 Gen 3, RAM 16GB, Storage 256GB, Layar 6.82\" LTPO AMOLED, Kamera Hasselblad 50MP Quad, Baterai 5000mAh",
      description:
        "OPPO Find X7 Ultra dengan kamera Hasselblad dan dual periscope telephoto lens. Layar 2K LTPO AMOLED dengan refresh rate 120Hz untuk visual terbaik.",
      image: "https://placehold.co/400x400/006c3f/white?text=Find+X7+Ultra",
      stock: 8,
      brand: "OPPO",
      category: "smartphone",
    },
    {
      name: "Samsung Galaxy A55 5G",
      price: 5499000,
      specs: "Exynos 1480, RAM 8GB, Storage 128GB, Layar 6.6\" Super AMOLED, Kamera 50MP + 12MP + 5MP, Baterai 5000mAh",
      description:
        "Samsung Galaxy A55 5G menawarkan pengalaman mid-range terbaik dengan layar Super AMOLED, IP67 water resistance, dan performa yang handal untuk penggunaan sehari-hari.",
      image: "https://placehold.co/400x400/4285f4/white?text=Galaxy+A55",
      stock: 30,
      brand: "Samsung",
      category: "smartphone",
    },
    {
      name: "iPhone 15",
      price: 14999000,
      specs: "A16 Bionic, RAM 6GB, Storage 128GB, Layar 6.1\" Super Retina XDR, Kamera 48MP + 12MP, Baterai 3877mAh",
      description:
        "iPhone 15 dengan Dynamic Island, kamera 48MP, dan chip A16 Bionic. Hadir dengan desain baru menggunakan USB-C dan material aluminium yang premium.",
      image: "https://placehold.co/400x400/555555/white?text=iPhone+15",
      stock: 25,
      brand: "Apple",
      category: "smartphone",
    },
    {
      name: "Xiaomi Redmi Note 13 Pro+ 5G",
      price: 4299000,
      specs: "Dimensity 7200 Ultra, RAM 8GB, Storage 256GB, Layar 6.67\" CrystalRes AMOLED, Kamera 200MP + 8MP + 2MP, Baterai 5000mAh",
      description:
        "Redmi Note 13 Pro+ 5G dengan kamera 200MP untuk detail foto yang luar biasa. Dilengkapi fast charging 120W dan layar AMOLED 120Hz.",
      image: "https://placehold.co/400x400/ff4500/white?text=Redmi+Note+13+Pro%2B",
      stock: 40,
      brand: "Xiaomi",
      category: "smartphone",
    },
    {
      name: "Vivo X100 Pro",
      price: 12999000,
      specs: "Dimensity 9300, RAM 16GB, Storage 256GB, Layar 6.78\" LTPO AMOLED, Kamera ZEISS 50MP + 50MP + 64MP, Baterai 5400mAh",
      description:
        "Vivo X100 Pro dengan optics ZEISS dan chip Dimensity 9300. Menghadirkan videografi profesional dengan stabilisasi gimbal dan Night Mode yang unggul.",
      image: "https://placehold.co/400x400/1e3a5f/white?text=Vivo+X100+Pro",
      stock: 12,
      brand: "Vivo",
      category: "smartphone",
    },
    {
      name: "Realme GT 5 Pro",
      price: 8499000,
      specs: "Snapdragon 8 Gen 3, RAM 12GB, Storage 256GB, Layar 6.78\" LTPO AMOLED, Kamera 50MP + 8MP + 50MP, Baterai 5400mAh",
      description:
        "Realme GT 5 Pro menawarkan flagship killer experience dengan Snapdragon 8 Gen 3, fast charging 100W, dan layar 2K untuk gaming dan multimedia.",
      image: "https://placehold.co/400x400/ffd700/333333?text=Realme+GT5+Pro",
      stock: 18,
      brand: "Realme",
      category: "smartphone",
    },
    {
      name: "OnePlus 12",
      price: 11999000,
      specs: "Snapdragon 8 Gen 3, RAM 16GB, Storage 256GB, Layar 6.82\" LTPO AMOLED, Kamera Hasselblad 50MP + 64MP + 48MP, Baterai 5400mAh",
      description:
        "OnePlus 12 dengan kamera Hasselblad generasi ke-4 dan pengisian daya SUPERVOOC 100W. OxygenOS 14 menghadirkan pengalaman Android yang bersih dan cepat.",
      image: "https://placehold.co/400x400/e31937/white?text=OnePlus+12",
      stock: 14,
      brand: "OnePlus",
      category: "smartphone",
    },
    {
      name: "Samsung Galaxy Z Fold 5",
      price: 25999000,
      specs: "Snapdragon 8 Gen 2, RAM 12GB, Storage 256GB, Layar 7.6\" + 6.2\" Dynamic AMOLED, Kamera 50MP + 12MP + 10MP, Baterai 4400mAh",
      description:
        "Samsung Galaxy Z Fold 5 smartphone lipat premium dengan layar foldable 7.6 inci. Multi-tasking tanpa batas dengan Flex Mode dan Samsung DeX.",
      image: "https://placehold.co/400x400/0057b8/white?text=Z+Fold+5",
      stock: 5,
      brand: "Samsung",
      category: "smartphone",
    },
    {
      name: "OPPO Reno 11 5G",
      price: 5699000,
      specs: "Dimensity 7050, RAM 8GB, Storage 256GB, Layar 6.7\" AMOLED, Kamera 64MP + 8MP + 32MP, Baterai 4800mAh",
      description:
        "OPPO Reno 11 5G dengan desain tipis dan ringan, kamera portrait terbaik di kelasnya, dan SUPERVOOC 67W charging. Cocok untuk content creator dan pengguna aktif.",
      image: "https://placehold.co/400x400/7b2d8b/white?text=OPPO+Reno+11",
      stock: 22,
      brand: "OPPO",
      category: "smartphone",
    },
  ];

  await Product.create(products);
  console.log(`Created ${products.length} products`);

  console.log("\n--- Seed complete ---");
  console.log("Admin login: admin@phonestore.com / admin123");
  console.log("User login: john@example.com / user123");

  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});
