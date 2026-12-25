import ParticleField from "./ParticleField";

// Fixed, decorative background: drifting aurora glows + an animated constellation.
export default function BackgroundFX() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div style={{ opacity: "var(--aurora-opacity)" }} className="absolute inset-0">
        <div className="absolute -left-[10%] -top-[20%] h-[60vmax] w-[60vmax] animate-aurora rounded-full bg-brand-2/20 blur-[120px]" />
        <div
          className="absolute -right-[15%] top-[10%] h-[50vmax] w-[50vmax] animate-aurora rounded-full bg-brand/15 blur-[120px]"
          style={{ animationDelay: "-6s" }}
        />
        <div
          className="absolute bottom-[-30%] left-[30%] h-[45vmax] w-[45vmax] animate-aurora rounded-full bg-brand-3/10 blur-[140px]"
          style={{ animationDelay: "-12s" }}
        />
      </div>
      <ParticleField />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,hsl(var(--background))_100%)]" />
    </div>
  );
}
