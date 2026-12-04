# dragon-rider-webapi-gryphon-codex guidance

## Purpose
Gryphon Codex JSON/API serialization integration layered on the web API.

## Main files/components
Direct files: `pom.xml`. Main subfolders: `src`. `pom.xml` declares the artifact, module dependencies, and test/build configuration.

## Coding conventions
Java 8 and Maven conventions from the parent apply. Keep module code under its existing `org.dragonrider` package, retain existing license headers, and declare module-specific dependencies only in this POM.

## Important dependencies
Parent `dragon-rider-parent`; artifact `dragon-rider-webapi-gryphon-codex`. Direct dependencies: org.dragon-rider:dragon-rider-webapi, javax.ws.rs:javax.ws.rs-api, org.dragon-rider:dragon-rider-utils-json, com.fasterxml.jackson.core:jackson-core, com.fasterxml.jackson.core:jackson-annotations, com.fasterxml.jackson.core:jackson-databind, com.fasterxml.jackson.dataformat:jackson-dataformat-xml, com.fasterxml.jackson.dataformat:jackson-dataformat-yaml; additional dependencies are listed in this module pom.xml. Common versions are managed by the parent POM.

## Common modification patterns
Keep routes/contracts, request validation, serialization, security, and UI/API consumers aligned. Preserve existing wire formats and avoid leaking persistence details into endpoints.

## Testing considerations
Run `mvn -pl dragon-rider-webapi-gryphon-codex -am test` from the dragon-rider root. For adapters, isolate/mock external services in focused tests; run integration checks only when the service is available.
