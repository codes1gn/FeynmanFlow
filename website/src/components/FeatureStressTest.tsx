import { FeatureCard } from "./FeatureCard";
import { ScrollReveal } from "./ScrollReveal";

const bars = [
  { label: "Checkpoint Completion", v1: 100, v2: 100 },
  { label: "Format Correctness", v1: 99.7, v2: 100 },
  { label: "Verbose Presence", v1: null, v2: 100 },
];

export function FeatureStressTest() {
  return (
    <FeatureCard
      icon={
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      }
      title="Proven at Scale"
      subtitle="Stress-Tested to 300+ Steps"
      description="Feynman Flow was benchmarked through 142 A/B subagent experiments, 672 treatment steps, two 300-step stress tests, and 60 CLI continuations across three response types without drift."
    >
      <div className="space-y-6">
        <ScrollReveal delay={0.2}>
          <div className="rounded-xl border bg-[var(--card)] overflow-hidden">
            <div className="px-4 py-3 border-b bg-[var(--muted)] text-xs font-medium text-[var(--muted-foreground)]">
              3-Metric Stress Test Results (300 steps each)
            </div>
            <div className="p-5 space-y-4">
              {bars.map((bar) => (
                <div key={bar.label}>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-[var(--muted-foreground)]">{bar.label}</span>
                    <span className="font-mono font-semibold text-emerald-500">
                      {bar.v2}%
                    </span>
                  </div>
                  <div className="flex gap-2">
                    {bar.v1 !== null ? (
                      <div className="flex-1">
                        <div className="text-[10px] text-[var(--muted-foreground)] mb-0.5">v1</div>
                        <div className="h-3 bg-[var(--muted)] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-accent-500/60 rounded-full transition-all duration-1000"
                            style={{ width: `${bar.v1}%` }}
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="flex-1">
                        <div className="text-[10px] text-[var(--muted-foreground)] mb-0.5">v1</div>
                        <div className="h-3 bg-[var(--muted)] rounded-full overflow-hidden">
                          <div className="h-full bg-[var(--border)] rounded-full italic text-[8px] leading-3 text-center text-[var(--muted-foreground)]">
                            n/a
                          </div>
                        </div>
                      </div>
                    )}
                    <div className="flex-1">
                      <div className="text-[10px] text-[var(--muted-foreground)] mb-0.5">v2</div>
                      <div className="h-3 bg-[var(--muted)] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-emerald-500 rounded-full transition-all duration-1000"
                          style={{ width: `${bar.v2}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl border bg-[var(--card)] p-4 text-center">
              <div className="text-2xl font-bold text-accent-500">142</div>
              <div className="text-[10px] text-[var(--muted-foreground)] mt-1">A/B experiments</div>
            </div>
            <div className="rounded-xl border bg-[var(--card)] p-4 text-center">
              <div className="text-2xl font-bold text-accent-500">672</div>
              <div className="text-[10px] text-[var(--muted-foreground)] mt-1">Treatment steps</div>
            </div>
            <div className="rounded-xl border bg-[var(--card)] p-4 text-center">
              <div className="text-2xl font-bold text-emerald-500">100%</div>
              <div className="text-[10px] text-[var(--muted-foreground)] mt-1">Checkpoint rate</div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.4}>
          <div className="rounded-xl border bg-[var(--card)] overflow-hidden">
            <div className="px-4 py-3 border-b bg-[var(--muted)] text-xs font-medium text-[var(--muted-foreground)]">
              CLI Checkpoint Autotest (v1.1.0) — 20 Continuations × 3 Response Types
            </div>
            <div className="p-5 space-y-4">
              {[
                { label: "continue", pass: 20, total: 20 },
                { label: "iterate", pass: 20, total: 20 },
                { label: "done", pass: 20, total: 20 },
              ].map((row) => (
                <div key={row.label}>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-[var(--muted-foreground)] font-mono">--auto-respond {row.label}</span>
                    <span className="font-mono font-semibold text-emerald-500">
                      {row.pass}/{row.total}
                    </span>
                  </div>
                  <div className="h-3 bg-[var(--muted)] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-full transition-all duration-1000"
                      style={{ width: `${(row.pass / row.total) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="px-5 py-3 border-t bg-[var(--muted)] flex items-center justify-between">
              <span className="text-xs text-[var(--muted-foreground)]">Total</span>
              <span className="text-sm font-bold text-emerald-500">60/60 — 100%</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </FeatureCard>
  );
}
