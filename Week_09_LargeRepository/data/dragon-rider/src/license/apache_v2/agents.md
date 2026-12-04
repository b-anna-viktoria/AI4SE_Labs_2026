# `src/license/apache_v2` guidance

## Purpose
License templates and metadata used for existing source-license headers.

## Main files/components
Direct files: `header.txt`, `license.txt`. Child folders: No child directories.

## Coding conventions
Follow the parent module's source/resource layout; keep runtime assets separate from test fixtures. This refines the nearest project/module guidance in [project agents.md](../../../agents.md).

## Important dependencies
Inherited from the owning guide [project agents.md](../../../agents.md); module dependencies are declared in that module's `pom.xml`, and common versions are managed by the root parent POM. This directory should not add dependencies on its own.

## Common modification patterns
Keep changes local to this package/resource area, preserve callers and exact resource paths, and update matching production/test or configuration consumers together. For Java packages, follow neighboring classes and the module's public abstractions; for assets/configuration, preserve established names and formats.

## Testing considerations
Follow the nearest module testing instructions and validate the owning Maven module and its reactor prerequisites.
