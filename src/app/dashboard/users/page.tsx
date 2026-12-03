import UsersTable from "@/components/UsersTable";

export default function UsersPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-1">Users</h1>
      <p className="text-slate-500 mb-6">All registered users.</p>
      <UsersTable />
    </div>
  );
}