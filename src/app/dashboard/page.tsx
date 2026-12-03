import { Suspense } from "react";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import Product from "@/models/Product";

export default function OverviewPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-1">Overview</h1>
      <p className="text-slate-500 mb-6">A quick look at your store.</p>
      <Suspense
        fallback={
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            Loading dashboard statistics...
          </div>
        }
      >
        <DashboardStats />
      </Suspense>
    </div>
  );
}

async function DashboardStats() {
  await connectDB();
  const [users, products, lowStock] = await Promise.all([
    User.countDocuments(),
    Product.countDocuments(),
    Product.countDocuments({ stock: { $lt: 5 } }),
  ]);

  const cards = [
    { label: "Total Users", value: users, color: "bg-indigo-50 text-indigo-600" },
    { label: "Total Products", value: products, color: "bg-emerald-50 text-emerald-600" },
    { label: "Low Stock (under 5)", value: lowStock, color: "bg-amber-50 text-amber-600" },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {cards.map((c) => (
        <div key={c.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">{c.label}</p>
          <p className={`mt-2 inline-block rounded-lg px-3 py-1 text-3xl font-bold ${c.color}`}>
            {c.value}
          </p>
        </div>
      ))}
    </div>
  );
}