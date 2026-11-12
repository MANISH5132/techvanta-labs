import type { ProductRelease } from "@/data/product-pages";

function NoteList({ notes }: { notes: string[] }) {
  return (
    <ul className="mt-4 space-y-2.5">
      {notes.map((note) => (
        <li key={note} className="flex items-start gap-3 text-sm leading-6 text-slate-600">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
          <span>{note}</span>
        </li>
      ))}
    </ul>
  );
}

function ReleaseBody({ release }: { release: ProductRelease }) {
  return (
    <>
      {release.summary ? <p className="mt-3 text-sm leading-6 text-slate-700">{release.summary}</p> : null}
      {release.sections?.map((section) => (
        <div key={section.title} className="mt-5">
          <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">{section.title}</h4>
          <NoteList notes={section.items} />
        </div>
      ))}
      {release.notes.length ? <NoteList notes={release.notes} /> : null}
    </>
  );
}

export function ReleaseNotes({ title, releases }: { title: string; releases: ProductRelease[] }) {
  const [latest, ...older] = releases;
  if (!latest) return null;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
      <article className="rounded-[1.75rem] border border-blue-100 bg-white p-5 shadow-[0_18px_40px_rgba(37,99,235,0.08)] sm:p-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">Latest</span>
          <h3 className="text-xl font-semibold tracking-tight text-slate-950">Version {latest.version}</h3>
          {latest.date ? <span className="text-sm text-slate-500">Released {latest.date}</span> : null}
        </div>
        {latest.summary ? null : <p className="mt-2 text-sm text-slate-600">New in this release of {title}:</p>}
        <ReleaseBody release={latest} />
      </article>

      {older.length ? (
        <div className="rounded-[1.75rem] border border-slate-200 bg-white p-2 shadow-sm">
          <p className="px-4 pb-1 pt-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Earlier versions</p>
          {older.map((release) => (
            <details key={release.version} className="group border-t border-slate-100 first-of-type:border-t-0">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-900 transition-colors hover:bg-blue-50 [&::-webkit-details-marker]:hidden">
                <span>
                  Version {release.version}
                  {release.date ? <span className="ml-2 font-normal text-slate-500">{release.date}</span> : null}
                </span>
                <span aria-hidden="true" className="text-slate-400 transition-transform duration-200 group-open:rotate-90">
                  →
                </span>
              </summary>
              <div className="px-4 pb-4">
                <ReleaseBody release={release} />
              </div>
            </details>
          ))}
        </div>
      ) : null}
    </div>
  );
}
