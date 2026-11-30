import LpStyle from "../components/lp/LpStyle";
import LpNav from "../components/lp/LpNav";
import Image from "next/image";
import LpFooter from "../components/lp/LpFooter";
import { SUB } from "../components/lp/lpStyles";

export const metadata = {
  title: '海外クラウドファンディングとは？主要4プラットフォーム解説｜Kickstarter・Indiegogo・zeczec・MyStartr',
  description: '海外クラウドファンディング（海外クラファン）とは何かを、Kickstarter・Indiegogo・zeczec・MyStartrの4プラットフォームを比較しながら分かりやすく解説。日本のものづくり企業が海外市場をテストする際の選び方のポイントも紹介します。',
  alternates: {
    canonical: '/crowdfunding',
  },
};

// デザインは Faire LP と共通（app/components/lp/）。見出し・本文は SEO のため変更せず、見た目だけを新しい体系に合わせた。
const navLinks = [["#basics", "基本"], ["#platforms", "4つのプラットフォーム"], ["#compare", "比較"], ["#choose", "選び方"], ["/faire", "Faire卸販売"], ["/cross-border-ec", "越境EC"]];
const CONTACT_URL = "https://www.soma-jp.net/#contact";

// 海外クラウドファンディングに挑戦した日本の商品の例（案件ページの商品写真。支援額などの数字は載せない）
const examples = [
  { src: "/images/crowdfunding/cap.jpg", w: 567, h: 322, alt: "デニム素材のキャップをかぶった男女" },
  { src: "/images/crowdfunding/pocket.jpg", w: 756, h: 410, alt: "パスポートをバッグのポケットに入れる男性" },
  { src: "/images/crowdfunding/knife.jpg", w: 795, h: 445, alt: "木の板の上に置かれたユーティリティナイフ" },
  { src: "/images/crowdfunding/blanket.jpg", w: 737, h: 414, alt: "ふわふわのブランケットにくるまる女性" },
];

const differences = [
  <>対象市場：日本語圏ではなく、<strong>英語を中心とした世界市場</strong></>,
  <>支援者の期待値：「日本製の品質」や「ユニークなアイデア」に対する評価が高く、<strong>1人あたりの支援額が高くなりやすい</strong></>,
  <>その後の展開：クラファンの実績をもとに、<strong>越境EC・海外小売店・代理店との取引につなげやすい</strong></>,
];

const platforms = [
  {
    name: "Kickstarter（キックスターター）",
    points: ["世界最大級のクラウドファンディングプラットフォーム", "北米・欧州を中心に、世界中のユーザーが利用", <>ガジェット、デザイン雑貨、アートなど、<strong>クリエイティブなプロジェクトが多い</strong></>],
    note: <>「新しい体験」「革新的なプロダクト」「ストーリー性のあるもの」に強く、<strong>“世界のど真ん中”で反応を見たいプロジェクト</strong>に向いています。</>,
  },
  {
    name: "Indiegogo（インディーゴーゴー）",
    points: ["Kickstarter と同じく、北米・欧州を中心に利用される大手", "特にハードウェア・ガジェット系プロジェクトが多い傾向", <>ルールや運用が比較的柔軟で、<strong>継続販売（InDemand）などの機能</strong>もある</>],
    note: <>Kickstarterと比較して、<strong>「プロトタイプ段階のハードウェア系」や「継続的な販売」を視野に入れたいプロジェクト</strong>に適しています。</>,
  },
  {
    name: "zeczec（ゼクゼク）",
    points: ["台湾発のクラウドファンディングプラットフォーム", "デザイン性の高い雑貨、ファッション、フードなどが多く掲載", "台湾ローカルのユーザーに強くリーチできるのが特徴"],
    note: <><strong>「台湾市場でテストマーケティングをしたい日本ブランド」</strong>にとって、現地ユーザーの反応をダイレクトに知ることができる場として活用されています。</>,
  },
  {
    name: "MyStartr（マイスターター）",
    points: ["マレーシアを中心とした東南アジア向けプラットフォーム", "ガジェット、生活雑貨、日用品、サービスなど、幅広いジャンル", "東南アジア市場の価格帯やニーズを意識した運営がポイント"],
    note: <><strong>「東南アジア、とくにマレーシア周辺をターゲットにしたい」</strong>場合に、ローカルユーザーの反応を見られる選択肢のひとつです。</>,
  },
];

const compare = [
  ["Kickstarter", "北米・欧州中心", "ガジェット、デザイン、アート等", "世界最大級。革新性・ストーリー性が重視されやすい", "グローバル市場で新しいプロダクトを試したい"],
  ["Indiegogo", "北米・欧州中心", "ハードウェア、ガジェット", "ルールが比較的柔軟。継続販売機能なども利用しやすい", "ハードウェア系、長めに販売・検証を続けたい"],
  ["zeczec", "台湾", "デザイン雑貨、ファッション、フード", "台湾ローカル色が強く、ファンコミュニティが活発", "台湾市場でのテストマーケティングを行いたい"],
  ["MyStartr", "マレーシア・東南アジア", "ガジェット、生活雑貨、日用品など", "東南アジア向け。ローカル価格帯・文化の理解が重要", "東南アジア市場を意識してプロダクトを試したい"],
];

const choose = [
  {
    title: "どの国・地域を見たいか",
    body: (
      <ul role="list">
        <li>北米・欧州などグローバル全体の反応を見たい → <strong>Kickstarter / Indiegogo</strong></li>
        <li>台湾市場に絞って深くテストしたい → <strong>zeczec</strong></li>
        <li>マレーシアを中心とした東南アジア市場を見たい → <strong>MyStartr</strong></li>
      </ul>
    ),
  },
  {
    title: "自社商品のジャンル・価格帯",
    body: (
      <ul role="list">
        <li>ガジェット・家電・IoT・デバイス系 → <strong>Kickstarter / Indiegogo</strong></li>
        <li>デザイン雑貨・ファッション・ローカルに紐づくフード等 → <strong>zeczec</strong></li>
        <li>生活雑貨・日用品・身近なプロダクト → <strong>MyStartr</strong> も候補に入る場合があります。</li>
      </ul>
    ),
  },
  {
    title: "クラファン後にどう展開したいか",
    body: (
      <>
        <p>越境ECや自社ECにつなげたいのか、海外の小売店・代理店との取引につなげたいのか、あるいは現地法人やパートナーシップを視野に入れているのかによっても、選ぶプラットフォームや組み合わせ方が変わってきます。</p>
        <p style={{ marginTop: "12px", color: SUB }}>実際には、「1つだけ」ではなく、まずは Kickstarter でグローバルな反応を見る、その後、zeczec や MyStartr でローカル市場を深掘りするといった<strong>段階的な展開</strong>を設計するケースもあります。</p>
      </>
    ),
  },
];

export default function CrowdfundingPage() {
  return (
    <div className="fx">
      <LpStyle />
      <LpNav links={navLinks} suffix="× 海外クラファン" ctaHref={CONTACT_URL} />

      <main id="main" tabIndex={-1}>
        {/* Hero / Intro */}
        <section id="top" className="fx-hero">
          <div className="fx-wrap" style={{ maxWidth: "860px" }}>
            {/* 単語の途中で改行されないよう、改行してよい位置を fx-nb（折り返さないまとまり）で区切っている */}
            <h1 style={{ fontSize: "clamp(20px, 6.4vw, 52px)", lineHeight: 1.4, marginBottom: "32px" }}>
              <span className="fx-nb">海外クラウドファンディング</span><span className="fx-nb">とは？</span><br />
              <span style={{ display: "block", marginTop: "12px", fontSize: "clamp(20px, 2.6vw, 30px)", lineHeight: 1.5 }}><span className="fx-nb">日本のものづくりを</span><span className="fx-nb">世界に試せる</span><span className="fx-nb">新しいテストマーケティング</span></span>
            </h1>
            <ul role="list" className="fx-photos" aria-label="海外クラウドファンディングに挑戦した日本の商品の例">
              {examples.map(ex => (
                <li key={ex.src}>
                  <Image src={ex.src} alt={ex.alt} width={ex.w} height={ex.h} sizes="(max-width: 900px) 50vw, 200px" priority />
                </li>
              ))}
            </ul>
            <p style={{ fontSize: "14px", color: SUB, margin: "12px 0 40px" }}>海外クラウドファンディングに挑戦した、日本の商品の例</p>
            <div className="fx-prose">
              <p>
                海外クラウドファンディング（海外クラファン）とは、<strong>Kickstarter・Indiegogo・zeczec・MyStartr</strong> などの「海外向けクラウドファンディングプラットフォーム」を活用し、世界中のユーザーから先行予約・応援購入を集める仕組みです。
              </p>
              <p>
                海外展示会や現地法人設立のように、いきなり大きな投資をするのではなく、<strong>オンライン上で“小さく・早く”海外の反応をテストできる</strong>のが特徴です。
              </p>
              <p>
                このページでは、日本企業が利用しやすい代表的な4つの海外クラウドファンディング、<strong>Kickstarter / Indiegogo / zeczec / MyStartr</strong> の特徴を、分かりやすく整理してご紹介します。
              </p>
            </div>
          </div>
        </section>

        {/* Basic Info */}
        <section id="basics" className="fx-sec fx-alt" aria-labelledby="basics-heading">
          <div className="fx-wrap" style={{ maxWidth: "860px" }}>
            <h2 id="basics-heading" className="fx-h2">海外クラウドファンディングの基本</h2>
            <p style={{ marginBottom: "24px" }}>
              海外クラウドファンディングは、仕組み自体は日本のクラファン（Makuake・CAMPFIRE 等）と同じです。プロジェクトページを公開し、期間を決めて支援者を募り、集まった支援額に応じて製品を届けます。
            </p>
            <p style={{ fontWeight: 700, marginBottom: "8px" }}>ただし、次のような違いがあります。</p>
            <ul role="list" className="fx-reasons" style={{ marginBottom: "32px" }}>
              {differences.map((d, i) => <li key={i}>{d}</li>)}
            </ul>
            <p style={{ borderTop: "1px solid #14202A", paddingTop: "20px", fontWeight: 700 }}>
              海外クラウドファンディングは、「いきなり大きく進出する」のではなく、まずは<strong>数字で反応を見るテストの場</strong>として活用されることが増えています。
            </p>
          </div>
        </section>

        {/* 4 Platforms（地域の図＋箇条書きは折りたたみ。文章は変更しない） */}
        <section id="platforms" className="fx-sec" aria-labelledby="platforms-heading">
          <div className="fx-wrap">
            <h2 id="platforms-heading" className="fx-h2">代表的な4つの海外クラウドファンディング</h2>
            <p className="fx-lead">ここからは、日本企業が活用しやすい4つのプラットフォームを、簡潔にご紹介します。</p>

            <div className="fx-regions" role="group" aria-label="主に利用される地域ごとのプラットフォーム">
              <div>
                <p className="fx-route-label">北米・欧州（世界全体）</p>
                <p style={{ fontWeight: 700 }}>Kickstarter ／ Indiegogo</p>
              </div>
              <div>
                <p className="fx-route-label">台湾</p>
                <p style={{ fontWeight: 700 }}>zeczec</p>
              </div>
              <div>
                <p className="fx-route-label">マレーシア・東南アジア</p>
                <p style={{ fontWeight: 700 }}>MyStartr</p>
              </div>
            </div>

            <div>
              {platforms.map(p => (
                <div key={p.name} className="fx-svc">
                  <h3 style={{ fontSize: "20px", lineHeight: 1.5 }}>{p.name}</h3>
                  <div>
                    <p style={{ color: SUB }}>{p.note}</p>
                    <details className="fx-more">
                      <summary>特徴を見る（{p.points.length}項目）</summary>
                      <ul role="list">
                        {p.points.map((pt, i) => <li key={i} style={{ padding: "2px 0" }}>{pt}</li>)}
                      </ul>
                    </details>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section id="compare" className="fx-sec fx-alt" aria-labelledby="compare-heading">
          <div className="fx-wrap">
            <h2 id="compare-heading" className="fx-h2">4つのプラットフォーム比較（ざっくりイメージ）</h2>
            <div className="fx-table-wrap" tabIndex={0} role="region" aria-label="4つのプラットフォーム比較表（横にスクロールできます）" style={{ marginTop: "40px" }}>
              <table className="fx-table">
                <caption className="fx-sr">4つのプラットフォーム比較</caption>
                <thead>
                  <tr>
                    <th scope="col">プラットフォーム</th>
                    <th scope="col">主な利用地域</th>
                    <th scope="col">得意ジャンル</th>
                    <th scope="col">特徴のイメージ</th>
                    <th scope="col">向いているケース</th>
                  </tr>
                </thead>
                <tbody>
                  {compare.map(row => (
                    <tr key={row[0]}>
                      {row.map((cell, i) => (i === 0 ? <th key={i} scope="row">{cell}</th> : <td key={i}>{cell}</td>))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={{ marginTop: "16px", fontSize: "14px", color: SUB }}>
              ※あくまで「ざっくりしたイメージ」であり、プロジェクトの内容によって最適な選択は変わります。
            </p>
          </div>
        </section>

        {/* How to Choose */}
        <section id="choose" className="fx-sec" aria-labelledby="choose-heading">
          <div className="fx-wrap" style={{ maxWidth: "860px" }}>
            <h2 id="choose-heading" className="fx-h2">どの海外クラウドファンディングを選ぶべきか？</h2>
            <p className="fx-lead">どのプラットフォームが良いかは、次の3つのポイントで考えると整理しやすくなります。</p>
            <ol role="list">
              {choose.map((c, i) => (
                <li key={c.title} className="fx-step">
                  <span aria-hidden="true" style={{ fontSize: "28px", fontWeight: 800, lineHeight: 1.3 }}>{i + 1}</span>
                  <div>
                    <h3 style={{ fontSize: "20px", lineHeight: 1.5, marginBottom: "8px" }}>{c.title}</h3>
                    {c.body}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Summary */}
        <section id="summary" className="fx-sec fx-alt" aria-labelledby="summary-heading">
          <div className="fx-wrap">
            <h2 id="summary-heading" className="fx-h2" style={{ marginBottom: "40px" }}>まとめ：自社に合う海外クラウドファンディングの選び方</h2>
            <div className="fx-fit">
              <div>
                <p style={{ fontWeight: 700, marginBottom: "8px" }}>海外クラウドファンディングは、日本のものづくり企業にとって、</p>
                <ul role="list">
                  <li>大きな固定費をかけずに</li>
                  <li>世界中のユーザーの反応を</li>
                  <li>数字で確かめながら</li>
                </ul>
                <p style={{ marginTop: "12px" }}>海外展開の可能性を探るための有力な選択肢です。</p>
              </div>
              <div>
                <p style={{ fontWeight: 700, marginBottom: "8px" }}>一方で、</p>
                <ul role="list">
                  <li>どのプラットフォームを選ぶか</li>
                  <li>どの国・地域を狙うか</li>
                  <li>商品の見せ方・価格設定をどうするか</li>
                </ul>
                <p style={{ marginTop: "12px" }}>によって、結果は大きく変わってきます。</p>
              </div>
            </div>
          </div>
        </section>

        {/* 初期費用¥0 */}
        <section id="cost" className="fx-sec" aria-label="初期費用">
          <div className="fx-wrap" style={{ maxWidth: "860px" }}>
            <p style={{ fontSize: "clamp(22px, 2.6vw, 28px)", fontWeight: 800, marginBottom: "12px" }}>初期費用</p>
            <p className="fx-price-num"><span aria-hidden="true">¥0</span><span className="fx-sr">0円</span></p>
            <p style={{ marginTop: "16px" }}>
              成果報酬として集まった支援金の <strong>5％〜20％</strong> を手数料としていただきます
            </p>
            <p style={{ fontSize: "14px", color: SUB, marginTop: "8px" }}>
              ※適用には条件があります。広告・プロモーション費用は別途。
            </p>
          </div>
        </section>

        {/* CTA（暗面） */}
        <section id="contact" className="fx-sec fx-dark" aria-labelledby="cta-heading" style={{ borderTop: "none" }}>
          <div className="fx-wrap" style={{ maxWidth: "820px" }}>
            <h2 id="cta-heading" className="fx-h2">詳しい相談・具体的な支援内容について</h2>
            <p style={{ color: "#B8C0C6", marginBottom: "40px" }}>
              このページでは、海外クラウドファンディングの基本と、代表的な4つのプラットフォームの特徴を簡潔にご紹介しました。具体的な支援内容や、「自社の商品はどこで試すのが良さそうか？」といった個別のご相談については、<strong>SOMA株式会社のメインページ</strong>で詳しくご案内しています。
            </p>
            <a href="https://www.soma-jp.net/" target="_blank" rel="noopener noreferrer" className="fx-btn" style={{ textAlign: "center" }}>
              海外クラファンの具体的な支援内容・サービス詳細はこちら<span aria-hidden="true">　↗</span><span className="fx-sr">（新しいタブで開きます）</span>
            </a>
          </div>
        </section>
      </main>

      <LpFooter tagline="日本のプロダクトを、世界の顧客へ。" />
    </div>
  );
}
