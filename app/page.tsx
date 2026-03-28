"use client";
import SummaryCard from "../components/SummaryCard";
import { useInventoryContext } from "../context/InventoryContext";

export default function DashboardPage() {
  // ดึงค่าที่คำนวณสำเร็จรูปแล้วมาจาก Context ได้เลย!
  const { totalProducts, totalStockValue, outOfStockCount } = useInventoryContext();

  return (
    <div>
      <h2 className="mb-6 text-3xl font-bold text-slate-800">Dashboard</h2>
      <div className="grid gap-6 md:grid-cols-3">
        <SummaryCard 
          title="จำนวนรายการสินค้าทั้งหมด"
          value={totalProducts}
          subtitle={`มีสินค้าทั้งหมด ${totalProducts} ชนิด`}
        />
        <SummaryCard 
          title="มูลค่ารวมของสต๊อก"
          value={`฿${totalStockValue.toLocaleString()}`}
          subtitle="คำนวณจากราคา x จำนวนของทุกสินค้า"
        />
        <SummaryCard 
          title="สินค้าที่ของหมด"
          value={outOfStockCount}
          subtitle="จำนวนรายการที่เหลือสต๊อกเป็น 0"
        />
      </div>
    </div>
  );
}