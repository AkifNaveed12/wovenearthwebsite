import Link from "next/link";
import Image from "next/image";
import { products } from "@/data/products";

const COLLECTION_SLUGS = [
  "kurtis", "two-piece-suits", "three-piece", "printed-kurtis",
  "embroidered-kurtis", "printed-suits", "embroidered-suits", "casual-kurtis",
];

export function generateStaticParams() {
  return COLLECTION_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const label = slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
  return { title: `${label} — Copperz` };
}

export default async function CollectionSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const label = slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <main>
      <div
        className="mx-auto px-[var(--content-padding)] pt-12 pb-20"
        style={{ maxWidth: "var(--content-max-width)" }}
      >
        <h1
          className="mb-10 font-light text-[var(--color-text-primary)]"
          style={{
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontFamily: "var(--font-cormorant), Georgia, serif",
          }}
        >
          {label}
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10">
          {products.map((product) => (
            <Link key={product.id} href={product.href} className="group block">
              <div
                className="relative overflow-hidden bg-[var(--color-surface-muted)] mb-4"
                style={{ aspectRatio: "4/5", borderRadius: "5px" }}
              >
                <Image
                  src={product.image}
                  alt={product.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <p className="text-[13px] font-medium text-[var(--color-text-primary)] mb-1 group-hover:text-[var(--color-accent)] transition-colors leading-snug">
                {product.name}
              </p>
              <p className="text-[11px] uppercase tracking-[0.12em] text-[var(--color-text-secondary)] mb-1">
                {product.fabric}
              </p>
              <p className="text-[13px] text-[var(--color-text-primary)]">
                Rs. {product.price.toLocaleString()}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
