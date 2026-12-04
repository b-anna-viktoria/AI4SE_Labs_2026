# dragon-rider-core guidance

## Purpose
Core feature-toggle API and shared implementation: DragonRider facade, feature/context models, property and vault abstractions, strategies, auditing, cache, security contracts, configuration, and utilities.

## Main files/components
Direct files: `.gitignore`, `pom.xml`. Main subfolders: `src`. `pom.xml` declares the artifact, module dependencies, and test/build configuration.

## Coding conventions
Java 8 and Maven conventions from the parent apply. Keep module code under its existing `org.dragonrider` package, retain existing license headers, and declare module-specific dependencies only in this POM.

## Important dependencies
Parent `dragon-rider-parent`; artifact `dragon-rider-core`. Direct dependencies: junit:junit, org.hsqldb:hsqldb, commons-dbcp:commons-dbcp, org.mockito:mockito-all, org.springframework:spring-jdbc, com.fasterxml.jackson.core:jackson-databind. Common versions are managed by the parent POM.

## Common modification patterns
Keep shared contracts stable and provider-neutral. Add behavior at the owning abstraction, update direct consumers when a contract changes, and cover new behavior with focused unit tests.

## Testing considerations
Run `mvn -pl dragon-rider-core -am test` from the dragon-rider root. Use focused JUnit 4 unit tests and in-memory/HSQLDB fixtures; mock external systems where appropriate.
