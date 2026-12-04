# `dragon-rider-core/src/main/resources` guidance

## Purpose
Production runtime resources and module configuration.

## Main files/components
Direct files: `dragon-rider-1.2.0.xsd`, `dragon-rider-1.3.0.xsd`, `dragon-rider-1.4.0.xsd`, `dragon-rider-1.5.xsd`, `dragon-rider-1.6.xsd`, `schema-ddl-db2.sql`, `schema-ddl.sql`, `schema-drop.sql`. Child folders: No child directories.

## Coding conventions
Preserve resource paths, names, encodings, and formats because Java/Spring/web configuration may load them by exact path. Do not commit environment-specific credentials. This refines the nearest project/module guidance in [dragon-rider-core agents.md](../../../agents.md).

## Important dependencies
Inherited from the owning guide [dragon-rider-core agents.md](../../../agents.md); module dependencies are declared in that module's `pom.xml`, and common versions are managed by the root parent POM. This directory should not add dependencies on its own.

## Common modification patterns
Keep changes local to this package/resource area, preserve callers and exact resource paths, and update matching production/test or configuration consumers together. For Java packages, follow neighboring classes and the module's public abstractions; for assets/configuration, preserve established names and formats.

## Testing considerations
Verify the owning component loads these resources and run `mvn -pl dragon-rider-core -am test`. UI assets may also require a browser/manual smoke test.
