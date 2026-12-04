# `dragon-rider-core/src/test/java/org/dragonrider/test` guidance

## Purpose
Test package `org.dragonrider.test` covering module behavior.

## Main files/components
Direct files: `AbstractDragonRiderTest.java`, `AssertDragonRider.java`, `DefinedPermissionSecurityManager.java`, `DragonRider_autocreate_multithreaded_Test.java`, `DragonRiderInitializationTest.java`, `DragonRiderTest.java`, `FeatureTest.java`, `TestConstantsDragonRider.java`. Child folders: `audit`, `cache`, `parser`, `property`, `security`, `store`, `strategy`, `utils`, `web`

## Coding conventions
Use existing JUnit 4 conventions and fixture style. Keep tests deterministic, isolate external systems, and place fixtures under the matching test-resource tree. This refines the nearest project/module guidance in [dragon-rider-core agents.md](../../../../../../agents.md).

## Important dependencies
Inherited from the owning guide [dragon-rider-core agents.md](../../../../../../agents.md); module dependencies are declared in that module's `pom.xml`, and common versions are managed by the root parent POM. This directory should not add dependencies on its own.

## Common modification patterns
Keep changes local to this package/resource area, preserve callers and exact resource paths, and update matching production/test or configuration consumers together. For Java packages, follow neighboring classes and the module's public abstractions; for assets/configuration, preserve established names and formats.

## Testing considerations
Add focused tests in this test tree. Run `mvn -pl dragon-rider-core -am test` from the dragon-rider root; isolate external services unless these are explicitly integration tests.
