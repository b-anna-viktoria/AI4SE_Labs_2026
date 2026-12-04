# dragon-rider-store-ember-ledger guidance

## Purpose
Netflix Archaius-backed dynamic property integration.

## Main files/components
Direct files: `pom.xml`. Main subfolders: `src`. `pom.xml` declares the artifact, module dependencies, and test/build configuration.

## Coding conventions
Java 8 and Maven conventions from the parent apply. Keep module code under its existing `org.dragonrider` package, retain existing license headers, and declare module-specific dependencies only in this POM.

## Important dependencies
Parent `dragon-rider-parent`; artifact `dragon-rider-store-ember-ledger`. Direct dependencies: org.dragon-rider:dragon-rider-store-guild-charter, com.netflix.archaius:archaius-core, org.springframework:spring-core, org.springframework:spring-context, junit:junit, org.dragon-rider:dragon-rider-test, org.slf4j:jcl-over-slf4j, ch.qos.logback:logback-classic; additional dependencies are listed in this module pom.xml. Provider-specific integration: Netflix Archaius and Spring (keep it isolated to this adapter). Common versions are managed by the parent POM.

## Common modification patterns
Implement the existing core store/cache/property contract; keep vendor SDK and configuration confined to this adapter. Preserve serialization, key/namespace, resource lifecycle, and failure semantics; update provider tests and samples together.

## Testing considerations
Run `mvn -pl dragon-rider-store-ember-ledger -am test` from the dragon-rider root. For adapters, isolate/mock external services in focused tests; run integration checks only when the service is available.
