# Contributing to n8n-nodes-screpy

Thank you for helping improve the official Screpy node for n8n.

## Development Setup

Requirements:

- Node.js 22.22.0 or later
- npm
- Git
- A Screpy API key for manual workflow verification

Install dependencies:

```bash
npm install
```

Run the required checks:

```bash
npm run lint
npm run build
```

Use `npm run dev` when manual verification in a local n8n instance is necessary. The `@n8n/node-cli` development command provides n8n and hot reload, so a global n8n installation is not required.

## Architecture

- `credentials/` contains Screpy API authentication.
- `nodes/Screpy/resources/` groups operation descriptions by REST API resource.
- `nodes/Screpy/shared/` contains reusable UI descriptions and request transforms.
- `icons/` contains the official light and dark node icons.

The authoritative API contract is the Screpy REST API V1 OpenAPI specification. Each documented operation must have one matching resource operation in the node.

## Contribution Rules

- Follow current official n8n node development and UX guidelines.
- Keep all user-facing text in English.
- Do not add runtime dependencies. Verified n8n community nodes cannot use them.
- Never log API keys or response data that may contain private account information.
- Preserve Screpy's public UID terminology and API field names.
- Treat cursors as opaque values.
- Keep changes focused and document new or changed operations in the README.
- Add an entry under **Unreleased** in `CHANGELOG.md` for user-visible changes.

## Pull Requests

1. Create a focused branch from the current default branch.
2. Make the smallest complete change.
3. Run lint and build checks.
4. Describe the API behavior and n8n UI impact in the pull request.
5. Include manual verification steps when the change affects runtime behavior.

By contributing, you agree that your contribution is licensed under the MIT License.
