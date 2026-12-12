import {
  Blocks,
  Container,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  KeyRound,
  Layers,
  Lock,
  Network,
  Server,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react';

interface MarqueeBadge {
  label: string;
  detail: string;
  icon: typeof Server;
  accent: 'primary' | 'secondary' | 'tertiary';
}

const ROW_ONE: MarqueeBadge[] = [
  { label: 'Node.js 22+ ESM', detail: 'OOP Layered Runtime', icon: Server, accent: 'primary' },
  { label: 'Express 5', detail: 'Modular REST Core', icon: Network, accent: 'secondary' },
  { label: 'PostgreSQL 17', detail: 'PL/pgSQL & RLS', icon: Database, accent: 'primary' },
  { label: 'MySQL 8 InnoDB', detail: '13-Table ACID Pools', icon: Database, accent: 'secondary' },
  { label: 'Qdrant Vector DB', detail: '3072-Dim Cosine RAG', icon: Cpu, accent: 'tertiary' },
  { label: 'Docker Compose', detail: 'Multi-Stage Non-Root', icon: Container, accent: 'primary' },
  { label: 'TypeScript 5.7', detail: 'Strict Monorepo Contracts', icon: FileCode2, accent: 'secondary' },
  { label: 'Google Gemini API', detail: 'Embeddings & Grounded Role', icon: Sparkles, accent: 'tertiary' },
];

const ROW_TWO: MarqueeBadge[] = [
  { label: 'Zero-Knowledge E2EE', detail: 'XChaCha20-Poly1305', icon: Lock, accent: 'primary' },
  { label: 'Argon2id + WebAuthn', detail: 'FIDO2 & Ed25519 JWT', icon: KeyRound, accent: 'tertiary' },
  { label: 'n8n Orchestration', detail: 'Versioned RAG Pipelines', icon: Workflow, accent: 'secondary' },
  { label: 'Spec-First Design', detail: 'DDL → DML → DQL', icon: Layers, accent: 'primary' },
  { label: 'Boundary Security', detail: 'Helmet · Zod · Rate-Limit', icon: ShieldCheck, accent: 'secondary' },
  { label: 'Bruno & Vitest', detail: 'Versioned HTTP Suites', icon: Blocks, accent: 'tertiary' },
  { label: 'GitFlow Discipline', detail: 'Atomic Commits & PRs', icon: GitBranch, accent: 'primary' },
];

function AccentDot({ accent }: { accent: MarqueeBadge['accent'] }) {
  const color =
    accent === 'primary'
      ? 'var(--accent-primary)'
      : accent === 'secondary'
        ? 'var(--accent-secondary)'
        : 'var(--accent-tertiary)';
  return (
    <span
      className="h-1.5 w-1.5 shrink-0 rounded-full"
      style={{ backgroundColor: color }}
    />
  );
}

function MarqueeTrack({
  items,
  reverse = false,
}: {
  items: MarqueeBadge[];
  reverse?: boolean;
}) {
  const doubled = [...items, ...items];
  return (
    <div className="marquee-mask flex overflow-hidden py-1.5">
      <div
        className={`flex w-max shrink-0 items-center gap-3 ${
          reverse ? 'animate-marquee-reverse' : 'animate-marquee'
        }`}
      >
        {doubled.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={`${item.label}-${idx}`}
              className="flex items-center gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2.5 shadow-xs transition-colors hover:border-[var(--accent-primary)]"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--bg-elevated)] text-[var(--accent-primary)]">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="flex flex-col">
                <span className="flex items-center gap-1.5 font-display text-xs font-bold text-[var(--fg-primary)] sm:text-sm">
                  {item.label}
                  <AccentDot accent={item.accent} />
                </span>
                <span className="font-mono text-[10px] text-[var(--fg-muted)]">
                  {item.detail}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function TechMarqueeRibbon() {
  return (
    <div
      aria-hidden="true"
      className="relative border-y border-[var(--border-hairline)] bg-[var(--bg-elevated)]/45 py-5"
    >
      <div className="mx-auto max-w-[1600px] space-y-2.5">
        <MarqueeTrack items={ROW_ONE} />
        <MarqueeTrack items={ROW_TWO} reverse />
      </div>
    </div>
  );
}
