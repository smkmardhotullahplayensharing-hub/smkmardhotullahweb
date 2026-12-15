export default function Foto({ src, label }) {
  return <div className="ph">{src ? <img src={src} alt={label || ""} loading="lazy" /> : label}</div>;
}
