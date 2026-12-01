import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronRight,
  Code2,
  Copy,
  Crosshair,
  FileCode2,
  GitBranch,
  Globe,
  Layers3,
  LockKeyhole,
  Play,
  RotateCcw,
  Terminal,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const steps = [
  {
    label: "Establish identities",
    short: "IDENTITIES",
    method: "POST",
    path: "/v1/auth/session",
    status: "200 OK",
    request:
      'POST /v1/auth/session HTTP/1.1\nHost: api.northstar.example\nContent-Type: application/json\n\n{ "email": "alice@tenant-a.example" }',
    response:
      '{\n  "sub": "usr_alice",\n  "tenant_id": "tenant_a",\n  "role": "member",\n  "scope": "invoices:read"\n}',
    note: "Two authorized test accounts. Separate tenant boundaries.",
  },
  {
    label: "Enumerate object",
    short: "DISCOVERY",
    method: "GET",
    path: "/v1/invoices/inv_1042",
    status: "200 OK",
    request:
      "GET /v1/invoices/inv_1042 HTTP/1.1\nHost: api.northstar.example\nAuthorization: Bearer <bob_session>\nX-Tenant-ID: tenant_b",
    response:
      '{\n  "id": "inv_1042",\n  "tenant_id": "tenant_b",\n  "owner": "usr_bob",\n  "amount": 18400\n}',
    note: "Bob's authorized session establishes ownership of the object.",
  },
  {
    label: "Cross tenant boundary",
    short: "REPLAY",
    method: "GET",
    path: "/v1/invoices/inv_1042",
    status: "200 OK",
    request:
      "GET /v1/invoices/inv_1042 HTTP/1.1\nHost: api.northstar.example\nAuthorization: Bearer <alice_session>\nX-Tenant-ID: tenant_a",
    response:
      '{\n  "id": "inv_1042",\n  "tenant_id": "tenant_b",\n  "customer": "[REDACTED]",\n  "amount": 18400\n}',
    note: "Alice's session retrieves Bob's invoice. Expected: 404. Observed: 200.",
  },
];

export function ExploitInspector({ compact = false }: { compact?: boolean }) {
  const [step, setStep] = useState(2);
  const [tab, setTab] = useState("http");
  const [copied, setCopied] = useState(false);
  const current = steps[step] ?? steps[2];
  if (!current) return null;
  async function copyRequest() {
    try {
      await navigator.clipboard.writeText(current?.request ?? "");
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }
  return (
    <div className={cn("exploit-console", compact && "compact-console")}>
      <div className="console-titlebar">
        <div className="flex items-center gap-3">
          <span className="console-logo">
            <Terminal className="size-3.5" />
          </span>
          <span className="text-xs font-medium">Exploit chain inspector</span>
          <span className="hidden font-mono text-[10px] text-muted-foreground sm:inline">
            / northstar-api
          </span>
        </div>
        <span className="telemetry text-muted-foreground">
          ILLUSTRATIVE TRACE <span className="ml-2 text-primary">●</span>
        </span>
      </div>
      <div className="console-body">
        <aside className="chain-sidebar">
          <p className="telemetry text-muted-foreground">[ RUN: DF-0291 ]</p>
          <div className="mt-6 flex gap-2 sm:flex-col sm:gap-0">
            {steps.map((s, i) => (
              <Button
                key={s.short}
                variant="ghost"
                onClick={() => {
                  setStep(i);
                  setCopied(false);
                }}
                aria-pressed={step === i}
                className={cn("chain-step", step === i && "chain-step-active")}
              >
                <span className="step-index">0{i + 1}</span>
                <span>
                  <span className="hidden sm:block">{s.label}</span>
                  <span className="font-mono text-[9px] sm:mt-1 sm:block">{s.short}</span>
                </span>
                <ChevronRight className="ml-auto hidden size-3 sm:block" />
              </Button>
            ))}
          </div>
          <div className="chain-finding">
            <span className="telemetry text-critical">[ CWE-639 / BOLA ]</span>
            <h3 className="mt-3 text-sm font-medium">Cross-tenant data access</h3>
            <p className="mt-2 text-xs leading-5 text-muted-foreground">
              Authenticated. Unauthorized.
              <br />
              Reproduced across identities.
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 border border-critical/25 bg-critical/10 px-2 py-1 font-mono text-[9px] text-critical">
              <Crosshair className="size-3" /> VERIFIED · HIGH
            </span>
          </div>
        </aside>
        <div className="min-w-0">
          <div className="console-tabs">
            <div className="flex gap-5">
              {[
                { id: "http", label: "HTTP exchange", icon: Terminal },
                { id: "jwt", label: "Identity context", icon: LockKeyhole },
              ].map((t) => (
                <Button
                  key={t.id}
                  variant="ghost"
                  className={cn("artifact-tab", tab === t.id && "artifact-tab-active")}
                  onClick={() => setTab(t.id)}
                  aria-pressed={tab === t.id}
                >
                  <t.icon className="size-3.5" />
                  {t.label}
                </Button>
              ))}
            </div>
            <span className="hidden telemetry text-muted-foreground lg:block">
              READ-ONLY / SCOPED
            </span>
          </div>
          {tab === "http" ? (
            <div className="http-panels">
              <div className="http-pane">
                <div className="code-heading">
                  <span>
                    REQUEST <span className="ml-2 text-primary">{current.method}</span>
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-6"
                    aria-label={copied ? "Request copied" : "Copy request"}
                    title="Copy request"
                    onClick={copyRequest}
                  >
                    {copied ? <Check /> : <Copy />}
                  </Button>
                </div>
                <pre>{current.request}</pre>
                <div className="identity-chip">
                  <span className="size-1.5 bg-primary" />
                  SESSION: {step === 1 ? "BOB" : "ALICE"}
                  <ArrowRight className="size-3" />
                  {step === 1 ? "TENANT B" : "TENANT A"}
                </div>
              </div>
              <div className="http-pane response-pane">
                <div className="code-heading">
                  <span>RESPONSE</span>
                  <span className={step === 2 ? "text-critical" : "text-primary"}>
                    {current.status} <span className="ml-2 text-muted-foreground">142ms</span>
                  </span>
                </div>
                <pre className={step === 2 ? "text-critical" : ""}>{current.response}</pre>
                <div className={cn("response-note", step === 2 && "text-critical")}>
                  <span>{step === 2 ? "×" : "✓"}</span>
                  {step === 2
                    ? "TENANT_A → TENANT_B · BOUNDARY VIOLATED"
                    : "AUTHORIZED BASELINE CAPTURED"}
                </div>
              </div>
            </div>
          ) : (
            <div className="jwt-panel">
              <p className="telemetry mb-5 text-muted-foreground">
                DECODED JWT CLAIMS · SYNTHETIC SESSIONS
              </p>
              <div className="grid grid-cols-2 gap-4">
                {["alice", "bob"].map((name, i) => (
                  <div key={name}>
                    <p className="mb-3 font-mono text-xs text-primary">
                      {name.toUpperCase()} / TENANT {i === 0 ? "A" : "B"}
                    </p>
                    <pre>{`{\n  "sub": "usr_${name}",\n  "tenant_id": "tenant_${i === 0 ? "a" : "b"}",\n  "role": "member"\n}`}</pre>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-xs text-critical">
                Same privilege level. Different tenant. No shared object access.
              </p>
            </div>
          )}
          <div className="console-bottom">
            <span className="text-primary">↳</span>
            <span>{current.note}</span>
          </div>
        </div>
      </div>
      <div className="console-footer">
        <span>
          <span className="text-primary">03</span> STEPS <span className="mx-3 text-border">/</span>{" "}
          <span className="text-primary">02</span> IDENTITIES{" "}
          <span className="mx-3 text-border">/</span> <span className="text-critical">01</span>{" "}
          VERIFIED FINDING
        </span>
        <span className="hidden sm:inline">EVIDENCE, NOT A SCORE.</span>
      </div>
    </div>
  );
}

const before = [
  "router.get('/invoices/:id', requireAuth,",
  "  async (req, res) => {",
  "    const invoice = await db.invoice.findUnique({",
  "      where: { id: req.params.id }",
  "    });",
  "    return res.json(invoice);",
  "  }",
  ");",
];
const after = [
  "router.get('/invoices/:id', requireAuth,",
  "  async (req, res) => {",
  "    const invoice = await db.invoice.findFirst({",
  "      where: {",
  "        id: req.params.id,",
  "        tenantId: req.auth.tenantId",
  "      }",
  "    });",
  "    if (!invoice) return res.sendStatus(404);",
  "    return res.json(invoice);",
  "  }",
  ");",
];
export function RemediationDiff() {
  const [mode, setMode] = useState("diff");
  const [retested, setRetested] = useState(false);
  return (
    <div className="artifact-frame">
      <div className="console-titlebar">
        <div className="flex items-center gap-2 text-xs">
          <FileCode2 className="size-4 text-muted-foreground" />
          <span>routes/invoices.ts</span>
        </div>
        <span className="telemetry text-primary">PATCH / 01</span>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border px-4">
        <div className="flex gap-4">
          {["diff", "before", "after"].map((m) => (
            <Button
              variant="ghost"
              key={m}
              onClick={() => setMode(m)}
              aria-pressed={mode === m}
              className={cn("artifact-tab capitalize", mode === m && "artifact-tab-active")}
            >
              {m === "diff" ? "Unified diff" : m}
            </Button>
          ))}
        </div>
        <span className="font-mono text-[10px] text-muted-foreground">EXPRESS / TYPESCRIPT</span>
      </div>
      <div className="diff-code" tabIndex={0} aria-label="Tenant authorization code patch">
        {(mode === "before" ? before : after).map((line, i) => (
          <div
            key={i}
            className={cn(
              "diff-line",
              mode === "diff" && [2, 3, 4, 5, 6, 8].includes(i) && "diff-add",
            )}
          >
            <span className="line-number">{String(i + 1).padStart(2, "0")}</span>
            <span className="diff-symbol">
              {mode === "diff" && [2, 3, 4, 5, 6, 8].includes(i) ? "+" : " "}
            </span>
            <code>{line}</code>
          </div>
        ))}
        {mode === "diff" && (
          <div className="diff-line diff-remove">
            <span className="line-number">—</span>
            <span className="diff-symbol">−</span>
            <code>where: &#123; id: req.params.id &#125;</code>
          </div>
        )}
      </div>
      <div className="diff-retest">
        <div>
          <p className="text-xs font-medium">
            {retested ? "Cross-tenant request blocked" : "Verify the authorization boundary"}
          </p>
          <p className="mt-1 font-mono text-[10px] text-muted-foreground">
            {retested
              ? "ALICE → BOB'S INVOICE / 404 NOT FOUND"
              : "SYNTHETIC REGRESSION TEST / SAME REQUEST"}
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={() => setRetested((r) => !r)}>
          {retested ? <RotateCcw /> : <Play />}
          {retested ? "Reset" : "Replay test"}
        </Button>
      </div>
      {retested && (
        <div
          role="status"
          className="border-t border-primary/20 bg-primary/5 px-5 py-3 font-mono text-[11px] text-primary"
        >
          <Check className="mr-2 inline size-3" />
          Expected 404 · Received 404 · Tenant isolation restored (example)
        </div>
      )}
    </div>
  );
}

const assets = [
  {
    id: "api",
    name: "api.northstar.example",
    type: "REST API",
    detail: "Production API · 42 routes discovered · session authentication",
    x: 325,
    y: 100,
    warning: false,
  },
  {
    id: "staging",
    name: "staging.northstar.example",
    type: "STAGING",
    detail: "Public staging host · debug headers exposed · missing access gate",
    x: 150,
    y: 190,
    warning: true,
  },
  {
    id: "shadow",
    name: "legacy-api.northstar.example",
    type: "SHADOW API",
    detail: "Untracked legacy API · /v0/export responds without authentication",
    x: 480,
    y: 200,
    warning: true,
  },
  {
    id: "graphql",
    name: "/graphql",
    type: "GRAPHQL",
    detail: "Introspection enabled · __schema reveals 18 query operations",
    x: 310,
    y: 295,
    warning: true,
  },
];
export function SurfaceGraph() {
  const [selected, setSelected] = useState("shadow");
  const asset = assets.find((a) => a.id === selected) ?? assets[0];
  return (
    <div className="artifact-frame surface-frame">
      <div className="console-titlebar">
        <span className="flex items-center gap-2 text-xs">
          <GitBranch className="size-4 text-muted-foreground" />
          Attack surface topology
        </span>
        <span className="telemetry text-muted-foreground">[ ASM: RECON ]</span>
      </div>
      <div className="surface-graph">
        <svg
          viewBox="0 0 640 350"
          role="img"
          aria-label="Northstar attack surface showing a production API, staging host, shadow API and GraphQL endpoint"
        >
          <defs>
            <pattern id="crosshair-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 18 20 h 4 M 20 18 v 4" className="graph-grid" />
            </pattern>
          </defs>
          <rect width="640" height="350" fill="url(#crosshair-grid)" />
          <g className="graph-connections">
            <path d="M325 100 L150 190 L310 295 L480 200 L325 100 L310 295" />
            <path d="M150 190 L480 200" strokeDasharray="4 6" />
          </g>
          {assets.map((a) => (
            <g
              key={a.id}
              className={cn(
                "graph-node",
                a.warning && "graph-node-warning",
                selected === a.id && "graph-node-selected",
              )}
              onClick={() => setSelected(a.id)}
            >
              <rect x={a.x - 76} y={a.y - 24} width="152" height="48" rx="3" />
              <circle cx={a.x - 58} cy={a.y} r="3" />
              <text x={a.x - 47} y={a.y - 3}>
                {a.type}
              </text>
              <text x={a.x - 47} y={a.y + 11} className="graph-subtitle">
                {a.id === "api"
                  ? "42 routes"
                  : a.id === "staging"
                    ? "publicly exposed"
                    : a.id === "shadow"
                      ? "untracked /v0"
                      : "__schema enabled"}
              </text>
            </g>
          ))}
          <text x="28" y="32" className="graph-label">
            NORTHSTAR.EXAMPLE
          </text>
          <text x="28" y="330" className="graph-label">
            SYNTHETIC SCOPE · 04 ASSETS
          </text>
        </svg>
      </div>
      <div className="flex gap-1 overflow-x-auto border-y border-border p-2">
        {assets.map((a) => (
          <Button
            key={a.id}
            variant="ghost"
            size="sm"
            aria-pressed={selected === a.id}
            onClick={() => setSelected(a.id)}
            className={cn("font-mono text-[9px]", selected === a.id && "bg-accent text-primary")}
          >
            {a.type}
          </Button>
        ))}
      </div>
      <div className="surface-detail">
        <Globe className="mt-1 size-4 shrink-0 text-primary" />
        <div>
          <p className="break-all font-mono text-[11px] text-foreground">{asset?.name}</p>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">{asset?.detail}</p>
        </div>
      </div>
    </div>
  );
}

export function ComparisonMatrix() {
  const rows = [
    ["Testing cadence", "Once a year", "Scheduled scans", "Every deployment"],
    [
      "Application context",
      "Manual investigation",
      "Patterns & signatures",
      "Business logic & identities",
    ],
    [
      "Authorization testing",
      "Sampled manually",
      "Single-session coverage",
      "Multi-identity attack chains",
    ],
    [
      "Finding evidence",
      "Point-in-time report",
      "Potential vulnerability",
      "Reproducible HTTP proof",
    ],
    ["After the fix", "Separate engagement", "Rescan for a pattern", "Replay the exploit path"],
  ];
  return (
    <div className="matrix-scroll">
      <table className="comparison-table">
        <thead>
          <tr>
            <th>ASSESSMENT MODEL</th>
            <th>Legacy annual pentest</th>
            <th>Pattern-matching DAST</th>
            <th>
              <span className="text-primary">Defuse</span>
              <span className="mt-1 block font-mono text-[9px] font-normal text-muted-foreground">
                CONTINUOUS OFFENSIVE ENGINE
              </span>
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={i}>{cell}</th>
                ) : (
                  <td key={i} className={i === 3 ? "matrix-defuse" : ""}>
                    {i === 3 && <Check className="mr-2 inline size-3 text-primary" />}
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ScopePolicy() {
  return (
    <div className="scope-policy">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <span className="telemetry text-muted-foreground">scope.config.yaml</span>
        <span className="telemetry text-primary">[ ENFORCED ]</span>
      </div>
      <pre>
        {
          "scope:\n  hosts: [api.northstar.example]\n  identities: [tenant_a, tenant_b]\n  discovery: read_only\n  validation: non_destructive\n  request_budget: bounded\n  excluded_routes: [/payments/execute]\n  credentials: short_lived\n  evidence: redacted"
        }
      </pre>
      <div className="border-t border-border px-5 py-3 font-mono text-[10px] text-muted-foreground">
        <LockKeyhole className="mr-2 inline size-3 text-primary" />
        No scope. No execution.
      </div>
    </div>
  );
}
