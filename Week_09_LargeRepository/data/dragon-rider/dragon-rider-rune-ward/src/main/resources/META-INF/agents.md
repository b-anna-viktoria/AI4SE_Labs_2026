# `dragon-rider-rune-ward/src/main/resources/META-INF` guidance

## Purpose
Java runtime/framework metadata; preserve exact resource paths and registration formats.

## Main files/components
Direct files: `spring.handlers`, `spring.schemas`. Child folders: No child directories.

## Coding conventions
Preserve resource paths, names, encodings, and formats because Java/Spring/web configuration may load them by exact path. Do not commit environment-specific credentials. This refines the nearest project/module guidance in [dragon-rider-rune-ward agents.md](../../../../agents.md).

## Important dependencies
Inherited from the owning guide [dragon-rider-rune-ward agents.md](../../../../agents.md); module dependencies are declared in that module's `pom.xml`, and common versions are managed by the root parent POM. This directory should not add dependencies on its own.

## Common modification patterns
Keep changes local to this package/resource area, preserve callers and exact resource paths, and update matching production/test or configuration consumers together. For Java packages, follow neighboring classes and the module's public abstractions; for assets/configuration, preserve established names and formats.

## Testing considerations
Verify the owning component loads these resources and run `mvn -pl dragon-rider-rune-ward -am test`. UI assets may also require a browser/manual smoke test.
