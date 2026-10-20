import Image from "next/image";

/** Official logo aspect ~5:2 (matches header mark proportions) */
const LOGO_ASPECT = "aspect-[5/2]";

type MarkProps = {
  className?: string;
  sizes: string;
};

function EngravedMark({ className, sizes }: MarkProps) {
  return (
    <div className={`relative ${LOGO_ASPECT} ${className ?? ""}`}>
      <Image
        src="/images/ga5-logo-official.png"
        alt=""
        fill
        className="object-contain object-center"
        sizes={sizes}
        priority={false}
      />
    </div>
  );
}

/**
 * Fixed engraved-logo watermark — single centered mark + two aligned ghosts.
 * Same aspect ratio everywhere so nothing looks stretched or off-center.
 */
export function EngravedLogoBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#d8e2ef] via-[#e8eef5] to-[#f3f6fa]" />

      {/* Soft vignette */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 80% 55% at 50% 35%, rgba(11,31,58,0.08), transparent 70%), radial-gradient(ellipse 45% 35% at 100% 0%, rgba(200,16,46,0.05), transparent 55%)",
        }}
      />

      {/* Aligned marks on a shared center axis */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative flex w-full max-w-6xl flex-col items-center px-6">
          {/* Top ghost — same width proportion, lighter */}
          <EngravedMark
            className="mb-[clamp(3rem,8vh,6rem)] w-[min(38vw,280px)] opacity-[0.035]"
            sizes="280px"
          />

          {/* Primary engraved mark — centered */}
          <EngravedMark
            className="w-[min(58vw,480px)] opacity-[0.07]"
            sizes="(max-width: 768px) 58vw, 480px"
          />

          {/* Bottom ghost — mirrors top */}
          <EngravedMark
            className="mt-[clamp(3rem,8vh,6rem)] w-[min(38vw,280px)] opacity-[0.035]"
            sizes="280px"
          />
        </div>
      </div>
    </div>
  );
}
