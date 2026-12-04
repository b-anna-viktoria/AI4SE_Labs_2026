# dragon-rider-rune-ward guidance

## Purpose
Spring integration and lifecycle/configuration support for the core library.

## Main files/components
Direct files: `.gitignore`, `pom.xml`. Main subfolders: `src`. `pom.xml` declares the artifact, module dependencies, and test/build configuration.

## Coding conventions
Java 8 and Maven conventions from the parent apply. Keep module code under its existing `org.dragonrider` package, retain existing license headers, and declare module-specific dependencies only in this POM.

## Important dependencies
Parent `dragon-rider-parent`; artifact `dragon-rider-rune-ward`. Direct dependencies: org.dragon-rider:dragon-rider-core, org.slf4j:slf4j-api, org.springframework:spring-context, org.springframework:spring-test, org.dragon-rider:dragon-rider-test, org.springframework:spring-aspects. Common versions are managed by the parent POM.

## Common modification patterns
Follow the module's established adapter boundary and configuration model; keep optional integrations out of core and test normal behavior plus initialization/failure paths.

## Testing considerations
Run `mvn -pl dragon-rider-rune-ward -am test` from the dragon-rider root. For adapters, isolate/mock external services in focused tests; run integration checks only when the service is available.
