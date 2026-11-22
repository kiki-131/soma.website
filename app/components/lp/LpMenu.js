"use client";
import { useRef } from "react";
import Link from "next/link";

// 狭い画面（1100px以下）のメニュー。details/summary で開閉し、リンクを押したら閉じる。
export default function LpMenu({ links }) {
  const ref = useRef(null);
  const close = () => {
    if (ref.current) ref.current.open = false;
  };
  return (
    <details ref={ref} className="fx-menu" onKeyDown={(e) => { if (e.key === "Escape") close(); }}>
      <summary>メニュー</summary>
      <div className="fx-menu-panel" onClick={(e) => { if (e.target.closest("a")) close(); }}>
        {links.map(([href, label]) =>
          href.startsWith("#") ? (
            <a key={href} href={href}>{label}</a>
          ) : (
            <Link key={href} href={href}>{label}</Link>
          )
        )}
      </div>
    </details>
  );
}
