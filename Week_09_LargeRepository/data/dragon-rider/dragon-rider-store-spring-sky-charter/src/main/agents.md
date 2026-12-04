# `src/main` guidance

## Purpose
Production classes and classpath resources used to bootstrap the Spring Cloud Config integration.

## Main files/components
Direct files: No direct files; this folder groups its child components.. Child folders: `java`, `resources`

## Coding conventions
Follow the module POM and neighboring source/resource conventions; keep bootstrap configuration, property-source behavior, and server-side store behavior consistent. This refines the module guidance in [dragon-rider-store-spring-sky-charter agents.md](../../agents.md).

## Important dependencies
Inherited from [dragon-rider-store-spring-sky-charter agents.md](../../agents.md); dependencies and scopes are declared in this module's `pom.xml`. Do not add dependencies in source/resource folders.

## Common modification patterns
Keep changes local to this package/resource area and maintain the Spring Cloud Config extension contract. Preserve package and classpath names; update bootstrap registrations, property defaults, and consumers together only when their behavior changes.

## Testing considerations
Add or update focused Spring/JUnit tests in the module's test source tree for behavior changes. `mvn test` from `dragon-rider-store-spring-sky-charter` after resolving parent `1.6.6-SNAPSHOT`; this project is outside the root reactor.
