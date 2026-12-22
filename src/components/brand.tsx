import { Link } from "@tanstack/react-router";
import logoAsset from "@/assets/escuela-cabecera.png.asset.json";
import logoMarkAsset from "@/assets/logo-oficial.png.asset.json";
import tonicoAsset from "@/assets/tonico-pose-1.png.asset.json";
import { cn } from "@/lib/utils";

export function Brand({ compact = false, className }: { compact?: boolean; className?: string }) {
  const campusBrand = !compact && Boolean(className?.includes("school-brand"));

  if (campusBrand) {
    return (
      <Link
        to="/"
        aria-label="Gerardo Leyton, inicio"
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
        <span className="school-brand-logo-frame" aria-hidden="true">
          <img
            src={logoAsset.url}
            width={1636}
            height={527}
            fetchPriority="high"
            alt=""
            className="school-brand-logo"
          />
        </span>
        <span className="school-brand-tagline">Educación para el Futuro</span>
      </Link>
    );
  }

  return (
    <Link
      to="/"
      aria-label="Gerardo Leyton, inicio"
      className={cn("inline-flex min-w-0 items-center", className)}
    >
      <img
        src={compact ? logoMarkAsset.url : logoAsset.url}
        width={compact ? 881 : 1636}
        height={compact ? 850 : 527}
        fetchPriority="high"
        alt="Gerardo Leyton · Educación para el Futuro"
        className={
          compact ? "size-16 object-contain" : "h-auto w-96 max-w-full object-contain object-left"
        }
      />
    </Link>
  );
}
