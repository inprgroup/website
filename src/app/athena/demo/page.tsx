"use client";

import { FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function AthenaDemoLogin() {
  const router = useRouter();
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push("/athena/dashboard");
  }
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#07111f] px-6 py-12 text-white">
      <div className="w-full max-w-md rounded-[2rem] border border-white/10 bg-white/[0.05] p-8 shadow-2xl shadow-black/40 backdrop-blur-xl">
        <a href="/" className="flex justify-center" aria-label="Torna al sito IN.PR. GROUP">
          <img src="/brand/inpr-group-logo.png" alt="IN.PR. GROUP" className="h-14 w-auto" />
        </a>
        <div className="mt-9 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-[#d8b56a]">ATHENA Demo</p>
          <h1 className="mt-3 text-3xl font-bold">Accedi alla piattaforma</h1>
          <p className="mt-3 text-sm leading-6 text-slate-400">Questa è una demo pubblica. Puoi utilizzare qualsiasi email e password.</p>
        </div>
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <label className="block"><span className="text-sm font-medium text-slate-300">Email</span><input type="email" required placeholder="demo@azienda.it" className="mt-2 w-full rounded-2xl border border-white/10 bg-[#0b1728] px-4 py-3.5 text-white outline-none transition placeholder:text-slate-600 focus:border-[#d8b56a]/70" /></label>
          <label className="block"><span className="text-sm font-medium text-slate-300">Password</span><input type="password" required placeholder="••••••••" className="mt-2 w-full rounded-2xl border border-white/10 bg-[#0b1728] px-4 py-3.5 text-white outline-none transition placeholder:text-slate-600 focus:border-[#d8b56a]/70" /></label>
          <button type="submit" className="w-full rounded-2xl bg-[#d8b56a] px-5 py-3.5 font-bold text-[#07111f] transition hover:-translate-y-0.5 hover:bg-[#e4c47e]">Accedi alla demo</button>
        </form>
      </div>
    </main>
  );
}
