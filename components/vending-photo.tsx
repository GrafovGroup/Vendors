type PhotoProps = {
  path: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
};

export function VendingPhoto({ path, alt, sizes, className, priority }: PhotoProps) {
  const base = "/images/" + path;
  return (
    <img
      className={className}
      src={base + ".webp"}
      srcSet={base + "-480.webp 480w, " + base + ".webp 1000w"}
      sizes={sizes}
      alt={alt}
      width={1000}
      height={667}
      decoding="async"
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
    />
  );
}
