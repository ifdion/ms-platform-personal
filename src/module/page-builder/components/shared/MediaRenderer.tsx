import Image from "next/image";
import { UploadFile } from "../../../codegen/ms-cms-gql";

interface MediaRendererProps {
  media?: Array<UploadFile | null> | null;
  className?: string;
  aspectRatio?: string;
  priority?: boolean;
}

export function MediaRenderer({
  media,
  className = "",
  aspectRatio = "aspect-video",
  priority = false,
}: MediaRendererProps) {
  const file = media?.[0];
  if (!file) {
    return (
      <div
        className={`${aspectRatio} bg-base-300 rounded-xl flex items-center justify-center ${className}`}
      >
        <span className="text-base-content/30 text-sm">No media</span>
      </div>
    );
  }

  const isVideo =
    file.mime?.startsWith("video/") ||
    file.ext === ".mp4" ||
    file.ext === ".webm";

  if (isVideo) {
    return (
      <div
        className={`${aspectRatio} relative overflow-hidden rounded-xl ${className}`}
      >
        <video
          src={file.url}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`${aspectRatio} relative overflow-hidden rounded-xl ${className}`}
    >
      <Image
        src={file.url}
        alt={file.alternativeText ?? file.name ?? ""}
        fill
        className="object-cover"
        priority={priority}
        sizes="(max-width: 768px) 100vw, 50vw"
      />
    </div>
  );
}

interface MediaGalleryProps {
  media?: Array<UploadFile | null> | null;
  className?: string;
}

export function MediaGallery({ media, className = "" }: MediaGalleryProps) {
  const files = media?.filter(Boolean) ?? [];
  if (files.length === 0) return null;

  return (
    <div
      className={`grid gap-2 ${files.length > 1 ? "grid-cols-2" : "grid-cols-1"} ${className}`}
    >
      {files.map((file, i) =>
        file ? (
          <div
            key={file.documentId ?? i}
            className="aspect-video relative overflow-hidden rounded-lg"
          >
            <Image
              src={file.url}
              alt={file.alternativeText ?? file.name ?? ""}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 25vw"
            />
          </div>
        ) : null,
      )}
    </div>
  );
}
