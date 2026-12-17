export default function OptimizedPicture({
  webp,
  fallback,
  alt,
  width,
  height,
  className = "",
  pictureClassName = "",
  loading = "lazy",
  fetchPriority,
  decoding = "auto",
}) {
  return (
    <picture className={pictureClassName}>
      {webp && <source srcSet={webp} type="image/webp" />}
      <img
        src={fallback}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding={decoding}
        className={className}
      />
    </picture>
  );
}
