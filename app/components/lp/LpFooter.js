import Link from "next/link";

export default function LpFooter({ tagline }) {
  return (
    <footer className="fx-dark" style={{ borderTop: "1px solid #1E3341", padding: "48px 0 40px" }}>
      <div className="fx-wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
        <div>
          <Link href="/" style={{ fontSize: "20px", fontWeight: 800, color: "#fff", textDecoration: "none", letterSpacing: "0.05em" }}>SOMA</Link>
          <p style={{ fontSize: "14px", color: "#B8C0C6", marginTop: "8px" }}>{tagline}</p>
          <div style={{ display: "flex", gap: "24px", marginTop: "16px" }}>
            {[["/", "ホーム"], ["/blog", "ブログ"]].map(([href, label]) => (
              <Link key={href} href={href} style={{ fontSize: "14px", color: "#B8C0C6", minHeight: 0 }}>{label}</Link>
            ))}
          </div>
        </div>
        <p style={{ fontSize: "13px", color: "#B8C0C6" }}>© {new Date().getFullYear()} SOMA株式会社. All rights reserved.</p>
      </div>
    </footer>
  );
}
