# AGENTS.md

## Mission
Build a premium, cinematic import/export business website. UI/UX is the top design priority, without compromising accessibility, speed, or security.

## Proposed stack
Next.js App Router, TypeScript, Tailwind CSS, Supabase, Cloudinary, selective Motion/GSAP, Vercel.

## Commands
After scaffolding, check `package.json` first. Expected commands: `npm install`, `npm run dev`, `npm run build`. Use `npm run lint`, `npm test`, or `npx tsc --noEmit` only when applicable and configured.

## Rules
1. Public visitors may view published videos, products and services, and submit inquiries. They must NEVER modify content.
2. Only the authenticated OWNER may upload, replace, reorder, enable/disable, publish, or delete videos or edit website content.
3. Enforce owner authorization on the server and with database/storage policies; hiding UI controls is insufficient.
4. Never commit secrets, expose privileged API keys to the browser, or hardcode credentials.
5. Use dynamic video metadata rather than hardcoding homepage video lists.
6. Autoplay videos muted where supported; provide pause controls, poster fallbacks, and reduced-motion behavior.
7. Lazy-load noncritical media; optimize video for mobile and avoid downloading all videos on page load.
8. Use semantic HTML, keyboard-accessible controls, responsive layouts, and readable contrast.
9. Build reusable TypeScript components with clear error, empty, and loading states.
10. Validate uploads, apply file size limits, and handle partial failures safely.
11. Do not invent certifications, partnerships, statistics, operating countries, or testimonials.
12. Use properly licensed media and get approval for customer-facing business claims.

## Before completion
Check relevant scripts, test owner and visitor permissions (including direct API calls), review mobile playback and reduced motion, and report what was and was not tested.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
