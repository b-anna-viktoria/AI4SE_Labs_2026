# `dragon-rider-web/src/main/java/org/dragonrider/web/controller` guidance

## Purpose
Production Java package `org.dragonrider.web.controller`: web request/controller endpoints.

## Main files/components
Direct files: `AbstractController.java`, `AdminConsoleController.java`, `AuditController.java`, `FeaturesController.java`, `FeatureUsageController.java`, `HomeController.java`, `InfosController.java`, `NotFoundController.java`, `OperationsController.java`, `PropertiesController.java`, `SettingsController.java`, `StaticResourceController.java` (and 1 more direct files). Child folders: No child directories.

## Coding conventions
Keep Java packages aligned with this directory, retain Java 8 compatibility and existing Apache headers, and follow established interfaces, exception, and logging patterns. Do not expose provider-specific types through shared core APIs. This refines the nearest project/module guidance in [dragon-rider-web agents.md](../../../../../../../agents.md).

## Important dependencies
Inherited from the owning guide [dragon-rider-web agents.md](../../../../../../../agents.md); module dependencies are declared in that module's `pom.xml`, and common versions are managed by the root parent POM. This directory should not add dependencies on its own.

## Common modification patterns
Keep changes local to this package/resource area, preserve callers and exact resource paths, and update matching production/test or configuration consumers together. For Java packages, follow neighboring classes and the module's public abstractions; for assets/configuration, preserve established names and formats.

## Testing considerations
Add regression tests in the corresponding module `src/test/java` package. Run `mvn -pl dragon-rider-web -am test` from the dragon-rider root.
