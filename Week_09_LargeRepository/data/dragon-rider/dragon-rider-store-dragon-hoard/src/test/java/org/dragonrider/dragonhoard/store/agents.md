# `dragon-rider-store-dragon-hoard/src/test/java/org/dragonrider/dragonhoard/store` guidance

## Purpose
Test package `org.dragonrider.dragonhoard.store` covering module behavior.

## Main files/components
Direct files: `EventStoreDragonHoardTest.java`, `PropertyStoreDragonHoardTest.java`, `RelicVaultDragonHoardTest.java`. Child folders: No child directories.

## Coding conventions
Use existing JUnit 4 conventions and fixture style. Keep tests deterministic, isolate external systems, and place fixtures under the matching test-resource tree. This refines the nearest project/module guidance in [dragon-rider-store-dragon-hoard agents.md](../../../../../../../agents.md).

## Important dependencies
Inherited from the owning guide [dragon-rider-store-dragon-hoard agents.md](../../../../../../../agents.md); module dependencies are declared in that module's `pom.xml`, and common versions are managed by the root parent POM. This directory should not add dependencies on its own.

## Common modification patterns
Keep changes local to this package/resource area, preserve callers and exact resource paths, and update matching production/test or configuration consumers together. For Java packages, follow neighboring classes and the module's public abstractions; for assets/configuration, preserve established names and formats.

## Testing considerations
Add focused tests in this test tree. Run `mvn -pl dragon-rider-store-dragon-hoard -am test` from the dragon-rider root; isolate external services unless these are explicitly integration tests.
