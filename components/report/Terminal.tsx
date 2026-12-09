export function Terminal({ command, title, large = false }: { command: string; title?: string; large?: boolean }) {
  return (
    <div className="flex h-full w-full flex-col bg-[#161614] font-mono text-[#e9e7df]">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-[11px] uppercase tracking-[0.08em] text-white/40">
        <span>{title ?? "terminal"}</span>
        <span>evidence</span>
      </div>
      <div className="flex min-w-0 flex-1 items-center px-5 sm:px-[7%]">
        <p className={`break-words ${large ? "text-[15px] sm:text-xl" : "text-[13px]"}`}>
          <span className="select-none text-[#ff6a4d]">$ </span>
          {command}
          <span className="ml-1 inline-block h-[1.05em] w-[0.55em] translate-y-[0.18em] animate-pulse bg-[#e9e7df]/80" />
        </p>
      </div>
    </div>
  );
}
