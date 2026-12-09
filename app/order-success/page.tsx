import Link from "next/link";
import Image from "next/image";
import { Check } from "lucide-react";

export default function OrderSuccessPage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#F8F6F2] px-6 text-[#292722]">
      {/* Logo */}
      <header className="flex h-24 items-center justify-center pt-5">
        <Link href="/" aria-label="Allure - Accueil">
          <Image
            src="/logo.png"
            alt="Allure"
            width={140}
            height={50}
            priority
            className="h-auto w-[85px] object-contain"
          />
        </Link>
      </header>

      {/* Success Content */}
      <section className="flex flex-1 flex-col items-center justify-center pb-16 text-center">
        {/* Success Icon */}
        <div className="mb-9 flex h-20 w-20 items-center justify-center rounded-full border border-[#B49A78]/50">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#B49A78]/10">
            <Check className="h-7 w-7 text-[#B49A78]" strokeWidth={1.5} />
          </div>
        </div>

        {/* Heading */}
        <p className="mb-4 font-inter text-[11px] uppercase tracking-[0.3em] text-[#B49A78]">
          Commande confirmée
        </p>

        <h1 className="max-w-2xl font-playfair text-4xl font-medium leading-tight tracking-tight sm:text-5xl md:text-6xl">
          Merci pour votre commande !
        </h1>

        <span className="my-7 h-px w-16 bg-[#B49A78]" />

        <p className="max-w-md font-inter text-sm leading-7 text-[#777168] sm:text-base">
          Votre commande a été enregistrée avec succès. Nous vous remercions
          pour votre confiance et sommes ravis de vous compter parmi nos
          clients.
        </p>

        {/* Next Step */}
        <div className="mt-10 max-w-md border-y border-[#E8E2D9] px-5 py-5">
          <p className="font-playfair text-lg text-[#292722]">
            Et maintenant ?
          </p>
          <p className="mt-2 font-inter text-xs leading-6 text-[#777168] sm:text-sm">
            Notre équipe vous contactera prochainement pour confirmer les
            détails de votre commande.
          </p>
        </div>

        {/* CTA */}
        <Link
          href="/products"
          className="group relative mt-10 inline-flex items-center justify-center overflow-hidden rounded-full border border-[#292722]/70 px-8 py-4 font-inter text-xs tracking-[0.08em] text-[#292722] transition-colors duration-300 hover:border-[#B49A78] hover:bg-[#B49A78] hover:text-white"
        >
          Continuer mes achats
        </Link>

        <Link
          href="/"
          className="mt-5 font-inter text-xs text-[#777168] transition-colors hover:text-[#B49A78]"
        >
          Retour à l&apos;accueil
        </Link>
      </section>

      {/* Footer */}
      <footer className="flex min-h-14 items-center justify-center border-t border-[#E8E2D9]">
        <p className="font-inter text-[10px] tracking-[0.12em] text-[#999187]">
          © {new Date().getFullYear()} ALLURE. Tous droits réservés.
        </p>
      </footer>
    </main>
  );
}
