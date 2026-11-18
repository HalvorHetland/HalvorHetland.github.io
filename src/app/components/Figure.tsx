import type { Img } from "../content/cases";

export function Figure({
  images,
  caption,
  eager = false,
}: {
  images: Img[];
  caption?: string;
  eager?: boolean;
}) {
  const phones = images.every((i) => i.phone);
  return (
    <figure className="my-8">
      <div
        className={
          phones
            ? "flex flex-wrap justify-center gap-4 sm:gap-6"
            : images.length > 1
              ? "grid items-start gap-4 sm:grid-cols-2"
              : "space-y-4"
        }
      >
        {images.map((img) => (
          <img
            key={img.src}
            src={img.src}
            alt={img.alt}
            width={img.width}
            height={img.height}
            loading={eager ? "eager" : "lazy"}
            className={
              phones
                ? "h-auto w-[calc(50%-0.5rem)] max-w-[260px] rounded-[1.75rem] border border-line shadow-sm"
                : "h-auto w-full rounded-xl border border-line"
            }
          />
        ))}
      </div>
      {caption && <figcaption className="mt-3 text-center text-[0.95rem] text-ink-muted">{caption}</figcaption>}
    </figure>
  );
}
