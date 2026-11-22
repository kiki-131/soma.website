import Link from "next/link";
import Image from "next/image";
import { SUB } from "./lpStyles";
import LpMenu from "./LpMenu";

// links: [[href, label], ...]。「#」で始まるものはページ内リンク、それ以外はページ間リンク。
// 広い画面ではリンクを並べ、狭い画面（1100px以下）では「メニュー」に収める。
export default function LpNav({ links, suffix, ctaHref = "#contact", ctaLabel = "無料で相談する" }) {
  return (
    <>
      <a href="#main" className="fx-skip">本文へ移動</a>
      <nav className="fx-nav" aria-label="メインメニュー">
        <div className="fx-nav-in">
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: "12px", textDecoration: "none" }}>
            <Image src="/images/logo.jpg" alt="SOMA" width={36} height={36} style={{ width: "36px", height: "36px" }} />
            {suffix ? <span className="fx-nav-suffix" style={{ fontSize: "14px", color: SUB }}>{suffix}</span> : null}
          </Link>
          <div className="fx-nav-links">
            {links.map(([href, label]) =>
              href.startsWith("#") ? (
                <a key={href} href={href}>{label}</a>
              ) : (
                <Link key={href} href={href}>{label}</Link>
              )
            )}
            <LpMenu links={links} />
            <a href={ctaHref} className="fx-btn">{ctaLabel}</a>
          </div>
        </div>
      </nav>
    </>
  );
}
