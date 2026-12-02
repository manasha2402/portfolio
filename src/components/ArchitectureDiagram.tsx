/** Theme-aware architecture diagram for the Distributed Music Streaming project. */
export function ArchitectureDiagram({ compact = false }: { compact?: boolean }) {
  const box = { fill: "var(--surface)", stroke: "var(--line-strong)", strokeWidth: 1.25 };
  const title = { fill: "var(--ink)", fontSize: 14, fontFamily: "var(--font-sans)", fontWeight: 600 };
  const sub = { fill: "var(--muted)", fontSize: 11, fontFamily: "var(--font-mono)" };
  const edge = { stroke: "var(--muted)", strokeWidth: 1.4, fill: "none", markerEnd: "url(#arrow)" };
  const edgeLabel = { fill: "var(--accent)", fontSize: 10.5, fontFamily: "var(--font-mono)" };

  return (
    <div className={compact ? "w-full" : "overflow-x-auto"}>
      <svg
        viewBox="0 0 800 380"
        role="img"
        aria-labelledby="arch-title arch-desc"
        className={compact ? "h-auto w-full" : "h-auto w-full min-w-[620px]"}
      >
        <title id="arch-title">Distributed music streaming architecture</title>
        <desc id="arch-desc">
          Locust-simulated listeners send requests to an AWS Application Load Balancer with sticky sessions, which routes
          to Go Streaming Service tasks on ECS Fargate. The Streaming Service fetches song chunks from a CDN Cache Service
          with a 500 millisecond timeout, and falls back locally when its circuit breaker opens.
        </desc>
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 10 5 0 10z" fill="var(--muted)" />
          </marker>
        </defs>

        {/* AWS boundary */}
        <rect x="196" y="14" width="590" height="352" rx="18" fill="var(--sunken)" stroke="var(--line-strong)" strokeDasharray="5 5" />
        <text x="218" y="42" {...sub}>AWS · ECS FARGATE · PROVISIONED WITH TERRAFORM</text>

        {/* Listeners */}
        <rect x="14" y="158" width="148" height="68" rx="12" {...box} />
        <text x="88" y="187" textAnchor="middle" {...title}>Listeners</text>
        <text x="88" y="206" textAnchor="middle" {...sub}>Locust load gen</text>

        {/* ALB */}
        <rect x="222" y="158" width="148" height="68" rx="12" {...box} />
        <text x="296" y="187" textAnchor="middle" {...title}>ALB</text>
        <text x="296" y="206" textAnchor="middle" {...sub}>path routing · sticky</text>

        {/* Streaming service, stacked tasks */}
        <rect x="424" y="124" width="150" height="120" rx="12" {...box} opacity="0.45" />
        <rect x="414" y="132" width="150" height="120" rx="12" {...box} opacity="0.7" />
        <rect x="404" y="140" width="150" height="120" rx="12" {...box} />
        <text x="479" y="182" textAnchor="middle" {...title}>Streaming</text>
        <text x="479" y="200" textAnchor="middle" {...title}>Service</text>
        <text x="479" y="222" textAnchor="middle" {...sub}>Go · 1–4 tasks</text>
        <text x="479" y="239" textAnchor="middle" {...sub}>adaptive bitrate</text>

        {/* CDN cache */}
        <rect x="626" y="62" width="146" height="84" rx="12" {...box} stroke="var(--accent)" />
        <text x="699" y="94" textAnchor="middle" {...title}>CDN Cache</text>
        <text x="699" y="113" textAnchor="middle" {...sub}>Go service</text>
        <text x="699" y="130" textAnchor="middle" {...sub}>100 songs × 300</text>

        {/* Fallback */}
        <rect x="626" y="250" width="146" height="76" rx="12" {...box} strokeDasharray="4 4" />
        <text x="699" y="282" textAnchor="middle" {...title}>Local fallback</text>
        <text x="699" y="302" textAnchor="middle" {...sub}>breaker open</text>

        {/* Edges */}
        <path d="M162 192 H218" {...edge} />
        <path d="M370 192 H400" {...edge} />
        <path d="M574 168 C 600 168, 600 104, 622 104" {...edge} />
        <text x="606" y="88" {...edgeLabel} textAnchor="end">≤500ms</text>
        <path d="M574 236 C 600 236, 600 288, 622 288" {...edge} strokeDasharray="4 4" />
        <text x="606" y="314" {...edgeLabel} textAnchor="end">5/30s</text>
      </svg>
      {!compact && (
        <ul className="mt-4 grid gap-2 font-mono text-[11px] text-muted sm:grid-cols-2">
          <li><span className="text-accent">≤500ms</span> — fail-fast timeout on every cache request</li>
          <li><span className="text-accent">5/30s</span> — circuit breaker opens after 5 failures in 30 s</li>
        </ul>
      )}
    </div>
  );
}
