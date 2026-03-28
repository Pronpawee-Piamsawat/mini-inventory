"use client";

import { useState } from "react";

type ProductFormProps = {
  addProduct: (name: string, price: number, quantity: number) => void;
};

export default function ProductForm({ addProduct }: ProductFormProps) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || Number(price) <= 0 || Number(quantity) < 0) return;

    addProduct(name, Number(price), Number(quantity));
    setName("");
    setPrice("");
    setQuantity("");
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 rounded-2xl bg-white p-6 shadow md:grid-cols-4">
      <input
        type="text"
        placeholder="ชื่อสินค้า"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="rounded-xl border border-slate-300 px-4 py-3"
      />
      <input
        type="number"
        placeholder="ราคา"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        className="rounded-xl border border-slate-300 px-4 py-3"
      />
      <input
        type="number"
        placeholder="จำนวนเริ่มต้น"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
        className="rounded-xl border border-slate-300 px-4 py-3"
      />
      <button
        type="submit"
        className="rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700"
      >
        เพิ่มสินค้า
      </button>
    </form>
  );
}