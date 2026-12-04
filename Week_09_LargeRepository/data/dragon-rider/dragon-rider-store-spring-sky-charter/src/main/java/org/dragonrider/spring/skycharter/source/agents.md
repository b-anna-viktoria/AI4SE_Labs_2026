# `src/main/java/org/dragonrider/spring/skycharter/source` guidance

## Purpose
Bootstrap configuration and Spring PropertySource/PropertySourceLocator integration.

## Main files/components
Direct files: `DragonRiderBootstrapConfiguration.java`, `DragonRiderPropertySource.java`, `DragonRiderPropertySourceLocator.java`, `package-info.java`. Child folders: No child directories.

## Coding conventions
Keep Java 8 compatibility and package paths aligned. Follow Spring Cloud Config interfaces and existing configuration conventions; retain license headers and avoid exposing vendor/config-server types through core APIs. This refines the module guidance in [dragon-rider-store-spring-sky-charter agents.md](../../../../../../../../agents.md).

## Important dependencies
Inherited from [dragon-rider-store-spring-sky-charter agents.md](../../../../../../../../agents.md); dependencies and scopes are declared in this module's `pom.xml`. Do not add dependencies in source/resource folders.

## Common modification patterns
Keep changes local to this package/resource area and maintain the Spring Cloud Config extension contract. Preserve package and classpath names; update bootstrap registrations, property defaults, and consumers together only when their behavior changes.

## Testing considerations
Add or update focused Spring/JUnit tests in the module's test source tree for behavior changes. `mvn test` from `dragon-rider-store-spring-sky-charter` after resolving parent `1.6.6-SNAPSHOT`; this project is outside the root reactor.
