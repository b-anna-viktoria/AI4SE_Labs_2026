# `src/main/resources/META-INF` guidance

## Purpose
Module-specific source or runtime resources.

## Main files/components
Direct files: `spring.factories`. Child folders: No child directories.

## Coding conventions
Treat spring.factories as a runtime extension point: preserve exact keys, fully qualified class names, and formatting expected by the Spring version. This refines the module guidance in [dragon-rider-store-spring-sky-charter agents.md](../../../../agents.md).

## Important dependencies
Inherited from [dragon-rider-store-spring-sky-charter agents.md](../../../../agents.md); dependencies and scopes are declared in this module's `pom.xml`. Do not add dependencies in source/resource folders.

## Common modification patterns
Keep changes local to this package/resource area and maintain the Spring Cloud Config extension contract. Preserve package and classpath names; update bootstrap registrations, property defaults, and consumers together only when their behavior changes.

## Testing considerations
Add or update focused Spring/JUnit tests in the module's test source tree for behavior changes. `mvn test` from `dragon-rider-store-spring-sky-charter` after resolving parent `1.6.6-SNAPSHOT`; this project is outside the root reactor.
