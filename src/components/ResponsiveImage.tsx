export type ImageVariant = {
  src: string;
  width: number;
};

export type ResponsiveAsset = {
  width: number;
  height: number;
  avif: readonly ImageVariant[];
  webp: readonly ImageVariant[];
  jpg: readonly ImageVariant[];
};

function toSrcSet(variants: readonly ImageVariant[]): string {
  return variants.map((variant) => `${variant.src} ${variant.width}w`).join(", ");
}

function fallbackSrc(variants: readonly ImageVariant[], minWidth = 768): string {
  return (variants.find((variant) => variant.width >= minWidth) ?? variants[variants.length - 1]).src;
}

type ResponsiveImageProps = {
  image: ResponsiveAsset;
  desktopImage?: ResponsiveAsset;
  desktopMedia?: string;
  alt: string;
  sizes: string;
  className?: string;
  pictureClassName?: string;
  priority?: boolean;
  decoding?: "async" | "auto" | "sync";
};

export function ResponsiveImage({
  image,
  desktopImage,
  desktopMedia = "(min-width: 768px)",
  alt,
  sizes,
  className,
  pictureClassName = "block h-full w-full",
  priority = false,
  decoding = "async",
}: ResponsiveImageProps) {
  const fallbackImage = desktopImage ?? image;
  const fallbackMinWidth = desktopImage ? 1920 : 768;

  return (
    <picture className={pictureClassName}>
      {desktopImage ? (
        <>
          <source
            media={desktopMedia}
            type="image/avif"
            srcSet={toSrcSet(desktopImage.avif)}
            sizes={sizes}
          />
          <source
            media={desktopMedia}
            type="image/webp"
            srcSet={toSrcSet(desktopImage.webp)}
            sizes={sizes}
          />
          <source media={desktopMedia} srcSet={toSrcSet(desktopImage.jpg)} sizes={sizes} />
        </>
      ) : null}
      <source type="image/avif" srcSet={toSrcSet(image.avif)} sizes={sizes} />
      <source type="image/webp" srcSet={toSrcSet(image.webp)} sizes={sizes} />
      <img
        src={fallbackSrc(fallbackImage.jpg, fallbackMinWidth)}
        srcSet={toSrcSet(fallbackImage.jpg)}
        sizes={sizes}
        alt={alt}
        width={fallbackImage.width}
        height={fallbackImage.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={decoding}
        draggable={false}
        className={className}
      />
    </picture>
  );
}
