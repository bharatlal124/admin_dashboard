"use client";

import { useState } from "react";
import { X } from "lucide-react";

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  description: string;
};

const empty = { name: "", category: "", price: "", stock: "", description: "" };

type ProductModalProps = {
  open: boolean;
  product: Product | null;
  onClose: () => void;
  onSaved: () => void;
};

export default function ProductModal({
  open,
  product,
  onClose,
  onSaved,
}: ProductModalProps) {
  if (!open) return null;

  return (
    <ProductModalForm
      key={product?.id ?? "new"}
      product={product}
      onClose={onClose}
      onSaved={onSaved}
    />
  );
}

function ProductModalForm({
  product,
  onClose,
  onSaved,
}: Omit<ProductModalProps, "open">) {
  const [form, setForm] = useState(() =>
    product
      ? {
          name: product.name,
          category: product.category,
          price: String(product.price),
          stock: String(product.stock),
          description: product.description,
        }
      : empty
  );
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");

    const res = await fetch(product ? `/api/products/${product.id}` : "/api/products", {
      method: product ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
      }),
    });
    const data = await res.json();
    setSaving(false);

    if (!res.ok) return setError(data.error || "Something went wrong");
    onSaved();
    onClose();
  }

  const input =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500";

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-900/50 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl space-y-4"
      >
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-900">
            {product ? "Edit product" : "Add product"}
          </h3>
          <button type="button" onClick={onClose} className="text-slate-500 hover:text-slate-900">
            <X size={20} />
          </button>
        </div>

        {error && <p className="rounded-lg bg-red-50 p-2 text-sm text-red-600">{error}</p>}

        <input className={input} placeholder="Product name" value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <input className={input} placeholder="Category" value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })} required />
        <div className="grid grid-cols-2 gap-3">
          <input className={input} type="number" min="0" placeholder="Price (₹)" value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })} required />
          <input className={input} type="number" min="0" placeholder="Stock" value={form.stock}
            onChange={(e) => setForm({ ...form, stock: e.target.value })} required />
        </div>
        <textarea className={input} rows={3} placeholder="Description (optional)" value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })} />

        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={onClose}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100">
            Cancel
          </button>
          <button disabled={saving}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50">
            {saving ? "Saving..." : product ? "Update" : "Add product"}
          </button>
        </div>
      </form>
    </div>
  );
}