"use client";

import { useEffect, useMemo, useState } from "react";
import type { Product } from "../types";

const STORAGE_KEY = "products";

export function useInventory() {
  const [products, setProducts] = useState<Product[]>([]);
  

  const [isLoaded, setIsLoaded] = useState(false); 

  useEffect(() => {
    const savedProducts = localStorage.getItem(STORAGE_KEY);

    if (savedProducts) {
      try {
        const parsedProducts: Product[] = JSON.parse(savedProducts);
        setProducts(parsedProducts);
      } catch {
        setProducts([]);
      }
    } else {
      setProducts([]);
    }
    

    setIsLoaded(true); 
  }, []);

  useEffect(() => {
    if (isLoaded) { 
      localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    } 
  }, [products, isLoaded]); 

  const addProduct = (name: string, price: number, quantity: number) => {
    const newProduct: Product = {
      id: Date.now(),
      name,
      price,
      quantity,
    };

    setProducts((prev) => [...prev, newProduct]);
  };

  const updateQuantity = (id: number, amount: number) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === id
          ? {
              ...product,
              quantity: Math.max(0, product.quantity + amount),
            }
          : product
      )
    );
  };

  const deleteProduct = (id: number) => {
    setProducts((prev) => prev.filter((product) => product.id !== id));
  };

  const totalProducts = products.length;

  const totalStockValue = useMemo(() => {
    return products.reduce((sum, product) => {
      return sum + product.price * product.quantity;
    }, 0);
  }, [products]);

  const outOfStockCount = useMemo(() => {
    return products.filter((product) => product.quantity === 0).length;
  }, [products]);

  return {
    products,
    addProduct,
    updateQuantity,
    deleteProduct,
    totalProducts,
    totalStockValue,
    outOfStockCount,
  
    isLoaded, 
  };
}