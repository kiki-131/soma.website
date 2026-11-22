"use client";
import { useEffect, useRef, useState } from "react";

function Field({ id, label, required, children }) {
  return (
    <div>
      <label htmlFor={id} style={{ display: "block", fontSize: "14px", marginBottom: "4px", color: "#fff" }}>
        {label}{required ? "（必須）" : ""}
      </label>
      {children}
    </div>
  );
}

// 問い合わせ（暗面）。source はメール本文の見出し、experienceLabel は「ご経験」の項目名。
export default function LpContact({ lead, source, topics, categories, experienceLabel, experiences }) {
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const doneRef = useRef(null);

  // 送信が終わったら、完了の見出しにフォーカスを移す（フォームが消えてフォーカスが失われるため）
  useEffect(() => {
    if (submitted && doneRef.current) doneRef.current.focus();
  }, [submitted]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    setError("");
    const fd = new FormData(e.currentTarget);
    const name = (fd.get("name") || "").toString().trim();
    const company = (fd.get("company") || "").toString().trim();
    const email = (fd.get("email") || "").toString().trim();
    const topic = (fd.get("topic") || "").toString().trim();
    const category = (fd.get("category") || "").toString().trim();
    const experience = (fd.get("experience") || "").toString().trim();
    const detail = (fd.get("detail") || "").toString().trim();

    const message = [
      `【${source} からのお問い合わせ】`,
      topic ? `お問い合わせ種別: ${topic}` : null,
      category ? `商品カテゴリ: ${category}` : null,
      experience ? `${experienceLabel}: ${experience}` : null,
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
        setError("送信に失敗しました。お手数ですが時間をおいて再度お試しください。");
        return;
      }
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setError("送信中にエラーが発生しました。通信環境をご確認のうえ再度お試しください。");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="fx-sec fx-dark" aria-labelledby="contact-heading" style={{ borderTop: "none" }}>
      <div className="fx-wrap" style={{ maxWidth: "720px" }}>
        <h2 id="contact-heading" className="fx-h2">まず、無料相談から始めませんか。</h2>
        <p style={{ color: "#B8C0C6", marginBottom: "40px" }}>{lead}</p>

        {/* 状態を読み上げに伝える領域（常に存在させる） */}
        <p role="status" aria-live="polite" className="fx-sr">
          {sending ? "送信中です" : submitted ? "送信が完了しました" : ""}
        </p>

        {submitted ? (
          <div ref={doneRef} tabIndex={-1} style={{ border: "1px solid #5C6B76", padding: "40px" }}>
            <p style={{ fontSize: "20px", fontWeight: 700, marginBottom: "8px" }}>送信完了</p>
            <p style={{ color: "#B8C0C6" }}>2営業日以内にご連絡いたします。</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <p style={{ fontSize: "14px", color: "#B8C0C6" }}>「（必須）」の項目は、すべてご入力ください。</p>
            <div className="fx-form-row">
              <Field id="lp-name" label="ご担当者名" required>
                <input id="lp-name" className="fx-input" type="text" name="name" required autoComplete="name" />
              </Field>
              <Field id="lp-company" label="会社名・ブランド名" required>
                <input id="lp-company" className="fx-input" type="text" name="company" required autoComplete="organization" />
              </Field>
            </div>
            <div className="fx-form-row">
              <Field id="lp-email" label="メールアドレス" required>
                <input id="lp-email" className="fx-input" type="email" name="email" required autoComplete="email" />
              </Field>
              <Field id="lp-topic" label="お問い合わせ種別">
                <select id="lp-topic" className="fx-input" name="topic" defaultValue="">
                  <option value="">選択してください</option>
                  {topics.map((t) => <option key={t}>{t}</option>)}
                </select>
              </Field>
            </div>
            <Field id="lp-category" label="商品カテゴリ">
              <select id="lp-category" className="fx-input" name="category" defaultValue="">
                <option value="">選択してください</option>
                {categories.map((c) => <option key={c}>{c}</option>)}
              </select>
            </Field>
            <Field id="lp-experience" label={experienceLabel}>
              <select id="lp-experience" className="fx-input" name="experience" defaultValue="">
                <option value="">選択してください</option>
                {experiences.map((x) => <option key={x}>{x}</option>)}
              </select>
            </Field>
            <Field id="lp-detail" label="ご相談内容・現状（任意）">
              <textarea id="lp-detail" className="fx-input" name="detail" placeholder="簡単にお知らせください" rows={4} style={{ resize: "vertical" }} />
            </Field>
            <p role="alert" style={{ color: "#FFB4A0", fontWeight: 700, minHeight: error ? "auto" : 0 }}>{error}</p>
            <button type="submit" aria-disabled={sending} className="fx-btn" style={{ opacity: sending ? 0.8 : 1, cursor: sending ? "not-allowed" : "pointer" }}>
              {sending ? "送信中..." : "無料で相談する"}
            </button>
            <p style={{ fontSize: "14px", color: "#B8C0C6" }}>
              通常2営業日以内にご返信いたします。情報は厳重に管理し、第三者に提供することはありません。
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
