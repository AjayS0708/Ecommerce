"use client";

import { useState, useEffect } from "react";
import { Product } from "@/lib/types";
import { productsAPI } from "@/lib/api";
import { ProductCard } from "./ProductCard";
import { Skeleton } from "@/components/ui/skeleton";

type RelatedProductsProps = {
  currentProductId: string;
};

export function RelatedProducts({ currentProductId }: RelatedProductsProps) {
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRelatedProducts = async () => {
      try {
        // First get the current product to find its category
        const currentProductResponse = await productsAPI.getById(currentProductId);
        if (currentProductResponse.success) {
          const currentProduct = currentProductResponse.data.product;
          // Fetch products from the same category, excluding current product
          const response = await productsAPI.getAll({
            category: currentProduct.category,
            limit: 4,
          });
          if (response.success) {
            // Filter out current product and limit to 3
            const filtered = response.data.products
              .filter((p: Product) => p.id !== currentProductId)
              .slice(0, 3);
            setRelatedProducts(filtered);
          }
        }
      } catch (error) {
        console.error("Failed to fetch related products:", error);
      } finally {
        setLoading(false);
      }
    };

    if (currentProductId) {
      fetchRelatedProducts();
    }
  }, [currentProductId]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="space-y-4">
            <Skeleton className="h-64 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ))}
      </div>
    );
  }

  if (relatedProducts.length === 0) {
    return (
      <p className="text-center text-muted-foreground">
        No related products found.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {relatedProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
