"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

// ── デザイン会議（2026-11-22）の決定事項 ──
// 紙面（#FAF9F7 / #F2F0EC）が主。暗面（#0D1A24）は「問い合わせ」とフッターだけ。
// 朱 #B8451F はボタンと「Faireで見る」リンクだけ。見出しの強調色・カード・影・絵文字・英字ラベルは使わない。
// 見出しは太字の明朝（700以上・スマホ22px以上）、本文はゴシック16px以上。
// 写真は、内藤さんの2枚と出店事例の商品写真だけ（他社が写る写真・生成に見える写真は使わない）。
const INK = "#14202A";
const SUB = "#595959";
const PAPER = "#FAF9F7";
const PAPER2 = "#F2F0EC";
const RULE = "#E4E0D9";
const DEEP = "#0D1A24";
const VERM = "#B8451F";

export default function FairePage() {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    const fd = new FormData(e.currentTarget);
    const name = (fd.get("name") || "").toString().trim();
    const company = (fd.get("company") || "").toString().trim();
    const email = (fd.get("email") || "").toString().trim();
    const topic = (fd.get("topic") || "").toString().trim();
    const category = (fd.get("category") || "").toString().trim();
    const experience = (fd.get("experience") || "").toString().trim();
    const detail = (fd.get("detail") || "").toString().trim();

    const message = [
      "【Faire LP からのお問い合わせ】",
      topic ? `お問い合わせ種別: ${topic}` : null,
      category ? `商品カテゴリ: ${category}` : null,
      experience ? `Faireのご経験: ${experience}` : null,
      "",
      detail || "（ご相談内容の記入なし）",
    ].filter((v) => v !== null).join("\n");

    setSending(true);
    try {
      const res = await fetch("/api/sendMail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, message }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.ok === false) {
        console.error("send failed", json);
        alert("送信に失敗しました。お手数ですが時間をおいて再度お試しください。");
        return;
      }
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      alert("送信中にエラーが発生しました。通信環境をご確認のうえ再度お試しください。");
    } finally {
      setSending(false);
    }
  };

  // ── 出店事例（Faireショップ）──
  // 画像は public/images/faire-cases/ の正方形の商品写真（Faireの各ショップページの画像。ブランドの了承済み）。
  // 掲載内容は、Faireの各ショップページ（2026-11-20時点）で確認できた範囲のみ。商品名は表記のまま。
  // 日本製・日本発・販売先・数量などの主張は、確認できるまで書かない（原産国の誤認を招く表現を避けるため）。
  const cases = [
    {
      image: "/images/faire-cases/tomigaya.jpg",
      name: "TOMIGAYA Letterpress",
      category: "活版印刷のカード・文具",
      text: "活版印刷のグリーティングカードのほか、ノートなどの文具を扱うFaireショップです。",
      products: ["TYPEFACE NOTEBOOK – Gill sans", "365 Find Your Day – Letterpress Birthday Card Starter Kit", "Season's Greetings – Letterpress Greeting Card"],
      url: "https://tomigayaletterpress.faire.com",
    },
    {
      image: "/images/faire-cases/matcha.jpg",
      name: "Japan Matcha Select",
      category: "抹茶",
      text: "バリスタ向けの抹茶を扱うFaireショップです。",
      products: ["Barista Matcha Ceremonial Blend", "Barista Matcha Premium Blend"],
      url: "https://japanmatchaselect.faire.com",
    },
    {
      image: "/images/faire-cases/immerse.jpg",
      name: "immersejapan",
      category: "爪切り（足の爪のケア）",
      text: "爪切りを扱うFaireショップです。",
      products: ["SilkyClipper45 | Easier Toenail Care - 80-Unit Case", "SilkyClipper | Effortless Clipping - 80-Unit Case"],
      url: "https://immersejapan.faire.com",
    },
  ];

  const reasons = [
    { title: "問屋を通さないから、自由", text: "卸問屋を介さないので、価格や取引条件、ブランドの見せ方を、自分たちで決められます。" },
    { title: "間に入る人が少ないから、低コスト", text: "中間マージンが乗らない分、従来の卸経由の取引より、コストを抑えやすくなります。" },
    { title: "先に動いた分、つまずきどころを知っている", text: "英語の商品ページ、サンプル、発送、関税。日本のブランドが迷いやすい点を、支援を通じて見てきました。" },
  ];

  const faireFacts = [
    { title: "初期費用ゼロで始められる", text: "出品・掲載は無料。売上が発生した時だけ手数料が発生するモデルです。低リスクで海外市場に参入できます。" },
    { title: "世界各地の小売店にリーチ", text: "北米に加えて、欧州やオーストラリアなどにも展開。あなたのブランドを探している世界各地の小売店に届きます。" },
    { title: "返品・代金回収リスクが低い", text: "Faireが代金回収を保証するオプションがあり、未払いリスクを抑えられます。海外取引で起きやすい回収トラブルを減らせます。" },
  ];

  const services = [
    { title: "アカウント設計・立ち上げ", text: "海外バイヤーの購買行動に合わせたプロフィール・商品ページを設計します。", items: ["ブランドストーリーの英語ライティング", "商品写真・説明文の最適化アドバイス", "価格設計・MOQ設定のコンサルティング", "カテゴリ選定・タグ・SEO最適化"] },
    { title: "バイヤー開拓・アウトリーチ戦略", text: "ターゲットとなる小売店を絞り込み、効果的なアプローチで初取引を獲得します。", items: ["ターゲット小売店の調査・リストアップ", "Faire Direct（指名招待）機能の活用", "バイヤー向けパーソナライズドメール作成", "見本市・展示会との連携戦略立案"] },
    { title: "売上最大化・継続支援", text: "初受注後も継続的なデータ分析とPDCAで、リピート注文と売上拡大を追求します。", items: ["月次パフォーマンスレポートと改善提案", "プロモーション・セール戦略の立案", "バイヤーとのリレーション構築サポート", "新商品ローンチ戦略のアドバイス"] },
    { title: "物流・オペレーション構築", text: "海外への発送方法から倉庫活用まで、運用コストを最小化する物流体制を設計します。", items: ["国際配送パートナーの選定サポート", "現地3PLウェアハウスの活用提案", "関税・輸入規制に関する基礎情報提供", "発送ルールとFaire要件のすり合わせ"] },
    { title: "規制・契約・法務サポート", text: "海外取引に必要な契約・法務・知財に関する基礎知識を提供し、安全な取引環境を整えます。", items: ["卸取引条件・返品ポリシーの設計", "商標・知財の基礎情報提供", "各国の消費者安全規制の基礎情報提供", "専門弁護士・会計士へのリファーラル"] },
    { title: "ブランドローカライゼーション", text: "日本発ブランドの魅力を、海外のバイヤーとエンドユーザーに伝わる形で届けます。", items: ["ブランドポジショニングの再設計", "英語コピーライティング・翻訳サービス", "海外市場に向けたSNS戦略提案", "競合他社ベンチマーク分析"] },
  ];

  const steps = [
    { title: "無料相談・ヒアリング", text: "ブランドの現状・目標・リソースを丁寧にヒアリング。Faireが最適かを判断します。" },
    { title: "戦略立案・プラン提案", text: "ターゲット市場・価格設計・出品戦略・物流プランを策定し、ロードマップを提示します。" },
    { title: "アカウント立ち上げ", text: "Faireアカウントの開設・最適化を実施。英語コンテンツ作成も並行して進めます。" },
    { title: "バイヤー開拓・初受注", text: "ターゲット小売店へのアウトリーチを展開。初回サンプル提案から受注獲得まで伴走します。" },
    { title: "継続的な売上拡大", text: "データ分析・改善・新バイヤー開拓を継続。安定した卸収益基盤の構築を目指します。" },
  ];

  const fit = [
    { title: "向いているブランド", items: ["海外の小売店に商品を置きたいが、何から始めればよいかわからない", "展示会（NY NOW・アメリカンメード等）に出展したが、継続的なバイヤー獲得に苦戦している", "英語でのコミュニケーションや交渉に不安がある"] },
    { title: "始める前に確認したいこと", items: ["海外への輸出・発送が可能な商品であること（食品・化粧品等は、国ごとの規制確認が必要）", "卸価格での提供が可能な粗利構造があること（目安：上代の40〜50%が卸価格）", "サンプル提供やスモールロットでの初回対応が可能であること"] },
  ];

  const faqs = [
    { q: "Faireへの出品に初期費用はかかりますか？", a: "Faire自体への出品・掲載は無料です。売上が発生した際にFaireの手数料が引かれる仕組みです。SOMAの支援サービスは別途ご相談のうえ、プランによって費用が発生します。まずは無料相談でご状況をお聞かせください。" },
    { q: "英語が得意でなくても大丈夫ですか？", a: "はい、問題ありません。SOMAでは英語でのブランドコンテンツ作成・バイヤーとのコミュニケーション文章作成を支援します。バイヤーとの日常的なやりとりについても、テンプレートや翻訳サポートを提供しますので、英語力がなくても安心してご参加いただけます。" },
    { q: "どんな商品カテゴリが向いていますか？", a: "Faireでは、アパレル・アクセサリー・ホームグッズ・文具・コスメ・食品・おもちゃ・アート等、幅広いカテゴリが活発に取引されています。特に独自性のあるデザインや日本的なストーリーを持つブランドは、海外のセレクトショップのバイヤーから関心を集めやすい傾向があります。" },
    { q: "初受注まで、どのくらいの期間がかかりますか？", a: "準備状況やブランドの特性によりますが、SOMAの支援のもとで最短1〜3ヶ月での初受注獲得を目標にしています。ブランドの英語コンテンツやサンプルが準備できているほど、スタートダッシュが早くなります。まずは無料相談でリアルなスケジュールをご確認ください。" },
    { q: "海外への発送・物流はどうすればよいですか？", a: "日本からの国際発送（DHL・FedEx・EMS等）から始めるケースが多いですが、売上が安定してきたら現地の3PLウェアハウス（外部倉庫）を活用することで、配送コストと時間を抑えられる場合があります。SOMAでは、ブランドの規模に合わせた最適な物流体制の構築をサポートします。" },
    { q: "すでにFaireアカウントを持っていますが支援を受けられますか？", a: "もちろんです。既存アカウントの診断・改善から入ることも可能です。「アカウントはあるが受注が取れない」「出品はしているがバイヤーからの反応がない」といったご相談も多く承っておりますので、お気軽にご連絡ください。" },
  ];

  const navLinks = [["#cases", "出店事例"], ["#why", "なぜSOMA"], ["#about", "Faireとは"], ["#services", "サービス"], ["#faq", "FAQ"], ["/crowdfunding", "海外クラファン"], ["/cross-border-ec", "越境EC"]];

  return (
    <div className="fx">
      <style>{`
        .fx { font-family: "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic UI", "Yu Gothic", Meiryo, sans-serif; color: ${INK}; background: ${PAPER}; font-size: 16px; line-height: 1.9; -webkit-font-smoothing: antialiased; }
        .fx h1, .fx h2, .fx h3 { font-family: "Hiragino Mincho ProN", "Yu Mincho", "YuMincho", "Noto Serif JP", "Noto Serif CJK JP", "BIZ UDPMincho", serif; font-weight: 800; margin: 0; color: ${INK}; text-wrap: balance; }
        .fx p { margin: 0; }
        .fx ul { list-style: none; padding: 0; margin: 0; }
        .fx a { color: inherit; }
        .fx a:focus-visible, .fx button:focus-visible, .fx summary:focus-visible, .fx input:focus-visible, .fx select:focus-visible, .fx textarea:focus-visible { outline: 2px solid ${VERM}; outline-offset: 3px; }
        .fx-dark a:focus-visible, .fx-dark button:focus-visible, .fx-dark input:focus-visible, .fx-dark select:focus-visible, .fx-dark textarea:focus-visible { outline-color: #fff; }
        .fx-wrap { max-width: 1100px; margin: 0 auto; padding: 0 60px; }
        .fx-sec { padding: 112px 0; border-top: 1px solid ${RULE}; scroll-margin-top: 68px; }
        .fx-alt { background: ${PAPER2}; }
        .fx-h2 { font-size: clamp(26px, 3.4vw, 40px); line-height: 1.4; margin-bottom: 20px; }
        .fx-lead { color: ${SUB}; max-width: 640px; margin-bottom: 48px; }
        .fx-rule { border-top: 1px solid ${RULE}; }
        .fx-btn { display: inline-flex; align-items: center; justify-content: center; background: ${VERM}; color: #fff !important; padding: 14px 32px; min-height: 48px; border-radius: 2px; border: none; font-size: 16px; font-weight: 700; letter-spacing: 0.04em; text-decoration: none; cursor: pointer; font-family: inherit; }
        .fx-btn:hover { background: #9C3917; }
        .fx-nav { position: fixed; top: 0; left: 0; right: 0; z-index: 100; height: 68px; background: ${PAPER}; border-bottom: 1px solid ${RULE}; }
        .fx-nav-in { max-width: 1100px; height: 100%; margin: 0 auto; padding: 0 60px; display: flex; align-items: center; justify-content: space-between; gap: 24px; }
        .fx-nav-links { display: flex; align-items: center; gap: 24px; }
        .fx-nav-links a { font-size: 14px; text-decoration: none; min-height: 0; color: ${INK}; white-space: nowrap; }
        .fx-nav-links a:hover { text-decoration: underline; text-underline-offset: 6px; }
        .fx-nav .fx-btn { padding: 8px 20px; min-height: 44px; font-size: 14px; }
        .fx-hero { padding: 148px 0 96px; }
        .fx-hero-grid { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 72px; align-items: center; }
        .fx-hero h1 { font-size: clamp(32px, 4.6vw, 58px); line-height: 1.35; letter-spacing: -0.01em; margin-bottom: 28px; }
        .fx-case { display: grid; grid-template-columns: 180px 1fr 1.2fr auto; gap: 40px; align-items: center; padding: 32px 0; border-top: 1px solid ${RULE}; text-decoration: none; color: inherit; }
        .fx-case:last-child { border-bottom: 1px solid ${RULE}; }
        .fx-case:hover .fx-case-name { text-decoration: underline; text-underline-offset: 6px; }
        .fx-why { display: grid; grid-template-columns: 0.9fr 1.1fr; gap: 72px; align-items: start; }
        .fx-why .fx-h2 { font-size: clamp(22px, 2.6vw, 32px); }
        .fx-reasons li { padding: 24px 0; border-top: 1px solid ${RULE}; }
        .fx-faire-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; }
        .fx-faire-3 > div { border-top: 1px solid ${INK}; padding-top: 20px; }
        .fx-svc { display: grid; grid-template-columns: 300px 1fr; gap: 48px; padding: 32px 0; border-top: 1px solid ${RULE}; }
        .fx-svc:last-child { border-bottom: 1px solid ${RULE}; }
        .fx-items { display: flex; flex-wrap: wrap; color: ${SUB}; }
        .fx-items li { display: inline-block; }
        .fx-items li:not(:last-child)::after { content: "／"; margin: 0 0.6em; }
        .fx-step { display: grid; grid-template-columns: 56px 1fr; gap: 24px; padding: 24px 0; border-top: 1px solid ${RULE}; }
        .fx-step:last-child { border-bottom: 1px solid ${RULE}; }
        .fx-fit { display: grid; grid-template-columns: 1fr 1fr; gap: 72px; }
        .fx-fit li { padding: 16px 0; border-top: 1px solid ${RULE}; }
        .fx-faq details { border-top: 1px solid ${RULE}; }
        .fx-faq details:last-child { border-bottom: 1px solid ${RULE}; }
        .fx-faq summary { cursor: pointer; list-style: none; padding: 24px 40px 24px 0; font-weight: 700; position: relative; }
        .fx-faq summary::-webkit-details-marker { display: none; }
        .fx-faq summary::after { content: "+"; position: absolute; right: 8px; top: 50%; transform: translateY(-50%); font-size: 24px; font-weight: 400; }
        .fx-faq details[open] summary::after { content: "−"; }
        .fx-dark { background: ${DEEP}; color: #fff; }
        .fx-dark h2 { color: #fff; }
        .fx-form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        .fx-input { width: 100%; background: #fff; border: 1px solid #B8C0C6; color: ${INK}; padding: 12px 16px; border-radius: 2px; font-size: 16px; font-family: inherit; min-height: 48px; box-sizing: border-box; }
        .fx-sr { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
        @media (max-width: 900px) {
          .fx-nav-links a:not(.fx-btn) { display: none; }
          .fx-wrap, .fx-nav-in { padding: 0 24px; }
          .fx-sec { padding: 72px 0; }
          .fx-hero { padding: 108px 0 64px; }
          .fx-hero-grid { grid-template-columns: 1fr; gap: 40px; }
          .fx-case { grid-template-columns: 1fr; gap: 16px; padding: 28px 0; }
          .fx-why { grid-template-columns: 1fr; gap: 40px; }
          .fx-faire-3 { grid-template-columns: 1fr; gap: 28px; }
          .fx-svc { grid-template-columns: 1fr; gap: 12px; }
          .fx-fit { grid-template-columns: 1fr; gap: 40px; }
          .fx-form-row { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* ── NAV ── */}
      <nav className="fx-nav" aria-label="ページ内メニュー">
        <div className="fx-nav-in">
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: "12px", textDecoration: "none" }}>
            <Image src="/images/logo.jpg" alt="SOMA" width={36} height={36} style={{ width: "36px", height: "36px" }} />
            <span style={{ fontSize: "14px", color: SUB }}>× Faire</span>
          </Link>
          <div className="fx-nav-links">
            {navLinks.map(([href, label]) => (
              <a key={href} href={href}>{label}</a>
            ))}
            <a href="#contact" className="fx-btn">無料で相談する</a>
          </div>
        </div>
      </nav>

      <main>
        {/* ── HERO ── */}
        <section id="top" className="fx-hero">
          <div className="fx-wrap">
            <div className="fx-hero-grid">
              <div>
                <h1>
                  世界の小売市場へ、<br />
                  Faireで<br />最速入口を。
                </h1>
                <p style={{ color: SUB, maxWidth: "520px", marginBottom: "40px" }}>
                  日本からのFaire出店を、先頭に立って支援します。出店準備から小売店への営業まで、私たちが伴走します。
                </p>
                <a href="#contact" className="fx-btn">無料で相談する</a>
              </div>
              <figure style={{ margin: 0 }}>
                <Image src="/images/naito_front.jpg" alt="SOMA株式会社 代表取締役 内藤 拓馬" width={697} height={766} priority style={{ width: "100%", maxWidth: "400px", height: "auto", display: "block" }} />
                <figcaption style={{ marginTop: "16px", fontSize: "14px", color: SUB, lineHeight: 1.7 }}>
                  担当　<strong style={{ color: INK }}>代表取締役　内藤 拓馬</strong>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ── 出店事例（台帳）── */}
        <section id="cases" className="fx-sec" aria-labelledby="cases-heading">
          <div className="fx-wrap">
            <h2 id="cases-heading" className="fx-h2">Faireで展開中の出店事例</h2>
            <p className="fx-lead">SOMAがFaireへの出店支援や、小売店への営業をお手伝いしているブランドの、実際のショップです。各ページもあわせてご覧ください。</p>
            <div>
              {cases.map((c, i) => (
                <a key={c.name} href={c.url} target="_blank" rel="noopener noreferrer" className="fx-case" aria-labelledby={`case-${i}-name case-${i}-cta`}>
                  <Image src={c.image} alt="" width={432} height={432} style={{ width: "180px", height: "180px", objectFit: "cover", display: "block", background: PAPER2 }} />
                  <div>
                    <h3 id={`case-${i}-name`} lang="en" className="fx-case-name" style={{ fontSize: "20px", lineHeight: 1.5, marginBottom: "6px" }}>{c.name}</h3>
                    <p style={{ fontSize: "14px", color: SUB }}>{c.category}</p>
                  </div>
                  <ul role="list" style={{ fontSize: "14px", color: SUB, lineHeight: 1.7 }}>
                    {c.products.map(p => (
                      <li key={p} lang="en" style={{ padding: "2px 0" }}>{p}</li>
                    ))}
                  </ul>
                  <span id={`case-${i}-cta`} style={{ color: VERM, fontWeight: 700, whiteSpace: "nowrap" }}>
                    Faireで見る<span aria-hidden="true"> ↗</span><span className="fx-sr">（新しいタブで開きます）</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ── なぜSOMAか（内藤さん）── */}
        <section id="why" className="fx-sec fx-alt" aria-labelledby="why-heading">
          <div className="fx-wrap">
            <div className="fx-why">
              <figure style={{ margin: 0 }}>
                <Image src="/images/naito_strategy1.jpg" alt="打ち合わせで話す内藤 拓馬" width={1477} height={1108} style={{ width: "100%", height: "auto", display: "block" }} />
                <figcaption style={{ marginTop: "16px", fontSize: "14px", color: SUB, lineHeight: 1.8 }}>
                  <strong style={{ color: INK }}>内藤 拓馬　代表取締役</strong><br />
                  サンフランシスコの大学でホスピタリティマネジメントを専攻・卒業。米国企業でマネージャーを経験後、帰国しSOMA LLCを設立。クラウドファンディングを活用し、日本と海外を繋ぐサポートを行う。
                </figcaption>
              </figure>
              <div>
                <h2 id="why-heading" className="fx-h2" style={{ marginBottom: "24px" }}>
                  日本からのFaire出店は、<br />まだ始まったばかり。<br />私たちは、その先頭にいます。
                </h2>
                <p style={{ color: SUB, marginBottom: "32px" }}>
                  Faireは、世界の小売店とブランドが直接取引できる卸のプラットフォームです。北米に加えて、欧州やオーストラリアなどにも広がっています。ただ、日本から出店しているブランドは、まだほとんどありません。SOMAは、その出店を先頭で支援している会社として、立ち上げから小売店への営業まで、ブランドに伴走します。
                </p>
                <ul role="list" className="fx-reasons">
                  {reasons.map(r => (
                    <li key={r.title}>
                      <h3 style={{ fontSize: "18px", lineHeight: 1.5, marginBottom: "6px" }}>{r.title}</h3>
                      <p style={{ color: SUB }}>{r.text}</p>
                    </li>
                  ))}
                </ul>
                <p style={{ fontSize: "14px", color: SUB, marginTop: "24px" }}>※Faireの手数料は、売上に応じて別途かかります。</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Faireとは ── */}
        <section id="about" className="fx-sec" aria-labelledby="about-heading">
          <div className="fx-wrap">
            <h2 id="about-heading" className="fx-h2">世界の小売店とつながる、卸取引プラットフォーム</h2>
            <p className="fx-lead">
              Faireは、世界中のブランドと独立系小売店をつなぐB2B卸売マーケットプレイスです。バイヤーが直接あなたのブランドを発見し、注文が入るまで費用は一切かかりません。展示会に行かずとも、オンライン上で卸取引が完結します。
            </p>
            <div className="fx-faire-3">
              {faireFacts.map(f => (
                <div key={f.title}>
                  <h3 style={{ fontSize: "18px", lineHeight: 1.5, marginBottom: "8px" }}>{f.title}</h3>
                  <p style={{ color: SUB }}>{f.text}</p>
                </div>
              ))}
            </div>
            <p style={{ fontSize: "14px", color: SUB, marginTop: "32px" }}>約35の市場で展開（2025年8月時点・Faire発表）</p>
          </div>
        </section>

        {/* ── SOMAがやること ── */}
        <section id="services" className="fx-sec fx-alt" aria-labelledby="services-heading">
          <div className="fx-wrap">
            <h2 id="services-heading" className="fx-h2">SOMAがやること</h2>
            <p className="fx-lead">アカウント開設から初受注、そして継続的な売上成長まで。海外市場への出店と営業の支援を、一気通貫でサポートします。</p>
            <div>
              {services.map(s => (
                <div key={s.title} className="fx-svc">
                  <h3 style={{ fontSize: "20px", lineHeight: 1.5 }}>{s.title}</h3>
                  <div>
                    <p style={{ marginBottom: "8px" }}>{s.text}</p>
                    <ul role="list" className="fx-items">{s.items.map(i => <li key={i}>{i}</li>)}</ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── ご支援の流れ ── */}
        <section id="process" className="fx-sec" aria-labelledby="process-heading">
          <div className="fx-wrap">
            <h2 id="process-heading" className="fx-h2" style={{ marginBottom: "48px" }}>ご支援の流れ</h2>
            <ol style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {steps.map((s, i) => (
                <li key={s.title} className="fx-step">
                  <span aria-hidden="true" style={{ fontFamily: "inherit", fontSize: "28px", fontWeight: 800, lineHeight: 1.3 }}>{i + 1}</span>
                  <div>
                    <h3 style={{ fontSize: "18px", lineHeight: 1.5, marginBottom: "4px" }}>{s.title}</h3>
                    <p style={{ color: SUB }}>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ── 向いているブランド ── */}
        <section id="fit" className="fx-sec fx-alt" aria-labelledby="fit-heading">
          <div className="fx-wrap">
            <h2 id="fit-heading" className="fx-h2" style={{ marginBottom: "48px" }}>こんなブランドと進めたい</h2>
            <div className="fx-fit">
              {fit.map(f => (
                <div key={f.title}>
                  <h3 style={{ fontSize: "20px", lineHeight: 1.5, marginBottom: "16px" }}>{f.title}</h3>
                  <ul role="list">
                    {f.items.map(item => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section id="faq" className="fx-sec" aria-labelledby="faq-heading">
          <div className="fx-wrap" style={{ maxWidth: "820px" }}>
            <h2 id="faq-heading" className="fx-h2" style={{ marginBottom: "40px" }}>よくあるご質問</h2>
            <div className="fx-faq">
              {faqs.map(faq => (
                <details key={faq.q}>
                  <summary>{faq.q}</summary>
                  <p style={{ color: SUB, padding: "0 0 28px" }}>{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── 問い合わせ（暗面）── */}
        <section id="contact" className="fx-sec fx-dark" aria-labelledby="contact-heading" style={{ borderTop: "none" }}>
          <div className="fx-wrap" style={{ maxWidth: "720px" }}>
            <h2 id="contact-heading" className="fx-h2">まず、無料相談から始めませんか。</h2>
            <p style={{ color: "#B8C0C6", marginBottom: "40px" }}>
              ご状況をお聞かせいただいた上で、Faireが貴社に合うかどうかも含め、正直にアドバイスします。費用・契約の義務は一切ありません。
            </p>

            {submitted ? (
              <div role="status" style={{ border: "1px solid #5C6B76", padding: "40px" }}>
                <p style={{ fontSize: "20px", fontWeight: 700, marginBottom: "8px" }}>送信完了</p>
                <p style={{ color: "#B8C0C6" }}>2営業日以内にご連絡いたします。</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <div className="fx-form-row">
                  <input className="fx-input" type="text" name="name" placeholder="ご担当者名 *" aria-label="ご担当者名" required autoComplete="name" />
                  <input className="fx-input" type="text" name="company" placeholder="会社名・ブランド名 *" aria-label="会社名・ブランド名" required autoComplete="organization" />
                </div>
                <div className="fx-form-row">
                  <input className="fx-input" type="email" name="email" placeholder="メールアドレス *" aria-label="メールアドレス" required autoComplete="email" />
                  <select className="fx-input" name="topic" defaultValue="" aria-label="お問い合わせ種別">
                    <option value="" disabled>お問い合わせ種別</option>
                    <option>海外小売店向け卸売販売について相談したい</option>
                    <option>Faire活用について相談したい</option>
                    <option>アカウント改善について相談したい</option>
                    <option>その他</option>
                  </select>
                </div>
                <select className="fx-input" name="category" defaultValue="" aria-label="商品カテゴリ">
                  <option value="" disabled>商品カテゴリを選択してください</option>
                  <option>ファッション・アパレル</option>
                  <option>アクセサリー・ジュエリー</option>
                  <option>ホームグッズ・インテリア</option>
                  <option>コスメ・スキンケア</option>
                  <option>食品・飲料</option>
                  <option>文具・紙製品</option>
                  <option>おもちゃ・キッズ</option>
                  <option>アート・クラフト</option>
                  <option>その他</option>
                </select>
                <select className="fx-input" name="experience" defaultValue="" aria-label="Faireのご経験">
                  <option value="" disabled>Faireのご経験を教えてください</option>
                  <option>Faireを知らなかった</option>
                  <option>知っているが未登録</option>
                  <option>登録済み・未受注</option>
                  <option>登録済み・受注経験あり</option>
                </select>
                <textarea className="fx-input" name="detail" placeholder="ご相談内容・現状を簡単にお知らせください（任意）" aria-label="ご相談内容" rows={4} style={{ resize: "vertical" }} />
                <button type="submit" disabled={sending} className="fx-btn" style={{ opacity: sending ? 0.7 : 1, cursor: sending ? "not-allowed" : "pointer", marginTop: "8px" }}>
                  {sending ? "送信中..." : "無料で相談する"}
                </button>
                <p style={{ fontSize: "14px", color: "#B8C0C6" }}>
                  通常2営業日以内にご返信いたします。情報は厳重に管理し、第三者に提供することはありません。
                </p>
              </form>
            )}
          </div>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer className="fx-dark" style={{ borderTop: "1px solid #1E3341", padding: "48px 0 40px" }}>
        <div className="fx-wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
          <div>
            <Link href="/" style={{ fontSize: "20px", fontWeight: 800, color: "#fff", textDecoration: "none", letterSpacing: "0.05em" }}>SOMA</Link>
            <p style={{ fontSize: "14px", color: "#B8C0C6", marginTop: "8px" }}>海外市場への卸販売開拓を、先頭に立って支援します。</p>
            <div style={{ display: "flex", gap: "24px", marginTop: "16px" }}>
              {[["/", "ホーム"], ["/blog", "ブログ"]].map(([href, label]) => (
                <Link key={href} href={href} style={{ fontSize: "14px", color: "#B8C0C6", minHeight: 0 }}>{label}</Link>
              ))}
            </div>
          </div>
          <p style={{ fontSize: "13px", color: "#B8C0C6" }}>© {new Date().getFullYear()} SOMA株式会社. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
