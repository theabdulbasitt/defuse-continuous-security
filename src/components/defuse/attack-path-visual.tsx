type MapNodeProps = {
  x: number;
  y: number;
  width: number;
  title: string;
  meta: string;
  critical?: boolean;
};

function MapNode({ x, y, width, title, meta, critical = false }: MapNodeProps) {
  return (
    <g className={critical ? "map-node map-node-critical" : "map-node"}>
      <rect x={x} y={y} width={width} height="64" rx="2" />
      <rect className="map-node-signal" x={x + 12} y={y + 13} width="7" height="7" />
      <text className="map-node-title" x={x + 27} y={y + 20}>
        {title}
      </text>
      <text className="map-node-meta" x={x + 12} y={y + 45}>
        {meta}
      </text>
      <path className="map-node-corner" d={`M${x} ${y + 9}V${y}H${x + 9}`} />
      <path className="map-node-corner" d={`M${x + width - 9} ${y + 64}H${x + width}V${y + 55}`} />
    </g>
  );
}

export function AttackPathVisual() {
  return (
    <figure className="attack-path-visual" aria-labelledby="attack-path-caption">
      <div className="attack-path-hud attack-path-hud-top">
        <span>[ DEFUSE / PATH-01 ]</span>
        <span>SYNTHETIC TRACE</span>
      </div>

      <div className="attack-path-canvas">
        <svg
          viewBox="0 0 620 350"
          role="img"
          aria-label="Synthetic attack path from an authorized tenant A identity through a web application and invoice API to tenant B data, with a validated missing tenant check"
        >
          <defs>
            <pattern id="attack-dots" width="12" height="12" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="0.8" className="attack-dot" />
            </pattern>
            <pattern id="attack-grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M50 0H0V50" className="attack-grid-line" />
            </pattern>
          </defs>

          <rect width="620" height="350" className="attack-map-background" />
          <rect width="620" height="350" fill="url(#attack-grid)" />
          <rect x="0" y="34" width="182" height="260" fill="url(#attack-dots)" opacity="0.42" />
          <rect x="378" y="24" width="242" height="270" fill="url(#attack-dots)" opacity="0.34" />
          <rect x="184" y="160" width="190" height="140" fill="url(#attack-dots)" opacity="0.18" />

          <path className="attack-lane" d="M174 44V286M334 44V286M480 44V286" />
          <text className="map-lane-label" x="28" y="46">
            01 IDENTITY
          </text>
          <text className="map-lane-label" x="196" y="46">
            02 APPLICATION
          </text>
          <text className="map-lane-label" x="355" y="46">
            03 API
          </text>
          <text className="map-lane-label" x="496" y="46">
            04 DATA
          </text>

          <path className="attack-route-base" d="M24 206H182V134H340V206H478V124H604" />
          <path className="attack-route" d="M24 206H182V134H340V206H478V124H604" />
          <path className="attack-route-pulse" d="M24 206H182V134H340V206H478V124H604" />

          <circle className="attack-origin" cx="24" cy="206" r="4" />
          <rect className="attack-endpoint" x="599" y="119" width="10" height="10" />

          <MapNode x={44} y={174} width={116} title="SESSION A" meta="tenant: alpha" />
          <MapNode x={196} y={102} width={122} title="WEB APP" meta="app.acme.test" />
          <MapNode x={355} y={174} width={110} title="INVOICE API" meta="/invoices/:id" critical />
          <MapNode x={490} y={92} width={102} title="TENANT B" meta="invoice_9042" />

          <path className="attack-finding-link" d="M410 238V272" />
          <rect className="attack-finding-node" x="405" y="201" width="10" height="10" />
          <text className="map-annotation" x="410" y="264" textAnchor="middle">
            MISSING TENANT CHECK
          </text>
          <text className="map-request" x="28" y="320">
            GET /api/v1/invoices/9042
          </text>
          <text className="map-response" x="592" y="320" textAnchor="end">
            200 OK / CROSS-TENANT DATA
          </text>
        </svg>
      </div>

      <div className="attack-path-finding">
        <div className="attack-finding-heading">
          <span>VALIDATED FINDING</span>
          <span className="attack-severity">CRITICAL</span>
        </div>
        <strong>Cross-tenant invoice access</strong>
        <div className="attack-finding-proof">
          <span>
            <i />
            REPRODUCED WITH PROOF
          </span>
          <span>CWE-639</span>
        </div>
      </div>

      <figcaption id="attack-path-caption" className="attack-path-hud attack-path-hud-bottom">
        <span>02 IDENTITIES / 04 HOPS</span>
        <span>REPRODUCIBLE ATTACK PATH</span>
      </figcaption>
    </figure>
  );
}
