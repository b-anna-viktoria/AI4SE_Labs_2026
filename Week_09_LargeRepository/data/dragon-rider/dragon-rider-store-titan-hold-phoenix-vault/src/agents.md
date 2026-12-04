# `dragon-rider-store-titan-hold-phoenix-vault/src` guidance

## Purpose
Contents and namespace for `src` within dragon-rider-store-titan-hold-phoenix-vault; keep changes scoped to this subsystem.

## Main files/components
Direct files: No direct files; this folder groups its child components.. Child folders: `main`, `site`, `test`

## Coding conventions
Follow the parent module's source/resource layout; keep runtime assets separate from test fixtures. This refines the nearest project/module guidance in [dragon-rider-store-titan-hold-phoenix-vault agents.md](../agents.md).

## Important dependencies
Inherited from the owning guide [dragon-rider-store-titan-hold-phoenix-vault agents.md](../agents.md); module dependencies are declared in that module's `pom.xml`, and common versions are managed by the root parent POM. This directory should not add dependencies on its own.

## Common modification patterns
Keep changes local to this package/resource area, preserve callers and exact resource paths, and update matching production/test or configuration consumers together. For Java packages, follow neighboring classes and the module's public abstractions; for assets/configuration, preserve established names and formats.

## Testing considerations
Run `mvn -pl dragon-rider-store-titan-hold-phoenix-vault -am test` after behavior changes; place tests alongside the owning production code if this folder contains only configuration or resources.
