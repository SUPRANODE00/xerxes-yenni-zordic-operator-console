# Xerxes · Yenni · Zordic — Operator Console

Sanitized public GitHub Page for Erik Ivan Rivera, DBA D3M13N 𖤐 CAPSULECRAFT.

- **Xerxes** — operator / approval gate
- **Yenni** — bot agent, device-status model (identifiers redacted)
- **Zordic** — bot agent, hosting/database model (hosts, users, passwords absent)

**Private backend:** `SUPRANODE00/xerxes-yenni-zordic-private-backend` (private repository).
This page is wired to it as a read-only window: paste a fine-grained, read-only GitHub token
into the operator field and the page fetches `diagnostics/models.json` from the private
repository via the GitHub API. The token is held in memory only and never stored.
Without a token, the page runs its built-in SIMULATED complex-diagnostics model.

`external_actions_enabled=false` · `human_approval_required=true` · SIMULATED by default.
No device, carrier, database, SFTP, or RF connection. No identifiers or credentials on this page.
