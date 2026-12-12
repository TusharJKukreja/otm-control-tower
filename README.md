# OTM CONTROL TOWER — By Tushar Kukreja

A unified OTM knowledge platform: official documentation navigation, blogs, practical learning, interview Q&A, community discussions, tools and a personal workspace. The application uses Next.js + Payload CMS + PostgreSQL so the public experience and visual admin live in one codebase.

## Design direction

The visual system takes broad inspiration from the clarity, restrained typography, whitespace, strong information hierarchy and precise interaction patterns associated with respected global software companies such as Stripe and Linear. It does not copy their branding, layouts, logos or proprietary assets. Brand identity is original to OTM Control Tower: deep ink, teal, warm orange accents, editorial typography and compact data-oriented surfaces.

## Requirements

- Node.js 22.23.5 or newer (the current Payload installation requirements should be checked before upgrading framework versions)
- PostgreSQL 14+
- npm 10+ or pnpm

## Local setup

1. Extract this project to a folder.
2. Copy `.env.example` to `.env`.
3. Create a PostgreSQL database named `otm_control_tower` (or update `DATABASE_URL`).
4. Set `PAYLOAD_SECRET` to a long random secret.
5. Install dependencies: `npm install`.
6. Start development: `npm run dev`.
7. Open `http://localhost:3000`. Open `/admin` to create the first administrator account.

The first account created through Payload's create-first-user flow should be the site administrator. Do not expose administrator account creation publicly after initial setup. The Users collection is intended for the single owner/admin in this initial build; member authentication and self-service signup are deliberately not enabled in this starter release.

## Admin content collections

- Articles — rich-text blogs, draft versions, SEO fields and publication metadata.
- Learning Topics — OTM module, release, title, summary and official Oracle URL.
- Questions — interview questions, answers, categories, difficulty and tags.
- Discussions — community threads and moderation status.
- Replies — discussion responses and accepted-answer marker.
- Tools — editable resource directory and ordering.
- Media — uploaded images and PDFs with alt text.
- Users — administrator authentication and role.

Payload automatically provides create, edit, delete, search and list management screens for configured collections. Custom admin views can be added as the platform grows.

## Important functional boundaries in this build

- The public website routes and visual shell are included.
- CMS collections and the Payload admin/API are configured for PostgreSQL.
- Public article and question lists read published records from the Payload REST API.
- OTM's official documentation is external. The learning module links open the Oracle 26C documentation landing page; they do not pretend to deep-link to unverified module pages or copy Oracle content.
- The tools directory includes the existing project links supplied for this platform.
- The initial member-facing forum posting, replies, bookmarks, personal notes, notifications and member registration UI are not yet wired to authenticated workflows. The collections and page surfaces provide the foundation, but these interactions require the next implementation pass and security review.
- No production credentials, database, cloud storage or hosting account are included. No deployment has been performed.

## Existing content migration

Keep the original Docusaurus source and original ZIP backups untouched. Import existing OTM articles, questions and documentation into this system only after checking each source and mapping fields. The existing Hashnode blog should remain live until every migrated article and redirect is verified.

## Security before production

- Replace the development secret and use a private PostgreSQL database.
- Configure HTTPS, backups, rate limiting and database connection restrictions.
- Review Payload collection access policies before enabling member signup or public posting.
- Add spam controls, reporting, moderation and abuse handling before opening the forum.
- Configure object storage for production media; local uploads are for development only.

## License and independence

This is an independent community project and is not affiliated with or endorsed by Oracle. Oracle documentation remains hosted and controlled by Oracle.
