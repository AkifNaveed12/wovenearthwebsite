import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { products } from "@/data/products";
import { ProductGallery } from "./product-gallery";
import { AddToCartSection } from "./add-to-cart-section";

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

          {/* Interactive size selector + cart CTAs */}
          <div className="mb-8">
            <AddToCartSection
              productId={product.id}
              productName={product.name}
              productPrice={product.price}
              productImage={product.image}
              productSizes={product.sizes}
            />
          </div>

          <div className="border-t border-[var(--color-border-subtle)] mb-6" />

          {/* Delivery strip */}
          <div className="flex flex-col gap-2.5 text-[12.5px] text-[var(--color-text-secondary)]">
            <p>✓ Buy 2 suits for free delivery</p>
            <p>✓ Delivery in 5–7 days (Lahore: 1–2 days)</p>
            <p>✓ Secure WhatsApp checkout</p>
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
