// LP（Faire / 越境EC / 海外クラファン）共通のデザイン定義。
// デザイン会議（2026-11-22）の決定：紙面（#FAF9F7 / #F2F0EC）が主、暗面（#0D1A24）は問い合わせとフッターだけ。
// 朱 #B8451F はボタンとリンクだけ。カード・影・絵文字・英字ラベル・見出しの強調色は使わない。
// 見出しは太字の明朝（スマホ22px以上）、本文はゴシック16px以上。
export const INK = "#14202A";
export const SUB = "#595959";
export const PAPER = "#FAF9F7";
export const PAPER2 = "#F2F0EC";
export const RULE = "#E4E0D9";
export const DEEP = "#0D1A24";
export const VERM = "#B8451F";

export const lpCss = `
.fx { font-family: "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic UI", "Yu Gothic", Meiryo, sans-serif; color: ${INK}; background: ${PAPER}; font-size: 16px; line-height: 1.9; -webkit-font-smoothing: antialiased; }
.fx h1, .fx h2, .fx h3 { font-family: "Hiragino Mincho ProN", "Yu Mincho", "YuMincho", "Noto Serif JP", "Noto Serif CJK JP", "BIZ UDPMincho", serif; font-weight: 800; color: ${INK}; text-wrap: balance; }
.fx :where(p, h1, h2, h3) { margin: 0; }
.fx ul, .fx ol { list-style: none; padding: 0; margin: 0; }
.fx a { color: inherit; }
.fx a:focus-visible, .fx button:focus-visible, .fx summary:focus-visible, .fx input:focus-visible, .fx select:focus-visible, .fx textarea:focus-visible { outline: 2px solid ${VERM}; outline-offset: 3px; }
.fx-dark a:focus-visible, .fx-dark button:focus-visible, .fx-dark input:focus-visible, .fx-dark select:focus-visible, .fx-dark textarea:focus-visible { outline-color: #fff; }
.fx-wrap { max-width: 1100px; margin: 0 auto; padding: 0 60px; }
.fx-sec { padding: 112px 0; border-top: 1px solid ${RULE}; scroll-margin-top: 68px; }
.fx-alt { background: ${PAPER2}; }
.fx-h2 { font-size: clamp(26px, 3.4vw, 40px); line-height: 1.4; margin-bottom: 20px; }
.fx-lead { color: ${SUB}; max-width: 640px; margin-bottom: 48px; }
.fx-btn { display: inline-flex; align-items: center; justify-content: center; background: ${VERM}; color: #fff !important; padding: 14px 32px; min-height: 48px; border-radius: 2px; border: none; font-size: 16px; font-weight: 700; letter-spacing: 0.04em; text-decoration: none; cursor: pointer; font-family: inherit; }
.fx-btn:hover { background: #9C3917; }
.fx-nav { position: fixed; top: 0; left: 0; right: 0; z-index: 100; height: 68px; background: ${PAPER}; border-bottom: 1px solid ${RULE}; }
.fx-nav-in { max-width: 1100px; height: 100%; margin: 0 auto; padding: 0 60px; display: flex; align-items: center; justify-content: space-between; gap: 24px; }
.fx-nav-links { display: flex; align-items: center; gap: 24px; }
.fx-nav-links > a:not(.fx-btn) { font-size: 14px; text-decoration: none; min-height: 0; padding: 10px 2px; color: ${INK}; white-space: nowrap; }
.fx-nav-links > a:not(.fx-btn):hover { text-decoration: underline; text-underline-offset: 6px; }
.fx-skip { position: absolute; left: -9999px; top: 8px; z-index: 300; background: ${INK}; color: #fff !important; padding: 10px 16px; min-height: 0; text-decoration: none; }
.fx-skip:focus { left: 16px; }
.fx main:focus { outline: none; }
html { scroll-padding-top: 76px; }
.fx-menu { display: none; position: static; }
.fx-menu summary { list-style: none; cursor: pointer; display: flex; align-items: center; min-height: 44px; padding: 0 14px; border: 1px solid ${INK}; border-radius: 2px; font-size: 14px; }
.fx-menu summary::-webkit-details-marker { display: none; }
.fx-menu-panel { position: absolute; top: 68px; left: 0; right: 0; background: ${PAPER}; border-bottom: 1px solid ${RULE}; padding: 8px 24px 16px; max-height: calc(100vh - 68px); overflow-y: auto; }
.fx-menu-panel a { display: block; min-height: 44px; padding: 10px 0; font-size: 16px; text-decoration: none; border-top: 1px solid ${RULE}; }
.fx-menu-panel a:first-child { border-top: none; }
.fx-nav .fx-btn { padding: 8px 20px; min-height: 44px; font-size: 14px; color: #fff; }
.fx-nav-links a.fx-btn:hover { text-decoration: none; }
.fx-hero { padding: 148px 0 96px; }
.fx-hero-grid { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 72px; align-items: center; }
.fx-hero h1 { font-size: clamp(32px, 4.6vw, 58px); line-height: 1.35; letter-spacing: -0.01em; margin-bottom: 28px; }
.fx-case { display: grid; grid-template-columns: 180px 1fr 1.2fr auto; gap: 40px; align-items: center; padding: 32px 0; border-top: 1px solid ${RULE}; text-decoration: none; color: inherit; }
.fx-case:last-child { border-bottom: 1px solid ${RULE}; }
.fx-case:hover .fx-case-name { text-decoration: underline; text-underline-offset: 6px; }
.fx-why { display: grid; grid-template-columns: 0.9fr 1.1fr; gap: 72px; align-items: start; }
.fx-why .fx-h2 { font-size: clamp(22px, 2.6vw, 32px); }
.fx-reasons li { padding: 24px 0; border-top: 1px solid ${RULE}; }
.fx-cols-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; }
.fx-cols-3 > div { border-top: 1px solid ${INK}; padding-top: 20px; }
.fx-svc { display: grid; grid-template-columns: 300px 1fr; gap: 48px; padding: 32px 0; border-top: 1px solid ${RULE}; }
.fx-svc:last-child { border-bottom: 1px solid ${RULE}; }
.fx-items { display: flex; flex-wrap: wrap; color: ${SUB}; }
.fx-items li { display: inline-block; }
.fx-items li:not(:last-child)::after { content: "／"; content: "／" / ""; margin: 0 0.6em; }
.fx-step { display: grid; grid-template-columns: 56px 1fr; gap: 24px; padding: 24px 0; border-top: 1px solid ${RULE}; }
.fx-step:last-child { border-bottom: 1px solid ${RULE}; }
.fx-fit { display: grid; grid-template-columns: 1fr 1fr; gap: 72px; }
.fx-fit li { padding: 16px 0; border-top: 1px solid ${RULE}; }
.fx-faq details { border-top: 1px solid ${RULE}; }
.fx-faq details:last-child { border-bottom: 1px solid ${RULE}; }
.fx-faq summary { cursor: pointer; list-style: none; padding: 24px 40px 24px 0; font-weight: 700; position: relative; }
.fx-faq summary::-webkit-details-marker { display: none; }
.fx-faq summary::after { content: "+"; content: "+" / ""; position: absolute; right: 8px; top: 50%; transform: translateY(-50%); font-size: 24px; font-weight: 400; }
.fx-faq details[open] summary::after { content: "−"; content: "−" / ""; }
.fx-price-num { font-family: "Hiragino Mincho ProN", "Yu Mincho", "YuMincho", "Noto Serif JP", "Noto Serif CJK JP", serif; font-weight: 800; font-size: clamp(88px, 12vw, 150px); line-height: 1; letter-spacing: -0.02em; }
.fx-prose p + p { margin-top: 1.2em; }
.fx-table-wrap { overflow-x: auto; }
.fx-table { width: 100%; border-collapse: collapse; min-width: 760px; }
.fx-table thead th { text-align: left; padding: 14px 16px; border-bottom: 2px solid ${INK}; font-size: 14px; white-space: nowrap; }
.fx-table tbody th { text-align: left; padding: 18px 16px; border-bottom: 1px solid ${RULE}; vertical-align: top; font-size: 15px; font-weight: 700; white-space: nowrap; }
.fx-table-wrap:focus-visible { outline: 2px solid ${VERM}; outline-offset: 3px; }
.fx-table td { padding: 18px 16px; border-bottom: 1px solid ${RULE}; vertical-align: top; font-size: 15px; line-height: 1.8; }
.fx-dark { background: ${DEEP}; color: #fff; }
.fx-dark h2 { color: #fff; }
.fx-form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.fx-input::placeholder { color: #595959; }
.fx-input { width: 100%; background: #fff; border: 1px solid #B8C0C6; color: ${INK}; padding: 12px 16px; border-radius: 2px; font-size: 16px; font-family: inherit; min-height: 48px; box-sizing: border-box; }
.fx-sr { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
@media (max-width: 1100px) {
  .fx-nav-links > a:not(.fx-btn) { display: none; }
  .fx-menu { display: block; }
}
@media (max-width: 420px) {
  .fx-nav-suffix { display: none; }
}
@media (max-width: 900px) {
  .fx-wrap, .fx-nav-in { padding: 0 24px; }
  .fx-sec { padding: 72px 0; }
  .fx-hero { padding: 108px 0 64px; }
  .fx-hero-grid { grid-template-columns: 1fr; gap: 40px; }
  .fx-case { grid-template-columns: 1fr; gap: 16px; padding: 28px 0; }
  .fx-why { grid-template-columns: 1fr; gap: 40px; }
  .fx-cols-3 { grid-template-columns: 1fr; gap: 28px; }
  .fx-svc { grid-template-columns: 1fr; gap: 12px; }
  .fx-fit { grid-template-columns: 1fr; gap: 40px; }
  .fx-form-row { grid-template-columns: 1fr; }
}

.fx-more { margin-top: 4px; }
.fx-more summary { cursor: pointer; list-style: none; display: inline-flex; align-items: center; min-height: 44px; color: ${SUB}; text-decoration: underline; text-underline-offset: 4px; font-size: 15px; }
.fx-more summary::-webkit-details-marker { display: none; }
.fx-more summary::after { content: "＋"; content: "＋" / ""; margin-left: 8px; display: inline-block; }
.fx-more[open] summary::after { content: "−"; content: "−" / ""; }
.fx-more ul { margin-top: 4px; }
.fx-flow { display: grid; grid-template-columns: repeat(5, 1fr); gap: 24px; }
.fx-flow > li { border-top: 2px solid ${INK}; padding-top: 14px; }
.fx-flow-n { display: block; font-size: 14px; font-weight: 700; color: ${SUB}; margin-bottom: 4px; }
.fx-route-label { font-size: 14px; font-weight: 700; color: ${SUB}; margin-bottom: 8px; }
.fx-route { display: flex; align-items: stretch; }
.fx-route > li { border: 1px solid ${INK}; padding: 14px 20px; font-weight: 700; background: ${PAPER}; position: relative; margin-right: 52px; }
.fx-route > li.mid { background: ${PAPER2}; }
.fx-route > li:last-child { margin-right: 0; }
.fx-route > li:not(:last-child)::after { content: "→"; content: "→" / ""; position: absolute; right: -38px; top: 50%; transform: translateY(-50%); font-weight: 400; }
.fx-route--new > li { border-width: 2px; }
.fx-regions { display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; margin-bottom: 40px; }
.fx-regions > div { border-top: 1px solid ${INK}; padding-top: 16px; }
@media (max-width: 900px) {
  .fx-flow { grid-template-columns: 1fr; gap: 0; }
  .fx-flow > li { display: grid; grid-template-columns: 32px 1fr; border-top: 1px solid ${RULE}; padding: 16px 0; }
  .fx-flow > li:last-child { border-bottom: 1px solid ${RULE}; }
  .fx-flow-n { font-size: 20px; }
  .fx-route { flex-direction: column; align-items: flex-start; }
  .fx-route > li { margin-right: 0; margin-bottom: 40px; }
  .fx-route > li:last-child { margin-bottom: 0; }
  .fx-route > li:not(:last-child)::after { content: "↓"; content: "↓" / ""; right: auto; left: 20px; top: auto; bottom: -32px; transform: none; }
  .fx-regions { grid-template-columns: 1fr; gap: 24px; }
}

.fx-photos { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
.fx-photos li { margin: 0; }
.fx-photos img { width: 100%; height: auto; aspect-ratio: 4 / 3; object-fit: cover; display: block; background: ${PAPER2}; }
@media (max-width: 900px) {
  .fx-photos { grid-template-columns: 1fr 1fr; }
}
`;
