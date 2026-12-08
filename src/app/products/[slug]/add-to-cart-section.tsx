"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/cart-context";

const DEFAULT_SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

type Props = {
  productId: string;
  productName: string;
  productPrice: number;
  productImage: string;
  productSizes?: string[];
};

export function AddToCartSection({ productId, productName, productPrice, productImage, productSizes }: Props) {
  const SIZES = productSizes ?? DEFAULT_SIZES;
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [error, setError] = useState("");
  const { addItem } = useCart();
  const router = useRouter();

  function validate() {
    if (!selectedSize) {
      setError("Please select a size.");
      return false;
    }
    setError("");
    return true;
  }

  function handleAddToCart() {
    if (!validate()) return;
    addItem({
      id: productId,
      name: productName,
      price: productPrice,
      image: productImage,
      size: selectedSize!,
    });
  }

  function handleBuyNow() {
    if (!validate()) return;
    addItem({
      id: productId,
      name: productName,
      price: productPrice,
      image: productImage,
      size: selectedSize!,
    });
    router.push("/checkout");
  }

  return (
    <div>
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
        <div className="flex flex-wrap gap-1.5">
          {SIZES.map((size) => (
            <button
              key={size}
              onClick={() => { setSelectedSize(size); setError(""); }}
              className="min-w-[52px] py-2.5 text-[12px] font-medium uppercase tracking-wider transition-colors duration-150 text-center"
              style={{
                border: selectedSize === size
                  ? "1.5px solid var(--color-text-primary)"
                  : "1px solid var(--color-border-subtle)",
                background: selectedSize === size ? "var(--color-text-primary)" : "transparent",
                color: selectedSize === size ? "white" : "var(--color-text-primary)",
              }}
            >
              {size}
            </button>
          ))}
        </div>
        {error && (
          <p className="mt-2 text-[11.5px] text-red-600">{error}</p>
        )}
      </div>

      {/* CTAs */}
      <div className="flex flex-col gap-3">
        <button
          onClick={handleAddToCart}
          className="w-full border border-[var(--color-text-primary)] bg-[var(--color-text-primary)] text-white text-[11.5px] font-semibold uppercase tracking-[0.18em] py-4 hover:bg-transparent hover:text-[var(--color-text-primary)] transition-colors duration-200"
        >
          Add to Cart
        </button>
        <button
          onClick={handleBuyNow}
          className="w-full border border-[var(--color-text-primary)] text-[var(--color-text-primary)] text-[11.5px] font-semibold uppercase tracking-[0.18em] py-4 hover:bg-[var(--color-text-primary)] hover:text-white transition-colors duration-200"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}
