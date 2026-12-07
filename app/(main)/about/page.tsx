import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F8F6F2] text-[#292722]">
      {/* HERO */}
      <section className="relative border-b border-[#E8E2D9] px-5 pb-14 pt-20 sm:px-10 sm:pb-20 sm:pt-28 lg:px-16 lg:pt-32">
        <div className="absolute right-[8%] top-16 hidden h-32 w-32 rounded-full border border-[#B49A78]/30 lg:block" />
        <div className="absolute right-[11%] top-[4.7rem] hidden h-20 w-20 rounded-full border border-[#B49A78]/20 lg:block" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-12 flex items-center gap-3">
            <span className="h-px w-8 bg-[#B49A78]" />
            <span className="font-inter text-[10px] uppercase tracking-[0.35em] text-[#777168]">
              The Allure Story
            </span>
          </div>

          <div className="grid items-end gap-8 lg:grid-cols-[1.4fr_0.6fr]">
            <div>
              <h1 className="font-playfair text-[clamp(3.5rem,9vw,8rem)] leading-[0.92] tracking-[-0.055em]">
                Beyond
                <br />
                <span className="italic text-[#B49A78]">the ordinary.</span>
              </h1>

              <div className="mt-9 flex items-start gap-4 sm:ml-[30%] sm:mt-12">
                <ArrowDownRight
                  size={25}
                  strokeWidth={1}
                  className="mt-1 shrink-0 text-[#B49A78]"
                />
                <p className="max-w-sm font-inter text-sm leading-7 text-[#777168]">
                  Discover the vision behind Allure, where timeless elegance
                  meets the beauty of everyday simplicity.
                </p>
              </div>
            </div>

            <div className="hidden pb-2 lg:block">
              <p className="border-l border-[#B49A78] pl-5 font-playfair text-2xl italic leading-relaxed text-[#777168]">
                Elegance is found
                <br />
                in every detail.
              </p>
              <p className="mt-6 pl-5 font-inter text-[9px] uppercase tracking-[0.3em] text-[#999187]">
                A vision. A feeling. Allure.
              </p>
            </div>
          </div>

          <div className="mt-16 flex items-center justify-between border-t border-[#E8E2D9] pt-5 font-inter text-[9px] uppercase tracking-[0.25em] text-[#999187] sm:mt-20">
            <span>01 — Our story</span>
            <span>Est. Allure</span>
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="px-5 py-16 sm:px-10 sm:py-24 lg:px-16">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-24">
          {/* CONTENT */}
          <div>
            <span className="font-inter text-[9px] uppercase tracking-[0.3em] text-[#B49A78]">
              À propos d&apos;Allure
            </span>

            <h2 className="mt-5 font-playfair text-4xl leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              L&apos;élégance
              <br />
              <span className="italic text-[#B49A78]">dans chaque détail.</span>
            </h2>

            <div className="mt-8 max-w-xl space-y-6 font-inter text-sm leading-7 text-[#777168] lg:text-[15px] lg:leading-8">
              <p>
                Allure est née d&apos;une vision simple : proposer une mode
                élégante, contemporaine et facile à porter au quotidien.
              </p>

              <p>
                Chaque pièce est sélectionnée avec attention pour son style, sa
                qualité et sa capacité à traverser les tendances. Nous croyons
                que le véritable style se trouve dans la simplicité, les détails
                et la confiance que l&apos;on ressent lorsque l&apos;on porte
                une pièce qui nous ressemble.
              </p>

              <p>
                Plus qu&apos;une collection, Allure représente un univers pensé
                autour d&apos;une esthétique intemporelle et raffinée.
              </p>
            </div>

            {/* VALUES */}
            <div className="mt-12 border-t border-[#E8E2D9] pt-7">
              <div className="grid grid-cols-1 gap-7 sm:grid-cols-3 sm:gap-5">
                <div>
                  <span className="font-inter text-[9px] tracking-[0.2em] text-[#B49A78]">
                    01
                  </span>
                  <h3 className="mt-3 font-playfair text-xl">Qualité</h3>
                  <p className="mt-2 font-inter text-xs leading-6 text-[#777168]">
                    Des pièces choisies avec soin.
                  </p>
                </div>

                <div>
                  <span className="font-inter text-[9px] tracking-[0.2em] text-[#B49A78]">
                    02
                  </span>
                  <h3 className="mt-3 font-playfair text-xl">Simplicité</h3>
                  <p className="mt-2 font-inter text-xs leading-6 text-[#777168]">
                    Une esthétique moderne et épurée.
                  </p>
                </div>

                <div>
                  <span className="font-inter text-[9px] tracking-[0.2em] text-[#B49A78]">
                    03
                  </span>
                  <h3 className="mt-3 font-playfair text-xl">Intemporalité</h3>
                  <p className="mt-2 font-inter text-xs leading-6 text-[#777168]">
                    Un style pensé pour durer.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* IMAGES */}
          <div className="relative grid grid-cols-2 items-start gap-3 sm:gap-4">
            <div className="overflow-hidden">
              <img
                src="/images/about-1.jpg"
                alt="Collection Allure"
                className="aspect-[3/4] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <p className="mt-3 font-inter text-[9px] uppercase tracking-[0.2em] text-[#999187]">
                The art of simplicity
              </p>
            </div>

            <div className="mt-12 overflow-hidden sm:mt-20">
              <img
                src="/images/about-2.jpg"
                alt="Univers Allure"
                className="aspect-[3/4] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <p className="mt-3 font-inter text-[9px] uppercase tracking-[0.2em] text-[#999187]">
                Timeless elegance
              </p>
            </div>

            <div className="absolute -bottom-7 right-0 hidden h-20 w-20 rounded-full border border-[#B49A78]/30 sm:block" />
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="border-y border-[#E8E2D9] bg-[#F1EDE6] px-5 py-20 sm:px-10 sm:py-24 lg:px-16">
        <div className="mx-auto max-w-7xl text-center">
          <div className="mb-7 flex items-center justify-center gap-3">
            <span className="h-px w-7 bg-[#B49A78]" />
            <span className="font-inter text-[9px] uppercase tracking-[0.3em] text-[#B49A78]">
              Notre philosophie
            </span>
            <span className="h-px w-7 bg-[#B49A78]" />
          </div>

          <h2 className="mx-auto max-w-3xl font-playfair text-3xl leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Des pièces qui restent,
            <br />
            <span className="italic text-[#B49A78]">
              au-delà des tendances.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl font-inter text-xs leading-7 text-[#777168] sm:text-sm sm:leading-8">
            Allure privilégie une esthétique intemporelle, des silhouettes
            élégantes et des pièces faciles à intégrer à votre quotidien.
          </p>

          <div className="mx-auto mt-10 h-px w-12 bg-[#B49A78]" />
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-16 sm:px-10 sm:py-20 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 border-b border-[#E8E2D9] pb-12 sm:flex-row sm:items-center">
          <div>
            <span className="font-inter text-[9px] uppercase tracking-[0.3em] text-[#B49A78]">
              Découvrez Allure
            </span>

            <h2 className="mt-4 font-playfair text-3xl tracking-tight sm:text-4xl">
              Votre prochaine pièce
              <br />
              <span className="italic text-[#B49A78]">vous attend.</span>
            </h2>
          </div>

          <Link
            href="/products"
            className="group flex items-center gap-3 border border-[#B49A78] px-6 py-4 font-inter text-[10px] uppercase tracking-[0.2em] transition-colors duration-300 hover:bg-[#B49A78] hover:text-white"
          >
            Voir la collection
            <ArrowUpRight
              size={15}
              strokeWidth={1.3}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </section>

      {/* SIGNATURE */}
      <footer className="px-5 pb-16 pt-8 text-center sm:pb-20">
        <p className="font-inter text-[9px] uppercase tracking-[0.35em] text-[#999187]">
          The essence of Allure
        </p>

        <p className="mt-5 font-playfair text-4xl tracking-tight sm:text-6xl">
          Simply <span className="italic text-[#B49A78]">timeless.</span>
        </p>

        <div className="mx-auto mt-7 h-px w-12 bg-[#B49A78]" />

        <p className="mt-5 font-inter text-[9px] uppercase tracking-[0.25em] text-[#999187]">
          Made for the way you feel.
        </p>
      </footer>
    </main>
  );
}
