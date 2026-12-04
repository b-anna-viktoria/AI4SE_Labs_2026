# dragon-rider-store-knot-weaver guidance

## Purpose
Neo4j-backed graph persistence integration.

## Main files/components
Direct files: `pom.xml`, `README.md`. Main subfolders: `src`. `pom.xml` declares the artifact, module dependencies, and test/build configuration.

## Coding conventions
Java 8 and Maven conventions from the parent apply. Keep module code under its existing `org.dragonrider` package, retain existing license headers, and declare module-specific dependencies only in this POM.

## Important dependencies
Parent `dragon-rider-parent`; artifact `dragon-rider-store-knot-weaver`. Direct dependencies: org.dragon-rider:dragon-rider-core, org.dragon-rider:dragon-rider-utils-json, org.neo4j:neo4j, org.neo4j:neo4j-io, org.neo4j:neo4j-kernel, org.springframework:spring-test, org.hamcrest:hamcrest-all, org.dragon-rider:dragon-rider-test; additional dependencies are listed in this module pom.xml. Provider-specific integration: Neo4j (keep it isolated to this adapter). Common versions are managed by the parent POM.

## Common modification patterns
Implement the existing core store/cache/property contract; keep vendor SDK and configuration confined to this adapter. Preserve serialization, key/namespace, resource lifecycle, and failure semantics; update provider tests and samples together.

## Testing considerations
Run `mvn -pl dragon-rider-store-knot-weaver -am test` from the dragon-rider root. For adapters, isolate/mock external services in focused tests; run integration checks only when the service is available.
