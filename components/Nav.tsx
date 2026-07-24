export default function Nav() {
  const links = [
    { href: "#about", label: "About" },
    { href: "#experience", label: "Experience" },
    { href: "#work", label: "Work" },
    { href: "#skills", label: "Skills" },
    { href: "#writing", label: "More About Me" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "20px clamp(20px,5vw,64px)",
        backdropFilter: "blur(16px)",
        background: "oklch(0.99 0 0 / 0.7)",
        borderBottom: "1px solid oklch(0 0 0 / 0.08)",
      }}
    >
      <div style={{ fontWeight: 700, fontSize: 15, letterSpacing: "-0.01em" }}>
        Haram Shahzad Cheema.
      </div>
      <div
        style={{
          display: "flex",
          gap: "clamp(14px,3vw,32px)",
          fontSize: 13,
          color: "oklch(0.4 0 0)",
        }}
      >
        {links.map((l) => (
          <a key={l.href} href={l.href} style={{ color: "inherit", textDecoration: "none" }}>
            {l.label}
          </a>
        ))}
      </div>
    </div>
  );
}
