export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-50">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-6 py-10">
        <header className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/10 ring-1 ring-sky-500/40">
              <span className="text-lg font-semibold text-sky-400">S</span>
            </div>
            <div className="leading-tight">
              <p className="text-sm font-semibold tracking-tight text-slate-50">
                StudyShare
              </p>
              <p className="text-xs text-slate-400">
                Sdílej materiály. Studuj chytřeji.
              </p>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-sm text-slate-300 sm:flex">
            <a href="#about" className="hover:text-sky-400 transition-colors">
              Jak to funguje
            </a>
            <a href="#features" className="hover:text-sky-400 transition-colors">
              Pro studenty
            </a>
            <a href="#share" className="hover:text-sky-400 transition-colors">
              Sdílení
            </a>
          </nav>
        </header>

        <section className="mt-16 flex flex-1 flex-col gap-12 md:mt-20 md:flex-row md:items-center">
          <div className="md:w-1/2">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-slate-900/60 px-3 py-1 text-xs text-sky-200 shadow-sm shadow-sky-500/20">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Platforma pro sdílení studijních materiálů
            </div>
            <h1 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl md:text-5xl">
              Všechny tvoje poznámky
              <span className="block text-sky-400">na jednom místě.</span>
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              StudyShare je místo, kde studenti mezi sebou sdílí poznámky, prezentace a další
              materiály do školy. Najdi si podklady ke zkoušce během pár vteřin a pomoz ostatním
              tím, že nahraješ svoje.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                className="rounded-full bg-sky-500 px-6 py-2.5 text-sm font-medium text-slate-950 shadow-sm shadow-sky-500/40 transition hover:bg-sky-400"
              >
                Začni procházet materiály
              </button>
              <button
                className="rounded-full border border-slate-600/70 px-6 py-2.5 text-sm font-medium text-slate-100/90 backdrop-blur-sm transition hover:border-sky-500/60 hover:text-sky-200"
              >
                Chci nahrát svoje poznámky
              </button>
            </div>

            <p className="mt-4 text-xs text-slate-400">
              Žádné reklamy, jen materiály od studentů pro studenty.
            </p>
          </div>

          <div className="md:w-1/2">
            <div className="relative rounded-3xl border border-slate-700/70 bg-slate-900/70 p-4 shadow-[0_0_60px_-30px_rgba(56,189,248,0.8)]">
              <div className="flex items-center justify-between border-b border-slate-700/80 pb-3 text-xs text-slate-300">
                <span className="font-medium">Matematika 1 – Zkouška</span>
                <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-300">
                  32 materiálů
                </span>
              </div>

              <div className="mt-3 space-y-2 text-xs text-slate-200">
                <div className="flex items-center justify-between rounded-xl bg-slate-800/80 px-3 py-2">
                  <div>
                    <p className="font-medium">Shrnutí teorie</p>
                    <p className="text-[10px] text-slate-400">PDF • 14 stránek • od Anny</p>
                  </div>
                  <span className="rounded-full bg-sky-500/15 px-2 py-0.5 text-[10px] text-sky-300">
                    Oblíbené
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-xl bg-slate-800/60 px-3 py-2">
                  <div>
                    <p className="font-medium">Příklady z cvičení</p>
                    <p className="text-[10px] text-slate-400">DOCX • 23 příkladů • od Jakuba</p>
                  </div>
                  <span className="text-[10px] text-slate-400">✓ staženo</span>
                </div>

                <div className="flex items-center justify-between rounded-xl bg-slate-800/40 px-3 py-2">
                  <div>
                    <p className="font-medium">Tahák na limitu a derivace</p>
                    <p className="text-[10px] text-slate-400">PNG • 1 stránka • od Terezy</p>
                  </div>
                  <button className="rounded-full border border-slate-600/80 px-2.5 py-1 text-[10px] text-slate-200 hover:border-sky-500/60 hover:text-sky-200">
                    Zobrazit
                  </button>
                </div>
              </div>

              <div className="mt-4 rounded-2xl border border-dashed border-slate-700/80 bg-slate-900/60 px-3 py-3 text-xs text-slate-300">
                <p className="font-medium">Tvůj materiál tady může být taky</p>
                <p className="mt-1 text-[11px] text-slate-400">
                  Připrav si PDF, fotku nebo dokument a během pár vteřin ho nasdílíš celé skupině.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="features"
          className="mt-12 grid gap-4 border-t border-slate-800/80 pt-8 text-xs text-slate-300 sm:grid-cols-3 sm:text-sm"
        >
          <div>
            <p className="font-semibold text-slate-100">Pro všechny předměty</p>
            <p className="mt-1 text-slate-400">
              Organizuj materiály podle školy, oboru i konkrétního předmětu.
            </p>
          </div>
          <div>
            <p className="font-semibold text-slate-100">Rychlé sdílení</p>
            <p className="mt-1 text-slate-400">
              Pošli odkaz spolužákům a studujte ze stejných podkladů.
            </p>
          </div>
          <div>
            <p className="font-semibold text-slate-100">Podpora komunity</p>
            <p className="mt-1 text-slate-400">
              Každý nahraný materiál pomáhá dalším studentům zvládnout zkoušky.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
