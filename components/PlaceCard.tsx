import Image from "next/image";
import Link from "next/link";
import type { Place } from "@/lib/places";

type PlaceCardProps = {
  place: Place;
};

export default function PlaceCard({ place }: PlaceCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/70 bg-white shadow-sm shadow-slate-200/50 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-200/60">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={place.image}
          alt={place.imageAlt}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-700 backdrop-blur-sm">
          {place.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold text-slate-900">{place.name}</h3>
        <p className="mt-1 text-sm text-slate-500">{place.location}</p>
        <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{place.brief}</p>
        <Link
          href={`/places/${place.slug}`}
          className="mt-6 inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-400"
        >
          Read more
        </Link>
      </div>
    </article>
  );
}
