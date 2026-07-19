# Chinar Hills Production Release Checklist

The application is intentionally blocked from production startup until the required environment and approval checks pass.

## 1. Client-approved information

- Confirm the responsible business/legal entity name and contact address.
- Supply and approve the final privacy policy, terms/disclaimer, privacy contact, effective date, lead-retention period, and deletion/request process.
- Supply verified RERA or other approval details only when documentation is available; otherwise keep all such claims unpublished.
- Confirm the public phone number and WhatsApp number.
- Approve the final brochure, map/embed URL, gallery media, amenity list, and any pricing or inventory intended for publication.
- Confirm that the only public plot-size options remain 1000, 1500, and 1800 sq.ft.

After the legal copy is replaced and approved, set `RELEASE_LEGAL_CONTENT_APPROVED=true`. Draft legal pages remain `noindex` and outside the sitemap until then.

## 2. Production infrastructure

- Provision PostgreSQL with encrypted connections, least-privilege application credentials, automated backups, tested restore procedures, monitoring, and retention controls.
- Run `npx prisma migrate deploy` against the production database.
- Provision DigitalOcean Spaces and its CDN with a least-privilege access key, approved object visibility, lifecycle rules, and backup/versioning decisions.
- Configure all variables listed in `.env.example` in the deployment secret manager. Do not commit a production `.env` file.
- Use HTTPS values for `NEXTAUTH_URL`, `NEXT_PUBLIC_SITE_URL`, the Spaces endpoint, and the Spaces CDN URL.
- Generate an authentication secret of at least 32 random characters.

## 3. Administrator bootstrap

- Temporarily set `ADMIN_NAME`, `ADMIN_EMAIL`, and a unique strong `ADMIN_PASSWORD` in a controlled environment.
- Run `npm run admin:create` once.
- Remove `ADMIN_PASSWORD` immediately after the administrator record is created. Production validation rejects a leftover bootstrap password.
- Verify role access and deactivate unused administrator accounts.

## 4. Abuse and edge protection

- Keep the application-level PostgreSQL rate-limit migration enabled.
- Configure provider-level WAF or rate limits for repeated POST requests, administrator sign-in traffic, obvious bots, and abusive source addresses.
- Confirm that the hosting proxy supplies a trustworthy client-IP header and strips spoofed forwarding headers.
- Set `RELEASE_EDGE_RATE_LIMITING_CONFIRMED=true` only after those controls are tested.

## 5. Analytics and consent

- Keep Google Analytics, Meta Pixel, and other marketing trackers disabled until the approved privacy policy and required consent flow are in place.
- Do not set analytics identifiers before approval; production validation rejects known analytics variables.
- If analytics is approved later, update the CSP, privacy policy, cookie/consent behavior, and regression tests together.

## 6. Final verification

Run against the release commit and production-like environment:

```text
npm run validate:production-env
npm run prisma:generate
npx prisma validate
npm run typecheck
npm run lint
npm run test:leads
npm run build
npm run verify:lead-form
npm run verify:admin
npm run verify:screenshots
```

- Smoke-test all public and admin routes at 390px, 768px, and 1440px.
- Confirm canonical URLs, Open Graph metadata, JSON-LD, `robots.txt`, and `sitemap.xml` use the live HTTPS origin.
- Confirm one H1 per public page, no horizontal overflow, no broken media, and no browser console errors.
- Submit a real test lead, verify the database record and admin workflow, then delete or clearly label test data.
- Test rate-limit responses, administrator lockout behavior, backup restore, upload/delete behavior, and a rollback deployment.
- Confirm no outdated project-size wording, unapproved pricing, unapproved amenities, invented distance claims, credentials, or secret values appear in source or production output.
