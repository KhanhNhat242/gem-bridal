<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## GEM Bridal — Project rules (MANDATORY)

Before any task in this repo, read and follow:

1. [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md) — single source of truth for scope and content (from Phiếu Dev 111).
2. [docs/RULES.md](docs/RULES.md) — mandatory rules for content, design, code, forms, SEO, and workflow.

Non-negotiables (summary; the files above win if anything differs):

- Never invent content: no prices, packages, opening hours, stats, awards, reviews, or testimonials not in REQUIREMENTS.md. Missing info → `TODO(content):` + add a question to REQUIREMENTS.md §9.
- All user-facing text is Vietnamese with diacritics; `<html lang="vi">`; fonts must include the `vietnamese` subset.
- Business/contact info lives only in `lib/site-config.ts`; colors only as theme tokens in `app/globals.css`.
- Do NOT use the "GEM Wedding – Ho Chi Minh" Maps link/coordinates; directions point to 56 Trần Văn Bỉnh, phường Tân Thành, Cà Mau until sale confirms.
- Primary goal of every page: lead the visitor to "Đặt lịch tư vấn" (booking form) or Call/Zalo/Messenger.
- Mobile-first; Server Components by default; `next/image` for all images.
- New info or new feature → update docs/REQUIREMENTS.md first, then code. Run `npm run lint` and `npm run build` before reporting done.
- If a request conflicts with these docs, stop and ask.
