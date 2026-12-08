"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/CartProvider";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

type ShippingForm = {
  firstName: string;
  lastName: string;
  street: string;
  city: string;
  wilaya: string;
  phone: string;
};

export default function CheckoutPage() {
  const router = useRouter();

  const { items, totalItems, totalPrice, loading: cartLoading } = useCart();

  const [form, setForm] = useState<ShippingForm>({
    firstName: "",
    lastName: "",
    street: "",
    city: "",
    wilaya: "",
    phone: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /*
   * =========================
   * HANDLE CHANGE
   * =========================
   */

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /*
   * =========================
   * CREATE ORDER
   * =========================
   */

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError(null);

    if (items.length === 0) {
      setError("Votre panier est vide.");
      return;
    }

    const { firstName, lastName, street, city, wilaya, phone } = form;

    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !street.trim() ||
      !city.trim() ||
      !wilaya.trim() ||
      !phone.trim()
    ) {
      setError("Veuillez compléter toutes les informations de livraison.");

      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/api/orders`, {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        credentials: "include",

        body: JSON.stringify({
          shippingAddress: {
            firstName: firstName.trim(),
            lastName: lastName.trim(),
            street: street.trim(),
            city: city.trim(),
            wilaya: wilaya.trim(),
            phone: phone.trim(),
          },
        }),
      });

      if (!response.ok) {
        const message = await response.text();

        throw new Error(message || "Impossible de créer votre commande.");
      }

      const data = await response.json();

      console.log("ORDER CREATED:", data.order);

      router.push(`/order-success?id=${data.order._id}`);
    } catch (err) {
      console.error("Create order error:", err);

      setError(err instanceof Error ? err.message : "Une erreur est survenue.");
    } finally {
      setLoading(false);
    }
  };

  /*
   * =========================
   * EMPTY CART
   * =========================
   */

  if (!cartLoading && items.length === 0) {
    return (
      <main className="flex min-h-screen flex-col bg-[#F8F6F2] px-5 text-[#292722] sm:px-8">
        <header className="relative mx-auto flex w-full max-w-7xl items-center justify-center border-b border-[#E8E2D9] py-6">
          <Link
            href="/"
            className="font-playfair text-xl tracking-[0.2em] text-[#B49A78] transition-colors hover:text-[#292722]"
          >
            ALLURE
          </Link>
        </header>

        <div className="mx-auto flex w-full max-w-4xl flex-1 items-center justify-center py-16">
          <div className="text-center">
            <p className="font-inter text-[9px] uppercase tracking-[0.3em] text-[#777168]">
              Votre sélection
            </p>

            <h1 className="mt-4 font-playfair text-3xl font-light tracking-tight sm:text-4xl">
              Votre panier est vide
            </h1>

            <p className="mx-auto mt-5 max-w-sm font-inter text-xs leading-6 text-[#777168]">
              Ajoutez au moins un article à votre panier avant de passer votre
              commande.
            </p>

            <Link
              href="/products"
              className="group mt-8 inline-flex items-center gap-3 border border-[#292722] bg-[#292722] px-7 py-3.5 font-inter text-[9px] uppercase tracking-[0.2em] text-white transition-all duration-300 hover:border-[#B49A78] hover:bg-[#B49A78]"
            >
              Découvrir la collection
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.2}
              />
            </Link>
          </div>
        </div>

        <footer className="border-t border-[#E8E2D9] py-5 text-center">
          <p className="font-inter text-[9px] text-[#999187]">
            © ALLURE — Tous droits réservés
          </p>
        </footer>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col bg-[#F8F6F2] px-4 text-[#292722] sm:px-6 lg:px-10">
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col py-6 sm:py-8 lg:py-10">
        {/* ================= HEADER ================= */}

        <header className="relative border-b border-[#E8E2D9] pb-8">
          <Link
            href="/cart"
            className="group absolute left-0 top-2 inline-flex items-center gap-2 font-inter text-[8px] uppercase tracking-[0.16em] text-[#777168] transition-colors hover:text-[#B49A78] sm:text-[9px] sm:tracking-[0.2em]"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1"
              strokeWidth={1.2}
            />
            Retour au panier
          </Link>

          <Link
            href="/"
            className="mx-auto block w-fit font-playfair text-xl tracking-[0.2em] text-[#B49A78] transition-colors hover:text-[#292722]"
          >
            ALLURE
          </Link>

          <div className="mt-8 text-center sm:mt-10">
            <p className="font-inter text-[9px] uppercase tracking-[0.3em] text-[#777168]">
              Votre commande
            </p>

            <h1 className="mt-3 font-playfair text-3xl font-light tracking-tight sm:text-4xl lg:text-5xl">
              Finaliser votre commande
            </h1>

            <p className="mx-auto mt-4 max-w-xl font-inter text-xs leading-6 text-[#777168]">
              Quelques informations suffisent pour préparer votre commande et
              organiser sa livraison.
            </p>
          </div>
        </header>

        {/* ================= CONTENT ================= */}

        <form
          onSubmit={handleSubmit}
          className="mt-8 grid flex-1 grid-cols-1 gap-10 lg:grid-cols-[1fr_380px] lg:gap-16"
        >
          {/* ================= LEFT ================= */}

          <section>
            {/* DELIVERY */}

            <div>
              <div className="border-b border-[#E8E2D9] pb-4">
                <p className="font-inter text-[9px] uppercase tracking-[0.25em] text-[#B49A78]">
                  Étape 01
                </p>

                <h2 className="mt-2 font-playfair text-2xl tracking-tight text-[#292722]">
                  Informations de livraison
                </h2>
              </div>

              <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* FIRST NAME */}

                <div>
                  <label
                    htmlFor="firstName"
                    className="mb-2 block font-inter text-[9px] uppercase tracking-[0.18em] text-[#777168]"
                  >
                    Prénom
                  </label>

                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    value={form.firstName}
                    onChange={handleChange}
                    placeholder="Votre prénom"
                    autoComplete="given-name"
                    required
                    className="h-12 w-full border border-[#E8E2D9] bg-transparent px-4 font-inter text-xs text-[#292722] outline-none transition-colors placeholder:text-[#999187] focus:border-[#B49A78]"
                  />
                </div>

                {/* LAST NAME */}

                <div>
                  <label
                    htmlFor="lastName"
                    className="mb-2 block font-inter text-[9px] uppercase tracking-[0.18em] text-[#777168]"
                  >
                    Nom
                  </label>

                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    value={form.lastName}
                    onChange={handleChange}
                    placeholder="Votre nom"
                    autoComplete="family-name"
                    required
                    className="h-12 w-full border border-[#E8E2D9] bg-transparent px-4 font-inter text-xs text-[#292722] outline-none transition-colors placeholder:text-[#999187] focus:border-[#B49A78]"
                  />
                </div>

                {/* STREET */}

                <div className="sm:col-span-2">
                  <label
                    htmlFor="street"
                    className="mb-2 block font-inter text-[9px] uppercase tracking-[0.18em] text-[#777168]"
                  >
                    Adresse
                  </label>

                  <input
                    id="street"
                    name="street"
                    type="text"
                    value={form.street}
                    onChange={handleChange}
                    placeholder="Votre adresse"
                    autoComplete="street-address"
                    required
                    className="h-12 w-full border border-[#E8E2D9] bg-transparent px-4 font-inter text-xs text-[#292722] outline-none transition-colors placeholder:text-[#999187] focus:border-[#B49A78]"
                  />
                </div>

                {/* CITY */}

                <div>
                  <label
                    htmlFor="city"
                    className="mb-2 block font-inter text-[9px] uppercase tracking-[0.18em] text-[#777168]"
                  >
                    Ville
                  </label>

                  <input
                    id="city"
                    name="city"
                    type="text"
                    value={form.city}
                    onChange={handleChange}
                    placeholder="Oran"
                    autoComplete="address-level2"
                    required
                    className="h-12 w-full border border-[#E8E2D9] bg-transparent px-4 font-inter text-xs text-[#292722] outline-none transition-colors placeholder:text-[#999187] focus:border-[#B49A78]"
                  />
                </div>

                {/* WILAYA */}

                <div>
                  <label
                    htmlFor="wilaya"
                    className="mb-2 block font-inter text-[9px] uppercase tracking-[0.18em] text-[#777168]"
                  >
                    Wilaya
                  </label>

                  <input
                    id="wilaya"
                    name="wilaya"
                    type="text"
                    value={form.wilaya}
                    onChange={handleChange}
                    placeholder="Oran"
                    autoComplete="address-level1"
                    required
                    className="h-12 w-full border border-[#E8E2D9] bg-transparent px-4 font-inter text-xs text-[#292722] outline-none transition-colors placeholder:text-[#999187] focus:border-[#B49A78]"
                  />
                </div>

                {/* PHONE */}

                <div className="sm:col-span-2">
                  <label
                    htmlFor="phone"
                    className="mb-2 block font-inter text-[9px] uppercase tracking-[0.18em] text-[#777168]"
                  >
                    Téléphone
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="05 XX XX XX XX"
                    autoComplete="tel"
                    required
                    className="h-12 w-full border border-[#E8E2D9] bg-transparent px-4 font-inter text-xs text-[#292722] outline-none transition-colors placeholder:text-[#999187] focus:border-[#B49A78]"
                  />
                </div>
              </div>
            </div>

            {/* PAYMENT */}

            <div className="mt-12">
              <div className="border-b border-[#E8E2D9] pb-4">
                <p className="font-inter text-[9px] uppercase tracking-[0.25em] text-[#B49A78]">
                  Étape 02
                </p>

                <h2 className="mt-2 font-playfair text-2xl tracking-tight text-[#292722]">
                  Mode de paiement
                </h2>
              </div>

              <div className="mt-6 border border-[#E8E2D9] bg-[#F1EDE6] p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-5 w-5 shrink-0 items-center justify-center border border-[#B49A78] bg-[#292722]">
                    <Check className="h-3 w-3 text-white" strokeWidth={1.5} />
                  </div>

                  <div>
                    <p className="font-inter text-xs uppercase tracking-[0.08em] text-[#292722]">
                      Paiement à la livraison
                    </p>

                    <p className="mt-2 font-inter text-[10px] leading-5 text-[#777168]">
                      Réglez votre commande directement à la réception.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* ERROR */}

            {error && (
              <div className="mt-6 border border-[#B49A78]/40 bg-[#F1EDE6] px-4 py-4">
                <p className="font-inter text-xs leading-5 text-[#292722]">
                  {error}
                </p>
              </div>
            )}

            {/* MOBILE BUTTON */}

            <button
              type="submit"
              disabled={loading || cartLoading}
              className="group mt-8 flex min-h-13 w-full items-center justify-center gap-3 border border-[#292722] bg-[#292722] px-6 font-inter text-[9px] uppercase tracking-[0.2em] text-white transition-all duration-300 hover:border-[#B49A78] hover:bg-[#B49A78] disabled:cursor-not-allowed disabled:opacity-50 lg:hidden"
            >
              {loading ? (
                <>
                  <Loader2
                    className="h-3.5 w-3.5 animate-spin"
                    strokeWidth={1.2}
                  />
                  Création de la commande...
                </>
              ) : (
                <>
                  Confirmer la commande
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.2}
                  />
                </>
              )}
            </button>
          </section>

          {/* ================= SUMMARY ================= */}

          <aside className="lg:sticky lg:top-8 lg:self-start">
            <div className="border border-[#E8E2D9] bg-[#F1EDE6] p-5 sm:p-7">
              <p className="font-inter text-[9px] uppercase tracking-[0.25em] text-[#B49A78]">
                Votre sélection
              </p>

              <h2 className="mt-3 font-playfair text-3xl tracking-tight text-[#292722]">
                Résumé
              </h2>

              <div className="my-6 h-px bg-[#DCD4C8]" />

              {/* PRODUCTS */}

              <div className="space-y-5">
                {items.map((item) => {
                  if (typeof item.product === "string") {
                    return null;
                  }

                  const product = item.product;

                  return (
                    <div key={item._id ?? product._id} className="flex gap-4">
                      <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-[#E8E2D9]">
                        {product.image ? (
  <img
    src={product.image}
    alt={product.name}
    className="h-full w-full object-cover"
  />
) : (
  <div className="flex h-full w-full items-center justify-center text-xs text-[#999187]">
    Image indisponible
  </div>
)}

                        <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center bg-[#292722] px-1 font-inter text-[7px] text-white">
                          {item.quantity}
                        </span>
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col justify-center">
                        <p className="font-playfair text-sm text-[#292722]">
                          {product.name}
                        </p>

                        <p className="mt-1 font-inter text-[9px] uppercase tracking-[0.12em] text-[#777168]">
                          {product.price.toLocaleString("fr-FR")} DA
                        </p>
                      </div>

                      <p className="self-center whitespace-nowrap font-inter text-[10px] text-[#292722]">
                        {(product.price * item.quantity).toLocaleString(
                          "fr-FR",
                        )}{" "}
                        DA
                      </p>
                    </div>
                  );
                })}
              </div>

              <div className="my-6 h-px bg-[#DCD4C8]" />

              {/* ITEMS */}

              <div className="flex items-center justify-between">
                <span className="font-inter text-[10px] text-[#777168]">
                  Articles
                </span>

                <span className="font-inter text-[10px] text-[#292722]">
                  {totalItems}
                </span>
              </div>

              {/* SUBTOTAL */}

              <div className="mt-4 flex items-center justify-between">
                <span className="font-inter text-[10px] text-[#777168]">
                  Sous-total
                </span>

                <span className="font-inter text-xs text-[#292722]">
                  {totalPrice.toLocaleString("fr-FR")} DA
                </span>
              </div>

              {/* SHIPPING */}

              <div className="mt-4 flex items-center justify-between">
                <span className="font-inter text-[10px] text-[#777168]">
                  Livraison
                </span>

                <span className="font-inter text-[10px] text-[#292722]">
                  À confirmer
                </span>
              </div>

              <div className="my-6 h-px bg-[#DCD4C8]" />

              {/* TOTAL */}

              <div className="flex items-end justify-between">
                <span className="font-inter text-[9px] uppercase tracking-[0.2em] text-[#777168]">
                  Total
                </span>

                <span className="font-playfair text-2xl text-[#292722]">
                  {totalPrice.toLocaleString("fr-FR")} DA
                </span>
              </div>

              {/* DESKTOP BUTTON */}

              <button
                type="submit"
                disabled={loading || cartLoading}
                className="group mt-7 hidden min-h-13 w-full items-center justify-center gap-3 border border-[#292722] bg-[#292722] px-5 font-inter text-[9px] uppercase tracking-[0.2em] text-white transition-all duration-300 hover:border-[#B49A78] hover:bg-[#B49A78] disabled:cursor-not-allowed disabled:opacity-50 lg:flex"
              >
                {loading ? (
                  <>
                    <Loader2
                      className="h-3.5 w-3.5 animate-spin"
                      strokeWidth={1.2}
                    />
                    Création...
                  </>
                ) : (
                  <>
                    Confirmer la commande
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                      strokeWidth={1.2}
                    />
                  </>
                )}
              </button>

              <p className="mt-4 text-center font-inter text-[8px] leading-4 text-[#777168]">
                Paiement à la livraison · Commande sécurisée
              </p>
            </div>

            {/* INFO */}

            <div className="mt-6 border-t border-[#E8E2D9] pt-5">
              <div className="flex items-center justify-between">
                <span className="font-inter text-[9px] uppercase tracking-[0.15em] text-[#999187]">
                  Livraison
                </span>

                <span className="font-inter text-[9px] text-[#292722]">
                  Disponible
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between">
                <span className="font-inter text-[9px] uppercase tracking-[0.15em] text-[#999187]">
                  Paiement
                </span>

                <span className="font-inter text-[9px] text-[#292722]">
                  À la livraison
                </span>
              </div>
            </div>
          </aside>
        </form>
      </div>
      <footer className="border-t border-[#E8E2D9] py-5 text-center">
        <p className="font-inter text-[9px] text-[#999187]">
          © ALLURE — Tous droits réservés
        </p>
      </footer>
    </main>
  );
}
