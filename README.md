# Insurance Agency

We are building a Ukrainian-language website for an insurance agency that acts as an insurance intermediary. Visitors should be able to understand the agency’s role, choose a type of insurance, and find out how to get in touch. The agency helps customers compare options and arrange coverage. The insurer issues the policy, handles claims, and pays benefits under the policy terms.

## How we work

### Tasks

- Track work in GitHub Issues. Each issue contains the scope, dependencies, acceptance criteria, and verification expected in the PR.
- Before starting, check the issue dependencies, make sure you’re assigned, and leave an update in the issue.

### Branches & PRs

- Merge into `main` through a PR reviewed by the repository owner. Work on a separate branch for each issue, using `<issue-number>-<short-name>`, for example `2-insurance-catalog`.
- Open one focused PR per issue and include `Closes #<issue-number>`.
- Include verification results. For UI changes, attach mobile and desktop screenshots.

### Commits

- Use `feat:`, `fix:`, `chore:`, `docs:`, or `test:` and include the issue number, for example `feat: add insurance catalog (#2)`.
- Keep the subject within 72 characters.

### Code

- Frontend: plain TypeScript and JavaScript, with semantic HTML and CSS. Enable strict mode for TypeScript and use explicit types at data boundaries.
- Backend: Node.js. Validate incoming requests on the server and keep service credentials in server-side environment variables.
- Keep request handlers focused on HTTP input and output. Put consultation and delivery logic in separate functions that can be tested independently.
- Use synthetic data in tests and exclude customer contact details from logs.

## Materials and scope for the first release

- Document how to run and verify the site locally in the first PR.
- Use materials approved by the owner. If the logo, contact details, company details, or list of partner insurers is missing, note it in the relevant issue.
- Use synthetic data for development and testing. Keep real customer data and secrets out of the repository, issues, PRs, and logs.
- Connect live consultation submissions once the delivery channel, the person responsible for handling requests, and the privacy notice have been approved. Until then, verify the flow in test mode.

## Local Development & Verification

From the `frontend/` directory:
```zsh terminal
npm install
npm run dev -- --host   # Start local dev server (also accessible on mobile)
npx tsc --noEmit        # Type-check without emitting files
npm run build           # Production build
