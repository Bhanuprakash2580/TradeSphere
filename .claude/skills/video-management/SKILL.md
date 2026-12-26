---
name: video-management
description: Implement or troubleshoot cinematic homepage video playback and secure owner-only video management. Use for video uploads, replacements, deletion, ordering, publishing, or authorization.
---

# Video management

## Goal
Public visitors watch and scroll through published cinematic videos. Only the authenticated business OWNER can change them.

## Public playback
- Query published, active videos in display order.
- Provide muted autoplay where supported, poster fallbacks, pause controls, and scroll/keyboard navigation.
- Respect reduced-motion preferences; load only necessary videos and optimize mobile delivery.

## Owner dashboard
- Require authenticated owner access to upload, preview, replace, delete, reorder, and publish/unpublish videos.
- Keep draft edits separate from published content when feasible.
- Confirm destructive actions and show clear progress, errors, and success messages.

## Suggested metadata
`id`, `title`, `description`, `media_public_id`, `video_url`, `thumbnail_url`, `display_order`, `is_active`, `created_at`, `updated_at`.
Adapt schema to real requirements; use stable identifiers and database constraints.

## Security
1. Authenticate each mutation request server-side.
2. Authorize the OWNER role on every upload, update, delete, and reorder endpoint.
3. Apply appropriate Supabase row-level security/storage policies; deny visitor writes.
4. Keep Cloudinary signing secrets and service credentials server-side.
5. Validate MIME/type, size, ownership, and allowed operations; rate-limit as appropriate.
6. Never trust hidden buttons or client-supplied roles as security controls.

## Safe replacement and deletion
- Upload and validate replacement first; update published reference only after success.
- Preserve the old asset if publication fails; clean up orphaned media safely.
- Confirm deletion and avoid leaving broken references.

## Acceptance tests
- Owner can upload, replace, reorder, publish, unpublish, and delete.
- Visitor can watch published videos and submit inquiries, but cannot mutate content.
- Unauthenticated and non-owner direct API requests fail.
- Broken media shows fallback; mobile and reduced-motion modes remain usable.
- Report tested commands, outcomes, and unresolved issues.
