import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Leaf, Truck, Shield, Sprout } from "lucide-react";
import heroFarm from "../assets/hero-farm.jpg";
import categoryFertilizers from "../assets/category-fertilizers.jpg";
import categoryTools from "../assets/category-tools.jpg";
import categoryMachines from "../assets/category-machines.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TerraMart — Farm Supplies & Equipment" },
      { name: "description", content: "Buy and sell fertilizers, farming tools, and agricultural machines at TerraMart. Quality products for modern agriculture." },
      { property: "og:title", content: "TerraMart — Farm Supplies & Equipment" },
      { property: "og:description", content: "Your trusted marketplace for fertilizers, tools, and agricultural machines." },
    ],
  }),
  component: Index,
});

const categories = [
  {
    title: "Fertilizers",
    description: "Organic and synthetic nutrients for healthier crops and richer soil.",
    image: categoryFertilizers,
    count: "120+ products",
  },
  {
    title: "Farming Tools",
    description: "Hand tools and implements built to last season after season.",
    image: categoryTools,
    count: "85+ products",
  },
  {
    title: "Agricultural Machines",
    description: "Tractors, harvesters, and irrigation systems for scale.",
    image: categoryMachines,
    count: "40+ products",
  },
];

const features = [
  {
    icon: Leaf,
    title: "Quality Assured",
    description: "Every product is verified for agricultural standards and performance.",
  },
  {
    icon: Truck,
    title: "Farm-to-Door Delivery",
    description: "Reliable shipping across rural and urban areas with tracking.",
  },
  {
    icon: Shield,
    title: "Secure Transactions",
    description: "Encrypted payments and buyer protection on every order.",
  },
  {
    icon: Sprout,
    title: "Expert Support",
    description: "Get advice from agronomists on what works best for your soil.",
  },
];

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroFarm}
            alt="Lush green farmland at golden hour"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-forest/70" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
          <div className="max-w-2xl">
            <h1
              className="text-4xl font-medium tracking-tight text-cream sm:text-5xl lg:text-6xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Everything Your Farm Needs,{" "}
              <span className="text-moss">In One Place</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-cream/80">
              Buy and sell fertilizers, farming tools, and agricultural machines.
              Trusted by thousands of farmers nationwide.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-md bg-cream px-6 py-3 text-sm font-semibold text-forest transition-colors hover:bg-white"
              >
                Browse Products
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-md border border-cream/30 px-6 py-3 text-sm font-medium text-cream transition-colors hover:bg-cream/10"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Category Cards */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mb-12 text-center">
          <h2
            className="text-3xl font-medium tracking-tight text-foreground sm:text-4xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Shop by Category
          </h2>
          <p className="mt-3 text-muted-foreground">
            Browse our wide range of agricultural supplies and equipment.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <Link
              key={cat.title}
              to="/products"
              className="group relative overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-lg"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  width={1024}
                  height={768}
                />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <h3
                    className="text-lg font-medium text-card-foreground"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {cat.title}
                  </h3>
                  <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                    {cat.count}
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{cat.description}</p>
                <div className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors group-hover:text-forest">
                  Explore
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-border bg-secondary/50">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mb-12 text-center">
            <h2
              className="text-3xl font-medium tracking-tight text-foreground sm:text-4xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Why Farmers Choose TerraMart
            </h2>
            <p className="mt-3 text-muted-foreground">
              Built for the people who feed the world.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-xl border border-border bg-card p-6 text-center"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <f.icon className="h-6 w-6" />
                </div>
                <h3
                  className="text-lg font-medium text-card-foreground"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {f.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="relative overflow-hidden rounded-2xl bg-forest px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          <div className="relative z-10 max-w-xl">
            <h2
              className="text-3xl font-medium tracking-tight text-cream sm:text-4xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Ready to Grow?
            </h2>
            <p className="mt-4 text-lg text-cream/80">
              Join thousands of farmers who buy and sell on TerraMart. List your
              products or discover what you need today.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-md bg-cream px-6 py-3 text-sm font-semibold text-forest transition-colors hover:bg-white"
              >
                Start Shopping
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-md border border-cream/30 px-6 py-3 text-sm font-medium text-cream transition-colors hover:bg-cream/10"
              >
                Sell on TerraMart
              </Link>
            </div>
          </div>
          <div className="absolute -right-8 -top-8 h-64 w-64 rounded-full bg-moss/20" />
          <div className="absolute -bottom-12 -right-12 h-80 w-80 rounded-full bg-moss/10" />
        </div>
      </section>
    </>
  );
}
