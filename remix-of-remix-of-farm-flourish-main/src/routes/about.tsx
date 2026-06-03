import { createFileRoute } from "@tanstack/react-router";
import { Users, Award, TrendingUp, HeartHandshake } from "lucide-react";
import aboutFarmer from "../assets/about-farmer.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — TerraMart" },
      { name: "description", content: "Learn about TerraMart, the trusted marketplace for farmers to buy and sell agricultural supplies." },
      { property: "og:title", content: "About Us — TerraMart" },
      { property: "og:description", content: "Your trusted partner in modern agriculture." },
    ],
  }),
  component: AboutPage,
});

const stats = [
  { icon: Users, value: "12,000+", label: "Active Farmers" },
  { icon: Award, value: "8,500+", label: "Products Listed" },
  { icon: TrendingUp, value: "$4.2M", label: "Annual Sales" },
  { icon: HeartHandshake, value: "98%", label: "Satisfaction Rate" },
];

function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Hero */}
      <div className="mb-16 grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <h1
            className="text-4xl font-medium tracking-tight text-foreground sm:text-5xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Growing Together,{" "}
            <span className="text-primary">Season After Season</span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            TerraMart was founded with a simple mission: make it easy for farmers
            to access the supplies they need and sell what they grow. What started
            as a small local marketplace has grown into a trusted platform serving
            thousands of agricultural communities nationwide.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            We believe that when farmers thrive, communities thrive. That is why we
            are committed to fair pricing, transparent transactions, and
            exceptional support every step of the way.
          </p>
        </div>
        <div className="overflow-hidden rounded-2xl">
          <img
            src={aboutFarmer}
            alt="Farmer in a lush green field holding fresh produce"
            className="h-full w-full object-cover"
            loading="lazy"
            width={1024}
            height={768}
          />
        </div>
      </div>

      {/* Stats */}
      <div className="mb-16 grid gap-4 rounded-2xl bg-forest p-8 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-cream/10">
              <s.icon className="h-5 w-5 text-cream" />
            </div>
            <div
              className="text-2xl font-medium text-cream"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {s.value}
            </div>
            <div className="mt-1 text-sm text-cream/70">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Values */}
      <div className="mb-16">
        <h2
          className="mb-8 text-center text-3xl font-medium tracking-tight text-foreground"
          style={{ fontFamily: "var(--font-display)" }}
        >
          What We Stand For
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Farmer First",
              description:
                "Every decision we make starts with one question: how does this help the farmer?",
            },
            {
              title: "Quality Over Quantity",
              description:
                "We vet every supplier and product to ensure only the best reaches your farm.",
            },
            {
              title: "Sustainability Matters",
              description:
                "We promote eco-friendly products and practices that protect our shared land.",
            },
            {
              title: "Fair Pricing",
              description:
                "Transparent costs with no hidden fees. Farmers deserve honest deals.",
            },
            {
              title: "Community Driven",
              description:
                "We are more than a marketplace — we are a network of growers supporting each other.",
            },
            {
              title: "Continuous Innovation",
              description:
                "From smarter logistics to better tools, we are always improving the experience.",
            },
          ].map((v) => (
            <div
              key={v.title}
              className="rounded-xl border border-border bg-card p-6"
            >
              <h3
                className="text-lg font-medium text-card-foreground"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {v.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {v.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
