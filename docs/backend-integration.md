# Backend integration seam

This branch contains the typed client for the canonical Student opportunity
relationship. It intentionally does not replace the current local provider yet:
the active product worktree has uncommitted UX work and authentication is still
mocked there.

## Runtime setup

Set `NEXT_PUBLIC_SECONNECTA_API_URL` to the API v1 root, for example:

```text
http://localhost:8000/api/v1
```

Construct `SeConectaApiClient` with the Student access-token provider from the
authentication layer. Do not read a second user identity or create a website
profile solely for saved opportunities.

```ts
const client = new SeConectaApiClient({
  getAccessToken: () => auth.studentAccessToken,
});
const opportunities = new OpportunityApiService(client);
```

## Provider cutover

When the authentication provider exposes a real Student token:

1. hydrate the journey provider with `listRelationships()`;
2. keep local optimistic state while each mutation is pending;
3. send the relationship `version` as `expectedVersion`;
4. use one stable `idempotencyKey` for all retries of the same action;
5. replace optimistic state with the server response;
6. on HTTP 409, refetch and ask the user to repeat only if the intent cannot be
   merged safely;
7. retain localStorage only for anonymous pre-auth state, then call
   `importAnonymousRelationships()` once after authentication succeeds.

Opening the official URL must call `markOfficialVisit`; opening an opportunity
card must not. Recommendation feedback is a separate signal and must never
rewrite onboarding preferences directly.
