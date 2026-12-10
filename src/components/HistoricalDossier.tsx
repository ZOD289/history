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
              Archaeological & Vocal Production Notes
            </p>
            <h2
              id="historical-notes-heading"
              className="font-serif text-2xl md:text-3xl font-medium text-slate-900 text-balance"
            >
              Stonehenge: Woodworking in Stone Across 1,500 Years
            </h2>
          </div>

          <p className="text-[15px] leading-relaxed text-slate-700 max-w-2xl first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-0.5 first-letter:text-slate-900">
            Begun around 3000 BCE as a circular chalk bank and ditch on Salisbury Plain, Stonehenge evolved across roughly fifteen hundred years of Neolithic and Early Bronze Age labor. Around 2500 BCE, builders erected thirty massive Wiltshire sarsens—each weighing near twenty-five tons—in a thirty-three-metre ring crowned with interlocking lintels shaped using woodworking mortise-and-tenon and tongue-and-groove joints. Alongside them stood smaller spotted bluestones hauled two hundred forty kilometres from the Preseli Hills of Wales without iron tools, aligned to frame both the summer solstice sunrise over the Heel Stone and the winter solstice sunset between the seven-metre central trilithon uprights.
          </p>

          <div className="py-5 border-y border-slate-200">
            <blockquote className="font-serif italic text-xl md:text-2xl text-slate-900 leading-snug max-w-2xl">
              “Five thousand years on, it still tracks the sun.”
            </blockquote>
            <p className="text-xs text-slate-500 mt-2">
              Director’s note — Leave a short breath after “Five thousand years on” so the enduring continuity lands gently before the sign-off.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-1">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-1.5">
                Vocal Pacing & Scale Anchors
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                Keep numerical anchors crisp and unhurried: “five thousand years”, “twenty-five tons”, “thirty-three metres wide”, “two hundred forty kilometres”, and “seven metres high”. Contrast the tactile grit of “ropes, sledges, and muscle” against the serene solstice beats.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-1.5">
                Why the Two Solstices Align
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">
                At Salisbury Plain (51.18° N), the summer solstice sun rises at ~50.6° NE and the winter solstice sun sets directly opposite at ~230.6° SW—allowing one single architectural axis through the circle to frame both seasonal extremes.
              </p>
            </div>
          </div>
        </div>

        {/* 30% Accession Specification Ledger */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-lg p-6 h-fit">
          <h3 className="font-serif text-lg font-semibold text-slate-900 pb-3 border-b border-slate-200">
            Monument Dossier
          </h3>
          <dl className="divide-y divide-slate-200 text-sm">
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-500">Monument</dt>
              <dd className="font-medium text-slate-900 text-right">Stonehenge, Salisbury Plain</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-500">Construction Span</dt>
              <dd className="font-mono text-slate-900 tabular-nums text-right">c. 3000–1500 BCE</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-500">Outer Ring Diameter</dt>
              <dd className="font-mono text-slate-900 tabular-nums text-right">33 m (30 sarsens)</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-500">Largest Sarsens</dt>
              <dd className="font-mono text-slate-900 tabular-nums text-right">~25 tons · 7 m tall</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-500">Lintel Joinery</dt>
              <dd className="font-medium text-slate-900 text-right">Mortise & tenon locks</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-500">Bluestone Origin</dt>
              <dd className="font-mono text-slate-900 tabular-nums text-right">Preseli Hills · 240 km</dd>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <dt className="text-slate-500">Solar Axis</dt>
              <dd className="font-mono text-slate-900 tabular-nums text-right">50.6° NE / 230.6° SW</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
