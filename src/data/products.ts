export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  description: string;
  category: "tops" | "bottoms" | "outerwear" | "accessories";
  colors: string[];
  sizes: string[];
  image: string;
  accent: string;
};

export const products: Product[] = [
  {
    id: "1",
    slug: "heavy-hoodie-ink",
    name: "Heavy Hoodie / Ink",
    price: 1890,
    description:
      "Ağır gramajlı fleece hoodie. Drop shoulder kesim, ribbed manşet, mat ink baskı.",
    category: "tops",
    colors: ["Ink", "Bone"],
    sizes: ["S", "M", "L", "XL"],
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1200&q=80",
    accent: "#1a1a1a",
  },
  {
    id: "2",
    slug: "box-tee-signal",
    name: "Box Tee / Signal",
    price: 790,
    description:
      "Oversize box tee. 240gsm pamuk, yeşil signal logo, raw hem.",
    category: "tops",
    colors: ["Signal", "Black"],
    sizes: ["S", "M", "L", "XL"],
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
    accent: "#c8ff3d",
  },
  {
    id: "3",
    slug: "cargo-pant-night",
    name: "Cargo Pant / Night",
    price: 2190,
    description:
      "Geniş paça cargo. Su itici kumaş, yan cepler, adjust bel.",
    category: "bottoms",
    colors: ["Night", "Stone"],
    sizes: ["28", "30", "32", "34"],
    image:
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=1200&q=80",
    accent: "#2c2c2c",
  },
  {
    id: "4",
    slug: "track-jacket-drop",
    name: "Track Jacket / Drop",
    price: 2490,
    description:
      "Hafif track jacket. Kontrast şerit, full zip, packable.",
    category: "outerwear",
    colors: ["Drop Black", "Fog"],
    sizes: ["S", "M", "L", "XL"],
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1200&q=80",
    accent: "#111111",
  },
  {
    id: "5",
    slug: "cap-mark",
    name: "Cap / Mark",
    price: 490,
    description: "Structured 6-panel cap. Metal buckle, işlenmiş DROP mark.",
    category: "accessories",
    colors: ["Black", "Bone"],
    sizes: ["OS"],
    image:
      "https://images.unsplash.com/photo-1588850561407-ed78ebb49540?auto=format&fit=crop&w=1200&q=80",
    accent: "#0f0f0f",
  },
  {
    id: "6",
    slug: "denim-jacket-wash",
    name: "Denim Jacket / Wash",
    price: 2790,
    description:
      "Vintage wash denim jacket. Boxy fit, metal düğmeler, iç cep.",
    category: "outerwear",
    colors: ["Wash", "Raw"],
    sizes: ["S", "M", "L", "XL"],
    image:
      "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=1200&q=80",
    accent: "#4a5560",
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function formatPrice(amount: number) {
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 0,
  }).format(amount);
}
