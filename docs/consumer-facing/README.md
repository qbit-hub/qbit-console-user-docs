# Consumer-facing documentation

## Purpose

Maintain the canonical Persian guides used by people who use and operate Qbit Console.

## Scope

This directory covers supported Console onboarding, workspace and server management, monitoring, alerts, billing visibility, settings, security, and troubleshooting. Announced features with unavailable workflows must be labeled as coming soon. Repository operations, internal designs, agent instructions, and website implementation belong elsewhere.

## Placement Rules

Place customer-oriented product walkthroughs and troubleshooting here. For example, `remote-servers.md` explains customer server registration and `monitoring.md` explains resource snapshots. A guide to debugging the site’s search-index build belongs under [internal documentation](../internal/README.md).

## Directory Tree

```text
consumer-facing/
├── README.md               Maintainer guide to placement and publication
├── alerts-notifications.md Alerts, rules, and notification destinations
├── billing.md               Plans and billing visibility
├── coming-soon.md           Availability of announced features
├── getting-started.md       Console onboarding
├── monitoring.md            Resource monitoring and snapshots
├── remote-operations.md     Remote operations and terminal
├── remote-servers.md        Registration and remote server management
├── security.md              Customer-facing security guidance
├── settings.md              Account and panel settings
├── troubleshooting.md      Customer troubleshooting
├── workload-deployment.md   Image workload deployment
└── workspaces.md            Accounts and workspaces
```

The [parent guide](../README.md) explains the bilingual layout. English uses matching filenames and IDs under [the Docusaurus-managed translation directory](../../i18n/en/docusaurus-plugin-content-docs/current/).

## File Organization Rules

Use descriptive kebab-case Markdown filenames and keep existing filenames and IDs stable. Group related tasks when the section grows, and split long guides along customer workflow boundaries. Cross-link repository paths relatively and keep established public route links and fragments working in both languages. If a guide needs an asset, store the asset with eligible consumer content and record its exact publication path.

## AI Agent Instructions

Read the [parent guide](../README.md) and this file before editing or moving a guide. Add a customer alert setup tutorial here, and place a repository maintenance runbook in `../internal/`. Update the tree, translation, sidebar, and relevant approvals when adding an eligible page. Verify examples against supported behavior.

## Publication Rules

Membership alone does not authorize publication. Every standalone page must match an exact filename in the [Docusaurus publication list](../../docusaurus.config.ts), with its English counterpart at the matching locale path. Shared publication requires explicit document, translation, and asset entries in the Portal’s exact-path allowlist and an immutable full source commit SHA. This README is maintainer guidance and is excluded from public pages, navigation, and search.
