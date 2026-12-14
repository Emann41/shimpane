# KNUST Academic Hub

A responsive Next.js application concept for discovering and sharing KNUST learning resources. The current interface is runnable without credentials and uses clearly labeled demonstration content. Its upload form performs client-side validation and session-only display; it does not persist files. Connect Supabase using the setup below to enable durable authentication, storage and moderation.

## Run locally

1. Install Node.js 20 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and fill in a Supabase project URL and anon key.
4. Run the SQL in `supabase/schema.sql` using the Supabase SQL editor.
5. Run `npm run dev` and open `http://localhost:3000`.

## Supabase setup

Enable email/password auth in Supabase. The schema creates profiles, academic catalog, resources, moderation status, downloads, bookmarks, ratings, comments, reports and notifications with RLS. Keep the service role key server-side only; never expose it with a `NEXT_PUBLIC_` prefix. Configure email confirmation and password recovery in Supabase Auth. Provision initial moderator/admin roles only through a trusted SQL editor or server-side admin process.

Storage bucket `academic-resources` is private and limited to 20 MB. Production upload handling should use an authenticated server action/API route to validate MIME type and file signature, write into a user-scoped path, insert a pending resource record, and issue short-lived signed download/preview URLs only for approved resources. The demo upload intentionally does not pretend to persist files.

## Current scope

Implemented: responsive landing page, resource library with keyword/category search, demo detail view, session bookmarks, and validated upload submission flow. The SQL schema and policies establish a backend foundation. Authentication screens, durable Supabase queries, PDF preview/download signing, moderation UI, notifications, and admin analytics still require integration before production use.
