export default function SelloraLogo({ tagline = false }: { tagline?: boolean }) {
  return <span className="sellora-logo" style={{ display: "inline-flex", alignItems: "center", gap: ".22em", color: "#123c76", fontWeight: 700, letterSpacing: "-.045em", lineHeight: 1 }}>
    <img src="/sellora-mark.svg" width={48} height={48} style={{ width: "1.2em", height: "1.2em" }} alt="" aria-hidden="true" />
    <span>Sellora{tagline && <span style={{ display: "block", marginTop: ".65em", color: "#0a6cd8", fontSize: ".29em", fontWeight: 500, letterSpacing: ".015em" }}>Pitch. Connect. Convert.</span>}</span>
  </span>;
}
