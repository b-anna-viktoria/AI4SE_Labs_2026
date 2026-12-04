# `dragon-rider-webapi/src/main/java/org/dragonrider/web/api/resources` guidance

## Purpose
Production Java package `org.dragonrider.web.api.resources`: Java package namespace for production components.

## Main files/components
Direct files: `AbstractResource.java`, `DragonRiderResource.java`, `FeatureResource.java`, `GroupResource.java`, `MonitoringResource.java`, `package-info.java`, `PropertyResource.java`, `PropertyStoreResource.java`, `RelicVaultResource.java`, `RuntimeExceptionMapper.java`. Child folders: `domain`

## Coding conventions
Keep Java packages aligned with this directory, retain Java 8 compatibility and existing Apache headers, and follow established interfaces, exception, and logging patterns. Do not expose provider-specific types through shared core APIs. This refines the nearest project/module guidance in [dragon-rider-webapi agents.md](../../../../../../../../agents.md).

## Important dependencies
Inherited from the owning guide [dragon-rider-webapi agents.md](../../../../../../../../agents.md); module dependencies are declared in that module's `pom.xml`, and common versions are managed by the root parent POM. This directory should not add dependencies on its own.

## Common modification patterns
Keep changes local to this package/resource area, preserve callers and exact resource paths, and update matching production/test or configuration consumers together. For Java packages, follow neighboring classes and the module's public abstractions; for assets/configuration, preserve established names and formats.

## Testing considerations
Add regression tests in the corresponding module `src/test/java` package. Run `mvn -pl dragon-rider-webapi -am test` from the dragon-rider root.
