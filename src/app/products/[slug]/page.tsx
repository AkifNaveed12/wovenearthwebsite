import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { products } from "@/data/products";
import { ProductGallery } from "./product-gallery";

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.href.replace("/products/", "") }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.href === `/products/${slug}`);
  if (!product) return {};
  return { title: `${product.name} — Copperz`, description: product.description };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((p) => p.href === `/products/${slug}`);
  if (!product) notFound();

  const pieceCount = product.name.toLowerCase().includes("3-piece") ? "3-Piece Set" : "2-Piece Set";

  return (
    <main>
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mx-auto px-[var(--content-padding)] py-4 text-[11px] uppercase tracking-[0.18em] text-[var(--color-text-secondary)]"
        style={{ maxWidth: "var(--content-max-width)" }}
      >
        <ol className="flex items-center gap-2">
          <li><Link href="/" className="hover:text-[var(--color-text-primary)] transition-colors">Home</Link></li>
          <li aria-hidden>/</li>
          <li><Link href="/collections" className="hover:text-[var(--color-text-primary)] transition-colors">Products</Link></li>
          <li aria-hidden>/</li>
          <li className="text-[var(--color-text-primary)]">{product.name}</li>
        </ol>
      </nav>

      {/* Product layout */}
      <div
        className="mx-auto px-[var(--content-padding)] pb-20 grid grid-cols-1 lg:grid-cols-[55fr_45fr] gap-10 lg:gap-16"
        style={{ maxWidth: "var(--content-max-width)" }}
      >
        {/* Gallery */}
        <ProductGallery images={product.gallery} name={product.name} />

        {/* Details */}
        <div className="lg:sticky lg:top-24 lg:self-start pt-2">
          {/* Category + piece count */}
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-secondary)]">
            {product.fabric} · {pieceCount}
          </p>

          {/* Name */}
          <h1
            className="mb-4 font-light leading-[1.1] tracking-tight text-[var(--color-text-primary)]"
            style={{
              fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)",
              fontFamily: "var(--font-cormorant), Georgia, serif",
            }}
          >
            {product.name}
          </h1>

          {/* Price */}
          <p className="mb-6 text-[18px] font-medium text-[var(--color-text-primary)]">
            Rs. {product.price.toLocaleString()}
          </p>

          <div className="border-t border-[var(--color-border-subtle)] mb-6" />

          {/* Description */}
          <p className="mb-8 text-[14px] leading-relaxed text-[var(--color-text-secondary)]">
            {product.description}
          </p>

          {/* Size selector */}
          <div className="mb-8">
            <div className="flex items-baseline justify-between mb-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-text-primary)]">
                Select Size
              </p>
              <button className="text-[11px] uppercase tracking-[0.14em] text-[var(--color-text-secondary)] underline underline-offset-2 hover:text-[var(--color-text-primary)] transition-colors">
                Size Guide
              </button>
            </div>
            <div className="grid grid-cols-6 gap-1.5">
              {SIZES.map((size) => (
                <button
                  key={size}
                  className="border border-[var(--color-border-subtle)] py-2.5 text-[12px] font-medium uppercase tracking-wider text-[var(--color-text-primary)] hover:border-[var(--color-text-primary)] transition-colors duration-150"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col gap-3 mb-8">
            <button className="w-full border border-[var(--color-text-primary)] bg-[var(--color-text-primary)] text-white text-[11.5px] font-semibold uppercase tracking-[0.18em] py-4 hover:bg-transparent hover:text-[var(--color-text-primary)] transition-colors duration-200">
              Add to Cart
            </button>
            <button className="w-full border border-[var(--color-text-primary)] text-[var(--color-text-primary)] text-[11.5px] font-semibold uppercase tracking-[0.18em] py-4 hover:bg-[var(--color-text-primary)] hover:text-white transition-colors duration-200">
              Buy Now
            </button>
          </div>

          <div className="border-t border-[var(--color-border-subtle)] mb-6" />

          {/* Delivery strip */}
          <div className="flex flex-col gap-2.5 text-[12.5px] text-[var(--color-text-secondary)]">
            <p>✓ Free delivery on orders over Rs. 3,000</p>
            <p>✓ Easy 7-day returns</p>
            <p>✓ Secure checkout</p>
          </div>
        </div>
      </div>

      {/* More products */}
      <section
        aria-labelledby="more-heading"
        className="border-t border-[var(--color-border-subtle)] bg-[var(--color-surface-muted)] py-16"
      >
        <div
          className="mx-auto px-[var(--content-padding)]"
          style={{ maxWidth: "var(--content-max-width)" }}
        >
          <h2
            id="more-heading"
            className="mb-8 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-secondary)]"
          >
            You May Also Like
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {products
              .filter((p) => p.id !== product.id)
              .slice(0, 4)
              .map((p) => (
                <Link key={p.id} href={p.href} className="group block">
                  <div
                    className="relative overflow-hidden bg-white mb-3"
                    style={{ aspectRatio: "4/5" }}
                  >
                    <img
                      src={p.image}
                      alt={p.alt}
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="text-[12px] font-medium text-[var(--color-text-primary)] mb-0.5 group-hover:text-[var(--color-accent)] transition-colors">
                    {p.name}
                  </p>
                  <p className="text-[11px] text-[var(--color-text-secondary)]">
                    Rs. {p.price.toLocaleString()}
                  </p>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </main>
  );
}
