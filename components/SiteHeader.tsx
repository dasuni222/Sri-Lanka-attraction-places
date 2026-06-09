import Link from "next/link";

type SiteHeaderProps = {
  subtitle?: string;
  backHref?: string;
  backLabel?: string;
};

export default function SiteHeader({
  subtitle = "A visual showcase of Sri Lanka’s iconic destinations.",
  backHref,
  backLabel,
}: SiteHeaderProps) {
  return (
    <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
        <Link href="/" className="group">
          <p className="text-lg font-semibold text-slate-900 transition group-hover:text-cyan-700">
            Sri Lanka Attraction Places
          </p>
          <p className="text-sm text-slate-500">{subtitle}</p>
        </Link>
        <nav className="flex items-center gap-6 text-sm text-slate-600">
          {backHref ? (
            <Link
              href={backHref}
              className="rounded-full border border-slate-300 px-4 py-2 font-semibold text-slate-700 transition hover:border-slate-500 hover:text-slate-900"
            >
              {backLabel ?? "← Back"}
            </Link>
          ) : (
            <>
              <Link href="/#places" className="transition hover:text-slate-900">
                Places
              </Link>
              <Link href="/#categories" className="transition hover:text-slate-900">
                Categories
              </Link>
              <Link href="/#about" className="transition hover:text-slate-900">
                About
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
