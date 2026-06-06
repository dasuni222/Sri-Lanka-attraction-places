export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
          <div>
            <p className="text-lg font-semibold text-slate-900">Sri Lanka Attraction Places</p>
            <p className="text-sm text-slate-500">Explore Sri Lanka’s best destinations with expert travel inspiration.</p>
          </div>
          <nav className="flex items-center gap-6 text-sm text-slate-600">
            <a href="#services" className="transition hover:text-slate-900">Services</a>
            <a href="#about" className="transition hover:text-slate-900">About</a>
            <a href="#contact" className="transition hover:text-slate-900">Contact</a>
            <a href="/login" className="rounded-full border border-slate-300 px-4 py-2 text-slate-700 transition hover:border-slate-500 hover:text-slate-900">
              Login
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white">
          <div className="absolute inset-x-0 top-0 h-56 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.35),_transparent_60%)]" />
          <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
            <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div className="max-w-2xl">
                <p className="mb-4 inline-flex rounded-full bg-cyan-500/15 px-4 py-1 text-sm font-semibold uppercase tracking-[0.24em] text-cyan-200">
                  Sri Lanka travel
                </p>
                <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                  Discover Sri Lanka’s most iconic attractions.
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-8 text-slate-200">
                  Cylon Attraction Places brings together the best of Sri Lanka: ancient temples, pristine beaches, misty highlands, and vibrant culture for travelers seeking an unforgettable island journey.
                </p>
                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <a href="#contact" className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-8 py-3 text-base font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-400">
                    Plan your trip
                  </a>
                  <a href="/login" className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-base font-semibold text-slate-900 transition hover:bg-slate-100">
                    Login
                  </a>
                  <a href="#services" className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-8 py-3 text-base font-semibold text-white transition hover:border-white hover:bg-white/20">
                    Explore places
                  </a>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
                <div className="space-y-6">
                  <div className="rounded-3xl bg-slate-900/95 p-6 shadow-xl shadow-slate-950/40">
                    <p className="text-sm uppercase tracking-[0.22em] text-cyan-300">Featured attraction</p>
                    <h2 className="mt-4 text-2xl font-semibold text-white">Sigiriya & Cultural Triangle</h2>
                    <p className="mt-3 text-slate-300">
                      Climb the ancient rock fortress, explore historic temples, and discover the heart of Sri Lanka's heritage.
                    </p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-3xl bg-slate-950/80 p-5">
                      <p className="text-sm text-slate-400">Beach escapes</p>
                      <p className="mt-2 text-xl font-semibold text-white">Golden coastlines</p>
                    </div>
                    <div className="rounded-3xl bg-slate-950/80 p-5">
                      <p className="text-sm text-slate-400">Wildlife</p>
                      <p className="mt-2 text-xl font-semibold text-white">Safari adventures</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-500">Top attractions</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Discover the best of Sri Lanka.
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-600">
              Cylon Attraction Places highlights top beaches, cultural landmarks, scenic highlands, and wildlife destinations for travelers exploring Sri Lanka.
            </p>
          </div>

          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            <article className="rounded-3xl border border-slate-200/70 bg-white p-8 shadow-sm shadow-slate-200/50">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">1. Beach escapes</p>
              <h3 className="mt-5 text-xl font-semibold text-slate-900">Golden coastlines</h3>
              <p className="mt-4 text-slate-600">
                Relax on the famous beaches of Mirissa, Unawatuna, and Bentota, with calm waters and stunning sunsets.
              </p>
            </article>
            <article className="rounded-3xl border border-slate-200/70 bg-white p-8 shadow-sm shadow-slate-200/50">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">2. Cultural heritage</p>
              <h3 className="mt-5 text-xl font-semibold text-slate-900">Ancient temples</h3>
              <p className="mt-4 text-slate-600">
                Explore UNESCO heritage sites like Sigiriya, Dambulla, and Kandy Temple to experience Sri Lanka’s rich history.
              </p>
            </article>
            <article className="rounded-3xl border border-slate-200/70 bg-white p-8 shadow-sm shadow-slate-200/50">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">3. Wildlife</p>
              <h3 className="mt-5 text-xl font-semibold text-slate-900">Nature safaris</h3>
              <p className="mt-4 text-slate-600">
                Spot elephants, leopards, and exotic birds in Yala, Udawalawe, and Horton Plains national parks.
              </p>
            </article>
          </div>
        </section>

        <section id="about" className="border-y border-slate-200 bg-slate-100 px-6 py-20 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.95fr_0.95fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-500">Discover Sri Lanka</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                Your guide to island attractions, culture, and travel.
              </h2>
              <p className="mt-6 text-base leading-8 text-slate-600">
                Sri Lanka is a compact island packed with golden beaches, ancient temples, lush tea country, and unforgettable wildlife. Cylon Attraction Places brings the best destinations and local travel tips together for visitors exploring this vibrant destination.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200/50">
                <p className="text-sm text-slate-500">Local favorites</p>
                <p className="mt-3 text-lg font-semibold text-slate-900">Must-visit Sri Lanka destinations.</p>
              </div>
              <div className="rounded-3xl bg-white p-6 shadow-sm shadow-slate-200/50">
                <p className="text-sm text-slate-500">Insider tips</p>
                <p className="mt-3 text-lg font-semibold text-slate-900">Travel guidance for every season.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
          <div className="grid gap-10 rounded-[2rem] bg-slate-900 px-8 py-12 text-white shadow-xl shadow-slate-900/20 sm:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">Get in touch</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Start your Sri Lanka journey with Cylon Attraction Places.</h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">
                Learn about top attraction places, plan your itinerary, and get travel inspiration for your Sri Lanka adventure.
              </p>
            </div>
            <div className="rounded-[1.75rem] bg-slate-800/95 p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-300">Contact</p>
              <div className="mt-6 space-y-5 text-base leading-7 text-slate-200">
                <p>📍 Colombo, Sri Lanka</p>
                <p>✉️ travel@cylon-attraction-places.com</p>
                <p>📞 +94 77 123 4567</p>
              </div>
              <a href="mailto:travel@cylon-attraction-places.com" className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-cyan-400">
                Contact travel support
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
