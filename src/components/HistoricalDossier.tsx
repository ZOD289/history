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
              Civil Engineering & Vocal Production Notes
            </p>
            <h2
              id="historical-notes-heading"
              className="font-serif text-2xl md:text-3xl font-medium text-slate-900 text-balance"
            >
              Hoover Dam: Cooling 2.5 Million Cubic Metres in Black Canyon
            </h2>
          </div>

          <p className="text-[15px] leading-relaxed text-slate-700 max-w-2xl first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-0.5 first-letter:text-slate-900">
            Before a single bucket of concrete was lowered into Black Canyon, engineers had to divert the Colorado River through four fifteen-metre-wide tunnels blasted into solid volcanic rock. Once the riverbed dried, Six Companies Inc. faced an unprecedented thermodynamic obstacle: curing cement releases heat, and pouring Hoover Dam’s 221-metre arch-gravity wall as a single block would have kept the core hot for an estimated 125 years, causing destructive cracking as it shrank. By casting the dam in interlocking columnar blocks laced with more than nine hundred kilometres of chilled-water tubing, builders extracted the hydration heat in under two years and completed the project in 1936—two full years ahead of schedule.
          </p>

          <div className="py-5 border-y border-slate-200">
            <blockquote className="font-serif italic text-xl md:text-2xl text-slate-900 leading-snug max-w-2xl">
              “It was finished in nineteen thirty-six, two years early.”
            </blockquote>
            <p className="text-xs text-slate-500 mt-2">
              Director’s note — Let the rapid string of numbers (221 m, 200 m, 14 m, 2.5 million m³, 180 km, 2,080 MW) build momentum before landing crisply on “two years early”.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-1.5">
                Vocal Pacing & Contrast
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                Open with clear intrigue on “one hundred and twenty-five years to cool”. Keep dimensional beats (“two hundred metres thick at the base, and fourteen at the top”) taut so the contrast between base and crest feels immediate.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-1.5">
                Why Block Pours + Grouting Worked
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                As each cooled concrete column contracted slightly, tiny vertical gaps opened between blocks. Engineers pumped pressurized cement grout into those keyed joints, locking all blocks into one monolithic arch-gravity wall.
              </p>
            </div>
          </div>
        </div>

        {/* 30% Accession Specification Ledger */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-lg p-6 h-fit">
          <h3 className="font-serif text-lg font-semibold text-slate-900 pb-3 border-b border-slate-200">
            Engineering Dossier
          </h3>
          <dl className="divide-y divide-slate-200 text-sm">
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-500">Structure</dt>
              <dd className="font-medium text-slate-900 text-right">Hoover Dam, Black Canyon</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-500">Height / Base / Crest</dt>
              <dd className="font-mono text-slate-900 tabular-nums text-right">221 m · 200 m → 14 m</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-500">Concrete Volume</dt>
              <dd className="font-mono text-slate-900 tabular-nums text-right">~2.5 million m³</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-500">Cooling Pipe Network</dt>
              <dd className="font-mono text-slate-900 tabular-nums text-right">900+ km ice-water tubes</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-500">Diversion Tunnels</dt>
              <dd className="font-mono text-slate-900 tabular-nums text-right">4 tunnels × 15 m wide</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-500">Lake Mead Reach</dt>
              <dd className="font-mono text-slate-900 tabular-nums text-right">180 km upstream</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-500">Generating Capacity</dt>
              <dd className="font-mono text-slate-900 tabular-nums text-right">17 units · 2,080 MW (1936)</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
