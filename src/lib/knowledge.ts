import { Document } from "@langchain/core/documents";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { about } from "@/data/about";
import { certifications } from "@/data/certifications";
import { experience } from "@/data/experience";
import { contact, highlights, languages } from "@/data/misc";
import { flagship, projects } from "@/data/projects";
import { site } from "@/data/site";
import { skillGroups } from "@/data/skills";

const SKIP = new Set(["icon", "src", "full", "href", "alt", "id", "footIcon", "cls", "landscape", "media", "viewer", "tabs", "shots"]);

/** Aplati un objet de données en lignes de texte lisibles (sans icônes ni chemins d'images). */
function flatten(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") out.push(clean(value).replace(/\*\*/g, ""));
  else if (Array.isArray(value)) value.forEach((v) => flatten(v, out));
  else if (value && typeof value === "object")
    for (const [k, v] of Object.entries(value)) if (!SKIP.has(k)) flatten(v, out);
  return out;
}

const clean = (t: string) => t.replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, " ");
const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const tokenize = (s: string) => fold(s).split(/[^a-z0-9+#.]+/).filter((t) => t.length > 1);
const STOP = new Set("le la les un une des de du et en au aux ce ces que qui quoi est sont a as ai pour par sur dans avec sans ou mais tu vous il elle ils je me mon ma mes son sa ses the of to in and is are what how".split(" "));

type Chunk = { doc: Document; tf: Map<string, number>; len: number };
let index: { chunks: Chunk[]; df: Map<string, number>; avg: number } | null = null;

function sources(): { title: string; text: string }[] {
  const list: { title: string; text: string }[] = [
    { title: "Profil", text: [site.name, site.role, site.description, ...flatten(about)].join("\n") },
    { title: "Expérience", text: flatten(experience).join("\n") },
    { title: "Compétences", text: flatten(skillGroups).join("\n") },
    { title: "Projet — Plateforme CTI", text: flatten(flagship).join("\n") },
    ...projects.map((p) => ({ title: `Projet — ${p.name}`, text: flatten(p).join("\n") })),
    { title: "Certifications", text: flatten(certifications).join("\n") },
    { title: "Langues et distinctions", text: [...flatten(languages), ...flatten(highlights)].join("\n") },
    { title: "Contact", text: flatten(contact).join("\n") },
  ];
  const dir = path.join(process.cwd(), "src", "knowledge");
  try {
    for (const f of readdirSync(dir)) {
      if (!/\.(md|txt)$/i.test(f) || /^lisez/i.test(f)) continue;
      list.push({ title: f.replace(/\.(md|txt)$/i, "").replace(/[-_]/g, " "), text: clean(readFileSync(path.join(dir, f), "utf8")).replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/[ \t]+/g, " ") });
    }
  } catch {
    /* dossier absent : on garde les données du portfolio */
  }
  return list;
}

async function build() {
  const splitter = new RecursiveCharacterTextSplitter({ chunkSize: 900, chunkOverlap: 120 });
  const docs: Document[] = [];
  for (const s of sources()) {
    const parts = await splitter.splitText(s.text);
    parts.forEach((p) => docs.push(new Document({ pageContent: p, metadata: { title: s.title } })));
  }
  const df = new Map<string, number>();
  const chunks: Chunk[] = docs.map((doc) => {
    const toks = tokenize(`${doc.metadata.title} ${doc.pageContent}`);
    const tf = new Map<string, number>();
    toks.forEach((t) => tf.set(t, (tf.get(t) ?? 0) + 1));
    tf.forEach((_, t) => df.set(t, (df.get(t) ?? 0) + 1));
    return { doc, tf, len: toks.length };
  });
  const avg = chunks.reduce((a, c) => a + c.len, 0) / Math.max(1, chunks.length);
  return { chunks, df, avg };
}

/** Recherche BM25 (mots-clés, insensible aux accents) — fiable sur un petit corpus et sans service d'embeddings. */
export async function retrieve(question: string, k = 5): Promise<Document[]> {
  index ??= await build();
  const { chunks, df, avg } = index;
  const q = tokenize(question).filter((t) => !STOP.has(t));
  const N = chunks.length;
  const scored = chunks.map((c) => {
    let s = 0;
    for (const t of q) {
      const f = c.tf.get(t);
      if (!f) continue;
      const idf = Math.log(1 + (N - (df.get(t) ?? 0) + 0.5) / ((df.get(t) ?? 0) + 0.5));
      s += (idf * f * 2.2) / (f + 1.2 * (0.25 + 0.75 * (c.len / avg)));
    }
    return { doc: c.doc, s };
  });
  return scored.filter((x) => x.s > 0).sort((a, b) => b.s - a.s).slice(0, k).map((x) => x.doc);
}
