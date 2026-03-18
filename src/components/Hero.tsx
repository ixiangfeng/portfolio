type HeroProps = {
  name?: string
  tagline?: string
  avatarSrc?: string
}

export function Hero({
  name = '你的名字',
  tagline = '我是一名前端开发者，专注于 React / TypeScript，热爱把复杂问题做成清晰好用的产品体验。',
  avatarSrc,
}: HeroProps) {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-12rem] h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-gradient-to-br from-fuchsia-500/20 via-violet-500/10 to-cyan-400/10 blur-3xl" />
        <div className="absolute bottom-[-16rem] right-[-10rem] h-[30rem] w-[30rem] rounded-full bg-gradient-to-tr from-cyan-400/10 via-violet-500/10 to-fuchsia-500/15 blur-3xl" />
      </div>

      <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 px-6 py-18 text-center sm:py-24">
        <div className="relative">
          <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-fuchsia-500 via-violet-500 to-cyan-400 opacity-90 blur-md" />
          <div className="relative size-28 overflow-hidden rounded-full bg-zinc-950 ring-1 ring-white/10 sm:size-32">
            {avatarSrc ? (
              <img
                src={avatarSrc}
                alt={`${name} 的头像`}
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            ) : (
              <div className="grid h-full w-full place-items-center">
                <span className="text-xl font-semibold tracking-tight text-white/90 sm:text-2xl">
                  {name.slice(0, 1).toUpperCase()}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <h1 className="text-balance text-4xl font-semibold tracking-tight text-white sm:text-6xl">
            你好，我是{' '}
            <span className="bg-gradient-to-r from-fuchsia-400 via-violet-400 to-cyan-300 bg-clip-text text-transparent">
              {name}
            </span>
          </h1>
          <p className="mx-auto max-w-2xl text-pretty text-base leading-7 text-white/70 sm:text-lg">
            {tagline}
          </p>
        </div>
      </div>
    </section>
  )
}

