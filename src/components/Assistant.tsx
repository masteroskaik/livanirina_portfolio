"use client";

import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type Msg = { role: "user" | "assistant"; content: string; sources?: string[] };

const SUGGESTIONS = [
  "Que fait la plateforme CTI ?",
  "Quelles sont ses compétences en IA ?",
  "Parle-moi d’Agent 4617",
  "Est-il disponible pour une alternance ?",
];
const SEP = "\u241E";

export function Assistant() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" });
  }, [msgs, open]);
  useEffect(() => {
    if (open) field.current?.focus();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  async function ask(text: string) {
    const q = text.trim();
    if (!q || busy) return;
    const next: Msg[] = [...msgs, { role: "user", content: q }];
    setMsgs([...next, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);
    const patch = (content: string, sources?: string[]) =>
      setMsgs((m) => [...m.slice(0, -1), { role: "assistant", content, sources }]);
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.map(({ role, content }) => ({ role, content })) }),
      });
      if (!res.ok || !res.body) {
        const err = await res.json().catch(() => null);
        patch(err?.error ?? "Une erreur est survenue.");
      } else {
        const reader = res.body.getReader();
        const dec = new TextDecoder();
        let acc = "";
        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          acc += dec.decode(value, { stream: true });
          const [text2, src] = acc.split(SEP);
          let sources: string[] | undefined;
          try {
            sources = src ? JSON.parse(src) : undefined;
          } catch {
            /* flux incomplet */
          }
          patch(text2, sources);
        }
      }
    } catch {
      patch("Connexion impossible. Réessayez dans un instant.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button className="ai-fab" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="ai-panel">
        <i className="fa-solid fa-wand-magic-sparkles" aria-hidden="true" />
        <span>{open ? "Fermer" : "Demandez à l’assistant"}</span>
      </button>
      {open && (
        <section id="ai-panel" className="ai-panel" role="dialog" aria-label="Assistant du portfolio">
          <header className="ai-head">
            <div>
              <strong>Assistant du portfolio</strong>
              <small>Répond d’après les projets, README et le profil · LangChain + Groq</small>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Fermer l’assistant">
              <i className="fa-solid fa-xmark" aria-hidden="true" />
            </button>
          </header>
          <div className="ai-body" aria-live="polite">
            {msgs.length === 0 && (
              <div className="ai-intro">
                <p>Bonjour ! Posez-moi une question sur le parcours, les projets ou les compétences de Livanirina.</p>
                <div className="ai-sugg">
                  {SUGGESTIONS.map((s) => (
                    <button key={s} onClick={() => ask(s)}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {msgs.map((m, i) => (
              <div key={i} className={`ai-msg ai-${m.role}`}>
                {m.role === "assistant" ? (
                  <div className="ai-md">
                    {m.content ? (
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={{
                          a: ({ href, children }) => (
                            <a href={href} target="_blank" rel="noopener noreferrer">
                              {children}
                            </a>
                          ),
                          table: ({ children }) => (
                            <div className="ai-table">
                              <table>{children}</table>
                            </div>
                          ),
                        }}
                      >
                        {m.content}
                      </ReactMarkdown>
                    ) : (
                      busy && i === msgs.length - 1 && <span className="ai-dots" aria-label="Réponse en cours"><i /><i /><i /></span>
                    )}
                  </div>
                ) : (
                  <p>{m.content}</p>
                )}
                {m.sources && (
                  <div className="ai-src">
                    {m.sources.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div ref={end} />
          </div>
          <form
            className="ai-form"
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
          >
            <input ref={field} value={input} onChange={(e) => setInput(e.target.value)} maxLength={500} placeholder="Votre question…" aria-label="Votre question" />
            <button type="submit" disabled={busy || !input.trim()} aria-label="Envoyer">
              <i className="fa-solid fa-arrow-up" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}
    </>
  );
}
