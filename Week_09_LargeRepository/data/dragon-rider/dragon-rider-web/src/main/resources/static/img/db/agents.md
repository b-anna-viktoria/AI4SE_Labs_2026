# `dragon-rider-web/src/main/resources/static/img/db` guidance

## Purpose
Image assets for the web UI; preserve filenames and references.

## Main files/components
Direct files: `db-council-seal.png`, `db-dragon-hoard.png`, `db-ember-forge.png`, `db-ember-ledger.png`, `db-eureka.png`, `db-goblin-vault.png`, `db-guild-charter.png`, `db-inmemory.png`, `db-jdbc.png`, `db-jhipster.png`, `db-knot-weaver.png`, `db-maria.png` (and 14 more direct files). Child folders: No child directories.

## Coding conventions
Preserve resource paths, names, encodings, and formats because Java/Spring/web configuration may load them by exact path. Do not commit environment-specific credentials. This refines the nearest project/module guidance in [dragon-rider-web agents.md](../../../../../../agents.md).

## Important dependencies
Inherited from the owning guide [dragon-rider-web agents.md](../../../../../../agents.md); module dependencies are declared in that module's `pom.xml`, and common versions are managed by the root parent POM. This directory should not add dependencies on its own.

## Common modification patterns
Keep changes local to this package/resource area, preserve callers and exact resource paths, and update matching production/test or configuration consumers together. For Java packages, follow neighboring classes and the module's public abstractions; for assets/configuration, preserve established names and formats.

## Testing considerations
Verify the owning component loads these resources and run `mvn -pl dragon-rider-web -am test`. UI assets may also require a browser/manual smoke test.
