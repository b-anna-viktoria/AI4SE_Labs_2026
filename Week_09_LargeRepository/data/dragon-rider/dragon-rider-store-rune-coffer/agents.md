# dragon-rider-store-rune-coffer guidance

## Purpose
JCache/Ehcache-backed cache integration.

## Main files/components
Direct files: `.gitignore`, `pom.xml`. Main subfolders: `src`. `pom.xml` declares the artifact, module dependencies, and test/build configuration.

## Coding conventions
Java 8 and Maven conventions from the parent apply. Keep module code under its existing `org.dragonrider` package, retain existing license headers, and declare module-specific dependencies only in this POM.

## Important dependencies
Parent `dragon-rider-parent`; artifact `dragon-rider-store-rune-coffer`. Direct dependencies: org.dragon-rider:dragon-rider-core, javax.cache:cache-api, org.jsr107.ri:cache-ri-impl, org.ehcache:ehcache, com.hazelcast:hazelcast, org.dragon-rider:dragon-rider-test, junit:junit, org.slf4j:jcl-over-slf4j; additional dependencies are listed in this module pom.xml. Provider-specific integration: JCache and Ehcache (keep it isolated to this adapter). Common versions are managed by the parent POM.

## Common modification patterns
Implement the existing core store/cache/property contract; keep vendor SDK and configuration confined to this adapter. Preserve serialization, key/namespace, resource lifecycle, and failure semantics; update provider tests and samples together.

## Testing considerations
Run `mvn -pl dragon-rider-store-rune-coffer -am test` from the dragon-rider root. For adapters, isolate/mock external services in focused tests; run integration checks only when the service is available.
