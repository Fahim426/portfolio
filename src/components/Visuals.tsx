import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { AnimatePresence, animate, motion } from "motion/react";
import type { VisualKey } from "../data";

const Frame = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="relative h-full w-full overflow-hidden rounded-2xl border border-line bg-surface p-5 md:p-6">
    <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
      <span>{label}</span>
      <span className="opacity-60">Illustrative</span>
    </div>
    {children}
  </div>
);

/* 01 — report reconciliation: flagged rows are struck out, runs counter ticks up */
function Tenants() {
  const rows = [
    { t: "Unit A-101 · rent", w: "68%" },
    { t: "Unit A-101 · rent", w: "68%", flag: "duplicate" },
    { t: "Unit B-204 · deposit", w: "44%" },
    { t: "Vacant unit · receipt", w: "52%", flag: "phantom" },
    { t: "Unit C-007 · rent", w: "61%" },
  ];
  const [runs, setRuns] = useState(0);
  useEffect(() => {
    const c = animate(0, 792, {
      duration: 3,
      ease: [0.22, 1, 0.36, 1],
      repeat: Infinity,
      repeatDelay: 3,
      onUpdate: (v) => setRuns(Math.round(v)),
    });
    return () => c.stop();
  }, []);
  return (
    <Frame label="Income & expense · report check">
      <div className="space-y-2.5">
        {rows.map((r, i) => (
          <motion.div
            key={i}
            animate={r.flag ? { opacity: [1, 1, 0.3, 0.3, 1], x: [0, 0, 6, 6, 0] } : undefined}
            transition={{ duration: 6, repeat: Infinity, times: [0, 0.3, 0.42, 0.9, 1], delay: i * 0.1 }}
            className="relative flex items-center gap-3 rounded-lg border border-line px-3 py-2.5"
          >
            <span className="w-36 shrink-0 truncate text-xs text-muted">{r.t}</span>
            <span className="h-1.5 rounded-full bg-fg/25" style={{ width: r.w }} />
            {r.flag && (
              <>
                <span className="ml-auto rounded-full bg-accent px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-accent-ink">
                  {r.flag}
                </span>
                <motion.span
                  className="absolute left-3 right-3 top-1/2 h-px origin-left bg-accent"
                  animate={{ scaleX: [0, 0, 1, 1, 0] }}
                  transition={{ duration: 6, repeat: Infinity, times: [0, 0.3, 0.42, 0.9, 1], delay: i * 0.1 }}
                />
              </>
            )}
          </motion.div>
        ))}
      </div>
      <div className="mt-5 flex items-end justify-between border-t border-line pt-4">
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Production report runs verified</div>
          <div className="font-serif text-4xl font-light tabular-nums">
            {runs}
            <span className="text-muted"> / 792</span>
          </div>
        </div>
        <div className="font-mono text-[10px] uppercase tracking-wider text-accent">0 totals changed</div>
      </div>
    </Frame>
  );
}

/* 02 — voice assistant: waveform + conversation steps */
const STEPS = [
  { kind: "user", text: "അരി വേണം", sub: "Malayalam · voice" },
  { kind: "intent", text: "intent: add_to_cart → search_product" },
  { kind: "bot", text: "Added to your cart. Anything else?" },
  { kind: "intent", text: "out_of_stock → suggest alternatives" },
] as const;

function CartTalk() {
  const [step, setStep] = useState(1);
  useEffect(() => {
    const id = setInterval(() => setStep((s) => (s >= STEPS.length ? 1 : s + 1)), 1900);
    return () => clearInterval(id);
  }, []);
  return (
    <Frame label="Voice → intent → action">
      <div className="flex h-14 items-center justify-center gap-[3px]">
        {Array.from({ length: 34 }).map((_, i) => (
          <motion.span
            key={i}
            className="w-[3px] rounded-full bg-accent"
            animate={{ height: [6, 8 + ((i * 37) % 38), 6 + ((i * 17) % 14), 10 + ((i * 29) % 34), 6] }}
            transition={{ duration: 1.6 + (i % 5) * 0.15, repeat: Infinity, ease: "easeInOut", delay: i * 0.03 }}
          />
        ))}
      </div>
      <div className="mt-4 flex min-h-[158px] flex-col gap-2">
        <AnimatePresence initial={false} mode="popLayout">
          {STEPS.slice(0, step).map((s, i) => (
            <motion.div
              key={i}
              layout
              initial={{ opacity: 0, y: 14, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
              className={
                s.kind === "user"
                  ? "self-end rounded-2xl rounded-br-sm bg-fg px-4 py-2 text-sm text-bg"
                  : s.kind === "bot"
                  ? "self-start rounded-2xl rounded-bl-sm border border-line px-4 py-2 text-sm"
                  : "self-center rounded-md border border-dashed border-accent/60 px-3 py-1 font-mono text-[10px] text-accent"
              }
            >
              {s.text}
              {"sub" in s && <div className="mt-0.5 font-mono text-[9px] uppercase tracking-wider opacity-60">{s.sub}</div>}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </Frame>
  );
}

/* 03 — three modalities converge into one review pipeline */
function Lms() {
  const nodes = [
    { y: 50, label: "Image", mod: "OCR · OpenCV" },
    { y: 150, label: "Audio", mod: "Whisper" },
    { y: 250, label: "Video", mod: "FFmpeg" },
  ];
  return (
    <Frame label="Multi-modal moderation pipeline">
      <svg viewBox="0 0 420 300" className="h-auto w-full" role="img" aria-label="Image, audio and video inputs converge into a single moderation review">
        {nodes.map((n, i) => (
          <g key={n.label}>
            <path d={`M92 ${n.y} C 190 ${n.y}, 200 150, 270 150`} fill="none" stroke="var(--line)" strokeWidth="1.5" />
            <motion.circle
              r="4"
              fill="var(--accent)"
              animate={{ cx: [92, 160, 270], cy: [n.y, n.y + (150 - n.y) * 0.45, 150], opacity: [0, 1, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, delay: i * 0.55, ease: "easeInOut" }}
            />
            <rect x="8" y={n.y - 20} width="84" height="40" rx="10" fill="none" stroke="var(--line)" />
            <text x="20" y={n.y - 2} className="fill-fg" fontSize="12" fontFamily="Geist, sans-serif">{n.label}</text>
            <text x="20" y={n.y + 12} className="fill-muted" fontSize="8" fontFamily="Geist Mono, monospace">{n.mod}</text>
          </g>
        ))}
        <motion.rect
          x="270" y="120" width="86" height="60" rx="14" fill="none" stroke="var(--accent)" strokeWidth="1.5"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2.2, repeat: Infinity }}
        />
        <text x="283" y="147" className="fill-fg" fontSize="12" fontFamily="Geist, sans-serif">Classify</text>
        <text x="283" y="162" className="fill-muted" fontSize="8" fontFamily="Geist Mono, monospace">auto review</text>
        <path d="M356 150 H400" stroke="var(--line)" strokeWidth="1.5" />
        <motion.path
          d="M392 143 L402 150 L392 157" fill="none" stroke="var(--accent)" strokeWidth="1.5"
          animate={{ x: [0, 4, 0] }} transition={{ duration: 1.1, repeat: Infinity }}
        />
      </svg>
    </Frame>
  );
}

/* 04 — one layout, two breakpoints */
function Eco() {
  const card = (d: number) => (
    <motion.div
      className="h-14 rounded-md bg-fg/10"
      animate={{ opacity: [0.4, 1, 0.4] }}
      transition={{ duration: 2.4, repeat: Infinity, delay: d }}
    />
  );
  return (
    <Frame label="Responsive product showcase">
      <div className="relative h-[250px]">
        <div className="absolute left-0 top-0 h-full w-[72%] overflow-hidden rounded-xl border border-line">
          <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
            <span className="h-1.5 w-1.5 rounded-full bg-fg/20" />
            <span className="h-1.5 w-1.5 rounded-full bg-fg/20" />
            <span className="h-1.5 w-1.5 rounded-full bg-fg/20" />
          </div>
          <div className="space-y-3 p-3">
            <motion.div
              className="h-16 rounded-md bg-accent/80"
              animate={{ scaleX: [0.92, 1, 0.92] }}
              style={{ originX: 0 }}
              transition={{ duration: 3.4, repeat: Infinity }}
            />
            <div className="grid grid-cols-3 gap-2">{card(0)}{card(0.3)}{card(0.6)}</div>
            <div className="flex gap-2">
              <div className="h-7 flex-1 rounded-md border border-line" />
              <div className="h-7 w-16 rounded-md bg-fg" />
            </div>
          </div>
        </div>
        <motion.div
          className="absolute bottom-0 right-0 h-[88%] w-[30%] overflow-hidden rounded-2xl border border-fg/30 bg-bg p-2"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="space-y-2">
            <div className="h-10 rounded bg-accent/80" />
            {card(0.2)}
            {card(0.5)}
            <div className="h-5 rounded bg-fg" />
          </div>
        </motion.div>
      </div>
    </Frame>
  );
}

export default function Visual({ kind }: { kind: VisualKey }) {
  return { tenants: <Tenants />, carttalk: <CartTalk />, lms: <Lms />, eco: <Eco /> }[kind];
}
