import Image from "next/image";
import credits from "@/lib/credits.json";

export type PhotoKey = (typeof credits)[number]["usedOn"];

export const hasPhoto = (key: string): key is PhotoKey =>
  credits.some((c) => c.usedOn === key);

/**
 * A stock photo in a marked slot (DESIGN.md Imagery). Decoration only:
 * empty alt, no caption, never under an "our work" heading. To swap in a
 * real photo, replace the file in public/images/stock and its credits entry.
 * `unoptimized`: the files are already cropped WebP at display size, so no
 * host-specific image service is needed (portable off Vercel).
 */
export function Photo({ name, priority = false, className = "" }: { name: PhotoKey; priority?: boolean; className?: string }) {
  const entry = credits.find((c) => c.usedOn === name)!;
  return (
    <div data-slot={`photo-${name}`} className={`overflow-hidden rounded-image bg-surface ${className}`}>
      <Image
        src={entry.file}
        alt=""
        width={960}
        height={720}
        unoptimized
        priority={priority}
        className="aspect-4/3 w-full object-cover"
      />
    </div>
  );
}
