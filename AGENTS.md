<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

- Public waitlist signups go through a validated TanStack server function and the server-only privileged client; this keeps submissions private while allowing visitors to join without accounts.
- Keep interactive security demonstrations in the shared security-artifacts module with explicitly synthetic evidence; this reuses the same technical examples without implying live product telemetry.
- Derive access ticket IDs and referral URLs from the real queue number, preserving the existing waitlist role categories; this keeps confirmations accurate without changing private storage or implying referral rewards.
- Render the home hero artwork as a lightweight SVG attack-path schematic with explicitly synthetic evidence and colors resolved from CSS design tokens; this avoids a 3D runtime, hydration concerns, and a separate hardcoded palette.
- Keep the site-wide background grid in shared CSS tokens, including opaque access and footer bands; this maintains consistent lines across pages without overlaying controls or technical artifacts.
