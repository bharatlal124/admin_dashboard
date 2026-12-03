import ProductsTable from "@/components/ProductsTable";

export default function ProductsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-1">Products</h1>
      <p className="text-slate-500 mb-6">Add, edit and delete your products.</p>
      <ProductsTable />
    </div>
  );
}