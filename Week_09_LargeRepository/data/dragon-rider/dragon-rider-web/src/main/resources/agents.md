# `dragon-rider-web/src/main/resources` guidance

## Purpose
Production runtime resources and module configuration.

## Main files/components
Direct files: `dragon-rider-embedded.css`, `dragon-rider-embedded.js`, `dragon-rider-messages.properties`, `dragon-rider-messages_de.properties`, `dragon-rider-messages_en.properties`, `dragon-rider-messages_es.properties`, `dragon-rider-messages_fr.properties`, `dragon-rider-messages_ja.properties`, `dragon-rider-messages_pt_BR.properties`, `dragon-rider-monitoring.html`, `dragon-rider-template.html`, `dragon-rider.xml` (and 1 more direct files). Child folders: `META-INF`, `static`, `views`

## Coding conventions
Preserve resource paths, names, encodings, and formats because Java/Spring/web configuration may load them by exact path. Do not commit environment-specific credentials. This refines the nearest project/module guidance in [dragon-rider-web agents.md](../../../agents.md).

## Important dependencies
Inherited from the owning guide [dragon-rider-web agents.md](../../../agents.md); module dependencies are declared in that module's `pom.xml`, and common versions are managed by the root parent POM. This directory should not add dependencies on its own.

## Common modification patterns
Keep changes local to this package/resource area, preserve callers and exact resource paths, and update matching production/test or configuration consumers together. For Java packages, follow neighboring classes and the module's public abstractions; for assets/configuration, preserve established names and formats.

## Testing considerations
Verify the owning component loads these resources and run `mvn -pl dragon-rider-web -am test`. UI assets may also require a browser/manual smoke test.
