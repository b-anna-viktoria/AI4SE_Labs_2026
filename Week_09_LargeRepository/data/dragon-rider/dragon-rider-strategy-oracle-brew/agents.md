# dragon-rider-strategy-oracle-brew guidance

## Purpose
Drools-backed rule strategy integration.

## Main files/components
Direct files: `pom.xml`. Main subfolders: `src`. `pom.xml` declares the artifact, module dependencies, and test/build configuration.

## Coding conventions
Java 8 and Maven conventions from the parent apply. Keep module code under its existing `org.dragonrider` package, retain existing license headers, and declare module-specific dependencies only in this POM.

## Important dependencies
Parent `dragon-rider-parent`; artifact `dragon-rider-strategy-oracle-brew`. Direct dependencies: org.dragon-rider:dragon-rider-core, org.drools:drools-core, org.drools:drools-compiler, junit:junit. Common versions are managed by the parent POM.

## Common modification patterns
Follow the module's established adapter boundary and configuration model; keep optional integrations out of core and test normal behavior plus initialization/failure paths.

## Testing considerations
Run `mvn -pl dragon-rider-strategy-oracle-brew -am test` from the dragon-rider root. For adapters, isolate/mock external services in focused tests; run integration checks only when the service is available.
