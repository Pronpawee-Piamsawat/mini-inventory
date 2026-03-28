// src/app/layout.tsx
import './globals.css';
// 1. Import ตัว Provider ของคุณเข้ามา (ปรับ path ให้ตรงกับโฟลเดอร์ของคุณ)
import { InventoryProvider } from '@/context/InventoryContext'; 
import Link from 'next/link';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 min-h-screen">
        <nav className="bg-blue-600 text-white p-4 shadow-md">
          <div className="max-w-4xl mx-auto flex gap-6 font-semibold">
            <Link href="/" className="hover:text-blue-200 transition-colors">Dashboard</Link>
            <Link href="/products" className="hover:text-blue-200 transition-colors">Manage Products</Link>
          </div>
        </nav>
        
        {/* 2. นำ InventoryProvider มาครอบส่วนที่เป็นเนื้อหา (children) */}
        <InventoryProvider>
          <main className="max-w-4xl mx-auto p-6">
            {children}
          </main>
        </InventoryProvider>
        
      </body>
    </html>
  );
}