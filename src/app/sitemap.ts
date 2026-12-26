import type { MetadataRoute } from "next";
import manifestData from "@/content/pages-manifest.json";
import { products } from "@/lib/data/products";

const BASE = "https://www.impactcare.co.in";

// Real site pages (WordPress-theme demo pages such as /our-team/*, /services/*
// and /home-* are deliberately left out).
const STATIC_PAGES: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" },
  { path: "/products", priority: 0.9, changeFrequency: "weekly" },
  { path: "/about-us", priority: 0.8, changeFrequency: "monthly" },
  { path: "/manufacturing", priority: 0.8, changeFrequency: "monthly" },
  { path: "/quality", priority: 0.7, changeFrequency: "monthly" },
  { path: "/rd", priority: 0.7, changeFrequency: "monthly" },
  { path: "/careers", priority: 0.6, changeFrequency: "monthly" },
  { path: "/contact-us", priority: 0.8, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.7, changeFrequency: "weekly" },
  { path: "/faqs", priority: 0.5, changeFrequency: "monthly" },
  { path: "/image-gallery", priority: 0.4, changeFrequency: "monthly" },
];

const DIVISIONS = [
  "general-medicine",
  "cardio-diabetics",
  "critical-care",
  "pediatrics",
  "herbals",
  "generic",
  "upcoming",
];

type ManifestPage = { path: string; type?: string };

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const pages = STATIC_PAGES.map((p) => ({
    url: `${BASE}${p.path === "/" ? "" : p.path}`,
    lastModified,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));

  const divisions = DIVISIONS.map((slug) => ({
    url: `${BASE}/divisions/${slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const productPages = products.map((p) => ({
    url: `${BASE}/products/${p.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const posts = (manifestData as { pages: ManifestPage[] }).pages
    .filter((p) => p.type === "post")
    .map((p) => ({
      url: `${BASE}${p.path}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }));

  return [...pages, ...divisions, ...productPages, ...posts];
}
