import { SUB } from "./lpStyles";

// 流れの図：PCでは横に並べ、スマホでは縦に並べる（実テキストなので拡大・検索・読み上げが効く）。
export default function LpFlow({ steps }) {
  return (
    <ol role="list" className="fx-flow">
      {steps.map((s, i) => (
        <li key={s.title}>
          <span className="fx-flow-n" aria-hidden="true">{i + 1}</span>
          <div>
            <h3 style={{ fontSize: "18px", lineHeight: 1.5, marginBottom: "4px" }}>{s.title}</h3>
            <p style={{ color: SUB }}>{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
