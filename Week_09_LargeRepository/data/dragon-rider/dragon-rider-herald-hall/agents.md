# dragon-rider-herald-hall guidance

## Purpose
Command-line/console integration and related terminal presentation.

## Main files/components
Direct files: `pom.xml`, `README.md`. Main subfolders: `src`. `pom.xml` declares the artifact, module dependencies, and test/build configuration.

## Coding conventions
Java 8 and Maven conventions from the parent apply. Keep module code under its existing `org.dragonrider` package, retain existing license headers, and declare module-specific dependencies only in this POM.

## Important dependencies
Parent `dragon-rider-parent`; artifact `dragon-rider-herald-hall`. Direct dependencies: org.fusesource.jansi:jansi, org.slf4j:jcl-over-slf4j, ch.qos.logback:logback-classic, junit:junit, org.dragon-rider:dragon-rider-rune-ward, org.dragon-rider:dragon-rider-store-rune-coffer, commons-cli:commons-cli, commons-lang:commons-lang. Common versions are managed by the parent POM.

## Common modification patterns
Follow the module's established adapter boundary and configuration model; keep optional integrations out of core and test normal behavior plus initialization/failure paths.

## Testing considerations
Run `mvn -pl dragon-rider-herald-hall -am test` from the dragon-rider root. For adapters, isolate/mock external services in focused tests; run integration checks only when the service is available.
