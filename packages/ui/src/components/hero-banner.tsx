import { Button } from "./button";

/** Props of the HeroBanner brand block. */
export type HeroBannerProps = {
  /** Main heading of the banner. It renders as the page `h1`. */
  title: string;
  /** Supporting copy under the heading. */
  paragraph?: string;
  /** Background image URL. Without it the banner paints `--primary`. */
  imageSrc?: string;
  /** Alternative text of the background image. Empty marks it decorative. */
  imageAlt?: string;
  /** Call to action label. The CTA renders only with both label and href. */
  ctaLabel?: string;
  /** Call to action target. */
  ctaHref?: string;
  /** Extra classes added to the banner root. */
  className?: string;
};

const TITLE_CLASSES = "text-7xl leading-tight font-bold text-balance";
const PARAGRAPH_CLASSES = "max-w-[42rem] text-lg";

/**
 * Brand hero banner: one static slide with a headline, an optional paragraph
 * and an optional pill CTA. With an image the picture sits under
 * `--brand-scrim` and the copy turns light; without it the banner paints
 * `--primary` with `--primary-foreground`. No carousel, no autoplay.
 */
export function HeroBanner({
  title,
  paragraph,
  imageSrc,
  imageAlt,
  ctaLabel,
  ctaHref,
  className,
}: HeroBannerProps) {
  const surface = imageSrc
    ? "relative isolate overflow-hidden text-[var(--brand-surface-0)]"
    : "bg-primary text-primary-foreground";
  const showCta = Boolean(ctaLabel && ctaHref);

  return (
    <div data-slot="hero-banner" className={[surface, className].filter(Boolean).join(" ")}>
      {imageSrc ? (
        <>
          <img
            data-slot="hero-banner-image"
            src={imageSrc}
            alt={imageAlt ?? ""}
            className="absolute inset-0 -z-10 h-full w-full object-cover"
          />
          <div
            data-slot="hero-banner-scrim"
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[var(--brand-scrim)]"
          />
        </>
      ) : null}
      <div
        data-slot="hero-banner-content"
        className="mx-auto flex max-w-[var(--container-brand)] flex-col items-start gap-4 px-4 py-16 md:py-24"
      >
        <h1
          data-slot="hero-banner-title"
          className={[
            TITLE_CLASSES,
            imageSrc ? "text-[var(--brand-surface-0)]" : "text-primary-foreground",
          ].join(" ")}
        >
          {title}
        </h1>
        {paragraph ? (
          <p data-slot="hero-banner-paragraph" className={PARAGRAPH_CLASSES}>
            {paragraph}
          </p>
        ) : null}
        {showCta ? (
          <Button asChild variant="tertiary" className="min-h-11 rounded-pill whitespace-nowrap">
            <a href={ctaHref}>{ctaLabel}</a>
          </Button>
        ) : null}
      </div>
    </div>
  );
}
