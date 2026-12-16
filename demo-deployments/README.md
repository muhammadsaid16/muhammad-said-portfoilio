# Public browser sandboxes

These deployments reuse the owner's original application frontends, pinned to the source commits in `sources.json`. The production source repositories are not modified. Patches and adapter templates here reproduce the sandbox variants; they are not full backend deployments.

- Imessage: https://imessage-muhammadsaid-demo.vercel.app/
- ClinicBook: https://clinicbook-muhammadsaid-demo.vercel.app/

Imessage uses the original Dexie demo workspace. Server session restoration and entry into the sign-in flow are disabled. Messages remain in the visitor's IndexedDB. It does not demonstrate PostgreSQL, Redis, multi-user delivery, or service-worker offline reload. The original repository retains those features.

ClinicBook uses the original UI with a browser transport adapter. Sample Patient, Doctor, and Admin roles replace real authentication. A versioned localStorage record stores sample clinics, services, appointments, simulated payments, and notifications per browser. No passwords are retained and there are no API or socket requests. Registration is disabled, and the login fields are read-only sample fields. A visible notice identifies the sandbox and provides a reset action. The adapter demonstrates UI flows rather than backend locking, JWT, queues, signed webhooks, or real payment processing. Do not enter personal or patient information.

Both deployments use `noindex` in metadata and the `X-Robots-Tag` response header. They require no database, backend credentials, or paid external service.

To reproduce:

```sh
node scripts/prepare-public-demos.mjs
```

The script creates a new temporary directory, checks out the pinned repositories, copies each frontend, and applies its patch. An optional destination must not already exist. It does not install dependencies or deploy automatically.

For Imessage, run `npm ci && npm run build` in the generated `imessage` directory. For ClinicBook, run `bun install && bun run build` in the generated `clinicbook` directory. Use Node 24. Verify sample flows, then deploy the directory with `vercel deploy --prod --yes --project <project from sources.json> --scope newmosaeed-2707s-projects`.

When updating an original application, update the pinned commit and review the patch against it, rerun type/build and browser checks, deploy, and update `sources.json` with the resulting deployment ID. Keep the ClinicBook adapter and notice in the `.template` files to avoid including a second application in the portfolio's TypeScript compilation. The Imessage lockfile template pins the standalone demo dependencies.
