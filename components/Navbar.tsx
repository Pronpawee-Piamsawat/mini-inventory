import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-slate-900 text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <h1 className="text-xl font-bold">Stock Manager</h1>
        <div className="flex gap-3">
          <Link href="/" className="rounded-lg px-4 py-2 hover:bg-slate-700">
            Dashboard
          </Link>
          <Link href="/products" className="rounded-lg px-4 py-2 hover:bg-slate-700">
            Products
          </Link>
        </div>
      </div>
    </nav>
  );
}