"use client";

import { useState } from "react";

const roles = [
  { key: "customer", label: "Customer" },
  { key: "accountant", label: "Accountant" },
  { key: "manager", label: "Manager" },
  { key: "admin", label: "Admin" },
];

export default function LoginPage() {
  const [role, setRole] = useState("customer");

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased">
      <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8">
        <div className="flex flex-col gap-6 rounded-[2rem] border border-slate-200/80 bg-white/95 p-8 shadow-xl shadow-slate-200/60 sm:p-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <a
                href="/"
                className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-100"
              >
                ← Back to home
              </a>
              <p className="mt-5 text-sm font-semibold uppercase tracking-[0.24em] text-cyan-500">Login portal</p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
                Access your Cylon Attraction Places account.
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">
                Choose your role and sign in to manage orders, finances, customers, or the full supplier workflow.
              </p>
            </div>
            <div className="rounded-3xl bg-slate-100 px-5 py-4 text-sm text-slate-600">
              <p className="font-semibold text-slate-900">Role-based access</p>
              <p className="mt-2">Customer, Accountant, Manager, and Admin users can sign in here.</p>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6 shadow-sm shadow-slate-200/50">
            <div className="mb-6 grid gap-3 sm:grid-cols-4">
              {roles.map((entry) => (
                <button
                  key={entry.key}
                  type="button"
                  onClick={() => setRole(entry.key)}
                  className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                    role === entry.key
                      ? "bg-slate-900 text-white shadow-lg shadow-slate-900/10"
                      : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {entry.label}
                </button>
              ))}
            </div>

            <form
              onSubmit={(event) => event.preventDefault()}
              className="space-y-6"
            >
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-slate-700">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  className="mt-3 w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100"
                  required
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-semibold text-slate-700">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="Enter your password"
                  className="mt-3 w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-500 focus:ring-4 focus:ring-cyan-100"
                  required
                />
              </div>

              <div className="rounded-3xl bg-slate-100 p-5">
                <p className="text-sm text-slate-500">Selected role</p>
                <p className="mt-2 text-lg font-semibold text-slate-900 capitalize">{role}</p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-full bg-cyan-500 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-400"
                >
                  Sign in as {role}
                </button>
                <p className="text-sm text-slate-500">
                  Need help? Email <a href="mailto:support@cylon-attraction-places.com" className="font-semibold text-slate-900 hover:text-cyan-500">support@cylon-attraction-places.com</a>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
