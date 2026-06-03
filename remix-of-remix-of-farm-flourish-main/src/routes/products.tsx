import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ShoppingCart, Filter, Search } from "lucide-react";

import productFertilizer1 from "../assets/product-fertilizer-1.jpg";
import productFertilizer2 from "../assets/product-fertilizer-2.jpg";
import productFertilizer3 from "../assets/product-fertilizer-3.jpg";
import productTool1 from "../assets/product-tool-1.jpg";
import productTool2 from "../assets/product-tool-2.jpg";
import productTool3 from "../assets/product-tool-3.jpg";
import productMachine1 from "../assets/product-machine-1.jpg";
import productMachine2 from "../assets/product-machine-2.jpg";
import productMachine3 from "../assets/product-machine-3.jpg";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products — TerraMart" },
      { name: "description", content: "Browse fertilizers, farming tools, and agricultural machines for sale on TerraMart." },
      { property: "og:title", content: "Products — TerraMart" },
      { property: "og:description", content: "Browse fertilizers, farming tools, and agricultural machines." },
    ],
  }),
  component: ProductsPage,
});

type Category = "all" | "fertilizers" | "tools" | "machines";

interface Product {
  id: string;
  name: string;
  price: number;
  unit: string;
  category: Category;
  image: string;
  description: string;
}

const products: Product[] = [
  {
    id: "f1",
    name: "Organic Nitrogen Fertilizer",
    price: 24.99,
    unit: "per 25kg bag",
    category: "fertilizers",
    image: productFertilizer1,
    description: "High-quality organic nitrogen blend for leafy vegetables and cereals.",
  },
  {
    id: "f2",
    name: "Premium Compost Mix",
    price: 18.5,
    unit: "per 20kg sack",
    category: "fertilizers",
    image: productFertilizer2,
    description: "Nutrient-rich compost ideal for vegetable gardens and orchards.",
  },
  {
    id: "f3",
    name: "Phosphorus Enriched Pellets",
    price: 32.0,
    unit: "per 25kg bag",
    category: "fertilizers",
    image: productFertilizer3,
    description: "Slow-release phosphorus pellets for root development and flowering.",
  },
  {
    id: "t1",
    name: "Heavy Duty Garden Shovel",
    price: 45.0,
    unit: "each",
    category: "tools",
    image: productTool1,
    description: "Carbon steel blade with ergonomic ash wood handle. Built to last.",
  },
  {
    id: "t2",
    name: "Professional Pruning Shears",
    price: 28.99,
    unit: "each",
    category: "tools",
    image: productTool2,
    description: "Precision-cut blades with comfortable grip for clean pruning.",
  },
  {
    id: "t3",
    name: "Long Handle Garden Rake",
    price: 36.5,
    unit: "each",
    category: "tools",
    image: productTool3,
    description: "14-tine steel rake for soil preparation and debris clearing.",
  },
  {
    id: "m1",
    name: "Compact Farm Tractor",
    price: 18500.0,
    unit: "each",
    category: "machines",
    image: productMachine1,
    description: "25HP diesel tractor perfect for small to medium farms. Low hours.",
  },
  {
    id: "m2",
    name: "Rotary Seed Spreader",
    price: 1200.0,
    unit: "each",
    category: "machines",
    image: productMachine2,
    description: "Walk-behind rotary spreader with adjustable flow rate for even coverage.",
  },
  {
    id: "m3",
    name: "Irrigation Sprinkler System",
    price: 850.0,
    unit: "per set",
    category: "machines",
    image: productMachine3,
    description: "Complete overhead sprinkler kit covering up to 2 acres. Easy install.",
  },
];

const filters: { label: string; value: Category }[] = [
  { label: "All Products", value: "all" },
  { label: "Fertilizers", value: "fertilizers" },
  { label: "Farming Tools", value: "tools" },
  { label: "Machines", value: "machines" },
];

function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = products.filter((p) => {
    const matchesCategory =
      activeCategory === "all" || p.category === activeCategory;
    const matchesSearch =
      searchQuery === "" ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="mb-10">
        <h1
          className="text-3xl font-medium tracking-tight text-foreground sm:text-4xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Our Products
        </h1>
        <p className="mt-2 text-muted-foreground">
          Quality fertilizers, tools, and machines for modern agriculture.
        </p>
      </div>

      {/* Search & Filters */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-10 w-full rounded-md border border-input bg-background pl-9 pr-4 text-sm text-foreground outline-none ring-offset-background transition-colors focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setActiveCategory(f.value)}
              className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                activeCategory === f.value
                  ? "bg-primary text-primary-foreground"
                  : "border border-input bg-background text-foreground hover:bg-accent hover:text-accent-foreground"
              }`}
            >
              {activeCategory === f.value && <Filter className="h-3.5 w-3.5" />}
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-border bg-card py-16 text-center">
          <p className="text-muted-foreground">
            No products match your search. Try a different keyword or filter.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => (
            <div
              key={product.id}
              className="group overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-md"
            >
              <div className="aspect-square overflow-hidden bg-secondary">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  width={512}
                  height={512}
                />
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3
                    className="text-base font-medium text-card-foreground"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {product.name}
                  </h3>
                  <span className="shrink-0 rounded-full bg-secondary px-2 py-0.5 text-xs font-medium capitalize text-secondary-foreground">
                    {product.category}
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                  {product.description}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <span className="text-lg font-semibold text-foreground">
                      ${product.price.toLocaleString()}
                    </span>
                    <span className="ml-1 text-xs text-muted-foreground">
                      {product.unit}
                    </span>
                  </div>
                  <button className="inline-flex h-9 items-center gap-1.5 rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-forest">
                    <ShoppingCart className="h-3.5 w-3.5" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
