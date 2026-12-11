# Documentation architecture

## Purpose

Use this guide to place, maintain, and review documentation for Qbit Console. The audience and purpose of a document determine its canonical location.

## Scope

- [Internal documentation](internal/README.md) serves maintainers, contributors, architects, and development agents. It covers repository and site maintenance, implementation decisions, and engineering procedures.
- [Consumer-facing documentation](consumer-facing/README.md) serves people using or operating Qbit Console. It covers supported workflows, product configuration, and troubleshooting.
- The root contains this guide and the two classifications. Keep website implementation, generated files, and repository-level agent or runtime instructions in their existing locations.

## Placement Rules

Place a guide for registering a remote server in `consumer-facing/`. Place a procedure for debugging the documentation site in `internal/`. Determine who will use the document and what they need to do. When the audience is ambiguous, keep the document at its current path and ask the maintainer to classify it before approving publication.

Add a directory only when its content needs grouping. Give every canonical documentation directory, including any documentation asset directory, a `README.md` that describes its real contents and links to its parent guide.

## Directory Tree

```text
docs/
├── README.md          Documentation architecture and placement rules
├── internal/         Maintainer guidance
│   └── README.md     Internal placement and exclusion rules
└── consumer-facing/  Canonical Persian product guides
    ├── README.md     Consumer placement and authorization rules
    └── *.md          Existing guides listed in the consumer-facing guide
```

The Docusaurus application and its static branding live outside `docs/`. Docusaurus manages English translations under `i18n/en/docusaurus-plugin-content-docs/current/`. Each translated Markdown file uses the same relative filename and document ID as its Persian page. Persian is RTL at `/guide/…` and English is LTR at `/en/guide/…`. Keep translated pages and sidebar entries in parity, using actual translations.

## File Organization Rules

- Use descriptive kebab-case filenames and Markdown by default. Use MDX only when there is a supported need for it.
- Use one H1, a meaningful title, and consistent heading levels. Preserve established IDs, slugs, and anchors.
- Group documents by audience and topic. Split a long document at a clear task boundary and add links to the resulting pages.
- Use relative links for repository files and relative asset references where the generator supports them. Update affected references when moving files and verify rendered links and anchors. Keep existing product route links stable in both locales.
- Keep document-specific assets in their owning classification. Keep site runtime assets in the site’s existing static directory.
- Label fenced code blocks with a language. Verify examples, specify version applicability, and distinguish implemented, experimental, deprecated, and planned behavior.

## AI Agent Instructions

Read this guide and the target directory’s `README.md` before creating or moving a document. Classify the audience first, keep existing URLs and publication contracts, and update any directory guides affected by a structural change.

For example, `consumer-facing/remote-servers.md` is the correct home for customer server registration. A guide to the repository’s deployment or maintenance workflow belongs in `internal/`, never beside customer instructions. Give publication review its own step after choosing a destination.

## Publication Rules

Internal content is permanently excluded from consumer-facing routes, navigation, and search. Directory guides are maintainer guidance and remain outside publication.

Consumer-facing membership establishes eligibility. The standalone site uses exact approved filenames in [Docusaurus configuration](../docusaurus.config.ts). Its English translation paths mirror that set. Shared publication through the Qbit Developer Docs Portal requires a separate exact-path allowlist for documents, translations, and assets and a complete immutable commit SHA. Review Portal path and pin updates separately from source-tree changes.
