"use client";

import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type Msg = { role: "user" | "assistant"; content: string; sources?: string[] };

const SUGGESTIONS = [
  { icon: "fa-regular fa-user", text: "Présentez son profil et sa formation" },
  { icon: "fa-solid fa-diagram-project", text: "Quels sont ses principaux projets ?" },
  { icon: "fa-solid fa-shield-halved", text: "Quelles compétences en cybersécurité et en IA ?" },
  { icon: "fa-regular fa-calendar-check", text: "Quelles sont ses disponibilités ?" },
];

function AiIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 5.5A2.5 2.5 0 0 1 7.5 3h9A2.5 2.5 0 0 1 19 5.5v8a2.5 2.5 0 0 1-2.5 2.5H11l-3.6 3.2a.6.6 0 0 1-1-.45V16h-.4A2.5 2.5 0 0 1 5 13.5z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M12 6.4l.9 2.2 2.2.9-2.2.9-.9 2.2-.9-2.2-2.2-.9 2.2-.9z" fill="currentColor" />
    </svg>
  );
}
const SEP = "\u241E"; // sépare le texte de la liste des sources
const RESET = "\u241B"; // le serveur reprend la réponse sur un autre fournisseur : on efface le début affiché

export function Assistant() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);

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
    if (field.current) field.current.style.height = "auto";
    setBusy(true);
    const patch = (content: string, sources?: string[]) =>
      setMsgs((m) => [...m.slice(0, -1), { role: "assistant", content, sources }]);
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 65_000);
    try {
      const res = await fetch("/api/assistant", {
        signal: ctrl.signal,
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(-4).map(({ role, content }) => ({ role, content })) }),
      });
      if (!res.ok || !res.body) {
        const err = await res.json().catch(() => null);
        patch(err?.error ?? `Le service ne répond pas (erreur ${res.status}). Réessayez dans un instant.`);
      } else {
        const reader = res.body.getReader();
        const dec = new TextDecoder();
        let acc = "";
        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          acc += dec.decode(value, { stream: true });
          const k = acc.lastIndexOf(RESET);
          const [text2, src] = (k >= 0 ? acc.slice(k + 1) : acc).split(SEP);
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
      patch("La réponse prend trop de temps ou la connexion a été coupée. Vous pouvez réessayer.");
    } finally {
      clearTimeout(timer);
      setBusy(false);
    }
  }

  return (
    <>
      <button className="ai-fab" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="ai-panel">
        <AiIcon />
        <span>{open ? "Fermer" : "Assistant IA"}</span>
      </button>
      {open && (
        <section id="ai-panel" className="ai-panel" role="dialog" aria-label="Assistant IA">
          <header className="ai-head">
            <div className="ai-avatar">
              <AiIcon />
            </div>
            <div>
              <strong>Assistant IA</strong>
              <small>Posez vos questions sur le parcours et les projets</small>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Fermer l’assistant">
              <i className="fa-solid fa-xmark" aria-hidden="true" />
            </button>
          </header>
          <div className="ai-body" aria-live="polite">
            {msgs.length === 0 && (
              <div className="ai-intro">
                <p>Bonjour ! Je peux répondre à vos questions sur le parcours, les projets et les compétences de Livanirina.</p>
                <div className="ai-sugg">
                  {SUGGESTIONS.map((s) => (
                    <button key={s.text} onClick={() => ask(s.text)}>
                      <i className={s.icon} aria-hidden="true" />
                      {s.text}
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
                          img: () => null, // jamais d'image externe dans une réponse
                          table: ({ children }) => (
                            <div className="ai-table">
                              <table>{children}</table>
                            </div>
                          ),
                        }}
                      >
                        {m.content.replace(/<br\s*\/?>/gi, "\n").replace(/<\/?(?:p|div|span|b|i|strong|em)>/gi, "")}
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
            <textarea
              ref={field}
              value={input}
              rows={1}
              maxLength={500}
              placeholder="Votre question…"
              aria-label="Votre question"
              onChange={(e) => {
                setInput(e.target.value);
                e.target.style.height = "auto";
                e.target.style.height = `${Math.min(e.target.scrollHeight, 140)}px`;
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                  e.preventDefault();
                  ask(input);
                }
              }}
            />
            <button type="submit" disabled={busy || !input.trim()} aria-label="Envoyer">
              <i className="fa-solid fa-arrow-up" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}
    </>
  );
}
