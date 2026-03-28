import type { Product } from "../types";

type ProductCardProps = {
  product: Product;
  updateQuantity: (id: number, amount: number) => void;
  deleteProduct: (id: number) => void;
};

export default function ProductCard({
  product,
  updateQuantity,
  deleteProduct,
}: ProductCardProps) {
  return (
    <div
      className={`rounded-2xl border p-5 shadow-sm ${
        product.quantity === 0
          ? "border-red-200 bg-red-50"
          : "border-slate-200 bg-white"
      }`}
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-xl font-bold text-slate-800">{product.name}</h3>
          <p className="mt-1 text-slate-600">ราคา: ฿{product.price.toLocaleString()}</p>
          <p className="mt-1 text-slate-600">จำนวนคงเหลือ: {product.quantity}</p>

          {product.quantity === 0 && (
            <span className="mt-3 inline-block rounded-full bg-red-200 px-3 py-1 text-sm font-medium text-red-700">
              สินค้าหมด
            </span>
          )}
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => updateQuantity(product.id, 1)}
            className="rounded-lg bg-green-600 px-4 py-2 font-semibold text-white hover:bg-green-700"
          >
            +
          </button>
          <button
            onClick={() => updateQuantity(product.id, -1)}
            className="rounded-lg bg-yellow-500 px-4 py-2 font-semibold text-white hover:bg-yellow-600"
          >
            -
          </button>
          <button
            onClick={() => deleteProduct(product.id)}
            className="rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700"
          >
            ลบ
          </button>
        </div>
      </div>
    </div>
  );
}