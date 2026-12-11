# Internal documentation

## Purpose

Keep repository maintenance and engineering guidance available to the people who maintain this documentation property.

## Scope

This internal directory serves maintainers, contributors, architects, and development agents. It can hold repository procedures, documentation-site incident notes, and implementation decisions. Customer guides, runtime code, generated output, and secrets belong elsewhere.

## Placement Rules

A decision about preserving Docusaurus route IDs or a procedure for debugging the local documentation build belongs here. A customer guide for connecting a remote server belongs under [consumer-facing documentation](../consumer-facing/README.md).

## Directory Tree

```text
internal/
└── README.md  Internal placement and publication rules
```

See the [parent guide](../README.md) for shared documentation rules. Create topical directories and their own guides when actual internal content merits grouping.

## File Organization Rules

Use descriptive kebab-case Markdown filenames. Group related maintenance procedures and split large procedures by task. Link relatively to related repository files and existing anchors. Keep supporting assets within this internal classification and give any asset directory its own guide.

## AI Agent Instructions

Read the [parent guide](../README.md) and this file before adding internal content. For example, an explanation of how to investigate a broken build belongs here. A customer-facing explanation of why a monitoring snapshot is stale belongs in the consumer-facing guide. Update this tree when adding or moving a file or subdirectory.

## Publication Rules

This directory and every file below it must never enter consumer-facing publication, routes, navigation, search, or Portal imports. This directory guide is for maintainers.
