import { projects } from '../data/projects'

export function Projects() {
  return (
    <section id="projects" className="relative">
      <div className="mx-auto max-w-5xl px-6 pb-18 pt-6 sm:pb-24 sm:pt-10">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="text-sm font-medium tracking-wide text-white/60">
              作品精选
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Projects
            </h2>
            <div className="mt-3 h-px w-40 bg-gradient-to-r from-fuchsia-400/60 via-violet-400/40 to-cyan-300/40" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {projects.map((p) => (
            <article
              key={p.id}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] shadow-[0_0_0_1px_rgba(255,255,255,0.02)] transition hover:border-white/20"
            >
              <div className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100">
                <div className="absolute -left-24 -top-24 size-64 rounded-full bg-gradient-to-br from-fuchsia-500/15 via-violet-500/10 to-cyan-400/10 blur-3xl" />
              </div>

              <div className="relative">
                <div className="aspect-[16/9] overflow-hidden bg-zinc-950">
                  <img
                    src={p.imageSrc}
                    alt={`${p.title} 截图`}
                    className="h-full w-full object-cover opacity-90 transition duration-300 group-hover:scale-[1.02] group-hover:opacity-100"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="space-y-3 p-5">
                  <h3 className="text-lg font-semibold tracking-tight text-white">
                    {p.title}
                  </h3>
                  <p className="text-sm leading-6 text-white/70">
                    {p.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/10 bg-zinc-950/40 px-2.5 py-1 text-xs font-medium text-white/70"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

