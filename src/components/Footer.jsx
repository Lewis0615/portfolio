export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink px-5 py-6 md:px-8">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between">
        <p className="text-xs tracking-[0.08em] text-zinc-400">
          © {new Date().getFullYear()} John Lewis Oliquiano. All rights reserved.
        </p>
        <span className="font-display text-2xl text-white">portfolio</span>
      </div>
    </footer>
  );
}
