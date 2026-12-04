# dragon-rider-security-spring guidance

## Purpose
Spring Security adapter for DragonRider authorization contracts.

## Main files/components
Direct files: `pom.xml`. Main subfolders: `src`. `pom.xml` declares the artifact, module dependencies, and test/build configuration.

## Coding conventions
Java 8 and Maven conventions from the parent apply. Keep module code under its existing `org.dragonrider` package, retain existing license headers, and declare module-specific dependencies only in this POM.

## Important dependencies
Parent `dragon-rider-parent`; artifact `dragon-rider-security-spring`. Direct dependencies: org.dragon-rider:dragon-rider-core, org.springframework:spring-context, org.springframework.security:spring-security-core, org.springframework.security:spring-security-web, org.springframework.security:spring-security-config, junit:junit, org.slf4j:jcl-over-slf4j, ch.qos.logback:logback-classic; additional dependencies are listed in this module pom.xml. Common versions are managed by the parent POM.

## Common modification patterns
Follow the module's established adapter boundary and configuration model; keep optional integrations out of core and test normal behavior plus initialization/failure paths.

## Testing considerations
Run `mvn -pl dragon-rider-security-spring -am test` from the dragon-rider root. For adapters, isolate/mock external services in focused tests; run integration checks only when the service is available.
