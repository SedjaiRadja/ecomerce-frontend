"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
} from "lucide-react";
import { useCart } from "@/components/CartProvider";

export default function CartPage() {
  const {
    items,
    loading,
    error,
    updateQuantity,
    removeFromCart,
    clearCart,
    totalItems,
    totalPrice,
  } = useCart();

  const handleDecrease = async (productId: string, quantity: number) => {
    if (quantity <= 1) {
      await removeFromCart(productId);
      return;
    }

    await updateQuantity(productId, quantity - 1);
  };

  const handleIncrease = async (
    productId: string,
    quantity: number,
    stock: number,
  ) => {
    if (quantity >= stock) return;

    await updateQuantity(productId, quantity + 1);
  };

  
/*
 * =========================
 * LOADING
 * =========================
 */

if (loading && items.length === 0) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F8F6F2] text-[#292722]">
      <div className="text-center">
        <div className="mx-auto mb-6 h-8 w-8 animate-spin rounded-full border border-[#E8E2D9] border-t-[#B49A78]" />

        <p className="font-inter text-[9px] uppercase tracking-[0.35em] text-[#777168]">
          Chargement du panier
        </p>

        <div className="mx-auto mt-5 h-px w-10 bg-[#B49A78]" />
      </div>
    </main>
  );
}

/*
 * =========================
 * EMPTY CART
 * =========================
 */

if (items.length === 0) {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-[#F8F6F2] px-5 py-8 text-[#292722] sm:px-10 lg:px-16">

      {/* DECORATION */}
      <div className="absolute right-[8%] top-24 hidden h-32 w-32 rounded-full border border-[#B49A78]/30 lg:block" />
      <div className="absolute right-[11%] top-[7.5rem] hidden h-20 w-20 rounded-full border border-[#B49A78]/20 lg:block" />

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col">

        {/* HEADER */}
        <header className="border-b border-[#E8E2D9] pb-6">
          <Link
            href="/products"
            className="group inline-flex items-center gap-2 font-inter text-[9px] uppercase tracking-[0.25em] text-[#777168] transition-colors hover:text-[#B49A78]"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1"
              strokeWidth={1.2}
            />
            Retour à la collection
          </Link>
        </header>

        {/* EMPTY STATE */}
        <div className="flex flex-1 items-center justify-center py-20">
          <div className="max-w-lg text-center">

            {/* ICON */}
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#E8E2D9]">
              <ShoppingBag
                className="h-6 w-6 text-[#B49A78]"
                strokeWidth={1}
              />
            </div>

            {/* LABEL */}
            <div className="mt-9 flex items-center justify-center gap-3">
              <span className="h-px w-6 bg-[#B49A78]" />
              <p className="font-inter text-[9px] uppercase tracking-[0.3em] text-[#B49A78]">
                Votre sélection
              </p>
              <span className="h-px w-6 bg-[#B49A78]" />
            </div>

            {/* TITLE */}
            <h1 className="mt-5 font-playfair text-4xl leading-tight tracking-tight sm:text-5xl">
              Votre panier
              <br />
              <span className="italic text-[#B49A78]">
                est vide.
              </span>
            </h1>

            {/* DESCRIPTION */}
            <p className="mx-auto mt-6 max-w-sm font-inter text-xs leading-7 text-[#777168] sm:text-sm">
              Découvrez notre collection et trouvez les pièces pensées pour
              accompagner votre style.
            </p>

            {/* CTA */}
            <Link
              href="/products"
              className="group mt-9 inline-flex min-h-12 items-center gap-3 border border-[#292722] bg-[#292722] px-7 font-inter text-[9px] uppercase tracking-[0.22em] text-white transition-all duration-300 hover:border-[#B49A78] hover:bg-[#B49A78]"
            >
              Découvrir la collection
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.2}
              />
            </Link>

            <p className="mt-10 font-inter text-[9px] uppercase tracking-[0.25em] text-[#999187]">
              Made for the way you feel.
            </p>
          </div>
        </div>

        {/* FOOTER */}
        <footer className="border-t border-[#E8E2D9] py-5 text-center">
          <p className="font-inter text-[9px] uppercase tracking-[0.25em] text-[#999187]">
            Allure — The art of simplicity
          </p>
        </footer>
      </div>
    </main>
  );
}


  /*
   * =========================
   * CART
   * =========================
   */

  
return (
  <main className="min-h-screen mt-5 overflow-hidden bg-[#F8F6F2] px-5 py-12 text-[#292722] sm:px-10 sm:py-16 lg:px-16 lg:py-20">
    <div className="mx-auto max-w-7xl">

      {/* HEADER / HERO */}
      <header className="relative border-b border-[#E8E2D9] pb-8 sm:pb-12">
        <div className="absolute right-[8%] top-0 hidden h-28 w-28 rounded-full border border-[#B49A78]/30 lg:block" />
        <div className="absolute right-[11%] top-3 hidden h-20 w-20 rounded-full border border-[#B49A78]/20 lg:block" />

        <Link
          href="/products"
          className="group mb-12 inline-flex items-center gap-2 font-inter text-[9px] uppercase tracking-[0.25em] text-[#777168] transition-colors hover:text-[#B49A78]"
        >
          <ArrowLeft
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1"
            strokeWidth={1.2}
          />
          Retour à la collection
        </Link>

        <div className="relative flex items-end justify-between gap-5">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-7 bg-[#B49A78]" />
              <p className="font-inter text-[9px] uppercase tracking-[0.3em] text-[#777168]">
                Votre sélection
              </p>
            </div>

            <h1 className="font-playfair text-5xl leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              Votre <span className="italic text-[#B49A78]">panier.</span>
            </h1>
          </div>

          <div className="pb-1 text-right">
            <p className="font-inter text-[9px] uppercase tracking-[0.2em] text-[#999187]">
              {totalItems} {totalItems > 1 ? "articles" : "article"}
            </p>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-between border-t border-[#E8E2D9] pt-5 font-inter text-[9px] uppercase tracking-[0.25em] text-[#999187]">
          <span>01 — Shopping bag</span>
          <span>Allure Collection</span>
        </div>
      </header>

      {/* ERROR */}
      {error && (
        <div className="mt-6 border border-[#B49A78]/30 bg-[#F1EDE6] px-5 py-4">
          <p className="font-inter text-xs leading-6 text-[#777168]">
            {error}
          </p>
        </div>
      )}

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_370px] lg:gap-16">

        {/* ITEMS */}
        <section>
          <div className="flex items-center justify-between border-b border-[#E8E2D9] pb-4">
            <p className="font-inter text-[9px] uppercase tracking-[0.25em] text-[#777168]">
              Articles sélectionnés
            </p>

            <button
              type="button"
              onClick={() => clearCart()}
              disabled={loading}
              className="font-inter text-[9px] uppercase tracking-[0.15em] text-[#999187] underline underline-offset-4 transition-colors hover:text-[#B49A78] disabled:opacity-30"
            >
              Vider le panier
            </button>
          </div>

          <div className="divide-y divide-[#E8E2D9]">
            {items.map((item) => {
              if (typeof item.product === "string") {
                return null;
              }

              const product = item.product;
              const itemTotal = product.price * item.quantity;

              return (
                <article
                  key={item._id ?? product._id}
                  className="flex gap-4 py-7 sm:gap-6 sm:py-9"
                >
                  {/* IMAGE */}
                  <Link
                    href={`/products/${product._id}`}
                    className="group relative block h-32 w-24 shrink-0 overflow-hidden bg-[#F1EDE6] sm:h-44 sm:w-32"
                  >
                    {product.image ? (
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center px-2 text-center font-inter text-[9px] text-[#999187]">
                        Image indisponible
                      </div>
                    )}
                  </Link>

                  {/* INFO */}
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="mb-2 font-inter text-[8px] uppercase tracking-[0.22em] text-[#B49A78]">
                            {product.category}
                          </p>

                          <Link
                            href={`/products/${product._id}`}
                            className="font-playfair text-base tracking-wide text-[#292722] transition-colors hover:text-[#B49A78] sm:text-lg"
                          >
                            {product.name}
                          </Link>
                        </div>

                        <p className="shrink-0 font-inter text-xs text-[#292722] sm:text-sm">
                          {itemTotal.toLocaleString("fr-FR")} DA
                        </p>
                      </div>

                      <p className="mt-3 hidden max-w-md font-inter text-[10px] leading-6 text-[#777168] sm:block">
                        {product.description}
                      </p>
                    </div>

                    {/* QUANTITY / REMOVE */}
                    <div className="mt-5 flex items-center justify-between gap-3">
                      <div className="flex h-9 items-center border border-[#E8E2D9]">
                        <button
                          type="button"
                          onClick={() =>
                            handleDecrease(product._id, item.quantity)
                          }
                          disabled={loading}
                          className="flex h-full w-9 items-center justify-center text-[#777168] transition-colors hover:text-[#B49A78] disabled:opacity-30"
                          aria-label="Diminuer la quantité"
                        >
                          <Minus className="h-3 w-3" strokeWidth={1.2} />
                        </button>

                        <span className="flex w-8 items-center justify-center font-inter text-[10px] text-[#292722]">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            handleIncrease(
                              product._id,
                              item.quantity,
                              product.stock,
                            )
                          }
                          disabled={loading || item.quantity >= product.stock}
                          className="flex h-full w-9 items-center justify-center text-[#777168] transition-colors hover:text-[#B49A78] disabled:opacity-30"
                          aria-label="Augmenter la quantité"
                        >
                          <Plus className="h-3 w-3" strokeWidth={1.2} />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(product._id)}
                        disabled={loading}
                        className="group flex items-center gap-1.5 font-inter text-[8px] uppercase tracking-[0.16em] text-[#999187] transition-colors hover:text-[#B49A78] disabled:opacity-30"
                      >
                        <Trash2 className="h-3 w-3" strokeWidth={1.2} />
                        <span className="hidden sm:inline">Supprimer</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* SUMMARY */}
        <aside className="lg:sticky lg:top-8 lg:self-start">
          <div className="border border-[#E8E2D9] bg-[#F1EDE6] p-6 sm:p-8">
            <p className="font-inter text-[9px] uppercase tracking-[0.25em] text-[#B49A78]">
              Order details
            </p>

            <h2 className="mt-4 font-playfair text-3xl tracking-tight">
              Votre commande.
            </h2>

            <div className="my-7 h-px bg-[#DCD4C8]" />

            <div className="flex items-center justify-between">
              <span className="font-inter text-[10px] text-[#777168]">
                Articles
              </span>
              <span className="font-inter text-xs text-[#292722]">
                {totalItems}
              </span>
            </div>

            <div className="mt-5 flex items-center justify-between">
              <span className="font-inter text-[10px] text-[#777168]">
                Sous-total
              </span>
              <span className="font-inter text-xs text-[#292722]">
                {totalPrice.toLocaleString("fr-FR")} DA
              </span>
            </div>

            <div className="mt-5 flex items-center justify-between">
              <span className="font-inter text-[10px] text-[#777168]">
                Livraison
              </span>
              <span className="font-inter text-[10px] text-[#292722]">
                À confirmer
              </span>
            </div>

            <div className="my-7 h-px bg-[#DCD4C8]" />

            <div className="flex items-end justify-between">
              <span className="font-inter text-[9px] uppercase tracking-[0.2em] text-[#777168]">
                Total
              </span>

              <span className="font-playfair text-2xl text-[#292722]">
                {totalPrice.toLocaleString("fr-FR")} DA
              </span>
            </div>

            <Link
              href="/checkout"
              className="group mt-8 flex min-h-12 w-full items-center justify-center gap-3 border border-[#292722] bg-[#292722] px-5 font-inter text-[9px] uppercase tracking-[0.2em] text-white transition-all duration-300 hover:border-[#B49A78] hover:bg-[#B49A78]"
            >
              Passer la commande
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.2}
              />
            </Link>

            <p className="mt-5 text-center font-inter text-[9px] leading-5 text-[#999187]">
              Paiement à la livraison disponible.
            </p>
          </div>

          {/* ADDITIONAL INFO */}
          <div className="mt-7 border-t border-[#E8E2D9] pt-6">
            <div className="flex items-center justify-between">
              <span className="font-inter text-[9px] uppercase tracking-[0.15em] text-[#999187]">
                Livraison
              </span>

              <span className="font-inter text-[10px] text-[#52745B]">
                Disponible
              </span>
            </div>

            <div className="mt-5 flex items-center justify-between">
              <span className="font-inter text-[9px] uppercase tracking-[0.15em] text-[#999187]">
                Retours
              </span>

              <Link
                href="/contact"
                className="font-inter text-[9px] text-[#777168] underline underline-offset-4 transition-colors hover:text-[#B49A78]"
              >
                En savoir plus
              </Link>
            </div>
          </div>
        </aside>
      </div>

      {/* SIGNATURE */}
      <footer className="mt-20 border-t border-[#E8E2D9] py-12 text-center sm:mt-24">
        <p className="font-inter text-[9px] uppercase tracking-[0.35em] text-[#999187]">
          A little elegance
        </p>

        <p className="mt-4 font-playfair text-3xl tracking-tight sm:text-4xl">
          Chosen with <span className="italic text-[#B49A78]">care.</span>
        </p>
      </footer>
    </div>
  </main>
);
}
