"use client";

import { useMemo, useState } from "react";
import ProductCard from "../../components/ProductCard";
import ProductForm from "../../components/ProductForm";
import SearchBar from "../../components/SearchBar";
import { useInventoryContext } from "../../context/InventoryContext";

export default function ProductsPage() {
  const { products, addProduct, updateQuantity, deleteProduct } =
    useInventoryContext();

  const [search, setSearch] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [products, search]);

  return (
    <div>
      <h2 className="mb-6 text-3xl font-bold text-slate-800">จัดการสินค้า</h2>

      <div className="mb-8">
        <ProductForm addProduct={addProduct} />
      </div>

      <div className="mb-6">
        <SearchBar value={search} onChange={setSearch} />
      </div>

      <div className="grid gap-4">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              updateQuantity={updateQuantity}
              deleteProduct={deleteProduct}
            />
          ))
        ) : (
          <div className="rounded-2xl bg-white p-6 text-center text-slate-500 shadow">
            ไม่พบสินค้าที่ค้นหา
          </div>
        )}
      </div>
    </div>
  );
}