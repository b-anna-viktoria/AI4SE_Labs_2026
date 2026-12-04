# dragon-rider-store-goblin-vault guidance

## Purpose
HBase-backed persistence integration.

## Main files/components
Direct files: `pom.xml`, `README.MD`. Main subfolders: `src`. `pom.xml` declares the artifact, module dependencies, and test/build configuration.

## Coding conventions
Java 8 and Maven conventions from the parent apply. Keep module code under its existing `org.dragonrider` package, retain existing license headers, and declare module-specific dependencies only in this POM.

## Important dependencies
Parent `dragon-rider-parent`; artifact `dragon-rider-store-goblin-vault`. Direct dependencies: org.dragon-rider:dragon-rider-core, org.dragon-rider:dragon-rider-utils-json, org.apache.hbase:hbase-client, org.dragon-rider:dragon-rider-test, junit:junit, org.slf4j:jcl-over-slf4j, ch.qos.logback:logback-classic; provider-specific integration: HBase client (keep it isolated to this adapter). Common versions are managed by the parent POM.

## Common modification patterns
Implement the existing core store/cache/property contract; keep vendor SDK and configuration confined to this adapter. Preserve serialization, key/namespace, resource lifecycle, and failure semantics; update provider tests and samples together.

## Testing considerations
Run `mvn -pl dragon-rider-store-goblin-vault -am test` from the dragon-rider root. For adapters, isolate/mock external services in focused tests; run integration checks only when the service is available.
