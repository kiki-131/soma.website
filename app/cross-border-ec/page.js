import LpStyle from "../components/lp/LpStyle";
import LpNav from "../components/lp/LpNav";
import LpFooter from "../components/lp/LpFooter";
import LpContact from "../components/lp/LpContact";
import LpServices from "../components/lp/LpServices";
import LpFlow from "../components/lp/LpFlow";
import { SUB } from "../components/lp/lpStyles";

// デザインは Faire LP と共通（app/components/lp/）。デザイン会議（2026-11-22）の決定に沿う。
// 読みやすさ会議の決定：同じことを2回言わない／サービスは見出し＋1文（項目は折りたたみ）／流れ・3つの形は図と表で見せる。
// 越境ECのページには、いまのところ使える自社の実績・写真の素材がないため、文字と罫線だけで組む（素材ができたら追加する）。

const navLinks = [["#about", "越境ECとは"], ["#forms", "3つの形"], ["#services", "サービス"], ["#faq", "FAQ"], ["/faire", "Faire卸販売"], ["/crowdfunding", "海外クラファン"]];

const points = [
  { title: "世界の巨大市場へ直接アクセス", text: "ECなら、世界中の顧客に商品を直接届けられます。" },
  { title: "現地拠点なしで低コストに始められる", text: "現地法人や実店舗なしで始められ、初期投資を抑えられます。" },
  { title: "24時間販売でき、顧客が資産になる", text: "時差を問わず購入され、購入データやファンが自社に蓄積します。" },
];

const forms = [
  { title: "自社EC（Shopify等）", text: "多言語・多通貨に対応でき、顧客データやファンを自社資産にできます。", fit: "ブランドの世界観を保ちながら、長期的にファンを育てたい" },
  { title: "マーケットプレイス（Amazon等）", text: "大きな集客のある巨大モールに出品。既存の集客力を借りて、早く立ち上げられます。", fit: "まず集客のある場所で、早く売上を立てたい" },
  { title: "各国モール（地域特化）", text: "台湾・東南アジアなど、地域に強いモールへ出店。現地の習慣や決済に合わせて深掘りできます。", fit: "特定の国・地域で確実に根を張りたい" },
];

const services = [
  { title: "戦略・市場設計", text: "狙う国・チャネル・価格を整理し、ロードマップを描きます。", items: ["ターゲット市場・顧客の選定", "販売チャネル設計（自社EC / モール）", "価格・送料・粗利の設計", "競合・ベンチマーク分析"] },
  { title: "ECサイト構築", text: "多言語・多通貨のECサイトを構築します。", items: ["Shopify等でのストア構築", "多言語・多通貨・海外決済対応", "ブランドに合わせたデザイン", "商品ページ・LPの最適化"] },
  { title: "海外向け集客・マーケ", text: "現地の検索・SNS・広告で、継続的なアクセスを生み出します。", items: ["海外SEO・コンテンツ設計", "SNS・インフルエンサー活用", "広告運用（Meta / Google等）", "メール・CRM施策"] },
  { title: "モール出店支援", text: "Amazonや各国モールへの出店・運用を代行します。", items: ["Amazon等への出店・最適化", "各国モールへの展開", "商品登録・在庫連携", "レビュー・評価対策"] },
  { title: "運用・物流・CS", text: "受注から顧客対応、国際配送まで、運用設計を支えます。", items: ["受注・在庫オペレーション設計", "国際配送・3PL倉庫の活用", "返品・問い合わせ対応の設計", "多言語カスタマーサポート"] },
  { title: "ローカライゼーション", text: "日本ブランドの魅力が現地の顧客に伝わるよう、翻訳・編集します。", items: ["英語・多言語コピーライティング", "ブランドストーリーの再設計", "現地文化に合わせた表現調整", "商品写真・ビジュアル監修"] },
];

const steps = [
  { title: "無料相談・ヒアリング", text: "現状を伺い、越境ECが合うかを判断します。" },
  { title: "戦略立案・プラン提案", text: "市場・チャネル・価格・集客のプランを示します。" },
  { title: "ECサイト構築・準備", text: "サイト、多言語コンテンツ、物流・決済を並行して整えます。" },
  { title: "販売開始・集客", text: "ストアを公開し、最初の注文まで伴走します。" },
  { title: "継続的な売上拡大", text: "データを見て改善し、チャネルを広げます。" },
];

const fit = [
  { title: "向いているブランド", items: ["海外に売りたいが、ECの始め方がわからない", "海外クラファンの後、継続的な販路をつくりたい", "国内ECや卸は軌道に乗り、次は海外を考えている"] },
  { title: "始める前に確認したいこと", items: ["海外へ輸出・発送できる商品であること（食品・化粧品等は規制確認が必要）", "海外向けの価格・送料を踏まえた粗利があること", "ブランドの写真・概要など、基本的な素材が準備できること"] },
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
              越境ECは、自社ECやAmazon・各国モールを通じて、日本にいながら海外の顧客に直接販売する仕組みです。現地法人や実店舗は要りません。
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

        {/* ── 3つの形（表）── */}
        <section id="forms" className="fx-sec" aria-labelledby="forms-heading">
          <div className="fx-wrap">
            <h2 id="forms-heading" className="fx-h2">代表的な3つの形</h2>
            <p className="fx-lead">越境ECには3つの形があります。状況に合わせて組み合わせます。</p>
            <div className="fx-table-wrap" tabIndex={0} role="region" aria-label="3つの形の比較表（横にスクロールできます）">
              <table className="fx-table" style={{ minWidth: "640px" }}>
                <caption className="fx-sr">越境ECの3つの形の比較</caption>
                <thead>
                  <tr>
                    <th scope="col">形</th>
                    <th scope="col">特徴</th>
                    <th scope="col">向いているケース</th>
                  </tr>
                </thead>
                <tbody>
                  {forms.map(f => (
                    <tr key={f.title}>
                      <th scope="row">{f.title}</th>
                      <td>{f.text}</td>
                      <td>{f.fit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ── サービス ── */}
        <section id="services" className="fx-sec fx-alt" aria-labelledby="services-heading">
          <div className="fx-wrap">
            <h2 id="services-heading" className="fx-h2">SOMAの越境EC運営支援サービス</h2>
            <p className="fx-lead">サイトをつくって終わり、ではありません。戦略から構築・集客・運用・物流まで、海外販売の実務に伴走します。</p>
            <LpServices services={services} />
          </div>
        </section>

        {/* ── ご支援の流れ（図）── */}
        <section id="process" className="fx-sec" aria-labelledby="process-heading">
          <div className="fx-wrap">
            <h2 id="process-heading" className="fx-h2">ご支援の流れ</h2>
            <p className="fx-lead">無料相談から販売開始まで、戦略設計と実務を一気通貫で進めます。</p>
            <LpFlow steps={steps} />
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
          lead="越境ECが合うかも含め、正直にお答えします。相談は無料で、契約の義務もありません。"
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
