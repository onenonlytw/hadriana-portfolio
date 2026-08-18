// Reusable media placeholder. Swap `src` with a real screenshot/video
// path (put the file in /public) and set type="image" or type="video".
export default function MediaSlot({ label, src, type = "image" }) {
  if (src && type === "video") {
    return (
      <video
        className="media-slot media-slot--filled"
        src={src}
        controls
        playsInline
      />
    );
  }
  if (src && type === "image") {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className="media-slot media-slot--filled" src={src} alt={label} />;
  }
  return (
    <div className="media-slot">
      <span>{label}</span>
    </div>
  );
}
