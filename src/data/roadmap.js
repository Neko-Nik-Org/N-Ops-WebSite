// Everything on the /roadmap page. Edit this file only; counts, meters, filters and the progress line follow.
//   stop.state: "done" | "now" | "next" | "later"   (only one "now")
//   item.s:     "working" | "building" | "design" | "planned"
// Wrap paths or domains in `backticks` to set them in mono.

export const statuses = {
  working: "Working build",
  building: "In development",
  design: "Design only",
  planned: "Planned",
};

export const statusHelp = {
  working: "Built and running today",
  building: "Being built right now",
  design: "Screens or plan ready, not built",
  planned: "On the list, not started",
};

export const roadmap = {
  updated: "Updated 3 December 2026",
  stops: [
    {
      name: "Foundation", when: "December 2026", state: "done",
      summary: "The control plane itself: the API, the web app and who can do what.",
      items: [
        { s: "working", title: "Core API", text: "The engine behind every action, written in Rust." },
        { s: "working", title: "Web app", text: "Manage everything from the browser. There's no CLI to install." },
        { s: "working", title: "Users and roles", text: "Invite your team and decide what each role is allowed to do." },
        { s: "working", title: "Server tags", text: "Group servers by tag. Filters and policies follow the tag." }
      ]
    },
    {
      name: "Vault", when: "Release 1, December 2026", state: "now",
      summary: "One place for every secret, sorted by project and environment.",
      items: [
        { s: "building", title: "Secrets per environment", text: "Variables, config files, notes and certificates for each project, kept apart for dev, staging and prod." },
        { s: "building", title: "Encryption and history", text: "AES-256-GCM encryption, with every earlier version kept." },
        { s: "building", title: "Import from .env", text: "Bring an existing `.env` file in with one upload." },
        { s: "design",   title: "Shared files and SSH keys", text: "Generate, add and rotate the keys your whole team uses." },
        { s: "design",   title: "My vault", text: "Private files and notes. Share them by link, with a password and an expiry date." },
        { s: "building", title: "Docs", text: "Setup guides and API reference at `docs.nops.app`." }
      ]
    },
    {
      name: "Fleet", when: "Release 2, January 2027", state: "next",
      summary: "From a fresh VPS to a managed fleet.",
      items: [
        { s: "building", title: "Server agent", text: "A small Go agent joins each server, checks in, and tells you when one goes offline." },
        { s: "design",   title: "Tools and workflows", text: "Run one command, or a saved sequence, on every server with a tag." },
        { s: "design",   title: "Access policies", text: "Choose which commands each server allows, from a shared command library." },
        { s: "planned",  title: "Browser terminal", text: "SSH from the browser. Every session is logged and recorded." },
        { s: "planned",  title: "Containers", text: "Manage Docker and Podman containers from the same dashboard." }
      ]
    },
    {
      name: "Approvals", when: "Release 3, February 2027", state: "next",
      summary: "Production changes need two people.",
      items: [
        { s: "design",  title: "Approvals", text: "A teammate signs off before a restart, a secret reveal or a risky command runs." },
        { s: "planned", title: "Audit trail", text: "Who did what, on which server, and who approved it." },
        { s: "design",  title: "Mobile apps", text: "iOS and Android companions. Sign in with a QR code and approve from your phone." }
      ]
    },
    {
      name: "Later", when: "After release 3", state: "later",
      summary: "Ideas we're shaping now. Tell us which ones you need first.",
      items: [
        { s: "planned", title: "Service health", text: "Status for PostgreSQL, Redis, RabbitMQ, ClickHouse and more." },
        { s: "planned", title: "Metrics and live logs", text: "Server metrics and service logs, streamed to the dashboard." },
        { s: "planned", title: "Audit export", text: "Download the audit trail for reviews and compliance." },
        { s: "planned", title: "Integrations", text: "Send alerts and approval requests to the tools your team already uses." }
      ]
    }
  ]
};
