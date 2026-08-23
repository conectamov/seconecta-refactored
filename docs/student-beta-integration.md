# Student beta integration

The beta website uses the same canonical `Student`, preferences, opportunity catalog, journey, and recommendation services as WhatsApp. The browser never receives the backend access token.

## Request boundary

```text
Browser
  -> /api/seconecta/* (Next.js BFF)
  -> Railway /api/v1/*
```

The BFF has an explicit route allowlist. WhatsApp verification stores the returned Student JWT in a secure, `HttpOnly`, `SameSite=Lax` cookie. Logout and upstream authentication failures clear that cookie. `SECONNECTA_API_URL` is server-only.

## Feature flags and rollback

Each subsystem can be disabled independently without reverting a deployment:

- `NEXT_PUBLIC_SECONNECTA_STUDENT_ENABLED`: WhatsApp login, profile, preference sync, and cross-device Journey;
- `NEXT_PUBLIC_SECONNECTA_CATALOG_ENABLED`: Railway catalog and canonical detail pages;
- `NEXT_PUBLIC_SECONNECTA_RECOMMENDATIONS_ENABLED`: Student ranking and behavior telemetry.

When the catalog flag is enabled, an API failure renders an unavailable state. It never falls back to prototype opportunities. The old local catalog remains only as an explicit rollback mode while the flag is disabled.

Anonymous saves are imported with a stable import identifier when a Student signs in. The backend import endpoint is idempotent; local data is removed only after the import succeeds. Subsequent saves and removals use optimistic concurrency and idempotency keys.

## Canonical onboarding mapping

The browser keeps a local onboarding draft for anonymous continuity. Once authenticated, it writes the same canonical codes used by WhatsApp to `/students/me/preferences`:

- educational stage and current grade;
- up to five canonical subjects;
- one primary goal;
- one experience level;
- `wants_international` when the goal is `STUDY_ABROAD`.

The website does not write narrative text into structured `interests`. Derived display themes stay local and never compete with the canonical preference snapshot.

## Recommendations and telemetry

Authenticated Students consume `/students/me/recommendations?surface=website`. Recommendation cards record an `IMPRESSION` only after at least half the card becomes visible and record `OPEN` on navigation. Event identifiers include the recommendation run and impression and use deterministic idempotency keys for the browser session. Save, unsave, and official-page visits are recorded by the Journey integration.

## Vercel beta

Project: `seconecta-beta`

Repository: `conectamov/seconecta-refactored`

Production branch: `beta`

Required production variables:

```dotenv
SECONNECTA_API_URL=https://api.seconecta.org/api/v1
NEXT_PUBLIC_SITE_URL=https://beta.seconecta.org
NEXT_PUBLIC_SECONNECTA_STUDENT_ENABLED=true
NEXT_PUBLIC_SECONNECTA_CATALOG_ENABLED=true
NEXT_PUBLIC_SECONNECTA_RECOMMENDATIONS_ENABLED=true
```

Vercel Authentication remains enabled during development. Validate the generated `.vercel.app` deployment before assigning `beta.seconecta.org`. The existing `main`, `seconecta.org`, and `www.seconecta.org` are outside this beta cutover.

Rollback is performed by switching any affected flag to `false` and redeploying the beta project. Domain assignment can be moved back independently; no backend schema rollback is required by this frontend release.
