"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { ProductGrid } from "@/components/products/ProductGrid";
import { Product } from "@/lib/types";
import { productsAPI } from "@/lib/api";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Filters
  const [category, setCategory] = useState<string>(searchParams.get("category") || "");
  const [brand, setBrand] = useState<string>(searchParams.get("brand") || "");
  const [minPrice, setMinPrice] = useState<number>(0);
  const [maxPrice, setMaxPrice] = useState<number>(1000);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [minRating, setMinRating] = useState<number>(0);
  const [search, setSearch] = useState<string>(searchParams.get("search") || "");
  const [sort, setSort] = useState<string>("newest");
  
  // Available filters
  const [categories, setCategories] = useState<string[]>([]);
  const [brands, setBrands] = useState<string[]>([]);

  useEffect(() => {
    fetchProducts();
  }, [category, brand, minPrice, maxPrice, minRating, search, sort]);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const params: any = {
        category: category || undefined,
        brand: brand || undefined,
        minPrice: priceRange[0] > 0 ? priceRange[0] : undefined,
        maxPrice: priceRange[1] < 1000 ? priceRange[1] : undefined,
        minRating: minRating > 0 ? minRating : undefined,
        search: search || undefined,
        sort: sort === "newest" ? undefined : sort,
        limit: 50,
      };

      const response = await productsAPI.getAll(params);
      if (response.success) {
        setProducts(response.data.products);
        setCategories(response.data.filters.categories);
        setBrands(response.data.filters.brands);
        
        // Update price range if products exist
        if (response.data.products.length > 0) {
          const prices = response.data.products.map((p: Product) => p.price);
          const maxProductPrice = Math.max(...prices);
          if (maxProductPrice > maxPrice) {
            setMaxPrice(Math.ceil(maxProductPrice / 100) * 100);
            setPriceRange([priceRange[0], Math.ceil(maxProductPrice / 100) * 100]);
          }
        }
      } else {
        setError("Failed to fetch products");
      }
    } catch (err: any) {
      setError(err.message || "Failed to fetch products");
      console.error("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  };

  const clearFilters = () => {
    setCategory("");
    setBrand("");
    setPriceRange([0, maxPrice]);
    setMinRating(0);
    setSearch("");
    setSort("newest");
  };

  const hasActiveFilters = category || brand || priceRange[0] > 0 || priceRange[1] < maxPrice || minRating > 0 || search;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold font-headline">All Products</h1>
        <p className="text-muted-foreground mt-2">
          Find your next favorite item in our curated collection.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters Sidebar */}
        <aside className="lg:w-64 space-y-6">
          <div>
            <h2 className="font-semibold mb-4">Filters</h2>
            {hasActiveFilters && (
              <Button
                variant="outline"
                size="sm"
                onClick={clearFilters}
                className="mb-4 w-full"
              >
                <X className="h-4 w-4 mr-2" />
                Clear Filters
              </Button>
            )}
          </div>

          {/* Search */}
          <div>
            <Label htmlFor="search">Search</Label>
            <Input
              id="search"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="mt-1"
            />
          </div>

          {/* Category */}
          <div>
            <Label>Category</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Categories</SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Brand */}
          <div>
            <Label>Brand</Label>
            <Select value={brand} onValueChange={setBrand}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="All Brands" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Brands</SelectItem>
                {brands.map((b) => (
                  <SelectItem key={b} value={b}>
                    {b}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Price Range */}
          <div>
            <Label>Price Range: ${priceRange[0]} - ${priceRange[1]}</Label>
            <Slider
              value={priceRange}
              onValueChange={setPriceRange}
              min={0}
              max={maxPrice}
              step={10}
              className="mt-2"
            />
          </div>

          {/* Rating */}
          <div>
            <Label>Minimum Rating</Label>
            <Select
              value={minRating.toString()}
              onValueChange={(value) => setMinRating(parseFloat(value))}
            >
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Any Rating" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="0">Any Rating</SelectItem>
                <SelectItem value="4">4+ Stars</SelectItem>
                <SelectItem value="4.5">4.5+ Stars</SelectItem>
                <SelectItem value="4.8">4.8+ Stars</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Active Filters */}
          {hasActiveFilters && (
            <div>
              <Label className="mb-2 block">Active Filters</Label>
              <div className="flex flex-wrap gap-2">
                {category && (
                  <Badge variant="secondary">
                    Category: {category}
                    <button
                      onClick={() => setCategory("")}
                      className="ml-2 hover:text-destructive"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                )}
                {brand && (
                  <Badge variant="secondary">
                    Brand: {brand}
                    <button
                      onClick={() => setBrand("")}
                      className="ml-2 hover:text-destructive"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                )}
                {minRating > 0 && (
                  <Badge variant="secondary">
                    Rating: {minRating}+
                    <button
                      onClick={() => setMinRating(0)}
                      className="ml-2 hover:text-destructive"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                )}
              </div>
            </div>
          )}
        </aside>

        {/* Products Section */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-6">
            <p className="text-sm text-muted-foreground">
              {loading ? "Loading..." : `${products.length} products found`}
            </p>
            <div className="flex items-center gap-2">
              <Label htmlFor="sort">Sort by:</Label>
              <Select value={sort} onValueChange={setSort}>
                <SelectTrigger id="sort" className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                  <SelectItem value="popular">Most Popular</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {error && (
            <Alert variant="destructive" className="mb-4">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {loading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="h-64 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <Alert>
              <AlertDescription>
                No products found. Try adjusting your filters.
              </AlertDescription>
            </Alert>
          ) : (
            <ProductGrid products={products} />
          )}
        </div>
      </div>
    </div>
  );
}
