export function Logo({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#0B0E17" stroke="rgba(255,255,255,0.15)" />
      <path d="M14 46 25 18h5l11 28h-6l-2.4-6.6h-9.6L20.6 46H14zm10.8-11.6h6.6L28 22.4l-3.2 12z" fill="#4263FF" />
      <path d="M36 46 44 18h6l8 28h-6l-1.8-6.8H44l-2 6.8h-6z" fill="#8B5CF6" opacity="0.9" />
    </svg>
  );
}

export function LogoWithName({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <Logo className="h-9 w-9" />
      <span className={`font-display text-lg font-700 leading-tight ${light ? 'text-[#101522]' : 'text-white'}`} style={{ fontWeight: 700 }}>
        Arhan <span className="gradient-text">Digital</span>
      </span>
    </span>
  );
}
