# `dragon-rider-store-titan-hold-phoenix-vault/src/site/resources` guidance

## Purpose
Maven site documentation assets and source content.

## Main files/components
Direct files: No direct files; this folder groups its child components.. Child folders: `images`

## Coding conventions
Follow the parent module's source/resource layout; keep runtime assets separate from test fixtures. This refines the nearest project/module guidance in [dragon-rider-store-titan-hold-phoenix-vault agents.md](../../../agents.md).

## Important dependencies
Inherited from the owning guide [dragon-rider-store-titan-hold-phoenix-vault agents.md](../../../agents.md); module dependencies are declared in that module's `pom.xml`, and common versions are managed by the root parent POM. This directory should not add dependencies on its own.

## Common modification patterns
Keep changes local to this package/resource area, preserve callers and exact resource paths, and update matching production/test or configuration consumers together. For Java packages, follow neighboring classes and the module's public abstractions; for assets/configuration, preserve established names and formats.

## Testing considerations
No isolated unit test is expected; run the module Maven build if it consumes this content and inspect generated output when relevant.
