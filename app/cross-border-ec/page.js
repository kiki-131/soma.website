import LpStyle from "../components/lp/LpStyle";
import LpNav from "../components/lp/LpNav";
import LpFooter from "../components/lp/LpFooter";
import LpContact from "../components/lp/LpContact";
import { SUB } from "../components/lp/lpStyles";

// デザインは Faire LP と共通（app/components/lp/）。デザイン会議（2026-11-22）の決定に沿う。
// 越境ECのページには、いまのところ使える自社の実績・写真の素材がないため、文字と罫線だけで組む（素材ができたら追加する）。

const navLinks = [["#about", "越境ECとは"], ["#forms", "3つの形"], ["#services", "サービス"], ["#faq", "FAQ"], ["/faire", "Faire卸販売"], ["/crowdfunding", "海外クラファン"]];

const points = [
  { title: "世界の巨大市場へ直接アクセス", text: "国内市場が縮小するなかでも、海外には広大な購買層が広がっています。ECなら地理的な制約なく、世界中の顧客へ商品を届けられます。" },
  { title: "現地拠点なしで低コストに始められる", text: "現地法人や実店舗を構えずに海外販売をスタート。初期投資を抑えながら、海外市場の手応えを確かめて拡大できます。" },
  { title: "24時間販売でき、顧客が資産になる", text: "時差に関係なくいつでも購入され、購入データやファンが自社に蓄積。クラファンで得た反応を継続的な売上に変える受け皿になります。" },
];

const forms = [
  { title: "自社EC（Shopify等）", text: "自社ブランドのECサイトを構築・運営。多言語・多通貨に対応でき、顧客データやファンを自社資産として蓄積できます。", fit: "ブランドの世界観を保ちながら、長期的にファンを育てたい" },
  { title: "マーケットプレイス（Amazon等）", text: "すでに大きな集客のある巨大モールに出品。立ち上げが比較的早く、既存の集客力を借りて販売できます。", fit: "まずは集客のある場所で、早く売上を立てたい" },
  { title: "各国モール（地域特化）", text: "台湾・東南アジアなど地域に強いモールへ出店。現地の利用習慣や決済に最適化し、特定市場を深掘りできます。", fit: "特定の国・地域で確実に根を張りたい" },
];

const services = [
  { title: "戦略・市場設計", text: "狙う国・販売チャネル・価格を整理し、勝ち筋となるロードマップを描きます。", items: ["ターゲット市場・顧客の選定", "販売チャネル設計（自社EC / モール）", "価格・送料・粗利の設計", "競合・ベンチマーク分析"] },
  { title: "ECサイト構築", text: "Shopify等を用いた多言語・多通貨対応のECサイトを構築します。", items: ["Shopify等でのストア構築", "多言語・多通貨・海外決済対応", "ブランドに合わせたデザイン", "商品ページ・LPの最適化"] },
  { title: "海外向け集客・マーケ", text: "現地の検索・SNS・広告に合わせた集客で、継続的なアクセスを生み出します。", items: ["海外SEO・コンテンツ設計", "SNS・インフルエンサー活用", "広告運用（Meta / Google等）", "メール・CRM施策"] },
  { title: "モール出店支援", text: "Amazonや各国モールへの出店・運用を代行し、集客力のある販路を確保します。", items: ["Amazon等への出店・最適化", "各国モールへの展開", "商品登録・在庫連携", "レビュー・評価対策"] },
  { title: "運用・物流・CS", text: "受注からカスタマー対応、国際配送まわりの運用設計をサポートします。", items: ["受注・在庫オペレーション設計", "国際配送・3PL倉庫の活用", "返品・問い合わせ対応の設計", "多言語カスタマーサポート"] },
  { title: "ローカライゼーション", text: "日本ブランドの魅力を、現地の顧客に最適な形で伝わるよう翻訳・編集します。", items: ["英語・多言語コピーライティング", "ブランドストーリーの再設計", "現地文化に合わせた表現調整", "商品写真・ビジュアル監修"] },
];

const steps = [
  { title: "無料相談・ヒアリング", text: "ブランドの現状・目標・リソースを丁寧にヒアリングし、越境ECが最適かを判断します。" },
  { title: "戦略立案・プラン提案", text: "狙う市場・チャネル・価格・集客プランを策定し、ロードマップを提示します。" },
  { title: "ECサイト構築・準備", text: "ECサイトの構築と多言語コンテンツ作成、物流・決済まわりを並行して整えます。" },
  { title: "販売開始・集客", text: "ストアを公開し、海外向けの集客を展開。最初の注文獲得まで伴走します。" },
  { title: "継続的な売上拡大", text: "データ分析・改善・チャネル拡大を継続し、安定した海外売上の基盤を構築します。" },
];

const fit = [
  { title: "向いているブランド", items: ["海外に商品を売りたいが、ECの始め方がわからない", "海外クラウドファンディングの後、継続的な販路をつくりたい", "国内ECや卸は軌道に乗っており、次は海外展開を考えている"] },
  { title: "始める前に確認したいこと", items: ["海外への輸出・発送が可能な商品であること（食品・化粧品等は規制確認が必要）", "海外向けの価格・送料を踏まえた粗利構造があること", "ブランドの写真・概要など、基本的な素材が準備できること"] },
];

const faqs = [
  { q: "越境ECを始めるのに初期費用はかかりますか？", a: "SOMAの越境EC運営支援は、初期費用¥0でスタートできます（※適用には条件があります。担当者にご相談ください）。ECサイトの構築・運用にかかる実費や、各プラットフォームの手数料については、ご状況に合わせて最適なプランをご提案します。まずは無料相談でご相談ください。" },
  { q: "英語やECの知識がなくても大丈夫ですか？", a: "はい、問題ありません。SOMAが英語のブランドコンテンツ作成・多言語対応・海外向けの集客までサポートします。EC運営の経験がない企業様でも、戦略設計から実務まで伴走しますのでご安心ください。" },
  { q: "自社ECとAmazon、どちらから始めるべきですか？", a: "狙う市場・ブランドの状況・スピード感によって最適解は変わります。世界観を保ちながらファンを育てたい場合は自社EC（Shopify等）、既存の集客を借りて早く売上を立てたい場合はAmazon等のマーケットプレイスが向いています。無料相談で、貴社に合った組み合わせをご提案します。" },
  { q: "海外クラウドファンディングをやった後でも活用できますか？", a: "はい、むしろ相性が良い組み合わせです。クラファンで得た反応・実績・ファンを、越境ECという「継続的に売れる受け皿」につなげることで、一過性で終わらせずに売上を伸ばしていけます。" },
  { q: "海外への発送・決済はどうすればよいですか？", a: "日本からの国際発送（DHL・FedEx・EMS等）から始めるケースが多く、売上が安定したら現地倉庫（3PL）の活用も可能です。決済も多通貨・海外カード・現地決済手段への対応を含めて設計します。運用全体をSOMAがサポートします。" },
  { q: "どんな商品カテゴリが向いていますか？", a: "アパレル・雑貨・コスメ・食品・ガジェットなど幅広いジャンルで活用されています。特に独自性のあるデザインや日本的なストーリーを持つブランドは、海外の顧客から高い関心を集めやすい傾向があります。まずはお気軽にご相談ください。" },
];

export default function CrossBorderEcPage() {
  return (
    <div className="fx">
      <LpStyle />
      <LpNav links={navLinks} suffix="× 越境EC" />

      <main id="main" tabIndex={-1}>
        {/* ── HERO ── */}
        <section id="top" className="fx-hero">
          <div className="fx-wrap">
            <div className="fx-hero-grid">
              <div>
                <h1>
                  世界の顧客へ、<br />
                  ECで<br />直接、売る。
                </h1>
                <p style={{ color: SUB, maxWidth: "520px", marginBottom: "40px" }}>
                  自社EC・Amazon・各国モールを活用し、日本ブランドの海外販売を、サイト構築から集客・運用まで一気通貫でサポートします。
                </p>
                <a href="#contact" className="fx-btn">無料で相談する</a>
              </div>
              <div style={{ borderTop: "1px solid #14202A", paddingTop: "20px" }}>
                <p style={{ fontWeight: 700 }}>初期費用</p>
                <p className="fx-price-num"><span aria-hidden="true">¥0</span><span className="fx-sr">0円</span></p>
                <p style={{ fontSize: "14px", color: SUB, marginTop: "12px" }}>
                  初期費用¥0で越境ECをスタートできます。まずはお気軽にご相談ください。<br />
                  ※適用には条件があります。担当者にご相談ください。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── 越境ECとは ── */}
        <section id="about" className="fx-sec fx-alt" aria-labelledby="about-heading">
          <div className="fx-wrap">
            <h2 id="about-heading" className="fx-h2">海外へ「直接」売る、継続的な販路とは</h2>
            <p className="fx-lead">
              越境ECとは、自社ECサイトやAmazon・各国モールを通じて、日本にいながら海外の顧客へ商品を直接販売する仕組みです。現地法人や実店舗を持たずに、世界中へ「売り続けられる」のが特徴です。展示会や現地出店をせずとも、オンライン上で販売が完結します。
            </p>
            <div className="fx-cols-3">
              {points.map(p => (
                <div key={p.title}>
                  <h3 style={{ fontSize: "18px", lineHeight: 1.5, marginBottom: "8px" }}>{p.title}</h3>
                  <p style={{ color: SUB }}>{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 3つの形 ── */}
        <section id="forms" className="fx-sec" aria-labelledby="forms-heading">
          <div className="fx-wrap">
            <h2 id="forms-heading" className="fx-h2">代表的な3つの形</h2>
            <p className="fx-lead">越境ECには大きく3つのアプローチがあります。ブランドの状況や狙う市場に合わせて、最適な組み合わせを設計します。</p>
            <div className="fx-cols-3">
              {forms.map(f => (
                <div key={f.title}>
                  <h3 style={{ fontSize: "18px", lineHeight: 1.5, marginBottom: "8px" }}>{f.title}</h3>
                  <p style={{ color: SUB, marginBottom: "16px" }}>{f.text}</p>
                  <p style={{ fontSize: "14px", fontWeight: 700 }}>向いているケース</p>
                  <p style={{ fontSize: "14px", color: SUB }}>{f.fit}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── サービス ── */}
        <section id="services" className="fx-sec fx-alt" aria-labelledby="services-heading">
          <div className="fx-wrap">
            <h2 id="services-heading" className="fx-h2">SOMAの越境EC運営支援サービス</h2>
            <p className="fx-lead">サイトをつくって終わり、ではありません。戦略設計から構築・集客・運用・物流まで、海外販売の実務をまるごと伴走します。</p>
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
            <h2 id="process-heading" className="fx-h2">ご支援の流れ</h2>
            <p className="fx-lead">無料相談から販売開始まで、戦略設計と実務を一気通貫で進めます。</p>
            <ol role="list">
              {steps.map((s, i) => (
                <li key={s.title} className="fx-step">
                  <span aria-hidden="true" style={{ fontSize: "28px", fontWeight: 800, lineHeight: 1.3 }}>{i + 1}</span>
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
                    {f.items.map(item => <li key={item}>{item}</li>)}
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

        <LpContact
          lead="ご状況をお聞かせいただいた上で、越境ECが貴社に合うかどうかも含め、正直にアドバイスします。費用・契約の義務は一切ありません。"
          source="越境EC LP"
          topics={["越境ECの始め方を相談したい", "自社EC（Shopify等）について相談したい", "Amazon・各国モールについて相談したい", "その他"]}
          categories={["ファッション・アパレル", "アクセサリー・ジュエリー", "ホームグッズ・インテリア", "コスメ・スキンケア", "食品・飲料", "文具・紙製品", "ガジェット・家電", "アート・クラフト", "その他"]}
          experienceLabel="越境ECのご経験"
          experiences={["これから検討したい", "自社ECはあるが海外販売は未対応", "すでに海外販売しているが伸び悩んでいる", "海外クラファンの経験がある"]}
        />
      </main>

      <LpFooter tagline="日本のプロダクトを、世界の顧客へ。" />
    </div>
  );
}
