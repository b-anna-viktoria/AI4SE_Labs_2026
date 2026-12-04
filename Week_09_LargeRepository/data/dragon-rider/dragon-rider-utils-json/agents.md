# dragon-rider-utils-json guidance

## Purpose
JSON serialization and mapping helpers shared by API and persistence modules.

## Main files/components
Direct files: `pom.xml`. Main subfolders: `src`. `pom.xml` declares the artifact, module dependencies, and test/build configuration.

## Coding conventions
Java 8 and Maven conventions from the parent apply. Keep module code under its existing `org.dragonrider` package, retain existing license headers, and declare module-specific dependencies only in this POM.

## Important dependencies
Parent `dragon-rider-parent`; artifact `dragon-rider-utils-json`. Direct dependencies: org.dragon-rider:dragon-rider-core, com.fasterxml.jackson.core:jackson-databind, org.dragon-rider:dragon-rider-test, junit:junit. Common versions are managed by the parent POM.

## Common modification patterns
Keep shared contracts stable and provider-neutral. Add behavior at the owning abstraction, update direct consumers when a contract changes, and cover new behavior with focused unit tests.

## Testing considerations
Run `mvn -pl dragon-rider-utils-json -am test` from the dragon-rider root. For adapters, isolate/mock external services in focused tests; run integration checks only when the service is available.
