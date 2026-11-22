// サービス一覧：見出しと1文は常に見せ、細かい項目は「含まれる内容を見る」に折りたたむ。
export default function LpServices({ services }) {
  return (
    <div>
      {services.map((s) => (
        <div key={s.title} className="fx-svc">
          <h3 style={{ fontSize: "20px", lineHeight: 1.5 }}>{s.title}</h3>
          <div>
            <p>{s.text}</p>
            <details className="fx-more">
              <summary>含まれる内容を見る（{s.items.length}項目）</summary>
              <ul role="list" className="fx-items">
                {s.items.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </details>
          </div>
        </div>
      ))}
    </div>
  );
}
