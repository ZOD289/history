export function HistoricalDossier() {
  return (
    <section
      id="historical-notes"
      aria-labelledby="historical-notes-heading"
      className="pt-8 border-t border-slate-200"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* 70% Editorial Narrative & Vocal Direction */}
        <div className="lg:col-span-8 space-y-6">
          <div>
            <p className="text-xs font-mono tracking-wider uppercase text-slate-500 mb-2">
              Horological & Vocal Production Notes
            </p>
            <h2
              id="historical-notes-heading"
              className="font-serif text-2xl md:text-3xl font-medium text-slate-900 text-balance"
            >
              The Prague Orloj: Six Centuries of Gears and Sky
            </h2>
          </div>

          <p className="text-[15px] leading-relaxed text-slate-700 max-w-2xl first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-0.5 first-letter:text-slate-900">
            Installed on the southern wall of Prague’s Old Town Hall in 1410 by clockmaker Mikuláš of Kadaň in collaboration with astronomer Jan Šindel, the Prague Orloj translates planetary motion into pure forged iron and brass gear ratios. Around 1490 Master Hanuš added the lower calendar wheel, and centuries later the twelve moving apostles were integrated into the twin trapdoor windows above the astrolabe. Even after heavy fire damage during the Prague Uprising in May 1945, master craftsmen restored the surviving clockwork so it struck the hour again in 1948.
          </p>

          <div className="py-5 border-y border-slate-200">
            <blockquote className="font-serif italic text-xl md:text-2xl text-slate-900 leading-snug max-w-2xl">
              “No batteries, no screens, just gears and sky.”
            </blockquote>
            <p className="text-xs text-slate-500 mt-2">
              Director’s note — Hold a crisp pause after “no screens” so the closing contrast between modern electronics and medieval clockwork lands cleanly.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-1.5">
                Vocal Pacing & Date Articulation
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                Keep spoken dates crisp and unhurried: “fourteen ten”, “fourteen ninety”, “nineteen forty five”, and “nineteen forty eight”. Allow a brief lift in energy at Beat 07 when the twin apostle windows open on the hour.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-1.5">
                Reading the Astrolabe Dial
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                Three concentric gear trains share a single central axis: the 24-hour Roman dial, the eccentric zodiac ring showing sidereal position, and the half-silvered lunar sphere turning along its 29.5-day synodic cycle.
              </p>
            </div>
          </div>
        </div>

        {/* 30% Accession Specification Ledger */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-lg p-6 h-fit">
          <h3 className="font-serif text-lg font-semibold text-slate-900 pb-3 border-b border-slate-200">
            Clockwork Dossier
          </h3>
          <dl className="divide-y divide-slate-200 text-sm">
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-500">Monument</dt>
              <dd className="font-medium text-slate-900 text-right">Pražský orloj</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-500">Original Installation</dt>
              <dd className="font-mono text-slate-900 tabular-nums text-right">1410</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-500">Location</dt>
              <dd className="font-medium text-slate-900 text-right">Old Town Hall, Prague</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-500">Calendar Dial Added</dt>
              <dd className="font-mono text-slate-900 tabular-nums text-right">c. 1490</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-500">Hourly Automata</dt>
              <dd className="font-medium text-slate-900 text-right">12 Apostles (twin windows)</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-500">War Damage & Repair</dt>
              <dd className="font-mono text-slate-900 tabular-nums text-right">1945 → 1948</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-500">Distinction</dt>
              <dd className="font-medium text-slate-900 text-right">Oldest working astro clock</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
