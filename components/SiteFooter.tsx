export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white px-6 py-10 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold text-slate-900">Sri Lanka Attraction Places</p>
          <p className="mt-1 text-sm text-slate-500">
            A showcase website celebrating the island’s heritage, nature, and coastlines.
          </p>
        </div>
        <p className="text-sm text-slate-400">
          © {new Date().getFullYear()} R.P.D.N. Rajapakshe. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
