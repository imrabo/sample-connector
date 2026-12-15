# ImRabo Sample Connector

A minimal, typed starter connector built with the ImRabo Connector SDK.

This repository demonstrates a connector manifest, a host-mediated API-key connection request, and an operation using the host HTTP client. It does not contain a real provider integration or implement credential storage, OAuth callbacks, token refresh, account isolation, network policy enforcement, or the ImRabo desktop host.

## Workspace layout

The local SDK dependency expects this sibling-repository layout:

```text
imrabo/
├── connector-sdk/
└── sample-connector/
```

Clone using the configured personal SSH alias:

```bash
mkdir imrabo
cd imrabo
git clone git@github-personal:imrabo/connector-sdk.git
git clone git@github-personal:imrabo/sample-connector.git
```

## Requirements

- Node.js 22.14 or newer (Node 24 recommended)
- Corepack
- pnpm 10.34.10

## Install and build

Build the SDK first because its package exports generated files from the dist/ directory.

```bash
cd connector-sdk
corepack pnpm@10.34.10 install --frozen-lockfile
corepack pnpm@10.34.10 build
cd ../sample-connector
corepack pnpm@10.34.10 install
corepack pnpm@10.34.10 check
```

The sample links to the local SDK with link:../connector-sdk/packages/sdk. This is intentional for local SDK development and does not depend on an npm publication. The SDK is currently versioned as 0.1.0; change the dependency to ^0.1.0 after that package is published to npm and the sample should consume the registry release instead.

## Project structure

- src/index.ts defines the connector manifest, connection request, lifecycle, and operation.
- tests/connector.test.ts verifies the exported connector contract.
- tsup.config.ts builds an ESM artifact and bundles the SDK into the output.

## Development commands

| Command        | Purpose                                 |
| -------------- | --------------------------------------- |
| pnpm sdk:build | Build the sibling Connector SDK         |
| pnpm typecheck | Type-check the sample and SDK types     |
| pnpm test      | Run sample contract tests               |
| pnpm build     | Build the distributable connector entry |
| pnpm check     | Run typecheck, tests, and build         |
| pnpm format    | Format source and configuration files   |

## Authentication and host responsibilities

The sample calls context.auth.requestCredential() instead of reading secrets itself. The host must collect and store the credential securely and associate it with the returned account. Operations use context.http.request() with an account identifier so the host can apply account isolation and authenticated request policy.

The example endpoint is https://api.example.com/v1/status; it is a placeholder, not a live integration. Replace it and request only the minimum permissions needed for a real provider. Never put API keys, OAuth client secrets, or refresh tokens in source code or the manifest.
