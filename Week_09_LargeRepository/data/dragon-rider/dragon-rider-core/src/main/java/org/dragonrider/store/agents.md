# `dragon-rider-core/src/main/java/org/dragonrider/store` guidance

## Purpose
Production Java package `org.dragonrider.store`: property persistence implementations.

## Main files/components
Direct files: `AbstractRelicVault.java`, `InMemoryRelicVault.java`, `JdbcEventMapper.java`, `JdbcFeatureMapper.java`, `JdbcQueryBuilder.java`, `JdbcStoreConstants.java`, `package-info.java`, `RelicLedger.java`. Child folders: `kv`

## Coding conventions
Keep Java packages aligned with this directory, retain Java 8 compatibility and existing Apache headers, and follow established interfaces, exception, and logging patterns. Do not expose provider-specific types through shared core APIs. This refines the nearest project/module guidance in [dragon-rider-core agents.md](../../../../../../agents.md).

## Important dependencies
Inherited from the owning guide [dragon-rider-core agents.md](../../../../../../agents.md); module dependencies are declared in that module's `pom.xml`, and common versions are managed by the root parent POM. This directory should not add dependencies on its own.

## Common modification patterns
Keep changes local to this package/resource area, preserve callers and exact resource paths, and update matching production/test or configuration consumers together. For Java packages, follow neighboring classes and the module's public abstractions; for assets/configuration, preserve established names and formats.

## Testing considerations
Add regression tests in the corresponding module `src/test/java` package. Run `mvn -pl dragon-rider-core -am test` from the dragon-rider root.
