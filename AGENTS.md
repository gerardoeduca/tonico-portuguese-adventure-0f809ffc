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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Application architecture
- Course content stays in `src/content/`; private reads, grading and corrections go through authenticated server functions so answers and other students' data never reach the browser.
- The public landing and auth routes stay outside `src/routes/_authenticated/`; role-specific pages also verify permissions in their server functions.
- Course grade calculations live in `src/lib/grades.ts` with tests for the school's configured weights and approval rules.

- The campus workspace uses semantic campus/kids tokens and a shared navigation shell; age-specific styling must not change grading or permissions.
- Public contact submissions use a validated server function with a honeypot, protected storage and fixed owner notifications; never accept arbitrary email recipients.
- Course catalog reads require an active program and area; authenticated admins and related group members retain access to inactive courses so existing teaching workflows remain available.
- Area reads expose active rows only, except to admins and related group members; resolve group area IDs with the narrowly scoped helper to avoid recursive catalog policies. Keep the transactional regression in `src/test/areas-rls.sql`.
- Public launch pricing and promotion dates are read from `course_launch_offer`; administrator-only writes are validated in server functions and RLS so visitors cannot change the offer.
- Interest responses use a separate protected table and anonymous validated server submission; they never create enrollments or payments, because availability is not a reservation.

- The initial classrooms read only `src/content/introductorio.ts`; keep the extended syllabus separate so introductory reads and submissions remain limited to the first cycle.
- Tonico uses a bounded conversation and server-only Gateway SDK calls with public live offer data; the current children/adults offer overrides the older assistant brief to avoid false prices or certificates.
- Owner signup uses app-owned auth lifecycle triggers; grant the configured owner role only after email verification to prevent claiming an unverified owner email.
- Guardian navigation and server authorization share `guardian-access.ts`; admins can inspect all guardian links, while guardians remain scoped to their own links and RLS.
- Phone installation uses a static manifest and local public icons without a service worker, so authenticated pages remain online-only and are not cached.
- Provide a separate opaque maskable mascot icon with the face inside the central safe circle, so Android can crop it without adding a white inset.
- Keep the Tonico widget above the publishing badge and size its dialog to the remaining viewport so both controls stay reachable on phones.
