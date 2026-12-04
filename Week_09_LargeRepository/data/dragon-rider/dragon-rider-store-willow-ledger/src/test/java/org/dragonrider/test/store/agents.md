# `dragon-rider-store-willow-ledger/src/test/java/org/dragonrider/test/store` guidance

## Purpose
Test package `org.dragonrider.test.store` covering module behavior.

## Main files/components
Direct files: `TestWillowLedgerErrors.java`, `WillowLedgerEmbedDataSourceStoreTest.java`, `WillowLedgerEventRepositoryTest.java`, `WillowLedgerPropertyStorePrefixTest.java`, `WillowLedgerPropertyStoreTest.java`, `WillowLedgerRelicVaultPrefixTest.java`, `WillowLedgerRelicVaultTest.java`, `WillowLedgerRelicVaultTestInitXml.java`, `WillowLedgerStoresCreateSchema.java`, `WillowLedgerXMLDataSourceStoreTest.java`. Child folders: No child directories.

## Coding conventions
Use existing JUnit 4 conventions and fixture style. Keep tests deterministic, isolate external systems, and place fixtures under the matching test-resource tree. This refines the nearest project/module guidance in [dragon-rider-store-willow-ledger agents.md](../../../../../../../agents.md).

## Important dependencies
Inherited from the owning guide [dragon-rider-store-willow-ledger agents.md](../../../../../../../agents.md); module dependencies are declared in that module's `pom.xml`, and common versions are managed by the root parent POM. This directory should not add dependencies on its own.

## Common modification patterns
Keep changes local to this package/resource area, preserve callers and exact resource paths, and update matching production/test or configuration consumers together. For Java packages, follow neighboring classes and the module's public abstractions; for assets/configuration, preserve established names and formats.

## Testing considerations
Add focused tests in this test tree. Run `mvn -pl dragon-rider-store-willow-ledger -am test` from the dragon-rider root; isolate external services unless these are explicitly integration tests.
