# Product architecture

## Public information architecture
- Home: platform overview and entry points.
- OTM Learning: 14 business areas, official Oracle references, blogs and practical guides.
- Blogs: articles published through Payload.
- Interview Q&A: searchable question library.
- Community: discussion and reply records, moderation states.
- Tools Hub: curated external tools and project links.
- My Dashboard: personal saved resources, notes and history (member workflow integration pending).

## Admin information architecture
Payload `/admin` is the single owner control centre. The configured collections are the management interface for articles, learning topics, questions, discussions, replies, tools, media and users. Payload's built-in admin supports content CRUD, draft versions and access controls; the custom branded public shell is independent from the admin shell.

## Design principles
1. Calm, editorial, professional visual language.
2. Large readable type and generous line length.
3. Teal used for actions and active states, not decoration.
4. Navigation stays consistent across sections.
5. Mobile layouts collapse into a readable single-column flow.
6. Respect reduced-motion preferences and semantic HTML.
7. No Oracle logos, trade dress or copied documentation text.

## Data ownership
PostgreSQL is the source of truth for CMS content. Media is stored locally during development and should move to object storage in production. External Oracle documentation and linked tools remain externally hosted.
