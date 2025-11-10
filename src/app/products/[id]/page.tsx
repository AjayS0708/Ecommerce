"use client";

import { useState, useEffect } from "react";
import { useParams, notFound } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { AddToCartButton } from "./AddToCartButton";
import { RelatedProducts } from "@/components/products/RelatedProducts";
import { Rating } from "@/components/ui/rating";
import { Product } from "@/lib/types";
import { productsAPI } from "@/lib/api";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function ProductPage() {
  const params = useParams();
  const productId = params.id as string;
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await productsAPI.getById(productId);
        if (response.success) {
          setProduct(response.data.product);
        } else {
          setError("Product not found");
        }
      } catch (err: any) {
        setError(err.message || "Failed to fetch product");
        console.error("Error fetching product:", err);
      } finally {
        setLoading(false);
      }
    };

    if (productId) {
      fetchProduct();
    }
  }, [productId]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          <Skeleton className="aspect-square w-full" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-6 w-1/4" />
            <Skeleton className="h-32 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Alert variant="destructive">
          <AlertDescription>
            {error || "Product not found"}
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div className="flex items-center justify-center">
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <Image
                src={product.image}
                alt={product.name}
                width={800}
                height={800}
                className="aspect-square object-cover"
              />
            </CardContent>
          </Card>
        </div>
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <p className="text-sm font-medium text-primary">{product.category}</p>
            <h1 className="text-3xl lg:text-4xl font-bold font-headline">
              {product.name}
            </h1>
            <div className="flex items-center gap-2">
              <Rating rating={product.rating} />
              <span className="text-sm text-muted-foreground">
                ({product.reviewCount} reviews)
              </span>
            </div>
          </div>
          <p className="text-3xl font-bold text-primary">
            ${product.price.toFixed(2)}
          </p>
          <Separator />
          <p className="text-muted-foreground leading-relaxed">
            {product.description}
          </p>
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium">Brand:</span>
            <span className="text-sm text-muted-foreground">{product.brand}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium">Availability:</span>
            <span
              className={`text-sm ${
                product.stock > 0 ? "text-green-600" : "text-red-600"
              }`}
            >
              {product.stock > 0
                ? `${product.stock} in stock`
                : "Out of stock"}
            </span>
          </div>
          <Separator />
          <AddToCartButton product={product} />
        </div>
      </div>
      <div className="mt-16 lg:mt-24">
        <h2 className="text-2xl font-bold font-headline text-center mb-8">
          You Might Also Like
        </h2>
        <RelatedProducts currentProductId={product.id} />
      </div>
    </div>
  );
}
