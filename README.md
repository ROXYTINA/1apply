<p align="center">
  <img src="public/logo.png" alt="One Apply" width="260">
</p>

<h3 align="center">ដាក់ពាក្យម្ដង · Apply once</h3>

<p align="center">
  Scholarship and university applications for Cambodian Grade 12 graduates, without photocopies.<br>
  <a href="https://oneapply.rowly.tech"><strong>oneapply.rowly.tech</strong></a>
</p>

---

With the student's consent, verified records come from the institutions that hold them, through a CamDX-style data exchange. A prototype for the CamDX Hackathon 2026.

| | Page |
|---|---|
| Students | [/sign-in](https://oneapply.rowly.tech/sign-in) |
| Institutions publish openings | [/institute](https://oneapply.rowly.tech/institute) |
| Scholarship providers review | [/provider](https://oneapply.rowly.tech/provider) |

## How it works

```mermaid
flowchart LR
  S([Student]) -- consent --> A[One Apply]
  A -- request --> G{CamDX-style gateway}
  G -- only with consent --> M[MoI · identity]
  G --> E[MoEYS · BacII]
  G --> P[IDPoor · poverty status]
  G -. metadata only .-> L[(Log)]
  A --> R[Institution review]
```

- **No data without consent.** The gateway refuses the request.
- **Signed answers.** Each provider signs with its own key and the gateway checks it.
- **Nothing personal in the log.** Time, caller, service, status and duration.

## Real and simulated

| Working | Simulated |
|---|---|
| Consent, gateway checks, eligibility, portals | CamDX gateway and identifiers |
| The organizers' sandbox API | CamDigiKey sign-in |
| | Signatures (HMAC instead of PKI) |

No real personal data is used. Records are **organizer-provided synthetic** or **participant-created fictional** (`src/fixtures/`). Scholarships are fictional. This is a demo without real authentication.

## Run it

Needs Node 22 or newer.

```powershell
npm install
```

```powershell
Copy-Item .env.example .env.local
```

Fill in the three HMAC keys in `.env.local`, then:

```powershell
npm run dev
```

For the organizers' data, also set `ORGANIZER_API_TOKEN` and `DATA_SOURCE=organizer`, then run `npm run organizer:accounts`.

## AI & prior work

- Most of the code and design was generated with **Claude Code**, directed and reviewed by the team.
- The first prototype was built before the event (12–13 December 2026). During the event: the organizers' API connection, the institute portal and interface changes.
- Built with Next.js, React, Tailwind CSS, zod and Vitest. Fonts: Noto Sans Khmer and Lexend.
