"use client";
import React, { createContext, useContext } from 'react';
import { useInventory } from '@/hooks/useInventory';

// สร้าง Context (ใส่ type ตามที่ useInventory return ออกมา)
const InventoryContext = createContext<ReturnType<typeof useInventory> | null>(null);

// สร้าง Provider สำหรับนำไปครอบใน layout.tsx
export const InventoryProvider = ({ children }: { children: React.ReactNode }) => {
  // เรียกใช้ Hook แค่ "ครั้งเดียว" ที่นี่ เพื่อให้เป็น State ส่วนกลาง
  const inventoryState = useInventory();

  return (
    <InventoryContext.Provider value={inventoryState}>
      {children}
    </InventoryContext.Provider>
  );
};

// สร้าง Custom Hook สำหรับดึง Context ไปใช้
export const useInventoryContext = () => {
  const context = useContext(InventoryContext);
  if (!context) {
    throw new Error("useInventoryContext must be used within InventoryProvider");
  }
  return context;
};