import { Link } from "@tanstack/react-router";
import logoMarkAsset from "@/assets/logo-oficial.png.asset.json";
import tonicoAsset from "@/assets/tonico-pose-1.png.asset.json";
import { cn } from "@/lib/utils";

export function Brand({ compact = false, className }: { compact?: boolean; className?: string }) {
  const campusBrand = !compact && Boolean(className?.includes("school-brand"));

  if (campusBrand) {
    return (
      <Link
        to="/"
        aria-label="Gerardo Leyton, Educación para el Futuro, inicio"
        className={cn("school-brand inline-flex min-w-0 flex-col items-center", className)}
      >
        <img
          src={tonicoAsset.url}
          width={273}
          height={511}
          fetchPriority="high"
          alt=""
          className="school-brand-mascot"
        />
        <img
          src="/branding/gerardo-leyton-horizontal.png"
          width={1287}
          height={369}
          fetchPriority="high"
          alt="Gerardo Leyton · Educación para el Futuro"
          className="school-brand-logo"
        />
      </Link>
    );
  }

  return (
    <Link
      to="/"
      aria-label="Gerardo Leyton, inicio"
      className={cn("inline-flex min-w-0 items-center", className)}
    >
      {compact ? (
        <img
          src={logoMarkAsset.url}
          width={881}
          height={850}
          fetchPriority="high"
          alt="Emblema de Gerardo Leyton"
          className="size-16 object-contain"
        />
      ) : (
        <span className="inline-flex max-w-full rounded-xl bg-[var(--campus)] p-2">
          <img
            src="/branding/gerardo-leyton-horizontal.png"
            width={1287}
            height={369}
            fetchPriority="high"
            alt="Gerardo Leyton · Educación para el Futuro"
            className="h-auto w-96 max-w-full object-contain object-left"
          />
        </span>
      )}
    </Link>
  );
}
