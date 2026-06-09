import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PlaceCard from "@/components/PlaceCard";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { getAllPlaceSlugs, getPlaceBySlug, getRelatedPlaces } from "@/lib/places";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllPlaceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const place = getPlaceBySlug(slug);

  if (!place) {
    return { title: "Place not found" };
  }

  return {
    title: `${place.name} - Sri Lanka Attraction Places`,
    description: place.brief,
  };
}

export default async function PlaceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const place = getPlaceBySlug(slug);

  if (!place) {
    notFound();
  }

  const relatedPlaces = getRelatedPlaces(slug);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased">
      <SiteHeader
        subtitle={place.category}
        backHref="/#places"
        backLabel="← All places"
      />

      <main>
        <section className="relative h-[45vh] min-h-[320px] overflow-hidden">
          <Image
            src={place.image}
            alt={place.imageAlt}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 mx-auto max-w-7xl px-6 pb-10 lg:px-8">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">
              {place.category}
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              {place.name}
            </h1>
            <p className="mt-3 max-w-2xl text-lg text-slate-200">{place.brief}</p>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_300px]">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">Overview</h2>
              <p className="mt-6 text-base leading-8 text-slate-600">{place.description}</p>

              <h3 className="mt-10 text-xl font-semibold text-slate-900">Highlights</h3>
              <ul className="mt-4 space-y-3">
                {place.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-base leading-7 text-slate-600"
                  >
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-cyan-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <aside className="h-fit rounded-3xl border border-slate-200/70 bg-white p-8 shadow-sm shadow-slate-200/50">
              <h3 className="text-lg font-semibold text-slate-900">At a glance</h3>
              <dl className="mt-6 space-y-5">
                <div>
                  <dt className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                    Location
                  </dt>
                  <dd className="mt-1 text-base text-slate-700">{place.location}</dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                    Best season
                  </dt>
                  <dd className="mt-1 text-base text-slate-700">{place.bestTime}</dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                    Category
                  </dt>
                  <dd className="mt-1 text-base text-slate-700">{place.category}</dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        <section className="border-t border-slate-200 bg-white px-6 py-16 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-2xl font-semibold text-slate-900">Photo gallery</h2>
            <p className="mt-2 text-slate-600">More views of {place.name}.</p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {place.gallery.map((photo) => (
                <div
                  key={photo.src}
                  className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-sm shadow-slate-200/50"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {relatedPlaces.length > 0 && (
          <section className="border-t border-slate-200 px-6 py-16 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <h2 className="text-2xl font-semibold text-slate-900">More places to explore</h2>
              <p className="mt-2 text-slate-600">Continue browsing the showcase.</p>
              <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {relatedPlaces.map((related) => (
                  <PlaceCard key={related.slug} place={related} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
