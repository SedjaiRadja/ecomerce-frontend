"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import EcommerceProductCard from "@/components/shadcn-space/card/card-17";
import type { Product } from "@/components/shadcn-space/card/card-17";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

type ApiProduct = Omit<Product, "images"> & {
  images?: string[];
  image?: string;
};

export default function NewArrivals() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(`${API_URL}/api/products`);

        if (!response.ok) {
          throw new Error("Impossible de récupérer les produits");
        }

        const data: { products?: ApiProduct[] } | ApiProduct[] =
          await response.json();
        const fetchedProducts = Array.isArray(data)
          ? data
          : data.products ?? [];

        setProducts(
          fetchedProducts.map(({ images, image, ...product }) => ({
            ...product,
            images: images?.length ? images : image ? [image] : [],
          })),
        );
      } catch (error) {
        console.error("Products fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <section className="w-full bg-[#F8F6F2] px-5 py-16 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex items-end justify-between sm:mb-12">
          <div>
            <p className="font-inter text-[10px] uppercase tracking-[0.35em] text-[#292722]/55 sm:text-xs">
              Nouvelle sélection
            </p>

            <h2 className="mt-3 font-playfair text-2xl font-light uppercase tracking-[0.12em] text-[#292722] sm:text-3xl lg:text-4xl">
              Nouveautés
            </h2>
          </div>

          <Link
            href="/products"
            className="group hidden items-center gap-2 border-b border-[#E8E2D9] pb-1 font-inter text-[10px] uppercase tracking-[0.2em] text-[#292722] sm:flex"
          >
            Voir toute la collection
            <ArrowUpRight
              className="h-4 w-4 text-[#B49A78] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              strokeWidth={1.2}
            />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 gap-x-3 gap-y-10 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-6">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="aspect-[3/4] animate-pulse bg-[#E8E2D9]"
              />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="flex min-h-[300px] items-center justify-center">
            <p className="font-inter text-[9px] uppercase tracking-[0.2em] text-[#292722]/45">
              Aucun produit disponible
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 items-stretch gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-10 xl:grid-cols-4">
            {products.slice(0, 6).map((product) => (
              <EcommerceProductCard key={product._id} product={product} />
            ))}
          </div>
        )}

        <div className="mt-12 flex justify-center sm:hidden">
          <Link
            href="/products"
            className="flex items-center gap-2 border-b border-[#E8E2D9] pb-1.5 font-inter text-[10px] uppercase tracking-[0.2em] text-[#292722]"
          >
            Voir toute la collection
            <ArrowUpRight
              className="h-4 w-4 text-[#B49A78]"
              strokeWidth={1.2}
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
