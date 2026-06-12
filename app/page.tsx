import Image from "next/image";
import Link from "next/link";
import PlaceCard from "@/components/PlaceCard";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { getCategories, places } from "@/lib/places";

export default function Home() {
  const featuredPlace = places[0];
  const categories = getCategories();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased">
      <SiteHeader />

      <main>
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white">
          <div className="absolute inset-x-0 top-0 h-56 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.35),_transparent_60%)]" />
          <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
            <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div className="max-w-2xl">
                <a
                  href="#places"
                  className="mb-4 inline-flex rounded-full bg-cyan-500/15 px-4 py-1 text-sm font-semibold uppercase tracking-[0.24em] text-cyan-200 hover:bg-cyan-500/25 transition cursor-pointer"
                >
                  Showcase gallery
                </a>
                <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                  Sri Lanka’s most beautiful places, in one place.
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-8 text-slate-200">
                  Browse photos and short stories of temples, beaches, highlands, and wildlife parks across the island — a simple visual guide to what makes Sri Lanka special.
                </p>
                <div className="mt-10 flex flex-wrap gap-4">
                  <a
                    href="#places"
                    className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-8 py-3 text-base font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-400"
                  >
                    Browse all places
                  </a>
                  <a
                    href="#categories"
                    className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-8 py-3 text-base font-semibold text-white transition hover:border-white hover:bg-white/20"
                  >
                    View by category
                  </a>
                </div>
                <dl className="mt-12 flex flex-wrap gap-8 text-sm">
                  <div>
                    <dt className="text-slate-400">Destinations</dt>
                    <dd className="mt-1 text-2xl font-semibold text-white">{places.length}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-400">Categories</dt>
                    <dd className="mt-1 text-2xl font-semibold text-white">{categories.length}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-400">Island</dt>
                    <dd className="mt-1 text-2xl font-semibold text-white">Sri Lanka</dd>
                  </div>
                </dl>
              </div>

              <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={featuredPlace.image}
                    alt={featuredPlace.imageAlt}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 45vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-sm uppercase tracking-[0.22em] text-cyan-300">Spotlight</p>
                    <h2 className="mt-2 text-2xl font-semibold text-white">{featuredPlace.name}</h2>
                    <p className="mt-2 text-sm text-slate-300">{featuredPlace.brief}</p>
                    <Link
                      href={`/places/${featuredPlace.slug}`}
                      className="mt-4 inline-flex items-center rounded-full bg-cyan-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-cyan-400"
                    >
                      Read more
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="categories" className="border-b border-slate-200 bg-white px-6 py-16 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-500">Browse by theme</p>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
              Explore what interests you
            </h2>
            <div className="mt-8 flex flex-wrap gap-3">
              {categories.map((category) => {
                const count = places.filter((p) => p.category === category).length;
                return (
                  <a
                    key={category}
                    href={`#cat-${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                    className="rounded-full border border-slate-200 bg-slate-50 px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:border-cyan-300 hover:bg-cyan-50 hover:text-cyan-800"
                  >
                    {category}
                    <span className="ml-2 text-slate-400">({count})</span>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <section id="places" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-500">All destinations</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Places to discover
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-600">
              Tap any card to see photos, highlights, and a short overview of each location.
            </p>
          </div>

          {categories.map((category) => {
            const categoryPlaces = places.filter((p) => p.category === category);
            const anchor = `cat-${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

            return (
              <div key={category} id={anchor} className="mt-16 scroll-mt-24">
                <div className="mb-8 flex items-end justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">{category}</h3>
                    <p className="mt-1 text-sm text-slate-500">
                      {categoryPlaces.length} {categoryPlaces.length === 1 ? "place" : "places"}
                    </p>
                  </div>
                </div>
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                  {categoryPlaces.map((place) => (
                    <PlaceCard key={place.slug} place={place} />
                  ))}
                </div>
              </div>
            );
          })}
        </section>

        <section id="about" className="border-y border-slate-200 bg-slate-100 px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-500">About this site</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              A showcase, not a booking service
            </h2>
            <p className="mt-6 text-base leading-8 text-slate-600">
              Sri Lanka Attraction Places is a visual portfolio of the island’s landmarks — from Sigiriya and Anuradhapura to Hikkaduwa and Horton Plains. Each page shares photos, a brief introduction, and key facts to help you learn about these destinations. There is no booking, login, or travel support here — just inspiration.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200/50">
                <p className="text-2xl font-semibold text-cyan-600">{places.length}</p>
                <p className="mt-2 text-sm text-slate-600">Featured destinations with photos</p>
              </div>
              <div className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200/50">
                <p className="text-2xl font-semibold text-cyan-600">{categories.length}</p>
                <p className="mt-2 text-sm text-slate-600">Themes from beaches to temples</p>
              </div>
              <div className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200/50">
                <p className="text-2xl font-semibold text-cyan-600">Free</p>
                <p className="mt-2 text-sm text-slate-600">Open showcase for everyone to browse</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
