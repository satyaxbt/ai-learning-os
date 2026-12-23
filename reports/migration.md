# Redesign v2

Baseline 2e7bbc3, Next 15 App Router, npm ci and npm run build (91 pages), Node 24 on Windows. The original snapshot and commit are retained. Vercel analytics, NEXT_PUBLIC_SITE_URL and www.nurailabs.xyz fallback, icons, Open Graph image, redirects and hosting configuration stay in place. No database migration.

- /course, /course/{module}, /course/{module}/{lesson} and section fragments retain their slugs. The existing progress key stays module/lesson.
- /prompts#slug maps to /prompt-lab/slug. Direct /pustaka/slug prompt links still render the same content. /workflows#slug maps to /pustaka/workflow-slug. See [URL inventory](urls-v2.csv). Existing Next redirects into these indexes stay enabled.
- /blog and /blog/{slug} keep their URLs. /glossary?q=term has an Indonesian counterpart /glosarium?q=term. /skill-check remains optional and separate.
- Beginner review content uses isolated IDs. Without drafts the beginner shelf uses six existing modules. Never point old bookmarks at unpublished lessons.

Rollback before release by closing the PR. After an approved cutover, revert the merge in a new PR and restore the previous approved deployment. Preserve storage keys, environment and DNS.
